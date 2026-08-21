// lib/schema.ts
// One consolidated @graph instead of six overlapping blocks.
//
// REMOVED DELIBERATELY — do not add back:
//   • aggregateRating      → you have no reviews. Fabricated review markup is a
//                            Google spam manual action. Add ONLY when you have
//                            real, verifiable reviews (and prefer letting
//                            Trustpilot serve them).
//   • FAQPage (global)     → schema must match FAQs visibly rendered on THAT page.
//                            Use faqSchema() on a page that actually shows them.
//   • WebSite SearchAction → you have no /search route.
//   • BreadcrumbList(Home) → meaningless as a global single-item list.
//                            Use breadcrumbSchema() per page instead.
//   • FinancialService     → you are an introducer, not a lender or insurer.
//                            Your own footer says so. ProfessionalService is correct.

import { SITE, SUPPLIER_COUNT } from "./site";

const ORG_ID = `${SITE.url}/#organization`;

export const organisationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: SITE.name,
      legalName: SITE.legalName,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/logo.png`,
      },
      description: `Independent UK broker comparing business energy, insurance, waste collection and broadband from ${SUPPLIER_COUNT}+ suppliers.`,
      telephone: SITE.phoneE164,
      email: SITE.email,
      identifier: SITE.companiesHouseNumber,
      address: {
        "@type": "PostalAddress",
        streetAddress: SITE.address.street,
        addressLocality: SITE.address.locality,
        addressRegion: SITE.address.region,
        postalCode: SITE.address.postcode,
        addressCountry: SITE.address.country,
      },
      areaServed: { "@type": "Country", name: "United Kingdom" },
      sameAs: Object.values(SITE.social).filter(Boolean),
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Business utility comparison",
        itemListElement: [
          "Business energy comparison",
          "Business insurance comparison",
          "Commercial waste collection comparison",
          "Business broadband comparison",
        ].map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
    {
      "@type": "WebSite",
      "@id": `${SITE.url}/#website`,
      url: SITE.url,
      name: SITE.name,
      publisher: { "@id": ORG_ID },
      inLanguage: "en-GB",
    },
  ],
};

/** Per-service-page schema. Call from each service page's server component. */
export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: `${SITE.url}${opts.path}`,
    provider: { "@id": ORG_ID },
    areaServed: { "@type": "Country", name: "United Kingdom" },
  };
}

/** Breadcrumbs. Pass the real trail for the page you're on. */
export function breadcrumbSchema(
  trail: { name: string; path: string }[]
) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE.url}${item.path}`,
    })),
  };
}

/**
 * FAQ schema — ONLY use on a page that visibly renders these exact
 * questions and answers to users. Never in a shared layout.
 */
export function faqSchema(faqs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

/** Blog post schema for when the blog ships. */
export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  author: string;
  image?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    url: `${SITE.url}${opts.path}`,
    datePublished: opts.publishedAt,
    dateModified: opts.updatedAt,
    author: { "@type": "Person", name: opts.author },
    publisher: { "@id": ORG_ID },
    image: opts.image ? `${SITE.url}${opts.image}` : `${SITE.url}/og-image.png`,
    mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}${opts.path}` },
  };
}