'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, ArrowRight, Zap } from 'lucide-react';
import { AmbientGlow, GlowBlob } from '@/components/ui/AmbientGlow';

const PRICING_BLOBS: GlowBlob[] = [
  {
    color: 'var(--glow-green-bright)',
    size: '800px',
    initialX: '30%',
    initialY: '25%',
    blur: 110,
    opacity: 0.28,
    duration: 14,
    xDrift: [0, 70, -55, 30, 0],
    yDrift: [0, -45, 60, -25, 0],
  },
  {
    color: 'var(--glow-green-mid)',
    size: '650px',
    initialX: '55%',
    initialY: '50%',
    blur: 90,
    opacity: 0.18,
    duration: 18,
    xDrift: [0, -60, 40, -20, 0],
    yDrift: [0, 40, -50, 15, 0],
  },
];

interface PricingTier {
  id: string;
  name: string;
  price: string;
  period: string;
  tagline: string;
  features: string[];
  cta: string;
  highlighted?: boolean;
}

const TIERS: PricingTier[] = [
  {
    id: 'starter',
    name: 'STARTER',
    price: '$2,497',
    period: '/month',
    tagline: 'For businesses starting with automation',
    features: [
      '2 custom AI agents',
      'CRM integration',
      'Email automation',
      'Basic reporting',
      'Email support',
    ],
    cta: 'Start Automating',
  },
  {
    id: 'growth',
    name: 'GROWTH',
    price: '$4,997',
    period: '/month',
    tagline: 'For scaling businesses',
    features: [
      '5 custom AI agents',
      'Full stack integration',
      'Lead qualification AI',
      'Revenue forecasting',
      'Priority support',
      'Weekly optimization',
    ],
    cta: 'Scale Now',
    highlighted: true,
  },
  {
    id: 'enterprise',
    name: 'ENTERPRISE',
    price: 'Custom',
    period: '',
    tagline: 'For organizations at scale',
    features: [
      'Unlimited AI agents',
      'Custom model training',
      'Dedicated success team',
      'SLA guarantee',
      '24/7 priority support',
      'White-label options',
    ],
    cta: 'Contact Us',
  },
];

const PricingCard: React.FC<{ tier: PricingTier; index: number }> = ({ tier, index }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ delay: index * 0.12, duration: 0.6 }}
      className="relative cursor-default group overflow-hidden"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* ── Glass card ─────────────────────────────────────── */}
      <div
        className={`
          relative h-full py-12 px-8
          border border-white/[0.08]
          bg-gradient-to-br from-white/[0.05] via-white/[0.02] to-transparent
          backdrop-blur-sm
          transition-all duration-700 ease-out
          ${tier.highlighted ? 'border-accent/20 from-accent/[0.03]' : ''}
          ${isHovered ? 'border-white/[0.2] shadow-[0_8px_60px_rgba(14,165,233,0.06)]' : ''}
        `}
      >
        {/* ── Highlighted top bar ──────────────────────────── */}
        {tier.highlighted && (
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-accent" />
        )}

        {/* ── Ambient shimmer ──────────────────────────────── */}
        <div
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            background:
              'linear-gradient(135deg, transparent 40%, rgba(255,255,255,0.04) 50%, transparent 60%)',
            backgroundSize: '200% 200%',
            animation: `shimmer-price ${5 + index}s ease-in-out infinite`,
          }}
        />

        {/* ── Liquid sweep ─────────────────────────────────── */}
        <motion.div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: tier.highlighted
              ? 'linear-gradient(105deg, transparent 30%, rgba(14,165,233,0.08) 45%, rgba(255,255,255,0.1) 50%, rgba(14,165,233,0.06) 55%, transparent 70%)'
              : 'linear-gradient(105deg, transparent 30%, rgba(14,165,233,0.04) 45%, rgba(255,255,255,0.06) 50%, rgba(14,165,233,0.03) 55%, transparent 70%)',
            backgroundSize: '300% 100%',
          }}
          animate={
            isHovered
              ? { backgroundPosition: ['200% 0%', '-100% 0%'] }
              : { backgroundPosition: '200% 0%' }
          }
          transition={{ duration: 1.2, ease: 'easeInOut' }}
        />

        {/* ── Corner refraction ────────────────────────────── */}
        <div
          className={`
            absolute -top-2 -right-2 w-28 h-28 rounded-full blur-[50px]
            transition-opacity duration-700
            ${isHovered ? 'opacity-50' : tier.highlighted ? 'opacity-25' : 'opacity-15'}
          `}
          style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.15), transparent 70%)' }}
        />

        {/* ── Content ───────────────────────────────────────── */}
        <div className="relative z-10">
          {/* Tier name */}
          <div className="mb-8">
            <div className="flex items-center gap-3 mb-4">
              <h3 className="font-mono text-xs text-white/40 uppercase tracking-widest">
                {tier.name}
              </h3>
              {tier.highlighted && (
                <span className="font-mono text-[10px] text-accent border border-accent/30 px-2 py-0.5 uppercase tracking-wider">
                  Popular
                </span>
              )}
            </div>
            <div className="flex items-baseline gap-1">
              <motion.span
                className="text-5xl md:text-6xl font-bold tracking-tighter text-white/80 group-hover:text-white transition-colors duration-500"
                animate={isHovered ? { scale: 1.02 } : { scale: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              >
                {tier.price}
              </motion.span>
              <span className="text-white/30 text-sm font-mono">{tier.period}</span>
            </div>
            <p className="text-sm text-white/30 mt-2">{tier.tagline}</p>
          </div>

          {/* Features list */}
          <div className="space-y-3 mb-10">
            {tier.features.map((feature, j) => (
              <div key={j} className="flex items-center gap-3">
                <Check
                  size={14}
                  className={`transition-colors duration-500 ${isHovered ? 'text-accent' : tier.highlighted ? 'text-accent/50' : 'text-white/20'}`}
                />
                <span className="text-sm text-white/40 group-hover:text-white/65 transition-colors duration-500">
                  {feature}
                </span>
              </div>
            ))}
          </div>

          {/* CTA */}
          <motion.button
            className={`
              w-full py-4 px-6 font-semibold text-sm tracking-wide
              transition-all duration-500 relative overflow-hidden
              ${tier.highlighted
                ? 'bg-white text-black hover:bg-accent'
                : 'bg-white/[0.06] text-white hover:bg-white/[0.12] border border-white/[0.08] hover:border-white/[0.2]'
              }
            `}
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.99 }}
            onClick={() => window.location.href = '/contact'}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              {tier.cta}
              <ArrowRight size={14} />
            </span>
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export const PricingSection: React.FC = () => {
  return (
    <section className="py-24 px-6 md:px-12 bg-black text-white relative overflow-hidden border-t border-white/10" aria-label="Pricing">
      {/* Ambient green glow — Tier 2 */}
      <AmbientGlow blobs={PRICING_BLOBS} />
      <style jsx>{`
        @keyframes shimmer-price {
          0%, 100% { background-position: 200% 200%; }
          50% { background-position: -50% -50%; }
        }
      `}</style>

      <div className="max-w-7xl mx-auto px-6 py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-20"
        >
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest block mb-6">
            Investment
          </span>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tighter">
            Transparent pricing.
            <br />
            <span className="text-white/30">No hidden fees.</span>
          </h2>
        </motion.div>

        {/* Pricing Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {TIERS.map((tier, i) => (
            <PricingCard key={tier.id} tier={tier} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default PricingSection;
