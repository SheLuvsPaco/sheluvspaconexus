'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { AmbientGlow, GlowBlob } from '@/components/ui/AmbientGlow';

const HOW_IT_WORKS_BLOBS: GlowBlob[] = [
  {
    color: 'var(--glow-green-bright)',
    size: '700px',
    initialX: '15%',
    initialY: '25%',
    blur: 100,
    opacity: 0.20,
    duration: 14,
    xDrift: [0, 80, -55, 30, 0],
    yDrift: [0, -45, 65, -25, 0],
  },
  {
    color: 'var(--glow-green-mid)',
    size: '600px',
    initialX: '60%',
    initialY: '45%',
    blur: 85,
    opacity: 0.14,
    duration: 17,
    xDrift: [0, -65, 45, -20, 0],
    yDrift: [0, 55, -35, 18, 0],
  },
];

interface Step {
  id: string;
  number: string;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
}

const STEPS: Step[] = [
  {
    id: 'audit',
    number: '01',
    title: 'System_Audit',
    description: 'We map every workflow, bottleneck, and revenue leak in your business. No assumptions — only data.',
    duration: '48hrs',
    deliverables: ['Process mapping', 'Cost analysis', 'ROI projection'],
  },
  {
    id: 'build',
    number: '02',
    title: 'Deploy_Agents',
    description: 'Custom AI agents are built and integrated into your existing stack. Zero disruption to current operations.',
    duration: '2 weeks',
    deliverables: ['Custom AI agents', 'System integration', 'Team training'],
  },
  {
    id: 'scale',
    number: '03',
    title: 'Scale_Output',
    description: 'Monitor, optimize, and expand. Your AI workforce grows with your business automatically.',
    duration: 'Ongoing',
    deliverables: ['Performance monitoring', 'Continuous optimization', 'Expansion planning'],
  },
];

const StepCard: React.FC<{ step: Step; index: number }> = ({ step, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className="relative cursor-default group overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Glass card ─────────────────────────────────────── */}
      <div
        className={`
          relative h-full py-8 px-5 sm:py-12 sm:px-8
          border border-white/[0.08]
          bg-gradient-to-b from-white/[0.05] to-transparent
          backdrop-blur-sm
          transition-all duration-700 ease-out
          ${isHovered ? 'border-white/[0.18] shadow-[0_8px_60px_rgba(14,165,233,0.05)]' : ''}
        `}
      >
        {/* ── Ambient shimmer ──────────────────────────────── */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.05) 50%, transparent 60%)',
            backgroundSize: '200% 200%',
            animation: `shimmer-step ${4 + index}s ease-in-out infinite`,
          }}
        />

        {/* ── Liquid sweep on hover ────────────────────────── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, transparent 30%, rgba(14,165,233,0.05) 45%, rgba(255,255,255,0.07) 50%, rgba(14,165,233,0.03) 55%, transparent 70%)',
            backgroundSize: '300% 100%',
          }}
          animate={
            isHovered
              ? { backgroundPosition: ['200% 0%', '-100% 0%'] }
              : { backgroundPosition: '200% 0%' }
          }
          transition={{ duration: 1, ease: 'easeInOut' }}
        />

        {/* ── Corner refraction ────────────────────────────── */}
        <div
          className={`
            absolute -top-2 -left-2 w-24 h-24 rounded-full blur-[50px]
            transition-opacity duration-700
            ${isHovered ? 'opacity-50' : 'opacity-15'}
          `}
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.2), transparent 70%)' }}
        />

        <div className="relative z-10">
          {/* Large number */}
          <motion.div
            className={`text-5xl sm:text-7xl md:text-8xl font-bold tracking-tighter mb-8 transition-colors duration-500 ${isHovered ? 'text-accent' : 'text-white/15'}`}
            animate={isHovered ? { scale: 1.03 } : { scale: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            {step.number}
          </motion.div>

          {/* Title */}
          <h3 className="font-mono text-sm text-white/35 uppercase tracking-widest mb-4 group-hover:text-white/70 transition-colors duration-500">
            {step.title}
          </h3>

          {/* Description */}
          <p className="text-white/40 text-sm leading-relaxed mb-8 group-hover:text-white/65 transition-colors duration-500">
            {step.description}
          </p>

          {/* Duration */}
          <div className="font-mono text-xs text-accent/30 mb-6 group-hover:text-accent/70 transition-colors duration-500">
            Duration: {step.duration}
          </div>

          {/* Deliverables */}
          <div className="space-y-2">
            {step.deliverables.map((d, j) => (
              <div key={j} className="flex items-center gap-2">
                <div className={`w-1 h-1 rounded-full transition-colors duration-500 ${isHovered ? 'bg-accent' : 'bg-white/20'}`} />
                <span className="text-xs text-white/30 group-hover:text-white/55 transition-colors duration-500">
                  {d}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Active indicator line */}
        <motion.div
          className="absolute bottom-0 left-0 right-0 h-[2px] bg-accent"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: isHovered ? 1 : 0 }}
          transition={{ duration: 0.4, ease: 'easeOut' }}
          style={{ transformOrigin: 'left' }}
        />
      </div>
    </motion.div>
  );
};

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="relative w-full bg-black overflow-hidden border-t border-white/10" aria-label="How it works">
      {/* Ambient green glow — Tier 2 */}
      <AmbientGlow blobs={HOW_IT_WORKS_BLOBS} />
      <style jsx>{`
        @keyframes shimmer-step {
          0%, 100% { background-position: 200% 200%; }
          50% { background-position: -50% -50%; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-20"
        >
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest block mb-6">
            Deployment_Protocol
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            Three steps.
            <br />
            <span className="text-white/30">Full automation.</span>
          </h2>

          <motion.button
            onClick={() => window.location.href = '/contact'}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="mt-6 sm:mt-8 px-6 sm:px-8 py-3 sm:py-4 rounded-full border border-white/20 bg-white/10 backdrop-blur-md text-white font-bold hover:bg-white/20 hover:border-accent/50 hover:shadow-[0_0_30px_rgba(14,165,233,0.3)] transition-all duration-300 group flex items-center gap-2 text-sm sm:text-base"
          >
            Start Automating
            <div className="group-hover:translate-x-1 transition-transform">→</div>
          </motion.button>
        </motion.div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {STEPS.map((step, i) => (
            <StepCard key={step.id} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};