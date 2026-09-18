// app/lib/suppliers.ts
//
// SUPPLIER PAGES.
//
// Love Energy Savings runs 21 of these and ranks across the market on only
// 88 URLs total — supplier pages are a meaningful part of how a small site
// competes here. The intent is excellent: somebody searching "British Gas
// business energy" is usually holding a bill or a renewal letter.
//
// Your advantage is that you actually broker these suppliers. Love writes
// about them from the outside; you place contracts with them. That is a real
// experience signal and it is the thing to lead with.
//
// ── WHAT NOT TO DO ─────────────────────────────────────────────────────────
// Do not publish supplier tariff tables or "current prices". Business energy
// is quoted per site on consumption, postcode and credit — there is no public
// price to publish, anything you invent will be wrong, and a page of fake
// prices is both a trust problem and a compliance one.
//
// Write instead about the things that are stable and genuinely useful:
// who the supplier suits, how they handle renewals and deemed rates, what
// their contract mechanics are, and how to leave.
//
// Only list suppliers you have a live route to. An empty promise on a
// supplier page produces a wasted enquiry and a bad first impression.

export interface Supplier {
  slug: string
  name: string
  title: string
  description: string
  /** How you actually access them — direct or via an aggregator route. */
  relationship: 'Direct supply relationship' | 'Whole-of-market panel'
  /** One line for the hub card. */
  cardBlurb: string
  /** Who this supplier tends to suit. Two or three sentences. */
  suits: string
  /** Contract and renewal mechanics worth knowing. */
  contractNotes: string[]
  /** Trades this supplier is commonly a good fit for — links into /trades. */
  goodFitTrades: string[]
  updatedAt: string
}

export const SUPPLIERS: Supplier[] = [
  {
    slug: 'british-gas-business',
    name: 'British Gas Business',
    title: 'British Gas Business Energy Contracts',
    description:
      'How British Gas Business contracts, renewals and deemed rates work for UK SMEs — and how to compare them against the wider market.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'The largest business supplier by customer numbers. Broad acceptance, including for sites other suppliers decline.',
    suits:
      'British Gas Business is one of the most widely accepted suppliers for UK SMEs, which matters more than it sounds. Businesses with a limited trading history, a recent change of tenancy, or a mixed credit position are often quoted by British Gas when smaller suppliers decline the site altogether. That breadth of acceptance is frequently the deciding factor rather than the unit rate.',
    contractNotes: [
      'Renewal offers are typically issued ahead of your contract end date. They are a starting point for comparison, not a market-tested price — always benchmark before accepting.',
      'If a fixed contract ends with nothing agreed, the site moves to deemed or out-of-contract rates, which commonly run 33–45p per kWh for electricity against 23–30p on a negotiated fix.',
      'Check the notice period in your contract terms. Missing it is the most common reason a business ends up on deemed rates.',
      'Change of tenancy at a site needs formal notification. Taking over premises without completing a COT leaves you liable for a supply you did not agree.',
    ],
    goodFitTrades: ['convenience-stores', 'takeaways-and-fast-food', 'care-homes'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'edf-business',
    name: 'EDF Business',
    title: 'EDF Business Energy: Contracts & Renewals',
    description:
      'How EDF business energy contracts and renewals work for UK SMEs, what suits them, and how to compare against the wider market.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'Strong on larger and half-hourly metered sites, with a wide range of contract structures.',
    suits:
      'EDF is generally competitive for established businesses with a clear consumption history, and is a common choice for larger or half-hourly metered sites where the pricing structure is more sophisticated than a simple fixed unit rate. Sites with a high, predictable load factor — care homes, manufacturing, refrigeration-heavy retail — tend to be priced well here.',
    contractNotes: [
      'Half-hourly metered sites are priced differently from non-half-hourly. If you are HH, make sure your capacity (kVA) is correct before tendering — you are charged for available capacity whether or not you use it.',
      'Longer contract terms can secure a lower unit rate, but lock you in. Weigh that against where you expect the market to move and how long you expect to occupy the site.',
      'Compare the unit rate and standing charge together. A low headline rate with a high standing charge can cost more overall, particularly on a smaller site.',
    ],
    goodFitTrades: ['care-homes', 'offices-and-professional-services', 'gyms-and-fitness'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'smartestenergy-business',
    name: 'SmartestEnergy Business',
    title: 'SmartestEnergy Business: Contracts & Renewals',
    description:
      'How SmartestEnergy business contracts work for UK SMEs, who they suit, and how to compare them against the wider market.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'A business-only supplier with a strong renewable proposition and a straightforward SME offer.',
    suits:
      'SmartestEnergy supplies businesses only, which means the product and the service model are built around commercial customers rather than adapted from a domestic base. They are frequently competitive for SMEs looking for a renewable-backed supply without paying a heavy premium for it, which matters if you have customers or tender requirements asking about your energy sourcing.',
    contractNotes: [
      'If renewable backing matters to you commercially — for tenders, for B Corp or similar accreditation, or for customer-facing claims — get the specifics in writing so you can evidence what you are actually buying.',
      'Business-only suppliers often have shorter, more responsive account handling than the large legacy suppliers. That is worth something if billing queries have cost you time in the past.',
      'As with any supplier, the renewal offer should be benchmarked rather than accepted. Being happy with the service is not a reason to skip the comparison.',
    ],
    goodFitTrades: ['offices-and-professional-services', 'cafes-and-coffee-shops', 'gyms-and-fitness'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'valda-energy',
    name: 'Valda Energy',
    title: 'Valda Energy: Contracts & Renewals',
    description:
      'How Valda Energy business contracts work for UK SMEs — a digital-first business supplier. Who they suit and how to compare them.',
    relationship: 'Direct supply relationship',
    cardBlurb:
      'Digital-first business supplier. Fast onboarding and quick quote turnaround for smaller sites.',
    suits:
      'Valda is a business-only, digital-first supplier, and the practical advantage tends to be speed: quotes and onboarding move faster than with the large legacy suppliers, which matters when a contract end date is close or a site has already rolled onto deemed rates and every week is costing money. Well suited to smaller single-site businesses that want the switch handled quickly and cleanly.',
    contractNotes: [
      'We hold a direct supply relationship with Valda, so quotes come back quickly — useful when a renewal window is tight.',
      'Digital-first means account management runs through online tools rather than a named phone contact at the supplier. If you prefer to phone, factor that in.',
      'Fast onboarding does not remove the notice period on your existing contract. Check your current end date before agreeing a start date.',
    ],
    goodFitTrades: ['cafes-and-coffee-shops', 'barbers-and-salons', 'convenience-stores'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'jellyfish-energy',
    name: 'Jellyfish Energy',
    title: 'Jellyfish Energy: Contracts & Renewals',
    description:
      'How Jellyfish Energy business contracts work for UK SMEs. Who they suit, contract mechanics, and how to compare the wider market.',
    relationship: 'Direct supply relationship',
    cardBlurb:
      'Business supplier with a direct route through us — competitive on smaller commercial sites.',
    suits:
      'Jellyfish supplies business customers and is frequently competitive on smaller commercial sites — the shops, salons, takeaways and single-unit businesses that the largest suppliers price generically. Because we hold a direct relationship rather than going through an aggregator, quotes are quicker and there is a shorter chain if something needs resolving.',
    contractNotes: [
      'Smaller suppliers can be more selective on credit than the large legacy suppliers. A site with limited trading history may be quoted more competitively elsewhere.',
      'Compare unit rate and standing charge together. On a small site the standing charge is a larger proportion of the total than owners expect.',
      'Confirm the contract start date against your existing supplier\u2019s end date so you do not create a gap that drops you onto deemed rates.',
    ],
    goodFitTrades: ['barbers-and-salons', 'takeaways-and-fast-food', 'cafes-and-coffee-shops'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'ygp-energy',
    name: 'Yorkshire Gas and Power',
    title: 'Yorkshire Gas and Power for Business',
    description:
      'How Yorkshire Gas and Power business contracts work for UK SMEs, who they suit, and how to compare against the wider market.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'Independent business supplier with a UK-based service model and flexible contract lengths.',
    suits:
      'Yorkshire Gas and Power is an independent business supplier with a UK-based service operation, which tends to appeal to owners who have had a poor experience getting billing issues resolved elsewhere. They are often competitive on gas as well as electricity, which is worth knowing if you run a kitchen or a site with a significant heating load.',
    contractNotes: [
      'Worth quoting for both fuels if you are a significant gas user — restaurants, takeaways and care homes in particular.',
      'Flexible contract lengths mean you can align your gas and electricity end dates, which makes future renewals far easier to manage.',
      'As always, benchmark the renewal rather than accepting it. A supplier you are happy with should still have to win the contract again.',
    ],
    goodFitTrades: ['restaurants', 'takeaways-and-fast-food', 'care-homes'],
    updatedAt: '2026-09-02',
  },
]

export function getAllSuppliers(): Supplier[] {
  return [...SUPPLIERS].sort((a, b) => a.name.localeCompare(b.name))
}

export function getSupplierBySlug(slug: string): Supplier | undefined {
  return SUPPLIERS.find((s) => s.slug === slug)
}

export function getAllSupplierSlugs(): string[] {
  return SUPPLIERS.map((s) => s.slug)
}

export function getOtherSuppliers(supplier: Supplier, limit = 4): Supplier[] {
  return getAllSuppliers()
    .filter((s) => s.slug !== supplier.slug)
    .slice(0, limit)
}

export function supplierSitemapEntries(baseUrl: string) {
  return [
    {
      url: `${baseUrl}/energy/suppliers`,
      lastModified: new Date('2026-09-02'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    ...SUPPLIERS.map((s) => ({
      url: `${baseUrl}/energy/suppliers/${s.slug}`,
      lastModified: new Date(s.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.6,
    })),
  ]
}