import React, { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  FileText,
  Sparkles,
  ShieldCheck,
  TrendingUp,
  Cpu,
  CheckCircle2,
  Code2,
  Cloud,
  Database,
  Building2,
  Globe
} from 'lucide-react';

export const LANDING_PALETTES = {
  cosmic: {
    id: 'cosmic',
    label: 'Cosmic Aurora',
    dot: 'from-[#A855F7] via-[#EC4899] to-[#22D3EE]',
    primary: '#8B5CF6',
    secondary: '#EC4899',
    accent: '#22D3EE',
    gold: '#F59E0B',
    orbCore: 'rgba(236, 72, 153, 0.42)',
    orbMid: 'rgba(139, 92, 246, 0.30)',
    orbOuter: 'rgba(34, 211, 238, 0.14)',
    node1: [236, 72, 153],
    node2: [34, 211, 238],
    ringStroke: 'rgba(236, 72, 153, 0.42)',
    conicBorder: 'conic-gradient(from 0deg, #6C3BFF, #EC4899, #22D3EE, #F59E0B, #A855F7, #6C3BFF)',
    textGradient: 'from-[#C084FC] via-[#F472B6] to-[#22D3EE]',
    buttonGradient: 'from-[#6C3BFF] via-[#EC4899] to-[#22D3EE]'
  },
  emerald: {
    id: 'emerald',
    label: 'Cyber Emerald',
    dot: 'from-[#10B981] via-[#22D3EE] to-[#A3E635]',
    primary: '#10B981',
    secondary: '#22D3EE',
    accent: '#A3E635',
    gold: '#38BDF8',
    orbCore: 'rgba(16, 185, 129, 0.44)',
    orbMid: 'rgba(20, 184, 166, 0.28)',
    orbOuter: 'rgba(163, 230, 53, 0.14)',
    node1: [16, 185, 129],
    node2: [163, 230, 53],
    ringStroke: 'rgba(34, 211, 238, 0.42)',
    conicBorder: 'conic-gradient(from 0deg, #10B981, #22D3EE, #A3E635, #3B82F6, #10B981)',
    textGradient: 'from-[#34D399] via-[#22D3EE] to-[#A3E635]',
    buttonGradient: 'from-[#059669] via-[#06B6D4] to-[#22D3EE]'
  },
  sunset: {
    id: 'sunset',
    label: 'Solar Prism',
    dot: 'from-[#F97316] via-[#EC4899] to-[#FACC15]',
    primary: '#F97316',
    secondary: '#EC4899',
    accent: '#FACC15',
    gold: '#8B5CF6',
    orbCore: 'rgba(249, 115, 22, 0.44)',
    orbMid: 'rgba(236, 72, 153, 0.28)',
    orbOuter: 'rgba(250, 204, 21, 0.14)',
    node1: [249, 115, 22],
    node2: [250, 204, 21],
    ringStroke: 'rgba(249, 115, 22, 0.45)',
    conicBorder: 'conic-gradient(from 0deg, #F97316, #EC4899, #FACC15, #8B5CF6, #F97316)',
    textGradient: 'from-[#FB923C] via-[#F472B6] to-[#FACC15]',
    buttonGradient: 'from-[#EA580C] via-[#DB2777] to-[#8B5CF6]'
  },
  electric: {
    id: 'electric',
    label: 'Electric Neon',
    dot: 'from-[#3B82F6] via-[#A855F7] to-[#F43F5E]',
    primary: '#3B82F6',
    secondary: '#A855F7',
    accent: '#F43F5E',
    gold: '#22D3EE',
    orbCore: 'rgba(59, 130, 246, 0.44)',
    orbMid: 'rgba(168, 85, 247, 0.30)',
    orbOuter: 'rgba(244, 63, 94, 0.14)',
    node1: [59, 130, 246],
    node2: [244, 63, 94],
    ringStroke: 'rgba(59, 130, 246, 0.45)',
    conicBorder: 'conic-gradient(from 0deg, #3B82F6, #22D3EE, #A855F7, #F43F5E, #3B82F6)',
    textGradient: 'from-[#60A5FA] via-[#C084FC] to-[#FB7185]',
    buttonGradient: 'from-[#2563EB] via-[#7C3AED] to-[#F43F5E]'
  }
};

/**
 * Interactive 3D Geodesic Neural Orb with Rotating Dual 3D Equatorial Rings
 */
function NeuralOrbCanvas({ palette }) {
  const canvasRef = useRef(null);
  const paletteRef = useRef(palette);
  paletteRef.current = palette;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 360;
    let height = 360;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? Math.min(rect.width, 400) : 360;
      height = width;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // 72 Fibonacci sphere points for luminous 3D geodesic rotation
    const numPoints = 72;
    const points = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numPoints; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      points.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        hueType: i % 3
      });
    }

    // 36 points along a 3D tilted equatorial ring
    const ringPoints = Array.from({ length: 36 }, (_, idx) => {
      const a = (idx / 36) * Math.PI * 2;
      return { x: Math.cos(a) * 1.38, y: Math.sin(a) * 0.36, z: Math.sin(a) * 1.38 };
    });

    let angleY = 0;
    let angleX = 0.28;
    let ringSpin = 0;

    const render = () => {
      const pal = paletteRef.current || LANDING_PALETTES.cosmic;
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = width * 0.30;

      // Ambient multi-stop volumetric aurora glow
      const coreGrad = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.55);
      coreGrad.addColorStop(0, pal.orbCore);
      coreGrad.addColorStop(0.45, pal.orbMid);
      coreGrad.addColorStop(0.75, pal.orbOuter);
      coreGrad.addColorStop(1, 'rgba(11, 7, 24, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.55, 0, Math.PI * 2);
      ctx.fill();

      angleY += 0.011;
      angleX += 0.004;
      ringSpin -= 0.016;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Project sphere points in 3D
      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const perspective = 2.7 / (2.7 - z2);
        return {
          x: cx + x1 * radius * perspective,
          y: cy + y2 * radius * perspective,
          z: z2,
          scale: perspective,
          hueType: p.hueType
        };
      });

      const [r1, g1, b1] = pal.node1;
      const [r2, g2, b2] = pal.node2;

      // Draw iridescent geodesic edges
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < radius * 0.7) {
            const depthAlpha = Math.max(0.06, ((projected[i].z + projected[j].z) / 2 + 1) * 0.25);
            ctx.strokeStyle =
              projected[i].hueType === 0
                ? `rgba(${r1}, ${g1}, ${b1}, ${depthAlpha})`
                : `rgba(${r2}, ${g2}, ${b2}, ${depthAlpha * 0.95})`;
            ctx.lineWidth = 0.95;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw orbiting 3D electron ring
      const cosR = Math.cos(ringSpin);
      const sinR = Math.sin(ringSpin);
      for (let i = 0; i < ringPoints.length; i++) {
        const rp = ringPoints[i];
        const rx = rp.x * cosR - rp.z * sinR;
        const rz = rp.z * cosR + rp.x * sinR;
        const ry = rp.y * Math.cos(0.42) - rz * Math.sin(0.42);
        const rzTilt = rz * Math.cos(0.42) + rp.y * Math.sin(0.42);
        const pScale = 2.7 / (2.7 - rzTilt);
        const px = cx + rx * radius * pScale;
        const py = cy + ry * radius * pScale;
        const rAlpha = Math.min(0.95, Math.max(0.15, (rzTilt + 1.4) * 0.4));
        ctx.fillStyle = i % 2 === 0 ? `rgba(${r2}, ${g2}, ${b2}, ${rAlpha})` : `rgba(${r1}, ${g1}, ${b1}, ${rAlpha})`;
        ctx.beginPath();
        ctx.arc(px, py, (i % 6 === 0 ? 3.2 : 1.5) * pScale, 0, Math.PI * 2);
        ctx.fill();
      }

      // Sort sphere nodes back-to-front
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const pt of sorted) {
        const alpha = Math.min(1, Math.max(0.2, (pt.z + 1.1) * 0.58));
        const dotR = (pt.hueType === 1 ? 2.8 : 2.1) * pt.scale;
        ctx.fillStyle =
          pt.hueType === 0
            ? `rgba(${r1}, ${g1}, ${b1}, ${alpha})`
            : pt.hueType === 1
              ? `rgba(${r2}, ${g2}, ${b2}, ${alpha})`
              : `rgba(255, 255, 255, ${alpha * 0.9})`;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return <canvas ref={canvasRef} className="pointer-events-none select-none mx-auto" />;
}

export default function HeroOrbital3D({ palette = LANDING_PALETTES.cosmic }) {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [scanStage, setScanStage] = useState(0);

  const stages = [
    { label: 'Parsing Resume Structure', progress: 92 },
    { label: 'Mapping Competency Radar', progress: 88 },
    { label: 'Calibrating ATS Keywords', progress: 96 },
    { label: 'OpenAI 100-Language Sync', progress: 95 },
    { label: 'TCS & Wipro Interview Bank', progress: 98 }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setScanStage((prev) => (prev + 1) % stages.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [stages.length]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 18, y: x * 18 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[470px] sm:h-[530px] flex items-center justify-center select-none"
      style={{ perspective: '1300px' }}
    >
      {/* Dynamic Multi-Color Ambient Radial Aura */}
      <motion.div
        animate={{ scale: [1, 1.07, 1], rotate: [0, 180, 360] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'linear' }}
        className="absolute w-[340px] h-[340px] sm:w-[440px] sm:h-[440px] rounded-full blur-3xl pointer-events-none opacity-65"
        style={{
          background: `conic-gradient(from 0deg, ${palette.primary}44, ${palette.secondary}44, ${palette.accent}38, ${palette.gold}30, ${palette.primary}44)`
        }}
      />

      {/* Tilted 3D Interactive Scene Wrapper */}
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Outer 360° Orbital Ring 1 with Counter-Rotating Orbiting Pills */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[320px] h-[320px] sm:w-[430px] sm:h-[430px] rounded-full border border-dashed pointer-events-none"
          style={{ borderColor: `${palette.accent}66` }}
        >
          {/* Glowing Orbiting Nodes */}
          <div
            className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-4 rounded-full"
            style={{ backgroundColor: palette.accent, boxShadow: `0 0 22px ${palette.accent}` }}
          />
          <div
            className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full"
            style={{ backgroundColor: palette.secondary, boxShadow: `0 0 20px ${palette.secondary}` }}
          />

          {/* True 360° Orbiting Pill (counter-rotates so label stays horizontal!) */}
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
            className="hidden sm:flex absolute top-1/2 -right-8 -translate-y-1/2 items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#151026]/95 border text-[10px] font-bold text-white shadow-lg backdrop-blur-md"
            style={{ borderColor: `${palette.secondary}70`, boxShadow: `0 0 18px ${palette.secondary}40` }}
          >
            <Globe className="w-3 h-3" style={{ color: palette.accent }} />
            <span>100+ Languages</span>
          </motion.div>
        </motion.div>

        {/* Gyroscope Tilted 3D Orbital Ring 2 */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[280px] h-[280px] sm:w-[375px] sm:h-[375px] rounded-full border-2 pointer-events-none"
          style={{
            borderColor: `${palette.primary}55`,
            boxShadow: `inset 0 0 36px ${palette.primary}25, 0 0 24px ${palette.secondary}20`
          }}
        >
          <div
            className="absolute top-1/2 -left-2 -translate-y-1/2 w-3.5 h-3.5 rounded-full"
            style={{ backgroundColor: palette.gold, boxShadow: `0 0 18px ${palette.gold}` }}
          />
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
            className="hidden sm:flex absolute top-5 left-4 items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#151026]/95 border text-[10px] font-bold text-white shadow-lg backdrop-blur-md"
            style={{ borderColor: `${palette.gold}66`, boxShadow: `0 0 18px ${palette.gold}35` }}
          >
            <Building2 className="w-3 h-3" style={{ color: palette.gold }} />
            <span>TCS &amp; Wipro</span>
          </motion.div>
        </motion.div>

        {/* Inner Prismatic Conic Rotating Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[225px] h-[225px] sm:w-[295px] sm:h-[295px] rounded-full p-[2px] opacity-65 pointer-events-none"
          style={{
            background: palette.conicBorder,
            WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)',
            mask: 'radial-gradient(farthest-side, transparent calc(100% - 2px), #000 0)'
          }}
        />

        {/* Central 3D Neural AI Orb */}
        <div className="relative z-10 flex items-center justify-center">
          <NeuralOrbCanvas palette={palette} />
        </div>

        {/* Center Floating 3D Resume Document with Rotating Holographic Border */}
        <motion.div
          animate={{ y: [-7, 7, -7], rotateZ: [-1.2, 1.2, -1.2] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute z-20 w-[218px] sm:w-[254px] rounded-2xl p-[1.5px] shadow-[0_24px_70px_rgba(108,59,255,0.5)] overflow-hidden"
          style={{ transform: 'translateZ(52px)' }}
        >
          {/* Rotating Conic Prism Border Layer */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 6, repeat: Infinity, ease: 'linear' }}
            className="absolute -inset-12 pointer-events-none"
            style={{ background: palette.conicBorder }}
          />

          <div className="relative rounded-[14.5px] bg-[#120D24]/92 backdrop-blur-2xl p-4 overflow-hidden">
            {/* Animated Laser Scan Beam */}
            <motion.div
              animate={{ top: ['-10%', '112%'] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
              className="absolute left-0 right-0 h-0.5 pointer-events-none z-30"
              style={{
                background: `linear-gradient(90deg, transparent, ${palette.accent}, ${palette.secondary}, transparent)`,
                boxShadow: `0 0 16px ${palette.accent}`
              }}
            />

            {/* Document Header */}
            <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-white/10">
              <div className="flex items-center gap-2">
                <div
                  className="w-7 h-7 rounded-lg flex items-center justify-center shadow-md"
                  style={{ background: `linear-gradient(135deg, ${palette.primary}, ${palette.secondary})` }}
                >
                  <FileText className="w-3.5 h-3.5 text-white" />
                </div>
                <div>
                  <div className="text-[11px] font-bold text-white leading-tight">Resume_Engine.pdf</div>
                  <div className="text-[9px] font-mono font-semibold" style={{ color: palette.accent }}>
                    AI + OPENAI READY
                  </div>
                </div>
              </div>
              <span
                className="w-2 h-2 rounded-full animate-ping"
                style={{ backgroundColor: palette.accent }}
              />
            </div>

            {/* Document Content */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-[10px] text-[#EDE9FE]/85">
                <span className="font-semibold text-white">Detected Stack</span>
                <span className="font-mono font-bold" style={{ color: palette.accent }}>Verified</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {['React', 'Node.js', 'Java', 'AWS'].map((tech, idx) => (
                  <span
                    key={tech}
                    className="px-1.5 py-0.5 rounded border text-[9px] font-semibold text-white"
                    style={{
                      backgroundColor: idx % 2 === 0 ? `${palette.primary}35` : `${palette.secondary}30`,
                      borderColor: idx % 2 === 0 ? `${palette.accent}55` : `${palette.secondary}55`
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>

              <div className="pt-1 space-y-1.5">
                <div className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden">
                  <motion.div
                    key={scanStage}
                    initial={{ width: '25%' }}
                    animate={{ width: `${stages[scanStage].progress}%` }}
                    transition={{ duration: 1.1, ease: 'easeOut' }}
                    className={`h-full rounded-full bg-gradient-to-r ${palette.buttonGradient}`}
                  />
                </div>
                <div className="flex items-center justify-between text-[9px] text-[#EDE9FE]/75 font-mono">
                  <span className="truncate">{stages[scanStage].label}</span>
                  <span className="font-bold" style={{ color: palette.accent }}>
                    {stages[scanStage].progress}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 1: Top-Right ATS Score Sample Panel */}
        <motion.div
          animate={{ y: [0, -10, 0], x: [0, 5, 0], rotate: [0, 1.5, 0] }}
          transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-4 right-1 sm:right-3 z-30 rounded-2xl bg-[#151026]/92 backdrop-blur-xl border px-3.5 py-2.5 shadow-2xl"
          style={{
            transform: 'translateZ(68px)',
            borderColor: `${palette.secondary}66`,
            boxShadow: `0 12px 36px ${palette.secondary}35`
          }}
        >
          <div className="flex items-center gap-2.5">
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-xs shadow-md"
              style={{ background: `linear-gradient(135deg, ${palette.secondary}, ${palette.accent})` }}
            >
              87
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-white">ATS Preview</span>
                <span
                  className="text-[8px] px-1.5 py-0.2 rounded-full border uppercase font-bold"
                  style={{
                    backgroundColor: `${palette.accent}18`,
                    color: palette.accent,
                    borderColor: `${palette.accent}45`
                  }}
                >
                  Sample
                </span>
              </div>
              <div className="text-[10px] text-[#EDE9FE]/80 flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3 h-3" style={{ color: palette.accent }} />
                <span>High Keyword Match</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 2: Top-Left Circular Rotating Radar Mini-Widget */}
        <motion.div
          animate={{ y: [0, 8, 0], x: [0, -5, 0], rotate: [0, -1.5, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
          className="hidden sm:flex absolute top-8 left-1 z-30 rounded-2xl bg-[#151026]/92 backdrop-blur-xl border p-3 shadow-2xl items-center gap-2.5"
          style={{
            transform: 'translateZ(62px)',
            borderColor: `${palette.primary}66`,
            boxShadow: `0 12px 32px ${palette.primary}30`
          }}
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
              viewBox="0 0 40 40"
              className="w-10 h-10"
            >
              <circle cx="20" cy="20" r="17" stroke={palette.primary} strokeOpacity="0.55" strokeWidth="1.2" fill="none" />
              <circle cx="20" cy="20" r="10" stroke={palette.secondary} strokeOpacity="0.55" strokeWidth="1.2" fill="none" />
              <polygon
                points="20,4 34,14 29,32 10,30 7,14"
                fill={`${palette.secondary}45`}
                stroke={palette.accent}
                strokeWidth="1.5"
              />
            </motion.svg>
          </div>
          <div>
            <div className="text-[11px] font-bold text-white">Skill Radar</div>
            <div className="text-[10px] font-medium" style={{ color: palette.accent }}>360° Analysis</div>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 3: Bottom-Left Floating Skill Chips */}
        <motion.div
          animate={{ y: [-6, 6, -6], x: [2, -2, 2] }}
          transition={{ duration: 5.0, repeat: Infinity, ease: 'easeInOut', delay: 0.7 }}
          className="absolute bottom-6 left-1 sm:left-3 z-30 rounded-2xl bg-[#151026]/92 backdrop-blur-xl border px-3.5 py-2.5 shadow-2xl"
          style={{
            transform: 'translateZ(64px)',
            borderColor: `${palette.accent}55`,
            boxShadow: `0 12px 32px ${palette.accent}25`
          }}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#EDE9FE] mb-1.5">
            <Cpu className="w-3 h-3" style={{ color: palette.secondary }} />
            <span>Detected Competencies</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[9px] text-white font-semibold" style={{ backgroundColor: `${palette.primary}35`, borderColor: `${palette.primary}60` }}>
              <Code2 className="w-2.5 h-2.5" style={{ color: palette.accent }} /> Full-Stack
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[9px] text-white font-semibold" style={{ backgroundColor: `${palette.secondary}30`, borderColor: `${palette.secondary}55` }}>
              <Cloud className="w-2.5 h-2.5" style={{ color: palette.gold }} /> Cloud
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[9px] text-white font-semibold" style={{ backgroundColor: `${palette.accent}25`, borderColor: `${palette.accent}55` }}>
              <Database className="w-2.5 h-2.5" style={{ color: palette.accent }} /> SQL
            </span>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 4: Bottom-Right Career Growth Trajectory */}
        <motion.div
          animate={{ y: [7, -6, 7], x: [-2, 3, -2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="hidden sm:flex absolute bottom-4 right-2 sm:right-4 z-30 rounded-2xl bg-[#151026]/92 backdrop-blur-xl border px-3.5 py-2.5 shadow-2xl items-center gap-2.5"
          style={{
            transform: 'translateZ(60px)',
            borderColor: `${palette.gold}55`,
            boxShadow: `0 12px 32px ${palette.gold}25`
          }}
        >
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
            className="w-8 h-8 rounded-xl border flex items-center justify-center shrink-0"
            style={{ backgroundColor: `${palette.gold}20`, borderColor: `${palette.gold}55` }}
          >
            <TrendingUp className="w-4 h-4" style={{ color: palette.gold }} />
          </motion.div>
          <div>
            <div className="text-[11px] font-bold text-white flex items-center gap-1">
              <span>Career Velocity</span>
              <Sparkles className="w-3 h-3" style={{ color: palette.secondary }} />
            </div>
            <div className="text-[10px] font-medium flex items-center gap-1" style={{ color: palette.accent }}>
              <CheckCircle2 className="w-2.5 h-2.5" />
              <span>STAR Bullets Optimized</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
