import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { GENERATED_IMAGES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface AboutSectionProps {
  t: Translations['about'];
  language: Language;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ t, language }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section id="about" className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-stretch">
          {/* Editorial Arch-Masked Photography Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <div className="relative p-3 sm:p-4 border border-[#B8963E]/45 bg-[#FFFFFF]">
              {/* Corner Geometric Line Art */}
              <div className="overflow-hidden rounded-t-[180px] aspect-[4/5] bg-[#F6F4EF]">
                <ResilientImage
                  src={GENERATED_IMAGES.nikkah}
                  alt="Serene Nikkah pavilion styled with ivory drapery and fresh white roses"
                  className="w-full h-full object-cover object-center hover:scale-[1.03] transition-transform duration-700"
                  fallbackTitle="HA Events Styling"
                />
              </div>
              <div className="pt-4 pb-1 px-2 flex items-center justify-between text-xs text-[#6B6B6B]">
                <span className="tracking-[0.2em] uppercase">HA Events</span>
                <span className="text-[#B8963E] font-script text-xl leading-none">
                  Crafted with Grace
                </span>
              </div>
            </div>
          </motion.div>

          {/* Editorial Storytelling Column */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8963E]">
              {t.eyebrow}
            </p>

            <h2
              className={`mt-4 font-display font-medium text-[#0A0A0A] leading-[1.12] text-balance ${
                language === 'ur'
                  ? 'text-3xl sm:text-4xl font-urdu leading-[1.8]'
                  : 'text-3xl sm:text-5xl'
              }`}
            >
              {t.heading}
            </h2>

            <div className="w-16 h-[1px] bg-[#B8963E] my-6" aria-hidden="true" />

            <p
              className={`font-editorial italic text-lg sm:text-xl text-[#0A0A0A]/90 leading-relaxed ${
                language === 'ur' ? 'font-urdu not-italic leading-[2]' : ''
              }`}
            >
              {t.lead}
            </p>

            <div
              className={`mt-5 space-y-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed ${
                language === 'ur' ? 'font-urdu leading-[2]' : ''
              }`}
            >
              <p>{t.body1}</p>
              <p>{t.body2}</p>
            </div>

            {/* Editorial Pillars separated by hairline rules */}
            <div className="mt-9 pt-8 border-t border-[#E5E2DA] grid grid-cols-1 sm:grid-cols-3 gap-6">
              {t.pillars.map((pillar, idx) => (
                <div key={pillar.title} className="space-y-2">
                  <span className="text-xs font-medium tracking-[0.2em] text-[#B8963E] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3
                    className={`font-editorial text-base font-medium text-[#0A0A0A] ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {pillar.title}
                  </h3>
                  <p
                    className={`text-xs sm:text-sm text-[#6B6B6B] leading-relaxed ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {pillar.text}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-9">
              <WhatsAppButton
                label={t.cta}
                topic="general"
                source="about_section"
                variant="dark"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
