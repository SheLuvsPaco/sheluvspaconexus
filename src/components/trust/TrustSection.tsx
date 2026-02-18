'use client';

import React from 'react';
import { motion } from 'framer-motion';

const CLIENTS = [
  'VRTX', 'NOVA', 'APEX', 'ZNTL', 'PLSM', 'FRGE', 'STRM', 'CPR', 'ORB'
];

const METRICS = [
  { value: '147+', label: 'BUSINESSES_AUTOMATED' },
  { value: '15h+', label: 'SAVED_PER_DAY' },
  { value: '87%', label: 'EFFICIENCY_GAIN' },
  { value: '99.9%', label: 'UPTIME_SLA' },
];

const TESTIMONIALS = [
  {
    quote: 'We reduced response time by 87% in two weeks. The implementation was flawless.',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Vertex AI',
    metric: '87% Faster Response',
  },
  {
    quote: 'Our team saves 15 hours per day. The ROI was visible within the first month.',
    name: 'Marcus Williams',
    role: 'VP Operations',
    company: 'Nova Dynamics',
    metric: '15hrs Saved Daily',
  },
  {
    quote: 'Scaled from 50 to 500 clients without hiring. Pure automation excellence.',
    name: 'Elena Rodriguez',
    role: 'CEO',
    company: 'Apex Systems',
    metric: '10x Client Growth',
  },
];

export const TrustSection: React.FC = () => {
  return (
    <section className="relative w-full bg-black overflow-hidden" aria-label="Trust and social proof">

      {/* CSS-only Tier 1 glow — static centered radial */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          width: '800px',
          height: '800px',
          borderRadius: '50%',
          background: 'radial-gradient(circle, rgba(56, 189, 248, 0.15) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />
      {/* Client Strip */}
      <div className="border-y border-white/10 py-6">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest hidden md:block">
            Trusted_By
          </span>
          <div className="flex items-center gap-6 md:gap-10 overflow-hidden w-full md:w-auto justify-center md:justify-end">
            {CLIENTS.map((client, i) => (
              <motion.span
                key={client}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="text-sm font-mono text-white/25 hover:text-accent transition-colors duration-300 cursor-default tracking-widest"
              >
                {client}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* Metrics Strip */}
      <div className="py-20 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="text-center md:text-left"
            >
              <div className="text-5xl md:text-6xl font-bold text-white mb-2 tracking-tighter">
                {metric.value}
              </div>
              <div className="text-xs font-mono text-white/30 uppercase tracking-widest">
                {metric.label}
              </div>
              <div className="w-8 h-[2px] bg-accent mt-3 mx-auto md:mx-0" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* Testimonials — text only, no cards */}
      <div className="border-t border-white/10 py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono text-white/30 uppercase tracking-widest">
              Client_Testimonials
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            {TESTIMONIALS.map((t, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15, duration: 0.6 }}
                className="group"
              >
                <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-6 group-hover:text-white/90 transition-colors duration-300">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-sm font-semibold text-white">{t.name}</div>
                    <div className="text-xs text-white/30 font-mono">
                      {t.role} · {t.company}
                    </div>
                  </div>
                  <div className="text-xs font-mono text-accent">
                    {t.metric}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};