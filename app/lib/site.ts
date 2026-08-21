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
  // Registered office address as filed at Companies House.
  address: {
    street: "TODO",
    locality: "Bolton",
    region: "Greater Manchester",
    postcode: "TODO",
    country: "GB",
  },

  // Your ADR / redress scheme. Ofgem requires suppliers to only work with
  // TPIs in a Qualifying Dispute Settlement Scheme for microbusiness
  // contracts. Put the real one here, or delete the footer line entirely.
  adrScheme: "TODO", // e.g. "Energy Ombudsman", "UIA", "Dispute Resolution Ombudsman"
  adrSchemeUrl: "TODO",

  // ICO data protection registration number.
  icoNumber: "TODO",

  // Real, live profiles only. Delete any you do not have —
  // schema.org sameAs pointing at 404s is a wasted signal.
  social: {
    linkedin: "https://www.linkedin.com/company/mybusinessdeals",
    // facebook: "",   // add only when live
    // instagram: "",  // account currently disabled — leave out
  },
} as const;

export const SUPPLIER_COUNT = 30; // keep consistent everywhere on the site