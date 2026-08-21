// app/sitemap.ts


import type { MetadataRoute } from "next";
import { SITE } from "../app/lib/site";

// Update these when the page content actually changes.
const LAST_UPDATED: Record<string, string> = {
  "/": "2026-07-23",
  "/energy": "2026-07-23",
  "/insurance": "2026-07-23",
  "/waste": "2026-07-23",
  "/broadband": "2026-07-23",
  "/partner": "2026-07-23",
  "/about": "2026-07-23",
  "/contact": "2026-07-23",
  "/complaints": "2026-07-23",
  "/privacy": "2026-07-23",
  "/terms": "2026-07-23",
};

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (
    path: string,
    changeFrequency: "weekly" | "monthly" | "yearly",
    priority: number
  ) => ({
    url: `${SITE.url}${path === "/" ? "" : path}`,
    lastModified: new Date(LAST_UPDATED[path]),
    changeFrequency,
    priority,
  });

  return [
    entry("/", "weekly", 1.0),

    // Money pages
    entry("/energy", "weekly", 0.9),
    entry("/insurance", "weekly", 0.9),
    entry("/waste", "weekly", 0.9),
    entry("/broadband", "weekly", 0.9),

    // Commercial
    entry("/partner", "monthly", 0.8),
    entry("/contact", "monthly", 0.7),
    entry("/about", "monthly", 0.6),

    // Legal / trust
    entry("/complaints", "yearly", 0.3),
    entry("/privacy", "yearly", 0.3),
    entry("/terms", "yearly", 0.3),

    // When the blog ships, append generated post entries here.
  ];
}