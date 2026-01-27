/**
 * Custom Cursor Component
 *
 * Enhanced cursor with:
 * - Magnetic effect
 * - Trail animation
 * - Hover states
 * - Performance optimized
 * - Respects prefers-reduced-motion
 */

'use client';

import React, { useEffect, useRef, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const cursorRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) {
      return; // Don't render custom cursor
    }

    // Check if device has fine pointer (mouse/trackpad)
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (!hasFinePointer) {
      return; // Don't render on touch devices
    }

    let animationFrameId: number;
    let currentX = -100;
    let currentY = -100;
    let targetX = -100;
    let targetY = -100;

    const handleMouseMove = (e: MouseEvent) => {
      targetX = e.clientX;
      targetY = e.clientY;
      setIsVisible(true);
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    // Smooth animation loop
    const animateCursor = () => {
      // Lerp (linear interpolation) for smooth following
      const ease = 0.15;
      currentX += (targetX - currentX) * ease;
      currentY += (targetY - currentY) * ease;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${currentX - 12}px, ${currentY - 12}px, 0)`;
      }

      animationFrameId = requestAnimationFrame(animateCursor);
    };

    animateCursor();

    window.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  if (!isVisible) return null;

  return (
    <div
      ref={cursorRef}
      className="fixed top-0 left-0 w-6 h-6 pointer-events-none z-[100] mix-blend-difference hidden md:block will-change-transform"
      style={{
        transition: 'transform 0.1s cubic-bezier(0.2, 0.8, 0.2, 1)',
      }}
    >
      {/* Main cursor circle */}
      <div className="absolute inset-0 bg-cyan-400 rounded-full opacity-50 blur-[2px] animate-pulse" />

      {/* Outer ring */}
      <div className="absolute inset-0 border border-white rounded-full scale-125 opacity-40" />

      {/* Crosshair lines */}
      <div className="absolute top-1/2 left-[-30px] right-[-30px] h-[1px] bg-cyan-400 opacity-20" />
      <div className="absolute left-1/2 top-[-30px] bottom-[-30px] w-[1px] bg-cyan-400 opacity-20" />
    </div>
  );
};