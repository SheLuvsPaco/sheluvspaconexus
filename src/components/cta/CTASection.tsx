/**
 * Final CTA Section
 *
 * High-conversion CTA with:
 * - Live calendar preview
 * - Scarcity indicators
 * - Risk reversal messaging
 * - Glassmorphism design
 */

'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { Calendar, CheckCircle2, Clock, Lock, ArrowRight, Sparkles } from 'lucide-react';

/**
 * Time slot interface
 */
interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
}

/**
 * Generate available time slots
 */
const generateTimeSlots = (): TimeSlot[] => {
  const slots: TimeSlot[] = [];
  const baseDate = new Date();

  for (let day = 0; day < 7; day++) {
    const date = new Date(baseDate);
    date.setDate(date.getDate() + day);

    for (let hour = 9; hour <= 17; hour++) {
      const isWeekend = date.getDay() === 0 || date.getDay() === 6;
      const isPast = day === 0 && hour <= new Date().getHours();

      if (!isWeekend && !isPast && Math.random() > 0.3) {
        slots.push({
          id: `${day}-${hour}`,
          time: `${hour}:00 ${day === 0 ? 'Today' : day === 1 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}`,
          available: true,
        });
      }
    }
  }

  return slots.slice(0, 20);
};

/**
 * Calendar Grid Component
 */
const CalendarGrid: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });
  const [mounted, setMounted] = useState(false);
  const [slots, setSlots] = useState<TimeSlot[]>([]);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [spotsRemaining, setSpotsRemaining] = useState(3);

  useEffect(() => {
    setMounted(true);
    setSlots(generateTimeSlots());
  }, []);

  useEffect(() => {
    if (!mounted) return;

    // Countdown spots
    const interval = setInterval(() => {
      setSpotsRemaining((prev) => (prev > 1 ? prev - 1 : 3));
    }, 30000);

    return () => clearInterval(interval);
  }, [mounted]);

  if (!mounted) {
    return (
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="relative p-8 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Calendar className="text-cyan-400" size={20} />
            <span className="font-semibold text-white">Select a Time</span>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/20 rounded-full">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-xs font-mono text-emerald-400">Loading...</span>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-64 overflow-y-auto pr-2">
          {Array.from({ length: 12 }).map((_, i) => (
            <div
              key={i}
              className="h-12 bg-white/5 rounded-lg animate-pulse"
            />
          ))}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="relative p-8 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10"
    >
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <Calendar className="text-cyan-400" size={20} />
          <span className="font-semibold text-white">Select a Time</span>
        </div>
        <div className="flex items-center gap-2 px-3 py-1 bg-emerald-500/20 rounded-full">
          <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
          <span className="text-xs font-mono text-emerald-400">{spotsRemaining} spots left</span>
        </div>
      </div>

      {/* Time slots grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 max-h-64 overflow-y-auto pr-2">
        {slots.map((slot) => (
          <motion.button
            key={slot.id}
            className={`
              relative px-4 py-3 rounded-lg text-sm font-medium transition-all duration-300
              ${slot.available
                ? selectedSlot === slot.id
                  ? 'bg-cyan-500 text-black shadow-[0_0_20px_rgba(0,245,255,0.4)]'
                  : 'bg-white/5 text-white hover:bg-white/10 border border-white/10 hover:border-cyan-500/30'
                : 'bg-gray-800/50 text-gray-600 cursor-not-allowed'
              }
            `}
            whileHover={slot.available && !selectedSlot ? { scale: 1.02 } : {}}
            whileTap={slot.available && !selectedSlot ? { scale: 0.98 } : {}}
            onClick={() => slot.available && setSelectedSlot(slot.id)}
            disabled={!slot.available}
          >
            {slot.time}
          </motion.button>
        ))}
      </div>

      {/* Selected slot confirmation */}
      {selectedSlot && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-4 p-4 bg-cyan-500/20 border border-cyan-500/30 rounded-lg"
        >
          <div className="flex items-center gap-2 text-cyan-400 text-sm">
            <CheckCircle2 size={16} />
            <span>Great choice! Confirming your slot...</span>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

/**
 * Trust Indicators Component
 */
const TrustIndicators: React.FC = () => {
  const indicators = [
    { icon: Clock, text: '30-minute session' },
    { icon: Lock, text: '100% no-obligation' },
    { icon: CheckCircle2, text: 'Custom roadmap included' },
  ];

  return (
    <div className="flex flex-col gap-4">
      {indicators.map((indicator, index) => {
        const Icon = indicator.icon;
        return (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1, duration: 0.4 }}
            className="flex items-center gap-3"
          >
            <div className="p-2 bg-white/10 rounded-lg">
              <Icon size={18} className="text-cyan-400" />
            </div>
            <span className="text-gray-300">{indicator.text}</span>
          </motion.div>
        );
      })}
    </div>
  );
};

/**
 * Main CTA Section Component
 */
export const CTASection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const scale = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0.95, 1, 1, 0.95]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-black overflow-hidden"
      aria-label="Call to action"
    >
      {/* Background effects */}
      <div className="absolute inset-0">
        {/* Gradient orbs */}
        <motion.div
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-[150px]"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
        <motion.div
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-[150px]"
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />

        {/* Grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      <motion.div style={{ scale, opacity }} className="relative z-10 max-w-5xl mx-auto px-6">
        {/* Main CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative p-12 md:p-16 rounded-3xl bg-gradient-to-br from-white/10 to-white/5 backdrop-blur-2xl border border-white/10 overflow-hidden"
        >
          {/* Animated border glow */}
          <motion.div
            className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 via-purple-500/20 to-cyan-500/20 opacity-0"
            animate={{
              opacity: [0, 0.5, 0],
              x: ['-100%', '100%', '100%'],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'linear',
            }}
          />

          {/* Content */}
          <div className="relative z-10">
            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 rounded-full mb-8"
            >
              <Sparkles size={16} className="text-cyan-400" />
              <span className="text-sm font-semibold text-cyan-400">
                Only 3 spots available this month
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-4xl md:text-5xl font-bold text-white mb-6"
            >
              Stop Managing.
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
                Start Automating.
              </span>
            </motion.h2>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="text-xl text-gray-400 mb-12 max-w-2xl"
            >
              Book a free 30-minute strategy call and get your custom automation roadmap.
              No obligations. No pressure. Just results.
            </motion.p>

            {/* Two column layout */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {/* Calendar */}
              <CalendarGrid />

              {/* Trust indicators + CTA */}
              <div className="flex flex-col justify-between">
                <TrustIndicators />

                <motion.button
                  className="
                    w-full mt-8 px-8 py-4
                    bg-white text-black font-semibold rounded-xl
                    hover:bg-cyan-400 hover:shadow-[0_0_40px_rgba(0,245,255,0.4)]
                    transition-all duration-300
                    flex items-center justify-center gap-3
                  "
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  Book Strategy Call
                  <ArrowRight size={20} />
                </motion.button>

                <p className="text-xs text-gray-500 text-center mt-4">
                  Response time: &lt; 2 minutes • Secure connection
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
};