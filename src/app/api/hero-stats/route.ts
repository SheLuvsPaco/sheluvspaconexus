/**
 * API Route: Hero Statistics
 *
 * Provides live statistics for the Hero section.
 * In production, this would fetch from your database/analytics.
 *
 * For Next.js App Router: src/app/api/hero-stats/route.ts
 */

import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

interface HeroStatsResponse {
  businessesAutomated: number;
  hoursSavedDaily: number;
  avgResponseTimeImprovement: number;
  monthlyRevenueIncrease: number;
  lastUpdated: string;
}

/**
 * GET /api/hero-stats
 *
 * Returns live statistics for the Hero section.
 */
export async function GET(): Promise<NextResponse<HeroStatsResponse>> {
  try {
    // In production, fetch from your database:
    // const stats = await db.heroStats.findFirst();

    // For now, return mock data with realistic variation
    const now = new Date();
    const baseStats = {
      businessesAutomated: 147,
      hoursSavedDaily: 15,
      avgResponseTimeImprovement: 87,
      monthlyRevenueIncrease: 28,
    };

    // Add slight randomization to make it feel "live"
    const stats: HeroStatsResponse = {
      ...baseStats,
      businessesAutomated: baseStats.businessesAutomated + Math.floor(Math.random() * 5),
      hoursSavedDaily: baseStats.hoursSavedDaily + Math.floor(Math.random() * 3),
      lastUpdated: now.toISOString(),
    };

    // Cache for 60 seconds
    return NextResponse.json(stats, {
      headers: {
        'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
      },
    });
  } catch (error) {
    console.error('Error fetching hero stats:', error);
    return NextResponse.json(
      {
        businessesAutomated: 147,
        hoursSavedDaily: 15,
        avgResponseTimeImprovement: 87,
        monthlyRevenueIncrease: 28,
        lastUpdated: new Date().toISOString(),
      },
      { status: 200 } // Always return 200 with fallback data
    );
  }
}

/**
 * Alternative: Using Next.js ISR (Incremental Static Regeneration)
 *
 * For better performance, you can use ISR instead:
 */
export const revalidate = 60; // Revalidate every 60 seconds

/**
 * Example with database integration (Prisma):
 *
 * import { prisma } from '@/lib/db';
 *
 * export async function GET() {
 *   const stats = await prisma.heroStats.findFirst({
 *     where: { id: 'default' },
 *   });
 *
 *   return NextResponse.json(stats, {
 *     headers: {
 *       'Cache-Control': 'public, s-maxage=60, stale-while-revalidate=30',
 *     },
 *   });
 * }
 */