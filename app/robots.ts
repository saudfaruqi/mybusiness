// app/robots.ts
//
// CRITICAL FIX (this replaces the old app/robots.txt): the previous file was
// saved with a .txt extension but contained TypeScript source for a
// MetadataRoute.Robots generator. Next.js only executes this generator when
// it's named app/robots.ts — as a .txt file it was served to crawlers
// completely literally, meaning Googlebot fetching /robots.txt received raw
// JavaScript source instead of directives. In effect the site had no working
// robots.txt at all. Do not recreate app/robots.txt — this file is the only
// source of truth and Next.js generates /robots.txt from it automatically.
//
// Also fixed: the old file imported SITE from "../lib/site", which resolves
// to /lib/site relative to the project root. The real file lives at
// app/lib/site.ts, so from app/robots.ts the correct path is "./lib/site".

import type { MetadataRoute } from "next";
import { SITE } from "./lib/site";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/admin/"],
      },
    ],
    sitemap: `${SITE.url}/sitemap.xml`,
  };
}
