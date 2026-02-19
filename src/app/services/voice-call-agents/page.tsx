'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import {
    Mic,
    Play,
    Pause,
    Zap,
    Globe,
    Phone,
    Cpu,
    ArrowRight,
    Clock,
    X
} from 'lucide-react';
import ScrambleText from '@/components/visual/ScrambleText';
import NeuralCore from '@/components/visual/NeuralCore';

/* ── CONSTANTS ───────────────────────────────────────────────────────────── */

const DEMO_AUDIO_URL = 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3'; // Placeholder

const FEATURES = [
    {
        id: 'voice-synthesis',
        title: 'Neural Synthesis',
        description: 'Voice generation that captures breath, cadence, and emotion. Indistinguishable from human speech.',
        icon: Mic,
        color: 'from-violet-500 to-fuchsia-500',
        metric: '99.7%',
        metricLabel: 'Human Likeness',
        statusColor: 'bg-violet-500',
    },
    {
        id: 'latency',
        title: 'Zero Latency',
        description: 'Sub-500ms response times. No awkward pauses. Fluid, natural conversation flow.',
        icon: Zap,
        color: 'from-cyan-400 to-blue-500',
        metric: '<500ms',
        metricLabel: 'Response Time',
        statusColor: 'bg-cyan-400',
    },
    {
        id: 'context',
        title: 'Infinite Context',
        description: 'Remembers every interaction, preference, and detail. Personalized conversations at scale.',
        icon: Cpu,
        color: 'from-indigo-500 to-purple-500',
        metric: '∞',
        metricLabel: 'Memory Depth',
        statusColor: 'bg-indigo-500',
    },
    {
        id: 'scale',
        title: 'Global Scale',
        description: 'Deploy thousands of agents instantly in 30+ languages. Your workforce is liquid.',
        icon: Globe,
        color: 'from-emerald-400 to-teal-500',
        metric: '30+',
        metricLabel: 'Languages',
        statusColor: 'bg-emerald-400',
    },
];

/* ── COMPONENTS ──────────────────────────────────────────────────────────── */

const FrequencyVisualizer = ({ isPlaying }: { isPlaying: boolean }) => {
    return (
        <div className="flex items-end justify-center gap-[2px] h-12 w-32">
            {[...Array(12)].map((_, i) => (
                <motion.div
                    key={i}
                    className="w-1.5 bg-indigo-400 rounded-t-full"
                    animate={{
                        height: isPlaying ? ['10%', '100%', '30%', '80%', '10%'] : '10%',
                        opacity: isPlaying ? [0.5, 1, 0.5] : 0.3
                    }}
                    transition={{
                        duration: 0.5,
                        repeat: Infinity,
                        repeatType: 'mirror',
                        delay: i * 0.05,
                        ease: 'easeInOut'
                    }}
                />
            ))}
        </div>
    );
};

const MiniVisualizer = ({ color, index }: { color: string; index: number }) => (
    <div className="flex items-end gap-[1px] h-5">
        {[...Array(8)].map((_, i) => (
            <motion.div
                key={i}
                className={`w-[3px] rounded-full ${color}`}
                animate={{
                    height: ['20%', '100%', '40%', '80%', '20%'],
                }}
                transition={{
                    duration: 0.8,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    delay: (index * 0.2) + (i * 0.06),
                    ease: 'easeInOut',
                }}
            />
        ))}
    </div>
);

const HoloShard = ({ feature, index }: { feature: typeof FEATURES[0]; index: number }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-5%' }}
            transition={{ delay: index * 0.12, duration: 0.7, type: 'spring', stiffness: 100 }}
            className="group relative w-full"
        >
            {/* Animated gradient border */}
            <div className="absolute -inset-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                <motion.div
                    className={`absolute inset-0 bg-gradient-to-r ${feature.color}`}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                    style={{ transformOrigin: 'center center', width: '200%', height: '200%', left: '-50%', top: '-50%' }}
                />
            </div>

            <div className="relative h-full bg-[#0a0a1a] rounded-2xl overflow-hidden transition-all duration-500 group-hover:shadow-[0_0_60px_rgba(99,102,241,0.15)]">
                {/* Background gradient wash */}
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700`} />

                {/* Scan line animation */}
                <motion.div
                    className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    animate={{ top: ['-2%', '102%'] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'linear', delay: index * 0.5 }}
                />

                {/* Content */}
                <div className="relative z-10 p-6 flex flex-col gap-5">
                    {/* Header Row */}
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="p-2.5 bg-white/[0.06] rounded-xl border border-white/10 group-hover:border-white/25 group-hover:bg-white/[0.1] transition-all duration-500">
                                <feature.icon className="text-white/70 group-hover:text-white w-5 h-5 transition-colors duration-500" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-white tracking-tight">
                                    <ScrambleText text={feature.title} delay={index * 200} />
                                </h3>
                                <span className="font-mono text-[10px] text-white/25 uppercase tracking-widest">Module 0{index + 1}</span>
                            </div>
                        </div>
                        <MiniVisualizer color={feature.statusColor} index={index} />
                    </div>

                    {/* Central Metric */}
                    <div className="relative py-5 flex flex-col items-center justify-center text-center border-y border-white/[0.05] group-hover:border-white/[0.1] transition-colors duration-500">
                        <div className={`absolute inset-0 bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-[0.04] blur-2xl transition-opacity duration-500`} />
                        <motion.div
                            className="text-4xl font-mono font-black text-white/90 mb-1 relative"
                            initial={{ scale: 0.8, opacity: 0 }}
                            whileInView={{ scale: 1, opacity: 1 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.3 + index * 0.1, type: 'spring', stiffness: 200 }}
                        >
                            {feature.metric}
                            <div className={`absolute -inset-2 bg-gradient-to-r ${feature.color} blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`} />
                        </motion.div>
                        <span className="text-[10px] font-mono text-white/30 uppercase tracking-[0.2em]">{feature.metricLabel}</span>
                    </div>

                    {/* Description */}
                    <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-500">
                        {feature.description}
                    </p>

                    {/* Status Bar */}
                    <div className="flex items-center justify-between pt-3 border-t border-white/[0.05]">
                        <div className="flex items-center gap-2">
                            <span className={`w-1.5 h-1.5 rounded-full ${feature.statusColor} animate-pulse`} />
                            <span className="font-mono text-[10px] text-white/30 uppercase">Active</span>
                        </div>
                        <motion.div
                            className="font-mono text-[10px] text-white/20 group-hover:text-white/50 transition-colors flex items-center gap-1"
                            whileHover={{ x: 3 }}
                        >
                            Details <ArrowRight size={10} />
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Reflective bottom glow */}
            <div className={`absolute -bottom-3 left-6 right-6 h-3 bg-gradient-to-r ${feature.color} blur-xl opacity-0 group-hover:opacity-25 transition-opacity duration-500`} />
        </motion.div>
    );
};

/* ── PAGE ────────────────────────────────────────────────────────────────── */

export default function VoiceAgentsPage() {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const { scrollYProgress } = useScroll();
    const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 0.8]);

    // Handle Audio
    useEffect(() => {
        audioRef.current = new Audio(DEMO_AUDIO_URL);
        audioRef.current.addEventListener('ended', () => setIsPlaying(false));
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current = null;
            }
        }
    }, []);

    const togglePlay = () => {
        if (!audioRef.current) return;
        if (isPlaying) {
            audioRef.current.pause();
        } else {
            audioRef.current.play();
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <main className="relative min-h-screen bg-[#030014] overflow-hidden selection:bg-indigo-500/30">
            {/* ── AMBIENT BACKGROUND ────────────────────────────────────────── */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-20%] left-[-10%] w-[1000px] h-[1000px] bg-indigo-600/10 blur-[150px] rounded-full mix-blend-screen animate-pulse" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[800px] h-[800px] bg-violet-600/10 blur-[150px] rounded-full mix-blend-screen animate-[pulse_8s_infinite_reverse]" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.15] mix-blend-overlay" />
            </div>

            {/* ── HERO SECTION ────────────────────────────────────────────── */}
            <section className="relative min-h-screen flex items-center justify-center overflow-hidden py-24 sm:py-32 px-4 sm:px-6">
                {/* Neural Core Background */}
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="absolute inset-0 flex items-center justify-center z-0"
                >
                    <NeuralCore />
                </motion.div>

                <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="mb-8"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-indigo-500/30 bg-indigo-500/10 backdrop-blur-md mb-8">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                            </span>
                            <span className="font-mono text-xs text-indigo-300 tracking-widest uppercase">
                                System Status: Online
                            </span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl md:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white to-white/40 tracking-tighter mb-8 filter drop-shadow-[0_0_30px_rgba(255,255,255,0.1)]">
                            <ScrambleText text="THE VOICE" scrambleSpeed={50} />
                            <br />
                            <span className="text-stroke-indigo text-transparent">ALIVE</span>
                        </h1>

                        <p className="max-w-2xl mx-auto text-xl text-indigo-200/50 leading-relaxed overflow-hidden">
                            <motion.span
                                initial={{ y: "100%" }}
                                animate={{ y: 0 }}
                                transition={{ delay: 0.5, duration: 0.8, ease: "easeOut" }}
                                className="block"
                            >
                                Not a recording. Not a robot. A living, breathing neural network
                                capable of human connection at infinite scale.
                            </motion.span>
                        </p>
                    </motion.div>

                    {/* Audio Player */}
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                    >
                        <button
                            onClick={togglePlay}
                            className="group relative inline-flex items-center gap-6 pl-6 pr-8 py-4 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-all duration-300 hover:scale-105"
                        >
                            <div className="relative w-12 h-12 flex items-center justify-center rounded-full bg-indigo-500 text-white shadow-[0_0_20px_rgba(99,102,241,0.5)] group-hover:shadow-[0_0_40px_rgba(99,102,241,0.8)] transition-shadow">
                                {isPlaying ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" className="ml-1" />}
                            </div>
                            <div className="text-left">
                                <div className="text-xs font-mono text-indigo-400 mb-1">
                                    {isPlaying ? 'TRANSMISSION ACTIVE' : 'PLAY DEMO TRANSMISSION'}
                                </div>
                                <FrequencyVisualizer isPlaying={isPlaying} />
                            </div>
                        </button>
                    </motion.div>
                </div>

                {/* Scroll Indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-10 left-1/2 -translate-x-1/2"
                >
                    <div className="w-[1px] h-24 bg-gradient-to-b from-indigo-500/0 via-indigo-500 to-indigo-500/0" />
                </motion.div>
            </section>

            {/* ── REALITY CHECK (Problem) ─────────────────────────────────── */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-16 items-center">
                        <div>
                            <span className="font-mono text-xs text-red-500 tracking-widest uppercase mb-4 block">
                                <ScrambleText text="System Failure" />
                            </span>
                            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 sm:mb-8 leading-tight">
                                Your Phone System is a <br />
                                <span className="text-red-500 italic">Graveyard</span> of Opportunity.
                            </h2>
                            <p className="text-white/50 text-lg leading-relaxed mb-6 sm:mb-8">
                                63% of calls go unanswered. 80% of callers hang up on voicemail.
                                Every missed ring is revenue bleeding out of your business.
                                Humans can&apos;t scale. They sleep, they eat, they burn out.
                            </p>

                            <div className="space-y-4">
                                {[
                                    { label: 'Missed Call Rate', val: '63%', color: 'text-red-500' },
                                    { label: 'Avg. Hold Time', val: '8m 32s', color: 'text-orange-500' },
                                    { label: 'Customer Churn', val: 'HIGH', color: 'text-red-600' }
                                ].map((stat, i) => (
                                    <div key={i} className="flex items-center justify-between p-4 border border-white/5 bg-white/[0.02] rounded-lg">
                                        <span className="font-mono text-sm text-white/40">{stat.label}</span>
                                        <span className={`font-mono text-xl font-bold ${stat.color}`}>{stat.val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="relative">
                            {/* Glitchy Phone Graphic Logic - Simplified for code containment */}
                            <div className="relative aspect-square bg-gradient-to-br from-red-500/10 to-transparent rounded-full blur-[100px] absolute inset-0" />
                            <div className="relative border border-white/10 bg-black/40 backdrop-blur-md p-8 rounded-3xl overflow-hidden">
                                <div className="absolute top-0 left-0 w-full h-1 bg-red-500 animate-[loading_2s_ease-in-out_infinite]" />
                                <div className="space-y-4 font-mono text-sm">
                                    <div className="flex items-center gap-4 text-red-400/50">
                                        <Phone size={16} /> <span>Incoming Call...</span>
                                    </div>
                                    <div className="h-px bg-white/10" />
                                    <div className="flex items-center gap-4 text-white/20">
                                        <Clock size={16} /> <span>Hold Time: 14:02</span>
                                    </div>
                                    <div className="h-px bg-white/10" />
                                    <div className="flex items-center gap-4 text-red-500">
                                        <X size={16} /> <span>Call Abandoned</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── THE UPGRADE (Features) ──────────────────────────────────── */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6 bg-black z-10">
                {/* Grid BG */}
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

                <div className="max-w-7xl mx-auto relative z-10">
                    <div className="text-center mb-20">
                        <span className="font-mono text-xs text-indigo-400 tracking-widest uppercase mb-4 block">
                            Architecture
                        </span>
                        <h2 className="text-4xl md:text-7xl font-bold text-white tracking-tighter">
                            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">NEURAL</span> CLOUD
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {FEATURES.map((feature, i) => (
                            <HoloShard key={feature.id} feature={feature} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── THE IMPACT (Results) ────────────────────────────────────── */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="p-1 rounded-3xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
                        <div className="bg-[#050505] rounded-[22px] overflow-hidden p-5 sm:p-8 md:p-16 text-center relative">
                            <div className="absolute inset-0 bg-[url('/noise.png')] opacity-[0.05] mix-blend-overlay" />

                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-12 relative z-10">
                                ROI THAT <br />
                                <span className="italic font-serif text-indigo-400">SCREAMS</span>
                            </h2>

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative z-10">
                                <div className="group">
                                    <div className="text-5xl md:text-7xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-2 group-hover:scale-110 transition-transform">
                                        100%
                                    </div>
                                    <div className="text-white/40 uppercase tracking-widest text-sm">Answer Rate</div>
                                </div>
                                <div className="group">
                                    <div className="text-5xl md:text-7xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-b from-indigo-300 to-indigo-300/20 mb-2 group-hover:scale-110 transition-transform">
                                        $11K+
                                    </div>
                                    <div className="text-white/40 uppercase tracking-widest text-sm">Monthly Saved</div>
                                </div>
                                <div className="group">
                                    <div className="text-5xl md:text-7xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-white/20 mb-2 group-hover:scale-110 transition-transform">
                                        24/7
                                    </div>
                                    <div className="text-white/40 uppercase tracking-widest text-sm">Uptime</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ─────────────────────────────────────────────────────── */}
            <section className="min-h-[60vh] py-16 sm:py-32 flex flex-col items-center justify-center relative overflow-hidden">
                <div className="absolute inset-0 bg-indigo-600/10 blur-[100px]" />

                <h2 className="text-4xl sm:text-5xl md:text-8xl font-black text-white text-center mb-12 tracking-tighter leading-[0.8]">
                    READY TO <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">EVOLVE?</span>
                </h2>

                <button
                    onClick={() => window.location.href = '/contact'}
                    className="group relative px-12 py-6 bg-white text-black font-black text-xl tracking-widest uppercase overflow-hidden"
                >
                    <div className="absolute inset-0 bg-indigo-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
                    <span className="relative group-hover:text-white transition-colors z-10">
                        Deploy Agent
                    </span>
                </button>
            </section>
        </main>
    );
}
