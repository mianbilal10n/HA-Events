import React from 'react';

interface HAEventsLogoProps {
  variant?: 'dark' | 'light';
  showTagline?: boolean;
  compact?: boolean;
  className?: string;
}

export const HAEventsLogo: React.FC<HAEventsLogoProps> = ({
  variant = 'dark',
  showTagline = false,
  compact = false,
  className = '',
}) => {
  const primaryText = variant === 'light' ? 'text-[#FAF8F3]' : 'text-[#0A0A0A]';
  const secondaryText = variant === 'light' ? 'text-[#D4B45C]' : 'text-[#B8963E]';

  return (
    <div className={`inline-flex items-center gap-3 shrink-0 ${className}`}>
      {/* Fine Antique-Gold Monogram Crest */}
      <svg
        viewBox="0 0 48 48"
        className={compact ? 'w-9 h-9 shrink-0' : 'w-11 h-11 shrink-0'}
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        {/* Outer octagonal architectural frame */}
        <path
          d="M24 3L39 9L45 24L39 39L24 45L9 39L3 24L9 9L24 3Z"
          stroke="#B8963E"
          strokeWidth="1"
          strokeOpacity="0.85"
        />
        <circle
          cx="24"
          cy="24"
          r="17.5"
          stroke="#B8963E"
          strokeWidth="0.65"
          strokeOpacity="0.45"
        />
        {/* Delicate floral diamond accents */}
        <path d="M24 5.5L25.3 7.5L24 9.5L22.7 7.5L24 5.5Z" fill="#B8963E" />
        <path d="M24 38.5L25.3 40.5L24 42.5L22.7 40.5L24 38.5Z" fill="#B8963E" />

        {/* Intertwined Serif H & A Monogram */}
        <path
          d="M15.5 16V32M15.5 24H23.5M23.5 16V32"
          stroke={variant === 'light' ? '#FAF8F3' : '#0A0A0A'}
          strokeWidth="1.5"
          strokeLinecap="square"
        />
        <path
          d="M24.5 32L29.5 16L34.5 32M26.4 26.5H32.6"
          stroke="#B8963E"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      {/* Wordmark */}
      <div className="flex flex-col leading-none">
        <span
          className={`font-display font-semibold tracking-[0.22em] uppercase whitespace-nowrap ${
            compact ? 'text-lg sm:text-xl' : 'text-xl sm:text-2xl'
          } ${primaryText}`}
        >
          HA <span className={secondaryText}>EVENTS</span>
        </span>
        {showTagline && (
          <span
            className={`mt-1.5 text-[10px] tracking-[0.28em] uppercase whitespace-nowrap ${
              variant === 'light' ? 'text-[#FAF8F3]/75' : 'text-[#6B6B6B]'
            }`}
          >
            PLANNING · STYLING · CELEBRATIONS
          </span>
        )}
      </div>
    </div>
  );
};
