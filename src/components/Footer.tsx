import React from 'react';
import { BUSINESS_CONFIG, SERVICES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { HAEventsLogo } from './HAEventsLogo';
import { WhatsAppButton } from './WhatsAppButton';

interface FooterProps {
  t: Translations['footer'];
  navT: Translations['nav'];
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({ t, navT, language }) => {
  const confirmedServices = SERVICES.filter((s) => s.confirmed);
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { label: 'Instagram', url: BUSINESS_CONFIG.instagramUrl.trim() },
    { label: 'Facebook', url: BUSINESS_CONFIG.facebookUrl.trim() },
    { label: 'TikTok', url: BUSINESS_CONFIG.tiktokUrl.trim() },
  ].filter((s) => Boolean(s.url));

  const quickNav = [
    { href: '#home', label: navT.home },
    { href: '#about', label: navT.about },
    { href: '#services', label: navT.services },
    { href: '#experiences', label: navT.experiences },
    { href: '#portfolio', label: navT.portfolio },
    { href: '#plan-event', label: navT.planEvent },
    { href: '#contact', label: navT.contact },
  ];

  return (
    <footer className="bg-[#0A0A0A] text-[#FAF8F3] pt-16 sm:pt-20 pb-10">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Wordmark Banner */}
        <div className="pb-12 border-b border-[#FAF8F3]/15 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div>
            <HAEventsLogo variant="light" showTagline />
            <p className="mt-4 font-display text-3xl sm:text-5xl tracking-[0.14em] uppercase text-[#FAF8F3]">
              {BUSINESS_CONFIG.businessName}
            </p>
            <p className="mt-2 text-xs tracking-[0.28em] uppercase text-[#D4B45C]">
              {t.tagline}
            </p>
          </div>

          <div className="lg:text-end">
            <p
              lang="ur"
              dir="rtl"
              className="font-urdu text-xl sm:text-2xl text-[#D4B45C] leading-[2.1]"
            >
              {t.closingUrdu}
            </p>
            <div className="mt-5">
              <WhatsAppButton
                label={t.whatsappCta}
                topic="general"
                source="footer_cta"
                variant="gold"
              />
            </div>
          </div>
        </div>

        {/* Multi-Column Links */}
        <div className="py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 border-b border-[#FAF8F3]/15">
          {/* Quick Navigation */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.22em] uppercase text-[#D4B45C] mb-5">
              {t.quickLinks}
            </h3>
            <ul className="space-y-3">
              {quickNav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className={`text-sm text-[#FAF8F3]/75 hover:text-[#D4B45C] transition-colors ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Confirmed Services */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.22em] uppercase text-[#D4B45C] mb-5">
              {t.servicesHeading}
            </h3>
            <ul className="space-y-3">
              {confirmedServices.map((service) => (
                <li key={service.id}>
                  <a
                    href="#services"
                    className={`text-sm text-[#FAF8F3]/75 hover:text-[#D4B45C] transition-colors ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {language === 'ur' ? service.titleUr : service.titleEn}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Configured Details */}
          <div>
            <h3 className="text-xs font-medium tracking-[0.22em] uppercase text-[#D4B45C] mb-5">
              {t.contactHeading}
            </h3>
            <div className="space-y-3 text-sm text-[#FAF8F3]/80">
              <p>
                <a
                  href={BUSINESS_CONFIG.callUrl}
                  dir="ltr"
                  className="hover:text-[#D4B45C] transition-colors tabular-nums"
                >
                  {BUSINESS_CONFIG.displayPhone}
                </a>
              </p>
              <p>
                <a
                  href={BUSINESS_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  dir="ltr"
                  className="hover:text-[#D4B45C] transition-colors tabular-nums"
                >
                  WhatsApp: {BUSINESS_CONFIG.whatsappDisplay}
                </a>
              </p>
              {BUSINESS_CONFIG.completeAddress.trim() && (
                <p className="text-[#FAF8F3]/70 leading-relaxed">
                  {BUSINESS_CONFIG.completeAddress}
                </p>
              )}
              {BUSINESS_CONFIG.businessEmail.trim() && (
                <p>
                  <a
                    href={`mailto:${BUSINESS_CONFIG.businessEmail}`}
                    className="hover:text-[#D4B45C] transition-colors"
                  >
                    {BUSINESS_CONFIG.businessEmail}
                  </a>
                </p>
              )}
              {socialLinks.length > 0 && (
                <div className="pt-2 flex flex-wrap gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs tracking-[0.16em] uppercase text-[#D4B45C] hover:text-[#FAF8F3] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#FAF8F3]/55">
          <p className="tabular-nums">
            © {currentYear} {BUSINESS_CONFIG.businessName}. {t.rights}
          </p>
          <p className="tracking-[0.18em] uppercase">{BUSINESS_CONFIG.businessCategory}</p>
        </div>
      </div>
    </footer>
  );
};
