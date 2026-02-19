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
  title: 'SheLuvsPaco AI | Automate Your B2B Business',
  description:
    'We\'ve helped 147+ B2B companies automate lead generation, customer support, and workflows. Book your strategy call today.',
  keywords: [
    'AI automation agency',
    'B2B automation',
    'AI workflow automation',
    'business process automation',
    'AI consulting',
  ],
  authors: [{ name: 'SheLuvsPaco AI' }],
  openGraph: {
    title: 'SheLuvsPaco AI | Automate Your B2B Business',
    description:
      'We\'ve helped 147+ B2B companies automate lead generation, customer support, and workflows.',
    type: 'website',
    url: 'https://sheluvspaco.com',
    siteName: 'SheLuvsPaco AI',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'SheLuvsPaco AI',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'SheLuvsPaco AI | Automate Your B2B Business',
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
import { ToastProvider } from '@/components/ui/Toast';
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
        <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
        <link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
        <link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
        <link rel="manifest" href="/site.webmanifest" />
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
          <ToastProvider>
            <div className="fixed inset-0 z-[-1] pointer-events-none">
              <Grainient />
            </div>

            <FloatingNav />
            {children}

            <NoiseOverlay />
          </ToastProvider>
        </MousePositionProvider>
      </body>
    </html>
  );
}