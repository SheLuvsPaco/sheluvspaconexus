'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, ArrowLeft, Mail, Clock, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function ContactPage() {
    return (
        <main className="relative min-h-screen bg-[#030014] overflow-hidden selection:bg-accent/30">
            {/* Home Button */}
            <nav className="fixed top-0 left-0 w-full z-[200] px-6 py-6 pointer-events-none">
                <div className="max-w-7xl mx-auto">
                    <Link
                        href="/"
                        className="pointer-events-auto flex items-center gap-2 text-xs font-mono text-white/50 hover:text-accent transition-colors duration-300 group w-fit"
                    >
                        <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform duration-300" />
                        <span>HOME</span>
                    </Link>
                </div>
            </nav>

            {/* Ambient */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute top-[-10%] right-[20%] w-[700px] h-[700px] bg-accent/[0.05] blur-[180px] rounded-full" />
                <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-violet-600/[0.04] blur-[150px] rounded-full" />
            </div>

            <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 pt-24 sm:pt-32 pb-16 sm:pb-24">
                {/* Header */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="mb-16"
                >
                    <span className="font-mono text-xs text-accent tracking-widest uppercase mb-4 block">Get In Touch</span>
                    <h1 className="text-4xl sm:text-5xl md:text-8xl font-black text-white tracking-tighter leading-[0.9] mb-6">
                        LET&apos;S BUILD<br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-400 to-cyan-400">
                            TOGETHER.
                        </span>
                    </h1>
                    <p className="text-white/40 text-lg max-w-xl leading-relaxed">
                        Book a free strategy call. We&apos;ll discuss your business, map out what can be automated,
                        and show you exactly what the ROI looks like. No pressure, no pitch deck.
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-12">
                    {/* Left — Info Cards */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15, duration: 0.7 }}
                        className="lg:col-span-2 space-y-4"
                    >
                        {[
                            { icon: Mail, label: 'Email', value: 'hello@nexus-automation.com', sub: 'We reply within 4 hours' },
                            { icon: Clock, label: 'Response Time', value: 'Same day', sub: 'Usually within 2 hours' },
                            { icon: Calendar, label: 'Free Audit', value: '30-minute strategy call', sub: 'No commitment required' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                                className="group p-5 sm:p-6 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-white/[0.12] transition-all duration-500"
                            >
                                <div className="flex items-start gap-4">
                                    <div className="p-2.5 rounded-xl bg-accent/10 border border-accent/20">
                                        <item.icon size={18} className="text-accent" />
                                    </div>
                                    <div>
                                        <span className="text-[10px] font-mono text-white/25 uppercase tracking-widest block mb-1">{item.label}</span>
                                        <span className="text-white font-semibold text-sm block">{item.value}</span>
                                        <span className="text-white/30 text-xs">{item.sub}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}

                        {/* Trust line */}
                        <div className="pt-4 flex items-center gap-3 text-white/20 text-xs font-mono">
                            <div className="flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                                Available now
                            </div>
                            <span className="text-white/10">•</span>
                            <span>147+ businesses automated</span>
                        </div>
                    </motion.div>

                    {/* Right — Calendar Embed */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.7 }}
                        className="lg:col-span-3"
                    >
                        <div className="rounded-2xl bg-white/[0.02] border border-white/[0.06] overflow-hidden">
                            {/* Calendar header */}
                            <div className="px-6 py-4 border-b border-white/[0.06] flex items-center justify-between">
                                <div className="flex items-center gap-2">
                                    <Calendar size={14} className="text-accent" />
                                    <span className="font-mono text-xs text-white/40 uppercase tracking-widest">Book Your Call</span>
                                </div>
                                <span className="text-[10px] font-mono text-white/20">Free • 30 min</span>
                            </div>

                            {/* Calendar placeholder — replace the URL below with your actual Calendly/Cal.com link */}
                            <div className="relative w-full" style={{ minHeight: '650px' }}>
                                {/* 
                                    REPLACE THIS with your actual calendar embed. Examples:
                                    
                                    Calendly:
                                    <iframe src="https://calendly.com/YOUR-LINK" className="w-full h-full absolute inset-0 border-0" />
                                    
                                    Cal.com:
                                    <iframe src="https://cal.com/YOUR-LINK" className="w-full h-full absolute inset-0 border-0" />
                                */}
                                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-5 sm:p-8">
                                    <div className="p-4 rounded-2xl bg-accent/10 border border-accent/20 mb-6">
                                        <Calendar size={32} className="text-accent" />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-3">Schedule Your Free Call</h3>
                                    <p className="text-white/40 text-sm max-w-sm mb-8 leading-relaxed">
                                        Pick a time that works for you. We&apos;ll jump on a call, map your workflows,
                                        and show you exactly what we can automate.
                                    </p>
                                    <a
                                        href="https://calendly.com"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group inline-flex items-center gap-2 px-6 sm:px-8 py-3 sm:py-4 bg-accent text-black font-bold rounded-full hover:shadow-[0_0_40px_rgba(0,255,136,0.3)] transition-all duration-300 hover:scale-105 text-sm sm:text-base"
                                    >
                                        Open Calendar
                                        <ArrowRight size={16} className="group-hover:translate-x-0.5 transition-transform" />
                                    </a>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </main>
    );
}
