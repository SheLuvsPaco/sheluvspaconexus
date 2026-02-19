'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useScroll, useTransform, AnimatePresence, useInView } from 'framer-motion';
import {
    Code2,
    Layout,
    Gauge,
    Search,
    Smartphone,
    BarChart3,
    Layers,
    ArrowRight,
    ChevronDown,
    Clock,
    Shield,
    Zap,
    Monitor,
    Eye,
    MousePointer2,
    Sparkles,
    Globe,
    Rocket,
    Terminal,
    X,
} from 'lucide-react';
import ScrambleText from '@/components/visual/ScrambleText';

/* ── TYPES ───────────────────────────────────────────────────────────────── */

interface CodeLine {
    indent: number;
    tag: string;
    className?: string;
    content?: string;
    color: string;
}

/* ── CONSTANTS ───────────────────────────────────────────────────────────── */

const CODE_LINES: CodeLine[] = [
    { indent: 0, tag: '<html>', color: 'text-pink-400' },
    { indent: 1, tag: '<head>', color: 'text-pink-400' },
    { indent: 2, tag: '<title>', content: 'Your Business', color: 'text-cyan-400' },
    { indent: 1, tag: '</head>', color: 'text-pink-400' },
    { indent: 1, tag: '<body>', color: 'text-pink-400' },
    { indent: 2, tag: '<section', className: '"hero"', color: 'text-yellow-400' },
    { indent: 3, tag: '<h1>', content: 'Convert More', color: 'text-emerald-400' },
    { indent: 3, tag: '<p>', content: 'Revenue engine.', color: 'text-white/50' },
    { indent: 3, tag: '<button>', content: 'Get Started', color: 'text-violet-400' },
    { indent: 2, tag: '</section>', color: 'text-yellow-400' },
    { indent: 1, tag: '</body>', color: 'text-pink-400' },
    { indent: 0, tag: '</html>', color: 'text-pink-400' },
];

const CAPABILITIES = [
    {
        title: 'Conversion Architecture',
        description: 'Every pixel serves a purpose. Clear visual hierarchy guides visitors from curiosity to action.',
        icon: Layout,
        metric: '3.4%',
        metricLabel: 'Avg. Conversion Rate',
        color: 'from-violet-500 to-fuchsia-500',
        statusColor: 'bg-violet-500',
    },
    {
        title: 'Performance Engineering',
        description: 'Sub-second load times. Server-side rendering. Edge-deployed. Your site beats every competitor.',
        icon: Gauge,
        metric: '<1s',
        metricLabel: 'Load Time',
        color: 'from-cyan-400 to-blue-500',
        statusColor: 'bg-cyan-400',
    },
    {
        title: 'Mobile-First Design',
        description: '70% of traffic is mobile. We design for thumbs first, then scale up to desktops.',
        icon: Smartphone,
        metric: '100%',
        metricLabel: 'Responsive Score',
        color: 'from-indigo-500 to-purple-500',
        statusColor: 'bg-indigo-500',
    },
    {
        title: 'SEO Built In',
        description: 'Semantic HTML, structured data, Core Web Vitals mastery. Ranked before launch day.',
        icon: Search,
        metric: '95+',
        metricLabel: 'Lighthouse Score',
        color: 'from-emerald-400 to-teal-500',
        statusColor: 'bg-emerald-400',
    },
    {
        title: 'Analytics Intelligence',
        description: 'Heatmaps, session recordings, A/B testing — installed from day one. See where every click goes.',
        icon: BarChart3,
        metric: '360°',
        metricLabel: 'Visibility',
        color: 'from-amber-400 to-orange-500',
        statusColor: 'bg-amber-400',
    },
    {
        title: 'CMS Integration',
        description: 'Edit content yourself without touching code. Headless CMS gives you power without complexity.',
        icon: Layers,
        metric: '0',
        metricLabel: 'Code Required',
        color: 'from-rose-400 to-pink-500',
        statusColor: 'bg-rose-400',
    },
];

const PROCESS_STEPS = [
    {
        phase: '01',
        title: 'Discovery',
        subtitle: 'STRATEGY & RESEARCH',
        description: 'We audit your current site, analyze competitors, map customer journeys, and build a conversion strategy before touching code.',
        icon: Search,
        tools: ['Competitor Analysis', 'User Research', 'Conversion Audit'],
        metric: '42',
        metricLabel: 'Data Points',
        duration: 'Week 1',
        color: 'from-violet-500 to-fuchsia-500',
        statusColor: 'bg-violet-500',
    },
    {
        phase: '02',
        title: 'Design & Build',
        subtitle: 'ENGINEERING',
        description: 'Custom design. Hand-coded components. Performance-first architecture. Every page built around a single conversion goal.',
        icon: Code2,
        tools: ['Next.js', 'Framer Motion', 'Tailwind CSS'],
        metric: '100%',
        metricLabel: 'Custom Code',
        duration: 'Week 2-4',
        color: 'from-cyan-400 to-blue-500',
        statusColor: 'bg-cyan-400',
    },
    {
        phase: '03',
        title: 'Launch & Optimize',
        subtitle: 'ITERATION',
        description: 'We launch, monitor, and iterate. Heatmaps and A/B testing tell us what works. We refine until the numbers prove it.',
        icon: Rocket,
        tools: ['A/B Testing', 'Heatmaps', 'Analytics'],
        metric: '∞',
        metricLabel: 'Iterations',
        duration: 'Week 5+',
        color: 'from-emerald-400 to-teal-500',
        statusColor: 'bg-emerald-400',
    },
];

const RESULTS_DATA = [
    { metric: 'Conversion Rate', before: '1.2%', after: '3.4%+', improvement: '+183%' },
    { metric: 'Page Load Time', before: '5-8s', after: '<1.5s', improvement: '-75%' },
    { metric: 'Bounce Rate', before: '68%', after: '34%', improvement: '-50%' },
    { metric: 'Organic Leads', before: 'Minimal', after: 'Consistent', improvement: '+340%' },
];

const FAQS = [
    { q: 'How long does a website project take?', a: 'Typical projects run 3-5 weeks from kickoff to launch. This includes strategy, design, development, content, and testing.' },
    { q: 'Do you work with Wordpress?', a: 'No. We build on Next.js for performance, flexibility, and scalability. Wordpress is fine for blogs — not for businesses that depend on conversions.' },
    { q: 'Can I update content myself after launch?', a: 'Yes. We integrate a headless CMS (like Sanity or Contentful) that lets you edit text, images, and pages without touching code.' },
    { q: 'What if I already have a website?', a: "We'll audit it first — free. If it makes more sense to optimize rather than rebuild, we'll tell you. We only recommend what moves the needle." },
    { q: 'Do you write the copy too?', a: 'Yes. Conversion-optimized copy is part of the package. We write every headline, description, and CTA. You approve before it goes live.' },
    { q: 'What about hosting and maintenance?', a: 'We handle deployment on Vercel for optimal performance. Ongoing maintenance and updates are available as an add-on.' },
];

/* ── SUB-COMPONENTS ──────────────────────────────────────────────────────── */

/** Animated code typing in the hero browser mockup */
const LiveCodeEditor = () => {
    const [visibleLines, setVisibleLines] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setVisibleLines((prev) => {
                if (prev >= CODE_LINES.length) return 0;
                return prev + 1;
            });
        }, 400);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="font-mono text-[10px] sm:text-xs leading-5 sm:leading-6 select-none overflow-hidden">
            {CODE_LINES.map((line, i) => (
                <motion.div
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{
                        opacity: i < visibleLines ? 1 : 0.15,
                        x: i < visibleLines ? 0 : -10,
                    }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-1 sm:gap-2 whitespace-nowrap"
                >
                    <span className="w-4 sm:w-6 text-right text-white/15 text-[8px] sm:text-[10px]">{i + 1}</span>
                    <span
                        style={{ '--indent': line.indent } as React.CSSProperties}
                        className="pl-[calc(var(--indent)*0.5rem)] sm:pl-[calc(var(--indent)*1rem)]"
                    >
                        <span className={line.color}>{line.tag}</span>
                        {line.className && <span className="text-green-300"> class={line.className}</span>}
                        {line.className && <span className={line.color}>{'>'}</span>}
                        {line.content && <span className="text-white/70">{line.content}</span>}
                    </span>
                </motion.div>
            ))}
            {/* Blinking cursor */}
            <motion.span
                className="inline-block w-2 h-4 bg-violet-400 ml-8"
                animate={{ opacity: [1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity }}
            />
        </div>
    );
};

/** Browser mockup frame wrapping content */
const BrowserMockup = ({ children, url }: { children: React.ReactNode; url: string }) => (
    <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#0c0c1d] shadow-[0_20px_80px_rgba(99,102,241,0.15)]">
        {/* Browser Chrome */}
        <div className="flex items-center gap-2 px-4 py-3 bg-white/[0.04] border-b border-white/10">
            <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500/70" />
                <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                <div className="w-3 h-3 rounded-full bg-green-500/70" />
            </div>
            <div className="flex-1 flex justify-center">
                <div className="px-4 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[10px] font-mono text-white/30 flex items-center gap-2">
                    <Shield size={10} className="text-green-400/60" />
                    {url}
                </div>
            </div>
            <div className="w-10" />
        </div>
        {/* Content */}
        <div className="relative">
            {children}
        </div>
    </div>
);

/** Mini animated frequency bars for capability cards */
const PulseBar = ({ color, index }: { color: string; index: number }) => (
    <div className="flex items-end gap-[1px] h-4">
        {[...Array(6)].map((_, i) => (
            <motion.div
                key={i}
                className={`w-[2px] rounded-full ${color}`}
                animate={{ height: ['15%', '100%', '30%', '90%', '15%'] }}
                transition={{
                    duration: 0.9,
                    repeat: Infinity,
                    repeatType: 'mirror',
                    delay: index * 0.15 + i * 0.07,
                    ease: 'easeInOut',
                }}
            />
        ))}
    </div>
);

/** Capability card component */
const CapabilityCard = ({ cap, index }: { cap: typeof CAPABILITIES[0]; index: number }) => (
    <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.96 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-5%' }}
        transition={{ delay: index * 0.08, duration: 0.6, type: 'spring', stiffness: 120 }}
        className="group relative"
    >
        {/* Hover border glow */}
        <div className="absolute -inset-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            <motion.div
                className={`absolute bg-gradient-to-r ${cap.color}`}
                animate={{ rotate: 360 }}
                transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                style={{ width: '200%', height: '200%', left: '-50%', top: '-50%' }}
            />
        </div>

        <div className="relative bg-[#0a0a1a] rounded-2xl overflow-hidden h-full transition-shadow duration-500 group-hover:shadow-[0_0_50px_rgba(99,102,241,0.1)]">
            {/* Scan line */}
            <motion.div
                className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
                animate={{ top: ['-2%', '102%'] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'linear', delay: index * 0.4 }}
            />
            <div className={`absolute inset-0 bg-gradient-to-br ${cap.color} opacity-[0.02] group-hover:opacity-[0.06] transition-opacity duration-700`} />

            <div className="relative z-10 p-5 flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="p-2 bg-white/[0.05] rounded-xl border border-white/10 group-hover:border-white/20 transition-all duration-500">
                            <cap.icon className="w-4 h-4 text-white/60 group-hover:text-white transition-colors" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-white tracking-tight">{cap.title}</h3>
                            <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">SYS.0{index + 1}</span>
                        </div>
                    </div>
                    <PulseBar color={cap.statusColor} index={index} />
                </div>

                {/* Metric */}
                <div className="py-4 flex flex-col items-center text-center border-y border-white/[0.04] group-hover:border-white/[0.08] transition-colors">
                    <motion.div
                        className="text-3xl font-mono font-black text-white/90 relative"
                        initial={{ scale: 0.8, opacity: 0 }}
                        whileInView={{ scale: 1, opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 + index * 0.08, type: 'spring', stiffness: 200 }}
                    >
                        {cap.metric}
                        <div className={`absolute -inset-2 bg-gradient-to-r ${cap.color} blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-500 -z-10`} />
                    </motion.div>
                    <span className="text-[9px] font-mono text-white/25 uppercase tracking-[0.15em] mt-1">{cap.metricLabel}</span>
                </div>

                {/* Description */}
                <p className="text-white/35 text-xs leading-relaxed group-hover:text-white/55 transition-colors duration-500">
                    {cap.description}
                </p>

                {/* Status */}
                <div className="flex items-center justify-between pt-2 border-t border-white/[0.04]">
                    <div className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${cap.statusColor} animate-pulse`} />
                        <span className="font-mono text-[9px] text-white/25 uppercase">Deployed</span>
                    </div>
                    <span className="font-mono text-[9px] text-white/15 group-hover:text-white/40 transition-colors flex items-center gap-1">
                        Explore <ArrowRight size={8} />
                    </span>
                </div>
            </div>
        </div>
    </motion.div>
);

/* ── MAIN PAGE ───────────────────────────────────────────────────────────── */

export default function WebsiteDevelopmentPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [activePhase, setActivePhase] = useState(0);
    const [phaseCycleComplete, setPhaseCycleComplete] = useState(false);
    const [phaseCycleStarted, setPhaseCycleStarted] = useState(false);
    const heroRef = useRef<HTMLDivElement>(null);
    const processSectionRef = useRef<HTMLDivElement>(null);
    const isProcessInView = useInView(processSectionRef, { once: true, margin: '-20%' });
    const { scrollYProgress } = useScroll();
    const heroOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
    const heroScale = useTransform(scrollYProgress, [0, 0.15], [1, 0.92]);
    const codeX = useTransform(scrollYProgress, [0, 0.1], [0, -40]);
    const previewX = useTransform(scrollYProgress, [0, 0.1], [0, 40]);

    // Start cycle only when section scrolls into view
    useEffect(() => {
        if (isProcessInView && !phaseCycleStarted) {
            setPhaseCycleStarted(true);
        }
    }, [isProcessInView, phaseCycleStarted]);

    // Auto-cycle 0 → 1 → 2, then reveal all
    useEffect(() => {
        if (!phaseCycleStarted || phaseCycleComplete) return;
        const timer = setTimeout(() => {
            if (activePhase < PROCESS_STEPS.length - 1) {
                setActivePhase((prev) => prev + 1);
            } else {
                setPhaseCycleComplete(true);
            }
        }, 4000);
        return () => clearTimeout(timer);
    }, [activePhase, phaseCycleComplete, phaseCycleStarted]);

    return (
        <main className="relative min-h-screen bg-[#030014] overflow-hidden selection:bg-violet-500/30">
            {/* ── AMBIENT BACKGROUND ────────────────────────────────────── */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-15%] left-[-5%] w-[900px] h-[900px] bg-violet-600/8 blur-[160px] rounded-full mix-blend-screen animate-pulse" />
                <div className="absolute bottom-[-15%] right-[-5%] w-[700px] h-[700px] bg-indigo-600/8 blur-[140px] rounded-full mix-blend-screen animate-[pulse_10s_infinite_reverse]" />
                <div className="absolute top-[40%] left-[50%] w-[500px] h-[500px] bg-cyan-600/5 blur-[120px] rounded-full mix-blend-screen animate-[pulse_7s_infinite]" />
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.12] mix-blend-overlay" />
            </div>

            {/* ── HERO SECTION ──────────────────────────────────────────── */}
            <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6">
                <motion.div
                    style={{ opacity: heroOpacity, scale: heroScale }}
                    className="relative z-10 max-w-7xl mx-auto w-full"
                >
                    {/* Top Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="text-center mb-10"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-violet-500/30 bg-violet-500/10 backdrop-blur-md mb-6">
                            <span className="relative flex h-2 w-2">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75" />
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500" />
                            </span>
                            <span className="font-mono text-xs text-violet-300 tracking-widest uppercase">
                                Conversion Engineering
                            </span>
                        </div>

                        <h1 className="text-4xl sm:text-5xl md:text-8xl lg:text-9xl font-black tracking-tighter text-white mb-6 leading-[0.9]">
                            <span className="block overflow-hidden">
                                <motion.span
                                    initial={{ y: '100%' }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                    className="block"
                                >
                                    WE DON&apos;T BUILD
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden">
                                <motion.span
                                    initial={{ y: '100%' }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
                                    className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-400 via-indigo-400 to-cyan-400"
                                >
                                    WEBSITES
                                </motion.span>
                            </span>
                        </h1>
                        <p className="max-w-2xl mx-auto text-lg md:text-xl text-white/40 leading-relaxed">
                            <motion.span
                                initial={{ y: '100%', opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.6, duration: 0.8 }}
                                className="block"
                            >
                                We engineer revenue machines. Every pixel, every interaction,
                                every millisecond architected to convert.
                            </motion.span>
                        </p>
                    </motion.div>

                    {/* Hero CTA */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex justify-center mt-8 mb-12"
                    >
                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-violet-400 transition-colors duration-300 shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_40px_rgba(139,92,246,0.5)]"
                        >
                            Start Your Build
                        </button>
                    </motion.div>

                    {/* ── Split Browser Mockup: Code ↔ Preview ──────────── */}
                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 1, type: 'spring' }}
                        className="max-w-5xl mx-auto"
                    >
                        <BrowserMockup url="sheluvspaco.com/your-business">
                            <div className="grid grid-cols-1 md:grid-cols-2 min-h-[340px]">
                                {/* Code Panel */}
                                <motion.div
                                    style={{ x: codeX }}
                                    className="p-6 border-r border-white/[0.06] bg-[#080818]"
                                >
                                    <div className="flex items-center gap-2 mb-4">
                                        <Terminal size={12} className="text-violet-400" />
                                        <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">Source Code</span>
                                    </div>
                                    <LiveCodeEditor />
                                </motion.div>

                                {/* Live Preview Panel */}
                                <motion.div
                                    style={{ x: previewX }}
                                    className="p-6 bg-gradient-to-br from-[#0a0a1f] to-[#0c0c25] flex flex-col justify-center items-center text-center relative overflow-hidden"
                                >
                                    <div className="flex items-center gap-2 absolute top-4 left-6">
                                        <Eye size={12} className="text-cyan-400" />
                                        <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">Live Preview</span>
                                    </div>
                                    {/* Mini website preview */}
                                    <div className="space-y-4 w-full max-w-[220px]">
                                        <motion.div
                                            className="h-2 w-3/4 bg-gradient-to-r from-violet-500 to-indigo-500 rounded-full mx-auto"
                                            animate={{ width: ['60%', '80%', '60%'] }}
                                            transition={{ duration: 3, repeat: Infinity }}
                                        />
                                        <motion.div
                                            className="h-1 w-1/2 bg-white/10 rounded-full mx-auto"
                                            animate={{ opacity: [0.3, 0.7, 0.3] }}
                                            transition={{ duration: 2, repeat: Infinity }}
                                        />
                                        <div className="flex gap-2 justify-center mt-6">
                                            <motion.div
                                                className="px-4 py-2 rounded-full bg-violet-500 text-white text-[10px] font-bold"
                                                animate={{ scale: [1, 1.05, 1] }}
                                                transition={{ duration: 2, repeat: Infinity }}
                                            >
                                                Get Started
                                            </motion.div>
                                            <div className="px-4 py-2 rounded-full border border-white/20 text-white/40 text-[10px]">
                                                Learn More
                                            </div>
                                        </div>
                                        <div className="grid grid-cols-3 gap-2 mt-6">
                                            {[1, 2, 3].map((n) => (
                                                <motion.div
                                                    key={n}
                                                    className="aspect-square rounded-lg bg-white/[0.04] border border-white/[0.06]"
                                                    animate={{ opacity: [0.3, 0.6, 0.3] }}
                                                    transition={{ duration: 2, repeat: Infinity, delay: n * 0.3 }}
                                                />
                                            ))}
                                        </div>
                                    </div>
                                    {/* Cursor animation */}
                                    <motion.div
                                        className="absolute"
                                        animate={{
                                            left: ['30%', '60%', '45%', '70%', '30%'],
                                            top: ['40%', '55%', '70%', '45%', '40%'],
                                        }}
                                        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
                                    >
                                        <MousePointer2 size={14} className="text-violet-400 drop-shadow-[0_0_6px_rgba(139,92,246,0.8)]" />
                                    </motion.div>
                                </motion.div>
                            </div>
                        </BrowserMockup>
                    </motion.div>

                    {/* Stat pills below hero */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.8, duration: 0.8 }}
                        className="flex flex-wrap justify-center gap-3 sm:gap-4 mt-8 sm:mt-10"
                    >
                        {[
                            { icon: Zap, val: '+180%', label: 'Conversion Lift' },
                            { icon: Clock, val: '<1.5s', label: 'Page Load' },
                            { icon: Globe, val: '$8.6K', label: 'Monthly ROI' },
                        ].map((stat, i) => (
                            <div key={i} className="flex items-center gap-3 px-4 py-2 sm:px-5 sm:py-3 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md">
                                <stat.icon size={14} className="text-violet-400" />
                                <span className="font-mono text-sm font-bold text-white">{stat.val}</span>
                                <span className="text-[10px] text-white/30 uppercase tracking-wider">{stat.label}</span>
                            </div>
                        ))}
                    </motion.div>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <div className="w-[1px] h-20 bg-gradient-to-b from-violet-500/0 via-violet-500 to-violet-500/0" />
                </motion.div>
            </section>

            {/* ── PROBLEM SECTION ──────────────────────────────────────── */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 sm:gap-16 items-center">
                        <div>
                            <span className="font-mono text-xs text-red-500 tracking-widest uppercase mb-4 block">
                                <ScrambleText text="System Diagnosis" />
                            </span>
                            <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white mb-8 leading-[1.1] tracking-tight">
                                Pretty websites <br />
                                don&apos;t pay <span className="text-red-500 italic">rent</span>.
                            </h2>
                            <p className="text-white/40 text-lg leading-relaxed mb-10">
                                68% bounce rate. 5-second load times. Zero conversion strategy.
                                Your website looks fine — but &quot;fine&quot; doesn&apos;t generate revenue.
                            </p>

                            <div className="space-y-3">
                                {[
                                    { label: 'Template Trap', val: 'Generic', color: 'text-red-400', desc: 'Same design as 10,000 other sites' },
                                    { label: 'Speed Crisis', val: '6s+', color: 'text-orange-400', desc: '53% leave after 3 seconds' },
                                    { label: 'Conversion Rate', val: '0.8%', color: 'text-red-500', desc: 'Industry avg is 2.3%' },
                                ].map((item, i) => (
                                    <motion.div
                                        key={i}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.1 }}
                                        className="flex items-center gap-4 p-4 rounded-xl border border-white/[0.06] bg-white/[0.02] hover:border-red-500/20 transition-colors group"
                                    >
                                        <X size={14} className="text-red-500/60 shrink-0" />
                                        <div className="flex-1">
                                            <div className="flex items-baseline justify-between">
                                                <span className="text-sm font-medium text-white/70">{item.label}</span>
                                                <span className={`font-mono text-lg font-bold ${item.color}`}>{item.val}</span>
                                            </div>
                                            <span className="text-[11px] text-white/25">{item.desc}</span>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Broken site mockup */}
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <BrowserMockup url="your-old-site.com">
                                <div className="p-8 min-h-[300px] relative">
                                    {/* Loading spinner */}
                                    <div className="absolute top-0 left-0 w-full h-1 overflow-hidden">
                                        <motion.div
                                            className="h-full bg-red-500"
                                            animate={{ width: ['0%', '60%', '62%', '63%', '62%'] }}
                                            transition={{ duration: 4, repeat: Infinity }}
                                        />
                                    </div>
                                    <div className="flex flex-col items-center justify-center min-h-[260px] gap-4 text-center">
                                        <motion.div
                                            className="w-8 h-8 border-2 border-white/10 border-t-red-500/60 rounded-full"
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                        />
                                        <div className="font-mono text-xs text-white/20">Loading... 6.2s</div>
                                        <div className="space-y-2 w-full max-w-[200px]">
                                            {[1, 2, 3].map((n) => (
                                                <div key={n} className="h-2 bg-white/[0.04] rounded-full animate-pulse" style={{ width: `${100 - n * 20}%` }} />
                                            ))}
                                        </div>
                                        <div className="mt-4 px-4 py-2 rounded bg-white/[0.03] border border-white/[0.06] text-[10px] font-mono text-red-400/50">
                                            ⚠ CLS: 0.42 · LCP: 6.2s · FID: 380ms
                                        </div>
                                    </div>
                                </div>
                            </BrowserMockup>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* ── PROCESS SECTION ─────────────────────────────────────── */}
            <section ref={processSectionRef} className="relative py-16 sm:py-32 px-4 sm:px-6 bg-black/50">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none" />

                <div className="max-w-5xl mx-auto relative z-10">
                    <div className="text-center mb-16">
                        <span className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-4 block">The Process</span>
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-bold text-white tracking-tighter">
                            FROM <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">ZERO</span> TO LAUNCH
                        </h2>
                    </div>

                    {/* Phase Selector Pills */}
                    <div className="flex justify-center gap-2 mb-12">
                        {PROCESS_STEPS.map((step, i) => (
                            <button
                                key={i}
                                onClick={() => { if (!phaseCycleComplete) setActivePhase(i); }}
                                className={`px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-widest transition-all duration-500 ${phaseCycleComplete || activePhase === i
                                    ? 'bg-violet-500/20 border border-violet-500/50 text-violet-300 shadow-[0_0_20px_rgba(139,92,246,0.2)]'
                                    : 'bg-white/[0.03] border border-white/[0.08] text-white/30 hover:text-white/50'
                                    }`}
                            >
                                Phase {step.phase}
                            </button>
                        ))}
                    </div>

                    {/* ── CYCLING MODE: show one at a time ── */}
                    {!phaseCycleComplete && (
                        <AnimatePresence mode="wait">
                            <motion.div
                                key={activePhase}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, y: -20 }}
                                transition={{ duration: 0.5 }}
                                className="max-w-3xl mx-auto"
                            >
                                <div className="p-8 md:p-12 rounded-3xl bg-white/[0.03] border border-white/[0.08] backdrop-blur-md relative overflow-hidden">
                                    <div className="absolute inset-0 bg-violet-500/[0.03] blur-3xl" />
                                    <div className="relative z-10 flex flex-col md:flex-row items-start gap-8">
                                        {PROCESS_STEPS[activePhase] && (
                                            <>
                                                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-violet-500/10 border border-violet-500/20 flex items-center justify-center">
                                                    {React.createElement(PROCESS_STEPS[activePhase].icon, {
                                                        size: 28,
                                                        className: 'text-violet-400',
                                                    })}
                                                </div>
                                                <div className="flex-1">
                                                    <span className="font-mono text-[10px] text-violet-400/60 uppercase tracking-widest block mb-1">
                                                        {PROCESS_STEPS[activePhase].subtitle}
                                                    </span>
                                                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                                                        {PROCESS_STEPS[activePhase].title}
                                                    </h3>
                                                    <p className="text-white/45 leading-relaxed mb-6">
                                                        {PROCESS_STEPS[activePhase].description}
                                                    </p>
                                                    <div className="flex flex-wrap gap-2">
                                                        {PROCESS_STEPS[activePhase].tools.map((tool, j) => (
                                                            <span key={j} className="px-3 py-1 rounded-full bg-white/[0.05] border border-white/[0.08] text-[10px] font-mono text-white/40 uppercase tracking-wider">
                                                                {tool}
                                                            </span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </>
                                        )}
                                    </div>
                                    {/* Progress bar */}
                                    <div className="mt-8 h-px bg-white/[0.06] rounded-full overflow-hidden">
                                        <motion.div
                                            className="h-full bg-gradient-to-r from-violet-500 to-cyan-400"
                                            initial={{ width: '0%' }}
                                            animate={{ width: '100%' }}
                                            transition={{ duration: 4, ease: 'linear' }}
                                            key={activePhase}
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        </AnimatePresence>
                    )}

                    {/* ── COMPLETED MODE: all 3 cards burst in ── */}
                    {phaseCycleComplete && (
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                            {PROCESS_STEPS.map((step, i) => (
                                <motion.div
                                    key={step.phase}
                                    initial={{ opacity: 0, scale: 0.5, y: 50, rotateX: 25 }}
                                    animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
                                    transition={{
                                        delay: i * 0.15,
                                        duration: 0.8,
                                        type: 'spring',
                                        stiffness: 130,
                                        damping: 14,
                                    }}
                                    className="group relative"
                                >
                                    {/* Animated gradient border */}
                                    <div className="absolute -inset-[1px] rounded-2xl overflow-hidden opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                        <motion.div
                                            className={`absolute bg-gradient-to-r ${step.color}`}
                                            animate={{ rotate: 360 }}
                                            transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                                            style={{ width: '200%', height: '200%', left: '-50%', top: '-50%' }}
                                        />
                                    </div>

                                    <div className="relative rounded-2xl bg-[#0a0a1a] h-full overflow-hidden transition-all duration-500 group-hover:shadow-[0_0_50px_rgba(139,92,246,0.15)]">
                                        {/* Scan line */}
                                        <motion.div
                                            className="absolute inset-x-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"
                                            animate={{ top: ['-2%', '102%'] }}
                                            transition={{ duration: 2.8, repeat: Infinity, ease: 'linear', delay: i * 0.5 }}
                                        />
                                        {/* BG gradient wash */}
                                        <div className={`absolute inset-0 bg-gradient-to-br ${step.color} opacity-[0.03] group-hover:opacity-[0.08] transition-opacity duration-700`} />

                                        <div className="relative z-10 p-6 flex flex-col gap-4">
                                            {/* Header: Phase + Duration + Icon */}
                                            <div className="flex items-center justify-between">
                                                <div className="flex items-center gap-3">
                                                    <div className="p-2.5 bg-white/[0.05] rounded-xl border border-white/10 group-hover:border-white/25 group-hover:bg-white/[0.08] transition-all duration-500">
                                                        <step.icon size={18} className="text-white/60 group-hover:text-white transition-colors duration-500" />
                                                    </div>
                                                    <div>
                                                        <h3 className="text-base font-bold text-white tracking-tight">{step.title}</h3>
                                                        <span className="font-mono text-[9px] text-white/20 uppercase tracking-widest">Phase {step.phase}</span>
                                                    </div>
                                                </div>
                                                <span className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] font-mono text-[9px] text-white/30 uppercase tracking-wider">
                                                    {step.duration}
                                                </span>
                                            </div>

                                            {/* Central Metric */}
                                            <div className="relative py-6 flex flex-col items-center justify-center text-center border-y border-white/[0.05] group-hover:border-white/[0.1] transition-colors duration-500">
                                                <div className={`absolute inset-0 bg-gradient-to-r ${step.color} opacity-0 group-hover:opacity-[0.04] blur-2xl transition-opacity duration-500`} />
                                                <motion.div
                                                    className="text-4xl font-mono font-black text-white/90 mb-1 relative"
                                                    initial={{ scale: 0.6, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    transition={{ delay: 0.4 + i * 0.15, type: 'spring', stiffness: 200 }}
                                                >
                                                    {step.metric}
                                                    <div className={`absolute -inset-3 bg-gradient-to-r ${step.color} blur-xl opacity-0 group-hover:opacity-25 transition-opacity duration-500 -z-10`} />
                                                </motion.div>
                                                <span className="text-[9px] font-mono text-white/25 uppercase tracking-[0.2em]">{step.metricLabel}</span>
                                            </div>

                                            {/* Subtitle + Description */}
                                            <div>
                                                <span className="font-mono text-[9px] text-violet-400/50 uppercase tracking-widest block mb-1.5">
                                                    {step.subtitle}
                                                </span>
                                                <p className="text-white/35 text-sm leading-relaxed group-hover:text-white/55 transition-colors duration-500">
                                                    {step.description}
                                                </p>
                                            </div>

                                            {/* Tool Tags */}
                                            <div className="flex flex-wrap gap-1.5">
                                                {step.tools.map((tool, j) => (
                                                    <span key={j} className="px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.06] text-[9px] font-mono text-white/30 uppercase tracking-wider group-hover:border-violet-500/20 transition-colors">
                                                        {tool}
                                                    </span>
                                                ))}
                                            </div>

                                            {/* Status Bar */}
                                            <div className="flex items-center justify-between pt-3 border-t border-white/[0.04]">
                                                <div className="flex items-center gap-2">
                                                    <span className={`w-1.5 h-1.5 rounded-full ${step.statusColor} animate-pulse`} />
                                                    <span className="font-mono text-[9px] text-white/25 uppercase">Complete</span>
                                                </div>
                                                <div className="flex items-end gap-[1px] h-3">
                                                    {[...Array(6)].map((_, k) => (
                                                        <motion.div
                                                            key={k}
                                                            className={`w-[2px] rounded-full ${step.statusColor}`}
                                                            animate={{ height: ['15%', '100%', '30%', '85%', '15%'] }}
                                                            transition={{
                                                                duration: 0.8,
                                                                repeat: Infinity,
                                                                repeatType: 'mirror',
                                                                delay: i * 0.2 + k * 0.06,
                                                                ease: 'easeInOut',
                                                            }}
                                                        />
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* ── CAPABILITIES ────────────────────────────────────────── */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="font-mono text-xs text-violet-400 tracking-widest uppercase mb-4 block">Capabilities</span>
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-bold text-white tracking-tighter">
                            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">TECH</span> STACK
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {CAPABILITIES.map((cap, i) => (
                            <CapabilityCard key={cap.title} cap={cap} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* ── RESULTS ─────────────────────────────────────────────── */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="p-[1px] rounded-3xl bg-gradient-to-r from-violet-500 via-indigo-500 to-cyan-500">
                        <div className="bg-[#050510] rounded-[23px] overflow-hidden relative">
                            <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.04] mix-blend-overlay" />

                            <div className="p-5 sm:p-8 md:p-16 relative z-10">
                                <div className="text-center mb-12">
                                    <span className="font-mono text-xs text-violet-400/60 uppercase tracking-widest block mb-4">Real Numbers</span>
                                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-bold text-white tracking-tighter">
                                        BEFORE → <span className="italic font-serif text-violet-400">AFTER</span>
                                    </h2>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    {RESULTS_DATA.map((row, i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ opacity: 0, y: 15 }}
                                            whileInView={{ opacity: 1, y: 0 }}
                                            viewport={{ once: true }}
                                            transition={{ delay: i * 0.1 }}
                                            className="group p-6 rounded-2xl bg-white/[0.03] border border-white/[0.06] hover:border-violet-500/30 transition-all duration-500"
                                        >
                                            <div className="flex items-center justify-between mb-4">
                                                <span className="text-sm font-medium text-white/60">{row.metric}</span>
                                                <span className="font-mono text-xs font-bold text-emerald-400 bg-emerald-400/10 px-2 py-0.5 rounded-full">{row.improvement}</span>
                                            </div>
                                            <div className="flex items-center gap-4">
                                                <div className="flex-1 text-center">
                                                    <div className="font-mono text-lg text-white/25 line-through decoration-red-500/40">{row.before}</div>
                                                    <div className="text-[9px] text-white/15 uppercase tracking-wider mt-1">Before</div>
                                                </div>
                                                <ArrowRight size={14} className="text-violet-500/40" />
                                                <div className="flex-1 text-center">
                                                    <div className="font-mono text-xl font-bold text-violet-400">{row.after}</div>
                                                    <div className="text-[9px] text-violet-400/40 uppercase tracking-wider mt-1">After</div>
                                                </div>
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ─────────────────────────────────────────────────── */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6 overflow-hidden">
                <div className="absolute inset-0 bg-violet-600/[0.06] blur-[100px]" />

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.85]">
                        YOUR WEBSITE <br />
                        SHOULD <span className="text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-cyan-400">SELL</span>.
                    </h2>
                    <p className="text-xl text-white/40 mb-12 max-w-2xl mx-auto">
                        Get a free conversion audit. We&apos;ll show you exactly what&apos;s costing you leads — and how to fix it.
                    </p>

                    <motion.button
                        onClick={() => window.location.href = '/contact'}
                        className="group relative px-8 sm:px-12 py-4 sm:py-6 bg-white text-black font-black text-xl tracking-widest uppercase overflow-hidden rounded-full"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.98 }}
                    >
                        <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-indigo-500 translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />
                        <span className="relative group-hover:text-white transition-colors z-10 flex items-center gap-3">
                            Free Site Audit <Sparkles size={18} />
                        </span>
                    </motion.button>

                    <div className="mt-10 flex flex-wrap justify-center gap-6 text-white/25 text-xs font-mono uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                            <Shield size={12} /> No commitment
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={12} /> 30-min session
                        </div>
                        <div className="flex items-center gap-2">
                            <Monitor size={12} /> Custom action plan
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQ ─────────────────────────────────────────────────── */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/[0.06]">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-12">
                        <span className="font-mono text-xs text-violet-400/60 uppercase tracking-widest block mb-4">FAQ</span>
                        <h2 className="text-3xl font-bold text-white">Common Questions</h2>
                    </div>
                    <div className="space-y-3">
                        {FAQS.map((faq, i) => (
                            <div key={i} className="border border-white/[0.08] rounded-xl overflow-hidden bg-white/[0.02] hover:border-white/[0.15] transition-colors">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-5 text-left"
                                >
                                    <span className="font-medium text-white/80 text-sm">{faq.q}</span>
                                    <ChevronDown className={`text-white/30 transition-transform duration-300 shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`} size={18} />
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            transition={{ duration: 0.3 }}
                                            className="overflow-hidden"
                                        >
                                            <p className="px-5 pb-5 text-white/40 leading-relaxed text-sm">{faq.a}</p>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
