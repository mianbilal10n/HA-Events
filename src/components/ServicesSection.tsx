import React, { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, X } from 'lucide-react';
import { SERVICES, ServiceItem } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface ServicesSectionProps {
  t: Translations['services'];
  language: Language;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ t, language }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const prefersReducedMotion = useReducedMotion();

  // Only publish services explicitly confirmed by the owner
  const confirmedServices = SERVICES.filter((s) => s.confirmed);

  if (confirmedServices.length === 0) return null;

  return (
    <section id="services" className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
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

        {/* Asymmetrical Editorial Grid */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {confirmedServices.map((service, idx) => {
            const title = language === 'ur' ? service.titleUr : service.titleEn;
            const description =
              language === 'ur' ? service.descriptionUr : service.descriptionEn;
            const isFeatured = Boolean(service.featured) && idx % 4 === 0;

            return (
              <motion.article
                key={service.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.06, 0.25) }}
                className={`group bg-[#FFFFFF] border border-[#E5E2DA] hover:border-[#B8963E]/70 transition-colors duration-300 flex flex-col ${
                  isFeatured ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                <div
                  className={`relative overflow-hidden bg-[#F6F4EF] ${
                    isFeatured ? 'aspect-[16/9] lg:aspect-[21/10]' : 'aspect-[4/3]'
                  }`}
                >
                  <ResilientImage
                    src={service.image}
                    alt={service.titleEn}
                    className={`w-full h-full object-cover ${
                      service.imageFocus || 'object-center'
                    } group-hover:scale-[1.03] transition-transform duration-700`}
                    fallbackTitle={title}
                  />
                </div>

                <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="text-xs font-medium tracking-[0.2em] text-[#B8963E] tabular-nums">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                    </div>

                    <h3
                      className={`mt-2 font-editorial text-xl sm:text-2xl font-medium text-[#0A0A0A] ${
                        language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                      }`}
                    >
                      {title}
                    </h3>

                    <p
                      className={`mt-3 text-sm text-[#6B6B6B] leading-relaxed ${
                        language === 'ur' ? 'font-urdu leading-[2]' : ''
                      }`}
                    >
                      {description}
                    </p>
                  </div>

                  <div className="mt-6 pt-5 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setSelectedService(service)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase text-[#0A0A0A] hover:text-[#B8963E] transition-colors py-2 cursor-pointer whitespace-nowrap"
                    >
                      <span>{t.exploreBtn}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>

                    <WhatsAppButton
                      label={t.inquireBtn}
                      topic="service"
                      subjectName={service.whatsappContext}
                      source={`service_card_${service.id}`}
                      variant="outline"
                      className="px-4 py-2 text-xs min-h-[40px]"
                    />
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Service Detail Drawer / Modal */}
      <AnimatePresence>
        {selectedService && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/75 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={() => setSelectedService(null)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#FAF8F3] border border-[#E5E2DA] max-w-2xl w-full overflow-hidden shadow-2xl"
            >
              <div className="relative aspect-[16/9] bg-[#0A0A0A]">
                <ResilientImage
                  src={selectedService.image}
                  alt={selectedService.titleEn}
                  className="w-full h-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedService(null)}
                  aria-label={t.closeModal}
                  className="absolute top-4 right-4 w-10 h-10 bg-[#0A0A0A]/80 text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 sm:p-8">
                <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#B8963E]">
                  HA Events
                </p>
                <h3
                  id="service-modal-title"
                  className={`mt-2 font-display text-2xl sm:text-3xl font-medium text-[#0A0A0A] ${
                    language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                  }`}
                >
                  {language === 'ur' ? selectedService.titleUr : selectedService.titleEn}
                </h3>
                <p
                  className={`mt-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed ${
                    language === 'ur' ? 'font-urdu leading-[2]' : ''
                  }`}
                >
                  {language === 'ur' ? selectedService.detailsUr : selectedService.detailsEn}
                </p>

                <div className="mt-7 pt-6 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
                  <WhatsAppButton
                    label={t.inquireBtn}
                    topic="service"
                    subjectName={selectedService.whatsappContext}
                    source={`service_modal_${selectedService.id}`}
                    variant="gold"
                  />
                  <button
                    type="button"
                    onClick={() => setSelectedService(null)}
                    className="px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B] hover:text-[#0A0A0A] cursor-pointer"
                  >
                    {t.closeModal}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
