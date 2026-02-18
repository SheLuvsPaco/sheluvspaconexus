'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import {
    Network,
    Workflow,
    Database,
    ArrowRight,
    ChevronDown,
    Clock,
    Shield,
    Zap,
    AlertTriangle,
    CheckCircle2,
    Code2,
    Activity,
    Cpu,
    Cable,
    BarChart3,
    Bell,
} from 'lucide-react';

/* ══════════════════════════════════════════════════════════════════════════
   DATA
   ══════════════════════════════════════════════════════════════════════════ */

const SYSTEM_NODES = [
    { id: 'crm', label: 'CRM', icon: Database, x: 15, y: 20 },
    { id: 'dash', label: 'Dashboard', icon: BarChart3, x: 75, y: 15 },
    { id: 'alerts', label: 'Alerts', icon: Bell, x: 85, y: 55 },
    { id: 'pipeline', label: 'Pipeline', icon: Workflow, x: 50, y: 75 },
    { id: 'api', label: 'API Layer', icon: Cable, x: 10, y: 65 },
    { id: 'core', label: 'SheLuvsPaco', icon: Cpu, x: 48, y: 42 },
];

const SYSTEM_CONNECTIONS = [
    [0, 5], [1, 5], [2, 5], [3, 5], [4, 5], // all connect to core
    [0, 4], [1, 2], [3, 4],
];

const ERROR_LOGS = [
    {
        timestamp: '09:14:23',
        level: 'CRITICAL',
        source: 'zapier-webhook-47',
        message: 'Your automation broke. Customer data got lost between your CRM and your billing tool. Nobody noticed for 6 hours.',
        trace: 'ERR_CHAIN_BREAK > timeout after 30000ms > retry 3/3 failed',
    },
    {
        timestamp: '09:22:07',
        level: 'ERROR',
        source: 'manual-data-entry',
        message: 'Same client was added twice. Your spreadsheet and your CRM have different info. Someone has to fix it by hand. Again.',
        trace: 'CONFLICT > sheet_row_142 ≠ crm_contact_891 > manual_merge_required',
    },
    {
        timestamp: '09:41:55',
        level: 'WARNING',
        source: 'ops-dashboard',
        message: 'Your revenue numbers are 3 days old. Someone still needs to export a CSV from one tool and paste it into another.',
        trace: 'STALE_DATA > last_sync: 72h ago > source: manual_csv > no_api_available',
    },
];

const PIPELINE_STEPS = [
    {
        num: '01',
        title: 'Workflow Audit',
        desc: 'We look at how your business runs right now. We find every task that a computer should be doing instead of a person.',
        duration: 'Day 1',
        icon: Activity,
        numColor: 'text-amber-400',
    },
    {
        num: '02',
        title: 'System Architecture',
        desc: 'We draw up the full blueprint. You see exactly what we\'re going to build and how it all connects. You approve it before we start.',
        duration: 'Day 2',
        icon: Network,
        numColor: 'text-orange-400',
    },
    {
        num: '03',
        title: 'Custom Development',
        desc: 'We build your system from scratch. Dashboards, alerts, pipelines, integrations — everything your business needs, nothing it doesn\'t.',
        duration: 'Day 3-5',
        icon: Code2,
        numColor: 'text-cyan-400',
    },
    {
        num: '04',
        title: 'Launch & Iterate',
        desc: 'We turn it on, train your team, and watch the numbers. If something can work better, we make it better. Simple as that.',
        duration: 'Day 6+',
        icon: Zap,
        numColor: 'text-emerald-400',
    },
];

const CAPABILITY_MODULES = [
    {
        title: 'CRM Integration',
        tagline: 'Your CRM talks to everything.',
        desc: 'Every lead, every deal, every contact — synced across all your tools in real time. No more copy-pasting between tabs.',
        icon: Database,
        metric: '2-way',
        metricSuffix: 'sync',
        gradient: 'from-amber-500 via-orange-500 to-red-500',
        glowColor: 'rgba(245,158,11,0.2)',
        barColor: 'bg-amber-400',
    },
    {
        title: 'Smart Dashboards',
        tagline: 'See everything. In real time.',
        desc: 'Revenue, leads, team performance — one screen, always up to date. No more waiting for someone to update a spreadsheet.',
        icon: BarChart3,
        metric: 'Live',
        metricSuffix: 'data',
        gradient: 'from-cyan-400 via-blue-500 to-violet-500',
        glowColor: 'rgba(6,182,212,0.2)',
        barColor: 'bg-cyan-400',
    },
    {
        title: 'Auto-Pipelines',
        tagline: 'Work flows. You don\'t have to.',
        desc: 'Multi-step workflows that handle approvals, follow-ups, escalations, and routing — automatically, 24/7.',
        icon: Workflow,
        metric: '50+',
        metricSuffix: 'steps',
        gradient: 'from-emerald-400 via-teal-500 to-cyan-500',
        glowColor: 'rgba(16,185,129,0.2)',
        barColor: 'bg-emerald-400',
    },
    {
        title: 'Alert Engine',
        tagline: 'The right person knows instantly.',
        desc: 'Slack, email, SMS, push — the right alert hits the right person at the right time. No more missed messages.',
        icon: Bell,
        metric: '4',
        metricSuffix: 'channels',
        gradient: 'from-violet-500 via-purple-500 to-pink-500',
        glowColor: 'rgba(139,92,246,0.2)',
        barColor: 'bg-violet-400',
    },
];

const IMPACT_NUMBERS = [
    { label: 'Less Manual Work', value: 90, suffix: '%', before: 'Before: 50+ tasks done by hand, every single day' },
    { label: 'Fewer Tools Needed', value: 93, suffix: '%', before: 'Before: 12 different tools that don\'t talk to each other' },
    { label: 'Fewer Data Errors', value: 99, suffix: '%', before: 'Before: Mistakes in your data every single week' },
    { label: 'Faster Onboarding', value: 97, suffix: '%', before: 'Before: 3-5 days to onboard one new client' },
];

const FAQS = [
    { q: 'What kind of systems do you build?', a: 'Everything from lead intake pipelines and client onboarding systems to internal operations dashboards, multi-location management tools, and AI-powered reporting engines. If it involves business logic and data, we build it.' },
    { q: 'How long does a custom system take?', a: 'Depends on complexity. Simple integrations: 2-3 weeks. Full operational systems: 4-8 weeks. We scope everything upfront so there are no surprises.' },
    { q: 'Can you work with our existing tools?', a: "That's the point. We don't rip and replace. We connect what you already use into a unified system that actually works together." },
    { q: 'What if our processes change?', a: 'Systems are built to be modular. Adding new workflows, changing logic, or connecting new tools is straightforward. We offer ongoing support packages for exactly this.' },
    { q: 'How much does a custom system cost?', a: "Every system is scoped individually. We'll give you a detailed proposal after the workflow audit — no guessing, no surprises. The audit itself is free." },
    { q: 'Do we own the system?', a: 'Yes. Everything we build is yours. Full code ownership, documentation, and handover included.' },
];

/* ══════════════════════════════════════════════════════════════════════════
   ANIMATED SVG NODE GRAPH
   ══════════════════════════════════════════════════════════════════════════ */

function SystemDiagram() {
    const ref = useRef<HTMLDivElement>(null);
    const isInView = useInView(ref, { once: true });
    const [activeNode, setActiveNode] = useState<number | null>(null);

    return (
        <div ref={ref} className="relative w-full aspect-square max-w-[420px] mx-auto">
            {/* Connection lines */}
            <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" fill="none">
                {SYSTEM_CONNECTIONS.map((conn, i) => {
                    const from = conn[0];
                    const to = conn[1];
                    if (from === undefined || to === undefined) return null;
                    const a = SYSTEM_NODES[from];
                    const b = SYSTEM_NODES[to];
                    if (!a || !b) return null;
                    const isToCore = to === 5;
                    return (
                        <motion.line
                            key={i}
                            x1={a.x} y1={a.y} x2={b.x} y2={b.y}
                            stroke={isToCore ? 'rgba(245,158,11,0.3)' : 'rgba(255,255,255,0.06)'}
                            strokeWidth={isToCore ? 0.4 : 0.25}
                            strokeDasharray={isToCore ? undefined : '2 2'}
                            initial={{ pathLength: 0, opacity: 0 }}
                            animate={isInView ? { pathLength: 1, opacity: 1 } : {}}
                            transition={{ duration: 1.2, delay: 0.3 + i * 0.1, ease: 'easeOut' }}
                        />
                    );
                })}
                {/* Animated particles along core connections */}
                {isInView && SYSTEM_CONNECTIONS.filter((c) => c[1] === 5).map((conn, i) => {
                    const fromIdx = conn[0];
                    if (fromIdx === undefined) return null;
                    const a = SYSTEM_NODES[fromIdx];
                    const b = SYSTEM_NODES[5];
                    if (!a || !b) return null;
                    return (
                        <motion.circle
                            key={`p-${i}`}
                            r={0.8}
                            fill="rgba(245,158,11,0.7)"
                            initial={{ cx: a.x, cy: a.y }}
                            animate={{ cx: [a.x, b.x, a.x], cy: [a.y, b.y, a.y] }}
                            transition={{ duration: 3 + i * 0.5, repeat: Infinity, ease: 'easeInOut', delay: 1.5 + i * 0.3 }}
                        />
                    );
                })}
            </svg>

            {/* Nodes */}
            {SYSTEM_NODES.map((node, i) => {
                const isCore = i === 5;
                return (
                    <motion.div
                        key={node.id}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-10"
                        style={{ left: `${node.x}%`, top: `${node.y}%` }}
                        initial={{ scale: 0, opacity: 0 }}
                        animate={isInView ? { scale: 1, opacity: 1 } : {}}
                        transition={{ delay: 0.5 + i * 0.12, type: 'spring', stiffness: 180, damping: 14 }}
                        onMouseEnter={() => setActiveNode(i)}
                        onMouseLeave={() => setActiveNode(null)}
                    >
                        <div className={`
                            flex flex-col items-center gap-1 cursor-pointer transition-all duration-300
                            ${activeNode === i ? 'scale-110' : ''}
                        `}>
                            <div className={`
                                flex items-center justify-center rounded-xl backdrop-blur-md border transition-all duration-500
                                ${isCore
                                    ? 'w-14 h-14 bg-amber-500/20 border-amber-500/40 shadow-[0_0_40px_rgba(245,158,11,0.25)]'
                                    : `w-10 h-10 bg-white/[0.06] border-white/[0.12] ${activeNode === i ? 'border-amber-500/40 bg-amber-500/10 shadow-[0_0_25px_rgba(245,158,11,0.15)]' : ''}`
                                }
                            `}>
                                <node.icon size={isCore ? 22 : 14} className={`${isCore ? 'text-amber-400' : activeNode === i ? 'text-amber-300' : 'text-white/40'} transition-colors duration-300`} />
                            </div>
                            <span className={`font-mono text-[8px] uppercase tracking-wider transition-colors duration-300 ${isCore ? 'text-amber-400 font-bold text-[10px]' : activeNode === i ? 'text-white/70' : 'text-white/25'
                                }`}>{node.label}</span>
                        </div>
                    </motion.div>
                );
            })}
        </div>
    );
}

/* ══════════════════════════════════════════════════════════════════════════
   ANIMATED COUNTER
   ══════════════════════════════════════════════════════════════════════════ */

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
    const ref = useRef<HTMLSpanElement>(null);
    const isInView = useInView(ref, { once: true });
    const motionVal = useMotionValue(0);
    const springVal = useSpring(motionVal, { stiffness: 50, damping: 20, duration: 2000 });
    const [display, setDisplay] = useState(0);

    useEffect(() => {
        if (isInView) motionVal.set(value);
    }, [isInView, motionVal, value]);

    useEffect(() => {
        const unsub = springVal.on('change', (v) => setDisplay(Math.round(v)));
        return unsub;
    }, [springVal]);

    return <span ref={ref}>{display}{suffix}</span>;
}

/* ══════════════════════════════════════════════════════════════════════════
   MAIN PAGE
   ══════════════════════════════════════════════════════════════════════════ */

export default function CustomSystemsPage() {
    const [openFaq, setOpenFaq] = useState<number | null>(null);
    const [activePipeline, setActivePipeline] = useState(-1);
    const [pipelineStarted, setPipelineStarted] = useState(false);

    const pipelineRef = useRef<HTMLDivElement>(null);
    const isPipelineInView = useInView(pipelineRef, { once: true, margin: '-20%' });

    // Pipeline auto-advance
    useEffect(() => {
        if (isPipelineInView && !pipelineStarted) setPipelineStarted(true);
    }, [isPipelineInView, pipelineStarted]);

    useEffect(() => {
        if (!pipelineStarted) return;
        if (activePipeline >= PIPELINE_STEPS.length - 1) return;
        const timer = setTimeout(() => {
            setActivePipeline((p) => p + 1);
        }, activePipeline === -1 ? 500 : 2500);
        return () => clearTimeout(timer);
    }, [activePipeline, pipelineStarted]);

    return (
        <main className="relative min-h-screen bg-[#030014] overflow-hidden selection:bg-amber-500/30">
            {/* ── AMBIENT ────────────────────────────────────────────── */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[10%] w-[800px] h-[800px] bg-amber-600/[0.06] blur-[180px] rounded-full" />
                <div className="absolute bottom-[-10%] left-[5%] w-[600px] h-[600px] bg-orange-600/[0.05] blur-[150px] rounded-full" />
                <div className="absolute top-[50%] left-[40%] w-[400px] h-[400px] bg-cyan-600/[0.03] blur-[120px] rounded-full" />
            </div>

            {/* ══════════════════════════════════════════════════════════
                HERO — Split Layout with System Diagram
               ══════════════════════════════════════════════════════════ */}
            <section className="relative min-h-screen flex items-center overflow-hidden px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20">
                <div className="w-full max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-center relative z-10">
                    {/* Left — Typography */}
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.7 }}
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-amber-500/30 bg-amber-500/10 backdrop-blur-md mb-8">
                                <span className="relative flex h-2 w-2">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                                    <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500" />
                                </span>
                                <span className="font-mono text-xs text-amber-300 tracking-widest uppercase">Custom Systems</span>
                            </div>
                        </motion.div>

                        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white leading-[0.9] mb-6">
                            <span className="block overflow-hidden">
                                <motion.span
                                    initial={{ y: '110%' }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                                    className="block"
                                >
                                    YOUR
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden">
                                <motion.span
                                    initial={{ y: '110%' }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.9, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                                    className="block"
                                >
                                    BUSINESS.
                                </motion.span>
                            </span>
                            <span className="block overflow-hidden">
                                <motion.span
                                    initial={{ y: '110%' }}
                                    animate={{ y: 0 }}
                                    transition={{ duration: 0.9, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
                                    className="block text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-red-400"
                                >
                                    YOUR SYSTEM.
                                </motion.span>
                            </span>
                        </h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5, duration: 0.7 }}
                            className="text-lg text-white/40 leading-relaxed max-w-lg mb-8"
                        >
                            We architect automation systems around your exact workflows.
                            Every integration, every pipeline, every dashboard — engineered for your operation.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.65, duration: 0.6 }}
                            className="flex flex-wrap gap-4"
                        >
                            <button
                                onClick={() => window.location.href = '/contact'}
                                className="group relative px-8 py-4 bg-amber-500 text-black font-bold rounded-full overflow-hidden transition-all duration-300 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)]"
                            >
                                <span className="relative z-10 flex items-center gap-2">
                                    Discuss Your System <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                </span>
                            </button>
                            <button className="px-8 py-4 text-white/50 hover:text-white/80 font-medium transition-colors flex items-center gap-2">
                                See What We Build <ArrowRight size={14} />
                            </button>
                        </motion.div>
                    </div>

                    {/* Right — Animated System Diagram */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="relative"
                    >
                        <div className="absolute inset-0 bg-amber-500/[0.03] rounded-3xl blur-3xl" />
                        <div className="relative rounded-3xl border border-white/[0.06] bg-white/[0.02] backdrop-blur-sm p-6 overflow-hidden">
                            {/* Grid background */}
                            <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:2rem_2rem] pointer-events-none" />
                            {/* Header bar */}
                            <div className="flex items-center justify-between mb-4 relative z-10">
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
                                    <span className="font-mono text-[10px] text-white/30 uppercase tracking-widest">System Architecture — Live</span>
                                </div>
                                <span className="font-mono text-[10px] text-amber-400/50">6 nodes • 8 connections</span>
                            </div>
                            <SystemDiagram />
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                PROBLEM — Error Log Style
               ══════════════════════════════════════════════════════════ */}
            <section className="relative py-16 sm:py-28 px-4 sm:px-6 border-y border-white/[0.04]">
                <div className="max-w-4xl mx-auto relative z-10">
                    {/* Header */}
                    <div className="flex items-center gap-3 mb-3">
                        <AlertTriangle size={16} className="text-red-400" />
                        <span className="font-mono text-xs text-red-400 tracking-widest uppercase">System Diagnostic — 3 Critical Issues</span>
                    </div>
                    <h2 className="text-3xl sm:text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
                        Your ops are <span className="text-red-400">bleeding.</span>
                    </h2>
                    <p className="text-white/30 text-sm mb-12 max-w-xl">
                        These aren&apos;t hypotheticals. These are the exact errors we find in every business still running on duct-tape automation.
                    </p>

                    {/* Error log entries */}
                    <div className="space-y-3">
                        {ERROR_LOGS.map((log, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -30 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15, duration: 0.5 }}
                                className="group rounded-xl bg-[#0c0a12] border border-red-500/[0.08] hover:border-red-500/20 transition-all duration-500 overflow-hidden"
                            >
                                {/* Log header */}
                                <div className="flex items-center gap-3 px-5 py-3 border-b border-white/[0.04] bg-red-500/[0.02]">
                                    <div className="flex items-center gap-2">
                                        <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                                        <span className={`font-mono text-[10px] font-bold uppercase tracking-wider ${log.level === 'CRITICAL' ? 'text-red-400' : log.level === 'ERROR' ? 'text-orange-400' : 'text-yellow-400'
                                            }`}>
                                            {log.level}
                                        </span>
                                    </div>
                                    <span className="font-mono text-[10px] text-white/15">{log.timestamp}</span>
                                    <span className="font-mono text-[10px] text-white/10 ml-auto">{log.source}</span>
                                </div>
                                {/* Log body */}
                                <div className="px-5 py-4">
                                    <p className="text-white/60 text-sm leading-relaxed mb-2 group-hover:text-white/80 transition-colors">
                                        {log.message}
                                    </p>
                                    <code className="font-mono text-[10px] text-red-400/30 group-hover:text-red-400/50 transition-colors block">
                                        {log.trace}
                                    </code>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Stack trace footer */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 }}
                        className="mt-6 flex items-center justify-between px-4 py-3 rounded-lg bg-amber-500/[0.04] border border-amber-500/10"
                    >
                        <span className="font-mono text-xs text-amber-400/60">
                            diagnosis: These problems don&apos;t scale. They compound.
                        </span>
                        <span className="font-mono text-xs text-amber-400 flex items-center gap-1">
                            <CheckCircle2 size={12} /> Solution available
                        </span>
                    </motion.div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                PROCESS — Vertical Pipeline with Flowing Line
               ══════════════════════════════════════════════════════════ */}
            <section ref={pipelineRef} className="relative py-16 sm:py-32 px-4 sm:px-6">
                <div className="max-w-3xl mx-auto relative z-10">
                    <div className="text-center mb-20">
                        <span className="font-mono text-xs text-amber-400 tracking-widest uppercase mb-4 block">How We Build</span>
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-black text-white tracking-tighter">
                            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-orange-400">PIPELINE</span>
                        </h2>
                    </div>

                    <div className="relative">
                        {/* Vertical line */}
                        <div className="absolute left-8 top-0 bottom-0 w-px bg-white/[0.04]" />
                        {/* Filled portion */}
                        <motion.div
                            className="absolute left-8 top-0 w-px bg-gradient-to-b from-amber-500 to-cyan-400"
                            initial={{ height: '0%' }}
                            animate={{ height: activePipeline >= 0 ? `${((activePipeline + 1) / PIPELINE_STEPS.length) * 100}%` : '0%' }}
                            transition={{ duration: 1, ease: 'easeOut' }}
                        />

                        {/* Steps */}
                        {PIPELINE_STEPS.map((step, i) => {
                            const isActive = i <= activePipeline;
                            return (
                                <div key={i} className="relative pl-20 pb-16 last:pb-0">
                                    {/* Node dot */}
                                    <div className="absolute left-[25px] top-1 z-10">
                                        <motion.div
                                            className={`w-[14px] h-[14px] rounded-full border-2 transition-all duration-500 ${isActive
                                                ? 'bg-amber-500 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.5)]'
                                                : 'bg-[#030014] border-white/10'
                                                }`}
                                            animate={isActive ? { scale: [1, 1.3, 1] } : {}}
                                            transition={{ duration: 0.5 }}
                                        />
                                    </div>

                                    {/* Content */}
                                    <motion.div
                                        initial={{ opacity: 0.3 }}
                                        animate={{ opacity: isActive ? 1 : 0.3 }}
                                        transition={{ duration: 0.6 }}
                                    >
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className={`font-mono text-xs tracking-wider uppercase transition-colors duration-500 ${isActive ? 'text-amber-400' : 'text-white/15'
                                                }`}>{step.duration}</span>
                                        </div>
                                        <h3 className={`text-2xl font-bold tracking-tight mb-2 transition-colors duration-500 ${isActive ? 'text-white' : 'text-white/20'
                                            }`}>
                                            <span className={`font-mono mr-2 transition-colors duration-500 ${isActive ? step.numColor : 'text-white/10'}`}>{step.num}</span>
                                            {step.title}
                                        </h3>
                                        <p className={`text-sm leading-relaxed max-w-md transition-colors duration-500 ${isActive ? 'text-white/50' : 'text-white/10'
                                            }`}>{step.desc}</p>
                                    </motion.div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                CAPABILITIES — Holographic Module Cards
               ══════════════════════════════════════════════════════════ */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6 bg-black/40">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="font-mono text-xs text-amber-400 tracking-widest uppercase mb-4 block">What We Build For You</span>
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-black text-white tracking-tighter">
                            YOUR <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-cyan-400">MODULES</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6">
                        {CAPABILITY_MODULES.map((mod, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.12, type: 'spring', stiffness: 100 }}
                                className="group relative"
                            >
                                {/* Outer animated gradient border */}
                                <div className="absolute -inset-[1px] rounded-3xl overflow-hidden">
                                    <motion.div
                                        className={`absolute bg-gradient-to-r ${mod.gradient} opacity-20 group-hover:opacity-60 transition-opacity duration-700`}
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
                                        style={{ width: '200%', height: '200%', left: '-50%', top: '-50%' }}
                                    />
                                </div>

                                <div className="relative rounded-3xl bg-[#08080f] overflow-hidden transition-all duration-700 group-hover:shadow-[0_0_80px_var(--glow)] " style={{ '--glow': mod.glowColor } as React.CSSProperties}>
                                    {/* Top gradient accent bar */}
                                    <div className={`h-[2px] bg-gradient-to-r ${mod.gradient}`} />

                                    {/* Content */}
                                    <div className="p-5 sm:p-8 md:p-10">
                                        {/* Row 1: Icon + tagline + metric */}
                                        <div className="flex items-start justify-between mb-6">
                                            <div className="flex items-center gap-4">
                                                <div className={`p-3 rounded-2xl bg-gradient-to-br ${mod.gradient} bg-opacity-10`} style={{ background: `linear-gradient(135deg, ${mod.glowColor}, transparent)` }}>
                                                    <mod.icon size={22} className="text-white" />
                                                </div>
                                                <div>
                                                    <h3 className="text-xl font-bold text-white tracking-tight">{mod.title}</h3>
                                                    <span className="text-xs text-white/40 font-medium">{mod.tagline}</span>
                                                </div>
                                            </div>

                                            {/* Metric badge */}
                                            <div className="flex items-baseline gap-1 px-4 py-2 rounded-xl bg-white/[0.04] border border-white/[0.08] group-hover:border-white/[0.15] transition-colors">
                                                <span className="text-2xl font-black font-mono text-white">{mod.metric}</span>
                                                <span className="text-[10px] font-mono text-white/30 uppercase tracking-wider">{mod.metricSuffix}</span>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <p className="text-white/50 text-[15px] leading-relaxed mb-6 group-hover:text-white/70 transition-colors duration-500">
                                            {mod.desc}
                                        </p>

                                        {/* Bottom: animated waveform + status */}
                                        <div className="flex items-center justify-between pt-4 border-t border-white/[0.05]">
                                            {/* Waveform */}
                                            <div className="flex items-end gap-[3px] h-5">
                                                {[...Array(12)].map((_, k) => (
                                                    <motion.div
                                                        key={k}
                                                        className={`w-[3px] rounded-full ${mod.barColor} opacity-60 group-hover:opacity-100 transition-opacity`}
                                                        animate={{ height: ['15%', '90%', '35%', '75%', '20%', '100%', '15%'] }}
                                                        transition={{
                                                            duration: 1.2 + (k % 3) * 0.2,
                                                            repeat: Infinity,
                                                            repeatType: 'mirror',
                                                            delay: k * 0.05,
                                                            ease: 'easeInOut',
                                                        }}
                                                    />
                                                ))}
                                            </div>
                                            {/* Status */}
                                            <div className="flex items-center gap-2">
                                                <span className={`w-2 h-2 rounded-full ${mod.barColor} animate-pulse`} />
                                                <span className="font-mono text-[10px] text-white/30 uppercase tracking-wider">Module Ready</span>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                RESULTS — Giant Animated Counters
               ══════════════════════════════════════════════════════════ */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6">
                <div className="max-w-5xl mx-auto">
                    <div className="text-center mb-20">
                        <span className="font-mono text-xs text-emerald-400 tracking-widest uppercase mb-4 block">Impact</span>
                        <h2 className="text-3xl sm:text-4xl md:text-7xl font-black text-white tracking-tighter">
                            THE <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">NUMBERS</span>
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {IMPACT_NUMBERS.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="group p-8 rounded-2xl bg-[#0a0a14] border border-white/[0.06] hover:border-emerald-500/20 transition-all duration-500 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/[0.04] blur-[50px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                                <div className="relative z-10">
                                    <span className="text-sm font-semibold text-white/60 uppercase tracking-wide block mb-4">{item.label}</span>

                                    {/* Big Number */}
                                    <div className="flex items-baseline gap-2 mb-4">
                                        <span className="text-5xl sm:text-6xl md:text-7xl font-black text-white tracking-tighter font-mono">
                                            <AnimatedCounter value={item.value} suffix={item.suffix} />
                                        </span>
                                        <span className="font-mono text-xl text-emerald-400 font-bold">reduction</span>
                                    </div>

                                    {/* Before */}
                                    <p className="text-white/40 text-sm leading-relaxed">
                                        {item.before}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                CTA
               ══════════════════════════════════════════════════════════ */}
            <section className="relative py-16 sm:py-32 px-4 sm:px-6 overflow-hidden border-t border-white/[0.04]">
                <div className="absolute inset-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[900px] bg-amber-500/[0.04] blur-[200px] rounded-full" />
                </div>

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <motion.h2
                        initial={{ opacity: 0, y: 40 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter mb-8 leading-[0.9]"
                    >
                        STOP PATCHING.<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-cyan-400">
                            START BUILDING.
                        </span>
                    </motion.h2>

                    <motion.p
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-white/40 mb-12 max-w-2xl mx-auto leading-relaxed"
                    >
                        Book a free workflow audit. We&apos;ll map your current operations and
                        show you exactly what can be automated and what the ROI looks like.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.3 }}
                        className="flex flex-col sm:flex-row items-center justify-center gap-4"
                    >
                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="group relative px-10 py-5 bg-amber-500 text-black font-bold text-lg rounded-full transition-all duration-300 hover:shadow-[0_0_60px_rgba(245,158,11,0.4)] hover:scale-105"
                        >
                            <span className="flex items-center gap-3">
                                Book Your Free Audit
                                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                    </motion.div>

                    <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/20 text-xs font-mono uppercase tracking-widest">
                        <div className="flex items-center gap-2"><Shield size={14} /> Full IP Ownership</div>
                        <div className="flex items-center gap-2"><Clock size={14} /> 6-Week Turnaround</div>
                        <div className="flex items-center gap-2"><Zap size={14} /> Scalable Architecture</div>
                    </div>
                </div>
            </section>

            {/* ══════════════════════════════════════════════════════════
                FAQ
               ══════════════════════════════════════════════════════════ */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/[0.04]">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-white mb-12 text-center">Common Questions</h2>
                    <div className="space-y-3">
                        {FAQS.map((faq, i) => (
                            <div key={i} className="border border-white/[0.06] rounded-xl overflow-hidden bg-white/[0.01]">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-5 text-left hover:bg-white/[0.02] transition-colors"
                                >
                                    <span className="font-bold text-white/90 text-sm">{faq.q}</span>
                                    <ChevronDown className={`text-white/40 transition-transform duration-300 flex-shrink-0 ml-4 ${openFaq === i ? 'rotate-180' : ''}`} size={18} />
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{ height: openFaq === i ? 'auto' : 0 }}
                                    className="overflow-hidden"
                                >
                                    <p className="px-5 pb-5 text-white/45 leading-relaxed text-sm">{faq.a}</p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
