/**
 * Animation Utilities for Hero Section
 *
 * Optimized animation utilities following Vercel best practices:
 * - Compositor-friendly transforms only
 * - Explicit property transitions (no 'transition: all')
 * - Prefers-reduced-motion support
 * - Interruptible animations
 */

import { MotionValue, useMotionValue, useSpring, useTransform } from 'framer-motion';

/**
 * Check if user prefers reduced motion
 */
export const prefersReducedMotion = (): boolean => {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
};

/**
 * Animation variants that respect reduced motion preferences
 */
export const getAnimationVariants = () => {
  const reduceMotion = prefersReducedMotion();

  return {
    fadeInUp: {
      initial: { opacity: 0, y: reduceMotion ? 0 : 20 },
      animate: { opacity: 1, y: 0 },
      exit: { opacity: 0, y: reduceMotion ? 0 : -20 },
      transition: {
        duration: reduceMotion ? 0.01 : 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
    fadeIn: {
      initial: { opacity: 0 },
      animate: { opacity: 1 },
      exit: { opacity: 0 },
      transition: {
        duration: reduceMotion ? 0.01 : 0.4,
      },
    },
    scaleIn: {
      initial: { opacity: 0, scale: reduceMotion ? 1 : 0.9 },
      animate: { opacity: 1, scale: 1 },
      exit: { opacity: 0, scale: reduceMotion ? 1 : 0.9 },
      transition: {
        duration: reduceMotion ? 0.01 : 0.5,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
    slideInLeft: {
      initial: { opacity: 0, x: reduceMotion ? 0 : -50 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: reduceMotion ? 0 : -50 },
      transition: {
        duration: reduceMotion ? 0.01 : 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
    slideInRight: {
      initial: { opacity: 0, x: reduceMotion ? 0 : 50 },
      animate: { opacity: 1, x: 0 },
      exit: { opacity: 0, x: reduceMotion ? 0 : 50 },
      transition: {
        duration: reduceMotion ? 0.01 : 0.6,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };
};

/**
 * Stagger children animation
 */
export const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.2,
    },
  },
};

/**
 * Parallax scroll values
 */
export const useParallax = (value: MotionValue<number>, distance: number): MotionValue<number> => {
  return useTransform(value, [0, 1], [-distance, distance]);
};

/**
 * Magnetic button effect hook
 */
export const useMagneticEffect = (strength: number = 0.3) => {
  const x: MotionValue<number> = useMotionValue(0);
  const y: MotionValue<number> = useMotionValue(0);

  const springConfig = {
    damping: 25,
    stiffness: 300,
    mass: 0.5,
  };

  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion()) return;

    const button = e.currentTarget;
    const rect = button.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;

    x.set(deltaX);
    y.set(deltaY);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return {
    x: springX,
    y: springY,
    handleMouseMove,
    handleMouseLeave,
  };
};

/**
 * Counter animation utility
 */
export const animateCounter = (
  start: number,
  end: number,
  duration: number,
  onUpdate: (value: number) => void,
  onComplete?: () => void
): (() => void) => {
  if (prefersReducedMotion()) {
    onUpdate(end);
    onComplete?.();
    return () => {};
  }

  const startTime = performance.now();
  const difference = end - start;
  let animationFrameId: number;

  const animate = (currentTime: number) => {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);

    // Easing function (easeOutQuart)
    const eased = 1 - Math.pow(1 - progress, 4);

    const current = start + difference * eased;
    onUpdate(current);

    if (progress < 1) {
      animationFrameId = requestAnimationFrame(animate);
    } else {
      onComplete?.();
    }
  };

  animationFrameId = requestAnimationFrame(animate);

  return () => cancelAnimationFrame(animationFrameId);
};

/**
 * Debounce utility for performance
 */
export const debounce = <T extends (...args: unknown[]) => unknown>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout | null = null;

  return (...args: Parameters<T>) => {
    if (timeout) clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

/**
 * Throttle utility for scroll handlers
 */
export const throttle = <T extends (...args: unknown[]) => unknown>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;

  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

/**
 * Format number with commas
 */
export const formatNumber = (num: number, decimals: number = 0): string => {
  if (decimals > 0) {
    return num.toFixed(decimals);
  }
  return Math.floor(num).toLocaleString('en-US');
};

/**
 * Calculate days remaining until date
 */
export const getDaysRemaining = (date: Date): number => {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24));
  return Math.max(0, days);
};

/**
 * Get time until next reset in readable format
 */
export const getTimeUntilReset = (date: Date): string => {
  const now = new Date();
  const diff = date.getTime() - now.getTime();

  if (diff <= 0) return 'Resets soon';

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));

  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${minutes}m`;
  return `${minutes}m`;
};

/**
 * Generate glow effect styles
 */
export const getGlowStyles = (color: string = '#00F5FF', intensity: number = 0.4) => {
  return {
    boxShadow: `0 0 ${20 * intensity}px ${color}, 0 0 ${40 * intensity}px ${color}, 0 0 ${60 * intensity}px ${color}`,
  };
};
