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
  Database
} from 'lucide-react';

/**
 * Interactive 3D Geodesic Neural Orb rendered on high-DPI HTML5 Canvas
 * Produces true 3D sphere projection & rotation without WebGL context overhead.
 */
function NeuralOrbCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = 340;
    let height = 340;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const rect = canvas.parentElement?.getBoundingClientRect();
      width = rect ? Math.min(rect.width, 380) : 340;
      height = width;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    // Fibonacci sphere lattice points for crisp 3D geodesic distribution
    const numPoints = 64;
    const points = [];
    const goldenRatio = (1 + Math.sqrt(5)) / 2;
    for (let i = 0; i < numPoints; i++) {
      const theta = (2 * Math.PI * i) / goldenRatio;
      const phi = Math.acos(1 - (2 * (i + 0.5)) / numPoints);
      points.push({
        x: Math.sin(phi) * Math.cos(theta),
        y: Math.sin(phi) * Math.sin(theta),
        z: Math.cos(phi),
        hue: i % 5 === 0 ? 'cyan' : 'purple'
      });
    }

    let angleY = 0;
    let angleX = 0.25;

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      const cx = width / 2;
      const cy = height / 2;
      const radius = width * 0.31;

      // Ambient volumetric core glow
      const coreGrad = ctx.createRadialGradient(cx, cy, radius * 0.05, cx, cy, radius * 1.45);
      coreGrad.addColorStop(0, 'rgba(168, 85, 247, 0.45)');
      coreGrad.addColorStop(0.4, 'rgba(108, 59, 255, 0.25)');
      coreGrad.addColorStop(0.7, 'rgba(34, 211, 238, 0.08)');
      coreGrad.addColorStop(1, 'rgba(11, 7, 24, 0)');
      ctx.fillStyle = coreGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.45, 0, Math.PI * 2);
      ctx.fill();

      angleY += 0.008;
      angleX += 0.0025;

      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);
      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);

      // Project 3D coordinates to 2D
      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.z * cosY + p.x * sinY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = z1 * cosX + p.y * sinX;
        const perspective = 2.6 / (2.6 - z2);
        return {
          x: cx + x1 * radius * perspective,
          y: cy + y2 * radius * perspective,
          z: z2,
          scale: perspective,
          hue: p.hue
        };
      });

      // Draw geodesic wireframe connections
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = projected[i].x - projected[j].x;
          const dy = projected[i].y - projected[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < radius * 0.72) {
            const depthAlpha = Math.max(0.05, ((projected[i].z + projected[j].z) / 2 + 1) * 0.22);
            ctx.strokeStyle =
              projected[i].hue === 'cyan' || projected[j].hue === 'cyan'
                ? `rgba(34, 211, 238, ${depthAlpha * 0.9})`
                : `rgba(139, 92, 246, ${depthAlpha})`;
            ctx.lineWidth = 0.85;
            ctx.beginPath();
            ctx.moveTo(projected[i].x, projected[i].y);
            ctx.lineTo(projected[j].x, projected[j].y);
            ctx.stroke();
          }
        }
      }

      // Sort back-to-front for accurate depth rendering
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (const pt of sorted) {
        const alpha = Math.min(1, Math.max(0.18, (pt.z + 1.1) * 0.55));
        const dotR = (pt.hue === 'cyan' ? 2.4 : 1.9) * pt.scale;
        ctx.fillStyle =
          pt.hue === 'cyan'
            ? `rgba(34, 211, 238, ${alpha})`
            : `rgba(237, 233, 254, ${alpha})`;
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

export default function HeroOrbital3D() {
  const containerRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [scanStage, setScanStage] = useState(0);

  const stages = [
    { label: 'Parsing Resume Structure', progress: 92 },
    { label: 'Mapping Competency Radar', progress: 88 },
    { label: 'Calibrating ATS Keywords', progress: 96 },
    { label: 'Calculating Growth Vectors', progress: 90 }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setScanStage((prev) => (prev + 1) % stages.length);
    }, 2600);
    return () => clearInterval(interval);
  }, [stages.length]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: -y * 14, y: x * 14 });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative w-full h-[460px] sm:h-[520px] flex items-center justify-center select-none"
      style={{ perspective: '1200px' }}
    >
      {/* Ambient Radial Aura */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[340px] h-[340px] sm:w-[420px] sm:h-[420px] rounded-full bg-gradient-to-tr from-[#6C3BFF]/25 via-[#A855F7]/20 to-[#22D3EE]/15 blur-3xl animate-pulse" />
      </div>

      {/* Tilted 3D Interactive Scene Wrapper */}
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: 'spring', stiffness: 110, damping: 18 }}
        className="relative w-full h-full flex items-center justify-center"
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Outer 360° Orbital Ring 1 */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[310px] h-[310px] sm:w-[420px] sm:h-[420px] rounded-full border border-dashed border-[#8B5CF6]/35 pointer-events-none"
        >
          {/* Orbiting Glow Node 1 */}
          <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3.5 h-3.5 rounded-full bg-[#22D3EE] shadow-[0_0_18px_#22D3EE]" />
          {/* Orbiting Glow Node 2 */}
          <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-[#A855F7] shadow-[0_0_16px_#A855F7]" />
        </motion.div>

        {/* Inclined 3D Orbital Track 2 (360° counter-rotation) */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          className="absolute w-[260px] h-[260px] sm:w-[350px] sm:h-[350px] rounded-full border border-[#6C3BFF]/40 pointer-events-none"
          style={{ boxShadow: 'inset 0 0 30px rgba(108, 59, 255, 0.14)' }}
        >
          <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-[#EDE9FE] shadow-[0_0_14px_#EDE9FE]" />
        </motion.div>

        {/* Central 3D Neural AI Orb */}
        <div className="relative z-10 flex items-center justify-center">
          <NeuralOrbCanvas />
        </div>

        {/* Center Floating 3D Resume Document */}
        <motion.div
          animate={{ y: [-6, 6, -6] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute z-20 w-[210px] sm:w-[244px] rounded-2xl bg-[#151026]/85 backdrop-blur-xl border border-[#8B5CF6]/50 p-4 shadow-[0_20px_60px_rgba(108,59,255,0.45)] overflow-hidden"
          style={{ transform: 'translateZ(48px)' }}
        >
          {/* Animated Laser Scan Beam */}
          <motion.div
            animate={{ top: ['-10%', '110%'] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear' }}
            className="absolute left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#22D3EE] to-transparent shadow-[0_0_14px_#22D3EE] pointer-events-none z-30"
          />

          {/* Document Header */}
          <div className="flex items-center justify-between pb-2.5 mb-2.5 border-b border-[#8B5CF6]/20">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-[#6C3BFF] to-[#A855F7] flex items-center justify-center shadow-md shadow-[#6C3BFF]/40">
                <FileText className="w-3.5 h-3.5 text-white" />
              </div>
              <div>
                <div className="text-[11px] font-bold text-white leading-tight">Resume_Engine.pdf</div>
                <div className="text-[9px] text-[#22D3EE] font-mono">AI PARSER READY</div>
              </div>
            </div>
            <span className="w-2 h-2 rounded-full bg-[#22D3EE] animate-ping" />
          </div>

          {/* Document Skeleton Content */}
          <div className="space-y-2">
            <div className="flex items-center justify-between text-[10px] text-[#EDE9FE]/80">
              <span className="font-semibold text-white">Core Stack</span>
              <span className="text-[#22D3EE] font-mono">Verified</span>
            </div>
            <div className="flex flex-wrap gap-1">
              {['React', 'Node.js', 'TypeScript', 'AWS'].map((tech) => (
                <span
                  key={tech}
                  className="px-1.5 py-0.5 rounded bg-[#6C3BFF]/25 border border-[#8B5CF6]/35 text-[9px] font-medium text-[#EDE9FE]"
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
                  transition={{ duration: 1.2, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-[#6C3BFF] via-[#A855F7] to-[#22D3EE]"
                />
              </div>
              <div className="flex items-center justify-between text-[9px] text-[#EDE9FE]/70 font-mono">
                <span className="truncate">{stages[scanStage].label}</span>
                <span className="text-[#22D3EE] font-bold">{stages[scanStage].progress}%</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 1: Top-Right ATS Score Sample Panel */}
        <motion.div
          animate={{ y: [0, -8, 0], x: [0, 4, 0] }}
          transition={{ duration: 4.4, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-6 right-1 sm:right-4 z-30 rounded-2xl bg-[#151026]/90 backdrop-blur-xl border border-[#A855F7]/45 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(108,59,255,0.35)]"
          style={{ transform: 'translateZ(65px)' }}
        >
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#6C3BFF] to-[#22D3EE] flex items-center justify-center text-white font-black text-xs shadow-sm">
              87
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11px] font-bold text-white">ATS Preview</span>
                <span className="text-[8px] px-1.5 py-0.2 rounded-full bg-[#22D3EE]/15 text-[#22D3EE] border border-[#22D3EE]/30 uppercase font-semibold">
                  Sample
                </span>
              </div>
              <div className="text-[10px] text-[#EDE9FE]/75 flex items-center gap-1 mt-0.5">
                <ShieldCheck className="w-3 h-3 text-[#22D3EE]" />
                <span>High Keyword Alignment</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 2: Top-Left Circular Rotating Radar Mini-Widget */}
        <motion.div
          animate={{ y: [0, 7, 0], x: [0, -4, 0] }}
          transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.4 }}
          className="hidden sm:flex absolute top-10 left-2 z-30 rounded-2xl bg-[#151026]/90 backdrop-blur-xl border border-[#8B5CF6]/40 p-3 shadow-[0_12px_30px_rgba(11,7,24,0.6)] items-center gap-2.5"
          style={{ transform: 'translateZ(55px)' }}
        >
          <div className="relative w-10 h-10 flex items-center justify-center">
            <motion.svg
              animate={{ rotate: 360 }}
              transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
              viewBox="0 0 40 40"
              className="w-10 h-10"
            >
              <circle cx="20" cy="20" r="17" stroke="rgba(139,92,246,0.35)" strokeWidth="1" fill="none" />
              <circle cx="20" cy="20" r="10" stroke="rgba(168,85,247,0.35)" strokeWidth="1" fill="none" />
              <polygon
                points="20,4 34,14 29,32 10,30 7,14"
                fill="rgba(108,59,255,0.35)"
                stroke="#22D3EE"
                strokeWidth="1.3"
              />
            </motion.svg>
          </div>
          <div>
            <div className="text-[11px] font-bold text-white">Skill Radar</div>
            <div className="text-[10px] text-[#EDE9FE]/70">6 Core Dimensions</div>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 3: Bottom-Left Floating Skill Chips */}
        <motion.div
          animate={{ y: [-5, 6, -5] }}
          transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut', delay: 0.8 }}
          className="absolute bottom-8 left-1 sm:left-3 z-30 rounded-2xl bg-[#151026]/90 backdrop-blur-xl border border-[#8B5CF6]/40 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(108,59,255,0.3)]"
          style={{ transform: 'translateZ(60px)' }}
        >
          <div className="flex items-center gap-1.5 text-[10px] font-semibold text-[#EDE9FE] mb-1.5">
            <Cpu className="w-3 h-3 text-[#A855F7]" />
            <span>Detected Competencies</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#6C3BFF]/30 border border-[#8B5CF6]/40 text-[9px] text-white">
              <Code2 className="w-2.5 h-2.5 text-[#22D3EE]" /> Full-Stack
            </span>
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#6C3BFF]/30 border border-[#8B5CF6]/40 text-[9px] text-white">
              <Cloud className="w-2.5 h-2.5 text-[#A855F7]" /> Cloud
            </span>
            <span className="hidden sm:inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#6C3BFF]/30 border border-[#8B5CF6]/40 text-[9px] text-white">
              <Database className="w-2.5 h-2.5 text-[#22D3EE]" /> SQL
            </span>
          </div>
        </motion.div>

        {/* Orbiting Floating UI Card 4: Bottom-Right Career Growth Trajectory */}
        <motion.div
          animate={{ y: [6, -5, 6] }}
          transition={{ duration: 4.6, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
          className="hidden sm:flex absolute bottom-6 right-2 sm:right-5 z-30 rounded-2xl bg-[#151026]/90 backdrop-blur-xl border border-[#22D3EE]/35 px-3.5 py-2.5 shadow-[0_12px_32px_rgba(34,211,238,0.2)] items-center gap-2.5"
          style={{ transform: 'translateZ(58px)' }}
        >
          <div className="w-8 h-8 rounded-xl bg-[#22D3EE]/15 border border-[#22D3EE]/30 flex items-center justify-center">
            <TrendingUp className="w-4 h-4 text-[#22D3EE]" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-white flex items-center gap-1">
              <span>Career Velocity</span>
              <Sparkles className="w-3 h-3 text-[#A855F7]" />
            </div>
            <div className="text-[10px] text-[#22D3EE] font-medium flex items-center gap-1">
              <CheckCircle2 className="w-2.5 h-2.5" />
              <span>STAR Bullets Optimized</span>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}

