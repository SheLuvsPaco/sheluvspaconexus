/**
 * Trust & Social Proof Section
 *
 * Living, breathing social proof with:
 * - Infinite logo marquee
 * - Live animated metrics
 * - 3D floating testimonial cards
 * - Trust badges with glassmorphism
 */

'use client';

import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, useInView } from 'framer-motion';
import { Quote, Star, Shield, Award, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { AnimatedCounter } from '@/components/hero/AnimatedCounter';

/**
 * Client testimonial interface
 */
interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  quote: string;
  rating: number;
  metric: string;
  verified: boolean;
}

/**
 * Logo marquee item
 */
interface LogoItem {
  name: string;
  initials: string;
  category: string;
}

const LOGOS: LogoItem[] = [
  { name: 'Vertex AI', initials: 'VRTX', category: 'Technology' },
  { name: 'Nova Dynamics', initials: 'NOVA', category: 'Automotive' },
  { name: 'Apex Systems', initials: 'APEX', category: 'Healthcare' },
  { name: 'Helix Finance', initials: 'HLX', category: 'Fintech' },
  { name: 'Quantum Loop', initials: 'QTL', category: 'Logistics' },
  { name: 'Stellar Corp', initials: 'STR', category: 'Retail' },
  { name: 'Cipher Tech', initials: 'CPR', category: 'Security' },
  { name: 'Orbit Media', initials: 'ORB', category: 'Media' },
];

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Sarah Chen',
    role: 'CTO',
    company: 'Vertex AI',
    image: 'SC',
    quote: 'We reduced response time by 87% in two weeks. The implementation was flawless.',
    rating: 5,
    metric: '87% Faster Response',
    verified: true,
  },
  {
    id: '2',
    name: 'Marcus Williams',
    role: 'VP Operations',
    company: 'Nova Dynamics',
    image: 'MW',
    quote: 'Our team saves 15 hours per day. The ROI was visible within the first month.',
    rating: 5,
    metric: '15hrs Saved Daily',
    verified: true,
  },
  {
    id: '3',
    name: 'Elena Rodriguez',
    role: 'CEO',
    company: 'Apex Systems',
    image: 'ER',
    quote: 'Scaled from 50 to 500 clients without hiring. Pure automation excellence.',
    rating: 5,
    metric: '10x Client Growth',
    verified: true,
  },
];

const TRUST_BADGES = [
  { icon: Shield, text: 'SOC2 Compliant', subtext: 'Enterprise Security' },
  { icon: Award, text: 'GDPR Ready', subtext: 'Privacy First' },
  { icon: CheckCircle2, text: '99.9% Uptime', subtext: 'SLA Guaranteed' },
];

/**
 * Infinite Logo Marquee Component
 */
const LogoMarquee: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [shouldAnimate, setShouldAnimate] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    setShouldAnimate(!prefersReduced);
  }, []);

  const duplicatedLogos = [...LOGOS, ...LOGOS, ...LOGOS];

  return (
    <div className="relative w-full overflow-hidden border-y border-white/10 bg-black/50 backdrop-blur-sm">
      <motion.div
        ref={containerRef}
        className="flex gap-12 py-8"
        animate={shouldAnimate ? { x: [0, -1000] } : {}}
        transition={{
          x: {
            repeat: Infinity,
            repeatType: 'loop',
            duration: 30,
            ease: 'linear',
          },
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <motion.div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 flex flex-col items-center gap-2 group cursor-pointer"
            whileHover={{ scale: 1.05 }}
            transition={{ duration: 0.2 }}
          >
            <div className="text-2xl font-bold text-white/40 group-hover:text-cyan-400 transition-colors duration-300">
              {logo.initials}
            </div>
            <div className="text-[10px] text-gray-600 uppercase tracking-wider">
              {logo.category}
            </div>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
};

/**
 * Live Metrics Bar Component
 */
const LiveMetricsBar: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  return (
    <div
      ref={ref}
      className="relative w-full bg-gradient-to-r from-cyan-500/10 via-cyan-500/5 to-cyan-500/10 border-y border-cyan-500/20"
    >
      <div className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={147} suffix="+" />
            </div>
            <div className="text-sm text-gray-400">Businesses Automated</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={15} suffix="h+" />
            </div>
            <div className="text-sm text-gray-400">Saved Per Day</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={87} suffix="%" />
            </div>
            <div className="text-sm text-gray-400">Avg. Efficiency Gain</div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
            className="text-center md:text-left"
          >
            <div className="text-4xl md:text-5xl font-bold text-white mb-2">
              <AnimatedCounter value={99} suffix="%" />
            </div>
            <div className="text-sm text-gray-400">Client Satisfaction</div>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

/**
 * 3D Floating Testimonial Card
 */
const TestimonialCard: React.FC<{
  testimonial: Testimonial;
  index: number;
}> = ({ testimonial, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-50px' });
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50, rotateX: 10 }}
      animate={
        isInView
          ? {
              opacity: 1,
              y: 0,
              rotateX: 0,
            }
          : {}
      }
      transition={{
        delay: index * 0.15,
        duration: 0.8,
        ease: [0.215, 0.61, 0.355, 1],
      }}
      className="relative"
      style={{ perspective: '1000px' }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className={`
          relative p-8 rounded-2xl
          bg-gradient-to-br from-white/10 to-white/5
          backdrop-blur-xl border border-white/10
          transition-all duration-500
          ${isHovered ? 'scale-105 border-cyan-500/30 shadow-[0_0_40px_rgba(0,245,255,0.2)]' : ''}
        `}
      >
        {/* Quote icon */}
        <div className="absolute top-6 right-6 text-cyan-500/20">
          <Quote size={48} />
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1 mb-4">
          {Array.from({ length: testimonial.rating }).map((_, i) => (
            <Star key={i} size={16} className="fill-yellow-500 text-yellow-500" />
          ))}
        </div>

        {/* Quote */}
        <p className="text-lg text-white/90 mb-6 leading-relaxed">
          &quot;{testimonial.quote}&quot;
        </p>

        {/* Metric highlight */}
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-cyan-500/20 rounded-lg mb-6">
          <ArrowUpRight size={16} className="text-cyan-400" />
          <span className="text-cyan-400 font-semibold text-sm">{testimonial.metric}</span>
        </div>

        {/* Author */}
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white font-bold">
            {testimonial.image}
          </div>
          <div>
            <div className="flex items-center gap-2">
              <div className="font-semibold text-white">{testimonial.name}</div>
              {testimonial.verified && (
                <CheckCircle2 size={14} className="text-emerald-500" />
              )}
            </div>
            <div className="text-sm text-gray-400">
              {testimonial.role}, {testimonial.company}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Trust Badge Component
 */
const TrustBadge: React.FC<{
  icon: React.ElementType;
  text: string;
  subtext: string;
  index: number;
}> = ({ icon: Icon, text, subtext, index }) => {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className="flex items-center gap-3 px-6 py-4 bg-white/5 border border-white/10 rounded-xl hover:border-cyan-500/30 hover:bg-white/10 transition-all duration-300"
    >
      <div className="p-2 bg-cyan-500/20 rounded-lg">
        <Icon size={20} className="text-cyan-400" />
      </div>
      <div>
        <div className="font-semibold text-white">{text}</div>
        <div className="text-xs text-gray-500">{subtext}</div>
      </div>
    </motion.div>
  );
};

/**
 * Main Trust Section Component
 */
export const TrustSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95]);

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-32 bg-black overflow-hidden"
      aria-label="Trust and social proof"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute inset-0 bg-[linear-gradient(rgba(0,245,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(0,245,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />
      </div>

      {/* Floating orbs */}
      <motion.div
        className="absolute top-20 left-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-[100px]"
        animate={{
          x: [0, 50, 0],
          y: [0, 30, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
      <motion.div
        className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/10 rounded-full blur-[120px]"
        animate={{
          x: [0, -40, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 15,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />

      <motion.div style={{ opacity, scale }} className="relative z-10">
        {/* Logo Marquee */}
        <div className="mb-16">
          <div className="text-center mb-6">
            <p className="text-xs font-mono text-cyan-500 uppercase tracking-widest">
              Trusted by industry leaders
            </p>
          </div>
          <LogoMarquee />
        </div>

        {/* Live Metrics */}
        <div className="mb-20">
          <LiveMetricsBar />
        </div>

        {/* Testimonials */}
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Real Results from Real Businesses
            </h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto">
              Don&apos;t just take our word for it. See what happens when AI automation runs your business.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
            {TESTIMONIALS.map((testimonial, index) => (
              <TestimonialCard
                key={testimonial.id}
                testimonial={testimonial}
                index={index}
              />
            ))}
          </div>

          {/* Trust Badges */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap justify-center gap-4"
          >
            {TRUST_BADGES.map((badge, index) => (
              <TrustBadge
                key={badge.text}
                icon={badge.icon}
                text={badge.text}
                subtext={badge.subtext}
                index={index}
              />
            ))}
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
};