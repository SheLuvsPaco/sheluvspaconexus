import type { Metadata } from 'next';
import { Space_Grotesk, Cinzel } from 'next/font/google';
import { GeistMono } from 'geist/font/mono';
import './globals.css';

const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-space-grotesk',
});

const cinzel = Cinzel({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-cinzel',
});

export const metadata: Metadata = {
  title: 'Nexus AI Automation | Automate Your B2B Business',
  description:
    'We\'ve helped 147+ B2B companies automate lead generation, customer support, and workflows. Book your strategy call today.',
  keywords: [
    'AI automation agency',
    'B2B automation',
    'AI workflow automation',
    'business process automation',
    'AI consulting',
  ],
  authors: [{ name: 'Nexus Automation' }],
  openGraph: {
    title: 'Nexus AI Automation | Automate Your B2B Business',
    description:
      'We\'ve helped 147+ B2B companies automate lead generation, customer support, and workflows.',
    type: 'website',
    url: 'https://sheluvspaco.com',
    siteName: 'Nexus Automation',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Nexus AI Automation',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nexus AI Automation | Automate Your B2B Business',
    description:
      'We\'ve helped 147+ B2B companies automate lead generation, customer support, and workflows.',
    images: ['/og-image.png'],
  },
  viewport: {
    width: 'device-width',
    initialScale: 1,
    maximumScale: 5,
  },
  robots: {
    index: true,
    follow: true,
  },
};

import { MousePositionProvider } from '@/context/MousePositionContext';
import Grainient from '@/components/visual/Grainient';
import { NoiseOverlay } from '@/components/ui/NoiseOverlay';
import FloatingNav from '@/components/nav/FloatingNav';


import Script from 'next/script';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${spaceGrotesk.variable} ${GeistMono.variable} ${cinzel.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className="font-sans antialiased bg-background text-foreground">
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-MJDMSSVJNS"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());

            gtag('config', 'G-MJDMSSVJNS');
          `}
        </Script>

        <MousePositionProvider>
          <div className="fixed inset-0 z-[-1] pointer-events-none">
            <Grainient />
          </div>

          <FloatingNav />
          {children}

          <NoiseOverlay />
        </MousePositionProvider>
      </body>
    </html>
  );
}