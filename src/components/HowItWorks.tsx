import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, ClipboardList, MessageCircle, Sparkles } from 'lucide-react';
import { Language, Translations } from '../i18n/translations';

interface HowItWorksProps {
  t: Translations['howItWorks'];
  language: Language;
}

const STEP_ICONS = [MessageCircle, ClipboardList, CheckCircle2, Sparkles];

export const HowItWorks: React.FC<HowItWorksProps> = ({ t, language }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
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

        <div className="relative mt-14">
          {/* Connecting Delicate Antique-Gold Line (Desktop) */}
          <motion.div
            initial={prefersReducedMotion ? false : { scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, ease: 'easeOut' }}
            aria-hidden="true"
            className="hidden lg:block absolute top-8 left-[10%] right-[10%] h-[1px] bg-[#B8963E]/60 origin-left"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {t.steps.map((step, idx) => {
              const Icon = STEP_ICONS[idx % STEP_ICONS.length];
              return (
                <motion.div
                  key={step.number}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="flex flex-col items-center text-center"
                >
                  <div className="relative z-10 w-16 h-16 rounded-full bg-[#FAF8F3] border border-[#B8963E] flex items-center justify-center text-[#B8963E] shadow-sm">
                    <Icon className="w-6 h-6" strokeWidth={1.5} />
                  </div>
                  <span className="mt-5 text-xs font-medium tracking-[0.24em] text-[#B8963E] tabular-nums">
                    {step.number}
                  </span>
                  <h3
                    className={`mt-2 font-editorial text-xl font-medium text-[#0A0A0A] ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm text-[#6B6B6B] leading-relaxed max-w-xs ${
                      language === 'ur' ? 'font-urdu leading-[2]' : ''
                    }`}
                  >
                    {step.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
