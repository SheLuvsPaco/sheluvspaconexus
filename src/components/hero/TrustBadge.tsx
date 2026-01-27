/**
 * Trust Badge Component
 *
 * Displays trust signals with:
 * - Verification indicators
 * - Icon support
 * - Subtext information
 * - Hover states
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import { TrustBadgeProps } from '@/lib/types/hero';
import { cn } from '@/lib/utils/cn';
import { prefersReducedMotion } from '@/lib/utils/animations';

export const TrustBadge: React.FC<TrustBadgeProps> = ({
  icon,
  text,
  subtext,
  verified = false,
  className,
}) => {
  const shouldReduceMotion = prefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, scale: shouldReduceMotion ? 1 : 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.4,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className={cn(
        'flex items-center gap-3',
        'px-4 py-2.5',
        'bg-white/5 border border-white/10',
        'rounded-sm',
        'transition-all duration-300',
        'hover:border-white/20 hover:bg-white/10',
        className
      )}
    >
      <span className="text-cyan-400 flex-shrink-0">
        {icon}
      </span>
      <div className="flex flex-col">
        <span className="text-sm font-medium text-white">
          {text}
          {verified && (
            <CheckCircle2 className="inline-block ml-1.5 w-3.5 h-3.5 text-emerald-400" />
          )}
        </span>
        {subtext && (
          <span className="text-xs text-gray-500 mt-0.5">{subtext}</span>
        )}
      </div>
    </motion.div>
  );
};

/**
 * Trust Bar Component - Horizontal row of trust badges
 */
export interface TrustBarProps {
  badges: Array<{
    icon: React.ReactNode;
    text: string;
    subtext?: string;
    verified?: boolean;
  }>;
  className?: string;
  scroll?: boolean;
}

export const TrustBar: React.FC<TrustBarProps> = ({
  badges,
  className,
  scroll = false,
}) => {
  const content = (
    <div className="flex flex-wrap items-center gap-4">
      {badges.map((badge, index) => (
        <TrustBadge
          key={`${badge.text}-${index}`}
          {...badge}
          className="text-sm"
        />
      ))}
    </div>
  );

  if (scroll) {
    return (
      <div className="relative overflow-hidden">
        <motion.div
          className="flex gap-4"
          animate={{
            x: [0, -1000],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: 'loop',
              duration: 30,
              ease: 'linear',
            },
          }}
        >
          {badges.concat(badges).map((badge, index) => (
            <TrustBadge
              key={`scroll-${badge.text}-${index}`}
              {...badge}
              className="text-sm flex-shrink-0"
            />
          ))}
        </motion.div>
      </div>
    );
  }

  return (
    <div className={cn('py-6', className)}>
      {content}
    </div>
  );
};

/**
 * Live Trust Indicator - Real-time status display
 */
export interface LiveTrustIndicatorProps {
  status: 'online' | 'busy' | 'offline';
  label: string;
  className?: string;
}

export const LiveTrustIndicator: React.FC<LiveTrustIndicatorProps> = ({
  status,
  label,
  className,
}) => {
  const statusConfig = {
    online: {
      color: 'bg-emerald-500',
      pulse: 'animate-pulse',
      text: 'text-emerald-400',
    },
    busy: {
      color: 'bg-yellow-500',
      pulse: 'animate-pulse',
      text: 'text-yellow-400',
    },
    offline: {
      color: 'bg-gray-500',
      pulse: '',
      text: 'text-gray-400',
    },
  };

  const config = statusConfig[status];

  return (
    <div
      className={cn(
        'flex items-center gap-2 px-3 py-1.5',
        'bg-black/40 border border-white/10',
        'rounded-sm',
        className
      )}
    >
      <span className={cn('w-2 h-2 rounded-full', config.color, config.pulse)} />
      <span className={cn('text-xs font-mono', config.text)}>{label}</span>
    </div>
  );
};

/**
 * Client Logos Component
 */
export interface ClientLogosProps {
  logos: Array<{
    name: string;
    // In production, this would be an Image component
    initials: string;
  }>;
  className?: string;
}

export const ClientLogos: React.FC<ClientLogosProps> = ({
  logos,
  className,
}) => {
  return (
    <div className={cn('py-8', className)}>
      <p className="text-xs font-mono text-cyan-500 text-center mb-6 tracking-widest">
        TRUSTED BY INDUSTRY LEADERS
      </p>
      <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12">
        {logos.map((logo, index) => (
          <motion.div
            key={`${logo.name}-${index}`}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{
              delay: index * 0.05,
              duration: 0.4,
            }}
            className="text-lg font-bold font-sans text-white/30 hover:text-cyan-400/80 transition-colors duration-300 cursor-default"
          >
            {logo.initials}
          </motion.div>
        ))}
      </div>
    </div>
  );
};