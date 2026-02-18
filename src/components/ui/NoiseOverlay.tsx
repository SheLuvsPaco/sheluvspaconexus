'use client';

/**
 * NoiseOverlay — Global grain texture overlay
 *
 * Renders a fixed-position full-screen SVG noise texture at very low opacity
 * to give gradients a premium matte finish (like Linear.app / Vercel).
 *
 * Mount once in root layout. Pure decorative — aria-hidden, no pointer events.
 */
export function NoiseOverlay() {
  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        pointerEvents: 'none',
        opacity: 0.03,
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        backgroundRepeat: 'repeat',
      }}
    />
  );
}

export default NoiseOverlay;
