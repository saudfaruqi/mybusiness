// app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Navbar } from "../components/Navbar";
import { Footer } from "../components/Footer";
import { SITE } from "./lib/site";
import { organisationSchema } from "./lib/schema";
import "./globals.css";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
  themeColor: "#0057C2",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),

  title: {
    template: "%s | mybusinessdeals",
    default:
      "Compare Business Energy, Insurance, Waste & Broadband | mybusinessdeals",
  },
  description:
    "Independent UK broker for business energy, insurance, waste and broadband. Free benchmark review.",

  applicationName: SITE.name,
  authors: [{ name: SITE.name, url: SITE.url }],
  creator: SITE.name,
  publisher: SITE.name,

  openGraph: {
    title: "Compare Business Energy, Insurance, Waste & Broadband",
    description:
      "Independent UK utility broker. We compare the market and tell you exactly what we earn — in writing, before you sign.",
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

  twitter: {
    card: "summary_large_image",
    title: "Compare Business Energy, Insurance, Waste & Broadband",
    description:
      "Independent UK utility broker. Commission in writing, before you sign.",
    images: ["/og-image.png"],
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
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon-32.png", type: "image/png", sizes: "32x32" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
  },

  category: "business",
  referrer: "origin-when-cross-origin",

  verification: {
    google: "fgkEjSQhPQ-Y34mWgmSXWm4K3h1FFg-MRmgLjTqwNgc",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-GB">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organisationSchema),
          }}
        />
      </head>
      <body>
        <Navbar />
        {children}
        <Footer />
      </body>
    </html>
  );
}