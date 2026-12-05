import React, { useState, useEffect } from 'react';
import { GitBranch, Search, Star, GitFork, ExternalLink, AlertCircle, Loader2, Code2, Users } from 'lucide-react';
import { fetchGitHubProfileApi } from '../api';

function extractUsernameFromUrl(url) {
  if (!url) return '';
  const match = String(url).match(/github\.com\/([a-zA-Z0-9-]+)/i);
  return match ? match[1] : '';
}

export default function GitHubAnalyzer({ resume }) {
  const defaultUsername = extractUsernameFromUrl(resume?.links?.github) || '';
  const [username, setUsername] = useState(defaultUsername);
  const [profile, setProfile] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const detected = extractUsernameFromUrl(resume?.links?.github);
    if (detected && !username) {
      setUsername(detected);
    }
  }, [resume, username]);

  const handleAnalyze = async (e) => {
    if (e) e.preventDefault();
    const clean = username.trim().replace(/^@/, '');
    if (!clean) {
      setError('Enter a valid GitHub username to fetch public repository metrics.');
      return;
    }

    setIsLoading(true);
    setError(null);
    try {
      const data = await fetchGitHubProfileApi(clean);
      setProfile(data.profile);
    } catch (err) {
      setProfile(null);
      setError(err.message || 'Unable to fetch GitHub profile.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-3xl p-6 bg-slate-900 border border-slate-800 shadow-lg text-white space-y-5">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-blue-400" />
              <span>GitHub Profile & Repository Analyzer</span>
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Fetches live public GitHub profile telemetry, repositories, stars, and detected programming languages.
            </p>
          </div>

          <form onSubmit={handleAnalyze} className="flex items-center gap-2 w-full md:w-auto">
            <div className="relative flex-1 md:w-64">
              <Search className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="GitHub username (e.g. octocat)"
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-blue-500"
              />
            </div>
            <button
              type="submit"
              disabled={isLoading}
              className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-xs font-semibold text-white transition flex items-center gap-1.5"
            >
              {isLoading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : null}
              <span>{isLoading ? 'Fetching...' : 'Analyze'}</span>
            </button>
          </form>
        </div>

        {error && (
          <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {!profile && !error && !isLoading && (
          <div className="p-8 rounded-2xl bg-slate-950/70 border border-slate-800 text-center text-xs text-slate-400">
            Enter a GitHub username above (or include a GitHub link in your resume) and click <strong>Analyze</strong> to inspect real public repositories and language activity.
          </div>
        )}

        {profile && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-4 rounded-2xl bg-slate-950 border border-slate-800">
              <div className="flex items-center gap-3.5">
                {profile.avatarUrl && (
                  <img src={profile.avatarUrl} alt={profile.login} className="w-12 h-12 rounded-xl border border-slate-700" />
                )}
                <div>
                  <div className="font-bold text-sm text-white">{profile.name} <span className="text-slate-400 font-normal">(@{profile.login})</span></div>
                  {profile.bio && <p className="text-xs text-slate-400 mt-0.5">{profile.bio}</p>}
                </div>
              </div>
              <a
                href={profile.htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 border border-slate-700 text-xs text-blue-400 hover:text-blue-300 self-start sm:self-auto"
              >
                <span>View GitHub Profile</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400">Public Repositories</div>
                <div className="text-2xl font-black text-white mt-1">{profile.publicRepos}</div>
                <div className="text-[11px] text-blue-400 mt-1 flex items-center gap-1">
                  <Users className="w-3 h-3" /> {profile.followers} followers
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400">Recent Repository Stars</div>
                <div className="text-2xl font-black text-white mt-1">{profile.totalStars}</div>
                <div className="text-[11px] text-amber-400 mt-1 flex items-center gap-1">
                  <Star className="w-3 h-3" /> Summed across latest 10 public repos
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800">
                <div className="text-xs text-slate-400">Detected Languages</div>
                <div className="text-sm font-bold text-white mt-1 flex items-center gap-1.5 flex-wrap">
                  <Code2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{profile.topLanguages.length > 0 ? profile.topLanguages.join(' • ') : 'No primary languages'}</span>
                </div>
              </div>
            </div>

            {profile.recentRepos && profile.recentRepos.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {profile.recentRepos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/40 transition block"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-white truncate">{repo.name}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded bg-slate-900 border border-slate-700 text-blue-300 shrink-0">
                        {repo.language}
                      </span>
                    </div>
                    {repo.description && (
                      <p className="text-[11px] text-slate-400 mt-1.5 line-clamp-2">{repo.description}</p>
                    )}
                    <div className="flex items-center gap-3 mt-2 text-[10px] text-slate-500">
                      <span className="flex items-center gap-1"><Star className="w-3 h-3 text-amber-400" /> {repo.stars}</span>
                      <span className="flex items-center gap-1"><GitFork className="w-3 h-3 text-slate-400" /> {repo.forks}</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
