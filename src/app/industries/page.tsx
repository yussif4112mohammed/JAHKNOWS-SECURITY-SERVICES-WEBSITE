import type { Metadata } from "next";
import { IndustriesSection } from "@/components/sections/IndustriesSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Industries We Serve",
  description:
    "Tailored security solutions for homes, schools, hospitals, hotels, banks, retail, and construction sites in Ghana.",
};

export default function IndustriesPage() {
  return (
    <>
      <section
        className="relative pt-36 pb-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="section-label">Sectors We Protect</span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight text-slate-900 font-heading"
            >
              Industries We{" "}
              <span className="text-brand">Serve</span>
            </h1>
            <p className="text-xl leading-relaxed text-slate-600">
              Different environments have different security challenges. We design custom solutions tailored to the unique risks of your industry.
            </p>
          </div>
        </div>
      </section>

      <IndustriesSection />
      
      <FinalCTA />
    </>
  );
}
