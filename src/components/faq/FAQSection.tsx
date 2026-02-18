'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import dynamic from 'next/dynamic';

const LightRays = dynamic(() => import('@/components/visual/LightRays'), {
  ssr: false,
});

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

const FAQS: FAQItem[] = [
  {
    id: '01',
    question: 'How quickly can we see results?',
    answer: 'Most clients see measurable improvements within the first 2 weeks. Our AI agents start learning your workflows immediately and optimize continuously. Full ROI typically materializes within 30-60 days.',
  },
  {
    id: '02',
    question: 'Will this integrate with our existing tools?',
    answer: 'Yes. We integrate with 200+ tools including Salesforce, HubSpot, Slack, Google Workspace, Notion, and most CRMs. If your tool has an API, we can connect it.',
  },
  {
    id: '03',
    question: 'What happens to our existing team?',
    answer: 'Automation doesn\'t replace your team — it amplifies them. Your people shift from repetitive tasks to high-value strategic work. Most clients report higher team satisfaction post-implementation.',
  },
  {
    id: '04',
    question: 'How secure is our data?',
    answer: 'We\'re SOC2 compliant with end-to-end encryption. Your data never leaves your infrastructure. We operate under strict NDAs and can accommodate custom security requirements for enterprise clients.',
  },
  {
    id: '05',
    question: 'What if we\'re not satisfied?',
    answer: 'We offer a 30-day performance guarantee. If you don\'t see measurable improvements within the first month, we\'ll refund your investment. No questions asked.',
  },
  {
    id: '06',
    question: 'Do we need technical expertise to get started?',
    answer: 'No. We handle everything — from audit to deployment to optimization. Your team gets a simple dashboard and training session. If you can use email, you can use our system.',
  },
];

export const FAQSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>(null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
  };

  return (
    <section className="relative w-full bg-black overflow-hidden border-t border-white/10" aria-label="FAQ">
      {/* LightRays WebGL effect — covers entire FAQ section */}
      <div className="absolute inset-0 z-0">
        <LightRays
          raysOrigin="top-center"
          raysColor="#0EA5E9"
          raysSpeed={0.6}
          lightSpread={1.4}
          rayLength={2.5}
          pulsating={true}
          fadeDistance={1.2}
          saturation={1.2}
          followMouse={true}
          mouseInfluence={0.15}
          noiseAmount={0.05}
          distortion={0.1}
        />
      </div>

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mb-10 sm:mb-16"
        >
          <span className="text-xs font-mono text-white/30 uppercase tracking-widest block mb-6">
            FAQ
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white tracking-tighter">
            Common questions.
          </h2>
        </motion.div>

        {/* Accordion */}
        <div className="w-full">
          {FAQS.map((faq, i) => {
            const isOpen = openId === faq.id;

            return (
              <motion.div
                key={faq.id}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="border-b border-white/10"
              >
                <button
                  onClick={() => toggle(faq.id)}
                  className="w-full py-5 sm:py-7 flex items-center gap-3 sm:gap-4 text-left group"
                  aria-expanded={isOpen}
                >
                  <span className="font-mono text-sm font-bold text-white/25 group-hover:text-accent transition-colors duration-300 shrink-0">
                    {faq.id}
                  </span>
                  <span
                    className={`flex-1 text-lg md:text-xl font-semibold transition-all duration-500 ${isOpen
                      ? 'text-accent drop-shadow-[0_0_12px_rgba(14,165,233,0.5)]'
                      : 'text-white/70 group-hover:text-white/90'
                      }`}
                  >
                    {faq.question}
                  </span>
                  <motion.div
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="shrink-0"
                  >
                    <ChevronDown
                      size={18}
                      className={`transition-colors duration-300 ${isOpen ? 'text-accent' : 'text-white/25'
                        }`}
                    />
                  </motion.div>
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <p className="pb-5 sm:pb-7 pl-8 sm:pl-11 text-sm sm:text-base font-medium text-white/50 leading-relaxed max-w-2xl">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default FAQSection;
