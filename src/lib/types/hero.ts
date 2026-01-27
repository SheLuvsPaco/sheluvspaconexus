/**
 * Hero Section Type Definitions
 *
 * Strict TypeScript interfaces for the Hero Section components.
 * No 'any' types allowed - all props must be explicitly typed.
 */

import { ReactNode } from 'react';

/**
 * Live statistics displayed in the Hero section
 */
export interface LiveStats {
  businessesAutomated: number;
  hoursSavedDaily: number;
  avgResponseTimeImprovement: number; // percentage
  monthlyRevenueIncrease: number; // percentage
}

/**
 * Client testimonial for social proof
 */
export interface ClientTestimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  quote: string;
  metrics: {
    type: 'time' | 'revenue' | 'efficiency';
    value: string;
    improvement: string;
  };
}

/**
 * CTA button variants with specific styling
 */
export type CTAVariant = 'primary' | 'secondary' | 'tertiary';

/**
 * Props for the CTA Button component
 */
export interface CTAButtonProps {
  variant: CTAVariant;
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  disabled?: boolean;
  loading?: boolean;
  className?: string;
  fullWidth?: boolean;
  icon?: ReactNode;
  iconPosition?: 'left' | 'right';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Props for Animated Counter component
 */
export interface AnimatedCounterProps {
  value: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
  className?: string;
  isVisible?: boolean;
}

/**
 * Props for Typewriter Text component
 */
export interface TypewriterProps {
  phrases: string[];
  typingSpeed?: number;
  deletingSpeed?: number;
  pauseDuration?: number;
  className?: string;
  loop?: boolean;
}

/**
 * Props for Trust Badge component
 */
export interface TrustBadgeProps {
  icon: ReactNode;
  text: string;
  subtext?: string;
  verified?: boolean;
  className?: string;
}

/**
 * Props for Urgency Banner component
 */
export interface UrgencyBannerProps {
  availableSpots: number;
  totalSpots: number;
  resetDate: Date;
  timezone: string;
}

/**
 * Props for Magnetic Button wrapper
 */
export interface MagneticButtonProps {
  children: ReactNode;
  strength?: number;
  className?: string;
}

/**
 * Animation configuration for Framer Motion
 */
export interface AnimationConfig {
  initial: object;
  animate: object;
  exit: object;
  transition: object;
}

/**
 * Hero section copy variants
 */
export interface HeroCopyVariant {
  headline: string;
  subheadline: string;
  supportingCopy: string;
  ctaPrimary: string;
  ctaSecondary?: string;
  urgencyText?: string;
}

/**
 * Error types for Hero section
 */
export class HeroError extends Error {
  constructor(
    message: string,
    public code: string,
    public component: string
  ) {
    super(message);
    this.name = 'HeroError';
  }
}

/**
 * Loading state for Hero section
 */
export interface HeroLoadingState {
  isScriptLoading: boolean;
  isContentLoading: boolean;
  isStatsLoading: boolean;
  error: HeroError | null;
}