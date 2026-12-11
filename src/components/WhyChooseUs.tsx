import React from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  CalendarCheck,
  Compass,
  Eye,
  Flower2,
  Layers,
  MessageSquareHeart,
} from 'lucide-react';
import { Language, Translations } from '../i18n/translations';

interface WhyChooseUsProps {
  t: Translations['whyChooseUs'];
  language: Language;
}

const POINT_ICONS = [
  Compass,
  CalendarCheck,
  Eye,
  Flower2,
  Layers,
  MessageSquareHeart,
];

export const WhyChooseUs: React.FC<WhyChooseUsProps> = ({ t, language }) => {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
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
          <p
            className={`mt-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed ${
              language === 'ur' ? 'font-urdu leading-[2]' : ''
            }`}
          >
            {t.subheading}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {t.points.map((point, idx) => {
            const Icon = POINT_ICONS[idx % POINT_ICONS.length];
            return (
              <motion.div
                key={point.title}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-50px' }}
                transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25) }}
                className="bg-[#FFFFFF] border border-[#E5E2DA] p-7 hover:border-[#B8963E]/70 transition-colors duration-300"
              >
                <div className="w-11 h-11 border border-[#B8963E]/45 bg-[#FAF8F3] flex items-center justify-center text-[#B8963E]">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3
                  className={`mt-5 font-editorial text-xl font-medium text-[#0A0A0A] ${
                    language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                  }`}
                >
                  {point.title}
                </h3>
                <p
                  className={`mt-2.5 text-sm text-[#6B6B6B] leading-relaxed ${
                    language === 'ur' ? 'font-urdu leading-[2]' : ''
                  }`}
                >
                  {point.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
