// app/sitemap.ts

import type { MetadataRoute } from "next";
import { SITE } from "./lib/site";
import { blogSitemapEntries } from "./lib/posts";
import { tradeSitemapEntries } from "./lib/trades";
import { locationSitemapEntries } from "./lib/locations";
import { supplierSitemapEntries } from "./lib/suppliers";
import { binSitemapEntries } from "./lib/bins";
import { coverSitemapEntries } from "./lib/covers";
import { caseStudySitemapEntries } from "./lib/case-studies";

// Update these when the page content actually changes.
//
// A stale lastmod is worse than none: Google learns the date is unreliable
// and stops using it as a recrawl signal — exactly the signal you want when
// you refresh a rate table. /insurance and /broadband had been left at
// 2026-07-23 through subsequent content changes.
//
// The blog already does this correctly — its dates come from each post's
// `updatedAt`, so a refreshed post is recrawled automatically. Do the same
// here: change the date in the same commit as the content.
const LAST_UPDATED: Record<string, string> = {
  "/": "2026-09-02",
  "/services": "2026-08-30",
  "/energy": "2026-09-02",
  "/insurance": "2026-09-02",
  "/waste": "2026-09-02",
  "/broadband": "2026-09-02",
  "/partner": "2026-07-23",
  "/careers": "2026-09-22",
  "/about": "2026-07-23",
  "/contact": "2026-07-23",
  "/complaints": "2026-07-23",
  "/privacy": "2026-07-23",
  "/terms": "2026-07-23",
  "/waste/bin-cost-calculator": "2026-09-03",
  "/broadband/leased-line-cost-calculator": "2026-09-03",
  "/energy/contract-end-date-checker": "2026-09-03",
  "/energy/instant-quote": "2026-11-06",
};

/**
 * next.config.js sets `trailingSlash: true`, so every page is served at
 * /path/ and /path issues a 301 to it. The sitemap was emitting URLs WITHOUT
 * the trailing slash — 79 of 80 — which meant we were submitting a list of
 * redirects. Google follows them, but it wastes crawl budget on a new site
 * that needs every crawl it gets, and it puts the sitemap URL at odds with
 * the canonical tag on the page (which Next generates correctly, with the
 * slash).
 *
 * withSlash() normalises every entry, whatever module produced it.
 */
function withSlash(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return entries.map((e) => ({
    ...e,
    url: e.url.endsWith("/") ? e.url : `${e.url}/`,
  }));
}

/**
 * Drop any URL we have told Google not to index.
 *
 * SEARCH CONSOLE, 5 Oct 2026 — "Excluded by 'noindex' tag", 5 pages,
 * validation FAILED. Every one of them was a /blog/category/ page.
 *
 * The cause was a contradiction between two files that each believed the
 * other was handling it. app/blog/category/[category]/page.tsx sets
 * `robots: { index: false }` and its comment says "They are also excluded
 * from the sitemap (see lib/posts.ts)". The comment in this file said the
 * same. But blogSitemapEntries() in lib/posts.ts has always emitted
 * `/blog/category/<slug>` alongside the posts, so all five went into
 * sitemap.xml anyway — and Search Console correctly reported that we were
 * submitting pages we had asked it not to index.
 *
 * Filtering here rather than in lib/posts.ts keeps the policy next to the
 * comment that states it, and means any future module that emits a noindexed
 * URL is caught by the same net instead of needing its own fix.
 *
 * If a category ever earns indexing — 5+ posts AND a real 300+ word intro
 * written for it — remove its prefix from NOINDEXED_PREFIXES and flip
 * `robots` on the page in the same commit. Changing one without the other is
 * what produced this bug.
 */
const NOINDEXED_PREFIXES = ["/blog/category/"];

function dropNoindexed(entries: MetadataRoute.Sitemap): MetadataRoute.Sitemap {
  return entries.filter(
    (e) => !NOINDEXED_PREFIXES.some((p) => e.url.includes(p))
  );
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (
    path: string,
    changeFrequency: "weekly" | "monthly" | "yearly",
    priority: number
  ) => {
    const stamp = LAST_UPDATED[path];

    // Fail the build rather than shipping "Invalid Date" into the XML.
    // Previously a missing or typo'd path here silently emitted a broken
    // <lastmod>, which Google discards for that URL entirely.
    if (!stamp || Number.isNaN(new Date(stamp).getTime())) {
      throw new Error(
        `[sitemap] Missing or invalid LAST_UPDATED entry for "${path}". ` +
          `Add it to app/sitemap.ts before deploying.`
      );
    }

    return {
      url: `${SITE.url}${path === "/" ? "" : path}`,
      lastModified: new Date(stamp),
      changeFrequency,
      priority,
    };
  };

  return dropNoindexed(
    withSlash([
      entry("/", "weekly", 1.0),

      // Services hub
      entry("/services", "monthly", 0.9),

      // Money pages
      entry("/energy", "weekly", 0.9),
      entry("/insurance", "weekly", 0.9),
      entry("/waste", "weekly", 0.9),
      entry("/broadband", "weekly", 0.9),

      // Commercial
      entry("/partner", "monthly", 0.8),
      entry("/careers", "monthly", 0.7),
      entry("/contact", "monthly", 0.7),
      entry("/about", "monthly", 0.6),

      // Legal / trust
      entry("/complaints", "yearly", 0.3),
      entry("/privacy", "yearly", 0.3),
      entry("/terms", "yearly", 0.3),

      // Blog index, posts and author pages — generated from lib/posts.ts so
      // every new post is automatically indexable the moment it's added.
      //
      // blogSitemapEntries() also emits the five /blog/category/ URLs. Those
      // are noindex and are stripped by dropNoindexed() above; see the note
      // on NOINDEXED_PREFIXES for why the filter lives here.
      ...blogSitemapEntries(SITE.url),

      // Trade pages — the cluster no single-service competitor can produce.
      ...tradeSitemapEntries(SITE.url),

      // Supplier pages, nested under /energy so they reinforce the money page.
      ...supplierSitemapEntries(SITE.url),

      // Bin/spec pages, nested under /waste for the same reason.
      ...binSitemapEntries(SITE.url),

      // Location pages — Greater Manchester, Lancashire and Merseyside.
      ...locationSitemapEntries(SITE.url),

      // Insurance cover-type pages, nested under /insurance.
      ...coverSitemapEntries(SITE.url),

      // Tools. These are the assets other sites link to — prose does not get
      // linked, calculators do.
      entry("/waste/bin-cost-calculator", "monthly", 0.8),
      entry("/broadband/leased-line-cost-calculator", "monthly", 0.8),
      entry("/energy/contract-end-date-checker", "monthly", 0.8),
      entry("/energy/instant-quote", "monthly", 0.9),

      // Customer stories. Returns nothing at all while no consented story
      // exists, so an empty hub is never submitted. See lib/case-studies.ts.
      ...caseStudySitemapEntries(SITE.url),
    ])
  );
}
