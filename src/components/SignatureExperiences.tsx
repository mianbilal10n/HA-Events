import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { SIGNATURE_EXPERIENCES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface SignatureExperiencesProps {
  t: Translations['experiences'];
  language: Language;
}

export const SignatureExperiences: React.FC<SignatureExperiencesProps> = ({ t, language }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const activeExp = SIGNATURE_EXPERIENCES[activeIndex];

  return (
    <section
      id="experiences"
      className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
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
          </div>
          <p
            className={`max-w-md text-sm sm:text-base text-[#6B6B6B] leading-relaxed ${
              language === 'ur' ? 'font-urdu leading-[2]' : ''
            }`}
          >
            {t.subheading}
          </p>
        </div>

        {/* Desktop Interactive Tabs Experience */}
        <div className="hidden lg:block mt-12">
          <div
            role="tablist"
            aria-label="Signature event collections"
            className="grid grid-cols-4 border-b border-[#E5E2DA]"
          >
            {SIGNATURE_EXPERIENCES.map((exp, idx) => {
              const active = idx === activeIndex;
              return (
                <button
                  key={exp.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveIndex(idx)}
                  className={`relative py-5 px-4 text-start transition-colors cursor-pointer ${
                    active ? 'text-[#0A0A0A]' : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
                  }`}
                >
                  <span className="block text-[11px] tracking-[0.2em] text-[#B8963E] mb-1 tabular-nums">
                    0{idx + 1}
                  </span>
                  <span
                    className={`block font-editorial text-lg font-medium ${
                      language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                    }`}
                  >
                    {language === 'ur' ? exp.titleUr : exp.titleEn}
                  </span>
                  {active && (
                    <motion.div
                      layoutId="experience-tab-indicator"
                      className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#B8963E]"
                    />
                  )}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeExp.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="mt-10 grid grid-cols-12 gap-10 items-stretch bg-[#FFFFFF] border border-[#E5E2DA]"
            >
              <div className="col-span-7 relative min-h-[460px] overflow-hidden bg-[#F6F4EF]">
                <ResilientImage
                  src={activeExp.image}
                  alt={activeExp.titleEn}
                  className="w-full h-full object-cover"
                  fallbackTitle={activeExp.titleEn}
                />
              </div>

              <div className="col-span-5 p-10 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium tracking-[0.2em] uppercase text-[#B8963E]">
                    {language === 'ur' ? activeExp.subtitleUr : activeExp.subtitleEn}
                  </p>
                  <h3
                    className={`mt-3 font-display text-4xl font-medium text-[#0A0A0A] leading-tight ${
                      language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                    }`}
                  >
                    {language === 'ur' ? activeExp.titleUr : activeExp.titleEn}
                  </h3>
                  <div className="w-14 h-[1px] bg-[#B8963E] my-5" aria-hidden="true" />
                  <p
                    className={`text-base text-[#6B6B6B] leading-relaxed ${
                      language === 'ur' ? 'font-urdu leading-[2]' : ''
                    }`}
                  >
                    {language === 'ur' ? activeExp.descriptionUr : activeExp.descriptionEn}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-[#E5E2DA] pt-6">
                    {(language === 'ur' ? activeExp.highlightsUr : activeExp.highlightsEn).map(
                      (item) => (
                        <li
                          key={item}
                          className={`text-sm text-[#0A0A0A] flex items-center gap-3 ${
                            language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                          }`}
                        >
                          <span className="text-[#B8963E] text-xs" aria-hidden="true">
                            ✦
                          </span>
                          <span>{item}</span>
                        </li>
                      )
                    )}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex flex-wrap items-center gap-3">
                  <a
                    href="#portfolio"
                    className="inline-flex items-center justify-center px-5 py-3 border border-[#0A0A0A] text-[#0A0A0A] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    {t.exploreCta}
                  </a>
                  <WhatsAppButton
                    label={t.inquireCta}
                    topic="experience"
                    subjectName={activeExp.whatsappContext}
                    source={`experience_tab_${activeExp.id}`}
                    variant="gold"
                    className="text-xs px-5 py-3"
                  />
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Mobile & Tablet Stacked Editorial Cards */}
        <div className="lg:hidden mt-10 space-y-6">
          {SIGNATURE_EXPERIENCES.map((exp, idx) => (
            <article key={exp.id} className="bg-[#FFFFFF] border border-[#E5E2DA] overflow-hidden">
              <div className="aspect-[16/10] bg-[#F6F4EF]">
                <ResilientImage
                  src={exp.image}
                  alt={exp.titleEn}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-[11px] font-medium tracking-[0.2em] text-[#B8963E] tabular-nums">
                  0{idx + 1} · {language === 'ur' ? exp.subtitleUr : exp.subtitleEn}
                </span>
                <h3
                  className={`mt-2 font-display text-2xl sm:text-3xl font-medium text-[#0A0A0A] ${
                    language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                  }`}
                >
                  {language === 'ur' ? exp.titleUr : exp.titleEn}
                </h3>
                <p
                  className={`mt-3 text-sm text-[#6B6B6B] leading-relaxed ${
                    language === 'ur' ? 'font-urdu leading-[2]' : ''
                  }`}
                >
                  {language === 'ur' ? exp.descriptionUr : exp.descriptionEn}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href="#portfolio"
                    className="inline-flex items-center justify-center px-5 py-2.5 border border-[#0A0A0A] text-[#0A0A0A] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors min-h-[44px]"
                  >
                    {t.exploreCta}
                  </a>
                  <WhatsAppButton
                    label={t.inquireCta}
                    topic="experience"
                    subjectName={exp.whatsappContext}
                    source={`experience_mobile_${exp.id}`}
                    variant="gold"
                    className="text-xs px-5 py-2.5"
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};
