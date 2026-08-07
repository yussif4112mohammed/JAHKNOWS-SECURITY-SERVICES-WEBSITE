"use client";

import { useState, useEffect, useCallback } from "react";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { TESTIMONIALS } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

export function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  const next = useCallback(() => {
    setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  }, []);

  const prev = useCallback(() => {
    setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  }, []);

  useEffect(() => {
    if (!isAutoPlaying) return;
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next, isAutoPlaying]);

  const handleManualNav = (action: () => void) => {
    setIsAutoPlaying(false);
    action();
  };

  return (
    <section
      className="section-py relative overflow-hidden bg-slate-50"
      aria-labelledby="testimonials-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <SectionHeader
          label="Testimonials"
          title="What Our Clients "
          highlight="Say"
          description="Real feedback from real clients who trust JAH Security Solutions to protect what matters most to them."
        />

        <h2 id="testimonials-heading" className="sr-only">
          Client Testimonials
        </h2>

        <div
          className="max-w-4xl mx-auto min-h-[350px]"
          aria-live="polite"
          aria-atomic="true"
        >
          {/* Main Card */}
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.4, ease: "easeOut" }}
              className="bg-white p-8 sm:p-12 rounded-2xl shadow-sm border border-slate-200 mb-8 relative"
            >
              <Quote
                className="absolute top-6 left-8 w-12 h-12 opacity-10 text-brand"
                aria-hidden="true"
              />

            {/* Stars */}
            <div className="flex gap-1 mb-8 mt-4 relative z-10" aria-label={`${TESTIMONIALS[current].rating} out of 5 stars`}>
              {[...Array(TESTIMONIALS[current].rating)].map((_, i) => (
                <Star
                  key={i}
                  className="w-5 h-5 fill-current text-yellow-400"
                  aria-hidden="true"
                />
              ))}
            </div>

            <blockquote className="relative z-10">
              <p
                className="text-xl sm:text-2xl leading-relaxed mb-10 text-slate-800 font-heading italic"
              >
                "{TESTIMONIALS[current].text}"
              </p>
            </blockquote>

            <div className="flex items-center gap-4 relative z-10 border-t border-slate-100 pt-6">
              {/* Avatar */}
              <div
                className="w-14 h-14 rounded-full flex items-center justify-center flex-shrink-0 text-xl font-bold text-white bg-brand font-heading"
                aria-hidden="true"
              >
                {TESTIMONIALS[current].name.charAt(0)}
              </div>
              <div>
                <p className="font-semibold text-slate-900 font-heading text-lg">
                  {TESTIMONIALS[current].name}
                </p>
                <p className="text-sm text-slate-600 font-medium">
                  {TESTIMONIALS[current].role}, {TESTIMONIALS[current].company}
                </p>
                <p className="text-xs mt-1 text-slate-400 uppercase tracking-wider font-semibold">
                  {TESTIMONIALS[current].location}
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Controls */}
          <div className="flex items-center justify-between px-2">
            {/* Dots */}
            <div className="flex gap-2" role="tablist" aria-label="Testimonial navigation">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  role="tab"
                  aria-selected={i === current}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className="transition-all duration-300 rounded-full"
                  style={{
                    width: i === current ? "28px" : "10px",
                    height: "10px",
                    background: i === current ? "var(--color-primary)" : "#CBD5E1",
                  }}
                  onClick={() => {
                    setIsAutoPlaying(false);
                    setCurrent(i);
                  }}
                />
              ))}
            </div>

            {/* Prev / Next */}
            <div className="flex gap-3">
              <button
                onClick={() => handleManualNav(prev)}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 hover:text-brand shadow-sm"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-5 h-5" aria-hidden="true" />
              </button>
              <button
                onClick={() => handleManualNav(next)}
                className="w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-brand border border-brand text-white hover:bg-blue-800 shadow-sm"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Mini cards row */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 hidden sm:grid max-w-5xl mx-auto">
          {TESTIMONIALS.slice(0, 3).map((t, i) => (
            <button
              key={t.name}
              className={`text-left p-5 rounded-xl transition-all duration-200 cursor-pointer border ${i === current % 3 ? 'bg-blue-50 border-blue-200 shadow-sm' : 'bg-white border-slate-200 hover:border-blue-100 hover:shadow-sm'}`}
              onClick={() => {
                setIsAutoPlaying(false);
                setCurrent(i);
              }}
              aria-label={`View testimonial from ${t.name}`}
            >
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white flex-shrink-0 bg-brand font-heading"
                >
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-900 font-heading">
                    {t.name}
                  </p>
                  <p className="text-xs text-slate-500">
                    {t.company}
                  </p>
                </div>
              </div>
              <p className="text-xs leading-relaxed line-clamp-2 text-slate-600 italic">
                "{t.text}"
              </p>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
