'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, CheckCircle2, Shield, Clock, Zap, Loader2 } from 'lucide-react';
import { AmbientGlow, GlowBlob } from '@/components/ui/AmbientGlow';
import { useToast } from '@/components/ui/Toast';

const CTA_BLOBS: GlowBlob[] = [
  {
    color: 'var(--glow-green-bright)',
    size: '800px',
    initialX: '30%',
    initialY: '25%',
    blur: 120,
    opacity: 0.22,
    duration: 14,
    xDrift: [0, 60, -40, 30, 0],
    yDrift: [0, -45, 55, -25, 0],
  },
  {
    color: 'var(--glow-green-deep)',
    size: '650px',
    initialX: '65%',
    initialY: '60%',
    blur: 90,
    opacity: 0.14,
    duration: 18,
    xDrift: [0, -50, 35, -15, 0],
    yDrift: [0, 40, -30, 10, 0],
  },
];

/* ── Floating label input with glow border ─────────────────── */
const FormField: React.FC<{
  label: string;
  name: string;
  value: string;
  onChange: (v: string) => void;
  placeholder: string;
  textarea?: boolean;
  delay?: number;
}> = ({ label, name, value, onChange, placeholder, textarea, delay = 0 }) => {
  const [focused, setFocused] = useState(false);
  const isActive = focused || value.length > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="relative group"
    >
      {/* Floating label */}
      <motion.label
        htmlFor={name}
        className={`
          absolute left-4 pointer-events-none font-mono text-xs uppercase tracking-wider z-10
          transition-all duration-300
          ${isActive
            ? '-top-2.5 text-[10px] text-accent bg-black/80 px-2 rounded'
            : `${textarea ? 'top-4' : 'top-1/2 -translate-y-1/2'} text-white/30`
          }
        `}
      >
        {label}
      </motion.label>

      {/* Glow border on focus */}
      <div
        className={`
          absolute -inset-[1px] rounded-xl transition-opacity duration-500
          ${focused ? 'opacity-100' : 'opacity-0'}
        `}
        style={{
          background: 'linear-gradient(135deg, rgba(14,165,233,0.3), rgba(56,189,248,0.1), rgba(14,165,233,0.3))',
          filter: 'blur(1px)',
        }}
      />

      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={4}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={focused ? placeholder : ''}
          className={`
            relative w-full px-4 py-4 rounded-xl resize-none
            bg-white/[0.04] border transition-all duration-500 outline-none
            text-white text-sm font-light leading-relaxed
            placeholder:text-white/15
            ${focused
              ? 'border-accent/40 bg-white/[0.06]'
              : 'border-white/[0.08] hover:border-white/15'
            }
          `}
        />
      ) : (
        <input
          id={name}
          name={name}
          type={name === 'email' ? 'email' : 'text'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          placeholder={focused ? placeholder : ''}
          className={`
            relative w-full px-4 py-4 rounded-xl
            bg-white/[0.04] border transition-all duration-500 outline-none
            text-white text-sm font-light
            placeholder:text-white/15
            ${focused
              ? 'border-accent/40 bg-white/[0.06]'
              : 'border-white/[0.08] hover:border-white/15'
            }
          `}
        />
      )}
    </motion.div>
  );
};

/* ── Main CTA Form Section ─────────────────────────────────── */
export const CTASection: React.FC = () => {
  /* ── Form Logic ───────────────────────────────────────────── */
  const [form, setForm] = useState({
    name: '',
    email: '',
    industry: '',
    problem: '',
  });
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const { addToast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('loading');

    try {
      const response = await fetch('https://pacoautomation.com/webhook/5c369cc4-8900-42f9-a589-7d9451295ce9', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!response.ok) throw new Error('Submission failed');

      setStatus('success');
      addToast({
        title: 'Application Received',
        description: 'We have received your details. Expect a blueprint within 24 hours.',
        type: 'success',
      });
      setForm({ name: '', email: '', industry: '', problem: '' });
    } catch (error) {
      console.error('Webhook error:', error);
      setStatus('error');
      addToast({
        title: 'Submission Failed',
        description: 'Please try again or email us directly at hello@sheluvspaco.com',
        type: 'error',
      });
    }
  };

  const isValid = form.name && form.email && form.industry && form.problem;

  return (
    <section
      className="relative py-24 md:py-32 bg-black overflow-hidden border-t border-white/10"
      aria-label="Get started"
    >
      <AmbientGlow blobs={CTA_BLOBS} />

      {/* Subtle grid */}
      <div className="absolute inset-0 opacity-[0.03]" aria-hidden="true">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(14,165,233,0.3) 1px, transparent 1px),
              linear-gradient(90deg, rgba(14,165,233,0.3) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-start">
          {/* ── Left: Copy ──────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white tracking-tighter mb-6">
              Stop managing.
              <br />
              <span className="text-accent">Start scaling.</span>
            </h2>
            <p className="text-white/45 text-lg mb-10 leading-relaxed max-w-md">
              Tell us about your business and the bottleneck that&apos;s holding you back.
              We&apos;ll respond within 24 hours with a custom automation blueprint — free.
            </p>

            {/* Trust signals */}
            <div className="space-y-4">
              {[
                { icon: Shield, text: 'No commitment required' },
                { icon: Clock, text: 'Response within 24 hours' },
                { icon: Zap, text: 'Custom blueprint included' },
              ].map((item, i) => (
                <motion.div
                  key={item.text}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + i * 0.1, duration: 0.5 }}
                  className="flex items-center gap-3"
                >
                  <div className="p-1.5 rounded-lg bg-accent/10">
                    <item.icon size={14} className="text-accent" />
                  </div>
                  <span className="text-sm text-white/50 font-mono">{item.text}</span>
                </motion.div>
              ))}
            </div>
            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-10"
            >
              <button
                onClick={() => window.location.href = '/contact'}
                className="group relative px-6 sm:px-8 py-3 sm:py-4 bg-white text-black font-bold rounded-full hover:bg-accent transition-all duration-300 shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_40px_rgba(14,165,233,0.4)] hover:scale-105 flex items-center gap-2 text-sm sm:text-base"
              >
                <span>Book a Free Audit Call</span>
                <Sparkles size={16} className="group-hover:rotate-12 transition-transform" />
              </button>
            </motion.div>
          </motion.div>

          {/* ── Right: Form ─────────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <AnimatePresence mode="wait">
              {status !== 'success' ? (
                <motion.form
                  key="form"
                  initial={{ opacity: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  onSubmit={handleSubmit}
                  className="relative"
                >
                  {/* Form card */}
                  <div
                    className="relative p-5 sm:p-8 md:p-10 rounded-xl sm:rounded-2xl backdrop-blur-xl"
                    style={{
                      background: 'rgba(255,255,255,0.025)',
                      border: '1px solid rgba(255,255,255,0.06)',
                      boxShadow: '0 0 80px rgba(14,165,233,0.04), 0 4px 40px rgba(0,0,0,0.3)',
                    }}
                  >
                    {/* Subtle corner accent */}
                    <div
                      className="absolute -top-8 -right-8 w-32 h-32 rounded-full opacity-20 blur-[50px]"
                      style={{ background: 'radial-gradient(circle, rgba(14,165,233,0.3), transparent 70%)' }}
                    />

                    {/* Header */}
                    <div className="flex items-center gap-2 mb-8">
                      <Sparkles size={16} className="text-accent" />
                      <span className="font-mono text-xs text-accent/70 uppercase tracking-widest">
                        Free System Audit
                      </span>
                    </div>

                    {/* Fields */}
                    <div className="space-y-5">
                      <FormField
                        label="Your Name"
                        name="name"
                        value={form.name}
                        onChange={(v) => setForm({ ...form, name: v })}
                        placeholder="John Doe"
                        delay={0.1}
                      />
                      <FormField
                        label="Email"
                        name="email"
                        value={form.email}
                        onChange={(v) => setForm({ ...form, email: v })}
                        placeholder="john@company.com"
                        delay={0.15}
                      />
                      <FormField
                        label="Industry"
                        name="industry"
                        value={form.industry}
                        onChange={(v) => setForm({ ...form, industry: v })}
                        placeholder="e.g. Real Estate, SaaS, Healthcare"
                        delay={0.2}
                      />
                      <FormField
                        label="What's Your Biggest Bottleneck?"
                        name="problem"
                        value={form.problem}
                        onChange={(v) => setForm({ ...form, problem: v })}
                        placeholder="e.g. We spend 4 hours a day on manual data entry..."
                        textarea
                        delay={0.25}
                      />
                    </div>

                    {/* Submit button */}
                    <motion.button
                      type="submit"
                      disabled={!isValid || status === 'loading'}
                      className={`
                        relative w-full mt-8 py-4 px-6 rounded-xl
                        font-semibold text-sm uppercase tracking-wider
                        flex items-center justify-center gap-3
                        transition-all duration-500 cursor-pointer
                        ${isValid && status !== 'loading'
                          ? 'bg-accent text-black hover:shadow-[0_0_40px_rgba(14,165,233,0.25)] hover:brightness-110'
                          : 'bg-white/10 text-white/30 cursor-not-allowed'
                        }
                      `}
                      whileHover={isValid && status !== 'loading' ? { scale: 1.01 } : {}}
                      whileTap={isValid && status !== 'loading' ? { scale: 0.98 } : {}}
                    >
                      {status === 'loading' ? (
                        <Loader2 size={16} className="animate-spin" />
                      ) : (
                        <Send size={16} />
                      )}
                      {status === 'loading' ? 'Sending Blueprint...' : 'Get My Free Blueprint'}
                    </motion.button>

                    {/* Privacy */}
                    <p className="text-center text-[10px] text-white/20 mt-4 font-mono">
                      Your information is encrypted and never shared.
                    </p>
                  </div>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 200, damping: 20 }}
                  className="relative p-10 md:p-14 rounded-2xl bg-accent/[0.05] border border-accent/20 backdrop-blur-xl text-center"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ delay: 0.2, type: 'spring', stiffness: 300, damping: 15 }}
                  >
                    <CheckCircle2 size={56} className="text-accent mx-auto mb-6" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-white mb-3">We&apos;re on it.</h3>
                  <p className="text-white/50 text-sm leading-relaxed max-w-sm mx-auto">
                    Our team is reviewing your details. Expect a
                    custom automation blueprint in your inbox within 24 hours.
                  </p>
                  <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/10 border border-accent/20">
                    <Clock size={12} className="text-accent" />
                    <span className="font-mono text-xs text-accent">Response within 24hrs</span>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};