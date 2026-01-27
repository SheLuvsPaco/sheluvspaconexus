/**
 * Urgency Banner Component
 *
 * Creates scarcity and urgency with:
 * - Live availability countdown
 * - Spots remaining display
 * - Timezone-aware reset times
 * - Animated progress indicator
 */

'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertCircle } from 'lucide-react';
import { UrgencyBannerProps } from '@/lib/types/hero';
import { getTimeUntilReset, prefersReducedMotion } from '@/lib/utils/animations';
import { cn } from '@/lib/utils/cn';

export const UrgencyBanner: React.FC<UrgencyBannerProps> = ({
  availableSpots,
  totalSpots,
  resetDate,
  timezone,
}) => {
  const [timeRemaining, setTimeRemaining] = useState(getTimeUntilReset(resetDate));
  const [isAnimating, setIsAnimating] = useState(false);

  const shouldReduceMotion = prefersReducedMotion();
  const spotsPercentage = (availableSpots / totalSpots) * 100;
  const urgencyLevel = spotsPercentage < 30 ? 'critical' : spotsPercentage < 60 ? 'medium' : 'low';

  /**
   * Update countdown every minute
   */
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeRemaining(getTimeUntilReset(resetDate));
    }, 60000);

    return () => clearInterval(interval);
  }, [resetDate]);

  /**
   * Animate on mount
   */
  useEffect(() => {
    if (!shouldReduceMotion) {
      setIsAnimating(true);
      const timer = setTimeout(() => setIsAnimating(false), 600);
      return () => clearTimeout(timer);
    }
    return undefined;
  }, [shouldReduceMotion]);

  const urgencyColors = {
    critical: 'text-red-400',
    medium: 'text-yellow-400',
    low: 'text-cyan-400',
  };

  const progressColors = {
    critical: 'bg-red-500',
    medium: 'bg-yellow-500',
    low: 'bg-cyan-500',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.4,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className={cn(
        'relative w-full max-w-2xl mx-auto',
        'px-6 py-4',
        'bg-black/60 backdrop-blur-xl',
        'border border-white/10',
        'rounded-sm',
        'overflow-hidden'
      )}
    >
      {/* Animated border glow */}
      <AnimatePresence>
        {isAnimating && !shouldReduceMotion && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.6, ease: 'linear' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-cyan-400/10 to-transparent z-0"
          />
        )}
      </AnimatePresence>

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Left side - Urgency message */}
        <div className="flex items-center gap-3">
          <span
            className={cn(
              'flex-shrink-0 p-2 rounded-full',
              urgencyLevel === 'critical'
                ? 'bg-red-500/20 text-red-400'
                : urgencyLevel === 'medium'
                  ? 'bg-yellow-500/20 text-yellow-400'
                  : 'bg-cyan-500/20 text-cyan-400'
            )}
          >
            <AlertCircle size={18} />
          </span>
          <div>
            <p className="text-sm font-semibold text-white">
              {availableSpots} of {totalSpots} spots available
            </p>
            <p className="text-xs text-gray-400 mt-0.5">
              Resets in {timeRemaining} ({timezone})
            </p>
          </div>
        </div>

        {/* Right side - Countdown */}
        <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-sm">
          <Clock size={14} className={cn(urgencyColors[urgencyLevel])} />
          <span className={cn('text-sm font-mono font-medium', urgencyColors[urgencyLevel])}>
            {timeRemaining}
          </span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="relative z-10 mt-4">
        <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${spotsPercentage}%` }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 1, ease: 'easeOut' }}
            className={cn('h-full rounded-full', progressColors[urgencyLevel])}
          />
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Scarcity Badge - Compact urgency indicator
 */
export interface ScarcityBadgeProps {
  available: number;
  total: number;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const ScarcityBadge: React.FC<ScarcityBadgeProps> = ({
  available,
  total,
  size = 'md',
  className,
}) => {
  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-5 py-2.5 text-base',
  };

  const percentage = (available / total) * 100;
  const isCritical = percentage < 30;

  return (
    <div
      className={cn(
        'inline-flex items-center gap-2',
        'bg-black/80 border',
        isCritical ? 'border-red-500/50' : 'border-cyan-500/30',
        'rounded-sm',
        sizeStyles[size],
        className
      )}
    >
      <span
        className={cn(
          'w-2 h-2 rounded-full animate-pulse',
          isCritical ? 'bg-red-500' : 'bg-emerald-500'
        )}
      />
      <span className={cn('font-mono font-medium', isCritical ? 'text-red-400' : 'text-cyan-400')}>
        {available} spot{available !== 1 ? 's' : ''} left
      </span>
    </div>
  );
};

/**
 * Time Sensitive Notice - Urgent messaging bar
 */
export interface TimeSensitiveNoticeProps {
  message: string;
  endDate: Date;
  variant?: 'warning' | 'critical' | 'info';
  className?: string;
}

export const TimeSensitiveNotice: React.FC<TimeSensitiveNoticeProps> = ({
  message,
  endDate,
  variant = 'warning',
  className,
}) => {
  const [timeLeft, setTimeLeft] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      const diff = endDate.getTime() - now.getTime();

      if (diff <= 0) {
        setTimeLeft('Expired');
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

      if (days > 0) {
        setTimeLeft(`${days} day${days !== 1 ? 's' : ''}`);
      } else if (hours > 0) {
        setTimeLeft(`${hours} hour${hours !== 1 ? 's' : ''}`);
      } else {
        setTimeLeft(`${minutes} minute${minutes !== 1 ? 's' : ''}`);
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, [endDate]);

  const variantStyles = {
    warning: 'bg-yellow-500/20 border-yellow-500/30 text-yellow-400',
    critical: 'bg-red-500/20 border-red-500/30 text-red-400',
    info: 'bg-cyan-500/20 border-cyan-500/30 text-cyan-400',
  };

  return (
    <div
      className={cn(
        'flex items-center justify-between',
        'px-4 py-3 border rounded-sm',
        variantStyles[variant],
        className
      )}
    >
      <span className="text-sm font-medium">{message}</span>
      <span className="text-xs font-mono opacity-80">{timeLeft} remaining</span>
    </div>
  );
};