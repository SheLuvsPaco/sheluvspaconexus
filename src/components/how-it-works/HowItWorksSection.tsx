/**
 * How It Works Section
 *
 * 3-step process with:
 * - Interactive timeline with Goal-Gradient psychology
 * - Live progress indicators
 * - Glassmorphism step cards
 * - Smooth scroll animations
 * - Full accessibility (WCAG 2.1 AA)
 * - Reduced motion support
 */

'use client';

import React, { useRef, useState, useMemo } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { CheckCircle2, ArrowRight, Calendar, Cpu, Rocket, ChevronRight, Clock } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { prefersReducedMotion } from '@/lib/utils/animations';

/**
 * Step interface with enhanced copy
 */
interface Step {
  id: number;
  icon: React.ElementType;
  title: string;
  description: string;
  duration: string;
  deliverables: string[];
  progressHook: string;
}

const STEPS: Step[] = [
  {
    id: 1,
    icon: Calendar,
    title: 'Map Your Automation Blueprint',
    description: 'We audit your workflows and expose the tasks bleeding your time. You leave with a concrete plan—not a generic pitch.',
    duration: '30 min',
    deliverables: [
      'Custom automation roadmap built for your stack',
      'ROI projection—see exactly what you\u0027ll reclaim',
      'Priority matrix: what to automate first',
    ],
    progressHook: 'Every week you wait costs 15+ hours in manual work.',
  },
  {
    id: 2,
    icon: Cpu,
    title: 'We Build It. You Own It.',
    description: 'Our team constructs your AI agents and wires them into your existing tools. Zero disruption. Full ownership.',
    duration: '2-4 weeks',
    deliverables: [
      'Production-ready automated workflows',
      'AI agents deployed and monitored',
      'Team trained to manage and extend',
    ],
    progressHook: 'You\u0027re halfway to hands-free operations.',
  },
  {
    id: 3,
    icon: Rocket,
    title: 'Watch It Run. Watch It Improve.',
    description: 'Your business operates on autopilot while we continuously tune performance. You focus on growth—we handle the machine.',
    duration: 'Ongoing',
    deliverables: [
      '24/7 autonomous operations',
      'Weekly performance reports',
      'Dedicated optimization support',
    ],
    progressHook: 'Final step—then automation handles the rest.',
  },
];

/**
 * Step Card Component
 * Uses button semantics for accessibility
 */
const StepCard: React.FC<{
  step: Step;
  index: number;
  isActive: boolean;
  onClick: () => void;
}> = ({ step, index, isActive, onClick }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const Icon = step.icon;
  const shouldReduceMotion = prefersReducedMotion();

  const cardVariants = useMemo(() => ({
    hidden: { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
    visible: {
      opacity: 1,
      x: 0,
      transition: {
        delay: shouldReduceMotion ? 0 : index * 0.2,
        duration: shouldReduceMotion ? 0.01 : 0.6,
      },
    },
  }), [index, shouldReduceMotion]);

  return (
    <motion.div
      ref={ref}
      className="relative"
      variants={cardVariants}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
    >
      {/* Connection line */}
      {index < STEPS.length - 1 && (
        <div
          className="hidden md:block absolute top-1/2 left-full w-24 h-[2px] bg-gradient-to-r from-cyan-500/50 to-transparent"
          aria-hidden="true"
        />
      )}

      {/* Card - using button for accessibility */}
      <motion.button
        type="button"
        className={cn(
          'relative w-full text-left p-8 rounded-2xl',
          'bg-gradient-to-br from-white/10 to-white/5',
          'backdrop-blur-xl border border-white/10',
          'transition-colors duration-300',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
          isActive
            ? 'border-cyan-500/50 shadow-[0_0_40px_rgba(0,245,255,0.3)]'
            : 'hover:border-cyan-500/30'
        )}
        onClick={onClick}
        whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
        whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
        aria-pressed={isActive}
        aria-label={`Step ${step.id}: ${step.title}. ${step.duration}. ${isActive ? 'Currently selected' : 'Click to view details'}`}
      >
        {/* Step number */}
        <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center">
          <span className="text-cyan-400 font-bold" aria-hidden="true">{step.id}</span>
        </div>

        {/* Icon */}
        <motion.div
          className="w-16 h-16 rounded-2xl bg-cyan-500/20 flex items-center justify-center mb-6"
          animate={isActive && !shouldReduceMotion ? { rotate: 360 } : {}}
          transition={{ duration: 0.6 }}
        >
          <Icon size={32} className="text-cyan-400" aria-hidden="true" />
        </motion.div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-3">{step.title}</h3>

        {/* Duration badge */}
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-white/10 rounded-full mb-4">
          <Clock size={14} className="text-gray-400" aria-hidden="true" />
          <span className="text-sm text-gray-400">{step.duration}</span>
        </div>

        {/* Description */}
        <p className="text-gray-400 mb-6">{step.description}</p>

        {/* Deliverables */}
        <div className="space-y-2">
          <div className="text-sm font-semibold text-gray-300 mb-3">You&apos;ll get:</div>
          {step.deliverables.map((item, i) => (
            <motion.div
              key={i}
              className="flex items-center gap-2 text-sm text-gray-400"
              initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -10 }}
              animate={isActive ? { opacity: 1, x: 0 } : {}}
              transition={{ delay: shouldReduceMotion ? 0 : i * 0.1 }}
            >
              <CheckCircle2 size={16} className="text-emerald-500 flex-shrink-0" aria-hidden="true" />
              <span>{item}</span>
            </motion.div>
          ))}
        </div>

        {/* Progress hook - Loss Aversion / Goal-Gradient */}
        {isActive && (
          <div className="mt-4 pt-4 border-t border-white/10">
            <p className="text-sm text-cyan-400 italic">{step.progressHook}</p>
          </div>
        )}

        {/* Arrow indicator */}
        {isActive && (
          <motion.div
            className="absolute bottom-6 right-6"
            animate={shouldReduceMotion ? {} : { x: [0, 5, 0] }}
            transition={{ duration: 1, repeat: Infinity }}
          >
            <ArrowRight size={20} className="text-cyan-400" aria-hidden="true" />
          </motion.div>
        )}
      </motion.button>
    </motion.div>
  );
};

/**
 * Main How It Works Section Component
 */
export const HowItWorksSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = prefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const [activeStep, setActiveStep] = useState(1);

  const progressPercentage = Math.round((activeStep / STEPS.length) * 100);

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="relative w-full py-32 bg-black overflow-hidden"
      aria-labelledby="how-it-works-heading"
    >
      {/* Background */}
      <div className="absolute inset-0" aria-hidden="true">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]" />

        {/* Animated gradient orb - respects reduced motion */}
        <motion.div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500/5 rounded-full blur-[200px]"
          animate={
            shouldReduceMotion
              ? { scale: 1, opacity: 0.4 }
              : {
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.5, 0.3],
                }
          }
          transition={
            shouldReduceMotion
              ? { duration: 0 }
              : {
                  duration: 10,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }
          }
        />
      </div>

      <motion.div
        style={shouldReduceMotion ? {} : { opacity }}
        className="relative z-10 max-w-7xl mx-auto px-6"
      >
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6 }}
          className="text-center mb-20"
        >
          <span className="inline-block text-sm font-mono font-semibold mb-4 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            THE PROCESS
          </span>

          <h2
            id="how-it-works-heading"
            className="text-5xl md:text-6xl font-bold text-white mb-6"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            3 Steps to
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">
              {' '}
              Full Automation
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            From strategy call to autonomous operations—in as little as 30 days.
          </p>
        </motion.div>

        {/* Steps Grid */}
        <div
          className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16"
          role="group"
          aria-label="Automation process steps"
        >
          {STEPS.map((step, index) => (
            <StepCard
              key={step.id}
              step={step}
              index={index}
              isActive={activeStep === step.id}
              onClick={() => setActiveStep(step.id)}
            />
          ))}
        </div>

        {/* Progress Bar with proper ARIA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: shouldReduceMotion ? 0 : 0.3 }}
          className="max-w-3xl mx-auto"
        >
          <div className="flex items-center justify-between mb-4">
            <span className="text-sm text-gray-400" id="progress-label">Your Progress</span>
            <span
              className="text-sm font-semibold text-cyan-400"
              aria-live="polite"
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              Step {activeStep} of {STEPS.length}
            </span>
          </div>
          <div
            className="h-2 bg-white/10 rounded-full overflow-hidden"
            role="progressbar"
            aria-valuenow={progressPercentage}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-labelledby="progress-label"
          >
            <motion.div
              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: shouldReduceMotion ? 0.01 : 0.5 }}
            />
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: shouldReduceMotion ? 0 : 0.4 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-2">Ready to automate your business?</p>
          <p className="text-sm text-gray-500 mb-6">30 minutes. No commitment. Full clarity.</p>
          <motion.button
            type="button"
            className="
              inline-flex items-center gap-3 px-10 py-4
              bg-white text-black font-semibold rounded-full
              hover:bg-cyan-400 hover:shadow-[0_0_40px_rgba(0,245,255,0.4)]
              transition-colors duration-300
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black
            "
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
            aria-label="Book your strategy call to start your automation journey"
          >
            Book Your Strategy Call
            <ChevronRight size={20} aria-hidden="true" />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};