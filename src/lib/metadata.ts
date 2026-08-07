import type { Metadata } from "next";
import { COMPANY } from "./constants";

const BASE_URL = "https://jahsecuritysolutions.com";

interface PageMetaOptions {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
}

export function generateMeta({
  title,
  description = "JAH Security Solutions — Professional CCTV installation, access control, alarm systems, electric fencing, and IT solutions in Accra, Ghana.",
  path = "/",
  image = "/og-image.jpg",
}: PageMetaOptions = {}): Metadata {
  const fullTitle = title
    ? `${title} | JAH Security Solutions`
    : "JAH Security Solutions — Securing What Matters Most";

  return {
    title: fullTitle,
    description,
    keywords: [
      "CCTV installation Ghana",
      "security company Accra",
      "access control Ghana",
      "electric fence installation",
      "IP camera systems Ghana",
      "alarm system installation",
      "security solutions Ghana",
      "JAH Security Solutions",
    ],
    authors: [{ name: "JAH Security Solutions" }],
    creator: "JAH Security Solutions",
    publisher: "JAH Security Solutions",
    metadataBase: new URL(BASE_URL),
    alternates: { canonical: `${BASE_URL}${path}` },
    openGraph: {
      title: fullTitle,
      description,
      url: `${BASE_URL}${path}`,
      siteName: "JAH Security Solutions",
      images: [{ url: image, width: 1200, height: 630, alt: fullTitle }],
      locale: "en_GH",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true },
    },
  };
}

export const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  name: COMPANY.name,
  description:
    "Professional CCTV installation, access control, alarm systems, electric fencing, networking, and IT solutions in Accra, Ghana.",
  url: BASE_URL,
  telephone: "+233551885527",
  email: COMPANY.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Nii Kudza Street, Vulcaniser",
    addressLocality: "Sowutuom, Accra",
    addressCountry: "GH",
  },
  geo: {
    "@type": "GeoCoordinates",
    latitude: 5.614818,
    longitude: -0.270786,
  },
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
      opens: "08:00",
      closes: "18:00",
    },
  ],
  sameAs: [],
  priceRange: "$$",
  image: `${BASE_URL}/og-image.jpg`,
  areaServed: {
    "@type": "Country",
    name: "Ghana",
  },
  serviceType: [
    "CCTV Installation",
    "Access Control",
    "Alarm Systems",
    "Electric Fence",
    "Network Installation",
    "IT Support",
  ],
};
