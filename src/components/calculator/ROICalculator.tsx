/**
 * ROI Calculator Component
 *
 * Interactive calculator leveraging:
 * - IKEA Effect (user investment in inputs)
 * - Loss Aversion (framing current state as losses)
 * - Anchoring (showing cost before savings)
 * - Endowment Effect (personalized results)
 * - Commitment & Consistency (micro-commitment to macro-action)
 */

'use client';

import React, { useState, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Calculator,
  Users,
  Clock,
  DollarSign,
  TrendingUp,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  Calendar,
} from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { prefersReducedMotion } from '@/lib/utils/animations';

/**
 * Calculator input configuration
 */
interface CalculatorInput {
  id: string;
  label: string;
  helper: string;
  placeholder: string;
  icon: React.ElementType;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  suffix?: string;
}

const INPUTS: CalculatorInput[] = [
  {
    id: 'teamSize',
    label: 'Team members doing repetitive work',
    helper: 'Include anyone handling manual data entry, scheduling, or follow-ups',
    placeholder: '5',
    icon: Users,
    min: 1,
    max: 100,
    step: 1,
  },
  {
    id: 'hoursLost',
    label: 'Hours spent on manual tasks (per person, weekly)',
    helper: 'Think: email follow-ups, data entry, scheduling, reporting',
    placeholder: '15',
    icon: Clock,
    min: 1,
    max: 40,
    step: 1,
    suffix: 'hrs',
  },
  {
    id: 'hourlyCost',
    label: 'Average fully-loaded hourly cost',
    helper: 'Salary + benefits + overhead / 2,080 hours',
    placeholder: '75',
    icon: DollarSign,
    min: 25,
    max: 500,
    step: 5,
    prefix: '$',
  },
];

/**
 * Calculate ROI metrics
 */
interface ROIResults {
  annualCost: number;
  hoursLostYearly: number;
  fteEquivalent: number;
  potentialSavings: number;
  roiMultiplier: number;
  hoursReclaimed: number;
}

const calculateROI = (
  teamSize: number,
  hoursLost: number,
  hourlyCost: number
): ROIResults => {
  const weeksPerYear = 52;
  const hoursPerFTE = 2080;
  const automationRate = 0.8; // 80% automation assumption
  const automationCost = teamSize * 500 * 12; // Estimated annual cost

  const annualCost = teamSize * hoursLost * hourlyCost * weeksPerYear;
  const hoursLostYearly = teamSize * hoursLost * weeksPerYear;
  const fteEquivalent = hoursLostYearly / hoursPerFTE;
  const potentialSavings = annualCost * automationRate;
  const roiMultiplier = potentialSavings / automationCost;
  const hoursReclaimed = hoursLostYearly * automationRate;

  return {
    annualCost,
    hoursLostYearly,
    fteEquivalent,
    potentialSavings,
    roiMultiplier: Math.max(roiMultiplier, 1),
    hoursReclaimed,
  };
};

/**
 * Format currency
 */
const formatCurrency = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Format number with commas
 */
const formatNumber = (value: number): string => {
  return new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(value);
};

/**
 * Slider Input Component
 */
interface SliderInputProps {
  input: CalculatorInput;
  value: number;
  onChange: (value: number) => void;
}

const SliderInput: React.FC<SliderInputProps> = ({ input, value, onChange }) => {
  const Icon = input.icon;

  const percentage = ((value - input.min) / (input.max - input.min)) * 100;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label
          htmlFor={input.id}
          className="flex items-center gap-2 text-sm font-medium text-white"
        >
          <Icon size={16} className="text-cyan-400" aria-hidden="true" />
          {input.label}
        </label>
        <div
          className="text-lg font-bold text-cyan-400"
          style={{ fontVariantNumeric: 'tabular-nums' }}
        >
          {input.prefix}
          {formatNumber(value)}
          {input.suffix && ` ${input.suffix}`}
        </div>
      </div>

      <p className="text-xs text-gray-500">{input.helper}</p>

      <div className="relative h-2">
        {/* Progress fill (behind thumb) */}
        <div
          className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 pointer-events-none"
          style={{ width: `${percentage}%` }}
          aria-hidden="true"
        />
        {/* Track background (behind fill) */}
        <div className="absolute top-0 left-0 w-full h-full rounded-full bg-white/10" />
        {/* Fill on top of track background */}
        <div
          className="absolute top-0 left-0 h-full rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 pointer-events-none"
          style={{ width: `${percentage}%` }}
          aria-hidden="true"
        />
        {/* Input on top of everything */}
        <input
          type="range"
          id={input.id}
          min={input.min}
          max={input.max}
          step={input.step}
          value={value}
          onChange={(e) => onChange(Number(e.target.value))}
          className={cn(
            'absolute top-0 left-0 w-full h-full appearance-none cursor-pointer bg-transparent z-10',
            '[&::-webkit-slider-thumb]:appearance-none',
            '[&::-webkit-slider-thumb]:w-5',
            '[&::-webkit-slider-thumb]:h-5',
            '[&::-webkit-slider-thumb]:rounded-full',
            '[&::-webkit-slider-thumb]:bg-cyan-400',
            '[&::-webkit-slider-thumb]:shadow-[0_0_20px_rgba(0,245,255,0.5)]',
            '[&::-webkit-slider-thumb]:cursor-grab',
            '[&::-webkit-slider-thumb]:active:cursor-grabbing',
            '[&::-webkit-slider-thumb]:transition-transform',
            '[&::-webkit-slider-thumb]:hover:scale-110',
            '[&::-webkit-slider-runnable-track]:bg-transparent',
            '[&::-moz-range-thumb]:w-5',
            '[&::-moz-range-thumb]:h-5',
            '[&::-moz-range-thumb]:rounded-full',
            '[&::-moz-range-thumb]:bg-cyan-400',
            '[&::-moz-range-thumb]:border-0',
            '[&::-moz-range-thumb]:cursor-grab',
            '[&::-moz-range-track]:bg-transparent',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black'
          )}
          aria-label={`${input.label}: ${value}`}
        />
      </div>
    </div>
  );
};

/**
 * Result Card Component
 */
interface ResultCardProps {
  label: string;
  value: string;
  subtext: string;
  icon: React.ElementType;
  variant: 'loss' | 'gain';
  delay?: number;
}

const ResultCard: React.FC<ResultCardProps> = ({
  label,
  value,
  subtext,
  icon: Icon,
  variant,
  delay = 0,
}) => {
  const shouldReduceMotion = prefersReducedMotion();

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: shouldReduceMotion ? 0.01 : 0.5,
        delay: shouldReduceMotion ? 0 : delay,
      }}
      className={cn(
        'relative p-6 rounded-xl',
        'backdrop-blur-xl border',
        variant === 'loss'
          ? 'bg-red-500/10 border-red-500/30'
          : 'bg-emerald-500/10 border-emerald-500/30'
      )}
    >
      <div className="flex items-start gap-4">
        <div
          className={cn(
            'p-3 rounded-lg',
            variant === 'loss' ? 'bg-red-500/20' : 'bg-emerald-500/20'
          )}
        >
          <Icon
            size={24}
            className={variant === 'loss' ? 'text-red-400' : 'text-emerald-400'}
            aria-hidden="true"
          />
        </div>
        <div className="flex-1 min-w-0">
          <p className="text-sm text-gray-400 mb-1">{label}</p>
          <p
            className={cn(
              'text-xl sm:text-2xl md:text-3xl font-bold',
              variant === 'loss' ? 'text-red-400' : 'text-emerald-400'
            )}
            style={{ fontVariantNumeric: 'tabular-nums' }}
          >
            {value}
          </p>
          <p className="text-xs text-gray-500 mt-1">{subtext}</p>
        </div>
      </div>
    </motion.div>
  );
};

/**
 * Main ROI Calculator Component
 */
export interface ROICalculatorProps {
  className?: string;
}

export const ROICalculator: React.FC<ROICalculatorProps> = ({ className }) => {
  const shouldReduceMotion = prefersReducedMotion();

  // Input state
  const [teamSize, setTeamSize] = useState(5);
  const [hoursLost, setHoursLost] = useState(15);
  const [hourlyCost, setHourlyCost] = useState(75);
  const [showResults, setShowResults] = useState(false);
  const [viewMode, setViewMode] = useState<'loss' | 'gain'>('loss');

  // Calculate results
  const results = useMemo(
    () => calculateROI(teamSize, hoursLost, hourlyCost),
    [teamSize, hoursLost, hourlyCost]
  );

  // Handle calculate click
  const handleCalculate = useCallback(() => {
    setShowResults(true);
  }, []);

  // Input handlers
  const inputHandlers = useMemo(
    () => ({
      teamSize: setTeamSize,
      hoursLost: setHoursLost,
      hourlyCost: setHourlyCost,
    }),
    []
  );

  const inputValues = useMemo(
    () => ({
      teamSize,
      hoursLost,
      hourlyCost,
    }),
    [teamSize, hoursLost, hourlyCost]
  );

  return (
    <section
      id="roi-calculator"
      className={cn(
        'relative py-24 md:py-32 overflow-hidden',
        'bg-gradient-to-b from-black via-gray-950 to-black',
        className
      )}
      aria-labelledby="calculator-heading"
    >
      {/* Background grid */}
      <div className="absolute inset-0 opacity-20" aria-hidden="true">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0,245,255,0.03) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0,245,255,0.03) 1px, transparent 1px)
            `,
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm font-mono font-semibold mb-4 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Calculator size={16} aria-hidden="true" />
            CALCULATE YOUR SAVINGS
          </span>

          <h2
            id="calculator-heading"
            className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            How Much Is Manual Work{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-400">
              Costing You?
            </span>
          </h2>

          <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto">
            Most teams lose 20+ hours per week to tasks AI can handle.
            See what you&apos;re leaving on the table.
          </p>
        </motion.div>

        {/* Calculator Container */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Input Panel */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: 0.1 }}
            className={cn(
              'p-4 sm:p-6 md:p-8 rounded-xl sm:rounded-2xl',
              'bg-gradient-to-br from-white/10 to-white/5',
              'backdrop-blur-xl border border-white/10'
            )}
          >
            <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
              <Sparkles size={20} className="text-cyan-400" aria-hidden="true" />
              Your Current Situation
            </h3>

            <div className="space-y-8">
              {INPUTS.map((input) => (
                <SliderInput
                  key={input.id}
                  input={input}
                  value={inputValues[input.id as keyof typeof inputValues]}
                  onChange={inputHandlers[input.id as keyof typeof inputHandlers]}
                />
              ))}
            </div>

            {/* Calculate Button */}
            {!showResults && (
              <motion.button
                type="button"
                onClick={handleCalculate}
                className={cn(
                  'w-full mt-8 py-4 px-6 rounded-xl',
                  'bg-gradient-to-r from-cyan-500 to-blue-500',
                  'text-black font-bold text-lg',
                  'hover:from-cyan-400 hover:to-blue-400',
                  'transition-colors duration-300',
                  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black'
                )}
                whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
              >
                Calculate My Losses
              </motion.button>
            )}

            {/* Toggle after results shown */}
            {showResults && (
              <div className="mt-8 flex gap-2 p-1 bg-white/5 rounded-lg">
                <button
                  type="button"
                  onClick={() => setViewMode('loss')}
                  className={cn(
                    'flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-300',
                    viewMode === 'loss'
                      ? 'bg-red-500/20 text-red-400'
                      : 'text-gray-400 hover:text-white'
                  )}
                  aria-pressed={viewMode === 'loss'}
                >
                  Without Automation
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('gain')}
                  className={cn(
                    'flex-1 py-2.5 sm:py-3 px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-semibold transition-colors duration-300',
                    viewMode === 'gain'
                      ? 'bg-emerald-500/20 text-emerald-400'
                      : 'text-gray-400 hover:text-white'
                  )}
                  aria-pressed={viewMode === 'gain'}
                >
                  With SheLuvsPaco AI
                </button>
              </div>
            )}
          </motion.div>

          {/* Results Panel */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: 0.2 }}
            className="space-y-6"
          >
            <AnimatePresence mode="wait">
              {!showResults ? (
                <motion.div
                  key="placeholder"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className={cn(
                    'h-full min-h-[400px] flex items-center justify-center',
                    'p-8 rounded-2xl',
                    'bg-gradient-to-br from-white/5 to-white/[0.02]',
                    'backdrop-blur-xl border border-white/10 border-dashed'
                  )}
                >
                  <div className="text-center">
                    <Calculator
                      size={48}
                      className="text-gray-600 mx-auto mb-4"
                      aria-hidden="true"
                    />
                    <p className="text-gray-500">
                      Adjust the sliders and click calculate
                      <br />
                      to see your results
                    </p>
                  </div>
                </motion.div>
              ) : viewMode === 'loss' ? (
                <motion.div
                  key="loss-results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-bold text-red-400 flex items-center gap-2">
                    <AlertTriangle size={20} aria-hidden="true" />
                    Your Current Losses
                  </h3>

                  <ResultCard
                    label="You're burning annually"
                    value={formatCurrency(results.annualCost)}
                    subtext="on work AI should be doing"
                    icon={DollarSign}
                    variant="loss"
                    delay={0}
                  />

                  <ResultCard
                    label="Hours your team wastes each year"
                    value={`${formatNumber(results.hoursLostYearly)} hours`}
                    subtext={`That's ${results.fteEquivalent.toFixed(1)} full-time employees worth of productivity`}
                    icon={Clock}
                    variant="loss"
                    delay={0.1}
                  />

                  <div className="pt-4">
                    <p className="text-sm text-gray-400 mb-4">
                      Every week you wait, you lose another{' '}
                      <span className="text-red-400 font-semibold">
                        {formatCurrency(results.annualCost / 52)}
                      </span>
                    </p>
                    <button
                      type="button"
                      onClick={() => setViewMode('gain')}
                      className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold flex items-center gap-1 transition-colors"
                    >
                      See what you could save with automation
                      <ArrowRight size={16} aria-hidden="true" />
                    </button>
                  </div>
                </motion.div>
              ) : (
                <motion.div
                  key="gain-results"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <h3 className="text-xl font-bold text-emerald-400 flex items-center gap-2">
                    <TrendingUp size={20} aria-hidden="true" />
                    With SheLuvsPaco AI
                  </h3>

                  <ResultCard
                    label="Annual savings"
                    value={formatCurrency(results.potentialSavings)}
                    subtext="back in your pocket"
                    icon={DollarSign}
                    variant="gain"
                    delay={0}
                  />

                  <ResultCard
                    label="Hours reclaimed annually"
                    value={`${formatNumber(results.hoursReclaimed)} hours`}
                    subtext={`Equivalent to ${(results.fteEquivalent * 0.8).toFixed(1)} new hires at zero cost`}
                    icon={Clock}
                    variant="gain"
                    delay={0.1}
                  />

                  <ResultCard
                    label="Potential ROI"
                    value={`${results.roiMultiplier.toFixed(1)}x return`}
                    subtext="Based on 80% task automation rate"
                    icon={TrendingUp}
                    variant="gain"
                    delay={0.2}
                  />

                  {/* CTA */}
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: shouldReduceMotion ? 0 : 0.4 }}
                    className="pt-6 space-y-4"
                  >
                    <p className="text-sm text-gray-400">
                      These numbers are conservative. Most clients see results within 30 days.
                    </p>

                    <motion.button
                      type="button"
                      onClick={() => window.location.href = '/contact'}
                      className={cn(
                        'w-full py-4 px-6 rounded-xl',
                        'bg-white text-black font-bold text-lg',
                        'hover:bg-cyan-400 hover:shadow-[0_0_40px_rgba(0,245,255,0.4)]',
                        'transition-colors duration-300',
                        'flex items-center justify-center gap-2',
                        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black'
                      )}
                      whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
                      whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
                      aria-label="Get your custom automation plan"
                    >
                      <Calendar size={20} aria-hidden="true" />
                      Schedule A Free Audit
                    </motion.button>

                    <p className="text-center text-xs text-gray-500">
                      No commitment. No pitch. Just clarity.
                    </p>
                  </motion.div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ROICalculator;
