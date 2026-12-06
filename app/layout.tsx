// app/layout.tsx
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SITE } from "./lib/site";
import { organisationSchema } from "./lib/schema";
import "./globals.css";
import CookieConsent from "../components/CookieConsent";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0057C2", // brand blue, matches the header
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    template: "%s | mybusinessdeals",
    default:
      "Compare Business Energy, Waste & Insurance",
  },
  description:
    "Compare business energy from 30+ UK suppliers and see live prices in 3 minutes. Insurance, waste and broadband too.",

  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,

  openGraph: {
    title: "Compare Business Energy, Insurance, Waste & Broadband",
    description:
      "Independent UK utility broker. Whole-of-market comparison across 30+ suppliers, with one named advisor for every renewal.",
    url: SITE.url,
    siteName: SITE.name,
    locale: "en_GB",
    type: "website",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "mybusinessdeals — compare business energy, insurance, waste and broadband",
        type: "image/png",
      },
    ],
  },

  // Title, description and image are deliberately NOT set here. Next fills
  // twitter:title / twitter:description from each page's own openGraph, and
  // the image comes from app/twitter-image.png. Setting them site-wide made
  // 76 pages share the homepage's text when posted on X / LinkedIn
  // (found in the 22 Oct 2026 crawl).
  twitter: {
    card: "summary_large_image",
    creator: "@mybusinessdeals",
    site: "@mybusinessdeals",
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

  alternates: {
    canonical: SITE.url,
  },

  icons: {
    icon: [
      { url: "/favicon.ico?v=2", sizes: "any" },
      { url: "/icon-32.png?v=2", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png?v=2", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png?v=2", sizes: "180x180", type: "image/png" }],
  },

  category: "business",
  referrer: "origin-when-cross-origin",

  verification: {
    google: "fgkEjSQhPQ-Y34mWgmSXWm4K3h1FFg-MRmgLjTqwNgc",
  },
};

// Brand font, self-hosted: one variable file (weights 400 to 900, Latin
// subset, 37 KB) served from this site. No request to Google Fonts.
const dmSans = localFont({
  src: "./fonts/DMSans-var.woff2",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  variable: "--font-dm-sans",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB" className={dmSans.variable}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisationSchema),
          }}
        />
      </head>
      <body>
        <Navbar />
        {/* Skip-link target for every page (the link lives in Navbar). Only
            the homepage had an id="main" before, so on every other page the
            skip link went nowhere. tabIndex lets it take focus. */}
        <div id="main" tabIndex={-1} className="outline-none">
          {children}
        </div>
        <Footer />
        <CookieConsent />
      </body>
    </html>
  );
}