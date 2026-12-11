import React, { useCallback, useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { GENERATED_IMAGES } from '../config/businessConfig';
import { Language, Translations } from '../i18n/translations';
import { ResilientImage } from './ResilientImage';

interface BeforeAfterSliderProps {
  t: Translations['transformation'];
  language: Language;
}

export const BeforeAfterSlider: React.FC<BeforeAfterSliderProps> = ({ t, language }) => {
  const [position, setPosition] = useState(50);
  const containerRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef(false);

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setPosition(Math.max(4, Math.min(96, pct)));
  }, []);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    e.currentTarget.setPointerCapture(e.pointerId);
    updateFromClientX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    updateFromClientX(e.clientX);
  };

  const onPointerUp = () => {
    draggingRef.current = false;
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setPosition((p) => Math.max(4, p - 4));
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      setPosition((p) => Math.min(96, p + 4));
    }
  };

  return (
    <section
      id="transformation"
      className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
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

        {/* Comparison Slider Container */}
        <div className="mt-12 p-3 sm:p-4 bg-[#FFFFFF] border border-[#E5E2DA]">
          <div
            ref={containerRef}
            role="slider"
            tabIndex={0}
            aria-label="Before and after venue transformation slider"
            aria-valuemin={4}
            aria-valuemax={96}
            aria-valuenow={Math.round(position)}
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={onPointerUp}
            onPointerCancel={onPointerUp}
            onKeyDown={onKeyDown}
            className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden select-none touch-pan-y cursor-ew-resize bg-[#0A0A0A]"
          >
            {/* Right Side: Decorated & Styled Venue */}
            <ResilientImage
              src={GENERATED_IMAGES.venueAfter}
              alt="Grand banquet hall transformed with ivory floral archways, gold candelabras, and warm lighting"
              className="absolute inset-0 w-full h-full object-cover pointer-events-none"
            />

            {/* Left Side: Empty / Unadorned Venue clipped cleanly via clip-path */}
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
            >
              <ResilientImage
                src={GENERATED_IMAGES.venueBefore}
                alt="Empty grand banquet hall prior to event styling"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Labels */}
            <span className="absolute top-4 left-4 px-3 py-1.5 bg-[#0A0A0A]/80 text-[#FAF8F3] text-xs font-medium tracking-[0.14em] uppercase pointer-events-none">
              {t.beforeLabel}
            </span>
            <span className="absolute top-4 right-4 px-3 py-1.5 bg-[#B8963E] text-[#0A0A0A] text-xs font-medium tracking-[0.14em] uppercase pointer-events-none">
              {t.afterLabel}
            </span>

            {/* Vertical Divider & Gold Handle */}
            <div
              aria-hidden="true"
              style={{ left: `${position}%` }}
              className="absolute top-0 bottom-0 -translate-x-1/2 w-[2px] bg-[#FAF8F3] shadow-[0_0_14px_rgba(10,10,10,0.6)] pointer-events-none flex items-center justify-center"
            >
              <div className="w-11 h-11 rounded-full bg-[#B8963E] border-2 border-[#FAF8F3] text-[#0A0A0A] shadow-lg flex items-center justify-center">
                <MoveHorizontal className="w-5 h-5" />
              </div>
            </div>
          </div>

          <p className="mt-3 text-center text-xs text-[#6B6B6B] tracking-wide">
            {t.dragHint}
          </p>
        </div>
      </div>
    </section>
  );
};
