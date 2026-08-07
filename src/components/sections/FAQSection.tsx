"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FAQS } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";

export function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      className="section-py bg-slate-50"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="FAQs"
          title="Frequently Asked "
          highlight="Questions"
          description="Answers to the most common questions from our clients."
        />

        <h2 id="faq-heading" className="sr-only">Frequently Asked Questions</h2>

        <div className="space-y-3">
          {FAQS.map((faq, i) => (
            <div
              key={i}
              className={cn("faq-item bg-white px-6 rounded-lg border border-slate-200", openIndex === i && "open border-blue-200 shadow-sm")}
            >
              <button
                className="faq-question w-full flex items-center justify-between py-5 text-left font-semibold text-slate-900 hover:text-brand transition-colors"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                <span>{faq.question}</span>
                <ChevronDown
                  className={cn(
                    "w-5 h-5 flex-shrink-0 transition-transform duration-300",
                    openIndex === i ? "text-brand rotate-180" : "text-slate-400 rotate-0"
                  )}
                  aria-hidden="true"
                />
              </button>
              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    initial="collapsed"
                    animate="open"
                    exit="collapsed"
                    variants={{
                      open: { opacity: 1, height: "auto", marginBottom: 20 },
                      collapsed: { opacity: 0, height: 0, marginBottom: 0 }
                    }}
                    transition={{ duration: 0.3, ease: [0.04, 0.62, 0.23, 0.98] }}
                    className="faq-answer text-slate-600 overflow-hidden"
                    id={`faq-answer-${i}`}
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                  >
                    {faq.answer}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>

        {/* Bottom link */}
        <div className="mt-12 text-center">
          <p className="text-sm mb-4 text-slate-500">
            Still have questions?
          </p>
          <a href="/contact" className="btn-outline inline-flex bg-white hover:bg-slate-50">
            <span>Contact Us Directly</span>
          </a>
        </div>
      </div>
    </section>
  );
}
