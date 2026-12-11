import React, { useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'lazy' | 'eager';
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  loading = 'lazy',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F6F4EF] via-[#FAF8F3] to-[#E5E2DA] border border-[#E5E2DA] p-6 text-center ${className}`}
      >
        <svg
          className="w-8 h-8 text-[#B8963E] mb-3"
          viewBox="0 0 32 32"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M16 4L26 10V22L16 28L6 22V10L16 4Z"
            stroke="currentColor"
            strokeWidth="1.2"
          />
          <circle cx="16" cy="16" r="3" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="font-display text-lg text-[#0A0A0A] italic">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
