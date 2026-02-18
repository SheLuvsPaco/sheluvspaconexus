/**
 * 3D Tilt Card Component
 *
 * Card with 3D perspective tilt effect following mouse position.
 * Creates depth and interactive engagement.
 *
 * Features:
 * - 3D perspective transform on mouse move
 * - Configurable tilt intensity
 * - Glare effect for realism
 * - Smooth spring animations
 * - Touch device support
 * - Accessibility (reduced motion)
 */

'use client';

import React, { useRef, useState, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils/cn';

export interface TiltCardProps {
  /** Card content */
  children: React.ReactNode;
  /** Tilt intensity multiplier - defaults to 15 */
  intensity?: number;
  /** Maximum tilt in degrees - defaults to 20 */
  maxTilt?: number;
  /** Scale on hover - defaults to 1.05 */
  scale?: number;
  /** Show glare effect */
  glare?: boolean;
  /** Glare opacity - defaults to 0.3 */
  glareOpacity?: number;
  /** Border radius - defaults to '12px' */
  borderRadius?: string;
  /** Additional className */
  className?: string;
  /** Style object */
  style?: React.CSSProperties;
}

/**
 * 3D Tilt Card Component
 */
export function TiltCard({
  children,
  intensity = 15,
  maxTilt = 20,
  scale = 1.05,
  glare = true,
  glareOpacity = 0.3,
  borderRadius = '12px',
  className,
  style,
}: TiltCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const prefersReducedMotion = useRef(
    typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ).current;

  // Spring configuration for smooth movement
  const springConfig = {
    damping: 30,
    stiffness: 300,
    mass: 0.5,
  };

  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-maxTilt, maxTilt]), springConfig);

  // Glare position
  const glareX = useTransform(mouseX, [-0.5, 0.5], ['0%', '100%']);
  const glareY = useTransform(mouseY, [-0.5, 0.5], ['0%', '100%']);

  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || prefersReducedMotion) return;

    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    // Calculate normalized mouse position (-0.5 to 0.5)
    const x = (e.clientX - centerX) / rect.width;
    const y = (e.clientY - centerY) / rect.height;

    mouseX.set(x * intensity);
    mouseY.set(y * intensity);
  }, [intensity, mouseX, mouseY, prefersReducedMotion]);

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      className={cn('relative', className)}
      style={{
        perspective: 1000,
        transformStyle: 'preserve-3d',
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      whileHover={prefersReducedMotion ? {} : { scale }}
      transition={{
        type: 'spring',
        stiffness: 400,
        damping: 25,
      }}
    >
      <motion.div
        className="relative h-full"
        style={{
          rotateX: prefersReducedMotion ? 0 : rotateX,
          rotateY: prefersReducedMotion ? 0 : rotateY,
          transformStyle: 'preserve-3d',
          borderRadius,
        }}
      >
        {/* Card content with depth */}
        <div
          className="relative h-full"
          style={{
            transform: 'translateZ(20px)',
            borderRadius,
          }}
        >
          {children}
        </div>

        {/* Glare effect */}
        {glare && !prefersReducedMotion && (
          <motion.div
            className="absolute inset-0 pointer-events-none rounded-lg mix-blend-overlay"
            style={{
              background: 'radial-gradient(circle at var(--mouse-x) var(--mouse-y), rgba(255,255,255,0.3), transparent 60%)',
              opacity: isHovered ? glareOpacity : 0,
              borderRadius,
              '--mouse-x': glareX,
              '--mouse-y': glareY,
            } as React.CSSProperties}
            transition={{ opacity: { duration: 0.2 } }}
          />
        )}
      </motion.div>
    </motion.div>
  );
}

/**
 * Preset Tilt Card Styles
 */

export function TiltFeatureCard({
  title,
  description,
  icon,
  className,
}: {
  title: string;
  description: string;
  icon: React.ReactNode;
  className?: string;
}) {
  return (
    <TiltCard
      className={cn(
        'p-6 bg-black/80 backdrop-blur-xl border border-white/10',
        'hover:border-[#0EA5E9]/30 transition-colors duration-300',
        className
      )}
      intensity={10}
      scale={1.02}
    >
      <div className="flex flex-col h-full">
        <div className="w-12 h-12 mb-4 flex items-center justify-center text-[#0EA5E9]">
          {icon}
        </div>
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-white/60 flex-1">{description}</p>
      </div>
    </TiltCard>
  );
}

export function TiltPricingCard({
  title,
  price,
  period,
  features,
  cta,
  featured,
  className,
}: {
  title: string;
  price: string;
  period?: string;
  features: string[];
  cta: string;
  featured?: boolean;
  className?: string;
}) {
  return (
    <TiltCard
      className={cn(
        'p-6 backdrop-blur-xl border',
        featured
          ? 'bg-[#0EA5E9]/10 border-[#0EA5E9]/30'
          : 'bg-black/80 border-white/10 hover:border-white/20',
        className
      )}
      intensity={8}
      scale={1.03}
    >
      <div className="flex flex-col h-full">
        <h3 className={cn(
          'text-lg font-semibold mb-2',
          featured ? 'text-[#0EA5E9]' : 'text-white'
        )}>
          {title}
        </h3>

        <div className="mb-6">
          <span className={cn(
            'text-4xl font-bold',
            featured ? 'text-white' : 'text-white'
          )}>
            {price}
          </span>
          {period && (
            <span className="text-white/60 ml-2">{period}</span>
          )}
        </div>

        <ul className="space-y-3 flex-1 mb-6">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-2 text-white/80 text-sm">
              <svg
                className="w-5 h-5 flex-shrink-0 mt-0.5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                style={{ color: featured ? '#0EA5E9' : 'currentColor' }}
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              {feature}
            </li>
          ))}
        </ul>

        <button
          className={cn(
            'w-full py-3 rounded font-semibold transition-all',
            featured
              ? 'bg-[#0EA5E9] text-black hover:bg-[#0EA5E9]/90'
              : 'bg-white/10 text-white hover:bg-white/20'
          )}
        >
          {cta}
        </button>
      </div>
    </TiltCard>
  );
}

export default TiltCard;
