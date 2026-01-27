/**
 * Hero Section Integration Example
 *
 * This file demonstrates how to integrate the Hero Section
 * into a Next.js application with:
 * - Error boundaries
 * - Loading states
 * - Data fetching
 * - SSR/SSG considerations
 */

'use client';

import React, { Suspense, useEffect, useState } from 'react';
import { HeroSection } from './index';
import { DeepSpaceEnvironment } from '@/components/visual/DeepSpaceEnvironment';
import { InterferenceOverlay } from '@/components/visual/InterferenceOverlay';
import { CustomCursor } from '@/components/visual/CustomCursor';
import { HeroError, HeroLoadingState } from '@/lib/types/hero';

/**
 * Hero Section Skeleton (Loading State)
 */
export const HeroSkeleton: React.FC = () => {
  return (
    <section
      className="relative min-h-screen flex items-center justify-center bg-black"
      aria-label="Loading"
    >
      <div className="w-full max-w-5xl mx-auto px-6">
        {/* Skeleton animation */}
        <div className="space-y-6 animate-pulse">
          <div className="h-8 bg-white/10 rounded w-64 mx-auto" />
          <div className="h-16 md:h-20 bg-white/10 rounded max-w-4xl mx-auto" />
          <div className="h-6 bg-white/10 rounded max-w-3xl mx-auto" />
          <div className="h-32 bg-white/10 rounded max-w-2xl mx-auto mt-8" />
          <div className="flex justify-center gap-4 mt-8">
            <div className="h-14 w-48 bg-white/10 rounded-sm" />
            <div className="h-14 w-40 bg-white/10 rounded-sm" />
          </div>
        </div>
      </div>
    </section>
  );
};

/**
 * Hero Section Error Boundary
 */
interface HeroErrorBoundaryProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

interface HeroErrorBoundaryState {
  hasError: boolean;
  error: Error | null;
}

class HeroErrorBoundary extends React.Component<
  HeroErrorBoundaryProps,
  HeroErrorBoundaryState
> {
  constructor(props: HeroErrorBoundaryProps) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
    };
  }

  static getDerivedStateFromError(error: Error): HeroErrorBoundaryState {
    return {
      hasError: true,
      error,
    };
  }

  override componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    // Log error to error reporting service
    console.error('Hero Section Error:', error, errorInfo);

    // You could also send to an error tracking service
    // if (typeof window !== 'undefined' && window.Sentry) {
    //   window.Sentry.captureException(error);
    // }
  }

  override render() {
    if (this.state.hasError) {
      if (this.props.fallback) {
        return this.props.fallback;
      }

      // Default error fallback
      return (
        <section className="relative min-h-screen flex items-center justify-center bg-black">
          <div className="text-center px-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-red-500/20 rounded-full mb-6">
              <svg
                className="w-8 h-8 text-red-400"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"
                />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-white mb-2">
              Something went wrong
            </h2>
            <p className="text-gray-400 mb-6">
              We couldn&apos;t load the hero section. Please refresh the page.
            </p>
            <button
              onClick={() => window.location.reload()}
              className="px-6 py-3 bg-white text-black font-semibold rounded-sm hover:bg-cyan-400 transition-colors"
            >
              Refresh Page
            </button>
          </div>
        </section>
      );
    }

    return this.props.children;
  }
}

/**
 * Hero Section with Data Fetching
 */
interface HeroWithDataProps {
  variant?: 'fear_urgency' | 'opportunity_growth' | 'authority_proof';
  apiEndpoint?: string;
}

const HeroWithData: React.FC<HeroWithDataProps> = ({
  variant = 'fear_urgency',
  apiEndpoint = '/api/hero-stats',
}) => {
  const [loadingState, setLoadingState] = useState<HeroLoadingState>({
    isScriptLoading: true,
    isContentLoading: true,
    isStatsLoading: true,
    error: null,
  });

  /**
   * Fetch live stats
   */
  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoadingState((prev) => ({ ...prev, isStatsLoading: true }));

        const response = await fetch(apiEndpoint, {
          method: 'GET',
          headers: {
            'Content-Type': 'application/json',
          },
          // Add cache control for stale-while-revalidate
          next: { revalidate: 60 },
        });

        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }

        await response.json(); // Consume response but don't use (stats use defaults)

        setLoadingState((prev) => ({ ...prev, isStatsLoading: false, error: null }));
      } catch (error) {
        console.error('Failed to fetch stats:', error);

        setLoadingState((prev) => ({
          ...prev,
          isStatsLoading: false,
          error:
            error instanceof Error
              ? new HeroError(error.message, 'STATS_FETCH_ERROR', 'HeroWithData')
              : new HeroError('Unknown error', 'UNKNOWN_ERROR', 'HeroWithData'),
        }));
      }
    };

    fetchStats();
  }, [apiEndpoint]);

  /**
   * Handle script loading
   */
  useEffect(() => {
    // Simulate script loading check
    const timer = setTimeout(() => {
      setLoadingState((prev) => ({ ...prev, isScriptLoading: false }));
    }, 100);

    return () => clearTimeout(timer);
  }, []);

  /**
   * Handle content loading
   */
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoadingState((prev) => ({ ...prev, isContentLoading: false }));
    }, 500);

    return () => clearTimeout(timer);
  }, []);

  /**
   * CTA handlers
   */
  const handlePrimaryCTA = () => {
    // Track conversion
    if (typeof window !== 'undefined' && (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag) {
      const gtag = (window as unknown as { gtag: (...args: unknown[]) => void }).gtag;
      gtag('event', 'conversion', {
        send_to: 'AW-CONVERSION_ID',
        value: 1.0,
        currency: 'USD',
      });
    }

    // Navigate to booking
    window.location.href = '/book-call';
  };

  const handleSecondaryCTA = () => {
    // Navigate to case studies
    window.location.href = '/case-studies';
  };

  /**
   * Show skeleton while loading
   */
  if (loadingState.isContentLoading || loadingState.isScriptLoading) {
    return <HeroSkeleton />;
  }

  return (
    <>
      {/* Visual effects */}
      <DeepSpaceEnvironment />
      <InterferenceOverlay />
      <CustomCursor />

      {/* Hero section */}
      <HeroSection
        variant={variant}
        onPrimaryCTA={handlePrimaryCTA}
        onSecondaryCTA={handleSecondaryCTA}
        backgroundComponent={null} // Already handled above
      />

      {/* Error state toast */}
      {loadingState.error && (
        <div className="fixed bottom-4 right-4 bg-red-500/20 border border-red-500/50 text-red-400 px-4 py-3 rounded-sm text-sm">
          Some data failed to load. Showing default values.
        </div>
      )}
    </>
  );
};

/**
 * Hero Section with SSR/Static Support
 *
 * For Next.js App Router with SSR:
 * - Wrap in Suspense for streaming
 * - Use async component for server data
 */
export const HeroSectionSSR: React.FC = async () => {
  // Server-side data fetching
  // const stats = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/hero-stats`, {
  //   cache: 'no-store',
  // })
  //   .then((res) => res.json())
  //   .catch(() => ({
  //     businessesAutomated: 147,
  //     hoursSavedDaily: 15,
  //     avgResponseTimeImprovement: 87,
  //     monthlyRevenueIncrease: 28,
  //   }));

  return (
    <HeroErrorBoundary>
      <Suspense fallback={<HeroSkeleton />}>
        <HeroWithData variant="fear_urgency" />
      </Suspense>
    </HeroErrorBoundary>
  );
};

/**
 * Default export for easy import
 */
export default HeroWithData;

/**
 * Usage examples:
 *
 * 1. Basic usage with default props:
 *    import HeroSection from '@/components/hero/HeroExample';
 *    <HeroSection />
 *
 * 2. With specific variant:
 *    <HeroSection variant="opportunity_growth" />
 *
 * 3. With SSR (App Router):
 *    import { HeroSectionSSR } from '@/components/hero/HeroExample';
 *    <HeroSectionSSR />
 *
 * 4. With custom API endpoint:
 *    <HeroSection apiEndpoint="/api/custom-stats" />
 */