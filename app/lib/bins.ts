// app/lib/bins.ts
//
// BIN / SPEC PAGES.
//
// Business Waste runs 36 of these. Waste is your largest impression cluster
// (519 impressions in the Search Console export) and you already rank at
// position 2.2 for a bin-cost question — which proves the topic works for
// this domain. These pages give that proven intent somewhere to land other
// than a single blog post.
//
// Bin sizes are the classic long-tail: "1100 litre bin dimensions", "how many
// bags fit in a 660 litre bin", "240 litre wheelie bin cost". Low competition,
// unambiguous intent, and every one of them is somebody sizing a contract.
//
// ── ON THE NUMBERS ─────────────────────────────────────────────────────────
// Dimensions below are the standard sizes these bins are manufactured to and
// are given as approximate because they vary slightly between manufacturers.
// Verify them against the bins your own carriers actually supply before
// publishing, and say "approximately" on the page — an exact figure that is
// wrong is worse than an honest range.
//
// Prices reuse the £5–£30 per lift range already published in the blog. Keep
// them consistent: when you refresh one, refresh both.

export interface Bin {
  slug: string
  /** Capacity in litres, as people search for it. */
  litres: number
  name: string
  title: string
  description: string
  cardBlurb: string
  /** Approximate external dimensions, H × W × D in mm. */
  dimensions: { height: number; width: number; depth: number }
  /** Roughly how many standard refuse sacks it holds. */
  bagEquivalent: string
  /** Wheels — matters for access and manoeuvring. */
  wheels: 2 | 4
  /** Who this size actually suits. */
  suitsFor: string[]
  /** What it is commonly used for. */
  commonStreams: string[]
  /** Honest note on when this is the wrong choice. */
  watchOut: string
  updatedAt: string
}

export const BINS: Bin[] = [
  {
    slug: '240-litre-wheelie-bin',
    litres: 240,
    name: '240 litre wheelie bin',
    title: '240 Litre Wheelie Bin: Size & Cost',
    description:
      'Dimensions, capacity and typical cost of a 240 litre commercial wheelie bin — and which businesses it actually suits.',
    cardBlurb: 'The smallest standard commercial bin. Same size as a large domestic bin.',
    dimensions: { height: 1080, width: 580, depth: 740 },
    bagEquivalent: 'around 3 to 4 standard refuse sacks',
    wheels: 2,
    suitsFor: [
      'Small offices and professional services with fewer than about ten staff',
      'Barbers and salons, where volume is genuinely low',
      'Small retail units taking infrequent deliveries',
      'Any business using it as a segregated stream — food waste or glass — alongside a larger general bin',
    ],
    commonStreams: ['General waste', 'Mixed recycling', 'Food waste', 'Glass'],
    watchOut:
      'This is the size most commonly outgrown without anyone noticing. If your 240 is overflowing before collection you are almost certainly paying more in extra lifts and side-waste charges than a 360 or 660 would cost. Overfilled bins can also attract penalty charges, and a lid that will not close is the usual trigger.',
    updatedAt: '2026-09-02',
  },
  {
    slug: '360-litre-wheelie-bin',
    litres: 360,
    name: '360 litre wheelie bin',
    title: '360 Litre Wheelie Bin: Size & Cost',
    description:
      'Dimensions, capacity and typical cost of a 360 litre commercial wheelie bin, and which businesses it suits best.',
    cardBlurb: 'A step up from domestic size, still manoeuvrable through a standard doorway.',
    dimensions: { height: 1100, width: 620, depth: 880 },
    bagEquivalent: 'around 5 standard refuse sacks',
    wheels: 2,
    suitsFor: [
      'Cafés and small food businesses',
      'Offices of roughly ten to twenty-five staff',
      'Small convenience stores',
      'Businesses that have outgrown a 240 but cannot physically fit a four-wheeled bin',
    ],
    commonStreams: ['General waste', 'Mixed recycling', 'Food waste'],
    watchOut:
      'The 360 is often the right answer when access is the constraint. It still fits through most standard doorways and gateways where a 660 will not, so it is worth measuring your access route before assuming you need to go straight to a four-wheeled bin.',
    updatedAt: '2026-09-02',
  },
  {
    slug: '660-litre-wheelie-bin',
    litres: 660,
    name: '660 litre wheelie bin',
    title: '660 Litre Wheelie Bin: Size & Cost',
    description:
      'Dimensions, capacity and typical cost of a 660 litre four-wheeled commercial bin — and the access issues to check first.',
    cardBlurb: 'Four-wheeled, and the first size that needs a proper access check.',
    dimensions: { height: 1200, width: 1370, depth: 780 },
    bagEquivalent: 'around 8 to 10 standard refuse sacks',
    wheels: 4,
    suitsFor: [
      'Restaurants and busy takeaways',
      'Convenience stores taking regular deliveries',
      'Pubs and bars, particularly for glass',
      'Care homes and small hotels',
      'Any business with high cardboard volume',
    ],
    commonStreams: ['General waste', 'Mixed recycling', 'Cardboard', 'Glass'],
    watchOut:
      'At 1370mm wide this will not go through a standard single doorway or most side gates. Measure your access route and your bin store before ordering, and check the collection vehicle can physically reach the presentation point. A bin you cannot move to the kerb is a bin you are paying for and not using.',
    updatedAt: '2026-09-02',
  },
  {
    slug: '1100-litre-wheelie-bin',
    litres: 1100,
    name: '1100 litre wheelie bin',
    title: '1100 Litre Wheelie Bin: Size & Cost',
    description:
      'Dimensions, capacity and typical cost of an 1100 litre commercial bin — the largest standard wheeled container.',
    cardBlurb: 'The largest standard wheeled bin. Best cost per litre if you can fill it.',
    dimensions: { height: 1470, width: 1370, depth: 1070 },
    bagEquivalent: 'around 14 to 16 standard refuse sacks',
    wheels: 4,
    suitsFor: [
      'Larger restaurants, hotels and licensed premises',
      'Supermarkets and larger convenience retail',
      'Schools, care homes and other multi-occupancy sites',
      'Warehousing and light industrial units',
      'Any site with very high cardboard or packaging volume',
    ],
    commonStreams: ['General waste', 'Mixed recycling', 'Cardboard'],
    watchOut:
      'The 1100 gives you the best cost per litre of any wheeled bin, but only if you fill it. Because collection is priced per lift rather than per kilo, an 1100 emptied half full is the most expensive way to buy waste collection there is. If you are consistently below about two thirds full, a 660 on the same frequency will almost always cost less.',
    updatedAt: '2026-09-02',
  },
]

export function getAllBins(): Bin[] {
  return [...BINS].sort((a, b) => a.litres - b.litres)
}

export function getBinBySlug(slug: string): Bin | undefined {
  return BINS.find((b) => b.slug === slug)
}

export function getAllBinSlugs(): string[] {
  return BINS.map((b) => b.slug)
}

export function getOtherBins(bin: Bin): Bin[] {
  return getAllBins().filter((b) => b.slug !== bin.slug)
}

export function binSitemapEntries(baseUrl: string) {
  return [
    {
      url: `${baseUrl}/waste/bins`,
      lastModified: new Date('2026-09-02'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    ...BINS.map((b) => ({
      url: `${baseUrl}/waste/bins/${b.slug}`,
      lastModified: new Date(b.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}