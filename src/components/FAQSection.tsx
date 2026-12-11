import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Minus, Plus } from 'lucide-react';
import { FAQS } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';

interface FAQSectionProps {
  t: Translations['faq'];
  language: Language;
}

export const FAQSection: React.FC<FAQSectionProps> = ({ t, language }) => {
  const [openId, setOpenId] = useState<string | null>(FAQS[0]?.id ?? null);
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="faq" className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[960px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8963E]">
            {t.eyebrow}
          </p>
          <h2
            className={`mt-3 font-display font-medium text-[#0A0A0A] leading-[1.12] text-balance ${
              language === 'ur'
                ? 'text-3xl sm:text-4xl font-urdu leading-[1.8]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.heading}
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed ${
              language === 'ur' ? 'font-urdu leading-[2]' : ''
            }`}
          >
            {t.subheading}
          </p>
        </div>

        <div className="mt-12 border-t border-[#E5E2DA] divide-y divide-[#E5E2DA]">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            const question = language === 'ur' ? item.questionUr : item.questionEn;
            const answer = language === 'ur' ? item.answerUr : item.answerEn;
            const panelId = `faq-panel-${item.id}`;
            const btnId = `faq-btn-${item.id}`;

            return (
              <div key={item.id}>
                <h3>
                  <button
                    id={btnId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="w-full py-6 flex items-center justify-between gap-6 text-start group cursor-pointer"
                  >
                    <span
                      className={`font-editorial text-lg sm:text-xl font-medium transition-colors ${
                        isOpen ? 'text-[#B8963E]' : 'text-[#0A0A0A] group-hover:text-[#B8963E]'
                      } ${language === 'ur' ? 'font-urdu leading-[1.9]' : ''}`}
                    >
                      {question}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-9 h-9 shrink-0 border flex items-center justify-center transition-colors ${
                        isOpen
                          ? 'border-[#B8963E] bg-[#B8963E] text-[#0A0A0A]'
                          : 'border-[#E5E2DA] text-[#0A0A0A] group-hover:border-[#B8963E]'
                      }`}
                    >
                      {isOpen ? <Minus className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={panelId}
                      role="region"
                      aria-labelledby={btnId}
                      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, height: 0 }}
                      animate={
                        prefersReducedMotion ? { opacity: 1 } : { opacity: 1, height: 'auto' }
                      }
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, height: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p
                        className={`pb-6 text-sm sm:text-base text-[#6B6B6B] leading-relaxed max-w-3xl ${
                          language === 'ur' ? 'font-urdu leading-[2]' : ''
                        }`}
                      >
                        {answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
