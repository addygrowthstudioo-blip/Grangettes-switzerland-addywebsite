// @ts-nocheck -- original site code, kept exactly as provided (written for looser TS settings)
import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import RollingText from './RollingText';

interface FaqSectionProps {
  showToast?: (msg: string, type?: 'success' | 'info') => void;
}

interface FaqItem {
  id: string;
  category: 'Product' | 'Ingredients' | 'General';
  question: string;
  answer: string;
}

const FAQ_DATA: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'Product',
    question: 'Where are Grangettes Switzerland products manufactured?',
    answer: 'All our products are 100% conceptualized, formulated, and manufactured in Switzerland in certified laboratories according to strict Swiss cosmetic quality and safety standards.',
  },
  {
    id: 'faq-2',
    category: 'Product',
    question: 'Are Grangettes products suitable for sensitive or reactive skin?',
    answer: 'Yes! Our products are hypoallergenic and formulated without common irritants, parabens, silicones, PEGs, synthetic dyes, or toxic microplastics, making them exceptionally safe for sensitive skin.',
  },
  {
    id: 'faq-3',
    category: 'Product',
    question: 'Are Grangettes Switzerland products certified cruelty-free and vegan?',
    answer: 'Absolutely. None of our formulas or raw ingredients are tested on animals. Our entire skincare line is officially PETA-certified Cruelty-Free and 100% Vegan.',
  },
  {
    id: 'faq-4',
    category: 'Product',
    question: 'How do I combine the Soothing Gel and Hydrating Cream in my routine?',
    answer: 'Apply the Soothing Gel first on cleansed skin to deliver deep moisture and calm inflammation, followed by the Hydrating Cream to lock in hydration and reinforce the natural skin barrier.',
  },
  {
    id: 'faq-5',
    category: 'Ingredients',
    question: 'What core active ingredients are used in Grangettes formulas?',
    answer: 'We prioritize biocompatible active ingredients such as pure Hyaluronic Acid, Niacinamide, Squalane, Bisabolol, and organic botanicals carefully chosen for maximum skin tolerance and proven efficacy.',
  },
  {
    id: 'faq-6',
    category: 'Ingredients',
    question: 'Why do Grangettes products omit synthetic fragrances and artificial colorants?',
    answer: 'Synthetic fragrances and artificial dyes are leading triggers for skin sensitization and irritation. We exclude them entirely to guarantee gentle, biocompatible care for even the most delicate skin.',
  },
  {
    id: 'faq-7',
    category: 'General',
    question: 'How long does shipping take and what are the delivery costs?',
    answer: 'Orders within Switzerland arrive within 1–2 business days. International deliveries across Europe and worldwide take 3–5 business days with full end-to-end tracking. Free shipping is available on qualifying orders.',
  },
  {
    id: 'faq-8',
    category: 'General',
    question: 'What is your return and satisfaction guarantee policy?',
    answer: 'We offer a 14-day return policy for unopened items in their original packaging. If you have any questions or concerns regarding your order, our dedicated customer support team is always ready to assist.',
  },
];

const CATEGORIES = ['All Questions', 'Product', 'Ingredients', 'General'] as const;

export default function FaqSection({ showToast }: FaqSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All Questions');
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  const filteredFaqs = selectedCategory === 'All Questions'
    ? FAQ_DATA
    : FAQ_DATA.filter((item) => item.category === selectedCategory);

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const handleContactClick = () => {
    if (showToast) {
      showToast('Support team contacted! We will get back to you within 24 hours.', 'success');
    }
  };

  return (
    <section className="w-full bg-[#F4F4F2] dark:bg-[#F4F4F2] text-zinc-900 py-10 sm:py-16 px-5 sm:px-10 md:px-14 border-t border-zinc-200/80 select-none">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
        
        {/* LEFT COLUMN: Title & Need Help Card */}
        <div className="lg:col-span-5 flex flex-col justify-between">
          <div>
            <span className="block text-[12px] font-sans text-zinc-400 font-normal tracking-tight uppercase mb-1.5">
              Support
            </span>
            <h2 className="text-3xl sm:text-4xl lg:text-[46px] font-sans font-light text-zinc-900 tracking-tight leading-[1.08] mb-3">
              Still have<br />questions?
            </h2>
            <p className="text-xs sm:text-sm font-sans font-light text-zinc-600 leading-relaxed max-w-sm">
              Our team is here to answer all your questions about our products.
            </p>
          </div>

          {/* Need Help Card */}
          <div className="bg-white/95 backdrop-blur-xs rounded-2xl p-5 sm:p-6 mt-6 sm:mt-8 shadow-2xs max-w-sm border border-zinc-200/60">
            <h3 className="text-base sm:text-lg font-sans font-normal text-zinc-900 mb-1.5">
              Need help?
            </h3>
            <p className="text-xs font-sans font-light text-zinc-500 leading-relaxed mb-4">
              Visit our help center, or contact our team Monday to Friday, 9am to 6pm.
            </p>
            <button
              onClick={handleContactClick}
              className="group w-full py-2.5 px-5 rounded-full border border-zinc-300 text-zinc-800 hover:bg-zinc-900 hover:text-white hover:border-zinc-900 transition-all duration-300 text-xs sm:text-sm font-sans font-medium text-center cursor-pointer shadow-2xs"
            >
              <RollingText text="Contact us" />
            </button>
          </div>
        </div>

        {/* RIGHT COLUMN: Category Pills & Accordion List */}
        <div className="lg:col-span-7 flex flex-col">
          {/* Category Filter Pills - Horizontal scroll on mobile with smooth slow left-to-right fill animation */}
          <div className="flex items-center gap-2 mb-6 overflow-x-auto no-scrollbar flex-nowrap sm:flex-wrap pb-1 pt-1 -mx-5 px-5 sm:mx-0 sm:px-0">
            {CATEGORIES.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative py-2 px-4 rounded-full text-xs sm:text-[13px] font-sans cursor-pointer overflow-hidden flex-shrink-0 transition-colors duration-300 border ${
                    isActive
                      ? 'border-[#1a1a1a] text-white font-medium shadow-2xs'
                      : 'border-zinc-200/80 bg-white/90 text-zinc-700 hover:bg-white hover:text-zinc-950 font-normal'
                  }`}
                >
                  {/* Left-to-right slow smooth black fill animation when selected */}
                  {isActive && (
                    <motion.div
                      key={`bg-${cat}`}
                      initial={{ scaleX: 0 }}
                      animate={{ scaleX: 1 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      style={{ originX: 0 }}
                      className="absolute inset-0 bg-[#1a1a1a] rounded-full pointer-events-none"
                    />
                  )}
                  <span className="relative z-10 transition-colors duration-300">
                    {cat}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Accordion Questions List with smooth drop-down fade-in animation on category change */}
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedCategory}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="w-full divide-y divide-zinc-300/60 border-t border-b border-zinc-300/60"
            >
              {filteredFaqs.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id} className="py-3.5 sm:py-4 transition-colors">
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full flex items-center justify-between text-left group cursor-pointer focus:outline-none"
                      aria-expanded={isOpen}
                    >
                      <span className="text-sm sm:text-base font-sans font-normal text-zinc-900 group-hover:text-zinc-950 pr-4 leading-snug">
                        {faq.question}
                      </span>
                      <span className="flex-none p-1 text-zinc-500 group-hover:text-zinc-900 transition-transform duration-200">
                        {isOpen ? (
                          <Minus className="w-4 h-4 stroke-[1.5]" />
                        ) : (
                          <Plus className="w-4 h-4 stroke-[1.5]" />
                        )}
                      </span>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ opacity: 0, height: 0, y: -6 }}
                          animate={{ opacity: 1, height: 'auto', y: 0 }}
                          exit={{ opacity: 0, height: 0, y: -4 }}
                          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pt-2 sm:pt-2.5 text-xs sm:text-[13px] font-sans font-light text-zinc-600 leading-relaxed pr-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
