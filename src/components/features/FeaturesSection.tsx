'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown } from 'lucide-react';
import { AmbientGlow, GlowBlob } from '@/components/ui/AmbientGlow';
import ElectricBorder from '@/components/ui/ElectricBorder';

const FEATURES_BLOBS: GlowBlob[] = [
  {
    color: 'var(--glow-green-primary)',
    size: '700px',
    initialX: '5%',
    initialY: '20%',
    blur: 100,
    opacity: 0.20,
    duration: 15,
    xDrift: [0, 70, -50, 25, 0],
    yDrift: [0, -55, 65, -20, 0],
  },
  {
    color: 'var(--glow-green-deep)',
    size: '600px',
    initialX: '65%',
    initialY: '50%',
    blur: 90,
    opacity: 0.14,
    duration: 19,
    xDrift: [0, -80, 45, -30, 0],
    yDrift: [0, 55, -40, 20, 0],
  },
];

interface Feature {
  id: string;
  title: string;
  step: string;
  benefit: string;
  description: string;
  metric: string;
}

/* ── Left-column services (logical progression) ───────────── */
const STEP_FEATURES: Feature[] = [
  {
    id: '01',
    title: 'Website_Development',
    step: 'Step 1',
    benefit: 'Built to convert, not just look good',
    description: 'High-performance websites engineered with conversion science. Every element designed to turn visitors into customers.',
    metric: '+180% CVR',
  },
  {
    id: '02',
    title: 'Voice_Call_Agents',
    step: 'Step 2',
    benefit: 'Bookings on autopilot',
    description: 'Fully autonomous AI voice agents that book appointments, run confirmation calls, and handle inquiries — 24/7, no human needed.',
    metric: '24/7 Live',
  },
  {
    id: '03',
    title: 'Sales_Pipeline',
    step: 'Step 3',
    benefit: 'Never lose a lead again',
    description: 'Automated confirmation sequences, no-show reduction, and cold lead reactivation. Your pipeline stays full while you focus on closing.',
    metric: '+62% Show Rate',
  },
];

/* ── Custom Systems (right column — hero card) ────────────── */
const CUSTOM_FEATURE = {
  id: '04',
  title: 'Custom_Systems',
  benefit: 'Your entire operation, automated end-to-end',
  description:
    'Every business runs differently. That\'s why we don\'t do templates. We architect bespoke automation systems around your exact workflows — from lead intake to fulfillment. CRM integrations, internal dashboards, notification engines, and multi-step pipelines — all wired together into one intelligent system that scales with you.',
  metric: 'End-to-End',
};

/* ── Step Card (left column) ──────────────────────────────── */
import Link from 'next/link';

const StepCard: React.FC<{ feature: Feature; index: number }> = ({
  feature,
  index,
}) => {
  const [isHovered, setIsHovered] = useState(false);

  // Determine link based on ID. 
  // 01 -> website-development
  // 02 -> voice-call-agents
  // 03 -> sales-pipeline

  const getHref = (id: string) => {
    switch (id) {
      case '01': return '/services/website-development';
      case '02': return '/services/voice-call-agents';
      case '03': return '/services/sales-pipeline';
      default: return '#';
    }
  };

  const href = getHref(feature.id);
  const isLinkActive = href !== '#';

  const Content = (
    <motion.div
      id={feature.title.toLowerCase().replace(/_/g, '-')}
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      className={`relative cursor-default group scroll-mt-32 ${isLinkActive ? 'cursor-pointer' : ''}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative h-full p-6 md:p-8
          border border-white/[0.08]
          bg-gradient-to-br from-white/[0.06] via-white/[0.02] to-transparent
          backdrop-blur-sm
          transition-all duration-700 ease-out
          ${isHovered ? 'border-white/[0.18] bg-white/[0.08] shadow-[0_0_60px_rgba(14,165,233,0.06)]' : ''}
        `}
      >
        {/* Ambient shimmer */}
        <div
          className="absolute inset-0 opacity-30 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)',
            backgroundSize: '200% 200%',
            animation: 'shimmer 6s ease-in-out infinite',
          }}
        />

        {/* Liquid sweep on hover */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(105deg, transparent 30%, rgba(14,165,233,0.06) 45%, rgba(255,255,255,0.08) 50%, rgba(14,165,233,0.04) 55%, transparent 70%)',
            backgroundSize: '300% 100%',
          }}
          animate={
            isHovered
              ? { backgroundPosition: ['200% 0%', '-100% 0%'] }
              : { backgroundPosition: '200% 0%' }
          }
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />

        {/* Refraction edge */}
        <div
          className={`
            absolute -top-1 -left-1 w-24 h-24 rounded-full blur-[50px]
            transition-opacity duration-700
            ${isHovered ? 'opacity-60' : 'opacity-20'}
          `}
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.15), transparent 70%)' }}
        />

        {/* Content */}
        <div className="relative z-10">
          {/* Step badge + Title */}
          <div className="flex items-center gap-3 mb-3">
            <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-accent/30 text-accent/70 uppercase tracking-wider">
              {feature.step}
            </span>
            <h3 className="font-mono text-sm text-white/50 group-hover:text-white/70 transition-colors duration-500 uppercase tracking-wider">
              {feature.title}
            </h3>
          </div>

          {/* Benefit */}
          <motion.h4
            className="font-bold text-white text-xl md:text-2xl mb-3 tracking-tight"
            animate={isHovered ? { x: 4 } : { x: 0 }}
            transition={{ type: 'spring', stiffness: 400, damping: 25 }}
          >
            {feature.benefit}
          </motion.h4>

          {/* Description */}
          <p className="text-base text-white/55 group-hover:text-white/70 transition-colors duration-500 leading-relaxed">
            {feature.description}
          </p>

          {/* Bottom — metric + arrow */}
          <div className="flex items-center justify-between mt-5 pt-4 border-t border-white/[0.06] group-hover:border-accent/20 transition-colors duration-500">
            <span className="font-mono text-sm text-accent/60 group-hover:text-accent transition-colors duration-500">
              Impact: {feature.metric}
            </span>
            <motion.div
              animate={isHovered ? { x: 4, y: -4, scale: 1.15 } : { x: 0, y: 0, scale: 1 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
            >
              <ArrowUpRight
                size={14}
                className="text-white/15 group-hover:text-accent transition-colors duration-500"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </motion.div>
  );

  if (isLinkActive) {
    return <Link href={href} className="block h-full">{Content}</Link>;
  }

  return Content;
};

/* ── Connecting line between step cards ───────────────────── */
const FlowConnector: React.FC<{ index: number }> = ({ index }) => (
  <motion.div
    initial={{ opacity: 0 }}
    whileInView={{ opacity: 1 }}
    viewport={{ once: true }}
    transition={{ delay: 0.3 + index * 0.15, duration: 0.6 }}
    className="flex items-center justify-center h-10 relative"
  >
    {/* Vertical pulse line */}
    <div className="relative w-px h-full">
      {/* Static line */}
      <div className="absolute inset-0 bg-gradient-to-b from-accent/30 via-accent/15 to-accent/30" />
      {/* Animated pulse traveling down */}
      <motion.div
        className="absolute w-px"
        style={{
          height: '8px',
          background: 'linear-gradient(to bottom, transparent, var(--accent), transparent)',
          boxShadow: '0 0 8px var(--accent)',
        }}
        animate={{ top: ['-8px', '100%'] }}
        transition={{
          duration: 1.2,
          repeat: Infinity,
          ease: 'linear',
          delay: index * 0.4,
        }}
      />
    </div>
    {/* Small dot at the junction */}
    <motion.div
      className="absolute w-1.5 h-1.5 rounded-full bg-accent/50"
      animate={{ scale: [1, 1.4, 1], opacity: [0.5, 1, 0.5] }}
      transition={{ duration: 2, repeat: Infinity, delay: index * 0.3 }}
    />
  </motion.div>
);

/* ── Section ───────────────────────────────────────────────── */
export const FeaturesSection: React.FC = () => {
  const [isCustomHovered, setIsCustomHovered] = useState(false);

  return (
    <section className="relative w-full bg-black overflow-hidden border-t border-white/10" aria-label="Features">
      {/* Ambient green glow */}
      <AmbientGlow blobs={FEATURES_BLOBS} />
      {/* Shimmer keyframes */}
      <style jsx>{`
        @keyframes shimmer {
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
            System_Modules
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            Services
            <br />
            <span className="text-white/30">Infinite Possibilities.</span>
          </h2>
        </motion.div>

        {/* Split Layout: 3 step cards (left) + Custom hero card (right) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8">
          {/* ── Left Column — 3 step cards with connectors ──── */}
          <div className="lg:col-span-7 flex flex-col">
            {STEP_FEATURES.map((feature, i) => (
              <React.Fragment key={feature.id}>
                <StepCard feature={feature} index={i} />
                {i < STEP_FEATURES.length - 1 && <FlowConnector index={i} />}
              </React.Fragment>
            ))}
          </div>

          {/* ── Right Column — Custom Systems with electric border ── */}
          <div className="lg:col-span-5 lg:self-start lg:sticky lg:top-24">
            <Link href="/services/custom-systems" className="block w-full">
              <motion.div
                id="custom-systems"
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: 0.2, duration: 0.7 }}
                className="w-full scroll-mt-32 cursor-pointer"
                onMouseEnter={() => setIsCustomHovered(true)}
                onMouseLeave={() => setIsCustomHovered(false)}
              >
                <ElectricBorder
                  color="#0EA5E9"
                  speed={0.8}
                  chaos={0.08}
                  borderRadius={4}
                  className=""
                >
                  <div
                    className={`
                    relative p-6 sm:p-8 md:p-12
                    bg-gradient-to-br from-white/[0.04] via-transparent to-white/[0.02]
                    transition-all duration-700
                    ${isCustomHovered ? 'bg-white/[0.06]' : ''}
                  `}
                  >
                    {/* Refraction glow */}
                    <div
                      className={`
                      absolute -top-2 -right-2 w-48 h-48 rounded-full blur-[80px]
                      transition-opacity duration-700
                      ${isCustomHovered ? 'opacity-50' : 'opacity-15'}
                    `}
                      style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.2), transparent 70%)' }}
                    />

                    {/* Content */}
                    <div className="relative z-10 h-full flex flex-col justify-between">
                      <div>
                        {/* Label */}
                        <div className="flex items-center gap-3 mb-6">
                          <span className="font-mono text-[10px] px-2 py-0.5 rounded-full border border-accent/40 text-accent uppercase tracking-wider">
                            Custom Build
                          </span>
                          <span className="font-mono text-xs text-white/25 uppercase tracking-wider">
                            {CUSTOM_FEATURE.title}
                          </span>
                        </div>

                        {/* Benefit */}
                        <motion.h4
                          className="font-bold text-white text-2xl md:text-3xl lg:text-4xl mb-6 tracking-tight max-w-lg"
                          animate={isCustomHovered ? { x: 6 } : { x: 0 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 25 }}
                        >
                          {CUSTOM_FEATURE.benefit}
                        </motion.h4>

                        {/* Description */}
                        <p className="text-sm md:text-base text-white/40 leading-relaxed max-w-lg" style={{ transition: 'color 0.5s' }}>
                          {CUSTOM_FEATURE.description}
                        </p>

                        {/* Feature bullets */}
                        <div className="grid grid-cols-2 gap-3 mt-8">
                          {['CRM Integrations', 'Internal Dashboards', 'Multi-Step Pipelines', 'Notification Engines'].map((item, i) => (
                            <motion.div
                              key={item}
                              initial={{ opacity: 0, y: 10 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ delay: 0.4 + i * 0.1 }}
                              className="flex items-center gap-2"
                            >
                              <div className="w-1 h-1 rounded-full bg-accent/60" />
                              <span className="font-mono text-xs text-white/50">{item}</span>
                            </motion.div>
                          ))}
                        </div>
                      </div>

                      {/* Bottom — metric + arrow */}
                      <div className="flex items-center justify-between mt-10 pt-6 border-t border-white/[0.06]" style={{ transition: 'border-color 0.5s' }}>
                        <span className="font-mono text-xs text-accent/50">
                          Impact: {CUSTOM_FEATURE.metric}
                        </span>
                        <motion.div
                          animate={isCustomHovered ? { x: 4, y: -4, scale: 1.15 } : { x: 0, y: 0, scale: 1 }}
                          transition={{ type: 'spring', stiffness: 400, damping: 20 }}
                        >
                          <ArrowUpRight
                            size={18}
                            className="text-white/15 transition-colors duration-500"
                            style={{ color: isCustomHovered ? 'var(--accent)' : undefined }}
                          />
                        </motion.div>
                      </div>
                    </div>
                  </div>
                </ElectricBorder>
              </motion.div>
            </Link>
          </div>
        </div>

        {/* SEE ROI arrow CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5, duration: 0.6 }}
          className="flex flex-col items-center mt-16 gap-2"
        >
          <span className="font-mono text-xs text-accent uppercase tracking-[0.3em]">
            See ROI
          </span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-6 h-6 text-accent/60" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};