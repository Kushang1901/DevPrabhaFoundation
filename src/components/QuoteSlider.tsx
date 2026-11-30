"use client";

import { useState, useEffect } from "react";
import { QUOTES } from "../data";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

export default function QuoteSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev < QUOTES.length - 1 ? prev + 1 : 0));
    }, 5500);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev < QUOTES.length - 1 ? prev + 1 : 0));
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : QUOTES.length - 1));
  };

  // Reversed track so advancing quotes glides smoothly from left to right
  const reversedQuotes = [...QUOTES].reverse();
  const trackOffset = (QUOTES.length - 1 - currentIndex) * 100;

  return (
    <section
      id="quotes-slider-section"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="relative py-10 sm:py-12 bg-[#143527] text-white overflow-hidden border-y border-[#0f291e]"
    >
      {/* Subtle Ambient Accent Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(245,158,11,0.08)_0%,transparent_65%)]"
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        {/* Compact Quote Badge */}
        <div className="w-11 h-11 bg-white/10 rounded-xl flex items-center justify-center mx-auto mb-4 border border-white/15 shadow-soft">
          <Quote size={20} className="text-amber-400 fill-amber-400/20 rotate-180" />
        </div>

        {/* Smooth Left-to-Right Sliding Viewport */}
        <div className="overflow-hidden">
          <div
            className="flex w-full transition-transform duration-1000"
            style={{
              transform: `translateX(-${trackOffset}%)`,
              transitionTimingFunction: "cubic-bezier(0.16, 1, 0.3, 1)",
            }}
          >
            {reversedQuotes.map((quote, revIdx) => {
              const originalIndex = QUOTES.length - 1 - revIdx;
              const isActive = currentIndex === originalIndex;
              return (
                <div
                  key={originalIndex}
                  id={`quote-slide-${originalIndex}`}
                  className={`w-full shrink-0 px-2 sm:px-6 min-h-[115px] sm:min-h-[125px] flex flex-col items-center justify-center transition-all duration-700 ${
                    isActive ? "opacity-100 scale-100" : "opacity-30 scale-95"
                  }`}
                >
                  <blockquote className="font-serif text-lg sm:text-xl md:text-2xl italic leading-relaxed text-stone-100 max-w-3xl mx-auto">
                    &ldquo;{quote.text}&rdquo;
                  </blockquote>

                  <div className="mt-3.5">
                    <h4 className="font-display font-bold text-base sm:text-lg text-amber-300 tracking-tight">
                      — {quote.author}
                    </h4>
                    {quote.role && (
                      <span className="text-[11px] uppercase tracking-widest text-stone-300/90 block mt-0.5 font-medium">
                        {quote.role}
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Compact Navigation Controls */}
        <div className="flex items-center justify-center space-x-5 mt-5 sm:mt-6">
          <button
            id="quote-prev-btn"
            onClick={handlePrev}
            className="p-2 bg-white/5 hover:bg-white/15 hover:scale-105 active:scale-95 border border-white/10 rounded-full text-white transition-all shadow cursor-pointer"
            title="Previous Quote"
            aria-label="Previous Quote"
          >
            <ChevronLeft size={18} />
          </button>

          {/* Dots Indicator */}
          <div className="flex space-x-2">
            {QUOTES.map((_, index) => (
              <button
                id={`quote-dot-${index}`}
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-500 cursor-pointer ${
                  currentIndex === index ? "w-6 bg-[#d97706]" : "w-2 bg-stone-600 hover:bg-stone-500"
                }`}
                title={`Skip to quote ${index + 1}`}
                aria-label={`Go to quote ${index + 1}`}
              />
            ))}
          </div>

          <button
            id="quote-next-btn"
            onClick={handleNext}
            className="p-2 bg-white/5 hover:bg-white/15 hover:scale-105 active:scale-95 border border-white/10 rounded-full text-white transition-all shadow cursor-pointer"
            title="Next Quote"
            aria-label="Next Quote"
          >
            <ChevronRight size={18} />
          </button>
        </div>
      </div>
    </section>
  );
}
