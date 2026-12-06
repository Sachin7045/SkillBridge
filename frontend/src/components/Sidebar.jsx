import React from 'react';
import { 
  LayoutDashboard, 
  FileText, 
  ShieldCheck, 
  Search, 
  Mic, 
  GitFork, 
  Wand2, 
  GitBranch,
  Briefcase,
  BarChart3, 
  Settings as SettingsIcon,
  ChevronLeft,
  ChevronRight,
  Crown,
  ArrowRight,
  LogIn,
  LogOut,
  Sparkles,
  MessageSquare,
  History,
  FileCheck,
  Home,
  Building2,
  GitCompareArrows,
  Highlighter
} from 'lucide-react';
import { formatUserDisplayName } from '../utils/userDisplay';
import { getThemeById } from '../utils/themes';

export default function Sidebar({
  activeTab,
  setActiveTab,
  isCollapsed,
  setIsCollapsed,
  atsScore = 88,
  currentUser = null,
  currentResume = null,
  currentThemeId = 'enterprise',
  onLogout = () => {},
  onOpenHistory = () => {}
}) {
  const displayName = formatUserDisplayName(currentUser, currentResume);
  const activeTheme = getThemeById(currentThemeId);
  const p = activeTheme.palette;

  // Core Navigation Items grouped cleanly
  const primaryNav = [
    { id: 'landing', label: 'Home Page', icon: Home },
    { id: 'overview', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'analyzer', label: 'Resume Analyzer', icon: ShieldCheck },
    { id: 'ats', label: 'ATS Checker', icon: FileCheck, badge: `${atsScore}%` },
    { id: 'visualizer', label: 'Resume Visualizer', icon: FileText },
    { id: 'highlights', label: 'Resume Highlights', icon: Highlighter },
    { id: 'compare', label: 'Version Comparison', icon: GitCompareArrows },
    { id: 'matcher', label: 'Job Matcher', icon: Search },
    { id: 'applications', label: 'Applications Tracker', icon: Briefcase },
    { id: 'coverletter', label: 'Cover Letter', icon: Sparkles },
    { id: 'interview', label: 'AI Mock Interview', icon: Mic },
    { id: 'tcs-wipro', label: 'TCS & Wipro Prep', icon: Building2, badge: 'ALL' },
    { id: 'bullet', label: 'STAR Bullet Optimizer', icon: Wand2 },
    { id: 'skillgap', label: 'Skill Gap Analyzer', icon: GitBranch },
    { id: 'roadmap', label: 'Career Roadmap', icon: GitFork },
    { id: 'analytics', label: 'Deep Analytics', icon: BarChart3 },
    { id: 'github', label: 'GitHub Analyzer', icon: ArrowRight },
    { id: 'history', label: 'Document History', icon: History },
    { id: 'settings', label: 'Settings', icon: SettingsIcon },
  ];

  return (
    <aside 
      style={{
        backgroundColor: p.sidebar,
        borderColor: p.sidebarBorder
      }}
      className={`fixed top-0 bottom-0 left-0 z-40 border-r shadow-xl transition-all duration-300 flex flex-col justify-between select-none ${
        isCollapsed ? 'w-[72px]' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="flex-1 overflow-y-auto no-scrollbar">
        <div 
          style={{ borderColor: p.sidebarBorder }}
          className="h-16 flex items-center justify-between px-4 border-b"
        >
          <div 
            onClick={() => setActiveTab('overview')}
            className="flex items-center gap-3 cursor-pointer group overflow-hidden"
          >
            {/* Elegant Logo Emblem */}
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center shadow-sm shrink-0 font-bold text-sm">
              S
            </div>

            {!isCollapsed && (
              <div className="flex flex-col min-w-0">
                <span className="font-bold text-sm text-white tracking-tight truncate">
                  Skill<span className="text-blue-400">Bridge</span>
                </span>
                <span className="text-[10px] text-slate-400 truncate tracking-wide">Enterprise Career Studio</span>
              </div>
            )}
          </div>

          <button
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="hidden md:flex p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-white/10 transition"
            title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
          >
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        </div>

        {/* AI Assistant Quick Shortcut */}
        <div className="px-3 pt-3 pb-1">
          <button
            onClick={() => setActiveTab('chat')}
            className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
              activeTab === 'chat'
                ? 'bg-blue-600 text-white font-semibold shadow-sm'
                : 'bg-white/5 text-slate-200 hover:bg-white/10 hover:text-white'
            } ${isCollapsed ? 'justify-center px-2' : ''}`}
            title={isCollapsed ? "AI Career Chatbot" : undefined}
          >
            <MessageSquare className="w-4 h-4 shrink-0" />
            {!isCollapsed && (
              <div className="flex-1 flex items-center justify-between text-left">
                <span className="truncate">Career Advisor</span>
                <span className="text-[9px] bg-blue-500/20 text-blue-300 px-1.5 py-0.5 rounded font-mono font-medium">
                  AI
                </span>
              </div>
            )}
          </button>
        </div>

        {/* Navigation List */}
        <div className="p-3 space-y-0.5">
          {!isCollapsed && (
            <div className="px-2.5 pt-2 pb-1 text-[10px] font-semibold tracking-wider uppercase text-slate-400">
              Platform
            </div>
          )}

          {primaryNav.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id || 
              (item.id === 'ats' && activeTab === 'ats') ||
              (item.id === 'skillgap' && activeTab === 'skillgap') ||
              (item.id === 'history' && activeTab === 'history');

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'history') {
                    onOpenHistory();
                  } else {
                    setActiveTab(item.id);
                  }
                }}
                title={isCollapsed ? item.label : undefined}
                className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs transition-colors relative ${
                  isActive
                    ? 'bg-blue-600 text-white font-semibold shadow-sm'
                    : 'text-slate-300 hover:text-white hover:bg-white/10 font-normal'
                } ${isCollapsed ? 'justify-center' : ''}`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-slate-400'}`} />

                {!isCollapsed && (
                  <div className="flex-1 flex items-center justify-between min-w-0">
                    <span className="truncate">{item.label}</span>
                    {item.badge && (
                      <span className={`text-[10px] font-mono px-1.5 py-0.2 rounded ${
                        isActive 
                          ? 'bg-blue-700 text-white' 
                          : 'bg-white/10 text-slate-300'
                      }`}>
                        {item.badge}
                      </span>
                    )}
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Footer Area: Plan & Profile */}
      <div 
        style={{ borderColor: p.sidebarBorder }}
        className="p-3 space-y-2 border-t"
      >
        {/* Subtle Pro Tier Box */}
        {!isCollapsed && (
          <div className="rounded-xl p-3 bg-white/5 border border-white/10 text-xs">
            <div className="flex items-center justify-between mb-1">
              <span className="font-semibold text-white flex items-center gap-1.5">
                <Crown className="w-3.5 h-3.5 text-amber-400" />
                <span>Professional Plan</span>
              </span>
              <span className="text-[9px] uppercase px-1.5 py-0.2 rounded bg-emerald-500/20 text-emerald-400 font-medium">
                Active
              </span>
            </div>
            <p className="text-[11px] text-slate-400 leading-snug">
              Unlimited ATS evaluations & live mock interviews enabled.
            </p>
          </div>
        )}

        {/* User Profile Pill */}
        <div className={`p-2 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between ${
          isCollapsed ? 'justify-center' : ''
        }`}>
          <div 
            onClick={() => setActiveTab('login')} 
            className="flex items-center gap-2.5 cursor-pointer min-w-0"
            title="Profile & Settings"
          >
            <div className="w-7 h-7 rounded-full bg-slate-700 text-white flex items-center justify-center text-xs font-bold shrink-0">
              {displayName ? displayName.charAt(0).toUpperCase() : 'C'}
            </div>
            {!isCollapsed && (
              <div className="flex flex-col min-w-0 text-left">
                <span className="text-xs font-semibold text-white truncate max-w-[120px]">
                  {displayName}
                </span>
                <span className="text-[10px] text-slate-400 truncate max-w-[120px]">
                  {currentUser?.email || 'Verified Candidate'}
                </span>
              </div>
            )}
          </div>

          {!isCollapsed && currentUser && (
            <button
              onClick={onLogout}
              className="p-1 text-slate-400 hover:text-rose-400 rounded-md transition"
              title="Sign Out"
            >
              <LogOut className="w-3.5 h-3.5" />
            </button>
          )}

          {!isCollapsed && !currentUser && (
            <button
              onClick={() => setActiveTab('login')}
              className="p-1 text-slate-400 hover:text-white rounded-md transition"
              title="Sign In"
            >
              <LogIn className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </aside>
  );
}
