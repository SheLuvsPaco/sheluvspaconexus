'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, MapPin } from 'lucide-react';

interface FooterLink {
  label: string;
  href: string;
}

interface FooterSection {
  title: string;
  links: FooterLink[];
}

const FOOTER_SECTIONS: FooterSection[] = [
  {
    title: 'Solutions',
    links: [
      { label: 'Sales Pipeline', href: '/services/sales-pipeline' },
      { label: 'Voice Call Agents', href: '/services/voice-call-agents' },
      { label: 'Website Development', href: '/services/website-development' },
      { label: 'Custom Systems', href: '/services/custom-systems' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
    ],
  },
];

export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-black border-t border-white/10">

      {/* CSS-only Tier 1 glow — top edge radial */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 0,
          left: '50%',
          transform: 'translateX(-50%)',
          width: '1000px',
          height: '500px',
          borderRadius: '50%',
          background: 'radial-gradient(ellipse, rgba(56, 189, 248, 0.12) 0%, transparent 70%)',
          filter: 'blur(60px)',
          pointerEvents: 'none',
          zIndex: 0,
        }}
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-6 py-12 sm:py-16 md:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 md:gap-12 mb-10 sm:mb-16">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 tracking-tighter font-mono">
                NEXUS_
              </h2>
              <p className="text-xs sm:text-sm text-white/30 max-w-sm leading-relaxed">
                AI automation that runs your business 24/7.
                Focus on growth while we handle the rest.
              </p>
            </div>

            {/* Contact */}
            <div className="space-y-3 mb-6">
              <a
                href="mailto:hello@nexus-automation.com"
                className="flex items-center gap-3 text-sm text-white/30 hover:text-accent transition-colors duration-300"
              >
                <Mail size={14} />
                <span className="font-mono">hello@nexus-automation.com</span>
              </a>
              <div className="flex items-center gap-3 text-sm text-white/30">
                <MapPin size={14} />
                <span className="font-mono">San Francisco, CA</span>
              </div>
            </div>
          </motion.div>

          {/* Sections */}
          {FOOTER_SECTIONS.map((section, index) => (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.4 }}
              className={section.title === 'Company' ? 'lg:col-span-1' : ''}
            >
              <h3 className="text-[10px] sm:text-xs font-mono text-white/40 uppercase tracking-widest mb-4">
                {section.title}
              </h3>
              <ul className="space-y-3">
                {section.links.map((link, i) => (
                  <li key={i}>
                    <a
                      href={link.href}
                      className="text-xs sm:text-sm text-white/25 hover:text-white/60 transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Stats strip */}
        <div className="py-6 border-y border-white/5 mb-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 font-mono text-[10px] sm:text-xs text-white/20">
            <span>147+ Businesses</span>
            <span className="text-white/5">·</span>
            <span>99.9% Uptime</span>
            <span className="text-white/5">·</span>
            <span>&lt;2min Response</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-1.5 h-1.5 bg-accent rounded-full animate-pulse" />
            <span className="font-mono text-[10px] sm:text-xs text-accent/60">System_Online</span>
          </div>
        </div>

        {/* Bottom */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[10px] sm:text-xs text-white/15 font-mono text-center sm:text-left">
            © {new Date().getFullYear()} Nexus Automation. All rights reserved.
          </p>
          <p className="text-[10px] sm:text-xs text-white/15 font-mono text-center sm:text-right">
            Built for scaling businesses.
          </p>
        </div>
      </div>
    </footer>
  );
};