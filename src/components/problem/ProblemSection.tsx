/**
 * The Hard Truth Section — "Bottleneck vs. Flow" Simulation
 *
 * A horizontal pipeline where particles (leads/tasks) flow through nodes.
 * Default "Nightmare" state: particles get stuck, turn red, churn away.
 * "Activate SheLuvsPaco AI" toggle flips to "Dream" state: particles accelerate,
 * flow smoothly, reach "Closed Won".
 */

'use client';

import React, { useRef, useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Zap } from 'lucide-react';

/* ── Pipeline node definitions ─────────────────────────────── */
interface PipelineNode {
  id: string;
  nightmareLabel: string;
  dreamLabel: string;
  shortNightmare: string;
  shortDream: string;
  xPercent: number; // position along the pipe (0-100)
}

const PIPELINE_NODES: PipelineNode[] = [
  { id: 'intake', nightmareLabel: 'Manual Intake', dreamLabel: 'AI Intake', shortNightmare: 'Intake', shortDream: 'AI In', xPercent: 15 },
  { id: 'qualify', nightmareLabel: 'Manual Data Entry', dreamLabel: 'AI Qualification', shortNightmare: 'Manual', shortDream: 'AI Qual', xPercent: 40 },
  { id: 'followup', nightmareLabel: 'Manual Follow-Up', dreamLabel: 'AI Follow-Up', shortNightmare: 'FollowUp', shortDream: 'AI Up', xPercent: 65 },
  { id: 'close', nightmareLabel: 'Missed Close', dreamLabel: 'Closed Won', shortNightmare: 'Missed', shortDream: 'Won', xPercent: 90 },
];

/* ── Particle type ─────────────────────────────────────────── */
interface Particle {
  id: number;
  x: number;          // 0-100 percent across pipe
  speed: number;
  status: 'alive' | 'stuck' | 'dead' | 'won';
  stuckAt: number | null; // node index where stuck
  opacity: number;
  passedNodes: Set<number>; // track which nodes this particle already cleared
}

/* ── Toggle Switch ─────────────────────────────────────────── */
const ActivateToggle: React.FC<{ activated: boolean; onToggle: () => void }> = ({
  activated,
  onToggle,
}) => (
  <motion.button
    onClick={onToggle}
    className={`
      relative flex items-center gap-3 px-6 py-3 rounded-full
      font-mono text-xs sm:text-sm uppercase tracking-wider
      border transition-all duration-500 cursor-pointer
      ${activated
        ? 'border-accent/50 bg-accent/10 text-accent shadow-[0_0_30px_rgba(14,165,233,0.15)]'
        : 'border-red-500/30 bg-red-500/10 text-red-400 hover:border-red-500/50'
      }
    `}
    whileTap={{ scale: 0.97 }}
  >
    {/* Toggle track */}
    <div
      className={`
        relative w-12 h-6 rounded-full transition-colors duration-500
        ${activated ? 'bg-accent/30' : 'bg-red-500/20'}
      `}
    >
      <motion.div
        className={`
          absolute top-0.5 w-5 h-5 rounded-full
          ${activated ? 'bg-accent' : 'bg-red-400'}
        `}
        animate={{ left: activated ? '26px' : '2px' }}
        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      />
    </div>
    <span>{activated ? 'SheLuvsPaco AI Active' : 'Activate SheLuvsPaco AI'}</span>
    <Zap size={14} className={activated ? 'text-accent' : 'text-red-400/50'} />
  </motion.button>
);

/* ── Pipeline Visualization (canvas-based) ─────────────────── */
const PipelineCanvas: React.FC<{ activated: boolean }> = ({ activated }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const animRef = useRef<number>(0);
  const nextIdRef = useRef(0);
  const [stats, setStats] = useState({ lost: 0, won: 0, revenue: 0 });
  const statsRef = useRef({ lost: 0, won: 0, revenue: 0 });
  const activatedRef = useRef(activated);

  // Keep ref in sync
  useEffect(() => {
    activatedRef.current = activated;
    // Reset stats on toggle
    statsRef.current = { lost: 0, won: 0, revenue: 0 };
    setStats({ lost: 0, won: 0, revenue: 0 });
    // Clear particles for clean transition
    particlesRef.current = [];
  }, [activated]);

  const spawnParticle = useCallback(() => {
    const isActivated = activatedRef.current;
    const p: Particle = {
      id: nextIdRef.current++,
      x: 0,
      speed: isActivated ? 0.3 : 0.12 + Math.random() * 0.1,
      status: 'alive',
      stuckAt: null,
      opacity: 1,
      passedNodes: new Set(),
    };
    particlesRef.current.push(p);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let lastSpawn = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = rect.width * dpr;
      canvas.height = rect.height * dpr;
      canvas.style.width = `${rect.width}px`;
      canvas.style.height = `${rect.height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(container);

    // Spread losses across all stages — not all leads die at the first bottleneck
    const nodeStuckChance = [0.0, 0.18, 0.28, 0.22];

    const draw = (time: number) => {
      if (!canvas || !ctx) return;
      const w = canvas.width / (window.devicePixelRatio || 1);
      const h = canvas.height / (window.devicePixelRatio || 1);
      const isMobile = w < 500;
      const isAct = activatedRef.current;

      ctx.clearRect(0, 0, w, h);

      // Spawn particles
      const spawnInterval = isAct ? 500 : 700;
      if (time - lastSpawn > spawnInterval) {
        spawnParticle();
        lastSpawn = time;
      }

      // ── Draw the pipe ────────────────────────────────────
      const pipeY = h * 0.55;
      const pipeH = 3;
      const startX = w * 0.05;
      const endX = w * 0.95;
      const pipeWidth = endX - startX;

      // Pipe background
      ctx.beginPath();
      ctx.moveTo(startX, pipeY);
      ctx.lineTo(endX, pipeY);
      ctx.strokeStyle = isAct ? 'rgba(14,165,233,0.15)' : 'rgba(255,80,80,0.12)';
      ctx.lineWidth = pipeH;
      ctx.stroke();

      // ── Draw nodes ───────────────────────────────────────
      for (let i = 0; i < PIPELINE_NODES.length; i++) {
        const node = PIPELINE_NODES[i]!;
        const nx = startX + (node.xPercent / 100) * pipeWidth;
        const label = isMobile
          ? (isAct ? node.shortDream : node.shortNightmare)
          : (isAct ? node.dreamLabel : node.nightmareLabel);
        const isLastNode = i === PIPELINE_NODES.length - 1;

        // Node circle
        ctx.beginPath();
        ctx.arc(nx, pipeY, 8, 0, Math.PI * 2);
        if (isAct) {
          ctx.fillStyle = isLastNode ? 'rgba(14,165,233,0.9)' : 'rgba(14,165,233,0.3)';
        } else {
          ctx.fillStyle = isLastNode ? 'rgba(255,80,80,0.5)' : 'rgba(255,80,80,0.25)';
        }
        ctx.fill();

        // Node ring
        ctx.beginPath();
        ctx.arc(nx, pipeY, 12, 0, Math.PI * 2);
        ctx.strokeStyle = isAct ? 'rgba(14,165,233,0.2)' : 'rgba(255,80,80,0.15)';
        ctx.lineWidth = 1;
        ctx.stroke();

        // Label
        ctx.fillStyle = isAct ? 'rgba(14,165,233,0.7)' : 'rgba(255,255,255,0.4)';
        ctx.font = isMobile ? '9px monospace' : '11px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(label, nx, pipeY - 24);
      }

      // ── Update & draw particles ──────────────────────────
      const particles = particlesRef.current;
      const toRemove: number[] = [];

      // In activated mode, sort particles by x so we can enforce spacing
      if (isAct) {
        particles.sort((a, b) => b.x - a.x); // front-most first
      }

      const MIN_SPACING = 3.5; // minimum gap between consecutive particles (in %)

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]!;

        if (p.status === 'alive') {
          p.x += p.speed;

          // In activated mode, enforce spacing — no particle can pass the one ahead
          if (isAct && i > 0) {
            const ahead = particles[i - 1]!;
            if (ahead && ahead.status === 'alive' && p.x > ahead.x - MIN_SPACING) {
              p.x = ahead.x - MIN_SPACING;
            }
          }

          // Check if particle reaches a node (nightmare mode only)
          if (!isAct) {
            for (let ni = 1; ni < PIPELINE_NODES.length; ni++) {
              const node = PIPELINE_NODES[ni]!;
              if (!node) continue;
              const nodeX = node.xPercent;

              // Only check each node once per particle
              if (p.x >= nodeX - 0.5 && p.x <= nodeX + 0.5 && !p.passedNodes.has(ni)) {
                p.passedNodes.add(ni);
                // Use default 0 if chance is not defined
                const chance = nodeStuckChance[ni] ?? 0;
                if (Math.random() < chance) {
                  p.status = 'stuck';
                  p.stuckAt = ni;
                  p.x = nodeX;
                  break;
                }
              }
            }
          }

          // Check if particle reached end
          if (p.x >= 95) {
            p.status = 'won';
            statsRef.current.won++;
            statsRef.current.revenue += isAct ? 450 : 320;
            toRemove.push(i);
          }
        } else if (p.status === 'stuck') {
          p.opacity -= 0.008;
          if (p.opacity <= 0) {
            p.status = 'dead';
            statsRef.current.lost++;
            toRemove.push(i);
          }
        }

        // Draw particle
        const px = startX + (p.x / 100) * pipeWidth;
        // No jitter in activated mode for clean organized movement
        const jitter = p.status === 'stuck'
          ? (Math.sin(time * 0.01 + p.id) * 3)
          : isAct
            ? 0
            : (Math.sin(time * 0.003 + p.id) * 1.5);

        ctx.beginPath();
        ctx.arc(px, pipeY + jitter, p.status === 'stuck' ? 4 : 5, 0, Math.PI * 2);

        if (p.status === 'stuck') {
          ctx.fillStyle = `rgba(255, 60, 60, ${p.opacity * 0.8})`;
          ctx.shadowColor = 'rgba(255, 60, 60, 0.5)';
          ctx.shadowBlur = 8;
        } else if (isAct) {
          ctx.fillStyle = `rgba(14, 165, 233, ${p.opacity * 0.9})`;
          ctx.shadowColor = 'rgba(14, 165, 233, 0.4)';
          ctx.shadowBlur = 10;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${p.opacity * 0.6})`;
          ctx.shadowColor = 'transparent';
          ctx.shadowBlur = 0;
        }
        ctx.fill();
        ctx.shadowBlur = 0;

        // Trail for activated particles
        if (isAct && p.status === 'alive') {
          ctx.beginPath();
          ctx.moveTo(px, pipeY);
          ctx.lineTo(px - 15, pipeY);
          ctx.strokeStyle = 'rgba(14, 165, 233, 0.15)';
          ctx.lineWidth = 3;
          ctx.stroke();
        }
      }

      // Remove finished particles (reverse order)
      for (let i = toRemove.length - 1; i >= 0; i--) {
        const removeIdx = toRemove[i];
        if (removeIdx !== undefined) {
          particles.splice(removeIdx, 1);
        }
      }

      // Cap particles
      if (particles.length > 60) {
        particles.splice(0, particles.length - 60);
      }

      // Update stats display periodically
      if (Math.floor(time / 500) !== Math.floor((time - 16) / 500)) {
        setStats({ ...statsRef.current });
      }

      animRef.current = requestAnimationFrame(draw);
    };

    animRef.current = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(animRef.current);
      ro.disconnect();
    };
  }, [spawnParticle]);

  return (
    <div className="relative">
      {/* Stats bar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 sm:mb-6 px-2 gap-2">
        <AnimatePresence mode="wait">
          {activated ? (
            <motion.div
              key="revenue"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <span className="font-mono text-sm text-accent">
                Revenue Captured: <span className="font-bold text-base">${(stats.revenue).toLocaleString()}</span>
              </span>
            </motion.div>
          ) : (
            <motion.div
              key="lost"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="flex items-center gap-2"
            >
              <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-mono text-sm text-red-400">
                Leads Lost: <span className="font-bold text-base">{stats.lost}</span>
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {activated ? (
            <motion.div
              key="won-stat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-mono text-xs text-accent/60"
            >
              Leads Converted: {stats.won}
            </motion.div>
          ) : (
            <motion.div
              key="lost-stat"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="font-mono text-xs text-red-400/60"
            >
              Avg. Value Lost: ${(stats.lost * 320).toLocaleString()}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Canvas container */}
      <div
        ref={containerRef}
        className={`
          relative w-full h-[160px] rounded-lg overflow-hidden border transition-colors duration-700
          ${activated ? 'border-accent/20 bg-accent/[0.02]' : 'border-red-500/15 bg-red-500/[0.02]'}
        `}
      >
        <canvas ref={canvasRef} className="absolute inset-0" />
      </div>

      {/* Legend */}
      <div className="flex items-center justify-center gap-3 sm:gap-8 mt-4 flex-wrap">
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${activated ? 'bg-accent' : 'bg-white/50'}`} />
          <span className="font-mono text-[10px] text-white/40 uppercase tracking-wider">
            {activated ? 'Qualified Lead' : 'Lead'}
          </span>
        </div>
        {!activated && (
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
            <span className="font-mono text-[10px] text-white/40 uppercase tracking-wider">Lost / Churned</span>
          </div>
        )}
        <div className="flex items-center gap-2">
          <div className={`w-2.5 h-2.5 rounded-full ${activated ? 'bg-accent/40' : 'bg-white/20'}`} />
          <span className="font-mono text-[10px] text-white/40 uppercase tracking-wider">
            {activated ? 'AI Agent' : 'Manual Node'}
          </span>
        </div>
      </div>
    </div>
  );
};

/* ── Main Section ──────────────────────────────────────────── */
export const ProblemSection: React.FC = () => {
  const [activated, setActivated] = useState(false);

  return (
    <section
      className="relative w-full py-24 md:py-32 bg-black overflow-hidden border-t border-white/10"
      aria-label="The Hard Truth"
    >
      {/* Dynamic background gradient — red when leaking, green when automated */}
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: activated ? 0 : 1 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,50,50,0.12)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,80,30,0.08)_0%,transparent_50%)]" />
      </div>
      <div
        className="absolute inset-0 transition-opacity duration-1000"
        style={{ opacity: activated ? 1 : 0 }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(56,189,248,0.1)_0%,transparent_60%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_right,rgba(14,165,233,0.06)_0%,transparent_50%)]" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6 border border-white/10 bg-white/[0.03]">
            <AlertTriangle size={14} className={activated ? 'text-accent' : 'text-red-400'} />
            <span className={`text-xs font-mono uppercase tracking-wider ${activated ? 'text-accent' : 'text-red-400'}`}>
              {activated ? 'System Optimized' : 'The Hard Truth'}
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 tracking-tight">
            {activated ? (
              <>
                Every Lead.{' '}
                <span className="text-accent">Captured.</span>
              </>
            ) : (
              <>
                Your Pipeline is{' '}
                <span className="text-red-400">Leaking.</span>
              </>
            )}
          </h2>
          <p className="text-base text-white/45 max-w-2xl mx-auto">
            {activated
              ? 'AI agents replace every manual bottleneck. Leads flow at full speed from intake to close — nothing falls through the cracks.'
              : 'Manual processes create bottlenecks where leads get stuck, go cold, and churn away. Watch the simulation below — this is happening to your business right now.'
            }
          </p>
        </motion.div>

        {/* Toggle */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="flex justify-center mb-10"
        >
          <ActivateToggle activated={activated} onToggle={() => setActivated(!activated)} />
        </motion.div>

        {/* Pipeline Visualization */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <PipelineCanvas activated={activated} />
        </motion.div>
      </div>
    </section>
  );
};