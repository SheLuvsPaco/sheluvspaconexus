/**
 * Swipe Card Component
 *
 * Card with swipe-to-discard gesture support.
 * Useful for mobile-first interfaces, card stacks, etc.
 *
 * Features:
 * - Swipe left/right to dismiss
 * - Visual feedback during drag
- Snap back if not swiped far enough
- Configurable swipe thresholds
- Keyboard accessible (Escape to dismiss)
- Accessibility support
 */

'use client';

import React, { useState } from 'react';
import { motion, useMotionValue, useTransform, PanInfo } from 'framer-motion';
import { cn } from '@/lib/utils/cn';
import { X } from 'lucide-react';

export interface SwipeCardProps {
  /** Card content */
  children: React.ReactNode;
  /** Called when card is dismissed */
  onDismiss?: (direction: 'left' | 'right') => void;
  /** Called during drag */
  onDrag?: (offset: number) => void;
  /** Minimum swipe distance to dismiss - defaults to 100 */
  dismissThreshold?: number;
  /** Rotate card during drag - defaults to true */
  rotateDuringDrag?: boolean;
  /** Show dismiss hint overlay */
  showHint?: boolean;
  /** Additional className */
  className?: string;
  /** Left action label */
  leftActionLabel?: string;
  /** Right action label */
  rightActionLabel?: string;
}

const SWIPE_THRESHOLD = 100;

/**
 * Swipe Card Component
 */
export function SwipeCard({
  children,
  onDismiss,
  onDrag,
  dismissThreshold = SWIPE_THRESHOLD,
  rotateDuringDrag = true,
  showHint = true,
  className,
  leftActionLabel = 'Dismiss',
  rightActionLabel = 'Archive',
}: SwipeCardProps) {
  const [isDragging, setIsDragging] = useState(false);
  const x = useMotionValue(0);
  const rotate = useTransform(x, [-200, 200], [-15, 15]);

  const handleDragStart = () => {
    setIsDragging(true);
  };

  const handleDrag = (_: unknown, info: PanInfo) => {
    onDrag?.(info.offset.x);
  };

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    setIsDragging(false);

    const offset = info.offset.x;
    const velocity = info.velocity.x;

    // Consider both offset and velocity for natural feel
    const shouldDismissLeft = offset < -dismissThreshold || velocity < -500;
    const shouldDismissRight = offset > dismissThreshold || velocity > 500;

    if (shouldDismissLeft) {
      onDismiss?.('left');
    } else if (shouldDismissRight) {
      onDismiss?.('right');
    }
  };

  const opacityLeft = useTransform(x, [0, -100], [0, 1]);
  const opacityRight = useTransform(x, [0, 100], [0, 1]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      onDismiss?.('left');
    }
  };

  return (
    <div className={cn('relative w-full', className)} onKeyDown={handleKeyDown}>
      {/* Left action hint */}
      <motion.div
        className="absolute inset-0 flex items-center justify-start pl-8 pointer-events-none"
        style={{ opacity: opacityLeft }}
      >
        <div className="bg-red-500/20 text-red-400 px-4 py-2 rounded-lg font-semibold flex items-center gap-2">
          <X className="w-5 h-5" />
          {leftActionLabel}
        </div>
      </motion.div>

      {/* Right action hint */}
      <motion.div
        className="absolute inset-0 flex items-center justify-end pr-8 pointer-events-none"
        style={{ opacity: opacityRight }}
      >
        <div className="bg-[#0EA5E9]/20 text-[#0EA5E9] px-4 py-2 rounded-lg font-semibold">
          {rightActionLabel}
        </div>
      </motion.div>

      {/* Swipeable card */}
      <motion.div
        className="relative bg-black/80 backdrop-blur-xl border border-white/10 rounded-2xl p-6 cursor-grab active:cursor-grabbing shadow-2xl"
        style={{
          x,
          rotate: rotateDuringDrag ? rotate : 0,
        }}
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.7}
        onDragStart={handleDragStart}
        onDrag={handleDrag as any}
        onDragEnd={handleDragEnd as any}
        whileTap={{ cursor: 'grabbing' }}
        tabIndex={0}
        role="button"
        aria-label="Swipeable card. Use arrow keys or drag to dismiss."
      >
        {/* Hint overlay */}
        {showHint && !isDragging && (
          <motion.div
            className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-2 text-white/40 text-sm pointer-events-none"
            animate={{
              x: [0, -10, 10, -10, 0],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              repeatDelay: 1,
            }}
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M7 16l-4-4m0 0l4-4m-4 4h18"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 8l4 4m0 0l-4 4m4-4H3"
              />
            </svg>
            Swipe to dismiss
          </motion.div>
        )}

        {/* Card content */}
        <div className="relative z-10">{children}</div>
      </motion.div>
    </div>
  );
}

/**
 * Swipeable Card Stack Component
 */
export interface SwipeCardStackProps {
  /** Array of card data */
  cards: Array<{
    id: string | number;
    content: React.ReactNode;
  }>;
  /** Called when a card is dismissed */
  onDismiss?: (cardId: string | number, direction: 'left' | 'right') => void;
  /** Called when all cards are dismissed */
  onEmpty?: () => void;
  /** Maximum visible cards in stack - defaults to 3 */
  maxVisible?: number;
  /** Additional className */
  className?: string;
}

export function SwipeCardStack({
  cards,
  onDismiss,
  onEmpty,
  maxVisible = 3,
  className,
}: SwipeCardStackProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const visibleCards = cards.slice(activeIndex, activeIndex + maxVisible);

  const handleDismiss = (direction: 'left' | 'right') => {
    const dismissedCard = cards[activeIndex];
    if (!dismissedCard) return;

    onDismiss?.(dismissedCard.id, direction);

    if (activeIndex < cards.length - 1) {
      setActiveIndex((prev) => prev + 1);
    } else {
      onEmpty?.();
    }
  };

  if (visibleCards.length === 0) {
    return (
      <div className={cn('flex items-center justify-center p-12', className)}>
        <p className="text-white/60 text-lg">No more cards</p>
      </div>
    );
  }

  return (
    <div className={cn('relative', className)}>
      {visibleCards.reverse().map((card, index) => {
        const distanceFromTop = visibleCards.length - 1 - index;
        const scale = 1 - distanceFromTop * 0.05;
        const yOffset = distanceFromTop * 10;
        const zIndex = maxVisible - distanceFromTop;

        return (
          <motion.div
            key={card.id}
            className="absolute inset-0"
            style={{
              scale,
              y: yOffset,
              zIndex,
            }}
            initial={{ scale: 0.8, y: 100, opacity: 0 }}
            animate={{ scale, y: yOffset, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          >
            {distanceFromTop === 0 ? (
              <SwipeCard onDismiss={handleDismiss}>{card.content}</SwipeCard>
            ) : (
              <div className="w-full h-full bg-black/40 backdrop-blur-sm border border-white/5 rounded-2xl" />
            )}
          </motion.div>
        );
      })}
    </div>
  );
}

export default SwipeCard;
