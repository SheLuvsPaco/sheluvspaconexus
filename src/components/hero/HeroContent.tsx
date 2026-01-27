/**
 * Hero Content Component
 *
 * Main content area for Hero section with:
 * - High-conversion copy using PAS framework
 * - Primary and secondary CTAs
 * - Social proof integration
 * - Responsive design (mobile-first)
 * - Accessibility compliant (WCAG AAA)
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, TrendingUp, Users, Zap } from 'lucide-react';
import { CTAButton, CTAButtonWithTooltip } from './CTAButton';
import { LiveStatCard } from './AnimatedCounter';
import { TrustBadge } from './TrustBadge';
import { cn } from '@/lib/utils/cn';
import { prefersReducedMotion } from '@/lib/utils/animations';
import { HeroCopyVariant } from '@/lib/types/hero';

/**
 * Copy variants for A/B testing
 */
const COPY_VARIANTS: Record<string, HeroCopyVariant> = {
  fear_urgency: {
    headline: 'Your competitors deployed AI agents 6 months ago.',
    subheadline:
      'Every day you wait costs $2,847 in lost productivity. We’ve helped 147+ businesses automate their workflows while you’re still managing repetitive tasks manually.',
    supportingCopy:
      'Our AI agents handle lead qualification, appointment booking, and customer follow-up—on autopilot. You review the results.',
    ctaPrimary: 'Book Strategy Call',
    ctaSecondary: 'See Case Studies',
    urgencyText: 'Only 3 spots available this month',
  },
  opportunity_growth: {
    headline: 'Scale your business 24/7 without hiring.',
    subheadline:
      'Our AI agents handle lead qualification, booking, and follow-up—automatically. Join 147+ companies already automated.',
    supportingCopy:
      'From $15K/month savings to 87% faster response times. Real results from real businesses.',
    ctaPrimary: 'See How It Works',
    ctaSecondary: 'Calculate ROI',
    urgencyText: 'Free consultation this week',
  },
  authority_proof: {
    headline: "We've automated 147 businesses this year. Yours is next.",
    subheadline:
      'Stop managing. Start scaling. AI automation that runs your business while you sleep.',
    supportingCopy:
      'Workflow automation, client acquisition AI, and revenue forecasting—all integrated into one system.',
    ctaPrimary: 'Calculate Your Savings',
    ctaSecondary: 'Watch Demo',
    urgencyText: 'Response time: <2 minutes',
  },
};

export interface HeroContentProps {
  variant?: keyof typeof COPY_VARIANTS;
  onPrimaryCTA?: () => void;
  onSecondaryCTA?: () => void;
  className?: string;
}

export const HeroContent: React.FC<HeroContentProps> = ({
  variant = 'fear_urgency',
  onPrimaryCTA,
  onSecondaryCTA,
  className,
}) => {
  const copy = COPY_VARIANTS[variant as keyof typeof COPY_VARIANTS]!;
  const shouldReduceMotion = prefersReducedMotion();

  return (
    <div className={cn('w-full max-w-5xl mx-auto px-6', className)}>
      {/* Top trust indicators */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.5,
          delay: shouldReduceMotion ? 0 : 0.2,
        }}
        className="flex flex-wrap justify-center gap-3 mb-8"
      >
        <TrustBadge
          icon={<CheckCircle2 size={16} />}
          text="Trusted by 147+ businesses"
          verified
        />
        <TrustBadge
          icon={<Zap size={16} />}
          text="Avg. 87% efficiency gain"
          subtext="Within 30 days"
        />
      </motion.div>

      {/* Main headline */}
      <motion.h1
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.7,
          delay: shouldReduceMotion ? 0 : 0.3,
          ease: [0.215, 0.61, 0.355, 1],
        }}
        className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6"
      >
        {copy.headline}
      </motion.h1>

      {/* Subheadline */}
      <motion.p
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.4,
        }}
        className="text-lg md:text-xl text-gray-300 font-light mb-8 leading-relaxed max-w-4xl mx-auto"
      >
        {copy.subheadline}
      </motion.p>

      {/* Supporting copy with metrics */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.5,
          delay: shouldReduceMotion ? 0 : 0.5,
        }}
        className="mb-10 max-w-3xl mx-auto"
      >
        <p className="text-base text-gray-400 leading-relaxed mb-6 text-center">
          {copy.supportingCopy}
        </p>

        {/* Quick stats grid */}
        <div className="grid grid-cols-3 gap-6 py-6 border-y border-white/10">
          <LiveStatCard
            label="Hours Saved Daily"
            value={15}
            suffix='+'
            icon={<TrendingUp size={18} />}
            size='sm'
          />
          <LiveStatCard
            label="Response Time"
            value={87}
            suffix='%'
            decimals={0}
            icon={<Zap size={18} />}
            trend={{ value: 87, isPositive: true }}
            size='sm'
          />
          <LiveStatCard
            label="Companies Automated"
            value={147}
            suffix='+'
            icon={<Users size={18} />}
            size='sm'
          />
        </div>
      </motion.div>

      {/* CTA buttons */}
      <motion.div
        initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.6,
        }}
        className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
      >
        <CTAButtonWithTooltip
          variant="primary"
          size="lg"
          {...(onPrimaryCTA ? { onClick: onPrimaryCTA } : {})}
          tooltip="Get your custom automation roadmap in 30 minutes"
        >
          {copy.ctaPrimary}
        </CTAButtonWithTooltip>

        {copy.ctaSecondary && (
          <CTAButton
            variant="secondary"
            size="lg"
            {...(onSecondaryCTA ? { onClick: onSecondaryCTA } : {})}
          >
            {copy.ctaSecondary}
          </CTAButton>
        )}
      </motion.div>

      {/* Urgency message */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.6,
          delay: shouldReduceMotion ? 0 : 0.7,
        }}
        className="flex items-center justify-center gap-2 text-sm text-cyan-400 font-mono"
      >
        <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
        <span>{copy.urgencyText}</span>
      </motion.div>

      {/* Bottom trust indicators */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{
          duration: shouldReduceMotion ? 0.01 : 0.5,
          delay: shouldReduceMotion ? 0 : 0.8,
        }}
        className="mt-10 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500"
      >
        <div className="flex items-center gap-2">
          <CheckCircle2 size={14} className="text-emerald-500" />
          <span>30-Minute Strategy Session</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={14} className="text-emerald-500" />
          <span>100% No-Obligation</span>
        </div>
        <div className="flex items-center gap-2">
          <CheckCircle2 size={14} className="text-emerald-500" />
          <span>Custom ROI Projection</span>
        </div>
      </motion.div>
    </div>
  );
};

/**
 * Hero Section with 3D Background Support
 */
export interface HeroSectionProps {
  variant?: keyof typeof COPY_VARIANTS;
  onPrimaryCTA?: () => void;
  onSecondaryCTA?: () => void;
  backgroundComponent?: React.ReactNode;
  showScrollIndicator?: boolean;
  className?: string;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  variant = 'fear_urgency',
  onPrimaryCTA,
  onSecondaryCTA,
  backgroundComponent,
  showScrollIndicator = true,
  className,
}) => {
  return (
    <section
      className={cn(
        'relative min-h-screen flex items-center justify-center overflow-hidden',
        'bg-black',
        className
      )}
      aria-label="Hero section"
    >
      {/* Background layer (3D environment, etc.) */}
      {backgroundComponent && (
        <div className="absolute inset-0 z-0 pointer-events-none">
          {backgroundComponent}
        </div>
      )}

      {/* Content layer */}
      <div className="relative z-10 w-full pt-20 pb-12">
        <HeroContent
          variant={variant}
          {...(onPrimaryCTA ? { onPrimaryCTA } : {})}
          {...(onSecondaryCTA ? { onSecondaryCTA } : {})}
        />
      </div>

      {/* Scroll indicator */}
      {showScrollIndicator && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 0.5, y: 0 }}
          transition={{
            duration: prefersReducedMotion() ? 0.01 : 0.6,
            delay: prefersReducedMotion() ? 0 : 1,
            repeat: Infinity,
            repeatType: 'reverse',
            repeatDelay: 0.5,
          }}
          className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-[10px] font-mono tracking-widest text-cyan-400">
            SCROLL
          </span>
          <div className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent" />
        </motion.div>
      )}
    </section>
  );
};