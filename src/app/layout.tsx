import type { Metadata } from 'next';
import { Inter, IBM_Plex_Mono } from 'next/font/google';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-ibm-plex-mono',
  weight: ['400', '500', '600'],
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
    url: 'https://nexus-automation.com',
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

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${ibmPlexMono.variable}`}>
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="theme-color" content="#000000" />
      </head>
      <body className="font-sans antialiased bg-black text-white">
        {children}
      </body>
    </html>
  );
}