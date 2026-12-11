import React from 'react';
import { Language } from '../i18n/translations';

interface LanguageSwitcherProps {
  language: Language;
  onChange: (lang: Language) => void;
  variant?: 'default' | 'mobile';
}

export const LanguageSwitcher: React.FC<LanguageSwitcherProps> = ({
  language,
  onChange,
  variant = 'default',
}) => {
  return (
    <div
      role="group"
      aria-label="Language switcher"
      className={`inline-flex items-center border border-[#E5E2DA] bg-[#F6F4EF]/80 shrink-0 ${
        variant === 'mobile' ? 'px-1.5 py-1' : 'px-1 py-0.5'
      }`}
    >
      <button
        type="button"
        onClick={() => onChange('en')}
        aria-pressed={language === 'en'}
        className={`px-2.5 py-1 text-xs font-medium tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'en'
            ? 'bg-[#0A0A0A] text-[#FAF8F3]'
            : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
        }`}
      >
        EN
      </button>
      <button
        type="button"
        onClick={() => onChange('ur')}
        aria-pressed={language === 'ur'}
        className={`px-2.5 py-1 text-xs font-urdu leading-none transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
          language === 'ur'
            ? 'bg-[#0A0A0A] text-[#FAF8F3]'
            : 'text-[#6B6B6B] hover:text-[#0A0A0A]'
        }`}
      >
        اردو
      </button>
    </div>
  );
};
