/**
 * Home Page - Nexus AI Automation Agency
 *
 * Complete landing page with all sections:
 * 1. Hero (Fear-Urgency variant)
 * 2. Features (Service cards)
 * 3. Services (ROI Data Sheet)
 * 4. How It Works (3-step timeline)
 * 5. The Hard Truth (Problem/Agitation)
 * 6. ROI Calculator (Interactive)
 * 7. FAQ (Accordion)
 * 8. Final CTA (Live calendar)
 * 9. Footer
 */


import SentientHero from '@/components/hero/SentientHero';
import { ProblemSection } from '@/components/problem';
import DataSheetServices from '@/components/services/DataSheetServices';
import { FeaturesSection } from '@/components/features';
import { HowItWorksSection } from '@/components/how-it-works';
import { ROICalculator } from '@/components/calculator';
import { FAQSection } from '@/components/faq';
import { CTASection } from '@/components/cta';
import { Footer } from '@/components/footer';

export const dynamic = 'force-dynamic';
export const revalidate = 0;

export default function HomePage() {
  return (
    <main className="min-h-screen bg-black">
      {/* Hero Section */}
      <SentientHero />

      {/* Features / Services */}
      <FeaturesSection />

      {/* Services - ROI Data Sheet */}
      <DataSheetServices />

      {/* How It Works */}
      <HowItWorksSection />

      {/* The Hard Truth */}
      <ProblemSection />

      {/* ROI Calculator - Interactive Element */}
      <ROICalculator />

      {/* CTA Contact Form */}
      <CTASection />

      {/* FAQ */}
      <FAQSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}