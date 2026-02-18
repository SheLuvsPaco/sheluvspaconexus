'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const NAV_LINKS = [
    { label: 'Websites', href: '/services/website-development' },
    { label: 'Appointment Setters', href: '/services/sales-pipeline' },
    { label: 'Voice Call', href: '/services/voice-call-agents' },
    { label: 'Custom System', href: '/services/custom-systems' },
    { label: 'Contact Us', href: '/contact' },
];

export default function FloatingNav() {
    const pathname = usePathname();
    const [scrolled, setScrolled] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [lastY, setLastY] = useState(0);

    useEffect(() => {
        const onScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 50);
            setHidden(y > 300 && y > lastY);
            setLastY(y);
        };
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [lastY]);

    return (
        <motion.nav
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: hidden ? -100 : 0, opacity: hidden ? 0 : 1 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="fixed top-0 left-0 right-0 z-[100] pointer-events-none"
        >
            <div className="flex items-center md:justify-center gap-1 md:gap-2 px-3 sm:px-4 py-3 md:py-5 pointer-events-auto overflow-x-auto scrollbar-hide max-w-screen">
                {NAV_LINKS.map((link) => {
                    const isActive = pathname === link.href;
                    const isContact = link.href === '/contact';

                    return (
                        <Link key={link.href} href={link.href}>
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.97 }}
                                className={`
                                    relative px-3 sm:px-4 md:px-5 py-2 md:py-2.5 rounded-full text-[10px] sm:text-xs md:text-sm font-medium whitespace-nowrap
                                    transition-all duration-300 cursor-pointer
                                    ${isContact
                                        ? 'bg-white/[0.1] text-white border border-white/[0.15] hover:bg-white/[0.15] hover:border-white/[0.25] backdrop-blur-md'
                                        : isActive
                                            ? 'text-white bg-white/[0.08] backdrop-blur-md'
                                            : 'text-white/50 hover:text-white/90 hover:bg-white/[0.05] backdrop-blur-md'
                                    }
                                    ${scrolled ? 'bg-black/20 backdrop-blur-xl' : ''}
                                `}
                            >
                                {link.label}
                            </motion.div>
                        </Link>
                    );
                })}
            </div>
        </motion.nav>
    );
}
