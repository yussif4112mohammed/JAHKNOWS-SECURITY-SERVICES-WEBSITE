import type { Metadata } from "next";
import { GallerySection } from "@/components/sections/GallerySection";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Gallery of Work",
  description:
    "View our portfolio of professional security installations, including CCTV, electric fencing, access control, and IT networking projects across Ghana.",
};

export default function GalleryPage() {
  return (
    <>
      <section
        className="relative pt-36 pb-20 bg-slate-50 border-b border-slate-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl">
            <span className="section-label">Our Work</span>
            <h1
              className="text-4xl sm:text-5xl lg:text-6xl font-bold mt-4 mb-6 leading-tight text-slate-900 font-heading"
            >
              Installation{" "}
              <span className="text-brand">Gallery</span>
            </h1>
            <p className="text-xl leading-relaxed text-slate-600">
              A showcase of our professional security system installations for residential and commercial clients.
            </p>
          </div>
        </div>
      </section>

      <GallerySection />
      
      <FinalCTA />
    </>
  );
}
