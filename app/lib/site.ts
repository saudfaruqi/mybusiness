// lib/site.ts
// Single source of truth. Every file imports from here so the host,
// phone number and company details can never drift apart again.

export const SITE = {
  name: "mybusinessdeals",
  legalName: "My Energy Deals Ltd",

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
    closes: "17:30",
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
    facebook: "https://www.facebook.com/mybusinessdeals",
    instagram: "https://www.instagram.com/mybusinessdeals",

    // Paste the Google Business Profile URL here the moment it is verified.
    // It is the strongest sameAs signal available to a local service business
    // and it currently does not exist. Leave empty until live — schema.org
    // sameAs pointing at nothing is a wasted signal.
    googleBusinessProfile: "",
  },
} as const;

export const SUPPLIER_COUNT = 30; // keep consistent everywhere on the site