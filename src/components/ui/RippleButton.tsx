/**
 * Ripple Button Component
 *
 * Button with material design ripple effect on click.
 * Provides satisfying tactile feedback for user interactions.
 *
 * Features:
 * - Ripple animation emanating from click position
 * - Multiple ripples supported for rapid clicks
 * - Auto-cleanup after animation completes
 * - Accessibility support
 * - Performance optimized with CSS transforms
 */

'use client';

import React, { useState, useCallback } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export interface RippleButtonProps extends HTMLMotionProps<"button"> {
  /** Ripple color - defaults to acid lime */
  rippleColor?: string;
  /** Ripple opacity - defaults to 0.3 */
  rippleOpacity?: number;
  /** Button variant */
  variant?: 'primary' | 'secondary' | 'ghost';
  /** Button size */
  size?: 'sm' | 'md' | 'lg';
  /** Full width button */
  fullWidth?: boolean;
  /** Show loading state */
  loading?: boolean;
  /** Button content */
  children: React.ReactNode;
}

interface Ripple {
  id: number;
  x: number;
  y: number;
}

const VARIANT_STYLES = {
  primary: 'bg-white text-black hover:bg-[#0EA5E9] border-2 border-white',
  secondary: 'bg-transparent text-white border-2 border-white/30 hover:border-white/60',
  ghost: 'bg-transparent text-white hover:bg-white/10',
};

const SIZE_STYLES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

/**
 * Ripple Button Component
 */
export function RippleButton({
  children,
  className,
  rippleColor = '#0EA5E9',
  rippleOpacity = 0.3,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  loading = false,
  disabled,
  onClick,
  ...props
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const handleClick = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading) return;

      const button = e.currentTarget;
      const rect = button.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const newRipple: Ripple = {
        id: Date.now(),
        x,
        y,
      };

      setRipples((prev) => [...prev, newRipple]);

      // Remove ripple after animation completes (600ms)
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);

      onClick?.(e);
    },
    [disabled, loading, onClick]
  );

  return (
    <motion.button
      className={cn(
        'relative overflow-hidden',
        'inline-flex items-center justify-center',
        'font-semibold tracking-wide',
        'rounded-sm',
        'transition-colors duration-200',
        'focus-visible:outline-none',
        'focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2 focus-visible:ring-offset-black',
        'disabled:opacity-50 disabled:cursor-not-allowed',
        VARIANT_STYLES[variant],
        SIZE_STYLES[size],
        fullWidth && 'w-full',
        className
      )}
      disabled={disabled || loading}
      onClick={handleClick}
      whileHover={{ scale: loading || disabled ? 1 : 1.02 }}
      whileTap={{ scale: loading || disabled ? 1 : 0.98 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      {...props}
    >
      {/* Ripples */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="absolute rounded-full pointer-events-none animate-ripple"
          style={{
            ...(props.style as any), // Cast style prop to any to fix type compatibility issue
            left: ripple.x,
            top: ripple.y,
            width: '0',
            height: '0',
            background: rippleColor,
            opacity: rippleOpacity,
            transform: 'translate(-50%, -50%)',
          }}
        />
      ))}

      {/* Content */}
      <span className="relative z-10 flex items-center gap-2">
        {loading && (
          <motion.span
            className="w-4 h-4 border-2 border-current border-t-transparent rounded-full"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          />
        )}
        {children}
      </span>

      <style jsx>{`
        @keyframes ripple {
          from {
            width: 0;
            height: 0;
            opacity: ${rippleOpacity};
          }
          to {
            width: 500px;
            height: 500px;
            opacity: 0;
          }
        }

        .animate-ripple {
          animation: ripple 0.6s ease-out forwards;
        }
      `}</style>
    </motion.button>
  );
}

export default RippleButton;
