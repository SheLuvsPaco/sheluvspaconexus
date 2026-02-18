/**
 * Toggle Switch Component
 *
 * Accessible toggle switch with smooth animations.
 * Follows WAI-ARIA toggle button pattern.
 *
 * Features:
 * - Smooth spring animation for toggle
 * - Keyboard accessible (Enter/Space to toggle)
 * - Screen reader support
 * - Reduced motion support
 * - Multiple size variants
 * - Customizable colors
 */

'use client';

import React, { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export interface ToggleSwitchProps {
  /** Whether the toggle is on */
  checked: boolean;
  /** Called when toggle state changes */
  onChange: (checked: boolean) => void;
  /** Toggle id for accessibility */
  id?: string;
  /** Toggle label */
  label?: string;
  /** Description text */
  description?: string;
  /** Whether the toggle is disabled */
  disabled?: boolean;
  /** Size variant */
  size?: 'sm' | 'md' | 'lg';
  /** Custom color when checked */
  checkedColor?: string;
  /** Custom color when unchecked */
  uncheckedColor?: string;
  /** Additional className */
  className?: string;
  /** Ref to the toggle element */
  ref?: React.RefObject<HTMLButtonElement>;
}

const SIZE_CONFIGS = {
  sm: {
    width: 'w-10',
    height: 'h-5',
    knob: 'w-3 h-3',
    translateX: 20,
  },
  md: {
    width: 'w-12',
    height: 'h-6',
    knob: 'w-4 h-4',
    translateX: 24,
  },
  lg: {
    width: 'w-14',
    height: 'h-7',
    knob: 'w-5 h-5',
    translateX: 28,
  },
};

/**
 * Toggle Switch Component
 */
export function ToggleSwitch({
  checked,
  onChange,
  id,
  label,
  description,
  disabled = false,
  size = 'md',
  checkedColor = '#0EA5E9',
  uncheckedColor = 'rgba(255, 255, 255, 0.2)',
  className,
}: ToggleSwitchProps) {
  const toggleRef = useRef<HTMLButtonElement>(null);
  const config = SIZE_CONFIGS[size];

  // Announce state change to screen readers
  useEffect(() => {
    if (toggleRef.current) {
      toggleRef.current.setAttribute('aria-checked', checked.toString());
    }
  }, [checked]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onChange(!checked);
    }
  };

  const shouldReduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <div className={cn('flex items-start gap-3', className)}>
      {/* Toggle Switch */}
      <motion.button
        ref={toggleRef}
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onKeyDown={handleKeyDown}
        onClick={() => !disabled && onChange(!checked)}
        className={cn(
          config.width,
          config.height,
          'rounded-full relative transition-colors duration-200 ease-out',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0EA5E9] focus-visible:ring-offset-2 focus-visible:ring-offset-black',
          disabled && 'opacity-50 cursor-not-allowed',
          !disabled && 'cursor-pointer'
        )}
        style={{
          backgroundColor: checked ? checkedColor : uncheckedColor,
        }}
        whileHover={disabled ? {} : { scale: 1.05 }}
        whileTap={disabled ? {} : { scale: 0.95 }}
        transition={{ type: 'spring', stiffness: 400, damping: 25 }}
      >
        {/* Knob */}
        <motion.span
          className={cn(
            config.knob,
            'absolute top-0.5 left-0.5 bg-white rounded-full shadow-sm',
            'pointer-events-none'
          )}
          animate={{
            x: checked ? config.translateX : 0,
          }}
          transition={
            shouldReduceMotion
              ? { duration: 0.01 }
              : {
                  type: 'spring',
                  stiffness: 500,
                  damping: 30,
                }
          }
        />
      </motion.button>

      {/* Label and Description */}
      {(label || description) && (
        <div className="flex flex-col">
          {label && (
            <label
              htmlFor={id}
              className={cn(
                'text-sm font-medium text-white',
                disabled && 'opacity-50'
              )}
            >
              {label}
            </label>
          )}
          {description && (
            <p className={cn('text-xs text-white/60', disabled && 'opacity-50')}>
              {description}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

export default ToggleSwitch;
