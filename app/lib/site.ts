// lib/site.ts
// Single source of truth. Every file imports from here so the host,
// phone number and company details can never drift apart again.

export const SITE = {
  name: "mybusinessdeals",
  legalName: "My Energy Deals Ltd",

  // Google returns "These are results for my business deals — search instead
  // for mybusinessdeals" on a brand query. It does not recognise the closed-up
  // form as a word, so branded searches leak to generic results (EE Business,
  // Love Business, and two unrelated "BUSINESS DEALS LTD" Companies House
  // records). The site writes "mybusinessdeals" 5,410 times and the spaced
  // form zero times, while the Google Business Profile is "My Business Deals".
  // These alternates are what let Google reconcile the two.
  alternateNames: ["My Business Deals", "mybusinessdeals.co.uk", "My Energy Deals Ltd"],

  // Names for the WebSite entity, which is what Google's site-name system
  // reads. The legal name belongs to the company, not the website, so it is
  // deliberately left out here. Brand spelling confirmed by the owners
  // (5 Nov 2026): "mybusinessdeals" or "My Business Deals" — never
  // "MyBusinessDeals".
  siteAlternateNames: ["My Business Deals", "mybusinessdeals.co.uk"],

  // Pick ONE host and 301 the other at DNS/hosting level.
  // This must match your live serving host exactly.
  url: "https://www.mybusinessdeals.co.uk",

  // Real trading details
  phone: "0161 470 2343",
  phoneE164: "+441614702343",
  email: "hello@mybusinessdeals.co.uk",

  companiesHouseNumber: "15509088",

  // ── FILL THESE IN BEFORE DEPLOY ─────────────────────────────────────────
  // Registered office as filed at Companies House (verified — company 15509088).
  // Shown ONLY on /privacy/ and /terms/ as the legal trading disclosure (owner,
  // 9 Dec 2026: the office address is not published anywhere else). A virtual
  // office is coming: when the registered office changes at Companies House,
  // change it here and rebuild.
  address: {
    street: "5 Liberty Court, Farnworth",
    locality: "Bolton",
    region: "Greater Manchester",
    postcode: "BL4 9HW",
    country: "GB",
  },

  // Verified against OS/ONS postcode data for BL4 9HW (Bolton, Greater
  // Manchester). Required for LocalBusiness eligibility — without geo, a
  // ProfessionalService entity gets no local treatment at all.
  geo: {
    latitude: 53.545859,
    longitude: -2.400849,
  },

  // Places the local pages target. Drives schema areaServed and is the
  // single source of truth for app/[location] page generation.
  // Matches the towns already targeted by the outbound prospecting pipeline.
  serviceAreas: [
    "Bolton",
    "Manchester",
    "Bury",
    "Wigan",
    "Salford",
    "Stockport",
    "Oldham",
    "Preston",
  ],

  // Office hours, as actually staffed. Do not publish hours you don't keep —
  // Google surfaces these in the local pack and "permanently closed" style
  // corrections come from user reports against them.
  openingHours: {
    days: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
    opens: "09:00",
    // Confirmed by Mohammed, 22 Oct 2026: Mon–Fri 9am–5pm. Previously 17:30
    // here and 9am–6pm on /contact/, so Google and the page disagreed.
    closes: "17:00",
  },

  // Qualifying ADR / redress scheme.
  //
  // Since December 2022, Ofgem licence conditions require energy suppliers to
  // work only with TPIs registered to a Qualifying Dispute Settlement Scheme
  // for microbusiness contracts. In practice that makes registration
  // effectively mandatory for any broker placing contracts — enforced through
  // the suppliers rather than directly on the broker.
  //
  // There are three qualifying providers. Set this to the one My Energy Deals
  // Ltd actually holds. It defaults to the Energy Ombudsman because that is
  // the scheme the large majority of registered brokers use (1,800+
  // onboarded), but CONFIRM IT — naming the wrong scheme on a complaints page
  // is a compliance problem, not a typo.
  //
  //   Energy Ombudsman            https://www.energyombudsman.org
  //   Dispute Resolution Ombudsman https://www.disputeresolutionombudsman.org
  //   Utilities Intermediaries Association (UIA)  https://uia.org.uk
  adrScheme: "Energy Ombudsman",
  adrSchemeUrl: "https://www.energyombudsman.org",

  // ICO data protection registration number for My Energy Deals Ltd.
  icoNumber: "ZB724251",

  // FCA-authorised insurance partner. Used as the named reviewer on
  // insurance content — this is a genuine E-E-A-T signal and the reason
  // insurance pages can outrank generalist comparison sites.
  insurancePartner: {
    name: "Arkwright Insurance Brokers Limited",
    fcaFirmReference: "434855",
  },

  // Real, live profiles only. Delete any you do not have —
  // schema.org sameAs pointing at 404s is a wasted signal.
  social: {
    linkedin: "https://www.linkedin.com/company/mybusinessdeals",
    // The page linked from the Google Business Profile. sameAs must match the
    // profile Google already associates with the business.
    facebook: "https://www.facebook.com/p/MyBusiness-Deals-61590896460387/",
    instagram: "https://www.instagram.com/mybusinessdeals",

    // Paste the Google Business Profile URL here the moment it is verified.
    // It is the strongest sameAs signal available to a local service business.
    // The profile was claimed and verified in September 2026 — get the public
    // URL from the profile ("Share" → copy link, the maps.app.goo.gl/… or
    // google.com/maps/place/… form) and paste it below. Leave empty until you
    // have it; sameAs pointing at nothing is a wasted signal.
    googleBusinessProfile: "",
  },

  // Authority links that identify WHICH company this is. Without these the
  // brand name floats free and Google attaches it to whatever entity looks
  // closest — which is how two unrelated "BUSINESS DEALS LTD" Companies House
  // records ended up ranking on a branded search. These are not social
  // profiles, so they live separately and are appended to sameAs in schema.ts.
  authorityProfiles: {
    companiesHouse:
      "https://find-and-update.company-information.service.gov.uk/company/15509088",
    trustpilot: "https://uk.trustpilot.com/review/mybusinessdeals.co.uk",
  },
} as const;

/**
 * Social share image (Facebook, LinkedIn, WhatsApp, X).
 *
 * Next.js REPLACES — does not merge — a parent's openGraph when a page sets
 * its own, so every page with an openGraph block must list this image or it
 * shares with no picture. The 22 Oct 2026 crawl found 78 of 85 pages doing
 * exactly that. Spread it into each page: `openGraph: { images: [OG_IMAGE], ... }`.
 */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "mybusinessdeals — compare business energy, insurance, waste and broadband",
  type: "image/png",
} as const;

export const SUPPLIER_COUNT = 30; // keep consistent everywhere on the site