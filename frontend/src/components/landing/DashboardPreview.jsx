import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  ShieldCheck,
  Target,
  Award,
  Sparkles,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  Layers,
  TrendingUp
} from 'lucide-react';
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

const SAMPLE_RADAR_DATA = [
  { subject: 'Languages', score: 92, benchmark: 82 },
  { subject: 'Frameworks', score: 89, benchmark: 80 },
  { subject: 'Databases', score: 84, benchmark: 76 },
  { subject: 'Cloud / DevOps', score: 78, benchmark: 75 },
  { subject: 'System Design', score: 88, benchmark: 78 },
  { subject: 'Soft Skills', score: 94, benchmark: 80 }
];

function AnimatedNumber({ target, suffix = '', inView }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1100;
    const startTime = performance.now();

    let raf;
    const tick = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setVal(Math.round(start + (target - start) * eased));
      if (progress < 1) {
        raf = requestAnimationFrame(tick);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target, inView]);

  return (
    <span>
      {val}
      {suffix}
    </span>
  );
}

export default function DashboardPreview({ onAnalyzeResume, onLaunchStudio }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.25 });
  const [activeView, setActiveView] = useState('overview'); // 'overview' | 'gaps' | 'readiness'

  return (
    <section id="insights" ref={ref} className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Section Header */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6C3BFF]/15 border border-[#8B5CF6]/40 text-xs font-semibold text-[#EDE9FE] mb-4">
          <Sparkles className="w-3.5 h-3.5 text-[#22D3EE]" />
          <span>Interactive Workspace Preview</span>
          <span className="px-2 py-0.2 rounded-full bg-[#22D3EE]/15 text-[#22D3EE] text-[10px] border border-[#22D3EE]/30">
            Sample UI Data
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-syne">
          Career Intelligence,{' '}
          <span className="bg-gradient-to-r from-[#8B5CF6] via-[#A855F7] to-[#22D3EE] bg-clip-text text-transparent">
            Quantified in Real Time
          </span>
        </h2>
        <p className="mt-4 text-sm sm:text-base text-[#EDE9FE]/70 leading-relaxed">
          Preview how SkillBridge transforms raw resume text into an interactive command center. Figures below illustrate sample UI layout data; upload your resume to compute deterministic live results.
        </p>
      </motion.div>

      {/* Interactive SaaS Mockup Frame */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.6 }}
        className="relative rounded-3xl bg-[#151026]/85 backdrop-blur-2xl border border-[#8B5CF6]/35 shadow-[0_30px_90px_rgba(108,59,255,0.28)] overflow-hidden"
      >
        {/* Top Glowing Rim */}
        <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#A855F7] to-transparent" />

        {/* Browser Window Bar & Mode Tabs */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 px-5 sm:px-7 py-4 border-b border-white/10 bg-[#0B0718]/70">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
            </div>
            <div className="h-4 w-px bg-white/10" />
            <span className="text-xs font-mono text-[#EDE9FE]/75 truncate">
              skillbridge.app / studio / analytics-preview
            </span>
          </div>

          <div className="flex items-center gap-1.5 bg-[#151026] p-1 rounded-xl border border-[#8B5CF6]/30 self-start sm:self-auto">
            {[
              { id: 'overview', label: 'Overview' },
              { id: 'gaps', label: 'Skill Gaps' },
              { id: 'readiness', label: 'Career Readiness' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveView(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  activeView === tab.id
                    ? 'bg-gradient-to-r from-[#6C3BFF] to-[#8B5CF6] text-white shadow-md shadow-[#6C3BFF]/40'
                    : 'text-[#EDE9FE]/65 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Mockup Content Body */}
        <div className="p-5 sm:p-8 space-y-6">
          {/* Top KPI Row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* ATS Score: 87/100 */}
            <div className="rounded-2xl p-5 bg-[#0B0718]/80 border border-[#8B5CF6]/30 hover:border-[#A855F7]/60 transition group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EDE9FE]/70 flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-[#A855F7]" />
                  ATS Score
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#6C3BFF]/20 text-[#EDE9FE] border border-[#8B5CF6]/30">
                  Sample Preview
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedNumber target={87} inView={inView} />
                </span>
                <span className="text-sm text-[#EDE9FE]/50 font-semibold">/ 100</span>
              </div>
              <div className="mt-3 w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: '87%' } : { width: 0 }}
                  transition={{ duration: 1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#6C3BFF] via-[#A855F7] to-[#22D3EE]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#22D3EE]">
                <span>Strong Formatting & Action Verbs</span>
                <span className="font-mono font-semibold">Tier A</span>
              </div>
            </div>

            {/* Skill Match: 92% */}
            <div className="rounded-2xl p-5 bg-[#0B0718]/80 border border-[#8B5CF6]/30 hover:border-[#22D3EE]/50 transition group">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#EDE9FE]/70 flex items-center gap-1.5">
                  <Target className="w-4 h-4 text-[#22D3EE]" />
                  Skill Match
                </span>
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30">
                  High Alignment
                </span>
              </div>
              <div className="flex items-baseline gap-2">
                <span className="text-4xl font-extrabold text-white tracking-tight">
                  <AnimatedNumber target={92} suffix="%" inView={inView} />
                </span>
                <span className="text-xs text-emerald-400 font-semibold">Full Stack Benchmark</span>
              </div>
              <div className="mt-3 w-full h-2 rounded-full bg-white/10 overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={inView ? { width: '92%' } : { width: 0 }}
                  transition={{ duration: 1.1, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#8B5CF6] to-[#22D3EE]"
                />
              </div>
              <div className="mt-2.5 flex items-center justify-between text-[11px] text-[#EDE9FE]/70">
                <span>14 / 15 Target Keywords Verified</span>
                <span className="text-[#22D3EE] font-semibold">1 Gap</span>
              </div>
            </div>

            {/* Resume Strength & Career Readiness */}
            <div className="rounded-2xl p-5 bg-[#0B0718]/80 border border-[#8B5CF6]/30 hover:border-[#A855F7]/60 transition flex items-center justify-between gap-4">
              <div>
                <div className="text-xs font-semibold uppercase tracking-wider text-[#EDE9FE]/70 flex items-center gap-1.5 mb-2">
                  <Award className="w-4 h-4 text-[#A855F7]" />
                  Resume Strength
                </div>
                <div className="text-2xl font-extrabold text-white">Senior Ready</div>
                <div className="mt-2 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#6C3BFF]/20 border border-[#8B5CF6]/40 text-[11px] text-[#EDE9FE]">
                  <TrendingUp className="w-3.5 h-3.5 text-[#22D3EE]" />
                  <span>Career Readiness: 90%</span>
                </div>
              </div>

              {/* Circular Strength Ring */}
              <div className="relative w-20 h-20 shrink-0 flex items-center justify-center">
                <svg className="w-20 h-20 -rotate-90" viewBox="0 0 80 80">
                  <circle cx="40" cy="40" r="32" stroke="rgba(255,255,255,0.1)" strokeWidth="6" fill="none" />
                  <motion.circle
                    cx="40"
                    cy="40"
                    r="32"
                    stroke="url(#previewRingGrad)"
                    strokeWidth="6"
                    strokeLinecap="round"
                    fill="none"
                    strokeDasharray={201}
                    initial={{ strokeDashoffset: 201 }}
                    animate={inView ? { strokeDashoffset: 201 - 201 * 0.9 } : { strokeDashoffset: 201 }}
                    transition={{ duration: 1.2, ease: 'easeOut' }}
                  />
                  <defs>
                    <linearGradient id="previewRingGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#22D3EE" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute text-sm font-black text-white">90%</span>
              </div>
            </div>
          </div>

          {/* Main Split Panel: Competency Radar + Dynamic Right Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
            {/* Left: Competency Radar Chart */}
            <div className="lg:col-span-6 rounded-2xl p-5 bg-[#0B0718]/75 border border-[#8B5CF6]/25 flex flex-col justify-between">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <h3 className="text-sm font-bold text-white flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[#A855F7]" />
                    <span>Competency Radar Chart</span>
                  </h3>
                  <p className="text-xs text-[#EDE9FE]/60 mt-0.5">
                    Balanced view across engineering stacks, cloud infrastructure & leadership
                  </p>
                </div>
                <span className="text-[10px] font-mono text-[#22D3EE] bg-[#22D3EE]/10 px-2 py-0.5 rounded border border-[#22D3EE]/25">
                  6 AXES
                </span>
              </div>

              <div className="w-full h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RadarChart data={SAMPLE_RADAR_DATA}>
                    <PolarGrid stroke="rgba(139, 92, 246, 0.25)" />
                    <PolarAngleAxis
                      dataKey="subject"
                      tick={{ fill: '#EDE9FE', fontSize: 11, fontWeight: 500 }}
                    />
                    <PolarRadiusAxis domain={[0, 100]} tick={false} stroke="rgba(139, 92, 246, 0.2)" />
                    <Radar
                      name="Candidate Sample"
                      dataKey="score"
                      stroke="#22D3EE"
                      strokeWidth={2}
                      fill="#8B5CF6"
                      fillOpacity={0.35}
                    />
                    <Radar
                      name="Target Role Benchmark"
                      dataKey="benchmark"
                      stroke="#A855F7"
                      strokeDasharray="4 4"
                      strokeWidth={1.5}
                      fill="none"
                    />
                  </RadarChart>
                </ResponsiveContainer>
              </div>

              <div className="flex items-center justify-between text-[11px] text-[#EDE9FE]/70 pt-2 border-t border-white/10">
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#8B5CF6] border border-[#22D3EE]" />
                  <span>Sample Candidate Profile</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full border border-dashed border-[#A855F7]" />
                  <span>Senior Target Benchmark</span>
                </span>
              </div>
            </div>

            {/* Right: Interactive Skill Gap / Career Readiness Panel */}
            <div className="lg:col-span-6 rounded-2xl p-5 bg-[#0B0718]/75 border border-[#8B5CF6]/25 flex flex-col justify-between space-y-4">
              {activeView === 'overview' && (
                <>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">
                      Skill Gap Analysis & Diagnostics
                    </h3>
                    <p className="text-xs text-[#EDE9FE]/60">
                      Instant mapping of verified skills vs high-priority target role requirements.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <div className="p-3.5 rounded-xl bg-[#151026]/80 border border-white/10">
                      <div className="text-[11px] font-semibold text-[#22D3EE] uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Verified High-Demand Skills
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {['React 18', 'TypeScript', 'Node.js', 'PostgreSQL', 'Redis', 'Docker', 'System Design', 'REST / GraphQL'].map((skill) => (
                          <span
                            key={skill}
                            className="px-2.5 py-1 rounded-lg bg-[#6C3BFF]/20 border border-[#8B5CF6]/35 text-[11px] font-medium text-[#EDE9FE]"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-[#151026]/80 border border-amber-500/25">
                      <div className="text-[11px] font-semibold text-amber-300 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                        <AlertCircle className="w-3.5 h-3.5" />
                        Recommended Skill Gaps to Bridge
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {['Kubernetes Helm', 'Terraform IaC', 'OpenTelemetry Tracing'].map((gap) => (
                          <span
                            key={gap}
                            className="px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-400/30 text-[11px] font-medium text-amber-200"
                          >
                            + {gap}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              )}

              {activeView === 'gaps' && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white">Actionable Gap-Closure Priority</h3>
                  {[
                    { skill: 'Cloud Infrastructure (Kubernetes / Terraform)', match: 68, action: 'Add Helm deployment milestone' },
                    { skill: 'Observability & Distributed Tracing', match: 72, action: 'Quantify SLA monitoring metrics' },
                    { skill: 'Frontend Core Web Vitals Optimization', match: 94, action: 'Already exceeds senior rubric' }
                  ].map((item) => (
                    <div key={item.skill} className="p-3.5 rounded-xl bg-[#151026]/80 border border-white/10 space-y-2">
                      <div className="flex justify-between text-xs font-semibold text-white">
                        <span>{item.skill}</span>
                        <span className="text-[#22D3EE]">{item.match}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#6C3BFF] to-[#22D3EE]"
                          style={{ width: `${item.match}%` }}
                        />
                      </div>
                      <div className="text-[11px] text-[#EDE9FE]/65">{item.action}</div>
                    </div>
                  ))}
                </div>
              )}

              {activeView === 'readiness' && (
                <div className="space-y-3">
                  <h3 className="text-sm font-bold text-white">Career Readiness Indicator</h3>
                  {[
                    { label: 'Quantified Impact Bullets (STAR)', score: '91%', color: 'from-[#6C3BFF] to-[#A855F7]' },
                    { label: 'ATS Machine Readability', score: '96%', color: 'from-[#8B5CF6] to-[#22D3EE]' },
                    { label: 'Technical Interview Preparedness', score: '88%', color: 'from-[#A855F7] to-[#22D3EE]' }
                  ].map((metric) => (
                    <div key={metric.label} className="p-3.5 rounded-xl bg-[#151026]/80 border border-white/10">
                      <div className="flex justify-between text-xs font-semibold text-white mb-1.5">
                        <span>{metric.label}</span>
                        <span className="text-[#22D3EE]">{metric.score}</span>
                      </div>
                      <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
                        <div
                          className={`h-full rounded-full bg-gradient-to-r ${metric.color}`}
                          style={{ width: metric.score }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Bottom CTA inside Preview */}
              <div className="pt-3 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <span className="text-[11px] text-[#EDE9FE]/65">
                  Ready to inspect your real resume metrics?
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={onAnalyzeResume}
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#6C3BFF] to-[#8B5CF6] hover:from-[#7C4DFF] hover:to-[#A855F7] text-white text-xs font-semibold shadow-lg shadow-[#6C3BFF]/30 transition"
                  >
                    <span>Analyze My Resume</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={onLaunchStudio}
                    className="px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-[#EDE9FE] transition"
                  >
                    Open Studio
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

