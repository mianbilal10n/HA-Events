import React from 'react';
import { Language, Translations } from '../i18n/translations';

interface MarqueeSectionProps {
  t: Translations['marquee'];
  language: Language;
}

export const MarqueeSection: React.FC<MarqueeSectionProps> = ({ t, language }) => {
  const repeated = [...t.items, ...t.items];

  return (
    <section
      aria-label="Celebration occasions"
      className="bg-[#F6F4EF] border-y border-[#E5E2DA] py-5 sm:py-7 overflow-hidden select-none"
    >
      <div className="animate-marquee items-center">
        {repeated.map((word, index) => {
          const isOutlined = index % 2 === 1;
          return (
            <div key={`${word}-${index}`} className="inline-flex items-center shrink-0">
              <span
                className={`px-5 sm:px-8 tracking-[0.12em] uppercase whitespace-nowrap ${
                  language === 'ur'
                    ? 'font-urdu text-xl sm:text-3xl leading-relaxed'
                    : 'font-display text-2xl sm:text-4xl lg:text-[2.75rem]'
                } ${
                  isOutlined && language !== 'ur'
                    ? 'text-stroke-gold font-medium'
                    : isOutlined
                      ? 'text-[#B8963E]'
                      : 'text-[#0A0A0A] font-normal'
                }`}
              >
                {word}
              </span>
              <span className="text-[#B8963E] text-sm sm:text-base" aria-hidden="true">
                ✦
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
};
