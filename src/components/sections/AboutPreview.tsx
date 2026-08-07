import Link from "next/link";
import Image from "next/image";
import { CheckCircle, ChevronRight, Award } from "lucide-react";
import { AnimatedCounter } from "@/components/shared/AnimatedCounter";
import { FadeIn, StaggerContainer, StaggerItem } from "@/components/shared/FadeIn";

const STATS: { value?: string, end?: number, suffix?: string, label: string }[] = [
  { end: 100, suffix: "%", label: "Satisfaction Guarantee" },
  { value: "Expert", label: "Security Professionals" },
  { end: 24, suffix: "/7", label: "On-Call Support" },
  { value: "Ghana", label: "Nationwide Service" },
];

const HIGHLIGHTS = [
  "Professional, certified local technicians",
  "Trusted by homes, schools, and hospitals across Accra",
  "Free site inspection for every new client",
  "Ongoing technical support after installation",
];

export function AboutPreview() {
  return (
    <section
      className="section-py bg-bg"
      aria-labelledby="about-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <FadeIn direction="right" delay={0.2} className="relative order-2 lg:order-1">
            <div
              className="relative rounded-2xl overflow-hidden shadow-md"
              style={{ aspectRatio: "4/3" }}
            >
              <Image
                src="/about-team.jpg"
                alt="JAH Security Solutions professional team installing CCTV systems"
                fill
                className="object-cover img-corporate-filter"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div
                className="absolute inset-0 duotone-blue"
                aria-hidden="true"
              />
            </div>

            {/* Floating Stats Card */}
            <div
              className="absolute -bottom-6 -right-4 sm:-right-8 p-6 rounded-2xl shadow-xl bg-accent text-white border border-accent-hover"
              style={{ minWidth: "160px" }}
              aria-hidden="true"
            >
              <p className="text-4xl font-bold mb-1 font-heading">
                100%
              </p>
              <p className="text-sm text-white/90 font-medium">Quality Guaranteed</p>
            </div>

            {/* Floating Badge */}
            <div
              className="absolute -top-4 -left-4 sm:-left-6 flex items-center gap-3 px-5 py-4 rounded-xl bg-surface shadow-md border border-border"
              aria-hidden="true"
            >
              <Award className="w-6 h-6 text-accent" />
              <div>
                <p className="text-sm font-bold text-slate-900 font-heading">
                  Certified
                </p>
                <p className="text-xs text-slate-500 font-medium uppercase tracking-wide">
                  Professionals
                </p>
              </div>
            </div>
          </FadeIn>

          {/* Text Side */}
          <StaggerContainer className="order-1 lg:order-2">
            <StaggerItem>
              <span className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold mb-6 tracking-widest uppercase bg-accent/10 text-accent border border-accent/20">About Us</span>
            </StaggerItem>
            
            <StaggerItem>
              <h2
                id="about-heading"
                className="font-bold mb-6 leading-[1.15] text-primary font-heading"
              >
              Ghana's Trusted{" "}
              <span className="text-accent">Security Partner</span>
            </h2>
            </StaggerItem>

            <StaggerItem>
              <p className="text-lg mb-5 leading-relaxed text-slate-600">
                JAH Security Solutions is a professional security company based in Accra, Ghana,
                delivering modern security solutions for homes, businesses, institutions, and
                organisations across the country.
              </p>
            </StaggerItem>
            <StaggerItem>
              <p className="text-base mb-8 leading-relaxed text-slate-600">
                We specialise in supplying, installing, repairing, and maintaining security systems
                — from CCTV and access control to electric fencing and IT networks — while
                providing exceptional customer service and dependable technical support.
              </p>
            </StaggerItem>

            {/* Highlights */}
            <StaggerContainer delayOrder={1} className="space-y-4 mb-10" aria-label="Company highlights">
              {HIGHLIGHTS.map((item) => (
                <StaggerItem key={item}>
                  <div className="flex items-start gap-3">
                    <CheckCircle
                      className="w-5 h-5 mt-0.5 flex-shrink-0 text-accent"
                      aria-hidden="true"
                    />
                    <span className="text-base text-slate-700 font-medium">
                      {item}
                    </span>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>

            <StaggerItem>
              <Link href="/about" className="btn-primary">
                <span>Learn More About Us</span>
                <ChevronRight className="w-5 h-5" aria-hidden="true" />
              </Link>
            </StaggerItem>
          </StaggerContainer>
        </div>

        {/* Stats Row */}
        <StaggerContainer delayOrder={2} className="mt-24 grid grid-cols-2 lg:grid-cols-4 gap-6">
          {STATS.map(({ end, suffix, label, value }) => (
            <StaggerItem key={label}>
              <div className="bento-card p-6 text-center" aria-label={value || `${end}${suffix} ${label}`}>
                <p className="text-4xl lg:text-3xl xl:text-4xl font-bold mb-2 text-primary font-heading">
                  {end !== undefined ? <AnimatedCounter end={end} suffix={suffix} /> : value}
                </p>
                <p className="text-sm font-medium text-slate-500 uppercase tracking-wide">
                  {label}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
