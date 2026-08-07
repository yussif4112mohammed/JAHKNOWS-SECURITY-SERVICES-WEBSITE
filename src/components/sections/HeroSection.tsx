"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Phone,
  Shield,
  ChevronRight,
  MessageCircle,
  Star,
  Clock,
  MapPin,
} from "lucide-react";
import { COMPANY } from "@/lib/constants";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/FadeIn";

const TRUST_BADGES = [
  { icon: Shield, label: "Professional Installation" },
  { icon: Clock, label: "Rapid Response Time" },
  { icon: MapPin, label: "Free Site Inspection" },
  { icon: Star, label: "Dedicated Support" },
];

const HERO_STATS = [
  { value: "100%", label: "Satisfaction Guarantee" },
  { value: "Expert", label: "Local Technicians" },
  { value: "Premium", label: "Quality Equipment" },
  { value: "24/7", label: "On-Call Support" },
];

export function HeroSection() {
  return (
    <section
      className="relative bg-primary pt-24 pb-20 lg:pt-32 lg:pb-28 overflow-hidden"
      aria-label="Hero — JAH Security Solutions"
    >
      {/* Background with Duotone Corporate Filter */}
      <div className="absolute inset-0 z-0" aria-hidden="true">
        <Image
          src="/hero-bg.jpg"
          alt=""
          fill
          priority
          className="object-cover img-corporate-filter"
          sizes="100vw"
        />
        {/* High-Contrast Navy Gradient Overlay (OKLCH) */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, oklch(0.21 0.04 260 / 1) 0%, oklch(0.21 0.04 260 / 0.95) 50%, oklch(0.21 0.04 260 / 0.4) 100%)",
          }}
        />
      </div>

      {/* Content Container - Asymmetrical Left-aligned */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <StaggerContainer className="max-w-3xl">
          {/* Label */}
          <StaggerItem>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-6 tracking-widest uppercase bg-accent/20 text-accent border border-accent/30">
              <Shield className="w-3.5 h-3.5" aria-hidden="true" />
              Trusted Security Partner in Ghana
            </div>
          </StaggerItem>

          {/* Headline */}
          <StaggerItem>
            <h1 className="font-bold mb-6 leading-[1.1] text-white font-heading">
              Securing{" "}
              <span className="text-accent block mt-2">
                What Matters Most
              </span>
            </h1>
          </StaggerItem>

          {/* Subheadline */}
          <StaggerItem>
            <p className="text-lg sm:text-xl mb-10 leading-relaxed text-slate-300 max-w-2xl">
              Professional CCTV Installation, Smart Security Systems, Access Control, Networking,
              and IT Solutions across Greater Accra and beyond — delivered by certified local experts.
            </p>
          </StaggerItem>

          {/* CTAs */}
          <StaggerItem>
            <div className="flex flex-wrap items-center gap-4 mb-12">
            <Link href="/quote" className="btn-primary text-base px-8 py-4 shadow-sm hover:shadow-md">
              <span>Request a Free Quote</span>
              <ChevronRight className="w-5 h-5" aria-hidden="true" />
            </Link>
            <a
              href={`tel:${COMPANY.phones.ghana[0]}`}
              className="btn-outline text-base px-8 py-4 bg-primary-light border-primary-light text-white hover:bg-surface hover:text-primary"
            >
              <Phone className="w-5 h-5" aria-hidden="true" />
              <span>Call Now</span>
            </a>
            <a
              href={COMPANY.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp text-base px-6 py-4 shadow-sm hover:shadow-md"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
          </StaggerItem>

          {/* Trust Badges */}
          <StaggerItem>
            <div className="flex flex-wrap gap-4">
              {TRUST_BADGES.map(({ icon: Icon, label }) => (
                <div key={label} className="flex items-center gap-2 text-white bg-primary-light border border-primary-light px-3 py-1.5 rounded-md text-sm font-bold shadow-sm">
                  <Icon className="w-4 h-4 text-accent" aria-hidden="true" />
                  {label}
                </div>
              ))}
            </div>
          </StaggerItem>
        </StaggerContainer>

        {/* Stats Row - Grounded Design */}
        <FadeIn delay={0.6}>
          <div className="mt-20 pt-10 border-t border-primary-light grid grid-cols-2 sm:grid-cols-4 gap-8">
            {HERO_STATS.map(({ value, label }) => (
              <div key={label} className="text-left border-l-2 border-accent pl-4">
                <p className="text-3xl sm:text-4xl font-bold mb-1 text-white font-heading">
                  {value}
                </p>
                <p className="text-sm font-medium text-slate-400 uppercase tracking-wide">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
