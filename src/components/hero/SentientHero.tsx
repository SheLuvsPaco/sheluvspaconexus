'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowRight, Terminal } from 'lucide-react';
import { useMousePosition } from '@/context/MousePositionContext';
import { AmbientGlow, GlowBlob } from '@/components/ui/AmbientGlow';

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
    const inputRef = useRef<HTMLInputElement>(null);
    const [inputValue, setInputValue] = useState('');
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

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        window.location.href = '/contact';
    };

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
                <form onSubmit={handleSubmit} className="group relative">
                    <div className="absolute inset-0 bg-accent/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                    <div className="relative flex items-center bg-surface/80 backdrop-blur-md border border-white/10 rounded-full p-2 pl-4 sm:pl-6 transition-all duration-300 focus-within:border-accent/50 focus-within:shadow-[0_0_30px_rgba(14,165,233,0.1)]">
                        <Terminal className="text-accent mr-2 sm:mr-3 w-4 h-4 sm:w-5 sm:h-5 hidden sm:block" />

                        <span className="text-accent font-mono mr-2 hidden sm:inline">{'>'}</span>

                        <input
                            ref={inputRef}
                            type="text"
                            value={inputValue}
                            onChange={(e) => setInputValue(e.target.value)}
                            placeholder="Ask the AI to optimize your business..."
                            className="flex-1 bg-transparent border-none outline-none text-xs sm:text-base text-white font-mono placeholder:text-white/30 h-10 w-full"
                            autoComplete="off"
                        />

                        <button
                            type="submit"
                            className="p-3 rounded-full bg-white/5 hover:bg-accent hover:text-black text-white transition-all duration-300"
                        >
                            <ArrowRight size={18} />
                        </button>
                    </div>

                    {/* Helper hints below input */}
                    <div className="absolute top-full left-0 w-full mt-4 flex justify-center gap-2 sm:gap-4 text-[10px] sm:text-xs font-mono text-white/30 opacity-0 group-focus-within:opacity-100 transition-opacity duration-500 delay-100 flex-wrap px-4">
                        <span>Try: &quot;Automate lead gen&quot;</span>
                        <span>&quot;Cut support costs&quot;</span>
                        <span>&quot;Scale revenue&quot;</span>
                    </div>
                </form>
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
