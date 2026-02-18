'use client';

import { useRef, useState, useCallback } from 'react';

export interface GlowCardProps {
  children: React.ReactNode;
  /** Additional className on the outer wrapper */
  className?: string;
  /** Glow color — defaults to chartreuse accent */
  glowColor?: string;
  /** Glow opacity on hover — defaults to 0.10 */
  glowOpacity?: number;
  /** Glow blur radius in px — defaults to 80 */
  glowBlur?: number;
  /** Glow size in px — defaults to 300 */
  glowSize?: number;
  /** Border radius — defaults to '12px' */
  borderRadius?: string;
}

export function GlowCard({
  children,
  className = '',
  glowColor = 'var(--glow-green-bright)',
  glowOpacity = 0.10,
  glowBlur = 80,
  glowSize = 300,
  borderRadius = '12px',
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  }, []);

  const halfSize = glowSize / 2;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderRadius,
        border: '1px solid rgba(56, 189, 248, 0.08)',
        background: '#0a0a0a',
      }}
    >
      {/* Cursor-following glow */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          width: `${glowSize}px`,
          height: `${glowSize}px`,
          borderRadius: '50%',
          background: glowColor,
          filter: `blur(${glowBlur}px)`,
          opacity: isHovered ? glowOpacity : 0,
          left: mousePos.x - halfSize,
          top: mousePos.y - halfSize,
          transition: 'opacity 0.4s ease',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      {/* Card content */}
      <div style={{ position: 'relative', zIndex: 1 }}>
        {children}
      </div>
    </div>
  );
}

export default GlowCard;
