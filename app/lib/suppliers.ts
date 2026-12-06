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
    slug: 'octopus-energy-business',
    name: 'Octopus Energy for Business',
    title: 'Octopus Energy for Business: Contracts',
    description:
      'How Octopus Energy business contracts work for UK SMEs and multi-site businesses, what their smart tariffs mean for you, and how to compare them.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'Fixed deals of up to two years for SMEs, multi-site billing under one login, and smart tariffs that reward moving usage off the evening peak.',
    suits:
      'Octopus suits small businesses that want a simple fixed contract and are comfortable managing their account online, and multi-site businesses that want every site under one login with collective billing. Its smart tariffs reward businesses that can move usage away from the 4pm to 7pm peak, which works for some trades and not at all for others.',
    contractNotes: [
      'SME fixed contracts run for up to two years. Larger users (roughly 1 to 10 GWh a year) are offered separate fixed, flexible and indexed structures.',
      'A smart, time-of-use tariff only saves money if you can genuinely shift usage out of the evening peak. A takeaway or pub that trades through that window can end up paying more.',
      'Check what happens at the end of your fixed term before you sign, and diary the renewal date. Moving onto a variable rate by default is how most businesses overpay.',
    ],
    goodFitTrades: ['offices-and-professional-services', 'warehousing-and-logistics', 'dental-and-medical-practices'],
    updatedAt: '2026-12-07',
  },
  {
    slug: 'eon-next-business',
    name: 'E.ON Next Business',
    title: 'E.ON Next Business Energy: Renewals',
    description:
      'How E.ON Next business contracts and renewals work for UK SMEs: fixed terms, renewal windows, what happens if you do nothing, and how to compare.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'Fixed business contracts of one, two or three years, with renewable electricity on selected tariffs.',
    suits:
      'E.ON Next suits SMEs that want price certainty on a one, two or three year fix, and businesses that want renewable electricity on their contract. It also offers solar and battery products, which matters if you are thinking about generating your own power.',
    contractNotes: [
      'Fixed business tariffs are offered for one, two or three years. A new fixed contract starts the day after the old one ends, so there is no gap if you renew in time.',
      'If you do nothing at the end of a fixed term you move onto a variable business tariff. There is no price cap on business energy, so that rate can be much higher than a negotiated fix.',
      'You can renew online once you are within 67 days of your contract end. Earlier renewals are possible by phone, but benchmark the offer against the market first.',
      'If you leave at the end of your term, out-of-contract rates apply until the switch to your new supplier completes. Give notice in good time.',
    ],
    goodFitTrades: ['offices-and-professional-services', 'convenience-stores', 'gyms-and-fitness'],
    updatedAt: '2026-12-07',
  },
  {
    slug: 'scottishpower-business',
    name: 'ScottishPower Business',
    title: 'ScottishPower Business Energy: Renewals',
    description:
      'How ScottishPower business contracts and renewals work: when renewal offers arrive, what happens if you do nothing, and how to compare against the market.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'One of the largest GB suppliers, part of Iberdrola. Renewal offers arrive about 60 days before your contract ends.',
    suits:
      'ScottishPower is one of the largest suppliers in Great Britain and part of the Iberdrola group, so it is a stable, widely accepted option for established SMEs that want a straightforward fixed contract. As with any large supplier, the renewal offer is a starting point rather than the best price available.',
    contractNotes: [
      'Fixed-term customers are sent renewal options around 60 days before their contract ends. A new contract can be agreed up to six months before the end date.',
      'If nothing is agreed, the site moves onto a standard variable rate the day after the contract ends. That is usually the most expensive way to buy business energy.',
      'Taking over premises that ScottishPower already supplies, without agreeing terms, puts you on deemed rates. Register a change of tenancy and agree a contract straight away.',
    ],
    goodFitTrades: ['hotels-and-guest-houses', 'restaurants', 'construction-contractors'],
    updatedAt: '2026-12-07',
  },
  {
    slug: 'sse-energy-solutions',
    name: 'SSE Energy Solutions',
    title: 'SSE Business Energy: Contracts & Renewals',
    description:
      'Who supplies SSE business energy now, how SSE Energy Solutions contracts work for SMEs, and how to compare their renewal offer against the market.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'SSE’s business supplier, separate from OVO. Fixed and flexible plans, with renewable electricity from SSE’s own wind and hydro.',
    suits:
      'SSE Energy Solutions supplies around 500,000 business meter points, mainly SMEs, larger businesses and the public sector. It suits businesses that want renewable electricity backed by SSE’s own wind and hydro generation, and larger users who want a flexible rather than a fixed plan.',
    contractNotes: [
      'SSE sold its household supply business to OVO in 2020, but kept its business supply. If your business bill says SSE, your supplier is SSE Energy Solutions, not OVO.',
      'Both fixed and flexible plans are offered. Flexible plans suit larger users who can manage market risk. Most SMEs are better served by a fix.',
      'As with any supplier, diary your contract end date and benchmark the renewal offer. Doing nothing usually moves you onto a more expensive rate.',
    ],
    goodFitTrades: ['warehousing-and-logistics', 'nurseries-and-schools', 'care-homes'],
    updatedAt: '2026-12-07',
  },
  {
    slug: 'totalenergies-gas-and-power',
    name: 'TotalEnergies Gas & Power',
    title: 'TotalEnergies Business Energy: Contracts',
    description:
      'How TotalEnergies Gas & Power business contracts work for UK SMEs and larger sites, and how to compare their prices against the wider market.',
    relationship: 'Whole-of-market panel',
    cardBlurb:
      'A business-only supplier to more than 200,000 UK sites, from SMEs to industrial and public-sector customers.',
    suits:
      'TotalEnergies Gas & Power supplies only businesses, with more than 200,000 sites across industrial, commercial, public-sector and SME customers. Being business-only, it is a natural one to include when comparing quotes for multi-site and higher-usage customers.',
    contractNotes: [
      'TotalEnergies supplies businesses only, so its contracts and account service are built for commercial customers rather than adapted from household products.',
      'Watch for impersonation scams. TotalEnergies warns of people posing as its staff. A genuine renewal comes from the supplier or your broker, never from an unsolicited caller asking for bank details.',
      'Compare the unit rate and standing charge together, and check the contract end date and notice terms before you sign.',
    ],
    goodFitTrades: ['warehousing-and-logistics', 'construction-contractors', 'care-homes'],
    updatedAt: '2026-12-07',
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
    title: 'SmartestEnergy Business Contracts',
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