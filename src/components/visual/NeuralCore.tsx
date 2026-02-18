'use client';

import React from 'react';

export default function NeuralCore() {
    return (
        <div className="relative w-[600px] h-[600px] flex items-center justify-center pointer-events-none select-none">
            {/* Core Glow */}
            <div className="absolute inset-0 bg-indigo-500/20 blur-[120px] rounded-full animate-pulse" />

            {/* Concentric Rings - SVG */}
            <svg className="w-full h-full animate-[spin_10s_linear_infinite]" viewBox="0 0 600 600">
                <defs>
                    <linearGradient id="neural-grad" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#4f46e5" stopOpacity="0" />
                        <stop offset="50%" stopColor="#818cf8" stopOpacity="0.5" />
                        <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
                    </linearGradient>
                </defs>

                {/* Outer Ring */}
                <circle cx="300" cy="300" r="280" stroke="url(#neural-grad)" strokeWidth="1" fill="none" opacity="0.3"
                    className="animate-[pulse_3s_ease-in-out_infinite]"
                />

                {/* Mid Ring */}
                <circle cx="300" cy="300" r="200" stroke="#6366f1" strokeWidth="2" fill="none" opacity="0.5" strokeDasharray="10 20"
                    className="animate-[spin_20s_linear_infinite_reverse]"
                />

                {/* Inner Ring */}
                <circle cx="300" cy="300" r="120" stroke="#a5b4fc" strokeWidth="1" fill="none" opacity="0.7" strokeDasharray="5 5"
                    className="animate-[spin_15s_linear_infinite]"
                />
            </svg>

            {/* Central Orb */}
            <div className="absolute w-32 h-32 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 blur-md animate-[bounce_3s_infinite]" />
            <div className="absolute w-32 h-32 rounded-full border border-white/20 animate-[ping_3s_cubic-bezier(0,0,0.2,1)_infinite]" />
        </div>
    );
}
