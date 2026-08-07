import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CheckCircle, Shield, Award, Users, Target, Eye, Heart, ChevronRight, Clock, MapPin, Handshake } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/FadeIn";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about JAH Security Solutions — a professional security company based in Accra, Ghana, with 8+ years of experience installing CCTV, access control, and security systems.",
};

const STATS: { value?: string, end?: number, suffix?: string, label: string }[] = [
  { end: 100, suffix: "%", label: "Satisfaction Guarantee" },
  { value: "Expert", label: "Security Professionals" },
  { end: 24, suffix: "/7", label: "On-Call Support" },
  { value: "Ghana", label: "Nationwide Service" },
];

const VALUES = [
  {
    icon: Shield,
    title: "Integrity",
    description: "We are honest, transparent, and accountable in every interaction — with clients, suppliers, and each other.",
  },
  {
    icon: Award,
    title: "Excellence",
    description: "We hold ourselves to the highest standards of workmanship. Every installation is executed with precision and care.",
  },
  {
    icon: Heart,
    title: "Client-First",
    description: "Your security and satisfaction drive every decision we make. We listen, advise, and deliver — on time, every time.",
  },
  {
    icon: Target,
    title: "Innovation",
    description: "We stay current with the latest security technologies to ensure our clients always receive modern, future-proof solutions.",
  },
];

export default function AboutPage() {
  return (
    <>
      {/* Page Hero */}
      <section
        className="relative pt-36 pb-20 bg-primary border-b border-border"
        aria-labelledby="about-page-heading"
      >
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-32 pb-24">
          <StaggerContainer>
            <StaggerItem>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-6 tracking-widest uppercase bg-accent/20 text-accent border border-accent/30">
                Who We Are
              </span>
            </StaggerItem>
            <StaggerItem>
              <h1
                id="about-page-heading"
                className="font-bold mt-4 mb-6 leading-tight text-white font-heading"
              >
                Ghana's Trusted{" "}
                <span className="text-accent">
                  Security Partner
                </span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="text-lg sm:text-xl text-slate-300 max-w-2xl mx-auto leading-relaxed">
                We deliver modern, intelligent security solutions to protect what matters most—your home, your business, and your peace of mind.
              </p>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Story Section */}
      <section className="section-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <StaggerContainer className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text Content */}
            <div className="order-2 lg:order-1">
              <StaggerItem>
                <span className="section-label">Our Story</span>
              </StaggerItem>
              <StaggerItem>
                <h2
                  className="font-bold mt-4 mb-6 leading-tight text-primary font-heading"
                >
                  Built on Trust, Driven by Excellence
                </h2>
              </StaggerItem>
              <StaggerItem>
                <p className="text-lg text-slate-600 mb-6 leading-relaxed">
                  Founded with a vision to revolutionize the security landscape in Ghana, JAH Security Solutions has grown from a specialized CCTV installer into a comprehensive security integration firm.
                </p>
              </StaggerItem>
              <StaggerItem>
                <p className="text-base text-slate-600 mb-6 leading-relaxed">
                  We recognized early on that security is not just about cameras and alarms; it's about integration, reliability, and most importantly, response. Today, we design and implement robust systems that deter threats and provide actionable intelligence.
                </p>
              </StaggerItem>
            </div>

            {/* Image */}
            <div className="order-1 lg:order-2">
              <StaggerItem>
                <div className="relative rounded-2xl overflow-hidden shadow-md border border-slate-100" style={{ aspectRatio: "4/3" }}>
                  <Image
                    src="/about-team.jpg"
                    alt="JAH Security professionals reviewing a system installation"
                    fill
                    className="object-cover img-corporate-filter"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                  />
                  <div
                    className="absolute inset-0 duotone-blue"
                    aria-hidden="true"
                  />
                </div>
              </StaggerItem>
            </div>
          </StaggerContainer>

          {/* Stats */}
          <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6">
            {STATS.map(({ end, suffix, label, value }) => (
              <div key={label} className="bento-card p-6 text-center">
                <p className="text-4xl lg:text-3xl xl:text-4xl font-bold mb-2 text-primary font-heading">
                  {end !== undefined ? <AnimatedCounter end={end} suffix={suffix} /> : value}
                </p>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-py bg-slate-50" aria-labelledby="mission-vision-heading">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 id="mission-vision-heading" className="sr-only">Mission and Vision</h2>
          
          <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Mission */}
            <StaggerItem>
              <div className="p-10 rounded-2xl bg-white border border-border shadow-sm h-full hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-accent/10 text-accent">
                  <Target className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-bold mb-3 text-primary font-heading">
                  Our Mission
                </h3>
                <p className="leading-relaxed text-slate-600">
                  To provide state-of-the-art, reliable security solutions that empower our clients to live and operate safely. We are dedicated to uncompromising quality, continuous innovation, and exceptional customer service.
                </p>
              </div>
            </StaggerItem>

            {/* Vision */}
            <StaggerItem>
              <div className="p-10 rounded-2xl bg-white border border-border shadow-sm h-full hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 bg-accent/10 text-accent">
                  <Eye className="w-6 h-6" aria-hidden="true" />
                </div>
                <h3 className="font-bold mb-3 text-primary font-heading">
                  Our Vision
                </h3>
                <p className="leading-relaxed text-slate-600">
                  To be the leading security integration company in West Africa, recognized for setting the industry standard in technological excellence, ethical practices, and unshakeable dependability.
                </p>
              </div>
            </StaggerItem>
          </StaggerContainer>
        </div>
      </section>

      {/* Values */}
      <section className="section-py bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader
            label="Core Values"
            title="What We Stand For"
            description="These values are not just words — they define every decision we make."
          />
          <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map(({ icon: Icon, title, description }) => (
              <StaggerItem key={title}>
                <div className="bento-card p-8 h-full border-t-4 border-t-accent">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4 bg-bg text-accent border border-border">
                    <Icon className="w-5 h-5" aria-hidden />
                  </div>
                  <h3 className="font-bold mb-2 text-primary font-heading">
                    {title}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
