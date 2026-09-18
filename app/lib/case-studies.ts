// app/lib/case-studies.ts
//
// CUSTOMER STORIES.
//
// Bionic runs 77. You have a multi-year switching book and nothing published.
// Case studies serve three things at once — organic search, conversion on the
// money pages, and the partner pitch — which is why they sit high on the list.
//
// ── WHY THIS FILE SHIPS EMPTY, AND WHY THAT IS THE CORRECT STATE ───────────
// I can build the system. I cannot write the stories, because a case study is
// a factual claim about a real customer and a real saving. Inventing one is
// fabricated marketing: misleading under the CPRs, and for a broker whose
// entire pitch is transparency, the single worst thing to be caught with.
//
// So this is a complete, working publishing system with nothing in it yet.
// Nothing renders, nothing is submitted to the sitemap, and nothing appears
// in navigation until a real entry with `consent: true` is added. The moment
// one is, every route, sitemap entry and link block activates on its own.
// There is nothing further to build.
//
// ── WHY THERE IS NO /case-studies/[slug] ROUTE ─────────────────────────────
// This site builds with `output: export`. Next.js cannot statically export a
// dynamic route that produces zero paths — an empty generateStaticParams() is
// treated as a missing one and fails the build. Since this set legitimately
// starts empty, a per-story route would break `npm run build` on day one.
//
// So stories render in full on the hub at /case-studies, each with its own
// anchor id (/case-studies#slug). That is the right shape for the first
// handful anyway: three or four separate pages of 300 words each would be
// thin, whereas one substantial page is not.
//
// WHEN TO SPLIT THEM OUT: once you are past roughly eight stories, individual
// URLs start earning their own long-tail traffic. At that point add
// app/case-studies/[slug]/page.tsx with a generateStaticParams() returning
// getAllCaseStudySlugs() — which will be non-empty by then, so the export
// constraint no longer applies — and switch the hub cards to real links.
//
// ── HOW TO PUBLISH ONE ─────────────────────────────────────────────────────
//  1. Get written permission covering the quote, the business name, the
//     location and the figures. Email is fine. Keep it on file.
//  2. Check the saving figure against the actual contract, both sides. A
//     saving you cannot evidence from your own records does not go up.
//  3. Add the entry below with `consent: true` and `permissionOn` set to the
//     date you received it.
//
// If a customer will only agree anonymously, that still works — set
// `businessName` to a descriptive form ("a 42-bed care home in Bolton").
// An anonymised, accurate story beats a named, embellished one.
//
// ── WHAT NOT TO CLAIM ──────────────────────────────────────────────────────
// Savings must be like-for-like and stated as what they were, not annualised
// from a single month or projected across a term you have not delivered yet.
// "Saved £3,000 a year" needs to mean the annual figure the contract actually
// produces against the one it replaced. The ASA treats savings claims in this
// market as substantiable claims, and a competitor is the most likely person
// to complain about one.

export interface CaseStudy {
  slug: string
  /** Business name, or a descriptive anonymised form if consent is limited. */
  businessName: string
  /** Trade slug — links the story into /trades. */
  trade: string
  /** Location slug where relevant — links it into /locations. */
  location?: string
  /** Which service lines this story covers. */
  services: Array<'energy' | 'waste' | 'insurance' | 'broadband'>
  title: string
  description: string
  /** The situation before we got involved. */
  challenge: string
  /** What was actually done. */
  approach: string
  /** The outcome, stated as fact and evidenced from your own records. */
  outcome: string
  /**
   * Headline figures. Only include what you can evidence from both the old
   * and the new contract. Leave the array empty rather than estimating.
   */
  metrics: Array<{ label: string; value: string }>
  /** Direct quote. Requires the same written permission as everything else. */
  quote?: { text: string; attribution: string }
  /**
   * Written permission held on file. ENFORCED — an entry without it never
   * renders, never generates a route and never enters the sitemap.
   */
  consent: boolean
  /** Date written permission was received (ISO). For your own records. */
  permissionOn?: string
  publishedAt: string
  updatedAt: string
}

/**
 * Published stories.
 *
 * Empty by design — see the note at the top of this file. Add real entries as
 * permission comes in; everything downstream activates automatically.
 */
export const CASE_STUDIES: CaseStudy[] = []

/* ────────────────────────────────────────────────────────────────────────── */

/** Only consented stories are ever exposed. This is the enforcement point. */
export function getPublishedCaseStudies(): CaseStudy[] {
  return CASE_STUDIES.filter((c) => c.consent).sort((a, b) =>
    b.publishedAt.localeCompare(a.publishedAt),
  )
}

export function getCaseStudyBySlug(slug: string): CaseStudy | undefined {
  return getPublishedCaseStudies().find((c) => c.slug === slug)
}

export function getAllCaseStudySlugs(): string[] {
  return getPublishedCaseStudies().map((c) => c.slug)
}

export function hasCaseStudies(): boolean {
  return getPublishedCaseStudies().length > 0
}

export function getCaseStudiesForTrade(tradeSlug: string): CaseStudy[] {
  return getPublishedCaseStudies().filter((c) => c.trade === tradeSlug)
}

export function getCaseStudiesForService(service: string): CaseStudy[] {
  return getPublishedCaseStudies().filter((c) =>
    c.services.includes(service as CaseStudy['services'][number]),
  )
}

/**
 * Sitemap entries. Returns nothing at all while the set is empty, so the hub
 * is never submitted as a page with no content on it.
 *
 * Only the hub is listed — stories live on it as anchors rather than as
 * separate routes. See the note at the top of this file for when to split
 * them into individual pages.
 */
export function caseStudySitemapEntries(baseUrl: string) {
  const published = getPublishedCaseStudies()
  if (!published.length) return []
  return [
    {
      url: `${baseUrl}/case-studies`,
      lastModified: new Date(published[0].updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
  ]
}