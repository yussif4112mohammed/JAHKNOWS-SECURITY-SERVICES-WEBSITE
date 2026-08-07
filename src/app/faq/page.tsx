import type { Metadata } from "next";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description:
    "Find answers to common questions about CCTV installation costs, installation time, remote viewing, maintenance, and free site inspections.",
};

export default function FAQPage() {
  return (
    <>
      <section
        className="relative pt-36 pb-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="section-label">Help & Support</span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight text-slate-900 font-heading"
            >
              Frequently Asked{" "}
              <span className="text-brand">Questions</span>
            </h1>
            <p className="text-xl leading-relaxed text-slate-600">
              Everything you need to know about our services, pricing, installation process, and support.
            </p>
          </div>
        </div>
      </section>

      <FAQSection />
      
      <FinalCTA />
    </>
  );
}
