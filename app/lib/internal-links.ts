// app/lib/internal-links.ts
//
// INTERNAL LINKING ENGINE.
//
// The problem this solves: before this build, every in-body link on the blog
// pointed blog → blog. Link equity circulated inside /blog and never reached
// /energy, /waste, /insurance or /broadband. The post ranking at position 2
// had no link to /waste; the post at position 14 had none to /broadband.
//
// Adding four new page types makes that worse if left to hand-written links —
// 26 pages you can link by hand, 60 you cannot. So linking is computed here,
// from the data, and every page type gets:
//
//   1. Contextual in-body links (written by hand, in the content files)
//   2. A computed "related" block that crosses content types
//   3. A parent service link, so every page feeds a money page
//
// The rule that matters: EVERY page must link to at least one money page.
// `relatedFor()` guarantees it — the service link is added first, not last.

import { getAllPosts, getPostBySlug } from './posts'
import { getAllTrades, getTradeBySlug } from './trades'
import { getAllLocations, getLocationBySlug } from './locations'
import { getAllSuppliers, getSupplierBySlug } from './suppliers'
import { getAllBins, getBinBySlug } from './bins'
import { getAllCovers, getCoverBySlug } from './covers'
import { getCaseStudiesForTrade, hasCaseStudies } from './case-studies'

export type LinkKind = 'service' | 'trade' | 'location' | 'supplier' | 'bin' | 'guide' | 'cover' | 'tool' | 'story'

export interface InternalLink {
  href: string
  label: string
  /** Rendered as a small caption under the label on link cards. */
  context?: string
  kind: LinkKind
}

/** The four money pages plus the hub. Everything should feed one of these. */
export const SERVICES: Record<string, InternalLink> = {
  energy: {
    href: '/energy/',
    label: 'Compare business energy',
    context: 'Gas and electricity from 30+ UK suppliers',
    kind: 'service',
  },
  waste: {
    href: '/waste/',
    label: 'Compare commercial waste collection',
    context: 'General, recycling, food and hazardous waste',
    kind: 'service',
  },
  insurance: {
    href: '/insurance/',
    label: 'Compare business insurance',
    context: 'Liability, contents, and trade-specific cover',
    kind: 'service',
  },
  broadband: {
    href: '/broadband/',
    label: 'Compare business broadband and leased lines',
    context: 'Fibre, leased lines and connectivity',
    kind: 'service',
  },
  services: {
    href: '/services/',
    label: 'All business cost comparison services',
    context: 'One broker for every overhead',
    kind: 'service',
  },
}

/** Cluster hubs. Linking to a hub passes equity to a whole section. */
export const tradesHub: InternalLink = {
  href: '/trades/',
  label: 'Business costs by trade',
  context: 'Energy, waste, insurance and broadband, one trade at a time',
  kind: 'trade',
}

export const supplierHub: InternalLink = {
  href: '/energy/suppliers/',
  label: 'UK business energy suppliers',
  context: 'How each supplier handles contracts and renewals',
  kind: 'supplier',
}

export const coverHub: InternalLink = {
  href: '/insurance/',
  label: 'Business insurance by cover type',
  context: 'Contents, liability, indemnity, interruption and cyber',
  kind: 'cover',
}

/** Tools. These are the link-earning assets — surface them widely. */
export const TOOLS: Record<string, InternalLink> = {
  binCost: {
    href: '/waste/bin-cost-calculator/',
    label: 'Commercial waste cost calculator',
    context: 'Are you paying to move empty space?',
    kind: 'tool',
  },
  leasedLine: {
    href: '/broadband/leased-line-cost-calculator/',
    label: 'Leased line cost calculator',
    context: 'Is a leased line worth it over 36 months?',
    kind: 'tool',
  },
  contractEnd: {
    href: '/energy/contract-end-date-checker/',
    label: 'Contract end date checker',
    context: 'When can you switch, and what does waiting cost?',
    kind: 'tool',
  },
}

export const binHub: InternalLink = {
  href: '/waste/bins/',
  label: 'Commercial bin sizes and costs',
  context: '240L to 1100L compared',
  kind: 'bin',
}

/* ── Builders, one per content type ──────────────────────────────────────── */

export function tradeLink(slug: string): InternalLink | null {
  const t = getTradeBySlug(slug)
  if (!t) return null
  return {
    href: `/trades/${t.slug}/`,
    label: t.name,
    context: t.cardBlurb,
    kind: 'trade',
  }
}

export function locationLink(slug: string): InternalLink | null {
  const l = getLocationBySlug(slug)
  if (!l) return null
  return {
    href: `/locations/${l.slug}/`,
    label: `Business costs in ${l.name}`,
    context: `${l.county} — local comparison`,
    kind: 'location',
  }
}

export function supplierLink(slug: string): InternalLink | null {
  const s = getSupplierBySlug(slug)
  if (!s) return null
  return {
    href: `/energy/suppliers/${s.slug}/`,
    label: s.name,
    context: s.cardBlurb,
    kind: 'supplier',
  }
}

export function binLink(slug: string): InternalLink | null {
  const b = getBinBySlug(slug)
  if (!b) return null
  return {
    href: `/waste/bins/${b.slug}/`,
    label: b.name,
    context: b.cardBlurb,
    kind: 'bin',
  }
}

export function coverLink(slug: string): InternalLink | null {
  const c = getCoverBySlug(slug)
  if (!c) return null
  return { href: `/insurance/${c.slug}/`, label: c.name, context: c.cardBlurb, kind: 'cover' }
}

export function guideLink(slug: string): InternalLink | null {
  const p = getPostBySlug(slug)
  if (!p) return null
  return {
    href: `/blog/${p.slug}/`,
    label: p.title,
    context: p.description.slice(0, 90) + (p.description.length > 90 ? '…' : ''),
    kind: 'guide',
  }
}

const compact = (links: (InternalLink | null)[]): InternalLink[] =>
  links.filter((l): l is InternalLink => l !== null)

/** Remove duplicate hrefs, keeping first occurrence. */
const dedupe = (links: InternalLink[]): InternalLink[] => {
  const seen = new Set<string>()
  return links.filter((l) => (seen.has(l.href) ? false : (seen.add(l.href), true)))
}

/* ── The main entry point ────────────────────────────────────────────────── */

/**
 * Related links for any page on the site.
 *
 * Always returns at least one money-page link, and crosses content types so
 * the link graph is a mesh rather than four disconnected silos.
 */
export function relatedFor(
  type: 'trade' | 'location' | 'supplier' | 'bin' | 'post' | 'cover',
  slug: string,
  limit = 6,
): InternalLink[] {
  let out: InternalLink[] = []

  if (type === 'trade') {
    const t = getTradeBySlug(slug)
    if (!t) return []
    out = compact([
      // Money pages first — this is what guarantees the rule above.
      SERVICES.energy,
      SERVICES.waste,
      SERVICES.insurance,
      SERVICES.broadband,
      ...(t.related ?? []).map(tradeLink),
      ...(t.guides ?? []).map(guideLink),
      TOOLS.contractEnd,
      TOOLS.binCost,
      tradesHub,
      ...(hasCaseStudies() && getCaseStudiesForTrade(t.slug).length
        ? [{ href: '/case-studies/', label: 'Customer stories', context: 'Real businesses, real figures', kind: 'story' as LinkKind }]
        : []),
    ])
  }

  if (type === 'location') {
    const l = getLocationBySlug(slug)
    if (!l) return []
    out = compact([
      SERVICES.services,
      SERVICES.energy,
      ...(l.keyTrades ?? []).map(tradeLink),
      ...getAllLocations()
        .filter((x) => x.slug !== l.slug)
        .slice(0, 3)
        .map((x) => locationLink(x.slug)),
    ])
  }

  if (type === 'supplier') {
    const s = getSupplierBySlug(slug)
    if (!s) return []
    out = compact([
      SERVICES.energy,
      TOOLS.contractEnd,
      guideLink('business-energy-rates'),
      guideLink('when-can-you-switch-business-energy-supplier'),
      guideLink('how-to-switch-business-energy-supplier'),
      ...(s.goodFitTrades ?? []).map(tradeLink),
      ...getAllSuppliers()
        .filter((x) => x.slug !== s.slug)
        .slice(0, 2)
        .map((x) => supplierLink(x.slug)),
      supplierHub,
    ])
  }

  if (type === 'bin') {
    const b = getBinBySlug(slug)
    if (!b) return []
    out = compact([
      SERVICES.waste,
      TOOLS.binCost,
      guideLink('commercial-waste-collection-cost'),
      ...getAllBins()
        .filter((x) => x.slug !== b.slug)
        .map((x) => binLink(x.slug)),
      // Trades whose waste profile makes this size relevant.
      ...(b.litres >= 660
        ? ['restaurants', 'convenience-stores', 'care-homes']
        : ['barbers-and-salons', 'offices-and-professional-services', 'cafes-and-coffee-shops']
      ).map(tradeLink),
    ])
  }

  if (type === 'cover') {
    const c = getCoverBySlug(slug)
    if (!c) return []
    out = compact([
      SERVICES.insurance,
      ...(c.related ?? []).map(coverLink),
      ...(c.keyTrades ?? []).map(tradeLink),
      ...(c.guides ?? []).map(guideLink),
    ])
  }

  if (type === 'post') {
    const p = getPostBySlug(slug)
    if (!p) return []
    // Map a post's category to the money page it should feed.
    const service =
      p.category === 'insurance'
        ? SERVICES.insurance
        : p.category.startsWith('energy')
          ? SERVICES.energy
          : SERVICES.services
    out = compact([
      service,
      // The cover page this guide supports. A cost guide and its cover page
      // chase neighbouring searches, so each must point at the other.
      ...getAllCovers()
        .filter((c) => (c.guides ?? []).includes(p.slug))
        .slice(0, 2)
        .map((c) => coverLink(c.slug)),
      // Trades that name this post as one of their guides — this is what
      // connects the old flat blog into the new trade cluster.
      ...getAllTrades()
        .filter((t) => t.guides.includes(p.slug))
        .slice(0, 3)
        .map((t) => tradeLink(t.slug)),
      ...getAllPosts()
        .filter((x) => x.slug !== p.slug && x.category === p.category)
        .slice(0, 2)
        .map((x) => guideLink(x.slug)),
    ])

    // Top-up fallback.
    //
    // Categories with only one post (broker-guide) and posts no trade page
    // cites would otherwise end up with one or two links — which is the exact
    // starvation this engine exists to prevent. The audit below catches it;
    // this is the fix. Order matters: cluster hubs first (they pass equity to
    // whole sections), then any remaining post.
    if (out.length < 4) {
      const isEnergy = p.category.startsWith('energy')
      out = dedupe([
        ...out,
        ...compact([
          isEnergy ? supplierHub : null,
          isEnergy ? TOOLS.contractEnd : null,
          p.category === 'insurance' ? coverLink('business-contents-insurance') : null,
          tradesHub,
          isEnergy ? SERVICES.energy : SERVICES.services,
          p.category === 'guides' ? binHub : null,
          ...getAllPosts()
            .filter((x) => x.slug !== p.slug)
            .slice(0, 3)
            .map((x) => guideLink(x.slug)),
        ]),
      ])
    }
  }

  return dedupe(out).slice(0, limit)
}

/**
 * Build-time link audit.
 *
 * Call this from a script or a test. It fails loudly if any page in the new
 * clusters has no route to a money page — the exact failure mode that made
 * the original blog useless for rankings.
 */
export function auditInternalLinks(): { ok: boolean; problems: string[] } {
  const problems: string[] = []
  const check = (type: Parameters<typeof relatedFor>[0], slug: string, path: string) => {
    const links = relatedFor(type, slug)
    if (!links.some((l) => l.kind === 'service')) {
      problems.push(`${path} has no money-page link`)
    }
    if (links.length < 3) {
      problems.push(`${path} has only ${links.length} related links (minimum 3)`)
    }
  }

  getAllTrades().forEach((t) => check('trade', t.slug, `/trades/${t.slug}`))
  getAllLocations().forEach((l) => check('location', l.slug, `/locations/${l.slug}`))
  getAllSuppliers().forEach((s) => check('supplier', s.slug, `/energy/suppliers/${s.slug}`))
  getAllBins().forEach((b) => check('bin', b.slug, `/waste/bins/${b.slug}`))
  getAllCovers().forEach((c) => check('cover', c.slug, `/insurance/${c.slug}`))
  getAllPosts().forEach((p) => check('post', p.slug, `/blog/${p.slug}`))

  return { ok: problems.length === 0, problems }
}