# Hero Section Implementation

## Overview

A production-ready Hero Section for AI Automation Agency websites with:

- **Psychology-driven copy** using PAS (Problem-Agitation-Solution) framework
- **Three.js 3D background** with parallax and scroll animations
- **Complete TypeScript typing** with no `any` types
- **Error boundaries** and loading states
- **Accessibility compliance** (WCAG AAA)
- **Performance optimization** following Vercel best practices
- **Responsive design** (mobile-first)
- **A/B testing ready** with multiple copy variants

## Features

### Psychological Triggers
- **Authority Bias**: Technical superiority through advanced 3D environment
- **Social Proof**: Live statistics, client count, testimonials
- **Scarcity/Urgency**: Available spots countdown
- **Loss Aversion**: Daily productivity loss calculation

### Copy Variants
Three psychologically-optimized variants for A/B testing:

1. **Fear-Urgency** (Default)
   - "Your competitors deployed AI agents 6 months ago."
   - Focus: Competitive pressure, FOMO
   - Best for: Cold traffic, first-time visitors

2. **Opportunity-Growth**
   - "Scale your business 24/7 without hiring."
   - Focus: Positive outcome, unlimited potential
   - Best for: Warm traffic, referral traffic

3. **Authority-Proof**
   - "We've automated 147 businesses this year. Yours is next."
   - Focus: Credibility, results-oriented
   - Best for: High-ticket B2B, decision makers

## Installation

### Prerequisites
```bash
npm install framer-motion lucide-react three @types/three
```

### File Structure
```
src/
├── components/
│   ├── hero/
│   │   ├── index.ts                 # Main exports
│   │   ├── CTAButton.tsx            # CTA button with tooltip
│   │   ├── HeroContent.tsx          # Main content & copy
│   │   ├── AnimatedCounter.tsx      # Live statistics
│   │   ├── TrustBadge.tsx           # Social proof elements
│   │   ├── UrgencyBanner.tsx        # Scarcity indicators
│   │   └── HeroExample.tsx          # Integration example
│   └── visual/
│       ├── DeepSpaceEnvironment.tsx # Three.js 3D background
│       ├── InterferenceOverlay.tsx  # Scanline effect
│       └── CustomCursor.tsx         # Custom cursor
├── lib/
│   ├── types/
│   │   └── hero.ts                  # TypeScript interfaces
│   └── utils/
│       ├── animations.ts            # Animation utilities
│       └── cn.ts                    # Classname utility
└── app/
    └── api/
        └── hero-stats/
            └── route.ts             # API endpoint for live stats
```

## Usage

### Basic Usage

```tsx
import HeroSection from '@/components/hero/HeroExample';

export default function Page() {
  return <HeroSection />;
}
```

### With Variant Selection

```tsx
import HeroSection from '@/components/hero/HeroExample';

export default function Page() {
  return (
    <HeroSection variant="opportunity_growth" />
  );
}
```

### With SSR (Next.js App Router)

```tsx
import { HeroSectionSSR } from '@/components/hero/HeroExample';

export default function Page() {
  return <HeroSectionSSR />;
}
```

### Custom Integration

```tsx
import { HeroContent } from '@/components/hero';
import { DeepSpaceEnvironment } from '@/components/visual/DeepSpaceEnvironment';

export default function Page() {
  return (
    <section className="relative min-h-screen">
      <DeepSpaceEnvironment />
      <HeroContent
        variant="fear_urgency"
        onPrimaryCTA={() => console.log('Primary CTA clicked')}
        onSecondaryCTA={() => console.log('Secondary CTA clicked')}
      />
    </section>
  );
}
```

## Components

### CTAButton

High-conversion call-to-action button.

```tsx
import { CTAButton, CTAButtonWithTooltip } from '@/components/hero';

// Basic button
<CTAButton variant="primary" onClick={handleClick}>
  Book Strategy Call
</CTAButton>

// With tooltip
<CTAButtonWithTooltip
  variant="primary"
  tooltip="Get your custom roadmap in 30 minutes"
  onClick={handleClick}
>
  Book Strategy Call
</CTAButtonWithTooltip>

// With icon
<CTAButton variant="secondary" icon={<ArrowRight />}>
  Learn More
</CTAButton>
```

**Props:**
- `variant`: `'primary' | 'secondary' | 'tertiary'`
- `size`: `'sm' | 'md' | 'lg'`
- `loading`: boolean
- `disabled`: boolean
- `fullWidth`: boolean
- `icon`: ReactNode
- `iconPosition`: `'left' | 'right'`

### AnimatedCounter

Animated number counter for statistics.

```tsx
import { AnimatedCounter, LiveStatCard, StatsGrid } from '@/components/hero';

// Simple counter
<AnimatedCounter
  value={147}
  prefix=""
  suffix="+"
  duration={2000}
/>

// Stat card
<LiveStatCard
  label="Businesses Automated"
  value={147}
  suffix="+"
  icon={<Users />}
  trend={{ value: 23, isPositive: true }}
/>

// Stats grid
<StatsGrid
  stats={[
    { label: 'Hours Saved', value: 15, suffix: '+', icon: <Clock /> },
    { label: 'Efficiency', value: 87, suffix: '%', icon: <TrendingUp /> },
  ]}
  columns={3}
/>
```

### TrustBadge

Trust signals and social proof.

```tsx
import { TrustBadge, TrustBar, ClientLogos } from '@/components/hero';

// Single badge
<TrustBadge
  icon={<CheckCircle size={16} />}
  text="Trusted by 147+ businesses"
  verified
/>

// Trust bar
<TrustBar
  badges={[
    { icon: <Shield />, text: 'SOC2 Compliant', verified: true },
    { icon: <Award />, text: 'Industry Leader' },
  ]}
/>

// Client logos
<ClientLogos
  logos={[
    { name: 'Acme Corp', initials: 'ACME' },
    { name: 'Globex', initials: 'GLOBEX' },
  ]}
/>
```

### UrgencyBanner

Scarcity and urgency indicators.

```tsx
import { UrgencyBanner, ScarcityBadge, TimeSensitiveNotice } from '@/components/hero';

// Full urgency banner
<UrgencyBanner
  availableSpots={3}
  totalSpots={10}
  resetDate={new Date('2025-02-01')}
  timezone="PST"
/>

// Compact badge
<ScarcityBadge available={3} total={10} />

// Time-sensitive notice
<TimeSensitiveNotice
  message="Offer expires soon!"
  endDate={new Date('2025-02-01')}
  variant="critical"
/>
```

## API Integration

### Hero Stats Endpoint

The Hero section fetches live statistics from `/api/hero-stats`.

**Response Schema:**
```typescript
{
  businessesAutomated: number;
  hoursSavedDaily: number;
  avgResponseTimeImprovement: number;
  monthlyRevenueIncrease: number;
  lastUpdated: string;
}
```

**Example Response:**
```json
{
  "businessesAutomated": 147,
  "hoursSavedDaily": 15,
  "avgResponseTimeImprovement": 87,
  "monthlyRevenueIncrease": 28,
  "lastUpdated": "2025-01-26T10:30:00Z"
}
```

### Database Integration (Prisma)

```typescript
// prisma/schema.prisma
model HeroStats {
  id                       String   @id @default("default")
  businessesAutomated      Int
  hoursSavedDaily          Int
  avgResponseTimeImprovement Int
  monthlyRevenueIncrease   Int
  lastUpdated              DateTime @updatedAt
}
```

```typescript
// src/app/api/hero-stats/route.ts
import { prisma } from '@/lib/db';

export async function GET() {
  const stats = await prisma.heroStats.findFirst({
    where: { id: 'default' },
  });

  return NextResponse.json(stats, {
    headers: {
      'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
    },
  });
}
```

## Styling

### Tailwind Configuration

Ensure your `tailwind.config.ts` includes:

```typescript
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cyan: {
          400: '#00F5FF',
          500: '#00CED1',
        },
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        mono: ['IBM Plex Mono', 'monospace'],
      },
    },
  },
  plugins: [],
};

export default config;
```

### Custom CSS

Add to your `globals.css`:

```css
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=IBM+Plex+Mono:wght@400;500;600&display=swap');

body {
  background-color: #000;
  cursor: none;
}

.font-sans {
  font-family: 'Inter', sans-serif;
}

.font-mono {
  font-family: 'IBM Plex Mono', monospace;
}

/* Hide default cursor on desktop, show on mobile */
@media (pointer: fine) {
  body {
    cursor: none;
  }
}

@media (pointer: coarse) {
  body {
    cursor: auto;
  }
}
```

## Performance Optimization

### Vercel Best Practices Applied

1. **No Waterfalls**: Parallel data fetching with Promise.all()
2. **Bundle Size**: Dynamic imports for Three.js
3. **Memoization**: React.memo for expensive renders
4. **Animation**: Compositor-friendly transforms only
5. **Throttling**: Debounced scroll and mouse handlers

### Monitoring

Add analytics to track conversions:

```tsx
const handlePrimaryCTA = () => {
  // Google Analytics
  if (typeof gtag !== 'undefined') {
    gtag('event', 'conversion', {
      send_to: 'AW-CONVERSION_ID',
      value: 1.0,
      currency: 'USD',
    });
  }

  // Navigate to booking
  window.location.href = '/book-call';
};
```

## Accessibility

### WCAG AAA Compliance

- **Contrast Ratio**: 7:1 minimum for all text
- **Focus States**: Visible 2px cyan rings on interactive elements
- **ARIA Labels**: All interactive elements properly labeled
- **Keyboard Navigation**: Full keyboard support
- **Screen Reader**: Semantic HTML with proper landmarks
- **Reduced Motion**: `prefers-reduced-motion` respected

### Testing

```bash
# Run accessibility audit
npm run test:a11y

# Check with axe DevTools
# Check with Lighthouse
```

## Error Handling

### Error Boundary

The Hero section includes a React Error Boundary that:

1. Catches JavaScript errors
2. Displays a user-friendly fallback
3. Logs errors to your error tracking service
4. Provides a "Refresh Page" button

### Loading States

1. **Skeleton**: Shows during initial load
2. **Spinner**: Shows during async operations
3. **Empty State**: Handles missing data gracefully
4. **Error State**: Shows toast notification for failed API calls

## A/B Testing

### Setting Up Variants

```tsx
import { HeroSection } from '@/components/hero/HeroExample';

export default function Page() {
  // Get variant from URL params, cookie, or A/B testing platform
  const variant = getVariantFromCookie() || 'fear_urgency';

  return <HeroSection variant={variant} />;
}
```

### Tracking Conversions

```tsx
import { useEffect } from 'react';

export default function Page() {
  useEffect(() => {
    // Track view
    trackEvent('hero_viewed', { variant: 'fear_urgency' });
  }, []);

  const handleCTA = () => {
    // Track click
    trackEvent('hero_cta_clicked', {
      variant: 'fear_urgency',
      cta: 'primary',
    });
  };

  return <HeroSection onPrimaryCTA={handleCTA} />;
}
```

## Troubleshooting

### Three.js Not Loading

**Problem**: 3D background doesn't appear

**Solution**: Check browser console for errors. Ensure script is loaded:

```typescript
const threeStatus = useThreeScript('https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js');
console.log('Three.js status:', threeStatus);
```

### Cursor Not Following

**Problem**: Custom cursor doesn't move

**Solution**: Ensure you're on a device with `pointer: fine` (not touch):

```css
@media (pointer: coarse) {
  .custom-cursor {
    display: none;
  }
}
```

### Animation Too Slow

**Problem**: Animations feel laggy

**Solution**: Reduce animation complexity:

```typescript
// In animations.ts
export const prefersReducedMotion = (): boolean => {
  // Force reduced motion for better performance
  return true;
};
```

## License

MIT

## Support

For issues or questions, please open a GitHub issue or contact support.

---

**Built with:**
- React 18+
- Next.js 14+ (App Router)
- TypeScript 5+
- Framer Motion
- Three.js
- Tailwind CSS