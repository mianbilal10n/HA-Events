import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { WhatsAppButton } from './WhatsAppButton';
import { WhatsAppQRCode } from './WhatsAppQRCode';

interface ContactSectionProps {
  t: Translations['contact'];
  language: Language;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ t, language }) => {
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopy = async (text: string, msg: string) => {
    try {
      await navigator.clipboard.writeText(text);
      triggerToast(msg);
    } catch {
      // Fallback for restricted clipboard environments
      const area = document.createElement('textarea');
      area.value = text;
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      document.execCommand('copy');
      document.body.removeChild(area);
      triggerToast(msg);
    }
  };

  const hasAddress = Boolean(BUSINESS_CONFIG.completeAddress.trim());
  const hasHours = Boolean(BUSINESS_CONFIG.workingHours.trim());
  const hasEmail = Boolean(BUSINESS_CONFIG.businessEmail.trim());
  const hasMapsEmbed = Boolean(BUSINESS_CONFIG.googleMapsEmbedUrl.trim());
  const hasDirections = Boolean(
    BUSINESS_CONFIG.googleMapsDirectionsUrl.trim() || BUSINESS_CONFIG.completeAddress.trim()
  );

  const directionsHref =
    BUSINESS_CONFIG.googleMapsDirectionsUrl.trim() ||
    (hasAddress
      ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
          BUSINESS_CONFIG.completeAddress
        )}`
      : '');

  const socialLinks = [
    { label: 'Instagram', url: BUSINESS_CONFIG.instagramUrl.trim() },
    { label: 'Facebook', url: BUSINESS_CONFIG.facebookUrl.trim() },
    { label: 'TikTok', url: BUSINESS_CONFIG.tiktokUrl.trim() },
  ].filter((s) => Boolean(s.url));

  return (
    <section id="contact" className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[1260px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Contact & Conversion Actions */}
          <div className="lg:col-span-7">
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
              className={`mt-4 text-sm sm:text-base text-[#6B6B6B] leading-relaxed max-w-xl ${
                language === 'ur' ? 'font-urdu leading-[2]' : ''
              }`}
            >
              {t.subheading}
            </p>

            {/* Primary Contact Details Block */}
            <div className="mt-8 bg-[#FFFFFF] border border-[#E5E2DA] p-6 sm:p-8 space-y-6">
              <div className="flex flex-wrap items-baseline justify-between gap-2 pb-5 border-b border-[#E5E2DA]">
                <span className="font-display text-2xl tracking-[0.18em] uppercase font-semibold text-[#0A0A0A]">
                  {BUSINESS_CONFIG.businessName}
                </span>
                <span className="text-[11px] tracking-[0.22em] uppercase text-[#B8963E]">
                  {BUSINESS_CONFIG.tagline}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6B6B6B]">
                    {t.phoneLabel}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1.5 font-editorial text-2xl font-medium text-[#0A0A0A] tabular-nums"
                  >
                    {BUSINESS_CONFIG.displayPhone}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-medium tracking-[0.18em] uppercase text-[#6B6B6B]">
                    {t.whatsappLabel}
                  </p>
                  <p
                    dir="ltr"
                    className="mt-1.5 font-editorial text-2xl font-medium text-[#0A0A0A] tabular-nums"
                  >
                    {BUSINESS_CONFIG.whatsappDisplay}
                  </p>
                </div>
              </div>

              {hasAddress && (
                <div className="pt-4 border-t border-[#E5E2DA] flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-[#B8963E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#6B6B6B]">
                      {t.addressLabel}
                    </p>
                    <p className="mt-1 text-sm text-[#0A0A0A]">
                      {BUSINESS_CONFIG.completeAddress}
                    </p>
                  </div>
                </div>
              )}

              {hasHours && (
                <div className="pt-4 border-t border-[#E5E2DA] flex items-start gap-3">
                  <Clock className="w-5 h-5 text-[#B8963E] shrink-0 mt-0.5" />
                  <div>
                    <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#6B6B6B]">
                      {t.hoursLabel}
                    </p>
                    <p className="mt-1 text-sm text-[#0A0A0A]">{BUSINESS_CONFIG.workingHours}</p>
                  </div>
                </div>
              )}

              {hasEmail && (
                <div className="pt-4 border-t border-[#E5E2DA] flex items-start gap-3">
                  <Mail className="w-5 h-5 text-[#B8963E] shrink-0 mt-0.5" />
                  <a
                    href={`mailto:${BUSINESS_CONFIG.businessEmail}`}
                    className="text-sm text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
                  >
                    {BUSINESS_CONFIG.businessEmail}
                  </a>
                </div>
              )}

              {/* Action Buttons */}
              <div className="pt-5 border-t border-[#E5E2DA] flex flex-wrap gap-3">
                <WhatsAppButton
                  label={t.chatWhatsApp}
                  topic="general"
                  source="contact_section"
                  variant="gold"
                />

                <a
                  href={BUSINESS_CONFIG.callUrl}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#0A0A0A] text-[#FAF8F3] text-sm font-medium tracking-wide hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors whitespace-nowrap min-h-[44px]"
                >
                  <Phone className="w-4 h-4" />
                  <span>{t.callNow}</span>
                </a>

                <button
                  type="button"
                  onClick={() =>
                    handleCopy(BUSINESS_CONFIG.displayPhone, t.copiedNumberToast)
                  }
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] text-sm font-medium hover:border-[#B8963E] transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
                >
                  <Copy className="w-4 h-4 text-[#B8963E]" />
                  <span>{t.copyNumber}</span>
                </button>

                {hasAddress && (
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(BUSINESS_CONFIG.completeAddress, t.copiedAddressToast)
                    }
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] text-sm font-medium hover:border-[#B8963E] transition-colors whitespace-nowrap min-h-[44px] cursor-pointer"
                  >
                    <Copy className="w-4 h-4 text-[#B8963E]" />
                    <span>{t.copyAddress}</span>
                  </button>
                )}

                {hasDirections && directionsHref && (
                  <a
                    href={directionsHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#E5E2DA] bg-[#FAF8F3] text-[#0A0A0A] text-sm font-medium hover:border-[#B8963E] transition-colors whitespace-nowrap min-h-[44px]"
                  >
                    <ExternalLink className="w-4 h-4 text-[#B8963E]" />
                    <span>{t.getDirections}</span>
                  </a>
                )}
              </div>

              {socialLinks.length > 0 && (
                <div className="pt-4 border-t border-[#E5E2DA] flex flex-wrap items-center gap-4">
                  {socialLinks.map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium tracking-[0.16em] uppercase text-[#6B6B6B] hover:text-[#B8963E] transition-colors"
                    >
                      {social.label}
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Column: Scannable WhatsApp QR Code & Verified Map Embed */}
          <div className="lg:col-span-5 flex flex-col gap-6 items-stretch">
            <WhatsAppQRCode title={t.qrTitle} subtitle={t.qrSubtitle} />

            {hasAddress && hasMapsEmbed && (
              <div className="bg-[#FFFFFF] border border-[#E5E2DA] p-3">
                <iframe
                  title="HA Events Verified Location Map"
                  src={BUSINESS_CONFIG.googleMapsEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-64 border-0"
                  allowFullScreen
                />
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            className="fixed bottom-24 left-1/2 -translate-x-1/2 z-50 bg-[#0A0A0A] text-[#FAF8F3] border border-[#B8963E] px-5 py-3 shadow-xl flex items-center gap-2.5 text-sm"
          >
            <Check className="w-4 h-4 text-[#D4B45C] shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
