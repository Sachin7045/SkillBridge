import React, { useState } from 'react';
import {
  CheckCircle2,
  AlertTriangle,
  XCircle,
  Sparkles,
  Target,
  Zap,
  FileCheck,
  ShieldCheck,
  ArrowRight,
  Download,
  Info,
  Upload,
  Trash2,
  History,
  Check
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { analyzeResumeApi } from '../api';

export default function ResumeAnalyzer({
  analysis,
  resume,
  rolesList,
  onAnalysisUpdated,
  onNavigateToRoadmap,
  onNavigateToOptimizer,
  onNavigateToMatcher,
  onOpenUpload,
  analysisHistory = [],
  onSaveAnalysisEntry,
  onDeleteAnalysisEntry
}) {
  const [targetRole, setTargetRole] = useState(resume?.targetRole || 'Full Stack Developer');
  const [customJobTitle, setCustomJobTitle] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [isAuditing, setIsAuditing] = useState(false);
  const [auditError, setAuditError] = useState(null);
  const [saveFeedback, setSaveFeedback] = useState(null);
  const [localSavedAnalyses, setLocalSavedAnalyses] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('skillbridge_saved_analyses') || '[]');
    } catch {
      return [];
    }
  });

  const effectiveRoleLabel = customJobTitle.trim() || targetRole;
  const displayedHistory = analysisHistory.length > 0 ? analysisHistory : localSavedAnalyses;

  const handleRunAudit = async () => {
    setIsAuditing(true);
    setAuditError(null);
    try {
      const res = await analyzeResumeApi(resume, targetRole, jobDescription, customJobTitle.trim());
      onAnalysisUpdated(res.analysis);
      if (res.analysis.atsScore >= 80) {
        confetti({ particleCount: 70, spread: 70, origin: { y: 0.6 } });
      }
    } catch (err) {
      setAuditError(err.message || 'Unable to run ATS analysis right now.');
    } finally {
      setIsAuditing(false);
    }
  };

  const handleSaveCurrentAudit = async () => {
    if (!analysis) return;
    setAuditError(null);
    const entry = {
      id: `analysis_${Date.now()}`,
      date: new Date().toLocaleDateString(),
      resumeName: resume?.name || 'Candidate Resume',
      targetRole: effectiveRoleLabel,
      role: effectiveRoleLabel,
      atsScore: analysis.atsScore,
      matchPercentage: analysis.jobMatch?.matchPercentage ?? 0,
      ratingTier: analysis.ratingTier,
      hasCustomJD: Boolean(jobDescription.trim()),
      components: analysis.components || {},
      matchedSkills: analysis.jobMatch?.matchedSkills || [],
      missingSkills: analysis.jobMatch?.missingSkills || []
    };

    try {
      if (onSaveAnalysisEntry) {
        await onSaveAnalysisEntry(entry);
      } else {
        const updated = [entry, ...localSavedAnalyses.slice(0, 9)];
        setLocalSavedAnalyses(updated);
        localStorage.setItem('skillbridge_saved_analyses', JSON.stringify(updated));
      }
      setSaveFeedback('Saved to audit history');
      setTimeout(() => setSaveFeedback(null), 2500);
    } catch (err) {
      setAuditError(err.message || 'Failed to save audit entry.');
    }
  };

  const handleDeleteEntry = async (id) => {
    if (onDeleteAnalysisEntry && analysisHistory.length > 0) {
      await onDeleteAnalysisEntry(id);
    } else {
      const updated = localSavedAnalyses.filter(item => item.id !== id);
      setLocalSavedAnalyses(updated);
      localStorage.setItem('skillbridge_saved_analyses', JSON.stringify(updated));
    }
  };

  const handleDownloadSummary = () => {
    if (!analysis) return;
    const comp = analysis.components || {};
    const textReport = `================================================
SKILLBRIDGE ATS & JOB DESCRIPTION AUDIT REPORT
Candidate: ${resume?.name || 'Candidate'}
Target Role: ${effectiveRoleLabel}
Compatibility Estimate: ${analysis.atsScore}/100 (${analysis.ratingTier})
Generated: ${new Date().toLocaleString()}
================================================

1. WEIGHTED ATS BREAKDOWN (0-100 PER COMPONENT):
- Resume Structure & Sections (20%): ${comp.structure?.score ?? 0}/100 (${comp.structure?.weightedPoints ?? 0} pts)
- Job Description Keyword Match (30%): ${comp.keywords?.score ?? 0}/100 (${comp.keywords?.weightedPoints ?? 0} pts)
- Skills Relevance (20%): ${comp.skills?.score ?? 0}/100 (${comp.skills?.weightedPoints ?? 0} pts)
- Experience & Achievements (15%): ${comp.experience?.score ?? 0}/100 (${comp.experience?.weightedPoints ?? 0} pts)
- Formatting & Readability (10%): ${comp.formatting?.score ?? 0}/100 (${comp.formatting?.weightedPoints ?? 0} pts)
- Education & Certifications (5%): ${comp.education?.score ?? 0}/100 (${comp.education?.weightedPoints ?? 0} pts)

2. KEYWORD MATCH SUMMARY:
- Exact Coverage: ${analysis.jobMatch?.keywordCoverage ?? 0}% (${analysis.jobMatch?.matchedSkills?.length ?? 0}/${analysis.jobMatch?.totalKeywordsChecked ?? 0})
- Matched Skills: ${(analysis.jobMatch?.matchedSkills || []).join(', ') || 'None'}
- Partially Matched: ${(analysis.jobMatch?.partiallyMatchedSkills || []).map(p => `${p.name} (via ${p.relatedSkill})`).join(', ') || 'None'}
- Missing Skills: ${(analysis.jobMatch?.missingSkills || []).join(', ') || 'None'}

3. VERIFIED STRENGTHS:
${(analysis.strengths || []).map(s => `- ${s}`).join('\n')}

4. ACTIONABLE RECOMMENDATIONS:
${(analysis.improvements || []).map(i => `- ${i}`).join('\n')}

NOTICE:
${analysis.scoringDisclaimer}
`;
    const blob = new Blob([textReport], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `SkillBridge-ATS-Audit-${(resume?.name || 'Resume').replace(/\s+/g, '_')}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!analysis) {
    return (
      <div className="p-10 text-center rounded-3xl border border-slate-800 bg-slate-900 text-white space-y-4">
        <div className="w-10 h-10 rounded-full border-2 border-blue-500 border-t-transparent animate-spin mx-auto" />
        <h3 className="text-base font-bold">Ready to Analyze Resume</h3>
        <p className="text-xs text-slate-400 max-w-md mx-auto">
          Run our weighted ATS diagnostic across structure, keywords, skills, experience, formatting, and education.
        </p>
        <div className="flex items-center justify-center gap-3">
          {onOpenUpload && (
            <button
              onClick={onOpenUpload}
              className="px-4 py-2 bg-slate-800 hover:bg-slate-700 border border-slate-700 text-white text-xs font-semibold rounded-xl transition"
            >
              Upload PDF / DOCX / TXT
            </button>
          )}
          <button
            onClick={handleRunAudit}
            disabled={isAuditing}
            className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl transition"
          >
            {isAuditing ? 'Auditing...' : 'Run ATS Audit Now'}
          </button>
        </div>
      </div>
    );
  }

  const {
    atsScore,
    ratingTier,
    badgeColor,
    components = {},
    metricsSummary,
    jobMatch,
    strengths = [],
    improvements = [],
    sectionAudits = [],
    scoringDisclaimer,
    recommendedBullets = []
  } = analysis;

  const partialSkills = jobMatch?.partiallyMatchedSkills || [];
  const componentList = Object.entries(components);

  return (
    <div className="space-y-6">
      {auditError && (
        <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-300 text-xs flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <XCircle className="w-4 h-4 shrink-0" />
            <span>{auditError}</span>
          </div>
          <button onClick={() => setAuditError(null)} className="text-[11px] underline">Dismiss</button>
        </div>
      )}

      {/* Top Banner & ATS Score Hero */}
      <div className="p-6 sm:p-8 rounded-3xl border border-slate-800 bg-slate-900 text-white relative overflow-hidden shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          {/* Score Circular Gauge */}
          <div className="md:col-span-4 flex flex-col items-center justify-center p-5 bg-slate-950/70 rounded-2xl border border-slate-800">
            <div className="relative w-36 h-36 flex items-center justify-center">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                <circle cx="50" cy="50" r="40" className="stroke-slate-800" strokeWidth="8" fill="transparent" />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  className={`${
                    atsScore >= 80 ? 'stroke-emerald-400' : atsScore >= 60 ? 'stroke-blue-400' : 'stroke-amber-400'
                  } transition-all duration-700 ease-out`}
                  strokeWidth="8"
                  strokeDasharray={`${(atsScore / 100) * 251.2} 251.2`}
                  strokeLinecap="round"
                  fill="transparent"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-3xl font-black tracking-tight text-white">{atsScore}</span>
                <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Est. ATS Score</span>
              </div>
            </div>

            <div className="mt-3 text-center">
              <span className={`inline-block px-3 py-1 text-xs font-bold rounded-full border ${badgeColor}`}>
                {ratingTier}
              </span>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              <button
                onClick={handleDownloadSummary}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-slate-200 hover:text-white bg-slate-900 border border-slate-700 rounded-xl transition"
              >
                <Download className="w-3 h-3 text-blue-400" />
                <span>Export Report</span>
              </button>
              <button
                onClick={handleSaveCurrentAudit}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold text-blue-300 hover:text-white bg-blue-950/50 border border-blue-500/30 rounded-xl transition"
              >
                {saveFeedback ? <Check className="w-3 h-3 text-emerald-400" /> : null}
                <span>{saveFeedback ? 'Saved' : 'Save History'}</span>
              </button>
            </div>
          </div>

          {/* 6 Weighted Component Breakdown */}
          <div className="md:col-span-8 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-blue-400" />
                  <span>Weighted ATS Compatibility Breakdown</span>
                </h2>
                <p className="text-xs text-slate-400 mt-0.5">
                  Target: <span className="text-white font-semibold">{jobMatch?.targetRole || effectiveRoleLabel}</span> • Candidate: <span className="text-slate-200">{resume?.name || 'Candidate'}</span>
                </p>
              </div>

              {onOpenUpload && (
                <button
                  onClick={onOpenUpload}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
                >
                  <Upload className="w-3.5 h-3.5" />
                  <span>Upload New Resume</span>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {componentList.map(([key, comp]) => (
                <div key={key} className="p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-slate-200 font-medium truncate pr-2">
                      {comp.label} <span className="text-slate-500">({comp.weightPercent}%)</span>
                    </span>
                    <span className="text-blue-400 font-bold shrink-0">
                      {comp.score}/100 <span className="text-[10px] text-slate-500">({comp.weightedPoints} pts)</span>
                    </span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-500 ${
                        comp.score >= 75 ? 'bg-emerald-500' : comp.score >= 50 ? 'bg-blue-500' : 'bg-amber-500'
                      }`}
                      style={{ width: `${comp.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            {/* Compatibility Estimate Disclaimer */}
            <div className="p-3 rounded-xl bg-slate-950/90 border border-slate-800 text-[11px] text-slate-400 flex items-start gap-2 leading-relaxed">
              <Info className="w-3.5 h-3.5 text-blue-400 shrink-0 mt-0.5" />
              <span>
                <strong>Compatibility Estimate:</strong> {scoringDisclaimer}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Target Role, Custom Title & Job Description Matcher */}
      <div className="p-6 sm:p-7 rounded-3xl border border-slate-800 bg-slate-900 text-white space-y-4 shadow-md">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <h3 className="text-base font-bold text-white flex items-center gap-2">
              <Target className="w-5 h-5 text-blue-400" />
              <span>Target Role & Custom Job Description Engine</span>
            </h3>
            <p className="text-xs text-slate-400">
              Select a target role, enter a custom job title, or paste a complete job description to measure real keyword alignment.
            </p>
          </div>

          {onNavigateToMatcher && (
            <button
              onClick={onNavigateToMatcher}
              className="self-start lg:self-auto text-xs px-3 py-1.5 rounded-xl bg-blue-600/20 text-blue-300 border border-blue-500/30 hover:bg-blue-600/30 transition font-medium"
            >
              Open Full Job Matcher →
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
              Predefined Target Role
            </label>
            <select
              value={targetRole}
              onChange={(e) => setTargetRole(e.target.value)}
              className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-200 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-blue-500 font-medium"
            >
              {(rolesList && rolesList.length > 0 ? rolesList : ['Full Stack Developer', 'Frontend Engineer', 'Backend Engineer', 'DevOps / Cloud Engineer', 'Data Scientist / AI Engineer']).map(r => (
                <option key={r} value={r}>{r}</option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-semibold text-slate-400 uppercase mb-1">
              Custom Job Title (Optional)
            </label>
            <input
              type="text"
              value={customJobTitle}
              onChange={(e) => setCustomJobTitle(e.target.value)}
              placeholder="e.g., Senior Platform Engineer, Staff React Developer"
              className="w-full bg-slate-950 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 rounded-xl px-3.5 py-2.5 focus:outline-none focus:border-blue-500"
            />
          </div>
        </div>

        <div className="space-y-2">
          <textarea
            rows={4}
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            placeholder="Paste complete Job Description here to match required skills, tools, and domain keywords..."
            className="w-full p-3.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-blue-500 font-mono resize-y leading-relaxed"
          />
          <div className="flex items-center justify-between gap-3">
            <span className="text-[11px] text-slate-400">
              {metricsSummary?.quantifiedBullets || 0}/{metricsSummary?.totalBullets || 0} quantified bullets • {metricsSummary?.powerVerbsCount || 0} power verbs
            </span>
            <button
              onClick={handleRunAudit}
              disabled={isAuditing}
              className="flex items-center gap-2 px-5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 disabled:opacity-50 rounded-xl shadow-md transition"
            >
              <Zap className="w-3.5 h-3.5 text-blue-200" />
              <span>{isAuditing ? 'Analyzing...' : 'Calculate ATS & JD Match'}</span>
            </button>
          </div>
        </div>

        {/* Keyword Match Results: Matched, Partial, Missing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="p-4 rounded-2xl bg-slate-950/70 border border-emerald-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Matched ({jobMatch?.matchedSkills?.length || 0})
              </span>
              <span className="text-[10px] text-emerald-300 bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20 font-semibold">
                {jobMatch?.keywordCoverage ?? 0}% Exact
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {jobMatch?.matchedSkills?.length > 0 ? (
                jobMatch.matchedSkills.map((sk, idx) => (
                  <span key={idx} className="px-2 py-0.5 text-[11px] rounded-lg bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 font-medium">
                    {sk}
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500 italic">No exact role keywords matched</span>
              )}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/70 border border-amber-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-400 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4" />
                Partial Match ({partialSkills.length})
              </span>
              <span className="text-[10px] text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20 font-semibold">
                Related Stack
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {partialSkills.length > 0 ? (
                partialSkills.map((item, idx) => (
                  <span
                    key={idx}
                    title={item.details}
                    className="px-2 py-0.5 text-[11px] rounded-lg bg-amber-950/40 border border-amber-500/30 text-amber-300 font-medium"
                  >
                    {item.name} <span className="opacity-70">({item.relatedSkill})</span>
                  </span>
                ))
              ) : (
                <span className="text-xs text-slate-500 italic">No partial overlaps detected</span>
              )}
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-slate-950/70 border border-rose-900/40 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-rose-400 flex items-center gap-1.5">
                <AlertTriangle className="w-4 h-4" />
                Missing ({jobMatch?.missingSkills?.length || 0})
              </span>
              {jobMatch?.missingSkills?.length > 0 && onNavigateToRoadmap && (
                <button
                  onClick={onNavigateToRoadmap}
                  className="text-[10px] text-blue-400 hover:text-blue-300 flex items-center gap-1 hover:underline"
                >
                  <span>Roadmap</span>
                  <ArrowRight className="w-2.5 h-2.5" />
                </button>
              )}
            </div>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {jobMatch?.missingSkills?.length > 0 ? (
                jobMatch.missingSkills.map((sk, idx) => (
                  <span key={idx} className="px-2 py-0.5 text-[11px] rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 font-medium">
                    + {sk}
                  </span>
                ))
              ) : (
                <span className="text-xs text-emerald-400 font-medium">All checked target keywords present.</span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Strengths and Actionable Improvements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900 text-white space-y-3">
          <h3 className="text-xs font-bold uppercase tracking-wider text-emerald-400 flex items-center gap-1.5">
            <CheckCircle2 className="w-4 h-4" />
            Verified Resume Strengths
          </h3>
          {strengths.length > 0 ? (
            <ul className="space-y-2 text-xs text-slate-300">
              {strengths.map((s, idx) => (
                <li key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{s}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-slate-400">Add structured sections, quantified bullets, and role skills to build strengths.</p>
          )}
        </div>

        <div className="p-5 rounded-2xl border border-slate-800 bg-slate-900 text-white space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-amber-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4" />
              High-Impact Recommendations
            </h3>
            {onNavigateToOptimizer && (
              <button onClick={onNavigateToOptimizer} className="text-[10px] text-blue-400 hover:underline flex items-center gap-1">
                <span>STAR Optimizer</span>
                <ArrowRight className="w-2.5 h-2.5" />
              </button>
            )}
          </div>
          {improvements.length > 0 ? (
            <ul className="space-y-2 text-xs text-slate-300">
              {improvements.map((imp, idx) => (
                <li key={idx} className="p-3 rounded-xl bg-slate-950/60 border border-slate-800 flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-1.5 shrink-0" />
                  <span className="leading-relaxed">{imp}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-xs text-emerald-400">Your resume satisfies all core ATS rubric checks for this role.</p>
          )}
        </div>
      </div>

      {/* Section Audits & Saved Audit History */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-7 p-6 rounded-2xl border border-slate-800 bg-slate-900 text-white">
          <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
            <FileCheck className="w-4 h-4 text-blue-400" />
            <span>Section Integrity & Layout Diagnostic</span>
          </h3>
          <div className="divide-y divide-slate-800 text-xs">
            {sectionAudits.map((item, idx) => (
              <div key={idx} className="py-3 flex items-center justify-between gap-4">
                <div className="flex items-center gap-2.5">
                  {item.status === 'pass' && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                  {item.status === 'warn' && <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />}
                  {item.status === 'fail' && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                  <span className="font-semibold text-slate-200">{item.section}</span>
                </div>
                <span className="text-slate-400 text-right">{item.note}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 p-6 rounded-2xl border border-slate-800 bg-slate-900 text-white">
          <h3 className="text-sm font-bold mb-3 flex items-center gap-2">
            <History className="w-4 h-4 text-blue-400" />
            <span>Saved Analysis History ({displayedHistory.length})</span>
          </h3>
          {displayedHistory.length > 0 ? (
            <div className="space-y-2">
              {displayedHistory.slice(0, 6).map((entry) => (
                <div key={entry.id} className="p-3 rounded-xl bg-slate-950/70 border border-slate-800 flex items-center justify-between gap-2 text-xs">
                  <div className="min-w-0">
                    <div className="font-semibold text-white truncate">{entry.targetRole || entry.role}</div>
                    <div className="text-[11px] text-slate-400">
                      {entry.date} • {entry.resumeName || 'Resume'} {entry.hasCustomJD ? '• Custom JD' : ''}
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="px-2 py-0.5 rounded-md bg-blue-500/15 text-blue-300 font-bold border border-blue-500/20">
                      {entry.atsScore}/100
                    </span>
                    <button
                      onClick={() => handleDeleteEntry(entry.id)}
                      className="p-1 text-slate-500 hover:text-rose-400 transition"
                      title="Delete History Record"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-xs text-slate-400">No saved audits yet. Click "Save History" above to record snapshots.</p>
          )}
        </div>
      </div>

      {/* STAR Bullet Rewrite Preview */}
      {recommendedBullets.length > 0 && (
        <div className="p-6 rounded-3xl border border-blue-500/30 bg-slate-900 text-white space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-blue-300 flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-blue-300" />
              STAR Bullet Optimization Preview
            </h3>
            {onNavigateToOptimizer && (
              <button onClick={onNavigateToOptimizer} className="text-[11px] text-blue-400 hover:text-blue-300 font-semibold">
                Open STAR Optimizer →
              </button>
            )}
          </div>
          {recommendedBullets.map((item, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-2 text-xs">
              <div className="text-slate-400">
                <span className="font-semibold text-slate-500">Original:</span> {item.original}
              </div>
              <div className="text-white font-medium bg-blue-950/30 p-2.5 rounded-xl border border-blue-500/20">
                <span className="text-blue-400 font-bold block mb-1">Suggested STAR Upgrade:</span>
                {item.suggested}
              </div>
              <p className="text-[10px] text-slate-500 italic">{item.rationale}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
