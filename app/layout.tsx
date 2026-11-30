import type { Metadata } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";
import JsonLd from "@/components/seo/JsonLd";
import { eventData } from "@/data/eventData";

const cormorantGaramond = Cormorant_Garamond({
  weight: ["500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-cormorant",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "https://www.eventpointranchi.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${eventData.eventName} ${eventData.year} | ${eventData.edition}`,
    template: `%s | ${eventData.eventName} ${eventData.year}`,
  },
  description: `${eventData.organizer.name} presents ${eventData.eventName} ${eventData.year} on ${eventData.dateDisplay} at ${eventData.venueDisplay}. ${eventData.tagline}.`,
  keywords: [
    "Marriage Planner Ranchi",
    "Wedding Planner Ranchi",
    "Wedding Mandap Ranchi",
    "Wedding Catering Ranchi",
    "Event Point Ranchi",
    "Puja Tent Agency",
    "Jharkhand Wedding Planners",
  ],
  authors: [{ name: eventData.organizer.name, url: siteUrl }],
  creator: eventData.organizer.name,
  publisher: eventData.business.legalName,
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: `${eventData.eventName} ${eventData.year} | ${eventData.edition}`,
    description: `${eventData.organizer.name} presents ${eventData.eventName} ${eventData.year} on ${eventData.dateDisplay} at ${eventData.venueDisplay}. ${eventData.tagline}.`,
    url: siteUrl,
    siteName: `${eventData.eventName} ${eventData.year}`,
    images: [
      {
        url: "/images/mandap/banner-hero.webp",
        width: 1200,
        height: 630,
        alt: `${eventData.eventName} — Mandaps, Stage Designs & Event Equipment`,
      },
    ],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${eventData.eventName} | ${eventData.edition}`,
    description: `${eventData.heroSupportingText}`,
    images: ["/images/mandap/banner-hero.webp"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/favicon.ico", sizes: "any" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
  },
  manifest: "/manifest.webmanifest",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${cormorantGaramond.variable} ${manrope.variable}`}>
      <body className="min-h-screen bg-deep-plum text-warm-cream font-body selection:bg-vermilion selection:text-[#FAF6F0] overflow-x-clip">
        <JsonLd />
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}

