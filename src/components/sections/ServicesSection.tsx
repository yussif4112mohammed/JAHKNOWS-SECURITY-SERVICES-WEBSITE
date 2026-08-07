import Link from "next/link";
import {
  Camera, Wrench, Smartphone, Wifi, Bell, Zap, KeyRound, Fingerprint,
  Video, Network, Signal, Home, Monitor, Server, ShieldCheck, ClipboardList,
  ChevronRight,
} from "lucide-react";
import { SERVICES } from "@/lib/constants";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { StaggerContainer, StaggerItem, FadeIn } from "@/components/shared/FadeIn";

const ICON_MAP: Record<string, React.ComponentType<{ className?: string; "aria-hidden"?: boolean }>> = {
  Camera, Wrench, Smartphone, Wifi, Bell, Zap, KeyRound, Fingerprint,
  Video, Network, Signal, Home, Monitor, Server, ShieldCheck, ClipboardList,
};

export function ServicesSection() {
  return (
    <section
      className="section-py"
      style={{ background: "var(--color-bg)" }}
      aria-labelledby="services-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="What We Do"
          title="Comprehensive Security "
          highlight="Solutions"
          description="From basic camera installation to full enterprise security ecosystems — we have the expertise and equipment to protect what matters most to you."
        />

        <div
          id="services-heading"
          className="sr-only"
        >
          Our Services
        </div>

        {/* Horizontal scroll container on mobile, wraps on large screens or stays horizontal. Let's make it horizontally scrollable everywhere to save space as requested! */}
        <StaggerContainer className="flex overflow-x-auto snap-x snap-mandatory gap-5 pb-8 -mx-4 px-4 sm:mx-0 sm:px-0 hide-scrollbar scroll-smooth">
          {SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Camera;
            return (
              <StaggerItem key={service.id} className="min-w-[280px] sm:min-w-[320px] max-w-[320px] shrink-0 snap-start">
                <article
                  id={service.id}
                  className="service-card group h-full"
                  aria-label={service.title}
                >
                <div className="service-icon-wrap" aria-hidden="true">
                  <Icon className="w-6 h-6" aria-hidden />
                </div>

                <h3
                  className="text-lg font-semibold mb-3 leading-tight font-heading text-slate-900"
                >
                  {service.title}
                </h3>

                <p
                  className="text-sm leading-relaxed flex-1 mb-5 text-slate-600"
                >
                  {service.description}
                </p>

                <Link
                  href={`/services#${service.id}`}
                  className="btn-ghost mt-auto text-sm self-start px-0 gap-1.5 group-hover:text-blue-300"
                  aria-label={`Learn more about ${service.title}`}
                >
                  Learn More
                  <ChevronRight
                    className="w-4 h-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Bottom CTA */}
        <FadeIn delay={0.4}>
          <div className="mt-6 text-center">
            <p className="mb-4 text-base" style={{ color: "#64748B" }}>
              Not sure what you need? Let our experts guide you.
            </p>
            <Link href="/quote" className="btn-primary px-8 py-4">
              <span>Get a Free Consultation</span>
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
