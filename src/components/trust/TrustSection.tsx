/**
 * Trust & Social Proof Section
 *
 * Living, breathing social proof with:
 * - Live animated metrics
 * - Trust badges with glassmorphism
 */

'use client';

import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Shield, Award, CheckCircle2 } from 'lucide-react';
import { AnimatedCounter } from '@/components/hero/AnimatedCounter';

const TRUST_BADGES = [
  { icon: Shield, text: 'SOC2 Compliant', subtext: 'Enterprise Security' },
  { icon: Award, text: 'GDPR Ready', subtext: 'Privacy First' },
  { icon: CheckCircle2, text: '99.9% Uptime', subtext: 'SLA Guaranteed' },
];

/**
 * Live Metrics Bar Component
 */
const LiveMetricsBar: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div
      ref={ref}
      className="relative w-full bg-gradient-to-r from-cyan-500/10 via-cyan-500/5 to-cyan-500/10 border-y border-cyan-500/20"
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={147} suffix="+" />
            </div>
            <div className="text-sm text-gray-400">Businesses Automated</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={15} suffix="h+" />
            </div>
            <div className="text-sm text-gray-400">Saved Per Day</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={87} suffix="%" />
            </div>
            <div className="text-sm text-gray-400">Avg. Efficiency Gain</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={99} suffix="%" />
            </div>
            <div className="text-sm text-gray-400">Client Satisfaction</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

/**
 * Trust Badge Component
 */
const TrustBadge: React.FC<{
  icon: React.ElementType;
  text: string;
  subtext: string;
  index: number;
}> = ({ icon: Icon, text, subtext, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-500/30 hover:bg-white/10 transition-all duration-300"
    >
      <div className="p-2 bg-cyan-500/20 rounded-lg">
        <Icon size={20} className="text-cyan-400" />
      </div>
      <div>
        <div className="font-semibold text-white">{text}</div>
        <div className="text-xs text-gray-500">{subtext}</div>
      </div>
    </motion.div>
  );
};

/**
 * Main Trust Section Component
 */
export const TrustSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-black overflow-hidden"
      aria-label="Trust and social proof"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"
        animate={{
          x: [0, -40, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div style={{ opacity, scale }} className="relative z-10">
        {/* Live Metrics */}
        <div className="mb-20">
          <LiveMetricsBar />
        </div>

        {/* Trust Badges */}
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {TRUST_BADGES.map((badge, index) => (
              <TrustBadge
                key={badge.text}
                icon={badge.icon}
                text={badge.text}
                subtext={badge.subtext}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};
