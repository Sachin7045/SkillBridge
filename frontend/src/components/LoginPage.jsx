import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock,
  Mail,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  ShieldCheck,
  KeyRound,
  User,
  LogOut,
  Check,
  UserPlus,
  LogIn,
  Building2,
  Globe,
  Radar
} from 'lucide-react';
import { loginUser, registerUser, sendOtpApi, verifyOtpApi } from '../api';

export default function LoginPage({
  currentUser,
  onAuthSuccess,
  onLogout,
  onBackToApp
}) {
  // Auth modes: 'signin' (ID/Email + Password), 'signup' (Register), 'otp' (2FA Email + OTP)
  const [authMode, setAuthMode] = useState('signin');
  const [otpStep, setOtpStep] = useState('credentials'); // 'credentials' | 'otp'

  const [name, setName] = useState('');
  const [identifier, setIdentifier] = useState(() => {
    try {
      return localStorage.getItem('skillbridge_remembered_id') || '';
    } catch {
      return '';
    }
  });
  const [password, setPassword] = useState('');
  const [rememberId, setRememberId] = useState(true);

  const [otp, setOtp] = useState('');
  const [receivedOtp, setReceivedOtp] = useState('');
  const [countdown, setCountdown] = useState(0);

  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    let timer;
    if (countdown > 0) {
      timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    }
    return () => clearTimeout(timer);
  }, [countdown]);

  const switchMode = (nextMode) => {
    setAuthMode(nextMode);
    setOtpStep('credentials');
    setErrorMessage('');
    setSuccessMessage('');
  };

  const persistRememberedId = (val) => {
    try {
      if (rememberId && val) {
        localStorage.setItem('skillbridge_remembered_id', val);
      } else {
        localStorage.removeItem('skillbridge_remembered_id');
      }
    } catch {}
  };

  // Password strength calculation for Sign Up UI
  const getPasswordStrength = (pwd) => {
    if (!pwd) return { label: '', width: '0%', color: 'bg-slate-700' };
    let score = 0;
    if (pwd.length >= 6) score += 1;
    if (pwd.length >= 10) score += 1;
    if (/[A-Z]/.test(pwd) && /[a-z]/.test(pwd)) score += 1;
    if (/[0-9!@#$%^&*]/.test(pwd)) score += 1;
    if (score <= 1) return { label: 'Weak', width: '25%', color: 'bg-rose-500' };
    if (score === 2) return { label: 'Fair', width: '50%', color: 'bg-amber-400' };
    if (score === 3) return { label: 'Strong', width: '75%', color: 'bg-cyan-400' };
    return { label: 'Very Strong', width: '100%', color: 'bg-emerald-400' };
  };

  const strength = getPasswordStrength(password);

  // Direct Sign In with User ID or Email + Password
  const handleDirectSignIn = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanId = identifier.trim();
    if (!cleanId || !password.trim()) {
      setErrorMessage('Please enter your User ID or Email and Password.');
      return;
    }

    setIsLoading(true);
    try {
      const data = await loginUser(cleanId, password);
      persistRememberedId(cleanId);
      setSuccessMessage('Signed in successfully! Launching your workspace...');
      setTimeout(() => {
        onAuthSuccess({ token: data.token, user: data.user });
        if (onBackToApp) onBackToApp();
      }, 450);
    } catch (err) {
      setErrorMessage(err.message || 'Invalid User ID / Email or Password.');
    } finally {
      setIsLoading(false);
    }
  };

  // Direct Sign Up / Create Account with User ID or Email + Password
  const handleSignUp = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanId = identifier.trim();
    if (!cleanId || !password.trim()) {
      setErrorMessage('Please enter a User ID or Email and Password.');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters long.');
      return;
    }

    setIsLoading(true);
    try {
      const data = await registerUser(cleanId, password, name.trim());
      persistRememberedId(cleanId);
      setSuccessMessage('Account created! Entering SkillBridge workspace...');
      setTimeout(() => {
        onAuthSuccess({ token: data.token, user: data.user });
        if (onBackToApp) onBackToApp();
      }, 450);
    } catch (err) {
      setErrorMessage(err.message || 'Could not create account.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 1 (2FA OTP Mode): Send OTP to Email
  const handleSendOtp = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanEmail = identifier.trim();
    if (!cleanEmail || !password.trim()) {
      setErrorMessage('Please enter both your email address and password.');
      return;
    }
    if (!cleanEmail.includes('@')) {
      setErrorMessage('OTP verification requires a valid email address (or use Sign In tab for User ID).');
      return;
    }
    if (password.length < 6) {
      setErrorMessage('Password must be at least 6 characters in length.');
      return;
    }

    setIsLoading(true);
    try {
      const data = await sendOtpApi(cleanEmail, password, name.trim());
      setReceivedOtp(data.otp || '');
      setSuccessMessage(data.message || `Verification OTP sent to ${cleanEmail}.`);
      setOtpStep('otp');
      setCountdown(45);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to send verification code.');
    } finally {
      setIsLoading(false);
    }
  };

  // Step 2 (2FA OTP Mode): Verify OTP
  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSuccessMessage('');

    const cleanOtp = otp.trim();
    if (cleanOtp.length !== 6) {
      setErrorMessage('Please enter the 6-digit verification code.');
      return;
    }

    setIsLoading(true);
    try {
      const data = await verifyOtpApi(identifier.trim(), cleanOtp, name.trim());
      persistRememberedId(identifier.trim());
      setSuccessMessage('OTP verified! Entering your workspace...');
      setTimeout(() => {
        onAuthSuccess({ token: data.token, user: data.user });
        if (onBackToApp) onBackToApp();
      }, 450);
    } catch (err) {
      setErrorMessage(err.message || 'Invalid or expired OTP code.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (countdown > 0 || isLoading) return;
    setErrorMessage('');
    setSuccessMessage('');
    setIsLoading(true);
    try {
      const data = await sendOtpApi(identifier.trim(), password, name.trim());
      setReceivedOtp(data.otp || '');
      setSuccessMessage(`New verification code sent to ${identifier.trim()}.`);
      setCountdown(45);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to resend OTP.');
    } finally {
      setIsLoading(false);
    }
  };

  // ==============================================================
  // AUTHENTICATED ACTIVE SESSION VIEW
  // ==============================================================
  if (currentUser) {
    const initial = (currentUser.name || currentUser.email || 'S').charAt(0).toUpperCase();
    return (
      <div className="relative min-h-screen bg-[#0B0718] text-white flex flex-col justify-between overflow-hidden selection:bg-[#6C3BFF]">
        {/* Animated Aurora Glows */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="fixed -top-40 -left-40 w-[520px] h-[520px] rounded-full bg-gradient-to-r from-[#6C3BFF]/30 via-[#EC4899]/25 to-[#22D3EE]/20 blur-[130px] pointer-events-none"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          className="fixed -bottom-40 -right-40 w-[520px] h-[520px] rounded-full bg-gradient-to-r from-[#22D3EE]/25 via-[#A855F7]/30 to-[#F59E0B]/20 blur-[130px] pointer-events-none"
        />

        <header className="relative z-10 h-16 px-6 border-b border-white/10 bg-[#0B0718]/75 backdrop-blur-xl flex items-center justify-between">
          <button
            onClick={onBackToApp}
            className="flex items-center gap-2 text-xs font-semibold text-[#EDE9FE]/80 hover:text-white transition group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform text-[#22D3EE]" />
            <span>Back to Workspace</span>
          </button>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-[11px] text-emerald-300 font-bold uppercase tracking-wider">Session Active</span>
          </div>
        </header>

        <div className="relative z-10 max-w-md w-full mx-auto p-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative rounded-3xl p-[1.5px] overflow-hidden shadow-[0_24px_80px_rgba(108,59,255,0.45)]"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              className="absolute -inset-24 pointer-events-none"
              style={{
                background: 'conic-gradient(from 0deg, #6C3BFF, #EC4899, #22D3EE, #F59E0B, #A855F7, #6C3BFF)'
              }}
            />

            <div className="relative rounded-[22.5px] bg-[#130E24]/95 backdrop-blur-2xl p-8 text-center space-y-6">
              <div className="relative w-20 h-20 mx-auto flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                  className="absolute inset-0 rounded-2xl bg-gradient-to-tr from-[#6C3BFF] via-[#EC4899] to-[#22D3EE] p-[2px]"
                />
                <div className="relative w-[74px] h-[74px] rounded-[14px] bg-[#0B0718] flex items-center justify-center font-syne font-black text-2xl bg-gradient-to-br from-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent">
                  {initial}
                </div>
              </div>

              <div>
                <h2 className="text-xl font-extrabold text-white font-syne">
                  {currentUser.name || 'Candidate'}
                </h2>
                <p className="text-xs text-[#EDE9FE]/70 mt-1 font-mono">
                  {currentUser.email}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-white/5 border border-white/10 text-xs text-[#EDE9FE] flex items-center justify-between">
                <span>Authentication</span>
                <span className="text-emerald-300 font-semibold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Verified Account
                </span>
              </div>

              <div className="space-y-3 pt-1">
                <button
                  onClick={onBackToApp}
                  className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#6C3BFF] via-[#EC4899] to-[#22D3EE] hover:brightness-110 text-white text-xs font-bold transition shadow-xl shadow-[#6C3BFF]/40 flex items-center justify-center gap-2"
                >
                  <span>Enter Workspace Dashboard</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  onClick={onLogout}
                  className="w-full py-2.5 px-4 rounded-xl bg-white/5 hover:bg-rose-500/15 border border-white/10 hover:border-rose-500/40 text-rose-300 text-xs font-semibold transition flex items-center justify-center gap-2"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  <span>Sign Out</span>
                </button>
              </div>
            </div>
          </motion.div>
        </div>

        <footer className="relative z-10 p-6 text-center text-xs text-[#EDE9FE]/50">
          SkillBridge Career Accelerator • Encrypted JWT + Cloud Sync
        </footer>
      </div>
    );
  }

  // ==============================================================
  // MAIN ATTRACTIVE SIGN IN / SIGN UP / OTP PORTAL
  // ==============================================================
  return (
    <div className="relative min-h-screen bg-[#0B0718] text-white flex flex-col justify-between overflow-x-hidden selection:bg-[#6C3BFF] selection:text-white">
      {/* Multi-Color Rotating Ambient Aurora Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <motion.div
          animate={{ rotate: 360, scale: [1, 1.08, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
          className="absolute -top-40 -left-32 w-[560px] h-[560px] rounded-full blur-[140px] opacity-35"
          style={{ background: 'radial-gradient(circle, #6C3BFF, #EC4899 55%, transparent)' }}
        />
        <motion.div
          animate={{ rotate: -360, scale: [1.05, 0.95, 1.05] }}
          transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
          className="absolute -bottom-36 -right-32 w-[520px] h-[520px] rounded-full blur-[140px] opacity-30"
          style={{ background: 'radial-gradient(circle, #22D3EE, #A855F7 55%, transparent)' }}
        />
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: 'linear-gradient(to right, #8B5CF6 1px, transparent 1px), linear-gradient(to bottom, #8B5CF6 1px, transparent 1px)',
            backgroundSize: '52px 52px'
          }}
        />
      </div>

      {/* Top Glassmorphic Navbar */}
      <header className="relative z-20 h-16 px-4 sm:px-8 border-b border-white/10 bg-[#0B0718]/75 backdrop-blur-xl flex items-center justify-between">
        <button
          onClick={onBackToApp}
          className="flex items-center gap-2 text-xs font-semibold text-[#EDE9FE]/80 hover:text-white transition group"
        >
          <ArrowLeft className="w-4 h-4 text-[#22D3EE] group-hover:-translate-x-1 transition-transform" />
          <span>Back to SkillBridge</span>
        </button>

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6C3BFF] via-[#EC4899] to-[#22D3EE] p-[1.5px] shadow-[0_0_18px_rgba(168,85,247,0.5)]">
            <div className="w-full h-full rounded-[10px] bg-[#0B0718] flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-[#EDE9FE]" />
            </div>
          </div>
          <span className="font-syne text-base font-extrabold tracking-tight text-white">
            Skill<span className="bg-gradient-to-r from-[#C084FC] to-[#22D3EE] bg-clip-text text-transparent">Bridge</span>
          </span>
        </div>
      </header>

      {/* Main Split Showcase + Auth Form Container */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">

          {/* Left Visual Showcase Column */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="hidden lg:flex lg:col-span-6 flex-col space-y-6 pr-4"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6C3BFF]/15 border border-[#8B5CF6]/40 text-xs font-semibold text-[#EDE9FE] self-start">
              <motion.span
                animate={{ rotate: 360 }}
                transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
              >
                <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
              </motion.span>
              <span>Cloud Sync &amp; Career Acceleration</span>
            </div>

            <h1 className="font-syne text-4xl xl:text-[44px] font-extrabold leading-[1.1] tracking-tight text-white">
              Sign In With Your{' '}
              <span className="bg-gradient-to-r from-[#C084FC] via-[#EC4899] to-[#22D3EE] bg-clip-text text-transparent">
                ID &amp; Password
              </span>
            </h1>

            <p className="text-sm text-[#EDE9FE]/75 leading-relaxed max-w-lg">
              Access your saved ATS resume scores, version history, OpenAI 100-language AI Mock Interview sessions, and TCS &amp; Wipro preparation tracker anywhere.
            </p>

            {/* Animated Feature Pills */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              {[
                { icon: Radar, title: 'ATS & Skill Radar', desc: '100-pt deterministic engine', color: '#22D3EE' },
                { icon: Building2, title: 'TCS & Wipro Bank', desc: 'TR, MR & HR verified answers', color: '#F59E0B' },
                { icon: Globe, title: '100+ Languages', desc: 'OpenAI & Gemini speech AI', color: '#EC4899' },
                { icon: ShieldCheck, title: 'Cloud Profile Sync', desc: 'MongoDB encrypted sessions', color: '#10B981' }
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    whileHover={{ y: -3, scale: 1.02 }}
                    className="p-3.5 rounded-2xl bg-[#151026]/80 border border-white/10 hover:border-[#A855F7]/50 backdrop-blur-xl transition shadow-lg"
                  >
                    <div
                      className="w-8 h-8 rounded-xl flex items-center justify-center mb-2 border"
                      style={{ backgroundColor: `${item.color}18`, borderColor: `${item.color}45` }}
                    >
                      <Icon className="w-4 h-4" style={{ color: item.color }} />
                    </div>
                    <div className="text-xs font-bold text-white">{item.title}</div>
                    <div className="text-[11px] text-[#EDE9FE]/60 mt-0.5">{item.desc}</div>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* Right Auth Card with Rotating Holographic Border */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-6 w-full max-w-md mx-auto"
          >
            <div className="relative rounded-3xl p-[1.5px] overflow-hidden shadow-[0_28px_90px_rgba(108,59,255,0.45)]">
              {/* Rotating 360° Conic Prism Border */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 9, repeat: Infinity, ease: 'linear' }}
                className="absolute -inset-28 pointer-events-none opacity-85"
                style={{
                  background: 'conic-gradient(from 0deg, #6C3BFF, #EC4899, #22D3EE, #F59E0B, #A855F7, #6C3BFF)'
                }}
              />

              <div className="relative rounded-[22.5px] bg-[#120D23]/95 backdrop-blur-2xl p-6 sm:p-8">
                {/* Interactive Mode Switcher Tabs: Sign In | Sign Up | OTP 2FA */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-2xl bg-[#0B0718]/90 border border-white/10 mb-6">
                  {[
                    { id: 'signin', label: 'Sign In', icon: LogIn },
                    { id: 'signup', label: 'Sign Up', icon: UserPlus },
                    { id: 'otp', label: 'OTP 2FA', icon: KeyRound }
                  ].map((tab) => {
                    const TabIcon = tab.icon;
                    const active = authMode === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => switchMode(tab.id)}
                        className={`relative py-2 px-2 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors z-10 ${
                          active ? 'text-white' : 'text-[#EDE9FE]/60 hover:text-white'
                        }`}
                      >
                        {active && (
                          <motion.div
                            layoutId="loginModePill"
                            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                            className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#6C3BFF] via-[#8B5CF6] to-[#EC4899] shadow-md -z-10"
                          />
                        )}
                        <TabIcon className="w-3.5 h-3.5" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </div>

                {/* Header Title */}
                <div className="text-center mb-5">
                  <h2 className="font-syne text-xl sm:text-2xl font-extrabold text-white tracking-tight">
                    {authMode === 'signin'
                      ? 'Welcome Back'
                      : authMode === 'signup'
                        ? 'Create Your Account'
                        : otpStep === 'otp'
                          ? 'Verify 6-Digit OTP'
                          : 'Two-Factor OTP Sign In'}
                  </h2>
                  <p className="text-xs text-[#EDE9FE]/65 mt-1">
                    {authMode === 'signin'
                      ? 'Enter your User ID or Email and Password to sign in immediately.'
                      : authMode === 'signup'
                        ? 'Register your personal User ID or Email to unlock cloud workspace sync.'
                        : otpStep === 'otp'
                          ? `Enter the 6-digit code generated for ${identifier}`
                          : 'Sign in with Email, Password & instant 6-digit OTP verification.'}
                  </p>
                </div>

                {/* Alert Messages */}
                <AnimatePresence mode="wait">
                  {errorMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-4 p-3 rounded-xl bg-rose-500/15 border border-rose-500/40 text-rose-200 text-xs flex items-center gap-2.5"
                    >
                      <AlertCircle className="w-4 h-4 shrink-0 text-rose-400" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {successMessage && (
                    <motion.div
                      initial={{ opacity: 0, y: -6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="mb-4 p-3 rounded-xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2.5"
                    >
                      <CheckCircle2 className="w-4 h-4 shrink-0 text-emerald-400" />
                      <span>{successMessage}</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* ======================================================
                    MODE 1 & 2: SIGN IN / SIGN UP FORM (ID or Email + Password)
                   ====================================================== */}
                {(authMode === 'signin' || authMode === 'signup' || (authMode === 'otp' && otpStep === 'credentials')) && (
                  <form
                    onSubmit={
                      authMode === 'signin'
                        ? handleDirectSignIn
                        : authMode === 'signup'
                          ? handleSignUp
                          : handleSendOtp
                    }
                    className="space-y-4"
                  >
                    {/* Full Name (only prominently in Sign Up, optional in OTP) */}
                    {authMode !== 'signin' && (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="text-xs font-semibold text-[#EDE9FE]">Full Name</label>
                          <span className="text-[10px] text-[#EDE9FE]/50">
                            {authMode === 'signup' ? 'Displayed on profile' : 'Optional'}
                          </span>
                        </div>
                        <div className="relative">
                          <User className="w-4 h-4 text-[#A855F7] absolute left-3.5 top-3" />
                          <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="e.g. Sachin Yadav"
                            className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#0B0718]/90 border border-white/15 focus:border-[#22D3EE] focus:ring-2 focus:ring-[#22D3EE]/25 text-white text-xs placeholder-slate-500 focus:outline-none transition"
                          />
                        </div>
                      </div>
                    )}

                    {/* User ID or Email Input */}
                    <div>
                      <label className="block text-xs font-semibold text-[#EDE9FE] mb-1.5">
                        {authMode === 'otp' ? 'Email Address' : 'User ID or Email Address'}
                      </label>
                      <div className="relative">
                        <Mail className="w-4 h-4 text-[#22D3EE] absolute left-3.5 top-3" />
                        <input
                          type={authMode === 'otp' ? 'email' : 'text'}
                          required
                          value={identifier}
                          onChange={(e) => setIdentifier(e.target.value)}
                          placeholder={
                            authMode === 'otp'
                              ? 'e.g. name@example.com'
                              : 'e.g. sachin123 or name@example.com'
                          }
                          className="w-full pl-10 pr-3.5 py-2.5 rounded-xl bg-[#0B0718]/90 border border-white/15 focus:border-[#22D3EE] focus:ring-2 focus:ring-[#22D3EE]/25 text-white text-xs placeholder-slate-500 focus:outline-none transition"
                        />
                      </div>
                    </div>

                    {/* Password Input */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="text-xs font-semibold text-[#EDE9FE]">Password</label>
                        <span className="text-[10px] text-[#EDE9FE]/50">Min. 6 characters</span>
                      </div>
                      <div className="relative">
                        <Lock className="w-4 h-4 text-[#EC4899] absolute left-3.5 top-3" />
                        <input
                          type={showPassword ? 'text' : 'password'}
                          required
                          value={password}
                          onChange={(e) => setPassword(e.target.value)}
                          placeholder="••••••••"
                          className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-[#0B0718]/90 border border-white/15 focus:border-[#EC4899] focus:ring-2 focus:ring-[#EC4899]/25 text-white text-xs placeholder-slate-500 focus:outline-none transition"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((p) => !p)}
                          className="absolute right-3.5 top-2.5 text-slate-400 hover:text-white transition"
                          aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>

                      {/* Password Strength Meter during Sign Up */}
                      {authMode === 'signup' && password.length > 0 && (
                        <div className="mt-2 space-y-1">
                          <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                            <div
                              className={`h-full rounded-full transition-all duration-300 ${strength.color}`}
                              style={{ width: strength.width }}
                            />
                          </div>
                          <div className="flex justify-between text-[10px] text-[#EDE9FE]/60">
                            <span>Password Strength</span>
                            <span className="font-semibold text-white">{strength.label}</span>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Remember User ID Row */}
                    <div className="flex items-center justify-between text-[11px]">
                      <label className="flex items-center gap-2 text-[#EDE9FE]/75 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={rememberId}
                          onChange={(e) => setRememberId(e.target.checked)}
                          className="w-3.5 h-3.5 rounded bg-[#0B0718] border-white/20 text-[#8B5CF6] focus:ring-0"
                        />
                        <span>Remember my ID</span>
                      </label>

                      {authMode === 'signin' ? (
                        <button
                          type="button"
                          onClick={() => switchMode('signup')}
                          className="text-[#22D3EE] hover:underline font-semibold"
                        >
                          New user? Sign Up
                        </button>
                      ) : authMode === 'signup' ? (
                        <button
                          type="button"
                          onClick={() => switchMode('signin')}
                          className="text-[#22D3EE] hover:underline font-semibold"
                        >
                          Already have ID? Sign In
                        </button>
                      ) : null}
                    </div>

                    {/* Vibrant Submit CTA */}
                    <motion.button
                      whileHover={{ scale: 1.015 }}
                      whileTap={{ scale: 0.985 }}
                      type="submit"
                      disabled={isLoading || !identifier.trim() || !password.trim()}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#6C3BFF] via-[#EC4899] to-[#22D3EE] hover:brightness-110 disabled:opacity-50 disabled:cursor-not-allowed text-white text-xs font-bold transition shadow-[0_10px_30px_rgba(139,92,246,0.45)] flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                          <span>
                            {authMode === 'signin'
                              ? 'Signing In...'
                              : authMode === 'signup'
                                ? 'Creating Account...'
                                : 'Sending Secure OTP...'}
                          </span>
                        </>
                      ) : (
                        <>
                          <span>
                            {authMode === 'signin'
                              ? 'Sign In to Workspace'
                              : authMode === 'signup'
                                ? 'Create Account & Sign In'
                                : 'Continue & Send OTP'}
                          </span>
                          <ArrowRight className="w-4 h-4" />
                        </>
                      )}
                    </motion.button>
                  </form>
                )}

                {/* ======================================================
                    MODE 3 STEP 2: 6-DIGIT OTP VERIFICATION
                   ====================================================== */}
                {authMode === 'otp' && otpStep === 'otp' && (
                  <form onSubmit={handleVerifyOtp} className="space-y-4">
                    {receivedOtp && (
                      <div className="p-3.5 rounded-2xl bg-[#6C3BFF]/15 border border-[#22D3EE]/40 flex items-center justify-between gap-3">
                        <div>
                          <div className="text-[10px] uppercase font-bold text-[#22D3EE] tracking-wider">
                            Instant Verification Code
                          </div>
                          <div className="text-base font-black text-white font-mono tracking-widest mt-0.5">
                            {receivedOtp}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setOtp(receivedOtp);
                            setErrorMessage('');
                          }}
                          className="px-3 py-1.5 text-[11px] font-bold bg-[#22D3EE]/20 hover:bg-[#22D3EE]/30 text-[#22D3EE] border border-[#22D3EE]/40 rounded-lg transition flex items-center gap-1"
                        >
                          <Check className="w-3 h-3" />
                          <span>Auto-Fill</span>
                        </button>
                      </div>
                    )}

                    <div>
                      <label className="block text-xs font-semibold text-[#EDE9FE] mb-1.5 text-center">
                        Enter 6-Digit Verification Code
                      </label>
                      <input
                        type="text"
                        maxLength={6}
                        autoFocus
                        required
                        value={otp}
                        onChange={(e) => setOtp(e.target.value.replace(/\D/g, ''))}
                        placeholder="• • • • • •"
                        className="w-full py-3 px-4 rounded-xl bg-[#0B0718] border border-white/15 focus:border-[#22D3EE] text-white text-center font-mono font-bold text-lg tracking-[0.5em] placeholder-slate-600 focus:outline-none transition"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isLoading || otp.trim().length !== 6}
                      className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#6C3BFF] via-[#EC4899] to-[#22D3EE] hover:brightness-110 disabled:opacity-50 text-white text-xs font-bold transition shadow-lg flex items-center justify-center gap-2"
                    >
                      {isLoading ? (
                        <>
                          <div className="w-3.5 h-3.5 border-2 border-white border-t-transparent animate-spin rounded-full" />
                          <span>Verifying OTP...</span>
                        </>
                      ) : (
                        <>
                          <span>Verify OTP &amp; Enter Workspace</span>
                          <CheckCircle2 className="w-4 h-4" />
                        </>
                      )}
                    </button>

                    <div className="pt-2 flex items-center justify-between text-xs text-[#EDE9FE]/70 border-t border-white/10">
                      <button
                        type="button"
                        onClick={() => {
                          setOtpStep('credentials');
                          setErrorMessage('');
                          setSuccessMessage('');
                        }}
                        className="hover:text-white transition flex items-center gap-1"
                      >
                        <ArrowLeft className="w-3 h-3" />
                        <span>Back</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleResendOtp}
                        disabled={countdown > 0 || isLoading}
                        className="text-[#22D3EE] hover:underline disabled:text-slate-600 font-semibold transition"
                      >
                        {countdown > 0 ? `Resend in ${countdown}s` : 'Resend Code'}
                      </button>
                    </div>
                  </form>
                )}

                <div className="mt-5 pt-4 border-t border-white/10 text-center text-[11px] text-[#EDE9FE]/55 flex items-center justify-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Protected by Bcrypt Hashing &amp; Encrypted JWT Sessions</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 h-14 px-6 border-t border-white/10 bg-[#080512]/80 flex items-center justify-center text-[11px] text-[#EDE9FE]/50">
        <span>SkillBridge © 2026 • AI Resume Visualizer, ATS Diagnostic &amp; Career Accelerator</span>
      </footer>
    </div>
  );
}
