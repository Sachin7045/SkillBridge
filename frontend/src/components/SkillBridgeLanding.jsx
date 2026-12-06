import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sparkles,
  ArrowRight,
  FileSearch,
  ShieldCheck,
  LayoutTemplate,
  Target,
  Radar as RadarIcon,
  TrendingUp,
  Upload,
  Cpu,
  BarChart3,
  Rocket,
  Menu,
  X,
  LogIn,
  Github,
  Mail,
  ExternalLink,
  CheckCircle2,
  ChevronRight,
  LayoutDashboard,
  Palette,
  Building2,
  Globe
} from 'lucide-react';
import HeroOrbital3D, { LANDING_PALETTES } from './landing/HeroOrbital3D';
import DashboardPreview from './landing/DashboardPreview';
import CareerGrowthSection from './landing/CareerGrowthSection';

const FEATURES = [
  {
    id: 'analyzer',
    title: 'AI Resume Analyzer',
    desc: 'Analyze your resume and identify strengths, weaknesses, and improvement areas with deterministic section-by-section scoring.',
    icon: FileSearch,
    tag: 'Diagnostic Engine',
    accent: 'from-[#6C3BFF] via-[#EC4899] to-[#22D3EE]'
  },
  {
    id: 'ats',
    title: 'ATS Score Checker',
    desc: 'Evaluate your resume compatibility using a transparent 100-point scoring system built around real hiring rubrics.',
    icon: ShieldCheck,
    tag: 'Transparent Scoring',
    accent: 'from-[#10B981] via-[#14B8A6] to-[#22D3EE]'
  },
  {
    id: 'visualizer',
    title: 'AI Resume Visualizer',
    desc: 'Convert your resume into modern professional visual templates with live editing, keyword highlights, and instant PDF export.',
    icon: LayoutTemplate,
    tag: 'Live Studio',
    accent: 'from-[#F97316] via-[#EC4899] to-[#A855F7]'
  },
  {
    id: 'matcher',
    title: 'Job Description Matcher',
    desc: 'Compare your resume directly against target job descriptions to extract critical keywords and uncover missing skills.',
    icon: Target,
    tag: 'JD Alignment',
    accent: 'from-[#3B82F6] via-[#6C3BFF] to-[#22D3EE]'
  },
  {
    id: 'tcs-wipro',
    title: 'TCS & Wipro Interview Prep',
    desc: 'Master TCS (NQT/Ninja/Digital/Prime/MR/HR) & Wipro (Elite/Turbo/HR) rounds with OpenAI + 100-language AI feedback.',
    icon: Building2,
    tag: 'Placement Bank',
    accent: 'from-[#F59E0B] via-[#EC4899] to-[#8B5CF6]'
  },
  {
    id: 'roadmap',
    title: 'Career Growth Insights',
    desc: 'Discover skill gaps and receive personalized, phased career roadmaps and STAR-method accomplishment optimizations.',
    icon: TrendingUp,
    tag: 'Growth Strategy',
    accent: 'from-[#A855F7] via-[#22D3EE] to-[#10B981]'
  }
];

const HOW_IT_WORKS = [
  {
    step: '01',
    title: 'Upload Your Resume',
    desc: 'Drop a PDF, DOCX, or JSON resume—processed safely in temporary memory without permanent third-party leakage.',
    icon: Upload
  },
  {
    step: '02',
    title: 'AI Analyzes Your Skills',
    desc: 'Extracts technical stacks, seniority signals, quantified achievements, and active engineering verbs automatically.',
    icon: Cpu
  },
  {
    step: '03',
    title: 'Discover Your ATS Score & Skill Gaps',
    desc: 'See exact sub-scores across formatting, keyword alignment, metrics density, and missing target skills.',
    icon: BarChart3
  },
  {
    step: '04',
    title: 'Improve Your Resume & Accelerate Your Career',
    desc: 'Rewrite bullets with STAR precision, tailor cover letters, run mock interviews, and export interview-ready resumes.',
    icon: Rocket
  }
];

/**
 * Lightweight floating purple particle backdrop canvas
 */
function PurpleParticlesCanvas({ palette }) {
  const canvasRef = useRef(null);
  const palRef = useRef(palette);
  palRef.current = palette;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particles = Array.from({ length: 48 }, (_, i) => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35 - 0.12,
      r: Math.random() * 2.1 + 0.9,
      band: i % 3
    }));

    const draw = () => {
      const pal = palRef.current || LANDING_PALETTES.cosmic;
      const [r1, g1, b1] = pal.node1;
      const [r2, g2, b2] = pal.node2;
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;

        ctx.fillStyle =
          p.band === 0
            ? `rgba(${r1}, ${g1}, ${b1}, 0.42)`
            : p.band === 1
              ? `rgba(${r2}, ${g2}, ${b2}, 0.42)`
              : 'rgba(168, 85, 247, 0.36)';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-0 opacity-85" />;
}

/**
 * 3D Interactive Tilt Feature Card
 */
function FeatureTiltCard({ feature, index, onSelect }) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const Icon = feature.icon;

  const handleMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -y * 10, ry: x * 10 });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.06 }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
      animate={{ rotateX: tilt.rx, rotateY: tilt.ry }}
      onClick={() => onSelect(feature.id)}
      style={{ transformStyle: 'preserve-3d', perspective: '900px' }}
      className="group relative rounded-3xl p-[1px] bg-gradient-to-br from-[#8B5CF6]/30 via-white/10 to-[#22D3EE]/20 hover:from-[#A855F7] hover:via-[#6C3BFF] hover:to-[#22D3EE] transition-all duration-300 cursor-pointer shadow-[0_12px_40px_rgba(11,7,24,0.6)]"
    >
      <div className="h-full rounded-[23px] bg-[#151026]/90 backdrop-blur-xl p-6 flex flex-col justify-between relative overflow-hidden">
        {/* Subtle Hover Halo */}
        <div className="absolute -right-10 -top-10 w-36 h-36 rounded-full bg-[#8B5CF6]/10 group-hover:bg-[#A855F7]/25 blur-2xl transition-all duration-300 pointer-events-none" />

        <div>
          <div className="flex items-center justify-between mb-5">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.accent} opacity-75 group-hover:opacity-100 blur-[1px]`}
              />
              <div
                className={`relative w-12 h-12 rounded-2xl bg-gradient-to-br ${feature.accent} p-[1.5px] shadow-lg shadow-[#6C3BFF]/30 group-hover:scale-105 transition-transform`}
              >
                <div className="w-full h-full rounded-[14.5px] bg-[#0B0718]/85 flex items-center justify-center">
                  <Icon className="w-5 h-5 text-[#EDE9FE] group-hover:text-white group-hover:rotate-12 transition-all" />
                </div>
              </div>
            </div>

            <span className="text-[10px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#6C3BFF]/20 border border-[#8B5CF6]/35 text-[#EDE9FE]">
              {feature.tag}
            </span>
          </div>

          <h3 className="text-lg font-bold text-white tracking-tight group-hover:text-[#EDE9FE] transition">
            {feature.title}
          </h3>
          <p className="mt-2.5 text-xs sm:text-sm text-[#EDE9FE]/70 leading-relaxed">
            {feature.desc}
          </p>
        </div>

        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between text-xs font-semibold text-[#A855F7] group-hover:text-[#22D3EE] transition-colors">
          <span>Open Module</span>
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </motion.div>
  );
}

export default function SkillBridgeLanding({
  onLaunchApp,
  onOpenTab,
  onAnalyzeResume,
  currentUser = null
}) {
  const [activeNav, setActiveNav] = useState('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [activeStep, setActiveStep] = useState(0);
  const [infoModal, setInfoModal] = useState(null); // 'privacy' | 'resources' | 'about' | null
  const [isScrolled, setIsScrolled] = useState(false);
  const [paletteId, setPaletteId] = useState('cosmic');
  const activePalette = LANDING_PALETTES[paletteId] || LANDING_PALETTES.cosmic;

  // Track scroll for sticky glassmorphic navbar + active nav highlight
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const sections = [
        { id: 'home', el: document.getElementById('home') },
        { id: 'features', el: document.getElementById('features') },
        { id: 'how-it-works', el: document.getElementById('how-it-works') },
        { id: 'insights', el: document.getElementById('insights') }
      ];
      const offset = window.scrollY + 140;
      for (let i = sections.length - 1; i >= 0; i--) {
        const s = sections[i];
        if (s.el && s.el.offsetTop <= offset) {
          setActiveNav(s.id);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Subtle step cycle for How It Works when user isn't hovering
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev + 1) % HOW_IT_WORKS.length);
    }, 3200);
    return () => clearInterval(timer);
  }, []);

  const handleMouseMove = (e) => {
    setMousePos({ x: e.clientX, y: e.clientY });
  };

  const scrollToSection = (id) => {
    setMobileMenuOpen(false);
    setActiveNav(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleAnalyzeClick = () => {
    if (onAnalyzeResume) {
      onAnalyzeResume();
    } else if (onOpenTab) {
      onOpenTab('analyzer');
    } else if (onLaunchApp) {
      onLaunchApp();
    }
  };

  const handleExploreClick = () => {
    if (onLaunchApp) {
      onLaunchApp();
    } else if (onOpenTab) {
      onOpenTab('overview');
    }
  };

  const handleOpenModule = (tabId) => {
    if (onOpenTab) {
      onOpenTab(tabId);
    } else if (onLaunchApp) {
      onLaunchApp();
    }
  };

  return (
    <div
      onMouseMove={handleMouseMove}
      className="relative min-h-screen bg-[#0B0718] text-white font-sans overflow-x-hidden selection:bg-[#6C3BFF] selection:text-white"
    >
      {/* Background Animated Gradient Mesh + Rotating Aurora Discs + Particles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-44 -left-36 w-[580px] h-[580px] rounded-full blur-[140px] opacity-35"
          style={{ background: `radial-gradient(circle, ${activePalette.primary}, ${activePalette.secondary}44, transparent)` }}
        />
        <motion.div
          animate={{ rotate: -360, scale: [1.05, 0.95, 1.05] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          className="absolute top-1/4 -right-36 w-[520px] h-[520px] rounded-full blur-[150px] opacity-30"
          style={{ background: `radial-gradient(circle, ${activePalette.secondary}, ${activePalette.accent}44, transparent)` }}
        />
        <motion.div
          animate={{ x: [-30, 40, -30], y: [0, -30, 0] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-0 left-1/3 w-[460px] h-[460px] rounded-full blur-[140px] opacity-25"
          style={{ background: `radial-gradient(circle, ${activePalette.accent}, ${activePalette.gold}33, transparent)` }}
        />
        {/* Subtle Architectural Grid */}
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              `linear-gradient(to right, ${activePalette.primary} 1px, transparent 1px), linear-gradient(to bottom, ${activePalette.primary} 1px, transparent 1px)`,
            backgroundSize: '56px 56px'
          }}
        />
      </div>

      {/* Mouse-Following Ambient Multi-Color Glow */}
      <div
        className="fixed inset-0 pointer-events-none z-0 transition-opacity duration-300 hidden md:block"
        style={{
          background: `radial-gradient(480px circle at ${mousePos.x}px ${mousePos.y}px, ${activePalette.secondary}26, transparent 70%)`
        }}
      />

      <PurpleParticlesCanvas palette={activePalette} />

      {/* ========================================================
          1. STICKY TRANSPARENT GLASSMORPHIC NAVBAR
         ======================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#0B0718]/80 backdrop-blur-xl border-b border-[#8B5CF6]/25 shadow-[0_8px_32px_rgba(11,7,24,0.7)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-4">
          {/* Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C3BFF] via-[#8B5CF6] to-[#22D3EE] p-[1.5px] shadow-[0_0_20px_rgba(108,59,255,0.5)] group-hover:shadow-[0_0_28px_rgba(168,85,247,0.7)] transition-shadow">
              <div className="w-full h-full rounded-[10.5px] bg-[#0B0718]/85 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#EDE9FE]" />
              </div>
            </div>
            <div className="text-left">
              <div className="font-syne font-extrabold text-base sm:text-lg tracking-tight text-white flex items-center gap-1">
                <span>Skill</span>
                <span className="bg-gradient-to-r from-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent">
                  Bridge
                </span>
              </div>
              <div className="text-[9px] uppercase tracking-[0.18em] text-[#EDE9FE]/55 hidden sm:block">
                Career Intelligence
              </div>
            </div>
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#151026]/70 backdrop-blur-md px-2 py-1.5 rounded-full border border-[#8B5CF6]/25">
            {[
              { id: 'home', label: 'Home', action: () => scrollToSection('home') },
              { id: 'features', label: 'Features', action: () => scrollToSection('features') },
              { id: 'how-it-works', label: 'How It Works', action: () => scrollToSection('how-it-works') },
              { id: 'analyzer', label: 'AI Resume Analyzer', action: handleAnalyzeClick },
              { id: 'insights', label: 'Career Insights', action: () => scrollToSection('insights') }
            ].map((item) => {
              const isActive = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  onClick={item.action}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-[#6C3BFF]/30 text-white border border-[#8B5CF6]/50 shadow-[0_0_16px_rgba(108,59,255,0.35)]'
                      : 'text-[#EDE9FE]/75 hover:text-white hover:bg-[#8B5CF6]/15 hover:shadow-[0_0_14px_rgba(168,85,247,0.25)] border border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right CTA Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <button
              onClick={() => handleOpenModule('login')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-[#EDE9FE] hover:text-white hover:bg-white/10 border border-white/10 hover:border-[#8B5CF6]/50 transition"
            >
              <LogIn className="w-3.5 h-3.5 text-[#A855F7]" />
              <span>{currentUser ? currentUser.name?.split(' ')[0] || 'Account' : 'Login'}</span>
            </button>

            <button
              onClick={handleExploreClick}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-[#6C3BFF] via-[#8B5CF6] to-[#A855F7] hover:brightness-110 shadow-[0_0_24px_rgba(108,59,255,0.5)] hover:shadow-[0_0_32px_rgba(168,85,247,0.7)] transition-all"
            >
              {currentUser ? (
                <>
                  <LayoutDashboard className="w-3.5 h-3.5" />
                  <span>Open Dashboard</span>
                </>
              ) : (
                <>
                  <span>Get Started</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </>
              )}
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-[#151026]/80 border border-[#8B5CF6]/35 text-[#EDE9FE] hover:text-white transition"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Responsive Mobile Dropdown */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden bg-[#0B0718]/95 backdrop-blur-2xl border-b border-[#8B5CF6]/30 overflow-hidden"
            >
              <div className="px-4 py-4 space-y-2">
                {[
                  { label: 'Home', action: () => scrollToSection('home') },
                  { label: 'Features', action: () => scrollToSection('features') },
                  { label: 'How It Works', action: () => scrollToSection('how-it-works') },
                  { label: 'AI Resume Analyzer', action: handleAnalyzeClick },
                  { label: 'Career Insights', action: () => scrollToSection('insights') }
                ].map((link) => (
                  <button
                    key={link.label}
                    onClick={link.action}
                    className="w-full text-left px-4 py-2.5 rounded-xl text-sm font-semibold text-[#EDE9FE]/85 hover:text-white hover:bg-[#6C3BFF]/20 transition"
                  >
                    {link.label}
                  </button>
                ))}

                <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleOpenModule('login');
                    }}
                    className="px-4 py-2.5 rounded-xl border border-[#8B5CF6]/40 text-xs font-semibold text-[#EDE9FE] text-center"
                  >
                    {currentUser ? 'Profile' : 'Login'}
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false);
                      handleExploreClick();
                    }}
                    className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#6C3BFF] to-[#A855F7] text-xs font-bold text-white text-center shadow-lg shadow-[#6C3BFF]/30"
                  >
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ========================================================
          2. HERO SECTION WITH 360° 3D ORBITAL AI VISUALIZATION
         ======================================================== */}
      <section
        id="home"
        className="relative z-10 pt-28 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Hero Copy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6 text-center lg:text-left"
          >
            {/* Animated Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#151026]/90 border border-[#8B5CF6]/45 shadow-[0_0_24px_rgba(108,59,255,0.3)] mx-auto lg:mx-0"
            >
              <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-ping" />
              <Sparkles className="w-3.5 h-3.5 text-[#A855F7]" />
              <span className="text-xs font-semibold tracking-wide text-[#EDE9FE]">
                AI-Powered Career Intelligence
              </span>
            </motion.div>

            {/* Large Headline */}
            <h1 className="font-syne text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight text-white leading-[1.08]">
              Build Your Future.{' '}
              <span className={`block mt-1 bg-gradient-to-r ${activePalette.textGradient} bg-clip-text text-transparent`}>
                Elevate Your Career.
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base lg:text-lg text-[#EDE9FE]/80 leading-relaxed max-w-xl mx-auto lg:mx-0">
              Your AI-powered career accelerator. Analyze your resume, visualize your skills, optimize your ATS score, prepare TCS &amp; Wipro rounds in 100+ languages, and unlock your next opportunity.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3.5 pt-2">
              <motion.button
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleAnalyzeClick}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r ${activePalette.buttonGradient} hover:brightness-110 text-white text-sm font-bold shadow-[0_12px_38px_rgba(139,92,246,0.5)] transition-all`}
              >
                <FileSearch className="w-4 h-4" />
                <span>Analyze My Resume</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleExploreClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#151026]/85 hover:bg-[#1E1638] border border-[#8B5CF6]/45 hover:border-[#22D3EE]/70 text-[#EDE9FE] hover:text-white text-sm font-semibold backdrop-blur-xl transition-all"
              >
                <span>Explore SkillBridge</span>
              </motion.button>
            </div>

            {/* Interactive Live Color Aura Selector */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#EDE9FE]/70 mr-1">
                <Palette className="w-3.5 h-3.5" style={{ color: activePalette.accent }} />
                <span>Scene Aura:</span>
              </span>
              {Object.values(LANDING_PALETTES).map((pal) => {
                const selected = paletteId === pal.id;
                return (
                  <button
                    key={pal.id}
                    type="button"
                    onClick={() => setPaletteId(pal.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-semibold border transition-all ${
                      selected
                        ? 'bg-white/15 border-white/45 text-white shadow-md scale-105'
                        : 'bg-[#151026]/75 border-white/10 text-[#EDE9FE]/70 hover:text-white hover:border-white/30'
                    }`}
                  >
                    <span className={`w-2.5 h-2.5 rounded-full bg-gradient-to-r ${pal.dot}`} />
                    <span>{pal.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Grounded Engineering Highlights */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-[#EDE9FE]/70">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5" style={{ color: activePalette.accent }} />
                PDF &amp; DOCX ATS Scoring
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" style={{ color: activePalette.secondary }} />
                OpenAI + 100 World Languages
              </span>
              <span className="flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5" style={{ color: activePalette.gold }} />
                TCS &amp; Wipro All Rounds
              </span>
            </div>
          </motion.div>

          {/* Right 360° 3D Orbital AI Visualization */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-6"
          >
            <HeroOrbital3D palette={activePalette} />
          </motion.div>
        </div>
      </section>

      {/* ========================================================
          3. FEATURES SECTION (6 ANIMATED 3D-TILT CARDS)
         ======================================================== */}
      <section id="features" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-14"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6C3BFF]/15 border border-[#8B5CF6]/40 text-xs font-semibold text-[#EDE9FE] mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#A855F7]" />
            <span>Complete Career Suite</span>
          </div>

          <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Precision Tools for{' '}
            <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent">
              Modern Engineers
            </span>
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#EDE9FE]/70">
            Every module connects directly to your parsed resume profile so ATS scores, competency radars, job matches, and roadmaps stay synchronized.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {FEATURES.map((feature, index) => (
            <FeatureTiltCard
              key={feature.id}
              feature={feature}
              index={index}
              onSelect={handleOpenModule}
            />
          ))}
        </div>
      </section>

      {/* ========================================================
          4. HOW IT WORKS (4-STEP ANIMATED PURPLE TIMELINE)
         ======================================================== */}
      <section id="how-it-works" className="relative z-10 py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6C3BFF]/15 border border-[#8B5CF6]/40 text-xs font-semibold text-[#EDE9FE] mb-4">
            <Rocket className="w-3.5 h-3.5 text-[#22D3EE]" />
            <span>Workflow Architecture</span>
          </div>
          <h2 className="font-syne text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            From Raw Resume to{' '}
            <span className="bg-gradient-to-r from-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent">
              Offer-Ready Profile
            </span>
          </h2>
        </motion.div>

        {/* Animated Purple Progress Line (Desktop Horizontal) */}
        <div className="relative">
          <div className="hidden lg:block absolute top-11 left-[12%] right-[12%] h-[2px] bg-white/10 rounded-full overflow-hidden z-0">
            <motion.div
              animate={{ width: `${((activeStep + 1) / HOW_IT_WORKS.length) * 100}%` }}
              transition={{ duration: 0.55, ease: 'easeInOut' }}
              className="h-full bg-gradient-to-r from-[#6C3BFF] via-[#A855F7] to-[#22D3EE] shadow-[0_0_16px_#A855F7]"
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative z-10">
            {HOW_IT_WORKS.map((item, idx) => {
              const Icon = item.icon;
              const isHighlighted = activeStep === idx;
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`rounded-3xl p-6 border backdrop-blur-xl transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                    isHighlighted
                      ? 'bg-[#151026]/95 border-[#A855F7] shadow-[0_20px_50px_rgba(108,59,255,0.32)] -translate-y-1'
                      : 'bg-[#151026]/70 border-white/10 hover:border-[#8B5CF6]/50'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <div
                        className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all ${
                          isHighlighted
                            ? 'bg-gradient-to-br from-[#6C3BFF] to-[#A855F7] border-[#22D3EE]/50 shadow-[0_0_24px_rgba(168,85,247,0.55)] text-white'
                            : 'bg-[#0B0718] border-[#8B5CF6]/35 text-[#EDE9FE]'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-xs font-bold text-[#22D3EE] bg-[#22D3EE]/10 px-2.5 py-1 rounded-full border border-[#22D3EE]/25">
                        STEP {item.step}
                      </span>
                    </div>

                    <h3 className="text-base font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-2.5 text-xs text-[#EDE9FE]/70 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ========================================================
          5. INTERACTIVE DASHBOARD PREVIEW
         ======================================================== */}
      <div className="relative z-10">
        <DashboardPreview
          onAnalyzeResume={handleAnalyzeClick}
          onLaunchStudio={handleExploreClick}
        />
      </div>

      {/* ========================================================
          6. CAREER GROWTH SECTION
         ======================================================== */}
      <div className="relative z-10">
        <CareerGrowthSection
          onExploreRoadmap={() => handleOpenModule('roadmap')}
          onOpenInterview={() => handleOpenModule('interview')}
        />
      </div>

      {/* ========================================================
          7. FINAL CTA BANNER
         ======================================================== */}
      <section className="relative z-10 py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          className="relative rounded-3xl p-8 sm:p-12 bg-gradient-to-br from-[#151026] via-[#1C1238] to-[#0B0718] border border-[#8B5CF6]/45 shadow-[0_24px_80px_rgba(108,59,255,0.3)] overflow-hidden text-center"
        >
          <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-96 h-48 bg-[#A855F7]/25 blur-[90px] pointer-events-none" />
          <div className="relative z-10 max-w-2xl mx-auto space-y-5">
            <h2 className="font-syne text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
              Ready to Accelerate Your Career?
            </h2>
            <p className="text-sm sm:text-base text-[#EDE9FE]/75">
              Upload your resume to uncover your real ATS score, visualize your competency radar, and practice AI-guided mock interviews.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={handleAnalyzeClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-[#6C3BFF] to-[#A855F7] hover:brightness-110 text-white text-sm font-bold shadow-xl shadow-[#6C3BFF]/40 transition"
              >
                <span>Analyze My Resume</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => handleOpenModule('login')}
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-white/15 text-sm font-semibold text-[#EDE9FE] transition"
              >
                {currentUser ? 'Go to Account' : 'Sign In / Create Account'}
              </button>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ========================================================
          8. PREMIUM FOOTER
         ======================================================== */}
      <footer className="relative z-10 border-t border-[#8B5CF6]/20 bg-[#080512] pt-16 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
            {/* Brand Column */}
            <div className="md:col-span-5 space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C3BFF] via-[#8B5CF6] to-[#22D3EE] p-[1.5px]">
                  <div className="w-full h-full rounded-[10.5px] bg-[#0B0718] flex items-center justify-center">
                    <Sparkles className="w-4 h-4 text-[#EDE9FE]" />
                  </div>
                </div>
                <span className="font-syne font-extrabold text-lg text-white">
                  Skill<span className="text-[#A855F7]">Bridge</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-[#EDE9FE]/65 leading-relaxed max-w-sm">
                AI Resume Visualizer, Analyzer & Career Accelerator engineered on MERN + deterministic ATS heuristics to help developers land high-impact roles.
              </p>
              <div className="flex items-center gap-3 pt-1">
                <a
                  href="https://github.com/Sachin7045/SkillBridge"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151026] border border-[#8B5CF6]/30 hover:border-[#A855F7] text-xs text-[#EDE9FE] transition"
                >
                  <Github className="w-3.5 h-3.5 text-[#A855F7]" />
                  <span>GitHub</span>
                  <ExternalLink className="w-3 h-3 opacity-70" />
                </a>
                <a
                  href="mailto:support@skillbridge.dev"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#151026] border border-[#8B5CF6]/30 hover:border-[#22D3EE] text-xs text-[#EDE9FE] transition"
                >
                  <Mail className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>Contact</span>
                </a>
              </div>
            </div>

            {/* Features Links */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Features</h4>
              <ul className="space-y-2 text-xs text-[#EDE9FE]/65">
                <li>
                  <button onClick={() => handleOpenModule('analyzer')} className="hover:text-[#22D3EE] transition">
                    Resume Analyzer
                  </button>
                </li>
                <li>
                  <button onClick={() => handleOpenModule('ats')} className="hover:text-[#22D3EE] transition">
                    ATS Score Checker
                  </button>
                </li>
                <li>
                  <button onClick={() => handleOpenModule('visualizer')} className="hover:text-[#22D3EE] transition">
                    Resume Visualizer
                  </button>
                </li>
                <li>
                  <button onClick={() => handleOpenModule('matcher')} className="hover:text-[#22D3EE] transition">
                    Job Matcher
                  </button>
                </li>
              </ul>
            </div>

            {/* Career Resources */}
            <div className="md:col-span-3 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Career Resources</h4>
              <ul className="space-y-2 text-xs text-[#EDE9FE]/65">
                <li>
                  <button onClick={() => handleOpenModule('roadmap')} className="hover:text-[#A855F7] transition">
                    Skill Gap Roadmap
                  </button>
                </li>
                <li>
                  <button onClick={() => handleOpenModule('interview')} className="hover:text-[#A855F7] transition">
                    AI Mock Interviewer
                  </button>
                </li>
                <li>
                  <button onClick={() => handleOpenModule('bullet')} className="hover:text-[#A855F7] transition">
                    STAR Bullet Optimizer
                  </button>
                </li>
                <li>
                  <button onClick={() => handleOpenModule('coverletter')} className="hover:text-[#A855F7] transition">
                    Cover Letter Studio
                  </button>
                </li>
              </ul>
            </div>

            {/* Company / Legal */}
            <div className="md:col-span-2 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-white">Platform</h4>
              <ul className="space-y-2 text-xs text-[#EDE9FE]/65">
                <li>
                  <button onClick={() => setInfoModal('about')} className="hover:text-white transition">
                    About SkillBridge
                  </button>
                </li>
                <li>
                  <button onClick={() => setInfoModal('privacy')} className="hover:text-white transition">
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <a
                    href="https://github.com/Sachin7045/SkillBridge"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition"
                  >
                    Open Source Repo
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#EDE9FE]/50">
            <span>© {new Date().getFullYear()} SkillBridge. All rights reserved.</span>
            <span>Built on MERN Stack • Deterministic ATS + Real-Time Career Intelligence</span>
          </div>
        </div>
      </footer>

      {/* Footer Info Modal (About / Privacy Policy) */}
      <AnimatePresence>
        {infoModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setInfoModal(null)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-lg rounded-3xl bg-[#151026] border border-[#8B5CF6]/50 p-6 sm:p-7 shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-white">
                  {infoModal === 'privacy' ? 'Privacy & Data Security Policy' : 'About SkillBridge'}
                </h3>
                <button
                  onClick={() => setInfoModal(null)}
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#EDE9FE]"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              {infoModal === 'privacy' ? (
                <div className="space-y-3 text-xs sm:text-sm text-[#EDE9FE]/80 leading-relaxed">
                  <p>
                    Uploaded PDF and DOCX resumes are parsed directly in temporary server memory buffers without saving raw files to disk.
                  </p>
                  <p>
                    Authenticated user data, saved resume snapshots, and tracked job applications are isolated by JWT authentication and stored securely for your account only.
                  </p>
                </div>
              ) : (
                <div className="space-y-3 text-xs sm:text-sm text-[#EDE9FE]/80 leading-relaxed">
                  <p>
                    SkillBridge is a full-stack career intelligence studio built with React, Vite, Tailwind CSS, Node.js, and Express.
                  </p>
                  <p>
                    It combines transparent ATS scoring heuristics, interactive skill competency visualizations, STAR accomplishment rewriting, and adaptive technical mock interviews.
                  </p>
                </div>
              )}
              <div className="pt-2 flex justify-end">
                <button
                  onClick={() => setInfoModal(null)}
                  className="px-4 py-2 rounded-xl bg-gradient-to-r from-[#6C3BFF] to-[#8B5CF6] text-xs font-bold text-white"
                >
                  Close
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
