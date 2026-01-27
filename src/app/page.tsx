/**
 * Home Page - Nexus AI Automation Agency
 *
 * Complete landing page with all sections:
 * 1. Hero (Fear-Urgency variant)
 * 2. Trust/Social Proof (Logo marquee, testimonials)
 * 3. Problem/Agitation (Chaos vs Order, money counter)
 * 4. Services (Bento grid, glassmorphism)
 * 5. Features (Color-coded cards)
 * 6. How It Works (3-step timeline)
 * 7. ROI Calculator (Interactive)
 * 8. Pricing (3-tier with anchoring)
 * 9. FAQ (Accordion)
 * 10. Final CTA (Live calendar)
 * 11. Footer
 */

import { Suspense } from 'react';
import HeroWithData, { HeroSkeleton } from '@/components/hero/HeroExample';
import { TrustSection } from '@/components/trust';
import { ProblemSection } from '@/components/problem';
import { ServicesSection } from '@/components/services';
import { FeaturesSection } from '@/components/features';
import { HowItWorksSection } from '@/components/how-it-works';
import { ROICalculator } from '@/components/calculator';
import { PricingSection } from '@/components/pricing';
import { FAQSection } from '@/components/faq';
import { CTASection } from '@/components/cta';
import { Footer } from '@/components/footer';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <Suspense fallback={<HeroSkeleton />}>
        <HeroWithData variant="fear_urgency" />
      </Suspense>

      {/* Trust & Social Proof */}
      <TrustSection />

      {/* The Problem - Agitation */}
      <ProblemSection />

      {/* Services - The Solution */}
      <ServicesSection />

      {/* Features / Services */}
      <FeaturesSection />

      {/* How It Works */}
      <HowItWorksSection />

      {/* ROI Calculator - Interactive Element */}
      <ROICalculator />

      {/* Pricing */}
      <PricingSection />

      {/* FAQ */}
      <FAQSection />

      {/* Final CTA */}
      <CTASection />

      {/* Footer */}
      <Footer />
    </main>
  );
}