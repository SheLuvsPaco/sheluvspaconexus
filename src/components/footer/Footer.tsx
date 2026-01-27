/**
 * Footer Component
 *
 * Clean, professional footer with:
 * - Navigation links
 * - Social proof stats
 * - Contact information
 * - Legal links
 */

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Mail, Linkedin, Twitter, Github, MapPin } from 'lucide-react';

/**
 * Footer link interface
 */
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
      { label: 'Workflow Automation', href: '#workflow' },
      { label: 'Client Acquisition AI', href: '#acquisition' },
      { label: 'AI Customer Support', href: '#support' },
      { label: 'Revenue Forecasting', href: '#forecasting' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Blog', href: '/blog' },
      { label: 'Careers', href: '/careers' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '/privacy' },
      { label: 'Terms of Service', href: '/terms' },
      { label: 'Cookie Policy', href: '/cookies' },
      { label: 'Security', href: '/security' },
    ],
  },
];

const SOCIAL_LINKS = [
  { name: 'LinkedIn', href: 'https://linkedin.com', icon: Linkedin },
  { name: 'Twitter', href: 'https://twitter.com', icon: Twitter },
  { name: 'GitHub', href: 'https://github.com', icon: Github },
];

/**
 * Footer Section Component
 */
const FooterSectionComponent: React.FC<{
  section: FooterSection;
  index: number;
}> = ({ section, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1, duration: 0.4 }}
    >
      <h3 className="text-sm font-semibold text-white mb-4">{section.title}</h3>
      <ul className="space-y-3">
        {section.links.map((link, linkIndex) => (
          <li key={linkIndex}>
            <motion.a
              href={link.href}
              className="text-sm text-gray-400 hover:text-cyan-400 transition-colors duration-200"
              whileHover={{ x: 4 }}
            >
              {link.label}
            </motion.a>
          </li>
        ))}
      </ul>
    </motion.div>
  );
};

/**
 * Main Footer Component
 */
export const Footer: React.FC = () => {
  return (
    <footer className="relative w-full bg-black border-t border-white/10">
      {/* Main footer content */}
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-12">
          {/* Brand column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="lg:col-span-2"
          >
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white mb-4">NEXUS</h2>
              <p className="text-gray-400 max-w-sm">
                AI automation that runs your business 24/7. Focus on growth while we handle the rest.
              </p>
            </div>

            {/* Contact info */}
            <div className="space-y-4">
              <motion.a
                href="mailto:hello@nexus-automation.com"
                className="flex items-center gap-3 text-gray-400 hover:text-cyan-400 transition-colors duration-200"
                whileHover={{ x: 4 }}
              >
                <Mail size={18} />
                <span>hello@nexus-automation.com</span>
              </motion.a>
              <motion.div
                className="flex items-center gap-3 text-gray-400"
                whileHover={{ x: 4 }}
              >
                <MapPin size={18} />
                <span>San Francisco, CA</span>
              </motion.div>
            </div>

            {/* Social links */}
            <div className="flex gap-4 mt-6">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    aria-label={social.name}
                    className="p-2 bg-white/5 rounded-lg hover:bg-cyan-500/20 hover:text-cyan-400 transition-all duration-200"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Icon size={20} />
                  </motion.a>
                );
              })}
            </div>
          </motion.div>

          {/* Footer sections */}
          {FOOTER_SECTIONS.map((section, index) => (
            <FooterSectionComponent key={section.title} section={section} index={index} />
          ))}
        </div>

        {/* Live stats bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="p-6 bg-gradient-to-r from-cyan-500/10 to-purple-500/10 rounded-xl border border-cyan-500/20 mb-12"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-8">
              <div>
                <div className="text-2xl font-bold text-white">147+</div>
                <div className="text-xs text-gray-400">Businesses Automated</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">99.9%</div>
                <div className="text-xs text-gray-400">Uptime SLA</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-white">&lt;2min</div>
                <div className="text-xs text-gray-400">Response Time</div>
              </div>
            </div>
            <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/20 rounded-full">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-sm font-mono text-emerald-400">System Operational</span>
            </div>
          </div>
        </motion.div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © {new Date().getFullYear()} Nexus Automation. All rights reserved.
          </p>
          <p className="text-sm text-gray-500">
            Built with{' '}
            <span className="text-red-500">♥</span>
            {' '}for scaling businesses
          </p>
        </div>
      </div>
    </footer>
  );
};