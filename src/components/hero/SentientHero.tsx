'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useMousePosition } from '@/context/MousePositionContext';
import { AmbientGlow, GlowBlob } from '@/components/ui/AmbientGlow';
import TerminalWidget from '@/components/hero/TerminalWidget';

const HERO_BLOBS: GlowBlob[] = [
    {
        color: 'var(--glow-green-bright)',
        size: '800px',
        initialX: '50%',
        initialY: '5%',
        blur: 120,
        opacity: 0.30,
        duration: 14,
        xDrift: [0, 100, -60, 30, 0],
        yDrift: [0, -50, 70, -30, 0],
    },
    {
        color: 'var(--glow-green-deep)',
        size: '700px',
        initialX: '65%',
        initialY: '45%',
        blur: 100,
        opacity: 0.20,
        duration: 18,
        xDrift: [0, -80, 50, -20, 0],
        yDrift: [0, 60, -40, 30, 0],
    },
    {
        color: 'var(--glow-green-mid)',
        size: '600px',
        initialX: '10%',
        initialY: '55%',
        blur: 90,
        opacity: 0.15,
        duration: 12,
        xDrift: [0, 70, -90, 40, 0],
        yDrift: [0, -60, 50, -25, 0],
    },
];
export default function SentientHero() {
    const containerRef = useRef<HTMLDivElement>(null);
    // Mouse tracking for variable font weight
    const { x, y } = useMousePosition();
    const [weight, setWeight] = useState(700);

    useEffect(() => {
        // Calculate distance from center of screen
        const updateWeight = () => {
            if (typeof window === 'undefined') return;

            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;

            const dist = Math.sqrt(
                Math.pow(x.get() - centerX, 2) +
                Math.pow(y.get() - centerY, 2)
            );

            // Map distance to weight (closer = heavier)
            // Max distance approx 1000px
            const maxDist = 1000;
            const newWeight = Math.max(100, Math.min(900, 900 - (dist / maxDist) * 500));

            setWeight(newWeight);
        };

        const unsubscribeX = x.on('change', updateWeight);
        const unsubscribeY = y.on('change', updateWeight);

        return () => {
            unsubscribeX();
            unsubscribeY();
        };
    }, [x, y]);

    // Scroll parallax for the text
    const { scrollY } = useScroll();
    const y1 = useTransform(scrollY, [0, 500], [0, 200]);
    const y2 = useTransform(scrollY, [0, 500], [0, -100]);



    return (
        <section
            ref={containerRef}
            className="relative min-h-screen flex flex-col items-center justify-center p-4 sm:p-6 overflow-hidden"
        >
            {/* Ambient green glow — Tier 2 */}
            <AmbientGlow blobs={HERO_BLOBS} />

            {/* Massive Headline - The "Monolith" */}
            <motion.div
                style={{ y: y1 }}
                className="relative z-10 w-full max-w-[90vw] text-center"
            >
                <h1
                    className="text-huge leading-[0.85] tracking-tighter text-transparent bg-clip-text bg-gradient-to-b from-white to-white/50 select-none transition-all duration-100 ease-linear"
                    style={{ fontWeight: weight }}
                >
                    YOUR BUSINESS
                </h1>
                <div className="flex items-baseline justify-center gap-2 md:gap-4">
                    <h1
                        className="text-huge leading-[0.85] tracking-tighter text-white transition-all duration-100 ease-linear"
                        style={{ fontWeight: weight }}
                    >
                        AUTOPILOT
                    </h1>
                    <motion.div
                        animate={{ opacity: [1, 0, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="w-[1vw] h-[1vw] min-w-[10px] min-h-[10px] rounded-full bg-accent mb-[2vw] shadow-[0_0_20px_#0EA5E9]"
                    />
                </div>
            </motion.div>

            {/* Interactive Command Line - The "Conversation" */}
            <motion.div
                style={{ y: y2 }}
                className="relative z-20 mt-8 sm:mt-16 w-full max-w-2xl"
            >
                <TerminalWidget />
            </motion.div>

            {/* Decorative Elements */}
            <div className="absolute bottom-4 left-4 sm:bottom-10 sm:left-10 font-mono text-[9px] sm:text-xs text-white/20">
                SYSTEM_STATUS: ONLINE<br />
                VERSION: 3.0.0
            </div>

            <div className="absolute bottom-4 right-4 sm:bottom-10 sm:right-10 font-mono text-[9px] sm:text-xs text-white/20 text-right">
                LATENCY: 12ms<br />
                NODES: ACTIVE
            </div>
        </section>
    );
}
