import React from 'react';
import { PACKAGES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface PackagesSectionProps {
  t: Translations['packages'];
  language: Language;
}

export const PackagesSection: React.FC<PackagesSectionProps> = ({ t, language }) => {
  // Hide any package not confirmed by the owner
  const confirmedPackages = PACKAGES.filter((pkg) => pkg.confirmed);

  if (confirmedPackages.length === 0) {
    return null;
  }

  return (
    <section id="packages" className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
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

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-8">
          {confirmedPackages.map((pkg) => {
            const name = language === 'ur' ? pkg.nameUr : pkg.nameEn;
            const desc = language === 'ur' ? pkg.descriptionUr : pkg.descriptionEn;
            const inclusions = language === 'ur' ? pkg.inclusionsUr : pkg.inclusionsEn;

            return (
              <article
                key={pkg.id}
                className="bg-[#FFFFFF] border border-[#E5E2DA] flex flex-col justify-between"
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#F6F4EF]">
                    <ResilientImage
                      src={pkg.image}
                      alt={pkg.nameEn}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-7">
                    <h3 className="font-display text-2xl font-medium text-[#0A0A0A]">{name}</h3>
                    <p className="mt-3 text-sm text-[#6B6B6B] leading-relaxed">{desc}</p>
                    {inclusions.length > 0 && (
                      <ul className="mt-5 pt-5 border-t border-[#E5E2DA] space-y-2 text-sm text-[#0A0A0A]">
                        {inclusions.map((inc) => (
                          <li key={inc} className="flex items-start gap-2">
                            <span className="text-[#B8963E]" aria-hidden="true">
                              ✦
                            </span>
                            <span>{inc}</span>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </div>
                <div className="px-7 pb-7">
                  <WhatsAppButton
                    label={t.requestQuote}
                    topic="service"
                    subjectName={pkg.nameEn}
                    source={`package_${pkg.id}`}
                    variant="dark"
                    className="w-full"
                  />
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
