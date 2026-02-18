'use client';

import React, { useRef } from 'react';
import { motion, useInView, useMotionValue, useTransform, useSpring } from 'framer-motion';
import { ArrowUpRight, Phone, Globe, Cpu, Target, type LucideIcon } from 'lucide-react';
import Link from 'next/link';
import { AmbientGlow, GlowBlob } from '@/components/ui/AmbientGlow';

const SERVICES_BLOBS: GlowBlob[] = [
    {
        color: 'var(--glow-green-bright)',
        size: '700px',
        initialX: '5%',
        initialY: '10%',
        blur: 100,
        opacity: 0.18,
        duration: 16,
        xDrift: [0, 80, -50, 30, 0],
        yDrift: [0, -60, 40, -20, 0],
    },
    {
        color: 'var(--glow-green-deep)',
        size: '650px',
        initialX: '60%',
        initialY: '60%',
        blur: 90,
        opacity: 0.14,
        duration: 20,
        xDrift: [0, -70, 55, -25, 0],
        yDrift: [0, 50, -60, 20, 0],
    },
];

interface Service {
    id: string;
    name: string;
    headline: string;
    category: string;
    impact: string;
    roi: number;
    description: string;
    href: string;
    gradient: string;
    glowColor: string;
    icon: LucideIcon;
    liveMetric: string;
    liveLabel: string;
}

const services: Service[] = [
    {
        id: '01',
        name: 'Website Development',
        headline: 'Websites that sell.\nNot just exist.',
        category: 'GROWTH',
        impact: '+180% Conversions',
        roi: 8600,
        description: 'High-converting websites engineered to turn visitors into paying customers.',
        href: '/services/website-development',
        gradient: 'from-cyan-400 via-blue-500 to-violet-500',
        glowColor: 'rgba(6,182,212,0.3)',
        icon: Globe,
        liveMetric: '180%',
        liveLabel: 'More Conversions',
    },
    {
        id: '02',
        name: 'Voice Call Agents',
        headline: 'Never miss\na call. Ever.',
        category: 'AUTOMATION',
        impact: '24/7 Bookings',
        roi: 11200,
        description: 'Fully autonomous AI agents that handle bookings, run confirmation sequences, and never miss a call.',
        href: '/services/voice-call-agents',
        gradient: 'from-violet-400 via-purple-500 to-indigo-500',
        glowColor: 'rgba(139,92,246,0.3)',
        icon: Phone,
        liveMetric: '24/7',
        liveLabel: 'Always On',
    },
    {
        id: '03',
        name: 'Sales Pipeline',
        headline: 'Fill your calendar.\nAutomatically.',
        category: 'REVENUE',
        impact: '+62% Show Rate',
        roi: 14800,
        description: 'Automated confirmation sequences, no-show reduction, and cold lead reactivation that keep your pipeline full.',
        href: '/services/sales-pipeline',
        gradient: 'from-emerald-400 via-green-500 to-teal-500',
        glowColor: 'rgba(16,185,129,0.3)',
        icon: Target,
        liveMetric: '62%',
        liveLabel: 'Show Rate Lift',
    },
    {
        id: '04',
        name: 'Custom Systems',
        headline: 'Your business.\nYour system.',
        category: 'INTEGRATION',
        impact: 'End-to-End',
        roi: 16400,
        description: 'Bespoke automation systems tailored to your exact business workflows and goals.',
        href: '/services/custom-systems',
        gradient: 'from-amber-400 via-orange-500 to-red-500',
        glowColor: 'rgba(245,158,11,0.3)',
        icon: Cpu,
        liveMetric: '100%',
        liveLabel: 'Custom Built',
    },
];

/* ─────────────────────────────────────────────
   3D TILT CARD COMPONENT
   ───────────────────────────────────────────── */

function ServiceCard({ service, index }: { service: Service; index: number }) {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true, margin: '-10%' });

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);

    const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [6, -6]), { stiffness: 200, damping: 20 });
    const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-6, 6]), { stiffness: 200, damping: 20 });

    function handleMouse(e: React.MouseEvent<HTMLDivElement>) {
        const rect = e.currentTarget.getBoundingClientRect();
        mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
    }
    function handleLeave() {
        mouseX.set(0);
        mouseY.set(0);
    }

    const isEven = index % 2 === 0;

    return (
        <motion.div
            ref={ref}
            initial={{ opacity: 0, y: 60 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
            style={{ perspective: 1200 }}
        >
            <Link href={service.href} className="block">
                <motion.div
                    onMouseMove={handleMouse}
                    onMouseLeave={handleLeave}
                    style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
                    className="group relative cursor-pointer"
                >
                    {/* Animated gradient border */}
                    <div className="absolute -inset-[1px] rounded-2xl sm:rounded-[28px] overflow-hidden opacity-30 group-hover:opacity-70 transition-opacity duration-700">
                        <motion.div
                            className={`absolute bg-gradient-to-r ${service.gradient}`}
                            animate={{ rotate: 360 }}
                            transition={{ duration: 10, repeat: Infinity, ease: 'linear' }}
                            style={{ width: '200%', height: '200%', left: '-50%', top: '-50%' }}
                        />
                    </div>

                    <div className="relative rounded-2xl sm:rounded-[28px] bg-[#08080f] overflow-hidden group-hover:shadow-[0_0_100px_var(--glow)] transition-shadow duration-700" style={{ '--glow': service.glowColor } as React.CSSProperties}>
                        {/* Top accent bar */}
                        <div className={`h-[2px] bg-gradient-to-r ${service.gradient}`} />

                        <div className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} min-h-0 md:min-h-[340px]`}>

                            {/* ── LEFT/RIGHT: Text Side ── */}
                            <div className="flex-1 p-5 sm:p-8 md:p-12 flex flex-col justify-between relative z-10">
                                {/* Top: Category + ID */}
                                <div className="flex items-center gap-3 mb-6">
                                    <span className={`font-mono text-5xl font-black bg-gradient-to-b ${service.gradient} bg-clip-text text-transparent opacity-20 group-hover:opacity-40 transition-opacity duration-500`}>
                                        {service.id}
                                    </span>
                                    <div className="flex items-center gap-2">
                                        <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${service.gradient}`} />
                                        <span className="font-mono text-[10px] text-white/30 uppercase tracking-[0.2em]">{service.category}</span>
                                    </div>
                                </div>

                                {/* Headline */}
                                <div className="mb-6">
                                    <h3 className="text-2xl sm:text-3xl md:text-5xl font-black text-white tracking-tighter leading-[1.05] mb-4 whitespace-pre-line">
                                        {service.headline}
                                    </h3>
                                    <p className="text-white/40 text-[15px] leading-relaxed max-w-md group-hover:text-white/60 transition-colors duration-500">
                                        {service.description}
                                    </p>
                                </div>

                                {/* Bottom: CTA */}
                                <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-2 text-white/50 group-hover:text-white transition-colors duration-300">
                                        <span className="text-sm font-semibold">Explore</span>
                                        <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform duration-300" />
                                    </div>
                                </div>
                            </div>

                            {/* ── RIGHT/LEFT: Visual Side ── */}
                            <div className="flex-1 relative flex items-center justify-center p-6 sm:p-8 md:p-12 overflow-hidden">
                                {/* Background glow */}
                                <div
                                    className="absolute w-[300px] h-[300px] rounded-full blur-[100px] opacity-0 group-hover:opacity-40 transition-opacity duration-700"
                                    style={{ background: service.glowColor }}
                                />

                                {/* The visual block */}
                                <div className="relative flex flex-col items-center gap-6">
                                    {/* Glowing icon */}
                                    <motion.div
                                        className={`relative p-6 rounded-3xl bg-gradient-to-br ${service.gradient} shadow-lg`}
                                        style={{ boxShadow: `0 20px 60px ${service.glowColor}` }}
                                        animate={{ y: [0, -8, 0] }}
                                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                    >
                                        <service.icon size={36} className="text-white" />
                                        {/* Pulse ring */}
                                        <motion.div
                                            className={`absolute inset-0 rounded-3xl border-2 border-white/30`}
                                            animate={{ scale: [1, 1.3, 1], opacity: [0.5, 0, 0.5] }}
                                            transition={{ duration: 2.5, repeat: Infinity }}
                                        />
                                    </motion.div>

                                    {/* Impact metric */}
                                    <div className="text-center">
                                        <div className="flex items-baseline gap-1 justify-center">
                                            <span className="text-3xl sm:text-4xl md:text-5xl font-black font-mono text-white tracking-tighter">
                                                {service.liveMetric}
                                            </span>
                                        </div>
                                        <span className="text-xs font-mono text-white/30 uppercase tracking-widest">{service.liveLabel}</span>
                                    </div>

                                    {/* Live waveform */}
                                    <div className="flex items-end gap-[3px] h-6">
                                        {[...Array(16)].map((_, k) => (
                                            <motion.div
                                                key={k}
                                                className={`w-[3px] rounded-full bg-gradient-to-t ${service.gradient} opacity-40 group-hover:opacity-80 transition-opacity duration-500`}
                                                animate={{
                                                    height: ['10%', '85%', '25%', '70%', '15%', '95%', '10%'],
                                                }}
                                                transition={{
                                                    duration: 1 + (k % 4) * 0.15,
                                                    repeat: Infinity,
                                                    repeatType: 'mirror',
                                                    delay: k * 0.04,
                                                    ease: 'easeInOut',
                                                }}
                                            />
                                        ))}
                                    </div>

                                    {/* ROI badge */}
                                    <div className="px-4 py-2 rounded-full bg-white/[0.04] border border-white/[0.08] group-hover:border-white/[0.15] transition-colors">
                                        <span className="font-mono text-xs text-white/30 group-hover:text-white/60 transition-colors">
                                            AVG ROI: <span className="text-white font-bold">${service.roi.toLocaleString()}</span>/mo
                                        </span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </Link>
        </motion.div>
    );
}

/* ─────────────────────────────────────────────
   MAIN SECTION
   ───────────────────────────────────────────── */

export default function DataSheetServices() {
    return (
        <section className="py-16 sm:py-24 md:py-32 px-4 sm:px-6 md:px-12 bg-black text-white relative border-t border-white/10">
            <AmbientGlow blobs={SERVICES_BLOBS} />
            <div className="max-w-7xl mx-auto relative z-10">
                {/* Section Header */}
                <div className="mb-12 sm:mb-20">
                    <div className="flex items-center gap-3 mb-4">
                        <div className="flex items-center gap-2">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent" />
                            </span>
                            <span className="font-mono text-xs text-accent tracking-widest uppercase">4 Active Modules</span>
                        </div>
                    </div>

                    <h2 className="text-4xl sm:text-5xl md:text-8xl font-black tracking-tighter leading-[0.9] mb-4">
                        WHAT WE
                        <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-400 to-cyan-400">
                            DEPLOY
                        </span>
                    </h2>
                    <p className="text-white/35 text-lg max-w-lg mt-6">
                        Four systems. Each one built to solve a specific problem, drive a specific metric, and deliver a measurable ROI.
                    </p>
                </div>

                {/* Cards */}
                <div className="space-y-5 sm:space-y-8">
                    {services.map((service, i) => (
                        <ServiceCard key={service.id} service={service} index={i} />
                    ))}
                </div>
            </div>
        </section>
    );
}
