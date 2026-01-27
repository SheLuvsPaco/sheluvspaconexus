/**
 * FAQ Section Component
 *
 * Accordion-style FAQ for objection handling:
 * - Addresses common concerns
 * - Builds trust through transparency
 * - SEO-friendly semantic markup
 * - Smooth animations with reduced motion support
 */

'use client';

import React, { useState, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react';
import { cn } from '@/lib/utils/cn';
import { prefersReducedMotion } from '@/lib/utils/animations';

/**
 * FAQ item interface
 */
interface FAQItem {
  id: string;
  question: string;
  answer: string;
  category?: 'general' | 'pricing' | 'technical' | 'support';
}

const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'what-is-ai-automation',
    question: 'What exactly is AI automation and how does it work?',
    answer:
      'AI automation uses intelligent agents to handle repetitive tasks that typically require human judgment. Our AI agents can qualify leads, schedule appointments, respond to customer inquiries, and process data—all without human intervention. They integrate directly with your existing tools (CRM, calendar, email) and learn from each interaction to improve over time.',
    category: 'general',
  },
  {
    id: 'how-long-to-implement',
    question: 'How long does it take to implement?',
    answer:
      'Most clients are fully operational within 2-4 weeks. Week 1 focuses on strategy and integration planning. Weeks 2-3 involve building and testing your custom AI agents. Week 4 is for team training and optimization. Complex enterprise deployments may take 4-6 weeks.',
    category: 'general',
  },
  {
    id: 'what-tools-integrate',
    question: 'What tools do you integrate with?',
    answer:
      'We integrate with 100+ popular business tools including Salesforce, HubSpot, Pipedrive, Google Calendar, Outlook, Slack, Zoom, Calendly, Intercom, Zendesk, and more. If you use a custom or niche tool, we can build custom integrations as part of our Growth and Enterprise plans.',
    category: 'technical',
  },
  {
    id: 'data-security',
    question: 'Is my data secure?',
    answer:
      'Absolutely. We are SOC 2 Type II compliant and GDPR ready. All data is encrypted in transit and at rest. We never train our models on your proprietary data, and you maintain full ownership of all information processed through our platform. Enterprise clients can opt for dedicated infrastructure.',
    category: 'technical',
  },
  {
    id: 'what-if-doesnt-work',
    question: "What if the AI makes mistakes or doesn't work for my business?",
    answer:
      "All AI agents are thoroughly tested before deployment, and you approve all responses and workflows before they go live. We include a 90-day ROI guarantee—if you don't see measurable results, we refund your first month. Plus, human escalation paths ensure critical issues always reach your team.",
    category: 'support',
  },
  {
    id: 'cancel-anytime',
    question: 'Can I cancel anytime?',
    answer:
      "Yes. We offer month-to-month billing with no long-term contracts. Cancel anytime with 30 days notice. If you cancel, we'll help you transition and export all your data. We believe in earning your business every month, not locking you in.",
    category: 'pricing',
  },
  {
    id: 'pricing-custom',
    question: 'Why is Enterprise pricing custom?',
    answer:
      'Enterprise clients typically need custom integrations, dedicated support, multiple AI agents across departments, and specialized compliance requirements. Custom pricing ensures you only pay for what you need. Book a call and we will provide a detailed proposal within 48 hours.',
    category: 'pricing',
  },
  {
    id: 'team-training',
    question: 'Will my team need training?',
    answer:
      "Minimal training is needed since the AI agents work autonomously. However, we provide comprehensive onboarding for your team to understand how to monitor performance, handle escalations, and make adjustments. Most teams are fully comfortable within the first week.",
    category: 'support',
  },
  {
    id: 'roi-timeline',
    question: 'When will I see ROI?',
    answer:
      'Most clients see measurable time savings within the first 2 weeks of deployment. Full ROI typically materializes within 30-60 days as the AI agents optimize and your team adapts workflows. Our average client sees 2-3x ROI within the first quarter.',
    category: 'general',
  },
];

/**
 * Single FAQ Item Component
 */
interface FAQItemProps {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
  index: number;
}

const FAQItemComponent: React.FC<FAQItemProps> = ({
  item,
  isOpen,
  onToggle,
  index,
}) => {
  const shouldReduceMotion = prefersReducedMotion();

  const itemVariants = useMemo(
    () => ({
      hidden: { opacity: 0, y: 20 },
      visible: {
        opacity: 1,
        y: 0,
        transition: {
          duration: shouldReduceMotion ? 0.01 : 0.4,
          delay: shouldReduceMotion ? 0 : index * 0.05,
        },
      },
    }),
    [index, shouldReduceMotion]
  );

  return (
    <motion.div
      variants={itemVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-50px' }}
      className={cn(
        'border-b border-white/10',
        'transition-colors duration-300',
        isOpen && 'bg-white/[0.02]'
      )}
    >
      <button
        type="button"
        onClick={onToggle}
        className={cn(
          'w-full py-6 px-4 md:px-6',
          'flex items-center justify-between gap-4',
          'text-left',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-inset',
          'group'
        )}
        aria-expanded={isOpen}
        aria-controls={`faq-answer-${item.id}`}
      >
        <span
          className={cn(
            'text-base md:text-lg font-medium',
            'transition-colors duration-300',
            isOpen ? 'text-cyan-400' : 'text-white group-hover:text-cyan-400'
          )}
        >
          {item.question}
        </span>
        <motion.div
          animate={{ rotate: isOpen ? 180 : 0 }}
          transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
          className="flex-shrink-0"
        >
          <ChevronDown
            size={20}
            className={cn(
              'transition-colors duration-300',
              isOpen ? 'text-cyan-400' : 'text-gray-500'
            )}
            aria-hidden="true"
          />
        </motion.div>
      </button>

      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            id={`faq-answer-${item.id}`}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: shouldReduceMotion ? 0 : 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-4 md:px-6 pb-6">
              <p className="text-gray-400 leading-relaxed">{item.answer}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
};

/**
 * Main FAQ Section Component
 */
export interface FAQSectionProps {
  className?: string;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ className }) => {
  const shouldReduceMotion = prefersReducedMotion();
  const [openItems, setOpenItems] = useState<Set<string>>(new Set());

  const toggleItem = useCallback((id: string) => {
    setOpenItems((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  }, []);

  return (
    <section
      id="faq"
      className={cn(
        'relative py-24 md:py-32 overflow-hidden',
        'bg-gradient-to-b from-black via-gray-950 to-black',
        className
      )}
      aria-labelledby="faq-heading"
    >
      {/* Background */}
      <div className="absolute inset-0 opacity-10" aria-hidden="true">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle at 50% 50%, rgba(0,245,255,0.1) 0%, transparent 50%)`,
          }}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-flex items-center gap-2 text-sm font-mono font-semibold mb-4 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <HelpCircle size={16} aria-hidden="true" />
            FAQ
          </span>

          <h2
            id="faq-heading"
            className="text-4xl md:text-5xl font-bold text-white mb-6"
            style={{ textWrap: 'balance' } as React.CSSProperties}
          >
            Questions? Answers.
          </h2>

          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Everything you need to know about working with Nexus AI.
          </p>
        </motion.div>

        {/* FAQ List */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: 0.2 }}
          className={cn(
            'rounded-2xl overflow-hidden',
            'bg-gradient-to-b from-white/[0.05] to-transparent',
            'border border-white/10'
          )}
        >
          {FAQ_ITEMS.map((item, index) => (
            <FAQItemComponent
              key={item.id}
              item={item}
              isOpen={openItems.has(item.id)}
              onToggle={() => toggleItem(item.id)}
              index={index}
            />
          ))}
        </motion.div>

        {/* Still have questions CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: shouldReduceMotion ? 0.01 : 0.6, delay: 0.4 }}
          className="mt-12 text-center"
        >
          <div
            className={cn(
              'inline-flex flex-col sm:flex-row items-center gap-4 sm:gap-6',
              'p-6 rounded-2xl',
              'bg-gradient-to-r from-white/5 to-white/[0.02]',
              'border border-white/10'
            )}
          >
            <div className="p-3 rounded-full bg-cyan-500/20">
              <MessageCircle size={24} className="text-cyan-400" aria-hidden="true" />
            </div>
            <div className="text-center sm:text-left">
              <p className="text-white font-medium mb-1">Still have questions?</p>
              <p className="text-gray-500 text-sm">
                Book a free 15-minute call with our team.
              </p>
            </div>
            <motion.button
              type="button"
              className={cn(
                'px-6 py-3 rounded-xl',
                'bg-white text-black font-semibold',
                'hover:bg-cyan-400 transition-colors duration-300',
                'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400 focus-visible:ring-offset-2 focus-visible:ring-offset-black'
              )}
              whileHover={shouldReduceMotion ? {} : { scale: 1.02 }}
              whileTap={shouldReduceMotion ? {} : { scale: 0.98 }}
            >
              Talk to Us
            </motion.button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQSection;
