/**
 * Interference Overlay Component
 *
 * Adds a subtle scanline effect for that high-tech aesthetic
 */

'use client';

import React from 'react';

export const InterferenceOverlay: React.FC = () => {
  return (
    <div className="fixed inset-0 z-[1] pointer-events-none opacity-[0.03] mix-blend-overlay">
      <div className="w-full h-full bg-[repeating-linear-gradient(45deg,transparent,transparent_2px,#00f5ff_2px,#00f5ff_4px)] animate-pulse" />
    </div>
  );
};