/**
 * CTA Button Component
 *
 * High-conversion call-to-action button with:
 * - Magnetic hover effect
 * - Loading states
 * - Disabled states with visual feedback
 * - Full accessibility support
 * - Multiple variants
 * - Icon support
 */

'use client';

import React, { forwardRef, useState } from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';
import { Loader2, ArrowRight } from 'lucide-react';
import { CTAButtonProps, CTAVariant } from '@/lib/types/hero';
import { useMagneticEffect, prefersReducedMotion } from '@/lib/utils/animations';
import { cn } from '@/lib/utils/cn';

/**
 * Variant configurations with specific styles
 */
const VARIANT_STYLES: Record<CTAVariant, {
  base: string;
  hover: string;
  active: string;
  disabled: string;
  iconColor: string;
}> = {
  primary: {
    base: 'bg-white text-black border-2 border-white',
    hover: 'hover:bg-cyan-400 hover:border-cyan-400 hover:shadow-[0_0_30px_rgba(0,245,255,0.4)]',
    active: 'active:scale-[0.98]',
    disabled: 'disabled:bg-gray-800 disabled:border-gray-700 disabled:text-gray-500 disabled:cursor-not-allowed disabled:shadow-none',
    iconColor: 'text-black',
  },
  secondary: {
    base: 'bg-transparent text-white border-2 border-white/30',
    hover: 'hover:border-white hover:bg-white/10',
    active: 'active:scale-[0.98]',
    disabled: 'disabled:border-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed',
    iconColor: 'text-white',
  },
  tertiary: {
    base: 'bg-transparent text-cyan-400 border border-cyan-400/50',
    hover: 'hover:bg-cyan-400/10 hover:border-cyan-400 hover:shadow-[0_0_20px_rgba(0,245,255,0.2)]',
    active: 'active:scale-[0.98]',
    disabled: 'disabled:border-gray-800 disabled:text-gray-600 disabled:cursor-not-allowed disabled:shadow-none',
    iconColor: 'text-cyan-400',
  },
};

/**
 * Size configurations
 */
const SIZE_STYLES = {
  sm: 'px-6 py-2.5 text-sm',
  md: 'px-8 py-3.5 text-base',
  lg: 'px-10 py-4 text-lg',
};

/**
 * CTA Button Component
 */
export const CTAButton = forwardRef<HTMLButtonElement, CTAButtonProps>(
  (
    {
      variant = 'primary',
      children,
      onClick,
      href,
      disabled = false,
      loading = false,
      className,
      fullWidth = false,
      icon,
      iconPosition = 'right',
      size = 'lg',
    },
    ref
  ) => {
    const [isPressed, setIsPressed] = useState(false);
    const { x, y, handleMouseMove, handleMouseLeave } = useMagneticEffect(0.15);

    const styles = VARIANT_STYLES[variant];
    const sizeStyles = SIZE_STYLES[size];
    const shouldReduceMotion = prefersReducedMotion();

    /**
     * Handle keyboard interaction
     */
    const handleKeyDown = (e: React.KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') {
        setIsPressed(true);
      }
    };

    const handleKeyUp = () => {
      setIsPressed(false);
    };

    /**
     * Build button content
     */
    const renderContent = () => (
      <>
        {loading ? (
          <>
            <Loader2 className="w-5 h-5 animate-spin" />
            <span>Loading...</span>
          </>
        ) : (
          <>
            {icon && iconPosition === 'left' && (
              <span className={cn('inline-flex', icon && children && 'mr-2')}>
                {icon}
              </span>
            )}
            <span className="relative z-10">{children}</span>
            {icon && iconPosition === 'right' ? (
              <span className={cn('inline-flex', icon && children && 'ml-2')}>
                {icon}
              </span>
            ) : !icon ? (
              <ArrowRight className={cn('ml-2 transition-transform duration-300', styles.iconColor)} />
            ) : null}
          </>
        )}
      </>
    );

    /**
     * Shared button classes
     */
    const buttonClasses = cn(
      'relative inline-flex items-center justify-center',
      'font-semibold tracking-wide',
      'transition-all duration-300 ease-out',
      'rounded-sm',
      'focus-visible:outline-none',
      'focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black',
      styles.base,
      styles.hover,
      styles.active,
      styles.disabled,
      sizeStyles,
      fullWidth && 'w-full',
      isPressed && !loading && 'scale-[0.95]',
      !shouldReduceMotion && 'will-change-transform',
      className
    );

    /**
     * Motion props
     */
    const motionProps: HTMLMotionProps<'button'> = {
      whileHover: shouldReduceMotion ? {} : {
        scale: 1.02,
      },
      whileTap: shouldReduceMotion ? {} : {
        scale: 0.98,
      },
      transition: {
        type: 'spring',
        stiffness: 400,
        damping: 25,
      },
    };

    /**
     * Render as link if href provided
     */
    if (href && !disabled && !loading) {
      // Render motion.a without magnetic effect for anchors
      return (
        <motion.a
          href={href}
          className={buttonClasses}
          style={{
            x: shouldReduceMotion ? 0 : x,
            y: shouldReduceMotion ? 0 : y,
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          {renderContent()}
        </motion.a>
      );
    }

    /**
     * Render as button
     */
    return (
      <motion.button
        ref={ref}
        type="button"
        className={buttonClasses}
        onClick={onClick}
        disabled={disabled || loading}
        style={{
          x: shouldReduceMotion ? 0 : x,
          y: shouldReduceMotion ? 0 : y,
        }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        onKeyDown={handleKeyDown}
        onKeyUp={handleKeyUp}
        aria-busy={loading}
        {...motionProps}
      >
        {renderContent()}
      </motion.button>
    );
  }
);

CTAButton.displayName = 'CTAButton';

/**
 * CTA Button with Tooltip
 */
export interface CTAButtonWithTooltipProps extends CTAButtonProps {
  tooltip: string;
  tooltipPosition?: 'top' | 'bottom' | 'left' | 'right';
}

export const CTAButtonWithTooltip: React.FC<CTAButtonWithTooltipProps> = ({
  tooltip,
  tooltipPosition = 'top',
  ...props
}) => {
  const [showTooltip, setShowTooltip] = useState(false);

  const tooltipPositions = {
    top: 'bottom-full left-1/2 -translate-x-1/2 mb-3',
    bottom: 'top-full left-1/2 -translate-x-1/2 mt-3',
    left: 'right-full top-1/2 -translate-y-1/2 mr-3',
    right: 'left-full top-1/2 -translate-y-1/2 ml-3',
  };

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setShowTooltip(true)}
      onMouseLeave={() => setShowTooltip(false)}
      onFocus={() => setShowTooltip(true)}
      onBlur={() => setShowTooltip(false)}
    >
      <CTAButton {...props as CTAButtonProps} />
      <motion.div
        className={cn(
          'absolute z-50 px-3 py-1.5',
          'bg-gray-900/95 border border-white/10',
          'text-xs text-white whitespace-nowrap',
          'rounded-sm',
          'pointer-events-none',
          tooltipPositions[tooltipPosition]
        )}
        initial={{ opacity: 0, y: tooltipPosition === 'top' ? 5 : -5 }}
        animate={{
          opacity: showTooltip ? 1 : 0,
          y: showTooltip ? 0 : (tooltipPosition === 'top' ? 5 : -5),
        }}
        transition={{
          duration: 0.2,
          ease: [0.215, 0.61, 0.355, 1],
        }}
        aria-hidden={!showTooltip}
        role="tooltip"
      >
        {tooltip}
      </motion.div>
    </div>
  );
};