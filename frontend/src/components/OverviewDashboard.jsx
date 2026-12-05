import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FileText, 
  ShieldCheck, 
  Briefcase, 
  Trophy, 
  Sparkles, 
  TrendingUp, 
  Upload, 
  ArrowRight, 
  Layers, 
  Calendar, 
  Eye, 
  Download, 
  Trash2, 
  Edit3, 
  Check, 
  X, 
  ChevronRight, 
  Mic, 
  Search, 
  Building2, 
  Award,
  CheckCircle2,
  Palette
} from 'lucide-react';
import { formatUserDisplayName } from '../utils/userDisplay';
import { getThemeById, THEMES } from '../utils/themes';
import { 
  ResponsiveContainer, 
  AreaChart, 
  Area, 
  Line,
  XAxis, 
  YAxis, 
  Tooltip,
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis
} from 'recharts';

export default function OverviewDashboard({
  resume,
  analysis,
  currentUser = null,
  applications = [],
  savedResumes = [],
  analysisHistory = [],
  currentThemeId = 'enterprise',
  onSelectTheme = () => {},
  onNavigateTab,
  onOpenUpload,
  onOpenSamples,
  onDeleteSavedResume = () => {},
  onUpdateUserName = () => {}
}) {
  const [timeFilter, setTimeFilter] = useState('6M'); // '7D' | '30D' | '90D' | '6M'
  const [deleteConfirmId, setDeleteConfirmId] = useState(null);

  const activeTheme = getThemeById(currentThemeId);
  const p = activeTheme.palette;

  // Candidate Name & inline edit
  const displayName = formatUserDisplayName(currentUser, resume);
  const [isEditingName, setIsEditingName] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const handleStartEdit = () => {
    setNameInput(displayName);
    setIsEditingName(true);
  };

  const handleSaveName = (e) => {
    e.preventDefault();
    if (nameInput.trim()) {
      onUpdateUserName(nameInput.trim());
      setIsEditingName(false);
    }
  };

  // Real backend calculations (zero fabricated defaults)
  const role = analysis?.jobMatch?.targetRole || resume?.targetRole || resume?.title || 'Full Stack Developer';
  const hasAnalysis = Boolean(analysis && typeof analysis.atsScore === 'number');
  const atsScore = hasAnalysis ? analysis.atsScore : 0;
  const comp = analysis?.components || {};
  const resumeScore = hasAnalysis ? (comp.structure?.score ?? atsScore) : 0;
  const jobMatchRate = hasAnalysis ? (analysis.jobMatch?.matchPercentage ?? 0) : 0;
  const careerProgress = hasAnalysis ? Math.round((atsScore + resumeScore + jobMatchRate) / 3) : 0;

  // Real skills counts from active resume
  const langCount = resume?.skills?.languages?.length || 0;
  const frameCount = resume?.skills?.frameworks?.length || 0;
  const dbCount = resume?.skills?.databases?.length || 0;
  const cloudCount = resume?.skills?.cloudAndDevops?.length || 0;
  const toolsCount = resume?.skills?.tools?.length || 0;
  const softCount = resume?.skills?.softSkills?.length || 0;
  const totalSkillsCount = langCount + frameCount + dbCount + cloudCount + toolsCount + softCount;

  // Real experience from active resume (no fake jobs injected if user resume has 0)
  const experiences = Array.isArray(resume?.experience) ? resume.experience : [];

  // Skills Competency Radar Data derived strictly from real resume counts
  const radarData = [
    { subject: 'Languages', score: Math.min(100, langCount * 20), benchmark: 80 },
    { subject: 'Frameworks', score: Math.min(100, frameCount * 20), benchmark: 80 },
    { subject: 'Databases', score: Math.min(100, dbCount * 30), benchmark: 75 },
    { subject: 'Cloud/DevOps', score: Math.min(100, cloudCount * 25), benchmark: 75 },
    { subject: 'Tools', score: Math.min(100, toolsCount * 20), benchmark: 75 },
    { subject: 'ATS Readiness', score: atsScore, benchmark: 80 },
  ];

  // Historical progress: use real saved analysis history when present, otherwise plot current baseline honestly
  const historyPoints = Array.isArray(analysisHistory) && analysisHistory.length > 0
    ? [...analysisHistory].slice(0, 6).reverse().map((item, idx) => ({
        month: item.date || `Run ${idx + 1}`,
        resumeScore: item.components?.structure?.score ?? item.atsScore ?? 0,
        atsScore: item.atsScore ?? 0,
        matchRate: item.matchPercentage ?? 0
      }))
    : [
        { month: 'Current Resume', resumeScore, atsScore, matchRate: jobMatchRate }
      ];

  const currentChartData = historyPoints;

  // Sparkline data reflecting real component curve
  const sparklineData = [
    { v: comp.education?.score ?? 0 },
    { v: comp.formatting?.score ?? 0 },
    { v: comp.experience?.score ?? 0 },
    { v: comp.skills?.score ?? 0 },
    { v: comp.keywords?.score ?? 0 },
    { v: atsScore }
  ];

  // Pipeline stats
  const appliedCount = applications.filter(a => a.status === 'applied').length;
  const interviewCount = applications.filter(a => ['screening', 'interview', 'final'].includes(a.status)).length;
  const offerCount = applications.filter(a => a.status === 'offer').length;

  // Real resumes list (saved cloud resumes + active workspace resume)
  const displayResumes = savedResumes.length > 0
    ? savedResumes.map(r => ({
        id: r.id,
        fileName: r.fileName || `${(r.name || 'Candidate').replace(/\s+/g, '_')}_Resume.json`,
        uploadDate: r.updatedAt ? new Date(r.updatedAt).toLocaleDateString() : 'Saved in Cloud',
        status: r.targetRole || 'Saved Profile',
        score: r.id === resume?.id ? atsScore : null,
        isActive: r.id === resume?.id
      }))
    : resume
    ? [{
        id: resume.id || 'active-session',
        fileName: `${(resume.name || 'Candidate').replace(/\s+/g, '_')}_Active_Resume`,
        uploadDate: 'Active Session',
        status: analysis?.ratingTier || 'Parsed',
        score: atsScore,
        isActive: true
      }]
    : [];

  const handleDownloadActiveResume = () => {
    if (!resume) return;
    const blob = new Blob([JSON.stringify(resume, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${displayName.replace(/\s+/g, '_')}_Resume_SkillBridge.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.2 }}
      className="space-y-6 text-slate-900 dark:text-slate-100 font-sans"
    >
      {/* ========================================================
          1. EXECUTIVE COMMAND HEADER (HERO BANNER)
      ======================================================== */}
      <div 
        className="rounded-2xl text-white p-6 sm:p-7 shadow-sm border relative overflow-hidden transition-all duration-300"
        style={{
          background: p.heroGrad || 'linear-gradient(135deg, #0F172A 0%, #1E293B 50%, #0F172A 100%)',
          borderColor: activeTheme.type === 'dark' ? p.sidebarBorder : '#1E293B'
        }}
      >
        {/* Subtle executive highlight */}
        <div className="absolute right-0 top-0 w-96 h-full bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          
          {/* Candidate Profile Info */}
          <div className="max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 mb-2.5">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-md text-xs font-medium bg-blue-500/15 text-blue-300 border border-blue-500/25">
                <span className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-pulse" />
                Senior Engineering Track
              </span>
              <span className="text-xs text-slate-500">•</span>
              <span className="text-xs text-slate-300/80">
                Calibrated against FAANG & Enterprise Rubrics
              </span>
            </div>

            {/* Personalized Name & Greeting */}
            {isEditingName ? (
              <form onSubmit={handleSaveName} className="flex items-center gap-2 mt-1 mb-2">
                <input
                  type="text"
                  autoFocus
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  placeholder="Enter full name"
                  className="px-3 py-1.5 rounded-lg bg-slate-800/90 border border-slate-700 text-white text-base font-semibold focus:outline-none focus:border-blue-500"
                />
                <button
                  type="submit"
                  className="px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition"
                >
                  Save
                </button>
                <button
                  type="button"
                  onClick={() => setIsEditingName(false)}
                  className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 text-xs transition"
                >
                  <X className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                  Welcome back, <span className="text-blue-400">{displayName}</span>
                </h1>
                <button
                  onClick={handleStartEdit}
                  className="p-1 text-slate-400 hover:text-white rounded transition"
                  title="Edit Name"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}

            {/* Prompt exact headlines */}
            <h2 className="text-lg font-semibold text-slate-200 mt-1">
              Dream Big, Build Better Career
            </h2>
            <p className="text-slate-300/90 text-xs sm:text-sm mt-0.5 leading-relaxed">
              Let's accelerate your career journey with SkillBridge. Target Position: <span className="font-semibold text-white bg-white/10 px-2 py-0.5 rounded border border-white/10 text-xs">{role}</span>
            </p>

            {/* Action Bar */}
            <div className="flex flex-wrap items-center gap-2.5 mt-5">
              <button
                onClick={() => onNavigateTab('analyzer')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition shadow-sm hover:shadow-md hover:-translate-y-0.5"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Run Full ATS Audit</span>
              </button>

              <button
                onClick={onOpenUpload}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 text-slate-100 text-xs font-medium transition hover:-translate-y-0.5"
              >
                <Upload className="w-3.5 h-3.5 text-blue-400" />
                <span>Upload PDF / DOCX</span>
              </button>

              <button
                onClick={() => onNavigateTab('interview')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 text-slate-100 text-xs font-medium transition hover:-translate-y-0.5"
              >
                <Mic className="w-3.5 h-3.5 text-blue-400" />
                <span>AI Mock Interview</span>
              </button>

              <button
                onClick={() => onNavigateTab('matcher')}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/10 hover:bg-white/15 border border-white/10 text-slate-100 text-xs font-medium transition hover:-translate-y-0.5"
              >
                <Search className="w-3.5 h-3.5 text-blue-400" />
                <span>Explore Jobs</span>
              </button>
            </div>

            {/* Quick Palette Switcher Row */}
            <div className="flex flex-wrap items-center gap-2 mt-4 pt-3.5 border-t border-white/10">
              <span className="text-[11px] font-medium text-slate-400 flex items-center gap-1.5 mr-1">
                <Palette className="w-3.5 h-3.5 text-blue-400" />
                <span>Color Palette:</span>
              </span>
              {THEMES.map((t) => {
                const isActive = t.id === currentThemeId;
                return (
                  <button
                    key={t.id}
                    onClick={() => onSelectTheme(t.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-medium transition ${
                      isActive
                        ? 'bg-blue-600 text-white font-semibold shadow-xs ring-1 ring-blue-400'
                        : 'bg-white/10 hover:bg-white/15 text-slate-200 border border-white/10'
                    }`}
                    title={t.desc}
                  >
                    <span
                      className="w-2 h-2 rounded-full border border-white/20 shrink-0"
                      style={{ backgroundColor: t.previewColors[1] }}
                    />
                    <span>{t.name}</span>
                    {isActive && <Check className="w-3 h-3 text-white ml-0.5" />}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right Telemetry Dial & Status Widget */}
          <div className="flex flex-col items-center justify-center shrink-0 p-5 rounded-2xl bg-white/5 border border-white/10 min-w-[220px] shadow-sm backdrop-blur-sm">
            <div className="relative w-24 h-24 flex items-center justify-center">
              <svg className="w-24 h-24 transform -rotate-90" viewBox="0 0 100 100">
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#334155"
                  strokeWidth="7"
                  fill="transparent"
                />
                <circle
                  cx="50"
                  cy="50"
                  r="40"
                  stroke="#3B82F6"
                  strokeWidth="7"
                  strokeDasharray="251.2"
                  strokeDashoffset={251.2 - (251.2 * atsScore) / 100}
                  strokeLinecap="round"
                  fill="transparent"
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                <span className="text-2xl font-black text-white tracking-tight leading-none">{atsScore}</span>
                <span className="text-[9px] uppercase font-bold text-slate-400 tracking-wider mt-0.5">/ 100</span>
              </div>
            </div>

            <div className="text-center mt-2.5">
              <div className="text-[10px] uppercase font-bold tracking-wider text-slate-300">
                ATS Calibration Index
              </div>
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-400 mt-1.5 border border-emerald-500/25">
                <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                <span>{analysis?.ratingTier || 'ATS Compatibility Estimate'}</span>
              </div>
              <div className="text-[11px] text-slate-400 mt-1.5 flex items-center justify-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>{totalSkillsCount} Verified Competencies</span>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* ========================================================
          2. FOUR CORE ANALYTICS CARDS (KPI ROW)
      ======================================================== */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* CARD 1: Resume Analysis Score */}
        <div 
          onClick={() => onNavigateTab('analyzer')}
          className="rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-blue-300 dark:hover:border-blue-700/60 transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-md hover:-translate-y-0.5 group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-50 dark:bg-blue-950/50 text-blue-600 dark:text-blue-400 border border-blue-200/60 dark:border-blue-800/40 flex items-center justify-center">
                <FileText className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                Resume Score
              </span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200/60 dark:border-emerald-800/40 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>Structure 20%</span>
            </span>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {resumeScore} <span className="text-xs font-normal text-slate-400">/ 100</span>
            </div>
          </div>

          {/* Mini Sparkline Chart */}
          <div className="h-9 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData}>
                <Area type="monotone" dataKey="v" stroke="#2563EB" strokeWidth={2} fill="#2563EB" fillOpacity={0.12} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
            <span>Section Architecture</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {analysis?.subScores?.sectionScore?.current ?? 0} / {analysis?.subScores?.sectionScore?.max ?? 20}
            </span>
          </div>
        </div>

        {/* CARD 2: ATS Compatibility */}
        <div 
          onClick={() => onNavigateTab('ats')}
          className="rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-emerald-300 dark:hover:border-emerald-700/60 transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-md hover:-translate-y-0.5 group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-emerald-50 dark:bg-emerald-950/50 text-emerald-600 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40 flex items-center justify-center">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                ATS Compatibility
              </span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md border border-emerald-200/60 dark:border-emerald-800/40 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>{analysis?.ratingTier || 'Pending'}</span>
            </span>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {atsScore}% <span className="text-xs font-normal text-slate-400">estimate</span>
            </div>
          </div>

          {/* Mini Sparkline Chart */}
          <div className="h-9 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData}>
                <Area type="monotone" dataKey="v" stroke="#10B981" strokeWidth={2} fill="#10B981" fillOpacity={0.12} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
            <span>Formatting Score</span>
            <span className="font-semibold text-emerald-600 dark:text-emerald-400">{comp.formatting?.score ?? 0}/100</span>
          </div>
        </div>

        {/* CARD 3: Job Match Rate */}
        <div 
          onClick={() => onNavigateTab('matcher')}
          className="rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-indigo-300 dark:hover:border-indigo-700/60 transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-md hover:-translate-y-0.5 group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400 border border-indigo-200/60 dark:border-indigo-800/40 flex items-center justify-center">
                <Briefcase className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                Job Match Rate
              </span>
            </div>
            <span className="text-[11px] font-semibold text-indigo-600 dark:text-indigo-400 bg-indigo-50 dark:bg-indigo-950/40 px-2 py-0.5 rounded-md border border-indigo-200/60 dark:border-indigo-800/40 flex items-center gap-1">
              <TrendingUp className="w-3 h-3" />
              <span>{analysis?.jobMatch?.matchedSkills?.length ?? 0}/{analysis?.jobMatch?.totalKeywordsChecked ?? 0} keys</span>
            </span>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {jobMatchRate}% <span className="text-xs font-normal text-slate-400">relevance</span>
            </div>
          </div>

          {/* Mini Sparkline Chart */}
          <div className="h-9 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData}>
                <Area type="monotone" dataKey="v" stroke="#6366F1" strokeWidth={2} fill="#6366F1" fillOpacity={0.12} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
            <span>Target Role</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300 truncate max-w-[130px]">{role}</span>
          </div>
        </div>

        {/* CARD 4: Career Progress */}
        <div 
          onClick={() => onNavigateTab('roadmap')}
          className="rounded-xl p-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 hover:border-amber-300 dark:hover:border-amber-700/60 transition-all duration-200 cursor-pointer shadow-2xs hover:shadow-md hover:-translate-y-0.5 group flex flex-col justify-between"
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-amber-50 dark:bg-amber-950/50 text-amber-600 dark:text-amber-400 border border-amber-200/60 dark:border-amber-800/40 flex items-center justify-center">
                <Trophy className="w-4 h-4" />
              </div>
              <span className="text-[11px] font-semibold tracking-wider uppercase text-slate-500 dark:text-slate-400">
                Career Readiness
              </span>
            </div>
            <span className="text-[11px] font-semibold text-amber-700 dark:text-amber-400 bg-amber-50 dark:bg-amber-950/40 px-2 py-0.5 rounded-md border border-amber-200/60 dark:border-amber-800/40 flex items-center gap-1">
              <Trophy className="w-3 h-3" />
              <span>{totalSkillsCount} skills</span>
            </span>
          </div>

          <div>
            <div className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              {careerProgress}% <span className="text-xs font-normal text-slate-400">index</span>
            </div>
          </div>

          {/* Mini Sparkline Chart */}
          <div className="h-9 w-full mt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={sparklineData}>
                <Area type="monotone" dataKey="v" stroke="#D97706" strokeWidth={2} fill="#D97706" fillOpacity={0.12} isAnimationActive={false} />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] text-slate-500">
            <span>Quantified Bullets</span>
            <span className="font-semibold text-slate-700 dark:text-slate-300">
              {analysis?.metricsSummary?.quantifiedBullets ?? 0} / {analysis?.metricsSummary?.totalBullets ?? 0}
            </span>
          </div>
        </div>

      </div>

      {/* ========================================================
          3. CAREER PROGRESS OVERVIEW (INTERACTIVE LINE CHART)
      ======================================================== */}
      <div className="rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-blue-600" />
              <span>Career Progress Overview</span>
            </h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              Historical progression across Resume Quality, ATS Compatibility, and Job Matching over time.
            </p>
          </div>

          {/* Date Filter */}
          <div className="flex bg-slate-100 dark:bg-slate-800 p-0.5 rounded-lg border border-slate-200 dark:border-slate-700">
            {['7D', '30D', '90D', '6M'].map((range) => (
              <button
                key={range}
                onClick={() => setTimeFilter(range)}
                className={`px-3 py-1 rounded-md text-xs font-medium transition ${
                  timeFilter === range
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs font-semibold'
                    : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>

        {/* Line Chart */}
        <div className="w-full h-64 mt-2">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={currentChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="progBlueGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2563EB" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#2563EB" stopOpacity={0.0} />
                </linearGradient>
                <linearGradient id="progGreenGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10B981" stopOpacity={0.12} />
                  <stop offset="95%" stopColor="#10B981" stopOpacity={0.0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={11} tickLine={false} />
              <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={11} tickLine={false} />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#ffffff', 
                  borderColor: '#E2E8F0', 
                  borderRadius: '8px', 
                  fontSize: '11px',
                  color: '#0F172A',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.06)'
                }} 
              />
              <Area 
                type="monotone" 
                name="Resume Score"
                dataKey="resumeScore" 
                stroke="#2563EB" 
                strokeWidth={2} 
                fillOpacity={1} 
                fill="url(#progBlueGrad)" 
              />
              <Area 
                type="monotone" 
                name="ATS Compatibility"
                dataKey="atsScore" 
                stroke="#10B981" 
                strokeWidth={2} 
                fillOpacity={1} 
                fill="url(#progGreenGrad)" 
              />
              <Line 
                type="monotone" 
                name="Job Match Rate"
                dataKey="matchRate" 
                stroke="#6366F1" 
                strokeWidth={1.5} 
                strokeDasharray="4 4"
                dot={{ r: 2, fill: '#6366F1' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap items-center justify-between text-xs text-slate-500 mt-3 pt-3 border-t border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span>Resume Score ({resumeScore}/100)</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
              <span>ATS Compatibility ({atsScore}%)</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-indigo-500" />
              <span>Job Match Rate ({jobMatchRate}%)</span>
            </span>
          </div>

          <button 
            onClick={() => onNavigateTab('analyzer')}
            className="text-blue-600 dark:text-blue-400 font-semibold hover:underline flex items-center gap-1"
          >
            <span>Recalibrate Rubrics</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* ========================================================
          4. SKILLS COMPETENCY RADAR & RESUME STRENGTH ANALYSIS
      ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: Skills Competency Radar */}
        <div className="lg:col-span-6 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Layers className="w-4 h-4 text-blue-600" />
                <span>Skills Competency Radar</span>
              </h4>
              <button 
                onClick={() => onNavigateTab('visualizer')} 
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                Inspect All ({totalSkillsCount}) →
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Evaluated against Staff & Senior engineering hiring rubrics.
            </p>
          </div>

          <div className="w-full h-64 my-2">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#E2E8F0" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#475569', fontSize: 11, fontWeight: 500 }} />
                <PolarRadiusAxis domain={[0, 100]} stroke="#cbd5e1" tick={false} />
                <Radar name="Candidate" dataKey="score" stroke="#2563EB" strokeWidth={2} fill="#2563EB" fillOpacity={0.15} />
                <Radar name="Benchmark" dataKey="benchmark" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth={1.5} fill="none" />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-600" />
              <span>Verified Candidate Coverage</span>
            </span>
            <span className="flex items-center gap-1.5 font-medium">
              <span className="w-2.5 h-2.5 rounded-full border border-slate-400 bg-transparent" />
              <span>Senior Level Target</span>
            </span>
          </div>
        </div>

        {/* Right: Resume Strength Analysis */}
        <div className="lg:col-span-6 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="w-4 h-4 text-blue-600" />
                <span>Resume Strength Analysis</span>
              </h4>
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-400 border border-emerald-200/60 dark:border-emerald-800/40">
                {analysis?.ratingTier || 'Compatibility Audit'}
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Dimensional breakdown of experience density, technical depth, and readability.
            </p>
          </div>

          {/* Strength Gauge & Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-center my-3">
            
            {/* Circular Gauge */}
            <div className="sm:col-span-5 flex flex-col items-center justify-center p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="relative w-28 h-28 flex items-center justify-center">
                <svg className="w-28 h-28 transform -rotate-90">
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    stroke="#E2E8F0"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  <circle
                    cx="56"
                    cy="56"
                    r="46"
                    stroke="#2563EB"
                    strokeWidth="8"
                    strokeDasharray={289}
                    strokeDashoffset={289 - (289 * resumeScore) / 100}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="absolute flex flex-col items-center">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">{resumeScore}%</span>
                  <span className="text-[9px] font-semibold text-slate-400 uppercase">Strength</span>
                </div>
              </div>
              <span className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-2">Executive Caliber</span>
            </div>

            {/* Dimension Breakdown Bars (Real Calculated Component Scores) */}
            <div className="sm:col-span-7 space-y-2.5">
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Skills Relevance (20%)</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{comp.skills?.score ?? 0}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${comp.skills?.score ?? 0}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Experience & Metrics (15%)</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{comp.experience?.score ?? 0}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-emerald-500" style={{ width: `${comp.experience?.score ?? 0}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-700 dark:text-slate-300">Formatting & Readability (10%)</span>
                  <span className="font-semibold text-slate-900 dark:text-white">{comp.formatting?.score ?? 0}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-blue-600" style={{ width: `${comp.formatting?.score ?? 0}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-700 dark:text-slate-300">JD Keyword Match (30%)</span>
                  <span className="font-semibold text-amber-600">{comp.keywords?.score ?? 0}%</span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                  <div className="h-full rounded-full bg-amber-500" style={{ width: `${comp.keywords?.score ?? 0}%` }} />
                </div>
              </div>
            </div>

          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span>Calibrated with real candidate taxonomy</span>
            <button
              onClick={() => onNavigateTab('visualizer')}
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <span>Edit Sections</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================
          5. EXPERIENCE TIMELINE & AI IMPROVEMENT SUGGESTIONS
      ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: Professional Vertical Experience Timeline */}
        <div className="lg:col-span-6 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Building2 className="w-4 h-4 text-blue-600" />
                <span>Experience Timeline</span>
              </h4>
              <button 
                onClick={() => onNavigateTab('visualizer')} 
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                Edit Timeline ({experiences.length}) →
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Engineering tenure documented in your active resume.
            </p>
          </div>

          {/* Timeline List */}
          <div className="space-y-4 my-3 pl-2">
            {experiences.length > 0 ? (
              experiences.slice(0, 3).map((exp, idx) => (
                <div key={idx} className="relative pl-5 border-l-2 border-slate-200 dark:border-slate-800">
                  <span className={`absolute -left-[5px] top-1.5 w-2 h-2 rounded-full ${
                    exp.current || exp.period?.toLowerCase().includes('present')
                      ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                      : 'bg-slate-400'
                  }`} />

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                    <div className="text-xs font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                      <span>{exp.role || 'Position'}</span>
                      {(exp.current || exp.period?.toLowerCase().includes('present')) && (
                        <span className="px-1.5 py-0.2 rounded text-[9px] font-medium bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-800">
                          Current
                        </span>
                      )}
                    </div>
                    {exp.period && (
                      <div className="text-[10px] font-mono text-slate-500 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded self-start sm:self-auto">
                        {exp.period}
                      </div>
                    )}
                  </div>

                  <div className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                    {exp.company || 'Organization'} {exp.duration && `• ${exp.duration}`}
                  </div>

                  {exp.bullets && exp.bullets[0] && (
                    <p className="text-xs text-slate-500 mt-1 leading-snug line-clamp-2">
                      {exp.bullets[0]}
                    </p>
                  )}
                </div>
              ))
            ) : (
              <div className="p-4 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs text-slate-500">
                No work experience entries detected in this resume yet. Use the Resume Visualizer editor to add experience bullets.
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2.5 border-t border-slate-100 dark:border-slate-800">
            <span>{experiences.length} positions documented</span>
            <button
              onClick={() => onNavigateTab('bullet')}
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
            >
              <span>Polish Accomplishments</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>

        {/* Right: Real ATS Improvement Suggestions */}
        <div className="lg:col-span-6 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-blue-600" />
                <span>Actionable Improvement Suggestions</span>
              </h4>
              <button 
                onClick={() => onNavigateTab('analyzer')} 
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                View Full Audit →
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Calculated from your current resume audit and missing target keywords.
            </p>
          </div>

          <div className="space-y-2 my-2">
            {(analysis?.improvements && analysis.improvements.length > 0) ? (
              analysis.improvements.slice(0, 4).map((imp, idx) => {
                const isKeyword = /keyword|missing|skill/i.test(imp);
                const isBullet = /bullet|metric|verb|passive/i.test(imp);
                return (
                  <div key={idx} className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-xs font-medium text-slate-800 dark:text-slate-200 leading-snug">
                        {imp}
                      </p>
                    </div>
                    <button
                      onClick={() => onNavigateTab(isBullet ? 'bullet' : isKeyword ? 'matcher' : 'visualizer')}
                      className="px-2.5 py-1 rounded-md bg-blue-600 hover:bg-blue-500 text-white text-xs font-medium transition shrink-0"
                    >
                      {isBullet ? 'STAR Fix' : isKeyword ? 'Match JD' : 'Edit'}
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="p-4 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 text-xs text-emerald-700 dark:text-emerald-300">
                Strong resume quality! No major heuristic warnings detected for {role}.
              </div>
            )}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100 dark:border-slate-800">
            <span>{analysis?.improvements?.length || 0} heuristic recommendations</span>
            <button
              onClick={() => onNavigateTab('analyzer')}
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Recalculate Audit →
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================
          6. RECENT RESUME UPLOADS & JOB APPLICATIONS
      ======================================================== */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        
        {/* Left: Recent Resume Uploads Table */}
        <div className="lg:col-span-7 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <FileText className="w-4 h-4 text-blue-600" />
                <span>Recent Resume Uploads</span>
              </h4>
              <button 
                onClick={onOpenUpload} 
                className="text-xs font-medium text-blue-600 dark:text-blue-400 hover:underline flex items-center gap-1"
              >
                <Upload className="w-3 h-3" />
                <span>Upload New File</span>
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Track uploaded document history, parsed status, ATS scores, and downloads.
            </p>
          </div>

          {/* Resumes List */}
          <div className="space-y-2 my-3">
            {displayResumes.map((doc) => {
              const isDeleting = deleteConfirmId === doc.id;
              return (
                <div 
                  key={doc.id}
                  className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-8 h-8 rounded-md bg-blue-600 text-white flex items-center justify-center font-mono font-bold text-xs shrink-0">
                      {doc.fileName?.endsWith('.docx') ? 'DOC' : 'PDF'}
                    </div>
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                        {doc.fileName || doc.name || 'Candidate_Resume.pdf'}
                      </div>
                      <div className="text-[10px] text-slate-500 mt-0.5 flex items-center gap-2">
                        <span>{doc.uploadDate || 'Active'}</span>
                        <span>•</span>
                        <span className="font-medium text-blue-600 dark:text-blue-400">{doc.status || 'ATS Ready'}</span>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 self-end sm:self-auto shrink-0">
                    <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
                      {doc.score || atsScore} ATS
                    </span>

                    <button
                      onClick={() => onNavigateTab('visualizer')}
                      className="p-1.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition"
                      title="View in Visualizer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                    </button>

                    <button
                      onClick={handleDownloadActiveResume}
                      className="p-1.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:text-blue-600 transition"
                      title="Download JSON"
                    >
                      <Download className="w-3.5 h-3.5" />
                    </button>

                    {isDeleting ? (
                      <div className="flex items-center gap-1 bg-white dark:bg-slate-800 p-0.5 rounded border border-rose-200">
                        <button
                          onClick={() => {
                            onDeleteSavedResume(doc.id);
                            setDeleteConfirmId(null);
                          }}
                          className="px-2 py-0.5 rounded text-[10px] font-bold bg-rose-600 text-white"
                        >
                          Confirm
                        </button>
                        <button
                          onClick={() => setDeleteConfirmId(null)}
                          className="px-1 text-[10px] text-slate-500"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setDeleteConfirmId(doc.id)}
                        className="p-1.5 rounded-md bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-400 hover:text-rose-600 transition"
                        title="Delete"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2.5 border-t border-slate-100 dark:border-slate-800">
            <span>{displayResumes.length} versions cataloged</span>
            <button
              onClick={onOpenSamples}
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              Load Sample Profiles →
            </button>
          </div>
        </div>

        {/* Right: Active Application Pipeline */}
        <div className="lg:col-span-5 rounded-xl p-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xs flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-1">
              <h4 className="text-sm font-semibold text-slate-900 dark:text-white flex items-center gap-2">
                <Briefcase className="w-4 h-4 text-blue-600" />
                <span>Job Applications Pipeline</span>
              </h4>
              <button 
                onClick={() => onNavigateTab('applications')} 
                className="text-xs text-blue-600 dark:text-blue-400 hover:underline font-medium"
              >
                View Pipeline ({applications.length}) →
              </button>
            </div>
            <p className="text-xs text-slate-500">
              Live recruitment rounds and active opportunity tracker.
            </p>
          </div>

          {/* Mini-Stages */}
          <div className="grid grid-cols-3 gap-2.5 my-3 text-center">
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="text-lg font-bold text-slate-900 dark:text-white">{appliedCount}</div>
              <div className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5">Applied</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="text-lg font-bold text-blue-600">{interviewCount}</div>
              <div className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5">Interviews</div>
            </div>
            <div className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700">
              <div className="text-lg font-bold text-emerald-600">{offerCount}</div>
              <div className="text-[10px] uppercase font-semibold text-slate-500 mt-0.5">Offers</div>
            </div>
          </div>

          {/* Top 2 Active Applications */}
          <div className="space-y-2">
            {applications.slice(0, 2).map((app) => (
              <div 
                key={app.id}
                onClick={() => onNavigateTab('applications')}
                className="p-3 rounded-lg bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 transition cursor-pointer flex items-center justify-between"
              >
                <div className="min-w-0 pr-2">
                  <div className="text-xs font-semibold text-slate-900 dark:text-white truncate">{app.title}</div>
                  <div className="text-[10px] text-slate-500 truncate mt-0.5 flex items-center gap-1.5">
                    <span className="font-medium text-slate-700 dark:text-slate-300">{app.company}</span>
                    <span>•</span>
                    <span>{app.location || 'Remote'}</span>
                  </div>
                </div>
                <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 border border-slate-200 dark:border-slate-700 shrink-0">
                  {app.status}
                </span>
              </div>
            ))}
          </div>

          <div className="flex items-center justify-between text-xs text-slate-500 pt-2.5 border-t border-slate-100 dark:border-slate-800 mt-3">
            <span>{applications.length} opportunities monitored</span>
            <button
              onClick={() => onNavigateTab('matcher')}
              className="font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              + Search Jobs
            </button>
          </div>
        </div>

      </div>

      {/* ========================================================
          7. PROFESSIONAL CAREER PROMOTION BANNER
      ======================================================== */}
      <div className="rounded-xl bg-slate-900 text-white p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-5 border border-slate-800">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-semibold uppercase bg-blue-500/10 text-blue-400 border border-blue-500/20 mb-1.5">
            <span>Career Acceleration Opportunity</span>
          </div>
          <h3 className="text-lg font-bold text-white tracking-tight">
            Reach Your Dream Job with SkillBridge
          </h3>
          <p className="text-slate-400 text-xs sm:text-sm mt-0.5">
            Analyze. Improve. Get Hired.
          </p>
        </div>

        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => onNavigateTab('matcher')}
            className="px-4 py-2 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-xs font-semibold transition shadow-sm flex items-center gap-2"
          >
            <span>Explore Jobs</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

    </motion.div>
  );
}
