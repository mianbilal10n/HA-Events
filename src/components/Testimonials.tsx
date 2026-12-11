import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../config/businessConfig';

export const Testimonials: React.FC = () => {
  const [index, setIndex] = useState(0);

  // Hide the section completely until genuine client testimonials are supplied
  if (!TESTIMONIALS || TESTIMONIALS.length === 0) {
    return null;
  }

  const current = TESTIMONIALS[index];

  return (
    <section className="bg-[#F6F4EF] py-20 sm:py-28 border-b border-[#E5E2DA]">
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 text-center">
        <p className="text-xs font-medium tracking-[0.24em] uppercase text-[#B8963E]">
          Client Reflections
        </p>

        <div className="mt-8 bg-[#FFFFFF] border border-[#E5E2DA] p-8 sm:p-12">
          <div className="flex items-center justify-center gap-1 text-[#B8963E]" aria-label={`Rated ${current.rating} out of 5`}>
            {Array.from({ length: current.rating }).map((_, i) => (
              <Star key={i} className="w-4 h-4 fill-current" />
            ))}
          </div>

          <blockquote className="mt-6 font-editorial italic text-xl sm:text-2xl text-[#0A0A0A] leading-relaxed">
            “{current.review}”
          </blockquote>

          <p className="mt-6 text-sm font-medium text-[#0A0A0A]">{current.customerName}</p>
          <p className="text-xs tracking-[0.16em] uppercase text-[#6B6B6B] mt-1">
            {current.eventType}
          </p>

          {TESTIMONIALS.length > 1 && (
            <div className="mt-8 flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length)
                }
                aria-label="Previous testimonial"
                className="w-10 h-10 border border-[#E5E2DA] hover:border-[#B8963E] flex items-center justify-center cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % TESTIMONIALS.length)}
                aria-label="Next testimonial"
                className="w-10 h-10 border border-[#E5E2DA] hover:border-[#B8963E] flex items-center justify-center cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
