import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform, useReducedMotion } from 'motion/react';
import { ChevronDown } from 'lucide-react';
import { GENERATED_IMAGES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';

interface HeroSectionProps {
  t: Translations['hero'];
  language: Language;
}

const HERO_SLIDES = [
  {
    src: GENERATED_IMAGES.royalStage,
    alt: 'Luxury Pakistani wedding stage adorned with cascading ivory roses, antique gold arches, and crystal chandeliers',
  },
  {
    src: GENERATED_IMAGES.mehndi,
    alt: 'Elegant Pakistani Mehndi courtyard setup with marigold canopy, brass lanterns, and twilight fairy lights',
  },
  {
    src: GENERATED_IMAGES.floralReception,
    alt: 'Sophisticated wedding reception table with white floral runners, tall gold candelabras, and crystal glassware',
  },
];

const BOKEH_PARTICLES = [
  { id: 1, x: '12%', y: '24%', size: 8, duration: 7, delay: 0 },
  { id: 2, x: '28%', y: '72%', size: 5, duration: 9, delay: 1.2 },
  { id: 3, x: '76%', y: '22%', size: 10, duration: 8, delay: 0.6 },
  { id: 4, x: '84%', y: '64%', size: 6, duration: 10, delay: 2 },
  { id: 5, x: '52%', y: '18%', size: 7, duration: 11, delay: 1.5 },
  { id: 6, x: '64%', y: '80%', size: 5, duration: 8.5, delay: 0.4 },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ t, language }) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDesktop, setIsDesktop] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const checkViewport = () => setIsDesktop(window.innerWidth >= 1024);
    checkViewport();
    window.addEventListener('resize', checkViewport);
    return () => window.removeEventListener('resize', checkViewport);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = window.setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => window.clearInterval(interval);
  }, [prefersReducedMotion]);

  const { scrollY } = useScroll();
  const parallaxY = useTransform(scrollY, [0, 700], [0, 90]);

  return (
    <section
      id="home"
      className="relative min-h-[86vh] sm:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0A0A0A] text-[#FAF8F3]"
    >
      {/* Crossfading Photography Layer with Desktop Parallax */}
      <motion.div
        style={isDesktop && !prefersReducedMotion ? { y: parallaxY } : undefined}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <AnimatePresence mode="sync">
          <motion.img
            key={HERO_SLIDES[activeSlide].src}
            src={HERO_SLIDES[activeSlide].src}
            alt={HERO_SLIDES[activeSlide].alt}
            referrerPolicy="no-referrer"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
        </AnimatePresence>

        {/* Measured Scrim for WCAG AA Contrast + Soft Warm Radial Vignette */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A]/65 via-[#0A0A0A]/55 to-[#0A0A0A]/85" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 45%, rgba(184,150,62,0.12) 0%, rgba(10,10,10,0.45) 75%)',
          }}
        />
      </motion.div>

      {/* Subtle Floating Gold Bokeh Particles (Desktop & Motion-enabled only) */}
      {isDesktop && !prefersReducedMotion && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
          {BOKEH_PARTICLES.map((p) => (
            <motion.span
              key={p.id}
              style={{ left: p.x, top: p.y, width: p.size, height: p.size }}
              animate={{
                y: [-14, 14, -14],
                opacity: [0.2, 0.55, 0.2],
              }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="absolute rounded-full bg-[#D4B45C] blur-[1px]"
            />
          ))}
        </div>
      )}

      {/* Hero Editorial Content */}
      <div className="relative z-10 max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-28 text-center">
        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-[11px] sm:text-xs font-medium tracking-[0.26em] uppercase text-[#D4B45C] mb-6"
        >
          {t.kicker}
        </motion.p>

        <motion.h1
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1 }}
          className={`font-display font-medium text-[#FAF8F3] leading-[1.08] max-w-4xl mx-auto text-balance ${
            language === 'ur'
              ? 'text-3xl sm:text-5xl lg:text-6xl font-urdu leading-[1.8]'
              : 'text-4xl sm:text-6xl lg:text-[4.5rem]'
          }`}
        >
          {t.headlineStart}{' '}
          <span className="italic font-normal text-[#D4B45C] block sm:inline">
            {t.headlineHighlight}
          </span>
        </motion.h1>

        {/* Gold Hairline Ornament */}
        <motion.div
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="w-24 h-[1px] bg-[#B8963E] mx-auto my-7 origin-center"
          aria-hidden="true"
        />

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className={`max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-[#FAF8F3]/90 leading-relaxed ${
            language === 'ur' ? 'font-urdu leading-[2]' : 'font-light'
          }`}
        >
          {t.supporting}
        </motion.p>

        <motion.p
          lang="ur"
          dir="rtl"
          initial={prefersReducedMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="mt-5 font-urdu text-lg sm:text-2xl text-[#D4B45C]/95 leading-[2.2]"
        >
          {t.urduAccent}
        </motion.p>

        {/* Hero CTAs */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.42 }}
          className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <a
            href="#services"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 bg-[#B8963E] text-[#0A0A0A] text-xs sm:text-sm font-medium tracking-[0.14em] uppercase hover:bg-[#D4B45C] transition-colors duration-200 whitespace-nowrap min-h-[48px]"
          >
            {t.ctaExplore}
          </a>
          <a
            href="#plan-event"
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3.5 border border-[#FAF8F3]/60 text-[#FAF8F3] text-xs sm:text-sm font-medium tracking-[0.14em] uppercase hover:border-[#D4B45C] hover:text-[#D4B45C] transition-colors duration-200 whitespace-nowrap min-h-[48px]"
          >
            {t.ctaPlan}
          </a>
        </motion.div>

        {/* Slide Indicators */}
        <div className="mt-10 flex items-center justify-center gap-2.5" aria-label="Hero showcase slides">
          {HERO_SLIDES.map((slide, idx) => (
            <button
              key={slide.src}
              type="button"
              onClick={() => setActiveSlide(idx)}
              aria-label={`Show slide ${idx + 1}`}
              aria-current={activeSlide === idx ? 'true' : 'false'}
              className={`h-1.5 transition-all duration-300 cursor-pointer ${
                activeSlide === idx ? 'w-8 bg-[#D4B45C]' : 'w-3 bg-[#FAF8F3]/40 hover:bg-[#FAF8F3]/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Scroll Indicator */}
      <a
        href="#about"
        aria-label={t.scrollLabel}
        className="hidden sm:flex absolute bottom-6 left-1/2 -translate-x-1/2 flex-col items-center gap-1.5 text-[10px] tracking-[0.24em] uppercase text-[#FAF8F3]/70 hover:text-[#D4B45C] transition-colors"
      >
        <span>{t.scrollLabel}</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </a>
    </section>
  );
};
