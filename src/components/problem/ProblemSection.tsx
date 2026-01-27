/**
 * The Problem Section (Agitation)
 *
 * This section creates PAIN through:
 * - Interactive "Chaos vs Order" comparison slider
 * - Real-time "money burning" counter
 * - Visual task overwhelm animation
 * - Framer Motion for all interactions
 */

'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  AlertTriangle,
  TrendingDown,
  Clock,
  Users,
  FileText,
  Mail,
  Phone,
  DollarSign,
  Flame,
  ArrowRight,
  CheckCircle2,
  Zap,
} from 'lucide-react';

/**
 * Pain point interface
 */
interface PainPoint {
  icon: React.ElementType;
  problem: string;
  impact: string;
  dailyCost: number;
}

const PAIN_POINTS: PainPoint[] = [
  {
    icon: Users,
    problem: 'Manual lead qualification',
    impact: 'Your team spends 4hrs/day sorting leads',
    dailyCost: 320,
  },
  {
    icon: Mail,
    problem: 'Email follow-ups forgotten',
    impact: '47% of leads never get a response',
    dailyCost: 890,
  },
  {
    icon: Phone,
    problem: 'Missed calls = missed revenue',
    impact: 'Average missed opportunity: $1,200',
    dailyCost: 1200,
  },
  {
    icon: FileText,
    problem: 'Data entry & reporting',
    impact: '10hrs/week on repetitive tasks',
    dailyCost: 640,
  },
];

/**
 * Chaos vs Order Comparison Slider
 */
const ChaosOrderSlider: React.FC = () => {
  const [sliderValue, setSliderValue] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.5 });

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 50 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8 }}
      className="relative w-full h-[500px] rounded-2xl overflow-hidden border border-white/10"
    >
      {/* Chaos side (left) */}
      <div
        className="absolute inset-y-0 left-0 bg-gradient-to-br from-red-900/30 to-black"
        style={{ width: `${sliderValue}%` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,0,0,0.1)_0px,transparent_50%)] bg-[size:20px_20px] animate-pulse" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <AlertTriangle size={64} className="text-red-500 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-red-400 mb-2">CHAOS</h3>
            <p className="text-gray-400">Manual workflows</p>
            <div className="mt-6 space-y-2 text-left max-w-xs mx-auto">
              <div className="flex items-center gap-2 text-red-400">
                <Flame size={16} />
                <span className="text-sm">Burning $2,847/day</span>
              </div>
              <div className="flex items-center gap-2 text-red-400">
                <Clock size={16} />
                <span className="text-sm">15hrs wasted</span>
              </div>
              <div className="flex items-center gap-2 text-red-400">
                <TrendingDown size={16} />
                <span className="text-sm">87% slower growth</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Order side (right) */}
      <div
        className="absolute inset-y-0 right-0 bg-gradient-to-bl from-cyan-900/30 to-black"
        style={{ width: `${100 - sliderValue}%` }}
      >
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,245,255,0.1)_0px,transparent_50%)] bg-[size:20px_20px]" />

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <CheckCircle2 size={64} className="text-cyan-400 mx-auto mb-4" />
            <h3 className="text-3xl font-bold text-cyan-400 mb-2">ORDER</h3>
            <p className="text-gray-400">AI automation</p>
            <div className="mt-6 space-y-2 text-left max-w-xs mx-auto">
              <div className="flex items-center gap-2 text-cyan-400">
                <DollarSign size={16} />
                <span className="text-sm">$2,847 saved/day</span>
              </div>
              <div className="flex items-center gap-2 text-cyan-400">
                <Zap size={16} />
                <span className="text-sm">15hrs reclaimed</span>
              </div>
              <div className="flex items-center gap-2 text-cyan-400">
                <TrendingDown size={16} className="rotate-180" />
                <span className="text-sm">87% faster growth</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Slider handle */}
      <div
        className="absolute top-0 bottom-0 w-1 bg-white cursor-pointer z-10"
        style={{ left: `${sliderValue}%` }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full shadow-[0_0_30px_rgba(255,255,255,0.5)] flex items-center justify-center">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          >
            <ArrowRight className="text-black" size={24} />
          </motion.div>
        </div>
      </div>

      {/* Invisible slider input */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderValue}
        onChange={(e) => setSliderValue(Number(e.target.value))}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
      />
    </motion.div>
  );
};

/**
 * Money Burning Counter Component
 */
const MoneyBurningCounter: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [totalBurned, setTotalBurned] = useState(0);

  useEffect(() => {
    if (!isInView) return;

    const interval = setInterval(() => {
      setTotalBurned((prev) => prev + 0.33); // $20/hr ÷ 60s
    }, 1000);

    return () => clearInterval(interval);
  }, [isInView]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6 }}
      className="relative p-8 rounded-2xl bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30"
    >
      {/* Animated flame */}
      <motion.div
        className="absolute top-4 right-4"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 1, 0.5],
        }}
        transition={{
          duration: 0.8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      >
        <Flame size={32} className="text-orange-500" fill="currentColor" />
      </motion.div>

      <div className="text-center">
        <p className="text-sm text-gray-400 mb-2">You&apos;re burning this much right now:</p>
        <div className="text-5xl md:text-6xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400 tabular-nums">
          ${totalBurned.toFixed(2)}
        </div>
        <p className="text-xs text-gray-500 mt-2">Every single second. While you read this.</p>
      </div>
    </motion.div>
  );
};

/**
 * Pain Point Card Component
 */
const PainPointCard: React.FC<{
  pain: PainPoint;
  index: number;
}> = ({ pain, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const Icon = pain.icon;
  // const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="relative p-6 rounded-xl bg-white/5 border border-white/10 hover:border-red-500/30 transition-all duration-300"
      // onMouseEnter={() => setIsHovered(true)}
      // onMouseLeave={() => setIsHovered(false)}
      whileHover={{ scale: 1.02 }}
    >
      <div className="flex items-start gap-4">
        <div className="p-3 bg-red-500/20 rounded-lg">
          <Icon size={24} className="text-red-400" />
        </div>
        <div className="flex-1">
          <h4 className="text-lg font-semibold text-white mb-1">{pain.problem}</h4>
          <p className="text-sm text-gray-400 mb-3">{pain.impact}</p>
          <div className="flex items-center gap-2 text-red-400 font-mono text-sm">
            <DollarSign size={16} />
            <span>${pain.dailyCost}/day lost</span>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Main Problem Section Component
 */
export const ProblemSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  const totalDailyLoss = PAIN_POINTS.reduce((sum, p) => sum + p.dailyCost, 0);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-black overflow-hidden"
      aria-label="The problem"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,0,0,0.05)_0px,transparent_70%)] animate-pulse" />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,0,0,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      </div>

      <motion.div style={{ opacity }} className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-red-500/20 rounded-full mb-6">
            <AlertTriangle size={16} className="text-red-400" />
            <span className="text-sm font-semibold text-red-400">The Hard Truth</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            You&apos;re Leaving
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              {' '}
              ${totalDailyLoss.toLocaleString()}
            </span>
            <br />
            on the Table Every Day
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            Manual operations aren&apos;t just inefficient—they&apos;re expensive. Here&apos;s what you&apos;re losing
            right now.
          </p>
        </motion.div>

        {/* Money Burning Counter */}
        <div className="mb-16 max-w-md mx-auto">
          <MoneyBurningCounter />
        </div>

        {/* Pain Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {PAIN_POINTS.map((pain, index) => (
            <PainPointCard key={pain.problem} pain={pain} index={index} />
          ))}
        </div>

        {/* Chaos vs Order Slider */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16"
        >
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-white mb-2">See the Difference</h3>
            <p className="text-gray-400">Drag the slider to compare chaos vs automation</p>
          </div>
          <ChaosOrderSlider />
        </motion.div>

        {/* Transition CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-gray-400 mb-6">Ready to stop the bleeding?</p>
          <motion.button
            className="
              inline-flex items-center gap-3 px-10 py-4
              bg-white text-black font-semibold rounded-full
              hover:bg-cyan-400 hover:shadow-[0_0_40px_rgba(0,245,255,0.4)]
              transition-all duration-300
            "
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            See the Solution
            <ArrowRight size={20} />
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};