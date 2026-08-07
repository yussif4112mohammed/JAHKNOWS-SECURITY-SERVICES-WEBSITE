import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ServicesSection } from "@/components/sections/ServicesSection";
import { ExpertiseSection } from "@/components/sections/ExpertiseSection";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";
import { GallerySection } from "@/components/sections/GallerySection";
import { FAQSection } from "@/components/sections/FAQSection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "JAH Security Solutions — Securing What Matters Most",
  description:
    "Professional CCTV installation, access control, alarm systems, electric fencing, networking, and IT solutions in Accra, Ghana. Free site inspection. Call 0551885527.",
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <ServicesSection />
      <ExpertiseSection />
      <TestimonialsSection />
      <GallerySection />
      <FAQSection />
      <FinalCTA />
    </>
  );
}
