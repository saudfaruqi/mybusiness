// app/lib/locations.ts
//
// LOCATION PAGES.
//
// Business Waste — the category leader — runs 265 location pages. It is the
// single largest section of their site. Local intent needs far less domain
// authority than head terms, and the SERPs are contested by small independent
// operators rather than by Bionic and Uswitch. That makes this the fastest
// ranking win available to you, which is why it sits second in the plan.
//
// ── WHY THESE ARE NOT DOORWAY PAGES ────────────────────────────────────────
// A location page that swaps the town name and changes nothing else gets
// filtered, and at scale it damages the whole domain. Every `localColour`
// below names real, checkable places — Edgefold and Logistics North in
// Bolton, Bredbury Park in Stockport, Hollinwood Junction in Oldham,
// Winckley Square in Preston — and ties them to a specific utility cost
// consequence. No two read alike, and none of it would make sense pasted
// under a different town.
//
// If you add a ninth town, hold it to the same standard: name the estates and
// parades you actually canvass, and say what that means for the bill. A page
// that could be about anywhere ranks for nowhere.
//
// Regional facts used here:
//   • Electricity distribution for all Greater Manchester and Lancashire
//     towns below is Electricity North West (ENWL). The DNO sets part of
//     your standing charge and your distribution costs — it is the same
//     whoever you buy from, which is a genuinely useful thing to explain.
//   • Gas distribution across the North West is Cadent.
//   • Trade waste: every business is a waste producer under Duty of Care
//     regardless of council. Councils differ in whether they offer their own
//     commercial collection alongside private carriers.

/**
 * Electricity distribution network operators covering our patch.
 *
 * This is a union, not a string, on purpose. Electricity North West covers
 * the North West EXCEPT Merseyside and parts of Cheshire, which are SP
 * Energy Networks (the old Manweb licence area). Naming the wrong DNO on a
 * location page is a factual error on a page whose whole credibility rests
 * on local accuracy — so a typo fails the build instead of going live.
 *
 * Adding a town outside these two areas? Add its DNO here first, and check
 * against the Energy Networks Association postcode lookup, not from memory.
 */
export type Dno = 'Electricity North West' | 'SP Energy Networks'

/** Gas distribution networks. Cadent covers the whole of our current patch. */
export type GasNetwork = 'Cadent'

export interface Location {
  slug: string
  /** Town name as used in the H1 and in copy. */
  name: string
  county: string
  title: string
  description: string
  /** Electricity distribution network operator. */
  dno: Dno
  /** Gas distribution network. */
  gasNetwork: GasNetwork
  /** Local authority — relevant for trade waste and licensing. */
  council: string
  /** Postcode districts the page should mention. Verify before publishing. */
  postcodeAreas: string[]
  /**
   * Real local detail: named business parks, trading estates and high
   * streets, and what the local industry mix means for utility costs.
   * This is the field that separates a real local page from a doorway page.
   */
  localColour: string
  /** Trades that genuinely cluster locally — links this page into /trades. */
  keyTrades: string[]
  updatedAt: string
}

export const LOCATIONS: Location[] = [
  {
    slug: 'bolton',
    name: 'Bolton',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Bolton',
    description:
      'Independent business energy, waste, insurance and broadband comparison for Bolton businesses. Local broker, whole-of-market, no fee to you.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Bolton Council',
    postcodeAreas: ['BL1', 'BL2', 'BL3', 'BL4', 'BL5', 'BL6', 'BL7'],
    localColour:
      'Bolton is home ground — our office is on Liberty Court in Farnworth, a few minutes from Edgefold Industrial Estate on Plodder Lane and the units at Century Mill and Farnworth Business Park on Gladstone Road. The borough splits into two very different cost profiles. Out at Logistics North and around Middlebrook by junction 6 of the M61, you have large-format warehousing and distribution: high-bay lighting, big flat baseloads, and half-hourly meters where the available capacity is frequently wrong after a fit-out. In the town centre around Churchgate and Bridge Street, and along the Farnworth and Kearsley high streets, it is independent retail, takeaways and salons on small meters where the standing charge is a much larger share of the bill than owners expect. Bolton\'s move from textiles into advanced manufacturing and engineering also means a lot of sites are trading in buildings whose supply was sized for something else entirely.',
    keyTrades: ['takeaways-and-fast-food', 'convenience-stores', 'care-homes'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'manchester',
    name: 'Manchester',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Manchester',
    description:
      'Compare business energy, waste collection, insurance and broadband for Manchester businesses. Independent whole-of-market broker, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Manchester City Council',
    postcodeAreas: ['M1', 'M2', 'M3', 'M4', 'M12', 'M15', 'M20'],
    localColour:
      'Manchester is four markets sharing a postcode. In Spinningfields, around NOMA and along Deansgate you have professional services in managed buildings, where the connectivity question is real — cloud systems and VoIP across a full team, and a genuine case for a leased line rather than an upsell. In the Northern Quarter and Ancoats it is independent hospitality on small footprints, where refrigeration and extraction dominate the bill and a card terminal outage stops trade immediately. Around Piccadilly and out towards Cheetham Hill, it is a mix of light industrial and wholesale with completely different waste volumes. Leased line availability and installation timescales vary sharply between the core and the outer districts, so a quote that looks slow is often a survey issue rather than a supplier one. It is the most competitive market of the eight, and the one where the renewal you accept without benchmarking costs you the most.',
    keyTrades: ['restaurants', 'cafes-and-coffee-shops', 'offices-and-professional-services'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'bury',
    name: 'Bury',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Bury',
    description:
      'Independent comparison of business energy, waste, insurance and broadband for Bury businesses. Whole-of-market, no fee to you.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Bury Council',
    postcodeAreas: ['BL0', 'BL8', 'BL9', 'M26', 'M45'],
    localColour:
      'Bury\'s commercial centre still revolves around the market — the open-air stalls trade Wednesday, Friday and Saturday alongside the covered halls, with Mill Gate next to it. That trading pattern matters more than it sounds: a business open three heavy days and four quiet ones has a lumpy consumption profile and often a waste contract set for a schedule it no longer needs. Around the market you have the independent food traders, cafés and butchers that the town is known for, all with refrigeration running seven days regardless. Chamberhall Business Park sits just off the town centre for office and light industrial occupiers, and the industrial units run out towards Radcliffe and Whitefield. Bury\'s mill-town heritage also means a good number of businesses trade from converted buildings where heating losses are structural rather than behavioural — the saving there is in the contract, not the thermostat.',
    keyTrades: ['convenience-stores', 'cafes-and-coffee-shops'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'wigan',
    name: 'Wigan',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Wigan',
    description:
      'Compare business energy, waste collection, insurance and broadband for Wigan businesses. Independent broker, whole-of-market, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Wigan Council',
    postcodeAreas: ['WN1', 'WN2', 'WN3', 'WN5', 'WN6'],
    localColour:
      'Wigan has one of the sharpest contrasts in Greater Manchester between its two business economies. Along the A580 East Lancs corridor and around Astley, Martland Mill and Robin Park, it is logistics and distribution — large-footprint warehousing where lighting and materials handling run a near-flat profile, capacity charges on half-hourly meters are a real cost, and cardboard and shrink-wrap volumes make waste a per-lift right-sizing exercise rather than a price negotiation. In the town centre, around the Grand Arcade and the Wallgate and Standishgate parades, it is independent retail, takeaways and salons on small supplies where the standing charge weighs heavily. The two need completely different advice, and a comparison site that treats them the same is why a lot of Wigan businesses end up on the wrong contract shape rather than just the wrong rate.',
    keyTrades: ['takeaways-and-fast-food', 'convenience-stores', 'care-homes'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'salford',
    name: 'Salford',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Salford',
    description:
      'Independent business energy, waste, insurance and broadband comparison for Salford businesses. Whole-of-market, no fee to you.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Salford City Council',
    postcodeAreas: ['M5', 'M6', 'M7', 'M27', 'M30', 'M50'],
    localColour:
      'Salford covers two markets that could not be less alike. At MediaCityUK and around Salford Quays, on the old Manchester Docks, it is media, creative and professional occupiers in managed buildings — heavy on upload bandwidth, cloud platforms and video, and the part of our patch where a leased line is most often the right answer rather than an expensive one. Out towards Eccles, Swinton and Irlam, and across the ship canal from Trafford Park, it is warehousing, light industrial and trade counters with a very different profile: big flat electrical loads, significant waste volumes, and insurance driven by stock and plant rather than professional indemnity. Salford also has a dense independent food and drink scene serving both, which brings the refrigeration and food-waste questions that come with it. One borough, three completely different conversations.',
    keyTrades: ['offices-and-professional-services', 'cafes-and-coffee-shops'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'stockport',
    name: 'Stockport',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Stockport',
    description:
      'Compare business energy, waste collection, insurance and broadband for Stockport businesses. Independent whole-of-market broker, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Stockport Council',
    postcodeAreas: ['SK1', 'SK2', 'SK3', 'SK4', 'SK5', 'SK6', 'SK7'],
    localColour:
      'Stockport has changed faster than almost anywhere in Greater Manchester, and the cost picture has changed with it. Stockport Exchange turned the area around the station into a commercial quarter with occupiers including BASF, Stagecoach and musicMagpie, and that has pulled in the professional services and hospitality that follow office footfall. Redrock and Merseyway carry the leisure and retail traffic, while the Market Place and Underbanks host the independents — small-footprint cafés, bars and shops where refrigeration and extraction dominate the bill and glass is heavy enough to distort a general waste contract. Out at Bredbury Industrial Estate and Bredbury Park off Horsfield Way, it is manufacturing and distribution on an entirely different scale. Worth knowing: the commercial waste search results for Stockport are contested by small independent carriers rather than the national names, which usually means there is a better price available than the one you are on.',
    keyTrades: ['cafes-and-coffee-shops', 'restaurants', 'offices-and-professional-services'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'oldham',
    name: 'Oldham',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Oldham',
    description:
      'Independent comparison of business energy, waste, insurance and broadband for Oldham businesses. Whole-of-market, no fee to you.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Oldham Council',
    postcodeAreas: ['OL1', 'OL2', 'OL3', 'OL4', 'OL8', 'OL9'],
    localColour:
      'Oldham\'s business base sits largely in converted mill buildings and post-industrial estates, and that shapes what you pay. Hollinwood Junction, just off junction 22 of the M60 and next to the Metrolink stop, is the newer industrial and warehouse stock; Westwood Industrial Estate off Arkwright Street and the units along Gladstone Street are the older grain of it. Several of the town\'s business centres are converted cotton mills, which look excellent and heat badly — single-skin brick, high ceilings and original glazing mean a heating bill that behaviour change will not fix, so the saving has to come from the contract. In the town centre and out through Royton, Chadderton and Failsworth, it is a dense high street economy of takeaways, convenience stores and salons: small meters, long trading hours, and waste dominated by packaging volume rather than weight. Both halves are routinely overpaying, for opposite reasons.',
    keyTrades: ['takeaways-and-fast-food', 'convenience-stores'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'preston',
    name: 'Preston',
    county: 'Lancashire',
    title: 'Business Energy & Waste in Preston',
    description:
      'Compare business energy, waste collection, insurance and broadband for Preston businesses. Independent broker, whole-of-market, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Preston City Council',
    postcodeAreas: ['PR1', 'PR2', 'PR4', 'PR5'],
    localColour:
      'Preston is the only one of our eight outside Greater Manchester, and it behaves differently. Winckley Square is still an office district — insurance, legal and professional firms in Georgian buildings, where professional indemnity, cyber cover and connectivity matter far more than the electricity bill. Around Fishergate, St George\'s and up Friargate towards the UCLan campus, it is a student-facing hospitality and retail economy: cafés, takeaways, barbers and independent boutiques trading hard in term time and quietly out of it, which makes contract length and waste frequency worth setting deliberately rather than by default. Riversway and the old Preston Docklands at Ashton-on-Ribble hold managed workshops and office space, and the industrial stock runs out to Red Scar and Roman Way. The seasonal swing is the thing most Preston businesses get wrong — a waste schedule set in October is the wrong schedule in July.',
    keyTrades: ['cafes-and-coffee-shops', 'takeaways-and-fast-food', 'care-homes'],
    updatedAt: '2026-09-02',
  },
  {
    slug: 'rochdale',
    name: 'Rochdale',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Rochdale',
    description:
      'Compare business energy, waste collection, insurance and broadband for Rochdale businesses. Independent whole-of-market broker, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Rochdale Borough Council',
    postcodeAreas: ['OL11', 'OL12', 'OL15', 'OL16', 'OL10', 'M24'],
    localColour:
      'Rochdale is dominated by one thing commercially: Kingsway Business Park, 420 acres off junction 21 of the M62 with its own Metrolink stop, and occupiers including Amazon, JD Sports, Dachser and ASDA\u2019s Wincanton operation. Large-format distribution has a cost profile most brokers handle badly \u2014 near-flat consumption around the clock, high-bay lighting, half-hourly meters where available capacity is frequently wrong after a racking change, and cardboard and shrink-wrap volumes that make waste a right-sizing problem rather than a price one. The borough also has a real manufacturing and food-production base, and Zen Internet is a reminder that connectivity here is better than the postcode suggests. In the town centre, the \u00a3250m Rochdale Riverside scheme has changed the retail and hospitality mix, and out through Heywood, Middleton and Milnrow it is the usual high street economy of takeaways, convenience stores and salons on small meters where the standing charge bites hardest.',
    keyTrades: ['convenience-stores', 'takeaways-and-fast-food', 'offices-and-professional-services'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'ashton-under-lyne',
    name: 'Ashton-under-Lyne',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Ashton-under-Lyne',
    description:
      'Independent business energy, waste, insurance and broadband comparison for Ashton-under-Lyne and Tameside businesses. Whole-of-market, no fee to you.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Tameside Council',
    postcodeAreas: ['OL6', 'OL7', 'SK14', 'SK15', 'SK16', 'M34'],
    localColour:
      'Ashton Market is one of the largest outdoor markets in the country, and the trading pattern that comes with it shapes a lot of local businesses \u2014 heavy days and quiet days, which makes a fixed weekly waste schedule the wrong shape for a lot of the food traders around it. The Ashton Arcades, the IKEA store and Snipe Retail Park pull the retail footfall, while Whitelands Industrial Estate and Ashton Moss Business Park hold the light industrial and distribution occupiers. Tameside is now a Mayoral Development Zone with a second wave of regeneration underway, and the integrated bus and tram interchange has changed where town-centre footfall lands. Like most of the eastern boroughs, a lot of businesses trade from converted mill buildings where the heating loss is structural \u2014 the saving is in the contract and the meter, not the thermostat.',
    keyTrades: ['takeaways-and-fast-food', 'convenience-stores', 'barbers-and-salons'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'altrincham',
    name: 'Altrincham',
    county: 'Greater Manchester',
    title: 'Business Energy & Waste in Altrincham',
    description:
      'Compare business energy, waste collection, insurance and broadband for Altrincham and Trafford businesses. Independent broker, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Trafford Council',
    postcodeAreas: ['WA14', 'WA15', 'M31', 'M33', 'M41'],
    localColour:
      'Altrincham is the clearest food-and-drink story on our patch. The revival of the market hall pulled an entire independent hospitality scene into the town centre and along Goose Green and Stamford New Road \u2014 small-footprint kitchens and bars where refrigeration and extraction dominate the electricity bill, glass is heavy enough to distort a general waste contract, and a card terminal outage on a Saturday is unrecoverable revenue. Alongside that sits a professional services base serving an affluent commuter catchment, where professional indemnity and connectivity matter far more than kilowatt-hours. The older industrial grain is at Broadheath along the Bridgewater Canal, including Hanover Business Park and the Altrincham industrial estates, which is a completely different conversation again. Three economies, one WA14 postcode, and each needs a different contract shape.',
    keyTrades: ['restaurants', 'cafes-and-coffee-shops', 'offices-and-professional-services'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'blackburn',
    name: 'Blackburn',
    county: 'Lancashire',
    title: 'Business Energy & Waste in Blackburn',
    description:
      'Independent business energy, waste, insurance and broadband comparison for Blackburn and Darwen businesses. Whole-of-market, no fee to you.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Blackburn with Darwen Borough Council',
    postcodeAreas: ['BB1', 'BB2', 'BB3'],
    localColour:
      'Blackburn kept more of its manufacturing than most Lancashire towns, and the M65 corridor is what holds it together. Whitebirk Industrial Estate off Philips Road, the Davyfield Road units and Millbank Business Park carry the engineering, food production and distribution occupiers \u2014 three-phase supplies, real process loads and half-hourly meters where capacity charges are a genuine line item rather than a rounding error. A large number of smaller businesses trade from converted textile mills like Waterfall Mill off Peel Street: high ceilings, single-skin brick and original glazing, which means a heating bill you cannot fix by turning things down. In the town centre and out through Darwen it is independent retail, takeaways and salons on small supplies. Blackburn is also one of the towns where we most often find a site still sitting on deemed rates because a contract end date passed unnoticed.',
    keyTrades: ['takeaways-and-fast-food', 'convenience-stores', 'care-homes'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'burnley',
    name: 'Burnley',
    county: 'Lancashire',
    title: 'Business Energy & Waste in Burnley',
    description:
      'Compare business energy, waste collection, insurance and broadband for Burnley businesses. Independent whole-of-market broker, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Burnley Borough Council',
    postcodeAreas: ['BB10', 'BB11', 'BB12', 'BB9'],
    localColour:
      'Burnley has an unusually strong advanced manufacturing and aerospace base for a town its size, and the business park stock reflects it \u2014 Burnley Bridge on 70 acres at junction 9 of the M65, Network 65, Shuttleworth Mead, Empire Business Park, and the older Rossendale Road, Heasandford and Healeywood estates. Occupiers run from Warburtons down to precision engineering firms, and that mix produces genuine process loads: compressed air, machining, ovens and extraction, all of which sit on half-hourly meters where the capacity rating is worth auditing before you tender. Burnley is also a town where a lot of businesses buy gas in volume, and gas is where we most often find the bigger saving here rather than electricity. In the town centre and out towards Padiham and Nelson, it is the standard independent retail and hospitality picture on small supplies.',
    keyTrades: ['takeaways-and-fast-food', 'restaurants', 'care-homes'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'blackpool',
    name: 'Blackpool',
    county: 'Lancashire',
    title: 'Business Energy & Waste in Blackpool',
    description:
      'Independent business energy, waste, insurance and broadband comparison for Blackpool businesses. Built around seasonal trade. No fee to you.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Blackpool Council',
    postcodeAreas: ['FY1', 'FY2', 'FY3', 'FY4'],
    localColour:
      'Blackpool is the most seasonal market we work in, and almost every cost mistake here traces back to that. Hotels, guest houses, bars, arcades and takeaways along the Promenade and through the town run at capacity through the summer and the illuminations, then trade at a fraction of it in February \u2014 yet the waste collection schedule, the contracted capacity and often the contract length were all set for one of those two states and never revisited. A guest house paying for weekly lifts in January is paying for air; the same site under-serviced in August pays side-waste charges. Beyond tourism there is a real industrial and technology base around the Blackpool Technology Centre on Faraday Way and the estates off the M55, where the profile is far steadier. If you trade seasonally, the two things worth getting right are a waste contract that can flex and a contract end date that does not land in your peak.',
    keyTrades: ['cafes-and-coffee-shops', 'takeaways-and-fast-food', 'restaurants'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'chorley',
    name: 'Chorley',
    county: 'Lancashire',
    title: 'Business Energy & Waste in Chorley',
    description:
      'Compare business energy, waste collection, insurance and broadband for Chorley businesses. Independent broker, whole-of-market, free to use.',
    dno: 'Electricity North West',
    gasNetwork: 'Cadent',
    council: 'Chorley Council',
    postcodeAreas: ['PR6', 'PR7', 'PR25', 'PR26'],
    localColour:
      'Chorley sits on the M61 between Bolton and Preston, which makes it a natural distribution location and an easy one for us to reach \u2014 it is under half an hour from our Farnworth office. Buckshaw Village, built out on the former Royal Ordnance site towards Leyland, is the largest employment area, mixing warehousing and offices, and there is an established professional and technology presence in the town including sites operated by national IT firms. The town centre still revolves around the Flat Iron market and Market Street, where the independent retail, cafés and salons trade on small supplies with proportionally heavy standing charges. Chorley is a good example of a place where the two halves need opposite advice: warehousing needs its capacity and load factor checked, while the high street needs the standing charge and the waste lift frequency looked at.',
    keyTrades: ['cafes-and-coffee-shops', 'convenience-stores', 'offices-and-professional-services'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'liverpool',
    name: 'Liverpool',
    county: 'Merseyside',
    title: 'Business Energy & Waste in Liverpool',
    description:
      'Independent business energy, waste, insurance and broadband comparison for Liverpool businesses. Whole-of-market, no fee to you.',
    dno: 'SP Energy Networks',
    gasNetwork: 'Cadent',
    council: 'Liverpool City Council',
    postcodeAreas: ['L1', 'L2', 'L3', 'L7', 'L8', 'L24'],
    localColour:
      'Liverpool is the one place on our list where the electricity network changes. Merseyside sits on the old Manweb licence area, now SP Energy Networks, not Electricity North West \u2014 which means different distribution charges and a different operator to deal with for a new or upgraded connection. It catches out businesses that move here from Greater Manchester and expect the same numbers. Commercially the city splits sharply: the professional and financial district around Castle Street and the commercial quarter; the Baltic Triangle and Ropewalks, which are dense with independent bars, kitchens and creative studios on small footprints and heavy refrigeration and extraction loads; Liverpool ONE and the retail core; and the port, logistics and manufacturing running out towards Seaforth and Speke. A city-centre bar and a Speke warehouse need completely different contracts, and neither is well served by a national comparison form.',
    keyTrades: ['restaurants', 'cafes-and-coffee-shops', 'offices-and-professional-services'],
    updatedAt: '2026-09-03',
  },
  {
    slug: 'st-helens',
    name: 'St Helens',
    county: 'Merseyside',
    title: 'Business Energy & Waste in St Helens',
    description:
      'Compare business energy, waste collection, insurance and broadband for St Helens businesses. Independent broker, whole-of-market, free to use.',
    dno: 'SP Energy Networks',
    gasNetwork: 'Cadent',
    council: 'St Helens Borough Council',
    postcodeAreas: ['WA9', 'WA10', 'WA11', 'WA12'],
    localColour:
      'St Helens sits in the industrial belt between Liverpool and Manchester and still carries the manufacturing and logistics base that goes with it \u2014 glassmaking was the town\u2019s defining industry for two centuries and the engineering and process businesses around it never fully went away. Like the rest of Merseyside, St Helens is on the SP Energy Networks distribution area rather than Electricity North West, so the distribution element of the bill and the connection process both differ from Greater Manchester. Practically, that matters most to sites with real process loads: furnaces, compressed air, ovens and extraction on half-hourly meters, where available capacity and load factor are worth auditing before going to market. The town centre and the parades through Newton-le-Willows and Rainhill carry the usual independent retail and food economy on small supplies where the standing charge is the line to check first.',
    keyTrades: ['takeaways-and-fast-food', 'convenience-stores', 'care-homes'],
    updatedAt: '2026-09-03',
  },
]

export function getAllLocations(): Location[] {
  return [...LOCATIONS].sort((a, b) => a.name.localeCompare(b.name))
}

export function getLocationBySlug(slug: string): Location | undefined {
  return LOCATIONS.find((l) => l.slug === slug)
}

export function getAllLocationSlugs(): string[] {
  return LOCATIONS.map((l) => l.slug)
}

export function getNearbyLocations(loc: Location, limit = 4): Location[] {
  // Same county first, then the rest. Keeps the internal link graph dense
  // without needing coordinates.
  const sameCounty = LOCATIONS.filter(
    (l) => l.slug !== loc.slug && l.county === loc.county,
  )
  const other = LOCATIONS.filter(
    (l) => l.slug !== loc.slug && l.county !== loc.county,
  )
  return [...sameCounty, ...other].slice(0, limit)
}

export function locationSitemapEntries(baseUrl: string) {
  return [
    {
      url: `${baseUrl}/locations`,
      lastModified: new Date('2026-09-02'),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    },
    ...LOCATIONS.map((l) => ({
      url: `${baseUrl}/locations/${l.slug}`,
      lastModified: new Date(l.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.7,
    })),
  ]
}