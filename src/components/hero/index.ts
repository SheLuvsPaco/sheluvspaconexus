/**
 * Hero Section Components
 *
 * Complete Hero section implementation with:
 * - Production-ready components
 * - Full TypeScript typing
 * - Error handling
 * - Accessibility compliance
 * - Performance optimization
 * - Responsive design
 */

// Main content component
export { HeroContent, HeroSection } from './HeroContent';
export type { HeroContentProps, HeroSectionProps } from './HeroContent';

// CTA button component
export { CTAButton, CTAButtonWithTooltip } from './CTAButton';
export type { CTAButtonProps } from '@/lib/types/hero';
export type { CTAButtonWithTooltipProps } from './CTAButton';

// Animated counter component
export { AnimatedCounter, LiveStatCard, StatsGrid } from './AnimatedCounter';
export type { AnimatedCounterProps } from '@/lib/types/hero';
export type { LiveStatCardProps, StatsGridProps } from './AnimatedCounter';

// Trust badge component
export { TrustBadge, TrustBar, LiveTrustIndicator, ClientLogos } from './TrustBadge';
export type { TrustBadgeProps } from '@/lib/types/hero';
export type { TrustBarProps, LiveTrustIndicatorProps, ClientLogosProps } from './TrustBadge';

// Urgency banner component
export { UrgencyBanner, ScarcityBadge, TimeSensitiveNotice } from './UrgencyBanner';

// Re-export types
export type {
  HeroCopyVariant,
  CTAVariant,
  AnimationConfig,
  HeroError,
  HeroLoadingState,
} from '@/lib/types/hero';