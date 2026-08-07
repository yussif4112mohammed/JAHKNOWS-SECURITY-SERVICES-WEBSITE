"use client";

import { useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight, ZoomIn } from "lucide-react";
import { SectionHeader } from "@/components/shared/SectionHeader";
import { cn } from "@/lib/utils";

const GALLERY_ITEMS = [
  {
    src: "/gallery/cctv-office.jpg",
    alt: "Professional CCTV installation in a modern office building",
    category: "CCTV",
    caption: "Office CCTV Installation",
  },
  {
    src: "/gallery/control-room.jpg",
    alt: "Security control room with multiple surveillance monitors",
    category: "Control Room",
    caption: "Security Control Room",
  },
  {
    src: "/gallery/electric-fence.jpg",
    alt: "Electric perimeter fence installation for a warehouse",
    category: "Electric Fence",
    caption: "Electric Perimeter Fence",
  },
  {
    src: "/gallery/access-control.jpg",
    alt: "Biometric access control system installation",
    category: "Access Control",
    caption: "Biometric Access Control",
  },
  {
    src: "/gallery/network-rack.jpg",
    alt: "Professional network rack and server installation",
    category: "Networking",
    caption: "Network Infrastructure",
  },
  {
    src: "/gallery/home-security.jpg",
    alt: "Smart home security system with CCTV cameras",
    category: "CCTV",
    caption: "Residential Security",
  },
  {
    src: "/gallery/commercial-cctv.jpg",
    alt: "CCTV cameras installed on a commercial building exterior",
    category: "CCTV",
    caption: "Commercial Building Cameras",
  },
  {
    src: "/gallery/cabling.jpg",
    alt: "Professional structured cabling and network installation",
    category: "Networking",
    caption: "Structured Cabling",
  },
];

const CATEGORIES = ["All", "CCTV", "Control Room", "Electric Fence", "Access Control", "Networking"];

// Use our hero image as placeholder for gallery
const PLACEHOLDER = "/hero-bg.jpg";

export function GallerySection() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeCategory === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === activeCategory);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const prevItem = () =>
    setLightboxIndex((i) => (i !== null ? (i - 1 + filtered.length) % filtered.length : null));
  const nextItem = () =>
    setLightboxIndex((i) => (i !== null ? (i + 1) % filtered.length : null));

  return (
    <section
      className="section-py bg-white"
      aria-labelledby="gallery-heading"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          label="Our Work"
          title="Gallery of "
          highlight="Installations"
          description="A sample of our professional security installations across Ghana."
        />

        <h2 id="gallery-heading" className="sr-only">Gallery of Our Work</h2>

        {/* Category Filter */}
        <div
          className="flex flex-wrap gap-2 justify-center mb-10"
          role="tablist"
          aria-label="Gallery filter"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              role="tab"
              aria-selected={activeCategory === cat}
              className={cn(
                "px-5 py-2.5 rounded-full text-sm font-semibold transition-all duration-200 border font-heading",
                activeCategory === cat 
                  ? "bg-brand text-white border-brand shadow-sm" 
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:border-blue-200 hover:bg-blue-50"
              )}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((item, i) => (
            <button
              key={`${item.src}-${i}`}
              className="gallery-item rounded-xl"
              onClick={() => openLightbox(i)}
              aria-label={`View: ${item.caption}`}
            >
              <Image
                src={PLACEHOLDER}
                alt={item.alt}
                fill
                className="object-cover img-corporate-filter"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
                loading="lazy"
              />
              <div className="gallery-overlay bg-blue-900/80">
                <div className="flex items-center gap-2 w-full">
                  <ZoomIn className="w-5 h-5 text-white" aria-hidden="true" />
                  <span className="text-sm font-semibold text-white font-heading">
                    {item.caption}
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="lightbox-backdrop bg-slate-900/95"
          onClick={closeLightbox}
          role="dialog"
          aria-modal="true"
          aria-label={`Gallery image: ${filtered[lightboxIndex].caption}`}
        >
          <div
            className="relative max-w-5xl w-full max-h-full"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close */}
            <button
              className="absolute top-4 right-4 z-10 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 bg-black/50 text-white hover:bg-brand border border-white/20"
              onClick={closeLightbox}
              aria-label="Close gallery"
            >
              <X className="w-6 h-6" aria-hidden="true" />
            </button>

            {/* Image */}
            <div
              className="relative rounded-2xl overflow-hidden shadow-2xl"
              style={{ aspectRatio: "16/9" }}
            >
              <Image
                src={PLACEHOLDER}
                alt={filtered[lightboxIndex].alt}
                fill
                className="object-cover img-corporate-filter"
                sizes="100vw"
                priority
              />
            </div>

            {/* Caption */}
            <p className="text-center mt-6 text-base font-semibold text-white font-heading">
              {filtered[lightboxIndex].caption} <span className="text-slate-400 font-body font-normal ml-2">— {filtered[lightboxIndex].category}</span>
            </p>

            {/* Prev/Next */}
            <button
              className="absolute left-4 sm:-left-12 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center bg-black/50 text-white hover:bg-brand border border-white/20 transition-colors"
              onClick={prevItem}
              aria-label="Previous image"
            >
              <ChevronLeft className="w-6 h-6" aria-hidden="true" />
            </button>
            <button
              className="absolute right-4 sm:-right-12 top-1/2 -translate-y-1/2 w-12 h-12 rounded-full flex items-center justify-center bg-black/50 text-white hover:bg-brand border border-white/20 transition-colors"
              onClick={nextItem}
              aria-label="Next image"
            >
              <ChevronRight className="w-6 h-6" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
