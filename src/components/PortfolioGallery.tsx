import React, { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { PORTFOLIO_ITEMS, PortfolioItem } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';
import { WhatsAppButton } from './WhatsAppButton';

interface PortfolioGalleryProps {
  t: Translations['portfolio'];
  language: Language;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({ t, language }) => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const filteredItems: PortfolioItem[] =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const displayItems = filteredItems.length > 0 ? filteredItems : PORTFOLIO_ITEMS;

  const openLightbox = (idx: number) => setLightboxIndex(idx);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + displayItems.length) % displayItems.length
    );
  }, [displayItems.length]);

  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % displayItems.length));
  }, [displayItems.length]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, showPrev, showNext]);

  const activeCategoryLabel =
    t.categories.find((c) => c.key === activeCategory)?.[language === 'ur' ? 'ur' : 'en'] ||
    t.allLabel;

  return (
    <section id="portfolio" className="bg-[#FAF8F3] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            <p
              className={`mt-3 text-sm sm:text-base text-[#6B6B6B] leading-relaxed ${
                language === 'ur' ? 'font-urdu leading-[2]' : ''
              }`}
            >
              {t.subheading}
            </p>
          </div>

          <WhatsAppButton
            label={t.inquireCategory}
            topic="gallery-category"
            subjectName={activeCategoryLabel}
            source={`portfolio_category_${activeCategory}`}
            variant="dark"
          />
        </div>

        {/* Subtle transparency notice that photography represents styling concepts */}
        <p className="mt-5 text-xs text-[#6B6B6B] tracking-wide border-b border-[#E5E2DA] pb-5">
          {t.noteBanner}
        </p>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="Filter portfolio by event category"
          className="mt-6 flex items-center gap-2 overflow-x-auto pb-2"
        >
          {t.categories.map((cat) => {
            const isSelected = activeCategory === cat.key;
            const hasItems =
              cat.key === 'All' || PORTFOLIO_ITEMS.some((i) => i.category === cat.key);
            if (!hasItems) return null;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => {
                  setActiveCategory(cat.key);
                  setLightboxIndex(null);
                }}
                aria-pressed={isSelected}
                className={`px-4 py-2 text-xs font-medium tracking-[0.12em] uppercase transition-colors whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] ${
                  isSelected
                    ? 'bg-[#0A0A0A] text-[#FAF8F3]'
                    : 'bg-[#F6F4EF] text-[#6B6B6B] hover:text-[#0A0A0A] border border-[#E5E2DA]'
                }`}
              >
                {language === 'ur' ? cat.ur : cat.en}
              </button>
            );
          })}
        </div>

        {/* Desktop Editorial Horizontal Gallery + Masonry Grid */}
        <motion.div layout className="mt-10 columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence mode="popLayout">
            {displayItems.map((item, idx) => {
              const title = language === 'ur' ? item.titleUr : item.titleEn;
              const desc = language === 'ur' ? item.descriptionUr : item.descriptionEn;
              const note = language === 'ur' ? item.conceptNoteUr : item.conceptNoteEn;

              return (
                <motion.article
                  layout
                  key={item.id}
                  initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.3 }}
                  className="break-inside-avoid bg-[#FFFFFF] border border-[#E5E2DA] overflow-hidden group"
                >
                  <button
                    type="button"
                    onClick={() => openLightbox(idx)}
                    aria-label={`Open ${title} in lightbox`}
                    className="relative block w-full overflow-hidden bg-[#F6F4EF] text-start cursor-pointer"
                  >
                    <div
                      className={
                        item.aspect === 'tall'
                          ? 'aspect-[3/4]'
                          : item.aspect === 'wide'
                            ? 'aspect-[16/10]'
                            : 'aspect-square'
                      }
                    >
                      <ResilientImage
                        src={item.image}
                        alt={item.titleEn}
                        className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-700"
                        fallbackTitle={title}
                      />
                    </div>
                    <span
                      aria-hidden="true"
                      className="absolute top-3 right-3 w-9 h-9 bg-[#0A0A0A]/75 text-[#FAF8F3] opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center"
                    >
                      <Expand className="w-4 h-4" />
                    </span>
                  </button>

                  <div className="p-5">
                    <p className="text-[11px] tracking-[0.16em] uppercase text-[#B8963E]">
                      {note}
                    </p>
                    <h3
                      className={`mt-1.5 font-editorial text-lg font-medium text-[#0A0A0A] ${
                        language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                      }`}
                    >
                      {title}
                    </h3>
                    <p
                      className={`mt-1.5 text-xs sm:text-sm text-[#6B6B6B] leading-relaxed ${
                        language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                      }`}
                    >
                      {desc}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Accessible Full-Screen Lightbox */}
      <AnimatePresence>
        {lightboxIndex !== null && displayItems[lightboxIndex] && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={displayItems[lightboxIndex].titleEn}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0A0A0A]/92 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
            onClick={closeLightbox}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full flex flex-col items-center"
            >
              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close lightbox"
                className="self-end mb-3 w-11 h-11 bg-[#FAF8F3]/10 text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors flex items-center justify-center cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative w-full bg-[#0A0A0A] border border-[#B8963E]/35 overflow-hidden">
                <img
                  src={displayItems[lightboxIndex].image}
                  alt={displayItems[lightboxIndex].titleEn}
                  referrerPolicy="no-referrer"
                  className="w-full max-h-[70vh] object-contain mx-auto"
                />

                <button
                  type="button"
                  onClick={showPrev}
                  aria-label="Previous image"
                  className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0A0A0A]/75 text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>

                <button
                  type="button"
                  onClick={showNext}
                  aria-label="Next image"
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 bg-[#0A0A0A]/75 text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors flex items-center justify-center cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              <div className="mt-5 w-full flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[#FAF8F3]">
                <div>
                  <p className="text-xs tracking-[0.2em] uppercase text-[#D4B45C]">
                    {language === 'ur'
                      ? displayItems[lightboxIndex].conceptNoteUr
                      : displayItems[lightboxIndex].conceptNoteEn}{' '}
                    · {lightboxIndex + 1} / {displayItems.length}
                  </p>
                  <h4 className="mt-1 font-display text-2xl">
                    {language === 'ur'
                      ? displayItems[lightboxIndex].titleUr
                      : displayItems[lightboxIndex].titleEn}
                  </h4>
                </div>
                <WhatsAppButton
                  label={t.inquireCategory}
                  topic="gallery-category"
                  subjectName={displayItems[lightboxIndex].titleEn}
                  source={`lightbox_${displayItems[lightboxIndex].id}`}
                  variant="gold"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
