/**
 * Pricing Section Component
 *
 * 3-tier pricing with psychological optimization:
 * - Anchoring: Enterprise shown first (highest price anchors expectations)
 * - Decoy Effect: Middle tier is clearly best value
 * - Loss Aversion: Shows cost of NOT automating
 * - Rounded Pricing: Premium feel
 * - Default Effect: Growth tier highlighted as recommended
 */

'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Check,
  Zap,
  Building2,
  Rocket,
  ArrowRight,
  Shield,
  Clock,
  Users,
  Star,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { prefersReducedMotion } from '@/lib/utils/animations';

/**
 * Pricing tier interface
 */
interface PricingTier {
  id: string;
  name: string;
  price: string;
  priceNote?: string;
  priceDaily?: string;
  tagline: string;
  features: string[];
  cta: string;
  icon: React.ElementType;
  highlighted?: boolean;
  badge?: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: 'Custom',
    priceNote: 'Starting at $12,000/mo',
    tagline: 'Full-stack automation for scaling teams',
    icon: Building2,
    features: [
      'Unlimited AI agents across all departments',
      'Custom integrations with your entire tech stack',
      'Dedicated automation architect',
      '24/7 priority support with 1-hour SLA',
      'Weekly strategy calls and optimization',
      'White-glove onboarding (2 weeks)',
      'Custom reporting dashboard',
    ],
    cta: 'Talk to Sales',
  },
  {
    id: 'growth',
    name: 'Growth',
    price: '$5,000',
    priceDaily: '~$164/day',
    tagline: 'The complete automation engine',
    icon: Rocket,
    highlighted: true,
    badge: 'MOST POPULAR',
    features: [
      'Up to 5 AI agents',
      'CRM, email, and calendar integrations',
      'Lead qualification + appointment booking',
      'Customer support automation',
      'Weekly performance reports',
      'Slack support (same-day response)',
      'Full onboarding + team training',
    ],
    cta: 'Start Automating',
  },
  {
    id: 'starter',
    name: 'Starter',
    price: '$2,500',
    priceDaily: '~$82/day',
    tagline: 'Automate your first workflow',
    icon: Zap,
    features: [
      '2 AI agents',
      'Core integrations (CRM, calendar)',
      'Lead capture automation',
      'Basic reporting',
      'Email support',
      'Self-serve onboarding',
    ],
    cta: 'Get Started',
  },
];

/**
 * Pricing Card Component
 */
interface PricingCardProps {
  tier: PricingTier;
  index: number;
}

const PricingCard: React.FC<PricingCardProps> = ({ tier, index }) => {
  const shouldReduceMotion = prefersReducedMotion();
  const Icon = tier.icon;

  const cardVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 30 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: shouldReduceMotion ? 0.01 : 0.5,
          delay: shouldReduceMotion ? 0 : index * 0.1,
        },
      },
    }),
    [index, shouldReduceMotion]
  );

  return (
    <motion.div
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={cn(
        'relative flex flex-col h-full',
        'rounded-2xl overflow-hidden',
        'backdrop-blur-xl border',
        tier.highlighted
          ? 'bg-gradient-to-b from-cyan-500/20 to-blue-500/10 border-cyan-500/50 shadow-[0_0_60px_rgba(0,245,255,0.2)]'
          : 'bg-gradient-to-b from-white/10 to-white/5 border-white/10'
      )}
    >
      {/* Badge */}
      {tier.badge && (
        <div className="absolute top-0 left-0 right-0 bg-gradient-to-r from-cyan-500 to-blue-500 py-2 text-center">
          <span className="text-xs font-bold text-black tracking-wider flex items-center justify-center gap-1">
            <Star size={12} aria-hidden="true" />
            {tier.badge}
          </span>
        </div>
      )}

      <div className={cn('p-8 flex flex-col h-full', tier.badge && 'pt-14')}>
        {/* Header */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div
              className={cn(
                'p-2 rounded-lg',
                tier.highlighted ? 'bg-cyan-500/20' : 'bg-white/10'
              )}
            >
              <Icon
                size={24}
                className={tier.highlighted ? 'text-cyan-400' : 'text-gray-400'}
                aria-hidden="true"
              />
            </div>
            <h3 className="text-xl font-bold text-white">{tier.name}</h3>
          </div>
          <p className="text-gray-400 text-sm">{tier.tagline}</p>
        </div>

        {/* Price */}
        <div className="mb-6">
          <div className="flex items-baseline gap-2">
            <span
              className={cn(
                'text-4xl md:text-5xl font-bold',
                tier.highlighted ? 'text-white' : 'text-gray-200'
              )}
              style={{ fontVariantNumeric: 'tabular-nums' }}
            >
              {tier.price}
            </span>
            {tier.price !== 'Custom' && (
              <span className="text-gray-500">/month</span>
            )}
          </div>
          {tier.priceNote && (
            <p className="text-sm text-gray-500 mt-1">{tier.priceNote}</p>
          )}
          {tier.priceDaily && (
            <p className="text-xs text-cyan-400 mt-1">{tier.priceDaily}</p>
          )}
        </div>

        {/* Features */}
        <ul className="space-y-3 mb-8 flex-grow" role="list">
          {tier.features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3">
              <Check
                size={18}
                className={cn(
                  'flex-shrink-0 mt-0.5',
                  tier.highlighted ? 'text-cyan-400' : 'text-emerald-500'
                )}
                aria-hidden="true"
              />
              <span className="text-sm text-gray-300">{feature}</span>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <motion.button
          type="button"
          className={cn(
            'w-full py-4 px-6 rounded-xl font-semibold',
            'flex items-center justify-center gap-2',
            'transition-colors duration-300',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
            tier.highlighted
              ? 'bg-white text-black hover:bg-cyan-400'
              : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
          )}
          whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
          whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
          aria-label={`${tier.cta} - ${tier.name} plan`}
        >
          {tier.cta}
          <ArrowRight size={18} aria-hidden="true" />
        </motion.button>
      </div>
    </motion.div>
  );
};

/**
 * Main Pricing Section Component
 */
export interface PricingSectionProps {
  className?: string;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ className }) => {
  const shouldReduceMotion = prefersReducedMotion();

  return (
    <section
      id="pricing"
      className={cn(
        'relative py-24 md:py-32 overflow-hidden',
        'bg-gradient-to-b from-black via-gray-950 to-black',
        className
      )}
      aria-labelledby="pricing-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block text-sm font-mono font-semibold mb-4 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            TRANSPARENT PRICING
          </span>

          <h2
            id="pricing-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            Choose Your Automation Level
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            No hidden fees. No long-term contracts. Cancel anytime.
          </p>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {PRICING_TIERS.map((tier, index) => (
            <PricingCard key={tier.id} tier={tier} index={index} />
          ))}
        </div>

        {/* Guarantee */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: 0.3 }}
          className={cn(
            'max-w-3xl mx-auto p-6 md:p-8 rounded-2xl',
            'bg-gradient-to-r from-emerald-500/10 to-cyan-500/10',
            'border border-emerald-500/30'
          )}
        >
          <div className="flex flex-col md:flex-row items-center gap-4 md:gap-6 text-center md:text-left">
            <div className="p-4 rounded-full bg-emerald-500/20">
              <Shield size={32} className="text-emerald-400" aria-hidden="true" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-white mb-2">
                90-Day ROI Guarantee
              </h3>
              <p className="text-gray-400">
                If you don&apos;t see measurable time savings within 90 days,
                we&apos;ll refund your first month. No questions, no hassle.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Loss Aversion Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-red-500/10 border border-red-500/30">
            <Clock size={18} className="text-red-400" aria-hidden="true" />
            <p className="text-sm text-red-300">
              <span className="font-semibold">Every month without automation</span>{' '}
              costs your team 80+ hours in manual work.
              <span className="text-red-400 font-bold"> That&apos;s $12,000+ in lost productivity.</span>
            </p>
          </div>
        </motion.div>

        {/* Trust indicators */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: 0.5 }}
          className="mt-12 flex flex-wrap justify-center gap-8 text-gray-500"
        >
          <div className="flex items-center gap-2">
            <Check size={16} className="text-emerald-500" aria-hidden="true" />
            <span className="text-sm">No setup fees</span>
          </div>
          <div className="flex items-center gap-2">
            <Check size={16} className="text-emerald-500" aria-hidden="true" />
            <span className="text-sm">Cancel anytime</span>
          </div>
          <div className="flex items-center gap-2">
            <Check size={16} className="text-emerald-500" aria-hidden="true" />
            <span className="text-sm">14-day free trial available</span>
          </div>
          <div className="flex items-center gap-2">
            <Users size={16} className="text-cyan-500" aria-hidden="true" />
            <span className="text-sm">200+ companies automated</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default PricingSection;
