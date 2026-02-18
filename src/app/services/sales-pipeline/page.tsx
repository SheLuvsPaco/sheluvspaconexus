'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowRight,
    ChevronDown,
    Clock,
    Shield,
    Zap,
    MessageSquare,
    Calendar,
    BarChart3,
    X,
    Activity,
} from 'lucide-react';
import { AmbientGlow } from '@/components/ui/AmbientGlow';

const SALES_PIPELINE_BLOBS = [
    {
        color: 'var(--glow-cyan-primary)',
        size: '800px',
        initialX: '50%',
        initialY: '0%',
        blur: 120,
        opacity: 0.25,
        duration: 15,
        xDrift: [0, 50, -50, 0],
        yDrift: [0, 30, -30, 0],
    },
    {
        color: 'var(--glow-teal-deep)',
        size: '600px',
        initialX: '80%',
        initialY: '40%',
        blur: 100,
        opacity: 0.2,
        duration: 18,
        xDrift: [0, -40, 40, 0],
        yDrift: [0, 50, -50, 0],
    },
    {
        color: 'var(--glow-blue-mid)',
        size: '500px',
        initialX: '20%',
        initialY: '60%',
        blur: 80,
        opacity: 0.15,
        duration: 12,
        xDrift: [0, 60, -60, 0],
        yDrift: [0, -40, 40, 0],
    },
];

const PROBLEM_ITEMS = [
    {
        title: 'Ghost Leads',
        description:
            "You spend thousands on ads, but 78% of leads go cold within 5 minutes of filling out a form. No one follows up fast enough.",
        stat: '78%',
        icon: Activity,
    },
    {
        title: 'No-Show Epidemic',
        description:
            "30-50% of your booked appointments never show. That's half your calendar — and half your revenue — evaporating.",
        stat: '50%',
        icon: X,
    },
    {
        title: 'Manual Follow-Up Hell',
        description:
            "Your team is drowning in spreadsheets, sticky notes, and 'I'll call them back tomorrow.' Tomorrow never comes.",
        stat: '∞',
        icon: Clock,
    },
];

const HOW_IT_WORKS_STEPS = [
    {
        title: 'Lead Captured',
        description:
            'A new lead enters your system — form fill, ad click, referral. Doesn\'t matter the source.',
        icon: Zap,
    },
    {
        title: 'Instant AI Engagement',
        description:
            'Within 90 seconds, our AI contacts the lead via SMS, email, or voice. Qualifies them against your criteria in real-time.',
        icon: MessageSquare,
    },
    {
        title: 'Smart Scheduling',
        description:
            'Qualified leads are booked directly onto your calendar. Unqualified leads enter nurture sequences automatically.',
        icon: Calendar,
    },
    {
        title: 'Automated Follow-Up Engine',
        description:
            'Confirmations, reminders, and reactivation sequences run on autopilot. No-shows get re-engaged. Cold leads get warmed.',
        icon: Activity,
    },
];

const FEATURES = [
    {
        title: 'The Omni-Channel Hunter',
        description: 'Relentlessly pursues leads across SMS, Email, & Voice until they convert or opt-out. 90-second response time, guaranteed.',
        icon: Zap,
        accent: 'from-amber-400 to-orange-500',
    },
    {
        title: 'The Gatekeeper AI',
        description: 'Vets every inquiry against your strict criteria. Only high-value prospects make it to your calendar.',
        icon: Shield,
        accent: 'from-cyan-400 to-blue-500',
    },
    {
        title: 'The Truth Engine',
        description: 'Live ROI tracking and seamless bi-directional sync with your CRM. No more spreadsheets.',
        icon: BarChart3,
        accent: 'from-emerald-400 to-teal-500',
    },
];

const RESULTS_DATA = [
    { metric: 'Average lead response time', before: '4-6 hours', after: '< 2 minutes' },
    { metric: 'No-show rate', before: '35-50%', after: '12-18%' },
    { metric: 'Monthly booked calls', before: '40-60', after: '90-140' },
    { metric: 'Revenue from pipeline', before: 'Unpredictable', after: 'Predictable & growing' },
];

const FAQS = [
    {
        q: 'How quickly can you set up the Sales Pipeline system?',
        a: 'Most clients are live within 7-10 business days. We handle the entire setup, CRM integration, and sequence building.',
    },
    {
        q: 'Will this work with my existing CRM?',
        a: 'Yes. We integrate with HubSpot, Salesforce, GoHighLevel, Pipedrive, and most major CRMs. If yours isn\'t listed, we\'ll build a custom integration.',
    },
    {
        q: 'What happens if a lead isn\'t qualified?',
        a: 'They\'re automatically routed to a nurture sequence designed to warm them up. When they\'re ready, the system re-qualifies and books them.',
    },
    {
        q: 'Can I customize the qualification criteria?',
        a: 'Absolutely. You define what a qualified lead looks like — budget, timeline, decision-maker status, company size — and the AI follows your rules.',
    },
    {
        q: 'What\'s the ROI timeline?',
        a: 'Most clients see measurable ROI within the first 30 days. The average monthly ROI across our client base is $14,800.',
    },
];

export default function SalesPipelinePage() {
    // const { scrollYProgress } = useScroll();
    const [openFaq, setOpenFaq] = useState<number | null>(null);

    return (
        <main className="relative overflow-hidden">
            <AmbientGlow blobs={SALES_PIPELINE_BLOBS} />

            {/* ── HERO SECTION ────────────────────────────────────────────── */}
            <section className="relative min-h-screen flex flex-col justify-center px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-20">
                <div className="max-w-5xl mx-auto text-center z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6 }}
                        className="mb-8"
                    >
                        <span className="inline-block px-3 py-1 rounded-full border border-teal-500/30 bg-teal-500/10 text-teal-400 text-xs font-mono tracking-widest uppercase mb-6">
                            REVENUE AUTOMATION
                        </span>
                        <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white mb-6">
                            Your Pipeline Is <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400">
                                Leaking Revenue.
                            </span>
                        </h1>
                        <p className="text-xl md:text-2xl text-white/50 max-w-3xl mx-auto leading-relaxed">
                            Automated confirmation sequences, no-show reduction, and cold lead
                            reactivation that keep your calendar full.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2, duration: 0.6 }}
                        className="flex flex-col md:flex-row items-center justify-center gap-4 mb-20"
                    >
                        <button
                            onClick={() => window.location.href = '/contact'}
                            className="px-8 py-4 bg-white text-black font-bold rounded-full hover:bg-teal-400 transition-colors duration-300"
                        >
                            Book Your Pipeline Audit
                        </button>
                        <button className="px-8 py-4 text-white/70 hover:text-white flex items-center gap-2 transition-colors duration-300">
                            See How It Works <ArrowRight size={16} />
                        </button>
                    </motion.div>

                    {/* Stat Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4, duration: 0.6 }}
                        className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-white/10 bg-white/[0.03] backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden"
                    >
                        {[
                            { val: '+62%', label: 'Show Rate Increase' },
                            { val: '$14,800', label: 'Avg. Monthly ROI' },
                            { val: '<2min', label: 'Lead Response Time' },
                        ].map((stat, i) => (
                            <div key={i} className="p-6 text-center">
                                <div className="text-3xl font-bold text-white mb-1 font-mono">
                                    {stat.val}
                                </div>
                                <div className="text-xs text-white/40 uppercase tracking-wider">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* ── PROBLEM SECTION ─────────────────────────────────────────── */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 relative">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-xs font-mono text-red-400 uppercase tracking-widest mb-4 block">
                            THE COST OF INACTION
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white max-w-2xl mx-auto">
                            Every missed follow-up is money walking out the door.
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
                        {PROBLEM_ITEMS.map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="p-8 rounded-2xl bg-gradient-to-b from-white/[0.05] to-transparent border border-white/10 relative overflow-hidden group hover:border-red-500/30 transition-colors duration-500"
                            >
                                <div className="absolute inset-0 bg-red-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                                <div className="relative z-10">
                                    <div className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-b from-red-400 to-red-900 mb-6 font-mono opacity-80">
                                        {item.stat}
                                    </div>
                                    <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                                    <p className="text-white/50 leading-relaxed text-sm">
                                        {item.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── HOW IT WORKS ────────────────────────────────────────────── */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 bg-white/[0.02]">
                <div className="max-w-4xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-xs font-mono text-teal-400 uppercase tracking-widest mb-4 block">
                            THE SYSTEM
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                            From Lead to Booked Call <br />
                            <span className="text-white/40">in Under 2 Minutes</span>
                        </h2>
                    </div>

                    <div className="relative">
                        {/* Vertical Line */}
                        <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-teal-500/30 to-transparent" />

                        {HOW_IT_WORKS_STEPS.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`flex flex-col md:flex-row items-center gap-8 mb-16 relative ${i % 2 === 0 ? 'md:flex-row-reverse' : ''
                                    }`}
                            >
                                {/* Content */}
                                <div className="flex-1 md:text-right md:pr-12 pl-20 md:pl-0">
                                    {i % 2 === 0 ? (
                                        <>
                                            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                            <p className="text-white/50 text-sm leading-relaxed">
                                                {step.description}
                                            </p>
                                        </>
                                    ) : (
                                        <div className="hidden md:block text-left pl-12">
                                            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                            <p className="text-white/50 text-sm leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    )}
                                </div>

                                {/* Icon (Center) */}
                                <div className="absolute left-0 md:left-1/2 -translate-x-0 md:-translate-x-1/2 flex items-center justify-center w-16 h-16 rounded-full bg-black border border-teal-500/30 z-10 shadow-[0_0_20px_rgba(20,184,166,0.2)]">
                                    <step.icon size={24} className="text-teal-400" />
                                </div>

                                {/* Content (Mobile/Right) */}
                                <div className="flex-1 md:pl-12 pl-20 md:pr-0 md:text-left">
                                    {i % 2 !== 0 ? (
                                        <div className="md:hidden">
                                            <h3 className="text-xl font-bold text-white mb-2">{step.title}</h3>
                                            <p className="text-white/50 text-sm leading-relaxed">
                                                {step.description}
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="hidden md:block" />
                                    )}
                                    {/* For even items, right side is empty on desktop, handled by flex-row-reverse */}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── FEATURES ────────────────────────────────────────────────── */}
            <section className="py-16 sm:py-24 px-4 sm:px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-xs font-mono text-teal-400 uppercase tracking-widest mb-4 block">
                            CAPABILITIES
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
                            Everything Your Pipeline Needs <br />
                            to Never Leak Again
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {FEATURES.map((feature, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.15 }}
                                className="group relative rounded-2xl bg-white/[0.01] backdrop-blur-md overflow-hidden"
                            >
                                {/* Liquid Glass Border Effect */}
                                <div className="absolute inset-0 p-[1px] rounded-2xl bg-gradient-to-b from-white/20 to-transparent opacity-50 group-hover:opacity-100 transition-opacity duration-500" />
                                <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 bg-gradient-to-r ${feature.accent} blur-[80px] -z-10`} />

                                {/* Inner Card */}
                                <div className="relative h-full p-8 rounded-2xl bg-black/40 border border-white/5 group-hover:border-white/20 transition-colors duration-500 flex flex-col items-center text-center">
                                    <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 shadow-[0_0_30px_rgba(255,255,255,0.05)]">
                                        <feature.icon className="text-white/80 group-hover:text-white transition-colors" size={32} />
                                    </div>

                                    <h3 className="text-2xl font-bold text-white mb-4 tracking-tight">
                                        {feature.title}
                                    </h3>
                                    <p className="text-white/50 group-hover:text-white/70 transition-colors duration-500 leading-relaxed">
                                        {feature.description}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* ── RESULTS ─────────────────────────────────────────────────── */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 relative border-y border-white/5 bg-white/[0.01]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <span className="text-xs font-mono text-teal-400 uppercase tracking-widest mb-4 block">
                            REAL NUMBERS
                        </span>
                        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
                            What Happens When Your <br />
                            Pipeline Runs Itself
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 items-center">
                        {/* Text/Context */}
                        <div className="space-y-8">
                            <p className="text-lg text-white/60 leading-relaxed">
                                Manual pipelines are unpredictable. You never know if you&apos;ll hit your numbers.
                                Automated pipelines are engineered machines. They produce consistent, scalable results
                                that don&apos;t depend on how much coffee your sales team had today.
                            </p>
                            <div className="grid grid-cols-2 gap-6">
                                <div className="p-4 rounded-xl bg-red-500/5 border border-red-500/10">
                                    <div className="text-red-400 font-bold mb-1">Old Way</div>
                                    <div className="text-white/40 text-sm">Chaos. Missed calls. Revenue rollercoasters.</div>
                                </div>
                                <div className="p-4 rounded-xl bg-teal-500/5 border border-teal-500/10">
                                    <div className="text-teal-400 font-bold mb-1">New Way</div>
                                    <div className="text-white/40 text-sm">Predictable. Instant. Scalable growth.</div>
                                </div>
                            </div>
                        </div>

                        {/* Comparison Table */}
                        <div className="bg-white/[0.03] border border-white/10 rounded-2xl overflow-hidden">
                            <div className="grid grid-cols-3 p-4 border-b border-white/10 bg-white/[0.02] text-xs font-mono uppercase tracking-wider text-white/50">
                                <div className="col-span-1">Metric</div>
                                <div className="col-span-1 text-center text-red-400/70">Before</div>
                                <div className="col-span-1 text-center text-teal-400">After</div>
                            </div>
                            {RESULTS_DATA.map((row, i) => (
                                <motion.div
                                    key={i}
                                    initial={{ opacity: 0, x: -10 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: i * 0.15 }}
                                    className="grid grid-cols-3 p-6 border-b border-white/5 hover:bg-white/[0.02] transition-colors"
                                >
                                    <div className="col-span-1 text-white font-medium text-sm">{row.metric}</div>
                                    <div className="col-span-1 text-center text-white/30 font-mono text-sm">{row.before}</div>
                                    <div className="col-span-1 text-center text-teal-400 font-mono font-bold text-sm shadow-[0_0_15px_rgba(20,184,166,0.1)]">{row.after}</div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* ── CTA ─────────────────────────────────────────────────────── */}
            <section className="py-16 sm:py-32 px-4 sm:px-6 relative overflow-hidden">
                <div className="absolute inset-0 bg-teal-500/5" />
                <AmbientGlow
                    blobs={[
                        {
                            color: 'var(--glow-teal-mid)',
                            size: '1000px',
                            initialX: '50%',
                            initialY: '50%',
                            blur: 150,
                            opacity: 0.2,
                            duration: 20,
                            xDrift: [0, 30, -30, 0],
                            yDrift: [0, -30, 30, 0],
                        }
                    ]}
                />

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h2 className="text-4xl sm:text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
                        Your competitors are already automating.
                        <br />
                        <span className="text-teal-400">Are you?</span>
                    </h2>
                    <p className="text-xl text-white/50 mb-12 max-w-2xl mx-auto">
                        Get a free pipeline audit. We&apos;ll show you exactly where you&apos;re
                        losing leads and how to fix it — in 30 minutes or less.
                    </p>

                    <button
                        onClick={() => window.location.href = '/contact'}
                        className="px-10 py-5 bg-white text-black font-bold text-lg rounded-full hover:bg-teal-400 transition-all duration-300 hover:scale-105 shadow-[0_0_40px_rgba(255,255,255,0.3)]"
                    >
                        Book Your Free Pipeline Audit
                    </button>

                    <div className="mt-12 flex flex-wrap justify-center gap-8 text-white/30 text-xs font-mono uppercase tracking-widest">
                        <div className="flex items-center gap-2">
                            <Shield size={14} /> No commitment
                        </div>
                        <div className="flex items-center gap-2">
                            <Clock size={14} /> 30-minute session
                        </div>
                        <div className="flex items-center gap-2">
                            <Zap size={14} /> Custom action plan included
                        </div>
                    </div>
                </div>
            </section>

            {/* ── FAQ ─────────────────────────────────────────────────────── */}
            <section className="py-16 sm:py-24 px-4 sm:px-6 border-t border-white/5">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-white mb-12 text-center">
                        Common Questions
                    </h2>
                    <div className="space-y-4">
                        {FAQS.map((faq, i) => (
                            <div
                                key={i}
                                className="border border-white/10 rounded-xl overflow-hidden bg-white/[0.02]"
                            >
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.02] transition-colors"
                                >
                                    <span className="font-bold text-white/90">{faq.q}</span>
                                    <ChevronDown
                                        className={`text-white/40 transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''
                                            }`}
                                    />
                                </button>
                                <motion.div
                                    initial={false}
                                    animate={{ height: openFaq === i ? 'auto' : 0 }}
                                    className="overflow-hidden"
                                >
                                    <p className="p-6 pt-0 text-white/50 leading-relaxed text-sm">
                                        {faq.a}
                                    </p>
                                </motion.div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
