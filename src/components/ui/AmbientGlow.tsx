'use client';

import { useRef } from 'react';
import { motion, useInView, useReducedMotion } from 'framer-motion';

/* ── Types ──────────────────────────────────────────────────── */
export interface GlowBlob {
  /** CSS color value or custom property, e.g. 'var(--glow-green-bright)' */
  color: string;
  /** Blob diameter, e.g. '500px' or '50vw' */
  size: string;
  /** CSS left position */
  initialX: string;
  /** CSS top position */
  initialY: string;
  /** Blur radius in px */
  blur: number;
  /** Opacity 0-1 — keep this LOW */
  opacity: number;
  /** Full animation cycle in seconds */
  duration: number;
  /** Keyframe x-drift positions in px */
  xDrift: number[];
  /** Keyframe y-drift positions in px */
  yDrift: number[];
}

export interface AmbientGlowProps {
  /** Custom blob configurations — overrides defaults */
  blobs?: GlowBlob[];
  /** Additional className on the container */
  className?: string;
}

/* ── Default blob set (green ambient, very subtle) ──────────── */
const DEFAULT_BLOBS: GlowBlob[] = [
  {
    color: 'var(--glow-green-bright)',
    size: '500px',
    initialX: '10%',
    initialY: '20%',
    blur: 120,
    opacity: 0.08,
    duration: 25,
    xDrift: [0, 40, -20, 0],
    yDrift: [0, -30, 20, 0],
  },
  {
    color: 'var(--glow-green-deep)',
    size: '600px',
    initialX: '60%',
    initialY: '60%',
    blur: 140,
    opacity: 0.06,
    duration: 30,
    xDrift: [0, -50, 30, 0],
    yDrift: [0, 40, -25, 0],
  },
  {
    color: 'var(--glow-green-mid)',
    size: '400px',
    initialX: '40%',
    initialY: '40%',
    blur: 100,
    opacity: 0.05,
    duration: 22,
    xDrift: [0, 25, -35, 0],
    yDrift: [0, -20, 35, 0],
  },
];

/* ── Component ──────────────────────────────────────────────── */
export function AmbientGlow({ blobs = DEFAULT_BLOBS, className }: AmbientGlowProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { margin: '200px' });
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={className}
      style={{
        position: 'absolute',
        inset: 0,
        overflow: 'hidden',
        pointerEvents: 'none',
        zIndex: 0,
      }}
    >
      {blobs.map((blob, i) => (
        <motion.div
          key={i}
          animate={
            isInView && !prefersReducedMotion
              ? { x: blob.xDrift, y: blob.yDrift }
              : {}
          }
          transition={{
            duration: blob.duration,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            position: 'absolute',
            left: blob.initialX,
            top: blob.initialY,
            width: blob.size,
            height: blob.size,
            borderRadius: '50%',
            background: blob.color,
            filter: `blur(${blob.blur}px)`,
            opacity: blob.opacity,
            willChange: 'transform',
          }}
        />
      ))}
    </div>
  );
}

export default AmbientGlow;
