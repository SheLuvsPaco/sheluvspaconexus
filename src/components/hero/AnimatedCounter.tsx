/**
 * Animated Counter Component
 *
 * Displays animated numbers with:
 * - Smooth counting animation
 * - Prefix/suffix support
 * - Decimal control
 * - Intersection Observer for lazy animation
 * - Reduced motion support
 */

'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { AnimatedCounterProps } from '@/lib/types/hero';
import { animateCounter, formatNumber, prefersReducedMotion } from '@/lib/utils/animations';
import { cn } from '@/lib/utils/cn';

export const AnimatedCounter: React.FC<AnimatedCounterProps> = ({
  value,
  duration = 2000,
  prefix = '',
  suffix = '',
  decimals = 0,
  className,
  isVisible = true,
}) => {
  const [currentValue, setCurrentValue] = useState(0);
  const [hasAnimated, setHasAnimated] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  /**
   * Intersection Observer to trigger animation
   */
  useEffect(() => {
    if (!isVisible || hasAnimated || prefersReducedMotion()) {
      if (!hasAnimated && prefersReducedMotion()) {
        setCurrentValue(value);
        setHasAnimated(true);
      }
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !hasAnimated) {
            setHasAnimated(true);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible, hasAnimated, value]);

  /**
   * Animate counter when triggered
   */
  useEffect(() => {
    if (!hasAnimated) return;

    const cleanup = animateCounter(
      0,
      value,
      duration,
      setCurrentValue
    );

    return cleanup;
  }, [hasAnimated, value, duration]);

  /**
   * Format the display value
   */
  const displayValue = formatNumber(currentValue, decimals);

  return (
    <span ref={elementRef} className={cn('tabular-nums', className)}>
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
};

/**
 * Live Stat Card Component
 */
export interface LiveStatCardProps {
  label: string;
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  icon?: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  delay?: number;
  size?: 'sm' | 'md' | 'lg';
}

export const LiveStatCard: React.FC<LiveStatCardProps> = ({
  label,
  value,
  prefix = '',
  suffix = '',
  decimals = 0,
  icon,
  trend,
  delay = 0,
  size = 'md',
}) => {
  const shouldReduceMotion = prefersReducedMotion();

  const sizeStyles = {
    sm: 'text-2xl md:text-3xl',
    md: 'text-3xl md:text-4xl',
    lg: 'text-4xl md:text-5xl',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.6,
        delay: shouldReduceMotion ? 0 : delay,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="flex flex-col gap-2"
    >
      <div className="flex items-center gap-3">
        {icon && (
          <span className="text-cyan-400/80 flex-shrink-0">
            {icon}
          </span>
        )}
        <div className={cn('font-bold text-white', sizeStyles[size])}>
          <AnimatedCounter
            value={value}
            prefix={prefix}
            suffix={suffix}
            decimals={decimals}
            className="tabular-nums"
          />
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span className="text-sm text-gray-400">{label}</span>
        {trend && (
          <span
            className={cn(
              'text-xs font-mono font-medium',
              trend.isPositive ? 'text-emerald-400' : 'text-red-400'
            )}
          >
            {trend.isPositive ? '+' : '-'}
            {trend.value}%
          </span>
        )}
      </div>
    </motion.div>
  );
};

/**
 * Stats Grid Component
 */
export interface StatsGridProps {
  stats: Array<{
    label: string;
    value: number;
    prefix?: string;
    suffix?: string;
    decimals?: number;
    icon?: React.ReactNode;
    trend?: {
      value: number;
      isPositive: boolean;
    };
  }>;
  columns?: 2 | 3 | 4;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const StatsGrid: React.FC<StatsGridProps> = ({
  stats,
  columns = 4,
  size = 'md',
  className,
}) => {
  const gridCols = {
    2: 'grid-cols-1 md:grid-cols-2',
    3: 'grid-cols-1 md:grid-cols-3',
    4: 'grid-cols-2 md:grid-cols-4',
  };

  return (
    <div className={cn('grid gap-6 md:gap-8', gridCols[columns], className)}>
      {stats.map((stat, index) => (
        <LiveStatCard
          key={`${stat.label}-${index}`}
          {...stat}
          size={size}
          delay={index * 0.1}
        />
      ))}
    </div>
  );
};