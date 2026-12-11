import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import {
  buildWhatsAppUrl,
  trackWhatsAppClick,
  WhatsAppInquiryTopic,
} from '../utils/whatsapp';

interface WhatsAppButtonProps {
  label: string;
  topic?: WhatsAppInquiryTopic;
  subjectName?: string;
  customMessage?: string;
  source: string;
  variant?: 'primary' | 'outline' | 'dark' | 'gold';
  className?: string;
  showIcon?: boolean;
}

export const WhatsAppIcon: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    className={className}
    aria-hidden="true"
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.31 20.62C8.76 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.04 14.69 2 12.04 2ZM12.05 20.16C10.57 20.16 9.11 19.76 7.84 19.01L7.54 18.83L4.42 19.65L5.25 16.61L5.05 16.29C4.23 14.98 3.8 13.47 3.8 11.91C3.8 7.37 7.5 3.67 12.04 3.67C14.24 3.67 16.31 4.53 17.87 6.09C19.42 7.64 20.28 9.71 20.28 11.92C20.28 16.46 16.58 20.16 12.05 20.16ZM16.56 14C16.31 13.87 15.1 13.28 14.87 13.19C14.64 13.11 14.48 13.07 14.31 13.32C14.15 13.57 13.67 14.13 13.53 14.29C13.39 14.46 13.24 14.48 13 14.35C12.75 14.23 11.95 13.96 11 13.12C10.26 12.46 9.77 11.65 9.62 11.4C9.48 11.15 9.6 11.02 9.73 10.89C9.84 10.78 9.98 10.6 10.1 10.45C10.23 10.31 10.27 10.2 10.35 10.03C10.44 9.87 10.39 9.72 10.33 9.6C10.27 9.47 9.77 8.26 9.57 7.77C9.37 7.29 9.17 7.36 9.02 7.35C8.88 7.34 8.71 7.34 8.55 7.34C8.38 7.34 8.11 7.4 7.89 7.65C7.66 7.9 7.02 8.5 7.02 9.71C7.02 10.92 7.9 12.09 8.02 12.26C8.15 12.43 9.77 14.93 12.25 16C12.84 16.26 13.3 16.41 13.66 16.53C14.25 16.72 14.79 16.69 15.22 16.63C15.7 16.56 16.69 16.03 16.9 15.45C17.1 14.87 17.1 14.37 17.04 14.27C16.98 14.16 16.81 14.1 16.56 14Z" />
  </svg>
);

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({
  label,
  topic = 'general',
  subjectName,
  customMessage,
  source,
  variant = 'gold',
  className = '',
  showIcon = true,
}) => {
  const href = buildWhatsAppUrl(topic, customMessage, subjectName);

  const styles: Record<string, string> = {
    gold: 'bg-[#B8963E] text-[#FAF8F3] hover:bg-[#D4B45C] hover:text-[#0A0A0A] border border-[#B8963E]',
    dark: 'bg-[#0A0A0A] text-[#FAF8F3] hover:bg-[#B8963E] hover:text-[#0A0A0A] border border-[#0A0A0A] hover:border-[#B8963E]',
    outline:
      'bg-transparent text-[#0A0A0A] border border-[#B8963E] hover:bg-[#B8963E] hover:text-[#FAF8F3]',
    primary:
      'bg-[#FAF8F3] text-[#0A0A0A] border border-[#FAF8F3] hover:bg-[#D4B45C] hover:border-[#D4B45C]',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackWhatsAppClick(source, topic, subjectName)}
      className={`inline-flex items-center justify-center gap-2.5 px-6 py-3 text-sm font-medium tracking-wide transition-colors duration-200 whitespace-nowrap shrink-0 min-h-[44px] ${styles[variant]} ${className}`}
    >
      {showIcon && <WhatsAppIcon className="w-4 h-4 shrink-0" />}
      <span>{label}</span>
    </a>
  );
};

interface FloatingWhatsAppButtonProps {
  greetingText: string;
  tooltipLabel: string;
  dismissLabel: string;
  isRtl: boolean;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  greetingText,
  tooltipLabel,
  dismissLabel,
  isRtl,
}) => {
  const [showGreeting, setShowGreeting] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setShowGreeting(true);
    }, 3000);
    return () => window.clearTimeout(timer);
  }, []);

  const href = buildWhatsAppUrl('general');

  return (
    <div
      className={`fixed bottom-4 sm:bottom-6 z-40 flex flex-col items-end gap-3 pb-[env(safe-area-inset-bottom)] ${
        isRtl ? 'left-4 sm:left-6 items-start' : 'right-4 sm:right-6 items-end'
      }`}
    >
      <AnimatePresence>
        {showGreeting && !dismissed && (
          <motion.div
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.96 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.96 }}
            transition={{ duration: 0.25 }}
            className="relative max-w-[270px] sm:max-w-[300px] bg-[#FFFFFF] border border-[#E5E2DA] shadow-lg p-4 text-[#0A0A0A]"
          >
            <button
              type="button"
              onClick={() => setDismissed(true)}
              aria-label={dismissLabel}
              className="absolute top-2 right-2 p-1 text-[#6B6B6B] hover:text-[#0A0A0A] transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackWhatsAppClick('floating_greeting_bubble', 'general')}
              className="block pr-4 text-xs sm:text-sm leading-relaxed text-[#0A0A0A] hover:text-[#B8963E] transition-colors"
            >
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-widest text-[#B8963E] mb-1">
                <MessageCircle className="w-3 h-3" />
                HA Events
              </span>
              <span className="block">{greetingText}</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative flex items-center justify-center">
        {!prefersReducedMotion && (
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-full bg-[#25D366]/35 animate-ping"
            style={{ animationDuration: '2.8s' }}
          />
        )}
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={tooltipLabel}
          title={tooltipLabel}
          onClick={() => trackWhatsAppClick('floating_whatsapp_button', 'general')}
          className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-[#25D366] text-white shadow-xl flex items-center justify-center hover:scale-105 transition-transform duration-200 focus-visible:outline-[#0A0A0A]"
        >
          <WhatsAppIcon className="w-7 h-7 sm:w-8 sm:h-8" />
        </a>
      </div>
    </div>
  );
};
