/**
 * Skeleton Loader Components
 *
 * Loading placeholders that preserve layout while content loads.
 * Reduces perceived wait time and improves UX.
 *
 * Features:
 * - Multiple skeleton variants (card, text, circle, custom)
- Smooth pulse animation
- Configurable animation speed
- Accessibility support (aria-busy)
- Respects prefers-reduced-motion
 */

'use client';

import { motion } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export interface SkeletonProps {
  /** Additional className */
  className?: string;
  /** Whether to show animation - defaults to true */
  animate?: boolean;
  /** Animation duration in ms - defaults to 1500 */
  duration?: number;
  /** Background color - defaults to white/10 */
  backgroundColor?: string;
  /** Highlight color - defaults to white/20 */
  highlightColor?: string;
  /** Inline styles */
  style?: React.CSSProperties;
}

const BASE_VARIANT = {
  initial: { opacity: 0.5 },
  animate: { opacity: 1 },
  transition: {
    duration: 0.8,
    repeat: Infinity,
    repeatType: 'reverse' as const,
    ease: 'easeInOut',
  },
};

/**
 * Base Skeleton Component
 */
export function Skeleton({
  className,
  animate = true,
  duration = 1500,
  backgroundColor = 'rgba(255, 255, 255, 0.1)',
  ...props
}: SkeletonProps) {
  const shouldAnimate = animate && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  return (
    <motion.div
      className={cn('rounded', className)}
      style={{
        backgroundColor,
        ...props.style,
      } as any}
      {...(shouldAnimate && {
        ...BASE_VARIANT,
        transition: {
          ...BASE_VARIANT.transition,
          duration: duration / 1000,
        },
      })}
      aria-busy="true"
      aria-live="polite"
      role="status"
    >
      <span className="sr-only">Loading...</span>
    </motion.div>
  );
}

/**
 * Card Skeleton - Mimics a card with image, title, and description
 */
export function CardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('p-4 rounded-lg border border-white/10 bg-black/50', className)}>
      {/* Image placeholder */}
      <Skeleton className="w-full h-48 mb-4 rounded-md" />

      {/* Title */}
      <Skeleton className="w-3/4 h-6 mb-3 rounded" />

      {/* Description lines */}
      <Skeleton className="w-full h-4 mb-2 rounded" />
      <Skeleton className="w-full h-4 mb-2 rounded" />
      <Skeleton className="w-2/3 h-4 rounded" />
    </div>
  );
}

/**
 * Text Skeleton - Multiple lines of text
 */
export function TextSkeleton({
  lines = 3,
  className,
}: {
  /** Number of lines to show - defaults to 3 */
  lines?: number;
  className?: string;
}) {
  return (
    <div className={cn('space-y-2', className)}>
      {Array.from({ length: lines }).map((_, i) => (
        <Skeleton
          key={i}
          className={cn(
            'h-4 rounded',
            // Make last line shorter for visual variety
            i === lines - 1 ? 'w-2/3' : 'w-full'
          )}
        />
      ))}
    </div>
  );
}

/**
 * Circle Skeleton - Circular placeholder for avatars, icons, etc.
 */
export function CircleSkeleton({
  size = 40,
  className,
}: {
  /** Diameter in pixels - defaults to 40 */
  size?: number;
  className?: string;
}) {
  return (
    <Skeleton
      className={cn('rounded-full', className)}
      style={{
        width: `${size}px`,
        height: `${size}px`,
      }}
    />
  );
}

/**
 * List Skeleton - List items with icon and text
 */
export function ListSkeleton({
  items = 3,
  className,
}: {
  /** Number of list items - defaults to 3 */
  items?: number;
  className?: string;
}) {
  return (
    <div className={cn('space-y-3', className)}>
      {Array.from({ length: items }).map((_, i) => (
        <div key={i} className="flex items-center gap-3">
          {/* Icon placeholder */}
          <CircleSkeleton size={32} />
          {/* Text placeholder */}
          <div className="flex-1 space-y-2">
            <Skeleton className="w-3/4 h-4 rounded" />
            <Skeleton className="w-1/2 h-3 rounded" />
          </div>
        </div>
      ))}
    </div>
  );
}

/**
 * Pricing Card Skeleton - Specific for pricing section
 */
export function PricingCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('p-6 rounded-lg border border-white/10 bg-black/50', className)}>
      {/* Plan name */}
      <Skeleton className="w-1/2 h-8 mb-4 rounded" />

      {/* Price */}
      <div className="mb-6">
        <Skeleton className="w-32 h-12 rounded" />
        <Skeleton className="w-24 h-4 mt-2 rounded" />
      </div>

      {/* Features list */}
      <div className="space-y-3 mb-6">
        {Array.from({ length: 4 }).map((_, i) => (
          <div key={i} className="flex items-center gap-2">
            <CircleSkeleton size={16} />
            <Skeleton className="flex-1 h-4 rounded" />
          </div>
        ))}
      </div>

      {/* CTA button */}
      <Skeleton className="w-full h-12 rounded" />
    </div>
  );
}

/**
 * Feature Card Skeleton - Specific for feature cards
 */
export function FeatureCardSkeleton({ className }: { className?: string }) {
  return (
    <div className={cn('p-6 rounded-lg border border-white/10 bg-black/50', className)}>
      {/* Icon */}
      <div className="mb-4">
        <CircleSkeleton size={48} />
      </div>

      {/* Title */}
      <Skeleton className="w-3/4 h-6 mb-3 rounded" />

      {/* Description */}
      <TextSkeleton lines={2} />
    </div>
  );
}

export default Skeleton;
