import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import { LOCAL_BUSINESS_SCHEMA } from "@/lib/metadata";
import { COMPANY } from "@/lib/constants";

export const metadata: Metadata = {
  title: {
    default: "JAH Security Solutions — Securing What Matters Most",
    template: "%s | JAH Security Solutions",
  },
  description:
    "Professional CCTV installation, access control, alarm systems, electric fencing, networking, and IT solutions in Accra, Ghana. Free site inspection available.",
  keywords: [
    "CCTV installation Ghana",
    "security company Accra",
    "access control Ghana",
    "electric fence Ghana",
    "security solutions Accra",
    "JAH Security Solutions",
  ],
  metadataBase: new URL("https://jahsecuritysolutions.com"),
  openGraph: {
    title: "JAH Security Solutions — Securing What Matters Most",
    description:
      "Professional CCTV, access control, alarm systems, and IT solutions in Accra, Ghana.",
    siteName: "JAH Security Solutions",
    locale: "en_GH",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "JAH Security Solutions",
    description:
      "Professional security systems installation in Accra, Ghana.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(LOCAL_BUSINESS_SCHEMA),
          }}
        />
      </head>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
