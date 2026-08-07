import {
  Home, GraduationCap, Hospital, Hotel, Church, Landmark,
  ShoppingBag, Warehouse, Factory, HardHat, Building2, Briefcase,
} from "lucide-react";
import { INDUSTRIES } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Home, GraduationCap, Hospital, Hotel, Church, Landmark,
  ShoppingBag, Warehouse, Factory, HardHat, Building2, Briefcase,
};

export function IndustriesSection() {
  return (
    <section
      className="section-py"
      style={{ background: "var(--color-bg)" }}
      aria-labelledby="industries-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Industries We Serve"
          title="Security Solutions for "
          highlight="Every Sector"
          description="We design and deploy security systems tailored to the unique needs of each environment — from private homes to government institutions."
        />

        <h2 id="industries-heading" className="sr-only">
          Industries We Serve
        </h2>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {INDUSTRIES.map((industry) => {
            const Icon = ICON_MAP[industry.icon] || Building2;
            return (
              <div
                key={industry.title}
                className="industry-card group"
                aria-label={industry.title}
              >
                <div className="industry-icon-wrap" aria-hidden="true">
                  <Icon className="w-6 h-6" aria-hidden />
                </div>
                <h3
                  className="text-sm font-semibold mb-1 leading-tight text-slate-900 font-heading"
                >
                  {industry.title}
                </h3>
                <p className="text-xs leading-relaxed hidden sm:block text-slate-600">
                  {industry.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <p className="text-center mt-10 text-sm text-slate-500">
          Don't see your sector?{" "}
          <a href="/contact" className="underline text-brand hover:text-blue-800 transition-colors">
            Contact us
          </a>{" "}
          — we serve all industries.
        </p>
      </div>
    </section>
  );
}
