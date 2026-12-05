import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Sparkles,
  Rocket,
  Award,
  CheckCircle2,
  ArrowUpRight,
  Target,
  Zap
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip
} from 'recharts';

const GROWTH_CURVE_DATA = [
  { stage: 'Baseline', readiness: 46, ats: 42 },
  { stage: 'Parsed', readiness: 58, ats: 56 },
  { stage: 'STAR Rewrite', readiness: 74, ats: 72 },
  { stage: 'Gap Closed', readiness: 86, ats: 84 },
  { stage: 'Interview Ready', readiness: 94, ats: 92 }
];

const MILESTONES = [
  {
    phase: 'Phase 01',
    title: 'Skill Progression & Gap Detection',
    desc: 'Pinpoint missing high-impact frameworks and system design competencies against real role taxonomies.',
    metric: '+38% Keyword Density',
    icon: Target
  },
  {
    phase: 'Phase 02',
    title: 'STAR Bullet Transformation',
    desc: 'Convert passive task descriptions into quantified engineering achievements with measurable business impact.',
    metric: 'Action-Context-Result',
    icon: Zap
  },
  {
    phase: 'Phase 03',
    title: 'Interview & Job Readiness',
    desc: 'Practice live resume-anchored technical and behavioral loops with transparent multi-dimensional feedback.',
    metric: '24+ Adaptive Questions',
    icon: Award
  }
];

export default function CareerGrowthSection({ onExploreRoadmap, onOpenInterview }) {
  const [selectedStage, setSelectedStage] = useState(0);

  return (
    <section className="relative py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Subtle Ambient Purple Glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[340px] rounded-full bg-[#6C3BFF]/15 blur-[120px] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
        {/* Left Column: Narrative & Interactive Growth Timeline */}
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6 space-y-6"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#6C3BFF]/15 border border-[#8B5CF6]/40 text-xs font-semibold text-[#EDE9FE]">
            <Rocket className="w-3.5 h-3.5 text-[#22D3EE]" />
            <span>Career Acceleration Architecture</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white font-syne leading-[1.12]">
            Turn Your Skills Into{' '}
            <span className="bg-gradient-to-r from-[#A855F7] via-[#8B5CF6] to-[#22D3EE] bg-clip-text text-transparent">
              Opportunities
            </span>
          </h2>

          <p className="text-sm sm:text-base text-[#EDE9FE]/70 leading-relaxed">
            Bridge the gap between your current experience and senior engineering benchmarks. Track structured skill progression, resume upgrades, and interview readiness in one unified workspace.
          </p>

          {/* Glowing Career Growth Timeline */}
          <div className="relative pl-6 space-y-4 pt-2">
            {/* Animated Vertical Purple Progress Line */}
            <div className="absolute left-[11px] top-3 bottom-3 w-[2px] bg-[#8B5CF6]/25 rounded-full overflow-hidden">
              <motion.div
                animate={{ y: ['-100%', '100%'] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'linear' }}
                className="w-full h-1/2 bg-gradient-to-b from-transparent via-[#22D3EE] to-[#A855F7]"
              />
            </div>

            {MILESTONES.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = selectedStage === idx;
              return (
                <motion.div
                  key={item.phase}
                  onMouseEnter={() => setSelectedStage(idx)}
                  onClick={() => setSelectedStage(idx)}
                  whileHover={{ x: 4 }}
                  className={`relative p-4 rounded-2xl border transition cursor-pointer backdrop-blur-xl ${
                    isSelected
                      ? 'bg-[#151026]/95 border-[#A855F7]/70 shadow-[0_12px_36px_rgba(108,59,255,0.28)]'
                      : 'bg-[#151026]/55 border-white/10 hover:border-[#8B5CF6]/45'
                  }`}
                >
                  {/* Timeline Node Dot */}
                  <span
                    className={`absolute -left-[21px] top-6 w-3.5 h-3.5 rounded-full border-2 transition ${
                      isSelected
                        ? 'bg-[#22D3EE] border-[#0B0718] shadow-[0_0_14px_#22D3EE]'
                        : 'bg-[#6C3BFF] border-[#0B0718]'
                    }`}
                  />

                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-3">
                      <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#6C3BFF]/30 to-[#A855F7]/30 border border-[#8B5CF6]/40 flex items-center justify-center shrink-0">
                        <Icon className="w-4 h-4 text-[#22D3EE]" />
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="text-[10px] font-mono font-bold uppercase text-[#A855F7]">
                            {item.phase}
                          </span>
                          <span className="text-[10px] px-2 py-0.2 rounded-full bg-[#6C3BFF]/20 text-[#EDE9FE] border border-[#8B5CF6]/30">
                            {item.metric}
                          </span>
                        </div>
                        <h3 className="text-sm font-bold text-white mt-1">{item.title}</h3>
                        <p className="text-xs text-[#EDE9FE]/65 mt-1 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>

        {/* Right Column: Glowing Career Progression Chart Card */}
        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-3xl bg-[#151026]/85 backdrop-blur-2xl border border-[#8B5CF6]/40 p-6 sm:p-7 shadow-[0_24px_70px_rgba(108,59,255,0.28)] overflow-hidden">
            {/* Floating Decorative Badges */}
            <motion.div
              animate={{ y: [-4, 4, -4] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0B0718]/90 border border-[#22D3EE]/35 text-[11px] font-semibold text-[#22D3EE] mb-4"
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Illustrative Progression Trajectory</span>
            </motion.div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#A855F7]" />
                  <span>Skill & Resume Improvement Curve</span>
                </h3>
                <p className="text-xs text-[#EDE9FE]/60 mt-0.5">
                  From baseline upload to interview-calibrated readiness
                </p>
              </div>
              <span className="text-[10px] font-mono px-2.5 py-1 rounded-lg bg-[#6C3BFF]/20 text-[#EDE9FE] border border-[#8B5CF6]/35 self-start sm:self-auto">
                Sample Model
              </span>
            </div>

            {/* Glowing Purple Area Chart */}
            <div className="w-full h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={GROWTH_CURVE_DATA} margin={{ top: 10, right: 12, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="growthPurpleGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#A855F7" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#6C3BFF" stopOpacity={0.02} />
                    </linearGradient>
                    <linearGradient id="growthCyanGlow" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22D3EE" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#22D3EE" stopOpacity={0.0} />
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="stage" stroke="#A78BFA" fontSize={11} tickLine={false} />
                  <YAxis domain={[30, 100]} stroke="#A78BFA" fontSize={11} tickLine={false} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: '#0B0718',
                      borderColor: '#8B5CF6',
                      borderRadius: '12px',
                      fontSize: '12px',
                      color: '#FFFFFF'
                    }}
                  />
                  <Area
                    type="monotone"
                    name="Job Readiness"
                    dataKey="readiness"
                    stroke="#22D3EE"
                    strokeWidth={2.5}
                    fill="url(#growthCyanGlow)"
                  />
                  <Area
                    type="monotone"
                    name="Resume & ATS Score"
                    dataKey="ats"
                    stroke="#A855F7"
                    strokeWidth={2.5}
                    fill="url(#growthPurpleGlow)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>

            {/* Bottom Summary + Quick Actions */}
            <div className="mt-5 pt-4 border-t border-white/10 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                onClick={onExploreRoadmap}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-[#6C3BFF]/20 hover:bg-[#6C3BFF]/30 border border-[#8B5CF6]/40 text-xs font-semibold text-white transition group"
              >
                <span className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#22D3EE]" />
                  <span>Generate Skill Roadmap</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#A855F7] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>

              <button
                onClick={onOpenInterview}
                className="flex items-center justify-between px-4 py-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/15 text-xs font-semibold text-[#EDE9FE] transition group"
              >
                <span className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#A855F7]" />
                  <span>Try AI Mock Interview</span>
                </span>
                <ArrowUpRight className="w-4 h-4 text-[#22D3EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

