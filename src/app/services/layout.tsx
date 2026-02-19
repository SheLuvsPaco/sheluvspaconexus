'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowLeft } from 'lucide-react';
import { Footer } from '@/components/footer/Footer'; // Import correctly
import { AnimatePresence, motion } from 'framer-motion';

export default function ServicesLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();
    // Extract service name from path: /services/[slug]
    const serviceSlug = pathname?.split('/').pop()?.replace(/-/g, ' ');

    // Capitalize for display
    const title = serviceSlug
        ? serviceSlug.replace(/\b\w/g, (c) => c.toUpperCase())
        : '';

    return (
        <div className="min-h-screen text-white selection:bg-accent/30 selection:text-white">
            {/* Service Nav - Sticky/Fixed Header */}
            <nav className="fixed top-0 left-0 w-full z-[200] px-4 py-4 sm:px-6 sm:py-6 mix-blend-difference pointer-events-none">
                <div className="max-w-7xl mx-auto flex items-center justify-between">
                    {/* Back link */}
                    <Link
                        href="/"
                        className="pointer-events-auto hidden sm:flex items-center gap-2 text-xs font-mono text-white/50 hover:text-accent transition-colors duration-300 group"
                    >
                        <ArrowLeft
                            size={14}
                            className="group-hover:-translate-x-1 transition-transform duration-300"
                        />
                        <span>HOME</span>
                    </Link>

                    {/* Breadcrumb */}
                    {title && (
                        <div className="hidden md:block font-mono text-xs text-white/60 uppercase tracking-widest">
                            {title}
                        </div>
                    )}
                </div>
            </nav>

            {/* Main Content with Transition */}
            <AnimatePresence mode="wait">
                <motion.main
                    key={pathname}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="min-h-screen"
                >
                    {children}
                </motion.main>
            </AnimatePresence>

            <Footer />
        </div>
    );
}
