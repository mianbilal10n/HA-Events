import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { HAEventsLogo } from './HAEventsLogo';
import { LanguageSwitcher } from './LanguageSwitcher';
import { Language, Translations } from '../i18n/translations';

interface NavbarProps {
  language: Language;
  onLanguageChange: (lang: Language) => void;
  t: Translations['nav'];
}

export const Navbar: React.FC<NavbarProps> = ({ language, onLanguageChange, t }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navLinks = [
    { href: '#home', label: t.home },
    { href: '#about', label: t.about },
    { href: '#services', label: t.services },
    { href: '#experiences', label: t.experiences },
    { href: '#portfolio', label: t.portfolio },
    { href: '#plan-event', label: t.planEvent },
    { href: '#contact', label: t.contact },
  ];

  const handleNavClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#FAF8F3]/92 backdrop-blur-md border-b border-[#E5E2DA] shadow-[0_2px_20px_rgba(10,10,10,0.04)]'
          : 'bg-[#FAF8F3] border-b border-[#E5E2DA]/70'
      }`}
    >
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4 lg:gap-8">
        {/* Zone 1: HA Events Logo */}
        <a href="#home" className="shrink-0 focus-visible:outline-[#B8963E]" aria-label="HA Events Home">
          <HAEventsLogo compact />
        </a>

        {/* Zone 2: Desktop Horizontal Navigation */}
        <nav aria-label="Primary Navigation" className="hidden xl:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative py-1 text-sm text-[#0A0A0A]/85 hover:text-[#B8963E] transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[1px] after:bg-[#B8963E] hover:after:w-full after:transition-all after:duration-200 ${
                language === 'ur' ? 'font-urdu text-xs' : 'tracking-wide'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Language Switcher + Book an Event + Mobile Menu Button */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="hidden sm:block">
            <LanguageSwitcher language={language} onChange={onLanguageChange} />
          </div>

          <a
            href="#plan-event"
            className="hidden md:inline-flex items-center justify-center px-5 py-2.5 bg-[#0A0A0A] text-[#FAF8F3] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[40px]"
          >
            {t.bookEvent}
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? t.menuClose : t.menuOpen}
            className="xl:hidden inline-flex items-center justify-center w-11 h-11 border border-[#E5E2DA] text-[#0A0A0A] hover:border-[#B8963E] hover:text-[#B8963E] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Slide-down Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="xl:hidden bg-[#FAF8F3] border-b border-[#E5E2DA] px-4 sm:px-6 py-6"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col divide-y divide-[#E5E2DA]">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="py-3.5 text-base font-medium text-[#0A0A0A] hover:text-[#B8963E] transition-colors flex items-center justify-between"
                >
                  <span>{link.label}</span>
                  <span className="text-[#B8963E] text-xs">→</span>
                </a>
              ))}
            </nav>

            <div className="mt-6 pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center justify-between gap-4">
              <LanguageSwitcher language={language} onChange={onLanguageChange} variant="mobile" />
              <a
                href="#plan-event"
                onClick={handleNavClick}
                className="inline-flex items-center justify-center px-6 py-3 bg-[#0A0A0A] text-[#FAF8F3] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#B8963E] transition-colors whitespace-nowrap min-h-[44px]"
              >
                {t.bookEvent}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
