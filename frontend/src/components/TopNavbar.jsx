import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, 
  Bell, 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Command, 
  ChevronDown, 
  Upload, 
  LogOut, 
  User,
  ShieldCheck,
  Sparkles,
  ExternalLink,
  Palette,
  Check
} from 'lucide-react';
import { formatUserDisplayName } from '../utils/userDisplay';
import { THEMES } from '../utils/themes';

export default function TopNavbar({
  activeTab,
  onOpenUpload,
  onOpenSamples,
  onOpenApiKey,
  hasApiKey,
  currentResumeName,
  currentResume = null,
  onPrint,
  theme,
  currentThemeId = 'enterprise',
  onSelectTheme = () => {},
  onToggleTheme,
  onToggleMobileSidebar,
  isMobileSidebarOpen,
  currentUser = null,
  onLogout = () => {},
  onOpenAuth = () => {},
  onUpdateUserName = () => {},
  onNavigateTab = () => {}
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [showSearchResults, setShowSearchResults] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showThemeMenu, setShowThemeMenu] = useState(false);
  const searchInputRef = useRef(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        searchInputRef.current?.focus();
        setShowSearchResults(true);
      } else if (e.key === 'Escape') {
        setShowSearchResults(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const searchableItems = [
    { label: 'Dashboard Overview', category: 'Module', tab: 'overview' },
    { label: 'Resume Analyzer & ATS Audit', category: 'Module', tab: 'analyzer' },
    { label: 'Resume Visualizer & Templates', category: 'Module', tab: 'visualizer' },
    { label: 'Resume Highlights & Keywords', category: 'Module', tab: 'highlights' },
    { label: 'Resume Version Comparison', category: 'Module', tab: 'compare' },
    { label: 'Job Matcher & JD Gap Checker', category: 'Module', tab: 'matcher' },
    { label: 'AI Mock Interviewer (Voice & Text)', category: 'Module', tab: 'interview' },
    { label: 'TCS & Wipro Complete Interview Bank', category: 'Company Prep', tab: 'tcs-wipro' },
    { label: 'Cover Letter Generator', category: 'Module', tab: 'coverletter' },
    { label: 'Skill Gap & Career Roadmap', category: 'Module', tab: 'roadmap' },
    { label: 'STAR Bullet Optimizer', category: 'Module', tab: 'bullet' },
    { label: 'GitHub Profile Analyzer', category: 'Module', tab: 'github' },
    { label: 'AI Career Advisor Chat', category: 'Module', tab: 'chat' },
    { label: 'Job Applications Tracker', category: 'Module', tab: 'applications' },
    { label: 'Settings & Color Themes', category: 'Module', tab: 'settings' },
    ...[
      ...(currentResume?.skills?.languages || []),
      ...(currentResume?.skills?.frameworks || []),
      ...(currentResume?.skills?.databases || []),
      ...(currentResume?.skills?.cloudAndDevops || [])
    ].slice(0, 12).map(sk => ({ label: `Skill: ${sk}`, category: 'Resume Skill', tab: 'visualizer' }))
  ];

  const q = searchQuery.trim().toLowerCase();
  const filteredResults = q
    ? searchableItems.filter(item => item.label.toLowerCase().includes(q)).slice(0, 7)
    : searchableItems.slice(0, 5);

  const notifications = [
    { id: 1, title: 'ATS Analysis Complete', desc: 'Experience section optimized for Senior Engineering track.', time: '10m ago' },
    { id: 2, title: 'Mock Interview Ready', desc: 'System Design questions generated for target role.', time: '1h ago' },
    { id: 3, title: 'Job Matching Updated', desc: '14 new roles matched with >85% skill alignment.', time: '3h ago' }
  ];

  const displayName = formatUserDisplayName(currentUser, currentResume);
  const displayRole = currentResume?.targetRole || 'Full Stack Engineer';
  const accountStatus = currentUser ? 'Verified Account' : 'Guest Session';

  const activeThemeObj = THEMES.find(t => t.id === currentThemeId) || THEMES[0];

  return (
    <header className="sticky top-0 z-30 h-16 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 flex items-center justify-between gap-4 text-slate-900 dark:text-slate-100 transition-colors">
      
      {/* Left: Mobile Toggle & Global Search Bar */}
      <div className="flex items-center gap-3 flex-1 max-w-xl">
        <button
          onClick={onToggleMobileSidebar}
          className="md:hidden p-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-200 transition"
        >
          {isMobileSidebarOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
        </button>

        {/* Global Search Field with Command K */}
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onFocus={() => setShowSearchResults(true)}
            onBlur={() => setTimeout(() => setShowSearchResults(false), 180)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && filteredResults.length > 0) {
                onNavigateTab(filteredResults[0].tab);
                setSearchQuery('');
                setShowSearchResults(false);
              }
            }}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setShowSearchResults(true);
            }}
            placeholder="Search modules, competencies, ATS tools..."
            className="w-full pl-10 pr-12 py-2 rounded-lg bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs placeholder-slate-400 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 transition"
          />
          <div className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center gap-0.5 px-1.5 py-0.5 rounded bg-white dark:bg-slate-700 text-[10px] font-mono text-slate-400 border border-slate-200 dark:border-slate-600 shadow-2xs">
            <Command className="w-2.5 h-2.5" />
            <span>K</span>
          </div>

          {showSearchResults && filteredResults.length > 0 && (
            <div className="absolute left-0 right-0 mt-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl p-1.5 z-50">
              {filteredResults.map((item, idx) => (
                <button
                  key={idx}
                  type="button"
                  onMouseDown={() => {
                    onNavigateTab(item.tab);
                    setSearchQuery('');
                    setShowSearchResults(false);
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs text-left hover:bg-slate-100 dark:hover:bg-slate-800 transition"
                >
                  <span className="font-medium text-slate-800 dark:text-slate-100">{item.label}</span>
                  <span className="text-[10px] px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-500">
                    {item.category}
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2 shrink-0">
        
        {/* Subtle Engine Status Pill */}
        <div className="hidden lg:flex items-center gap-2 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-[11px] font-medium text-slate-600 dark:text-slate-300 border border-slate-200 dark:border-slate-700">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          <span>Engine Active</span>
        </div>

        {/* Clean Theme Selector Dropdown */}
        <div className="relative">
          <button
            onClick={() => {
              setShowThemeMenu(!showThemeMenu);
              setShowNotifications(false);
              setShowProfileMenu(false);
            }}
            className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-200 hover:bg-slate-200/70 transition"
            title="Appearance Theme"
          >
            <Palette className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
            <span className="hidden sm:inline text-xs font-medium">{activeThemeObj.name}</span>
            <div className="flex items-center -space-x-1">
              {activeThemeObj.previewColors.slice(0, 3).map((c, i) => (
                <span 
                  key={i} 
                  className="w-2.5 h-2.5 rounded-full border border-white dark:border-slate-800" 
                  style={{ backgroundColor: c }} 
                />
              ))}
            </div>
          </button>

          {/* Theme Palette Dropdown Panel */}
          {showThemeMenu && (
            <div className="absolute right-0 mt-2 w-72 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-xl p-3 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold text-slate-900 dark:text-white">Color Themes</span>
                <span className="text-[10px] text-slate-400">{THEMES.length} Presets</span>
              </div>

              <div className="space-y-1">
                {THEMES.map((t) => {
                  const isSelected = t.id === currentThemeId;
                  return (
                    <button
                      key={t.id}
                      onClick={() => {
                        onSelectTheme(t.id);
                        setShowThemeMenu(false);
                      }}
                      className={`w-full p-2 rounded-lg border text-left transition flex items-center justify-between ${
                        isSelected
                          ? 'bg-blue-50/70 dark:bg-blue-950/40 border-blue-500 text-blue-900 dark:text-blue-100'
                          : 'border-transparent hover:bg-slate-50 dark:hover:bg-slate-800/60'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-md border border-slate-200 dark:border-slate-700 p-0.5 grid grid-cols-2 gap-0.5 shrink-0 overflow-hidden">
                          {t.previewColors.map((color, idx) => (
                            <div key={idx} className="w-full h-full rounded-2xs" style={{ backgroundColor: color }} />
                          ))}
                        </div>

                        <div className="min-w-0">
                          <div className="text-xs font-semibold truncate flex items-center gap-1.5">
                            <span>{t.name}</span>
                            <span className="text-[9px] px-1 py-0.2 rounded font-normal text-slate-500 bg-slate-100 dark:bg-slate-800">
                              {t.type === 'dark' ? 'Dark' : 'Light'}
                            </span>
                          </div>
                          <div className="text-[10px] text-slate-400 truncate">
                            {t.desc}
                          </div>
                        </div>
                      </div>

                      {isSelected && (
                        <Check className="w-4 h-4 text-blue-600 dark:text-blue-400 shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Notifications Icon with Counter */}
        <div className="relative">
          <button
            onClick={() => {
              setShowNotifications(!showNotifications);
              setShowThemeMenu(false);
              setShowProfileMenu(false);
            }}
            className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 text-xs transition relative"
            title="Notifications"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-blue-600 text-white text-[9px] font-bold flex items-center justify-center">
              3
            </span>
          </button>

          {/* Notifications Dropdown Panel */}
          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-xl p-3 z-50 animate-in fade-in zoom-in-95">
              <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-xs font-semibold">Notifications</span>
                <span className="text-[10px] text-blue-600 dark:text-blue-400 cursor-pointer hover:underline">Mark all read</span>
              </div>
              <div className="space-y-1.5">
                {notifications.map(n => (
                  <div key={n.id} className="p-2 rounded-lg bg-slate-50 dark:bg-slate-800/60 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-100 dark:border-slate-700/60 transition">
                    <div className="text-xs font-semibold flex items-center justify-between">
                      <span>{n.title}</span>
                      <span className="text-[9px] text-slate-400 font-normal">{n.time}</span>
                    </div>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5 leading-snug">{n.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Light/Dark Toggle */}
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 text-xs transition"
          title={theme === 'dark' ? "Switch to Light Theme" : "Switch to Dark Theme"}
        >
          {theme === 'dark' ? (
            <Sun className="w-4 h-4 text-amber-400" />
          ) : (
            <Moon className="w-4 h-4 text-slate-600" />
          )}
        </button>

        {/* User Profile Pill */}
        <div className="relative">
          <div 
            onClick={() => {
              setShowProfileMenu(!showProfileMenu);
              setShowNotifications(false);
              setShowThemeMenu(false);
            }}
            className="flex items-center gap-2 p-1 sm:px-2.5 sm:py-1 rounded-lg bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:bg-slate-200/70 cursor-pointer transition"
          >
            <div className="w-7 h-7 rounded-full bg-blue-600 text-white flex items-center justify-center text-xs font-semibold shrink-0">
              {displayName.charAt(0).toUpperCase()}
            </div>

            <div className="hidden sm:flex flex-col text-left">
              <span className="text-xs font-semibold leading-tight truncate max-w-[120px]">
                {displayName}
              </span>
              <span className="text-[10px] text-slate-400 truncate max-w-[120px]">
                {accountStatus}
              </span>
            </div>

            <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
          </div>

          {/* Profile Dropdown */}
          {showProfileMenu && (
            <div className="absolute right-0 mt-2 w-52 rounded-xl bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800 shadow-xl p-1.5 z-50 animate-in fade-in zoom-in-95">
              <div className="p-2 border-b border-slate-100 dark:border-slate-800 mb-1">
                <div className="text-xs font-semibold">{displayName}</div>
                <div className="text-[10px] text-slate-400 truncate">{currentUser?.email || 'Candidate Account'}</div>
                <div className="text-[10px] text-blue-600 dark:text-blue-400 font-medium mt-0.5">{displayRole}</div>
              </div>
              <button
                onClick={() => { setShowProfileMenu(false); onOpenAuth(); }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <User className="w-3.5 h-3.5 text-slate-500" />
                <span>Account Profile</span>
              </button>
              <button
                onClick={() => { setShowProfileMenu(false); onOpenUpload(); }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <Upload className="w-3.5 h-3.5 text-slate-500" />
                <span>Upload Resume</span>
              </button>
              <button
                onClick={() => { setShowProfileMenu(false); onOpenApiKey(); }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-slate-500" />
                <span>API Settings</span>
              </button>
              {currentUser && (
                <button
                  onClick={() => { setShowProfileMenu(false); onLogout(); }}
                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-950/30 transition mt-1 pt-1 border-t border-slate-100 dark:border-slate-800"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              )}
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
