/**
 * Services Section Component
 *
 * The Solution - showcasing AI automation services with:
 * - Bento grid layout (2024 trend)
 * - Holographic glassmorphism cards with 3D tilt
 * - Interactive hover states
 * - Color-coded service categories
 * - Full accessibility support
 */

'use client';

import React, { useState, useRef } from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import {
  Bot,
  Zap,
  BarChart3,
  MessageSquare,
  Calendar,
  TrendingUp,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { prefersReducedMotion } from '@/lib/utils/animations';

/**
 * Service categories with metadata
 */
const SERVICES = [
  {
    id: 'lead-automation',
    title: 'AI Lead Automation',
    description: '24/7 intelligent lead qualification, scoring, and nurturing. Our AI agents engage prospects instantly, qualify based on your criteria, and schedule meetings with qualified leads.',
    icon: Bot,
    category: 'acquisition',
    color: 'cyan',
    size: 'large',
    stats: { value: '87%', label: 'Faster Response' },
  },
  {
    id: 'appointment-setting',
    title: 'Smart Appointment Booking',
    description: 'AI-powered scheduling that handles cancellations, rescheduling, and follow-ups automatically. Syncs with your calendar and qualifies prospects before they book.',
    icon: Calendar,
    category: 'operations',
    color: 'purple',
    size: 'medium',
    stats: { value: '147+', label: 'Hours Saved/Month' },
  },
  {
    id: 'customer-support',
    title: 'Autonomous Support Agents',
    description: 'Handle 80% of customer inquiries automatically with AI that understands context, escalates complex issues, and learns from every interaction.',
    icon: MessageSquare,
    category: 'support',
    color: 'blue',
    size: 'medium',
    stats: { value: '24/7', label: 'Availability' },
  },
  {
    id: 'workflow-automation',
    title: 'Workflow Optimization',
    description: 'End-to-end automation of repetitive tasks. Data entry, report generation, email sequences—entirely hands-free.',
    icon: Zap,
    category: 'operations',
    color: 'yellow',
    size: 'small',
  },
  {
    id: 'analytics',
    title: 'Predictive Analytics',
    description: 'AI forecasts revenue, identifies at-risk clients, and surfaces opportunities before your competition sees them.',
    icon: BarChart3,
    category: 'intelligence',
    color: 'green',
    size: 'small',
  },
  {
    id: 'revenue-ops',
    title: 'Revenue Operations',
    description: 'Complete revenue engine automation. From lead attribution to forecasting, our AI orchestrates your entire go-to-market motion.',
    icon: TrendingUp,
    category: 'intelligence',
    color: 'emerald',
    size: 'wide',
    stats: { value: '2.3x', label: 'ROI Average' },
  },
] as const;

/**
 * Size configurations for bento grid
 */
const SIZE_STYLES = {
  small: 'md:col-span-1 md:row-span-1',
  medium: 'md:col-span-1 md:row-span-2',
  large: 'md:col-span-2 md:row-span-2',
  wide: 'md:col-span-2 md:row-span-1',
} as const;

/**
 * Color configurations
 */
const COLOR_STYLES = {
  cyan: {
    gradient: 'from-cyan-500/20 to-blue-500/20',
    border: 'border-cyan-500/30',
    glow: 'shadow-cyan-500/20',
    icon: 'text-cyan-400',
    stat: 'text-cyan-300',
  },
  purple: {
    gradient: 'from-purple-500/20 to-pink-500/20',
    border: 'border-purple-500/30',
    glow: 'shadow-purple-500/20',
    icon: 'text-purple-400',
    stat: 'text-purple-300',
  },
  blue: {
    gradient: 'from-blue-500/20 to-indigo-500/20',
    border: 'border-blue-500/30',
    glow: 'shadow-blue-500/20',
    icon: 'text-blue-400',
    stat: 'text-blue-300',
  },
  yellow: {
    gradient: 'from-yellow-500/20 to-orange-500/20',
    border: 'border-yellow-500/30',
    glow: 'shadow-yellow-500/20',
    icon: 'text-yellow-400',
    stat: 'text-yellow-300',
  },
  green: {
    gradient: 'from-green-500/20 to-emerald-500/20',
    border: 'border-green-500/30',
    glow: 'shadow-green-500/20',
    icon: 'text-green-400',
    stat: 'text-green-300',
  },
  emerald: {
    gradient: 'from-emerald-500/20 to-teal-500/20',
    border: 'border-emerald-500/30',
    glow: 'shadow-emerald-500/20',
    icon: 'text-emerald-400',
    stat: 'text-emerald-300',
  },
} as const;

/**
 * Holographic Service Card Component
 */
interface ServiceCardProps {
  service: typeof SERVICES[number];
  index: number;
}

const HolographicCard: React.FC<ServiceCardProps> = ({ service, index }) => {
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const shouldReduceMotion = prefersReducedMotion();
  const colors = COLOR_STYLES[service.color];
  const sizeStyles = SIZE_STYLES[service.size];

  /**
   * Handle mouse move for 3D tilt effect
   */
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;

    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    mouseX.set((x - centerX) / centerX);
    mouseY.set((y - centerY) / centerY);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    mouseX.set(0);
    mouseY.set(0);
  };

  /**
   * 3D rotation transforms
   */
  const rotateX = useTransform(mouseY, [-1, 1], [5, -5]);
  const rotateY = useTransform(mouseX, [-1, 1], [-5, 5]);
  const glowOpacity = useTransform(mouseX, [-1, 1], [0.3, 0.6]);

  /**
   * Motion variants
   */
  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 20,
      scale: 0.95,
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.5,
        delay: shouldReduceMotion ? 0 : index * 0.1,
        ease: [0.215, 0.61, 0.355, 1],
      },
    },
  };

  return (
    <motion.div
      ref={cardRef}
      variants={cardVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: shouldReduceMotion ? 0 : rotateX,
        rotateY: shouldReduceMotion ? 0 : rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={cn(
        'relative group',
        'h-full min-h-[280px]',
        'rounded-2xl',
        'bg-gradient-to-br',
        colors.gradient,
        'backdrop-blur-xl',
        'border',
        colors.border,
        'overflow-hidden',
        'cursor-pointer',
        'transition-all duration-500 ease-out',
        'hover:shadow-2xl',
        colors.glow,
        sizeStyles
      )}
      role="article"
      aria-label={service.title}
    >
      {/* Holographic shine effect */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'linear-gradient(135deg, transparent 0%, rgba(255,255,255,0.1) 50%, transparent 100%)',
          opacity: glowOpacity,
        }}
        animate={{
          x: isHovered ? ['0%', '100%'] : '0%',
        }}
        transition={{
          duration: shouldReduceMotion ? 0 : 0.6,
          ease: 'linear',
        }}
      />

      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 p-6 md:p-8 h-full flex flex-col">
        {/* Icon */}
        <motion.div
          className={cn(
            'w-14 h-14 rounded-xl',
            'bg-gradient-to-br from-white/10 to-white/5',
            'backdrop-blur-sm',
            'border border-white/20',
            'flex items-center justify-center mb-4',
            'transition-all duration-300',
            isHovered && 'scale-110'
          )}
          animate={
            shouldReduceMotion
              ? {}
              : {
                  rotate: isHovered ? [0, -5, 5, -5, 0] : 0,
                }
          }
          transition={{ duration: 0.5 }}
        >
          <service.icon className={cn('w-7 h-7', colors.icon)} />
        </motion.div>

        {/* Title */}
        <h3 className="text-xl md:text-2xl font-bold text-white mb-3">
          {service.title}
        </h3>

        {/* Description */}
        <p className="text-sm md:text-base text-gray-300 leading-relaxed mb-4 flex-grow">
          {service.description}
        </p>

        {/* Stats or CTA */}
        {'stats' in service && service.stats ? (
          <div className="flex items-center gap-4 mt-auto">
            <div>
              <div className={cn('text-3xl font-bold', colors.stat)}>
                {service.stats.value}
              </div>
              <div className="text-xs text-gray-400">{service.stats.label}</div>
            </div>
            <motion.div
              className="ml-auto"
              animate={
                shouldReduceMotion
                  ? {}
                  : {
                      x: isHovered ? 5 : 0,
                    }
              }
              transition={{ duration: 0.3 }}
            >
              <ArrowRight className={cn('w-5 h-5', colors.icon)} />
            </motion.div>
          </div>
        ) : (
          <motion.div
            className="mt-auto flex items-center gap-2 text-sm font-semibold"
            style={{ color: colors.icon.replace('text-', '') }}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    x: isHovered ? 5 : 0,
                  }
            }
            transition={{ duration: 0.3 }}
          >
            <span>Learn more</span>
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        )}
      </div>

      {/* Category badge */}
      <div className="absolute top-4 right-4">
        <span
          className={cn(
            'text-xs font-mono font-medium px-2 py-1 rounded-md',
            'bg-white/10 backdrop-blur-sm border border-white/20',
            'text-gray-300'
          )}
        >
          {service.category}
        </span>
      </div>
    </motion.div>
  );
};

/**
 * Main Services Section Component
 */
export interface ServicesSectionProps {
  className?: string;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ className }) => {
  const shouldReduceMotion = prefersReducedMotion();

  /**
   * Section animations
   */
  const sectionVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: shouldReduceMotion ? 0.01 : 0.6,
        staggerChildren: 0.1,
      },
    },
  };

  return (
    <section
      className={cn(
        'relative py-24 md:py-32 overflow-hidden',
        'bg-gradient-to-b from-black via-gray-950 to-black',
        className
      )}
      aria-labelledby="services-heading"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,245,255,0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,245,255,0.05) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6 }}
          className="text-center mb-16 md:mb-20"
        >
          <motion.span
            className={cn(
              'inline-block text-sm font-mono font-semibold mb-4',
              'px-4 py-2 rounded-full',
              'bg-cyan-500/10 border border-cyan-500/30',
              'text-cyan-400'
            )}
            animate={
              shouldReduceMotion
                ? {}
                : {
                    opacity: [0.5, 1, 0.5],
                  }
            }
            transition={{ duration: 2, repeat: Infinity }}
          >
            THE SOLUTION
          </motion.span>

          <h2
            id="services-heading"
            className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
          >
            Complete AI Automation Suite
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mx-auto leading-relaxed">
            Six powerful AI agents that work together to automate your entire business
            operations. Deploy individually or as a complete ecosystem.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <motion.div
          variants={sectionVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]"
        >
          {SERVICES.map((service, index) => (
            <HolographicCard key={service.id} service={service} index={index} />
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{
            duration: shouldReduceMotion ? 0.01 : 0.6,
            delay: shouldReduceMotion ? 0 : 0.4,
          }}
          className="mt-16 text-center"
        >
          <p className="text-gray-400 mb-6">
            Not sure which services you need? Get a free automation audit.
          </p>
          <motion.button
            whileHover={shouldReduceMotion ? {} : { scale: 1.05 }}
            whileTap={shouldReduceMotion ? {} : { scale: 0.95 }}
            className={cn(
              'inline-flex items-center gap-2 px-8 py-4',
              'bg-white text-black font-semibold rounded-sm',
              'hover:bg-cyan-400 transition-colors duration-300',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400'
            )}
            aria-label="Get free automation audit"
          >
            <Calendar className="w-5 h-5" />
            <span>Book Your Free Audit</span>
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default ServicesSection;
