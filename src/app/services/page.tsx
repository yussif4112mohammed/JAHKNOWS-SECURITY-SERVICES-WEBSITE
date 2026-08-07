import type { Metadata } from "next";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Our Services",
  description:
    "Comprehensive security solutions including CCTV installation, access control, electric fencing, alarm systems, and IT networking across Ghana.",
};

export default function ServicesPage() {
  return (
    <>
      <section
        className="relative pt-36 pb-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="section-label">Our Services</span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight text-slate-900 font-heading"
            >
              Comprehensive{" "}
              <span className="text-brand">Security Solutions</span>
            </h1>
            <p className="text-xl leading-relaxed text-slate-600">
              From residential alarm systems to enterprise-grade access control and surveillance networks, we have the expertise to protect what matters most.
            </p>
          </div>
        </div>
      </section>

      {/* We reuse the ServicesSection component we already built */}
      <ServicesSection />
      
      <FinalCTA />
    </>
  );
}
