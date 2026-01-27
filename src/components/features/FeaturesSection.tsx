/**
 * Features / Services Section
 *
 * Bento-grid layout with:
 * - Benefit-first copy
 * - Interactive glassmorphism cards
 * - Live preview demos
 * - Framer Motion entrance animations
 */

'use client';

import React, { useRef, useState } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import {
  Cpu,
  Users,
  BarChart3,
  MessageSquare,
  Zap,
  ArrowRight,
  Play,
  TrendingUp,
} from 'lucide-react';

/**
 * Feature interface
 */
interface Feature {
  id: string;
  icon: React.ElementType;
  title: string;
  benefit: string;
  description: string;
  metric: string;
  color: string;
  size: 'small' | 'medium' | 'large';
  position: { row: number; col: number; rowSpan: number; colSpan: number };
}

const FEATURES: Feature[] = [
  {
    id: 'workflow',
    icon: Cpu,
    title: 'Workflow Automation',
    benefit: 'Save 15+ hours daily',
    description: 'Connect your CRM, email, and project management into one fluid system. Eliminate manual data entry and repetitive tasks.',
    metric: '15hrs/day saved',
    color: 'cyan',
    size: 'large',
    position: { row: 0, col: 0, rowSpan: 2, colSpan: 2 },
  },
  {
    id: 'acquisition',
    icon: Users,
    title: 'Client Acquisition AI',
    benefit: '+45% more qualified leads',
    description: 'AI agents research, write, and book meetings 24/7. Never miss a lead while you sleep.',
    metric: '+45% responses',
    color: 'emerald',
    size: 'medium',
    position: { row: 0, col: 2, rowSpan: 1, colSpan: 1 },
  },
  {
    id: 'support',
    icon: MessageSquare,
    title: 'AI Customer Support',
    benefit: '87% faster response time',
    description: 'Handle 1,000+ customer queries simultaneously with human-level accuracy.',
    metric: '87% faster',
    color: 'blue',
    size: 'medium',
    position: { row: 1, col: 2, rowSpan: 1, colSpan: 1 },
  },
  {
    id: 'forecasting',
    icon: BarChart3,
    title: 'Revenue Forecasting',
    benefit: '94% prediction accuracy',
    description: 'Predict future cash flow and identify growth opportunities before competitors.',
    metric: '94% accuracy',
    color: 'purple',
    size: 'medium',
    position: { row: 0, col: 3, rowSpan: 1, colSpan: 1 },
  },
  {
    id: 'reporting',
    icon: TrendingUp,
    title: 'Automated Reporting',
    benefit: 'Real-time insights',
    description: 'Generate comprehensive reports in seconds, not hours. Always know your numbers.',
    metric: 'Instant reports',
    color: 'orange',
    size: 'small',
    position: { row: 1, col: 3, rowSpan: 1, colSpan: 1 },
  },
];

const colorMap = {
  cyan: {
    bg: 'bg-cyan-500/20',
    border: 'border-cyan-500/30',
    text: 'text-cyan-400',
    glow: 'shadow-[0_0_40px_rgba(0,245,255,0.3)]',
  },
  emerald: {
    bg: 'bg-emerald-500/20',
    border: 'border-emerald-500/30',
    text: 'text-emerald-400',
    glow: 'shadow-[0_0_40px_rgba(16,185,129,0.3)]',
  },
  blue: {
    bg: 'bg-blue-500/20',
    border: 'border-blue-500/30',
    text: 'text-blue-400',
    glow: 'shadow-[0_0_40px_rgba(59,130,246,0.3)]',
  },
  purple: {
    bg: 'bg-purple-500/20',
    border: 'border-purple-500/30',
    text: 'text-purple-400',
    glow: 'shadow-[0_0_40px_rgba(168,85,247,0.3)]',
  },
  orange: {
    bg: 'bg-orange-500/20',
    border: 'border-orange-500/30',
    text: 'text-orange-400',
    glow: 'shadow-[0_0_40px_rgba(249,115,22,0.3)]',
  },
};

/**
 * Feature Card Component
 */
const FeatureCard: React.FC<{
  feature: Feature;
  index: number;
}> = ({ feature, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);
  const Icon = feature.icon;
  const colors = colorMap[feature.color as keyof typeof colorMap];

  return (
    <motion.div
      ref={ref}
      className={`
        relative p-8 rounded-3xl
        bg-gradient-to-br from-white/10 to-white/5
        backdrop-blur-xl border border-white/10
        overflow-hidden
        transition-all duration-500
        ${isHovered ? `${colors.glow} ${colors.border} border-${feature.color}-500/50` : ''}
      `}
      style={{
        gridRow: `${feature.position.row + 1} / span ${feature.position.rowSpan}`,
        gridColumn: `${feature.position.col + 1} / span ${feature.position.colSpan}`,
      }}
      initial={{ opacity: 0, y: 50, scale: 0.95 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
      transition={{
        delay: index * 0.1,
        duration: 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Animated background */}
      <motion.div
        className={`absolute inset-0 ${colors.bg} opacity-0 transition-opacity duration-500`}
        animate={{ opacity: isHovered ? 1 : 0 }}
      />

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col">
        {/* Icon */}
        <motion.div
          className={`
            w-16 h-16 rounded-2xl ${colors.bg} ${colors.text}
            flex items-center justify-center mb-6
            transition-transform duration-300
          `}
          animate={isHovered ? { scale: 1.1, rotate: 5 } : { scale: 1, rotate: 0 }}
        >
          <Icon size={32} />
        </motion.div>

        {/* Title */}
        <h3 className="text-2xl font-bold text-white mb-2">{feature.title}</h3>

        {/* Benefit */}
        <div className={`inline-flex items-center gap-2 ${colors.text} font-semibold mb-4`}>
          <TrendingUp size={16} />
          {feature.benefit}
        </div>

        {/* Description */}
        <p className="text-gray-400 mb-6 flex-grow">{feature.description}</p>

        {/* Metric */}
        <div className={`
          inline-flex items-center gap-2 px-4 py-2 rounded-lg
          ${colors.bg} ${colors.text}
        `}>
          <Zap size={16} />
          <span className="font-semibold">{feature.metric}</span>
        </div>

        {/* CTA Arrow */}
        <motion.div
          className="absolute top-8 right-8"
          animate={isHovered ? { x: 5 } : { x: 0 }}
          transition={{ duration: 0.2 }}
        >
          <ArrowRight className={`${colors.text}`} size={20} />
        </motion.div>
      </div>
    </motion.div>
  );
};

/**
 * Main Features Section Component
 */
export const FeaturesSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-black overflow-hidden"
      aria-label="Features and services"
    >
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.02)_1px,transparent_1px)] bg-[size:80px_80px]" />

        {/* Floating orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-[150px]"
          animate={{
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-[150px]"
          animate={{
            x: [0, -80, 0],
            y: [0, -60, 0],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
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
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 rounded-full mb-6">
            <Zap size={16} className="text-cyan-400" />
            <span className="text-sm font-semibold text-cyan-400">Powered by AI</span>
          </div>
          <h2 className="text-5xl md:text-6xl font-bold text-white mb-6">
            One System.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Infinite Possibilities.
            </span>
          </h2>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto">
            From automating repetitive tasks to predicting your next quarter revenue—
            our AI agents handle it all while you focus on growth.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[minmax(250px,auto)]">
          {FEATURES.map((feature, index) => (
            <FeatureCard key={feature.id} feature={feature} index={index} />
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">Ready to see it in action?</p>
          <motion.button
            className="
              inline-flex items-center gap-3 px-8 py-4
              bg-white text-black font-semibold rounded-full
              hover:bg-cyan-400 hover:shadow-[0_0_40px_rgba(0,245,255,0.4)]
              transition-all duration-300
            "
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Play size={20} fill="currentColor" />
            Watch Demo
          </motion.button>
        </motion.div>
      </motion.div>
    </section>
  );
};