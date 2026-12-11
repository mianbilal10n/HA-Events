import React from 'react';
import { Instagram } from 'lucide-react';
import { BUSINESS_CONFIG, INSTAGRAM_TILES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface InstagramSectionProps {
  t: Translations['instagram'];
  language: Language;
}

export const InstagramSection: React.FC<InstagramSectionProps> = ({ t, language }) => {
  // Hide this section completely when no Instagram account is configured
  if (!BUSINESS_CONFIG.instagramUrl && !BUSINESS_CONFIG.instagramHandle) {
    return null;
  }

  return (
    <section className="bg-[#F6F4EF] py-20 sm:py-24 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div>
            <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8963E]">
              {t.eyebrow}
            </p>
            <h2
              className={`mt-2 font-display text-3xl sm:text-4xl font-medium text-[#0A0A0A] ${
                language === 'ur' ? 'font-urdu leading-[1.8]' : ''
              }`}
            >
              {t.heading}
            </h2>
            {BUSINESS_CONFIG.instagramHandle && (
              <p className="mt-1 text-sm text-[#6B6B6B]">{BUSINESS_CONFIG.instagramHandle}</p>
            )}
          </div>

          {BUSINESS_CONFIG.instagramUrl && (
            <a
              href={BUSINESS_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2.5 px-6 py-3 bg-[#0A0A0A] text-[#FAF8F3] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors whitespace-nowrap min-h-[44px]"
            >
              <Instagram className="w-4 h-4" />
              <span>{t.followBtn}</span>
            </a>
          )}
        </div>

        <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {INSTAGRAM_TILES.map((tile) => (
            <a
              key={tile.id}
              href={BUSINESS_CONFIG.instagramUrl || '#contact'}
              target={BUSINESS_CONFIG.instagramUrl ? '_blank' : undefined}
              rel={BUSINESS_CONFIG.instagramUrl ? 'noopener noreferrer' : undefined}
              className="group aspect-square overflow-hidden border border-[#E5E2DA] bg-[#FFFFFF]"
            >
              <ResilientImage
                src={tile.image}
                alt={tile.caption}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
