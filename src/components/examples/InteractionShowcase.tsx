/**
 * Interaction Design Showcase
 *
 * This component demonstrates all the interaction design components
 * working together in a cohesive interface.
 */

'use client';

import React, { useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  RippleButton,
  ToggleSwitch,
  ProgressBar,
  CircularProgress,
  SwipeCardStack,
  ToastProvider,
  useToast,
  TiltFeatureCard,
  TiltPricingCard,
  CardSkeleton,
} from '@/components/ui';
import { CheckCircle2, Zap, Shield, Sparkles } from 'lucide-react';

/**
 * Interaction Showcase Component
 */
export function InteractionShowcase() {
  return (
    <ToastProvider position="top-right" maxToasts={5}>
      <ShowcaseContent />
    </ToastProvider>
  );
}

function ShowcaseContent() {
  const { addToast } = useToast();

  // Demo states
  const [enabled, setEnabled] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loading, setLoading] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);

  // Simulate progress
  const simulateProgress = useCallback(() => {
    setProgress(0);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          addToast({
            type: 'success',
            title: 'Complete!',
            description: 'The progress bar finished.',
          });
          return 100;
        }
        return prev + 2;
      });
    }, 50);
  }, [addToast]);

  // Simulate loading
  const simulateLoading = useCallback(() => {
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      addToast({
        type: 'success',
        title: 'Loaded!',
        description: 'Your content is ready.',
      });
    }, 2000);
  }, [addToast]);

  // Swipe cards data
  const [cards] = useState([
    {
      id: 1,
      content: (
        <div className="p-8">
          <h3 className="text-2xl font-bold text-white mb-2">Interactive Cards</h3>
          <p className="text-white/60">Swipe left to dismiss, right to save</p>
        </div>
      ),
    },
    {
      id: 2,
      content: (
        <div className="p-8">
          <h3 className="text-2xl font-bold text-white mb-2">Gesture Support</h3>
          <p className="text-white/60">Touch-friendly interactions</p>
        </div>
      ),
    },
    {
      id: 3,
      content: (
        <div className="p-8">
          <h3 className="text-2xl font-bold text-white mb-2">Smooth Animations</h3>
          <p className="text-white/60">Spring physics for natural feel</p>
        </div>
      ),
    },
  ]);

  return (
    <div className="min-h-screen bg-black text-white p-8">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="text-5xl font-bold mb-4 bg-gradient-to-r from-[#0EA5E9] to-sky-400 bg-clip-text text-transparent">
            Interaction Design Showcase
          </h1>
          <p className="text-white/60 text-lg">
            Demonstrating all available interaction components
          </p>
        </motion.div>

        {/* Buttons Section */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Buttons & Feedback</h2>
          <div className="flex flex-wrap gap-4">
            <RippleButton variant="primary" size="lg">
              Primary Action
            </RippleButton>
            <RippleButton variant="secondary" size="lg">
              Secondary Action
            </RippleButton>
            <RippleButton variant="ghost" size="lg">
              Ghost Button
            </RippleButton>
            <RippleButton
              variant="primary"
              size="lg"
              loading={loading}
              onClick={simulateLoading}
            >
              Loading State
            </RippleButton>
          </div>
        </section>

        {/* Toggle Switch */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Toggle Switch</h2>
          <div className="flex flex-wrap gap-8">
            <ToggleSwitch
              checked={enabled}
              onChange={setEnabled}
              label="Enable notifications"
              description="Receive push notifications for updates"
              size="md"
            />
            <ToggleSwitch
              checked={enabled}
              onChange={setEnabled}
              label="Dark mode"
              size="lg"
              checkedColor="#0EA5E9"
            />
          </div>
        </section>

        {/* Progress Bars */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Progress Indicators</h2>
          <div className="space-y-8 max-w-2xl">
            <div>
              <div className="flex justify-between mb-2">
                <span className="text-white/80">File Upload</span>
                <span className="text-white/80">{progress}%</span>
              </div>
              <ProgressBar
                value={progress}
                showLabel
                labelPosition="outside"
                striped
                animated
              />
            </div>

            <div className="flex gap-8">
              <RippleButton onClick={simulateProgress}>Simulate Progress</RippleButton>
              <RippleButton onClick={() => setProgress(0)}>Reset</RippleButton>
            </div>

            <div className="flex items-center gap-8">
              <CircularProgress value={75} size={120} showLabel />
              <CircularProgress value={progress} size={80} strokeWidth={6} />
            </div>
          </div>
        </section>

        {/* Tilt Cards */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">3D Tilt Cards</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TiltFeatureCard
              title="Lightning Fast"
              description="Optimized animations running at 60fps using GPU acceleration"
              icon={<Zap className="w-6 h-6" />}
            />
            <TiltFeatureCard
              title="Accessible"
              description="Respects prefers-reduced-motion and provides keyboard support"
              icon={<Shield className="w-6 h-6" />}
            />
            <TiltFeatureCard
              title="Delightful"
              description="Smooth spring animations for natural, responsive interactions"
              icon={<Sparkles className="w-6 h-6" />}
            />
          </div>
        </section>

        {/* Pricing Cards */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Interactive Pricing</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <TiltPricingCard
              title="Starter"
              price="$0"
              period="/month"
              features={[
                '5 projects',
                'Basic analytics',
                'Community support',
                '1 user',
              ]}
              cta="Get Started"
            />
            <TiltPricingCard
              title="Pro"
              price="$29"
              period="/month"
              features={[
                'Unlimited projects',
                'Advanced analytics',
                'Priority support',
                '5 users',
                'Custom integrations',
              ]}
              cta="Upgrade to Pro"
              featured
            />
            <TiltPricingCard
              title="Enterprise"
              price="$99"
              period="/month"
              features={[
                'Everything in Pro',
                'Dedicated support',
                'SLA guarantee',
                'Unlimited users',
                'White-label option',
              ]}
              cta="Contact Sales"
            />
          </div>
        </section>

        {/* Swipe Cards */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Swipeable Cards</h2>
          <div className="flex justify-center">
            <div className="w-full max-w-md h-96">
              <SwipeCardStack
                cards={cards}
                onDismiss={(_, direction) => {
                  if (direction === 'right') {
                    addToast({ title: 'Saved!', type: 'success' });
                  } else {
                    addToast({ title: 'Dismissed', type: 'info' });
                  }
                }}
                onEmpty={() => addToast({ title: 'No more cards', type: 'info' })}
              />
            </div>
          </div>
        </section>

        {/* Toast Notifications */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Toast Notifications</h2>
          <div className="flex flex-wrap gap-4">
            <RippleButton
              onClick={() => addToast({
                title: 'Success message',
                type: 'success',
                description: 'Your action was completed successfully.',
              })}
            >
              Success Toast
            </RippleButton>
            <RippleButton
              variant="secondary"
              onClick={() => addToast({
                title: 'Error message',
                type: 'error',
                description: 'Something went wrong. Please try again.',
              })}
            >
              Error Toast
            </RippleButton>
            <RippleButton
              variant="secondary"
              onClick={() => addToast({
                title: 'Warning message',
                type: 'warning',
                description: 'Are you sure you want to proceed?',
              })}
            >
              Warning Toast
            </RippleButton>
            <RippleButton
              variant="secondary"
              onClick={() => addToast({
                title: 'Info message',
                type: 'info',
                description: 'Here is some additional information.',
              })}
            >
              Info Toast
            </RippleButton>
          </div>
        </section>

        {/* Loading Skeletons */}
        <section className="space-y-6">
          <h2 className="text-3xl font-bold">Loading States</h2>
          <div className="flex gap-4 mb-6">
            <RippleButton onClick={() => setShowSkeleton(!showSkeleton)}>
              {showSkeleton ? 'Show Content' : 'Show Skeleton'}
            </RippleButton>
          </div>

          {showSkeleton ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <CardSkeleton key={i} />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {Array.from({ length: 3 }).map((_, i) => (
                <TiltFeatureCard
                  key={i}
                  title="Feature Title"
                  description="This is the actual content that loads after the skeleton placeholder."
                  icon={<CheckCircle2 className="w-6 h-6" />}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

export default InteractionShowcase;
