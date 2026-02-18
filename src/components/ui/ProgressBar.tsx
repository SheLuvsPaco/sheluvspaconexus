/**
 * Progress Bar Component
 *
 * Smooth animated progress indicator for loading states,
 * form completion, file uploads, etc.
 *
 * Features:
 * - Smooth spring animation on value change
 * - Configurable colors and sizes
 * - Show/hide percentage label
 * - Striped animation option
 * - Accessibility support
 * - Reduced motion support
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export interface ProgressBarProps {
  /** Current progress value (0-100) */
  value: number;
  /** Maximum value - defaults to 100 */
  max?: number;
  /** Progress bar height */
  size?: 'sm' | 'md' | 'lg';
  /** Progress bar color */
  color?: string;
  /** Background track color */
  trackColor?: string;
  /** Show percentage label */
  showLabel?: boolean;
  /** Label position */
  labelPosition?: 'inside' | 'outside' | 'right';
  /** Add striped animation */
  striped?: boolean;
  /** Make stripes animate */
  animated?: boolean;
  /** Additional className */
  className?: string;
  /** CSS variable for custom styling */
  style?: React.CSSProperties;
}

const SIZE_CONFIGS = {
  sm: { height: 'h-1', text: 'text-xs' },
  md: { height: 'h-2', text: 'text-sm' },
  lg: { height: 'h-3', text: 'text-base' },
};

/**
 * Progress Bar Component
 */
export function ProgressBar({
  value,
  max = 100,
  size = 'md',
  color = '#0EA5E9',
  trackColor = 'rgba(255, 255, 255, 0.1)',
  showLabel = false,
  labelPosition = 'outside',
  striped = false,
  animated = false,
  className,
  style,
}: ProgressBarProps) {
  // Clamp value between 0 and max
  const clampedValue = Math.max(0, Math.min(value, max));
  const percentage = Math.round((clampedValue / max) * 100);
  const config = SIZE_CONFIGS[size];

  const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className={cn('w-full', className)} style={style}>
      {/* Label above progress bar */}
      {showLabel && labelPosition === 'outside' && (
        <div className="flex justify-between items-center mb-1">
          <span className={cn('text-white/80', config.text)}>Progress</span>
          <span className={cn('text-white font-medium', config.text)}>{percentage}%</span>
        </div>
      )}

      {/* Progress bar container */}
      <div
        className={cn(
          'relative w-full rounded-full overflow-hidden',
          config.height
        )}
        style={{ backgroundColor: trackColor }}
        role="progressbar"
        aria-valuenow={clampedValue}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-label={showLabel ? `${percentage}% complete` : undefined}
      >
        {/* Progress fill */}
        <motion.div
          className={cn('h-full rounded-full', striped && 'bg-[linear-gradient(45deg,rgba(255,255,255,.15)_25%,transparent_25%,transparent_50%,rgba(255,255,255,.15)_50%,rgba(255,255,255,.15)_75%,transparent_75%,transparent)]', striped && 'bg-[length:1rem_1rem]')}
          style={{
            backgroundColor: striped ? undefined : color,
            backgroundSize: striped ? '1rem 1rem' : undefined,
          }}
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={
            shouldReduceMotion
              ? { duration: 0.01 }
              : {
                  type: 'spring',
                  stiffness: 100,
                  damping: 15,
                  mass: 0.8,
                }
          }
        >
          {/* Striped animation */}
          {animated && (
            <motion.span
              className="block w-full h-full"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      x: ['0%', '100%'],
                    }
              }
              transition={{
                duration: 1,
                repeat: Infinity,
                ease: 'linear',
              }}
            />
          )}

          {/* Label inside progress bar */}
          {showLabel && labelPosition === 'inside' && percentage >= 15 && (
            <span
              className={cn(
                'absolute right-2 top-1/2 -translate-y-1/2',
                'text-black font-medium text-xs',
                'whitespace-nowrap overflow-hidden'
              )}
            >
              {percentage}%
            </span>
          )}
        </motion.div>
      </div>

      {/* Label to the right */}
      {showLabel && labelPosition === 'right' && (
        <span className={cn('ml-3 text-white font-medium', config.text)}>{percentage}%</span>
      )}
    </div>
  );
}

/**
 * Circular Progress Bar Component
 */
export interface CircularProgressProps {
  /** Current progress value (0-100) */
  value: number;
  /** Size in pixels */
  size?: number;
  /** Stroke width in pixels */
  strokeWidth?: number;
  /** Progress color */
  color?: string;
  /** Track color */
  trackColor?: string;
  /** Show percentage in center */
  showLabel?: boolean;
  /** Additional className */
  className?: string;
}

export function CircularProgress({
  value,
  size = 120,
  strokeWidth = 8,
  color = '#0EA5E9',
  trackColor = 'rgba(255, 255, 255, 0.1)',
  showLabel = true,
  className,
}: CircularProgressProps) {
  const clampedValue = Math.max(0, Math.min(value, 100));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (clampedValue / 100) * circumference;

  const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div
      className={cn('relative inline-flex items-center justify-center', className)}
      role="progressbar"
      aria-valuenow={clampedValue}
      aria-valuemin={0}
      aria-valuemax={100}
      aria-label={`${clampedValue}% complete`}
    >
      {/* SVG Progress Circle */}
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Track circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />

        {/* Progress circle */}
        <motion.circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={
            shouldReduceMotion
              ? { duration: 0.01 }
              : {
                  type: 'spring',
                  stiffness: 100,
                  damping: 15,
                  mass: 0.8,
                }
          }
          style={{
            strokeDasharray: circumference,
          }}
        />
      </svg>

      {/* Center label */}
      {showLabel && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-semibold text-white">{Math.round(clampedValue)}%</span>
        </div>
      )}
    </div>
  );
}

export default ProgressBar;
