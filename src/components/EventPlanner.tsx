import React, { useMemo, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import {
  Calendar as CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
} from 'lucide-react';
import { GENERATED_IMAGES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { downloadEventIcs } from '../utils/ics';
import { buildWhatsAppUrl, trackWhatsAppClick } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppButton';
import { ResilientImage } from './ResilientImage';

interface EventPlannerProps {
  t: Translations['planner'];
  language: Language;
  isRtl: boolean;
}

const STYLE_IMAGES: Record<string, string> = {
  'Royal Elegance': GENERATED_IMAGES.royalStage,
  'Floral Romance': GENERATED_IMAGES.floralReception,
  'Traditional Pakistani': GENERATED_IMAGES.mehndi,
  'Modern Minimal': GENERATED_IMAGES.nikkah,
  'Customized Theme': GENERATED_IMAGES.venueAfter,
};

const WEEKDAYS = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];
const MONTHS = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export const EventPlanner: React.FC<EventPlannerProps> = ({ t, language, isRtl }) => {
  const prefersReducedMotion = useReducedMotion();
  const today = useMemo(() => new Date(), []);

  const [step, setStep] = useState(1);
  const [eventType, setEventType] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [eventStyle, setEventStyle] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [location, setLocation] = useState('');
  const [notes, setNotes] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [icsToast, setIcsToast] = useState(false);

  // Calendar view state
  const [calYear, setCalYear] = useState(today.getFullYear());
  const [calMonth, setCalMonth] = useState(today.getMonth());

  const calendarDays = useMemo(() => {
    const firstDayOfMonth = new Date(calYear, calMonth, 1).getDay();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstDayOfMonth; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [calYear, calMonth]);

  const formatIsoDate = (year: number, month: number, day: number) => {
    const m = String(month + 1).padStart(2, '0');
    const d = String(day).padStart(2, '0');
    return `${year}-${m}-${d}`;
  };

  const todayIso = formatIsoDate(today.getFullYear(), today.getMonth(), today.getDate());

  const goPrevMonth = () => {
    if (calMonth === 0) {
      setCalMonth(11);
      setCalYear((y) => y - 1);
    } else {
      setCalMonth((m) => m - 1);
    }
  };

  const goNextMonth = () => {
    if (calMonth === 11) {
      setCalMonth(0);
      setCalYear((y) => y + 1);
    } else {
      setCalMonth((m) => m + 1);
    }
  };

  const validateCurrentStep = (): boolean => {
    setErrorMsg('');
    if (step === 1 && !eventType) {
      setErrorMsg(t.validationEventType);
      return false;
    }
    if (step === 2 && !eventDate) {
      setErrorMsg(t.validationDate);
      return false;
    }
    if (step === 3 && !guestCount) {
      setErrorMsg(t.validationGuests);
      return false;
    }
    if (step === 4 && !eventStyle) {
      setErrorMsg(t.validationStyle);
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (!validateCurrentStep()) return;
    setStep((s) => Math.min(5, s + 1));
  };

  const handlePrev = () => {
    setErrorMsg('');
    setStep((s) => Math.max(1, s - 1));
  };

  const validateContactAndGetUrl = (): string | null => {
    setErrorMsg('');
    if (!fullName.trim() || fullName.trim().length < 2) {
      setErrorMsg(t.validationName);
      return null;
    }
    const digitsOnly = phone.replace(/\D/g, '');
    if (digitsOnly.length < 7) {
      setErrorMsg(t.validationPhone);
      return null;
    }

    const lines = [
      'Assalam-o-Alaikum HA Events! I would like to plan an upcoming event.',
      '',
      `*Event Brief*`,
      `• Event Type: ${eventType || 'Not specified'}`,
      `• Preferred Date: ${eventDate || 'Not specified'}`,
      `• Estimated Guests: ${guestCount || 'Not specified'}`,
      `• Preferred Style: ${eventStyle || 'Not specified'}`,
      '',
      `*Contact Details*`,
      `• Name: ${fullName.trim()}`,
      `• Phone: ${phone.trim()}`,
      location.trim() ? `• City / Venue: ${location.trim()}` : '',
      notes.trim() ? `• Additional Notes: ${notes.trim()}` : '',
    ].filter((line) => line !== '');

    return buildWhatsAppUrl('planner-submission', lines.join('\n'));
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const url = validateContactAndGetUrl();
    if (!url) return;
    trackWhatsAppClick('event_planner_wizard', 'planner-submission', eventType);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const handleSaveCalendarDate = () => {
    if (!eventDate) {
      setErrorMsg(t.validationDate);
      return;
    }
    downloadEventIcs({
      eventType: eventType || 'HA Events Celebration',
      eventDate,
      eventStyle: eventStyle || 'Bespoke Styling',
      guestCount: guestCount || 'To be confirmed',
      venueOrCity: location.trim() || undefined,
    });
    setIcsToast(true);
    window.setTimeout(() => setIcsToast(false), 3500);
  };

  const progressPercentage = (step / 5) * 100;

  return (
    <section
      id="plan-event"
      className="bg-[#0A0A0A] text-[#FAF8F3] py-20 sm:py-28 border-b border-[#B8963E]/25"
    >
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-xs font-medium tracking-[0.26em] uppercase text-[#D4B45C]">
            {t.eyebrow}
          </p>
          <h2
            className={`mt-3 font-display font-medium text-[#FAF8F3] leading-[1.12] text-balance ${
              language === 'ur'
                ? 'text-3xl sm:text-4xl font-urdu leading-[1.8]'
                : 'text-3xl sm:text-5xl'
            }`}
          >
            {t.heading}
          </h2>
          <p
            className={`mt-4 text-sm sm:text-base text-[#FAF8F3]/75 leading-relaxed ${
              language === 'ur' ? 'font-urdu leading-[2]' : ''
            }`}
          >
            {t.subheading}
          </p>
        </div>

        {/* Inline 5-Step Planner Container */}
        <div className="mt-12 bg-[#FAF8F3] text-[#0A0A0A] border border-[#B8963E]/40 p-5 sm:p-10 lg:p-12">
          {/* Stepper Header & Animated Progress Bar */}
          <div className="mb-8">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-medium tracking-[0.16em] uppercase text-[#6B6B6B] mb-3">
              <span className="text-[#B8963E] tabular-nums">
                {t.stepOf} {step} / 5
              </span>
              <span className={language === 'ur' ? 'font-urdu text-sm' : ''}>
                {t.steps[step - 1]}
              </span>
            </div>

            {/* Step Tabs */}
            <div className="hidden md:grid grid-cols-5 gap-2 mb-3">
              {t.steps.map((label, idx) => {
                const sNum = idx + 1;
                const completed = sNum < step;
                const current = sNum === step;
                return (
                  <button
                    key={label}
                    type="button"
                    onClick={() => {
                      if (sNum <= step) {
                        setErrorMsg('');
                        setStep(sNum);
                      }
                    }}
                    className={`py-2 px-2 text-xs text-start border-b-2 transition-colors ${
                      current
                        ? 'border-[#B8963E] text-[#0A0A0A] font-semibold'
                        : completed
                          ? 'border-[#B8963E]/50 text-[#6B6B6B] hover:text-[#0A0A0A] cursor-pointer'
                          : 'border-[#E5E2DA] text-[#6B6B6B]/60 cursor-default'
                    }`}
                  >
                    <span className="tabular-nums mr-1.5">0{sNum}.</span>
                    <span className={language === 'ur' ? 'font-urdu' : ''}>{label}</span>
                  </button>
                );
              })}
            </div>

            {/* Progress Bar */}
            <div className="w-full h-1 bg-[#E5E2DA] overflow-hidden">
              <motion.div
                initial={false}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="h-full bg-[#B8963E]"
              />
            </div>
          </div>

          {/* Step Body */}
          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={prefersReducedMotion ? false : { opacity: 0, x: isRtl ? -12 : 12 }}
              animate={{ opacity: 1, x: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, x: isRtl ? 12 : -12 }}
              transition={{ duration: 0.22 }}
            >
              {/* STEP 1 — EVENT TYPE */}
              {step === 1 && (
                <div>
                  <h3
                    className={`font-editorial text-2xl sm:text-3xl text-[#0A0A0A] mb-6 ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {t.step1Title}
                  </h3>
                  <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
                    {t.eventTypes.map((opt) => {
                      const selected = eventType === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setEventType(opt.id);
                            setErrorMsg('');
                          }}
                          aria-pressed={selected}
                          className={`p-4 text-start border transition-all duration-200 cursor-pointer min-h-[56px] flex items-center justify-between gap-2 ${
                            selected
                              ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#B8963E]'
                              : 'bg-[#FFFFFF] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                          }`}
                        >
                          <span
                            className={`text-sm font-medium ${
                              language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                            }`}
                          >
                            {language === 'ur' ? opt.ur : opt.en}
                          </span>
                          {selected && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 2 — EVENT DATE (Working Calendar Date Picker + Native Sync) */}
              {step === 2 && (
                <div>
                  <h3
                    className={`font-editorial text-2xl sm:text-3xl text-[#0A0A0A] mb-2 ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {t.step2Title}
                  </h3>
                  <p
                    className={`text-sm text-[#6B6B6B] mb-6 ${
                      language === 'ur' ? 'font-urdu leading-[2]' : ''
                    }`}
                  >
                    {t.step2Hint}
                  </p>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
                    {/* Interactive Calendar Widget */}
                    <div className="lg:col-span-7 bg-[#FFFFFF] border border-[#E5E2DA] p-5">
                      <div className="flex items-center justify-between mb-4">
                        <button
                          type="button"
                          onClick={goPrevMonth}
                          aria-label="Previous month"
                          className="w-9 h-9 flex items-center justify-center border border-[#E5E2DA] hover:border-[#B8963E] text-[#0A0A0A] cursor-pointer"
                        >
                          <ChevronLeft className="w-4 h-4" />
                        </button>
                        <span className="font-editorial text-lg font-medium text-[#0A0A0A]">
                          {MONTHS[calMonth]} {calYear}
                        </span>
                        <button
                          type="button"
                          onClick={goNextMonth}
                          aria-label="Next month"
                          className="w-9 h-9 flex items-center justify-center border border-[#E5E2DA] hover:border-[#B8963E] text-[#0A0A0A] cursor-pointer"
                        >
                          <ChevronRight className="w-4 h-4" />
                        </button>
                      </div>

                      <div className="grid grid-cols-7 gap-1 text-center text-[11px] font-medium uppercase tracking-wider text-[#6B6B6B] mb-2">
                        {WEEKDAYS.map((wd) => (
                          <div key={wd} className="py-1.5">
                            {wd}
                          </div>
                        ))}
                      </div>

                      <div className="grid grid-cols-7 gap-1">
                        {calendarDays.map((day, idx) => {
                          if (!day) return <div key={`empty-${idx}`} className="h-10" />;
                          const iso = formatIsoDate(calYear, calMonth, day);
                          const isPast = iso < todayIso;
                          const isSelected = eventDate === iso;
                          return (
                            <button
                              key={iso}
                              type="button"
                              disabled={isPast}
                              onClick={() => {
                                setEventDate(iso);
                                setErrorMsg('');
                              }}
                              aria-label={`Select ${iso}`}
                              aria-pressed={isSelected}
                              className={`h-10 text-sm tabular-nums transition-colors ${
                                isPast
                                  ? 'text-[#6B6B6B]/30 cursor-not-allowed'
                                  : isSelected
                                    ? 'bg-[#B8963E] text-[#0A0A0A] font-semibold cursor-pointer'
                                    : 'hover:bg-[#F6F4EF] text-[#0A0A0A] cursor-pointer'
                              }`}
                            >
                              {day}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Direct Date Input & ICS Save */}
                    <div className="lg:col-span-5 space-y-5 bg-[#F6F4EF] border border-[#E5E2DA] p-6">
                      <div>
                        <label
                          htmlFor="planner-date-input"
                          className="block text-xs font-medium tracking-[0.16em] uppercase text-[#6B6B6B] mb-2"
                        >
                          {t.steps[1]}
                        </label>
                        <div className="relative">
                          <input
                            id="planner-date-input"
                            type="date"
                            min={todayIso}
                            value={eventDate}
                            onChange={(e) => {
                              setEventDate(e.target.value);
                              setErrorMsg('');
                            }}
                            className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none text-sm text-[#0A0A0A] tabular-nums"
                          />
                        </div>
                      </div>

                      {eventDate && (
                        <div className="pt-4 border-t border-[#E5E2DA]">
                          <p className="text-xs text-[#6B6B6B] mb-3 flex items-center gap-2">
                            <CalendarIcon className="w-4 h-4 text-[#B8963E]" />
                            <span className="tabular-nums font-medium text-[#0A0A0A]">
                              {eventDate}
                            </span>
                          </p>
                          <button
                            type="button"
                            onClick={handleSaveCalendarDate}
                            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 border border-[#0A0A0A] bg-[#FFFFFF] text-[#0A0A0A] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors cursor-pointer min-h-[44px]"
                          >
                            <Download className="w-4 h-4" />
                            <span>{t.saveDate}</span>
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3 — GUEST COUNT */}
              {step === 3 && (
                <div>
                  <h3
                    className={`font-editorial text-2xl sm:text-3xl text-[#0A0A0A] mb-6 ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {t.step3Title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
                    {t.guestCounts.map((opt) => {
                      const selected = guestCount === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => {
                            setGuestCount(opt.id);
                            setErrorMsg('');
                          }}
                          aria-pressed={selected}
                          className={`p-5 text-start border transition-all duration-200 cursor-pointer flex items-center justify-between gap-2 min-h-[60px] ${
                            selected
                              ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#B8963E]'
                              : 'bg-[#FFFFFF] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                          }`}
                        >
                          <span
                            className={`text-sm font-medium tabular-nums ${
                              language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                            }`}
                          >
                            {language === 'ur' ? opt.ur : opt.en}
                          </span>
                          {selected && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" />}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 4 — EVENT STYLE (Visual Selection Cards) */}
              {step === 4 && (
                <div>
                  <h3
                    className={`font-editorial text-2xl sm:text-3xl text-[#0A0A0A] mb-6 ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {t.step4Title}
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                    {t.styles.map((style) => {
                      const selected = eventStyle === style.id;
                      return (
                        <button
                          key={style.id}
                          type="button"
                          onClick={() => {
                            setEventStyle(style.id);
                            setErrorMsg('');
                          }}
                          aria-pressed={selected}
                          className={`group text-start border transition-all duration-200 overflow-hidden cursor-pointer flex flex-col ${
                            selected
                              ? 'bg-[#0A0A0A] text-[#FAF8F3] border-[#B8963E] ring-1 ring-[#B8963E]'
                              : 'bg-[#FFFFFF] text-[#0A0A0A] border-[#E5E2DA] hover:border-[#B8963E]'
                          }`}
                        >
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F6F4EF]">
                            <ResilientImage
                              src={STYLE_IMAGES[style.id] || GENERATED_IMAGES.royalStage}
                              alt={style.en}
                              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                            />
                          </div>
                          <div className="p-5 flex-1 flex flex-col justify-between w-full">
                            <div>
                              <div className="flex items-center justify-between gap-2">
                                <span
                                  className={`font-editorial text-lg font-medium ${
                                    language === 'ur' ? 'font-urdu leading-[1.8]' : ''
                                  }`}
                                >
                                  {language === 'ur' ? style.ur : style.en}
                                </span>
                                {selected && <Check className="w-4 h-4 text-[#D4B45C] shrink-0" />}
                              </div>
                              <p
                                className={`mt-2 text-xs leading-relaxed ${
                                  selected ? 'text-[#FAF8F3]/80' : 'text-[#6B6B6B]'
                                } ${language === 'ur' ? 'font-urdu leading-[1.9]' : ''}`}
                              >
                                {language === 'ur' ? style.descUr : style.descEn}
                              </p>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* STEP 5 — CONTACT DETAILS & SUBMISSION */}
              {step === 5 && (
                <form onSubmit={handleWhatsAppSubmit} noValidate>
                  <h3
                    className={`font-editorial text-2xl sm:text-3xl text-[#0A0A0A] mb-6 ${
                      language === 'ur' ? 'font-urdu leading-[1.9]' : ''
                    }`}
                  >
                    {t.step5Title}
                  </h3>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    <div className="lg:col-span-7 space-y-4">
                      <div>
                        <label
                          htmlFor="planner-fullname"
                          className="block text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5"
                        >
                          {t.fullNameLabel} *
                        </label>
                        <input
                          id="planner-fullname"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder={t.fullNamePlaceholder}
                          className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none text-sm text-[#0A0A0A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-phone"
                          className="block text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5"
                        >
                          {t.phoneLabel} *
                        </label>
                        <input
                          id="planner-phone"
                          type="tel"
                          required
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          placeholder={t.phonePlaceholder}
                          className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none text-sm text-[#0A0A0A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-location"
                          className="block text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5"
                        >
                          {t.locationLabel}
                        </label>
                        <input
                          id="planner-location"
                          type="text"
                          value={location}
                          onChange={(e) => setLocation(e.target.value)}
                          placeholder={t.locationPlaceholder}
                          className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none text-sm text-[#0A0A0A]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="planner-notes"
                          className="block text-xs font-medium tracking-[0.14em] uppercase text-[#6B6B6B] mb-1.5"
                        >
                          {t.notesLabel}
                        </label>
                        <textarea
                          id="planner-notes"
                          rows={3}
                          value={notes}
                          onChange={(e) => setNotes(e.target.value)}
                          placeholder={t.notesPlaceholder}
                          className="w-full px-4 py-3 bg-[#FFFFFF] border border-[#E5E2DA] focus:border-[#B8963E] focus:outline-none text-sm text-[#0A0A0A]"
                        />
                      </div>
                    </div>

                    {/* Brief Summary & Actions */}
                    <div className="lg:col-span-5 bg-[#F6F4EF] border border-[#E5E2DA] p-6 flex flex-col justify-between">
                      <div>
                        <h4 className="font-editorial text-lg font-medium text-[#0A0A0A] pb-3 border-b border-[#E5E2DA]">
                          {t.summaryTitle}
                        </h4>
                        <dl className="mt-4 space-y-3 text-sm">
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#6B6B6B]">{t.steps[0]}</dt>
                            <dd className="font-medium text-[#0A0A0A] text-end">{eventType}</dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#6B6B6B]">{t.steps[1]}</dt>
                            <dd className="font-medium text-[#0A0A0A] tabular-nums text-end">
                              {eventDate}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#6B6B6B]">{t.steps[2]}</dt>
                            <dd className="font-medium text-[#0A0A0A] tabular-nums text-end">
                              {guestCount}
                            </dd>
                          </div>
                          <div className="flex justify-between gap-4">
                            <dt className="text-[#6B6B6B]">{t.steps[3]}</dt>
                            <dd className="font-medium text-[#0A0A0A] text-end">{eventStyle}</dd>
                          </div>
                        </dl>
                      </div>

                      <div className="mt-6 pt-5 border-t border-[#E5E2DA] space-y-3">
                        <button
                          type="submit"
                          className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 bg-[#B8963E] text-[#0A0A0A] text-xs sm:text-sm font-semibold tracking-[0.12em] uppercase hover:bg-[#D4B45C] transition-colors cursor-pointer min-h-[48px]"
                        >
                          <WhatsAppIcon className="w-4 h-4" />
                          <span>{t.sendWhatsApp}</span>
                        </button>

                        <button
                          type="button"
                          onClick={handleSaveCalendarDate}
                          className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 border border-[#0A0A0A] text-[#0A0A0A] bg-[#FFFFFF] text-xs font-medium tracking-[0.12em] uppercase hover:bg-[#0A0A0A] hover:text-[#FAF8F3] transition-colors cursor-pointer min-h-[44px]"
                        >
                          <Download className="w-4 h-4" />
                          <span>{t.saveDate}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </motion.div>
          </AnimatePresence>

          {/* Validation Error or Saved Toast */}
          {errorMsg && (
            <p role="alert" className="mt-5 text-sm font-medium text-[#991B1B]">
              {errorMsg}
            </p>
          )}
          {icsToast && (
            <p role="status" className="mt-5 text-sm font-medium text-[#0A0A0A] bg-[#B8963E]/15 px-4 py-2.5 border border-[#B8963E]/40">
              {t.savedDateToast}
            </p>
          )}

          {/* Footer Navigation Controls */}
          <div className="mt-8 pt-6 border-t border-[#E5E2DA] flex items-center justify-between gap-4">
            <button
              type="button"
              onClick={handlePrev}
              disabled={step === 1}
              className={`inline-flex items-center gap-2 px-5 py-2.5 border text-xs font-medium tracking-[0.14em] uppercase transition-colors min-h-[44px] ${
                step === 1
                  ? 'border-[#E5E2DA] text-[#6B6B6B]/40 cursor-not-allowed'
                  : 'border-[#0A0A0A] text-[#0A0A0A] hover:bg-[#0A0A0A] hover:text-[#FAF8F3] cursor-pointer'
              }`}
            >
              <span>{t.prevBtn}</span>
            </button>

            {step < 5 && (
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex items-center gap-2 px-7 py-2.5 bg-[#0A0A0A] text-[#FAF8F3] text-xs font-medium tracking-[0.14em] uppercase hover:bg-[#B8963E] hover:text-[#0A0A0A] transition-colors cursor-pointer min-h-[44px]"
              >
                <span>{t.nextBtn}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
