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

// Guards against empty or placeholder values leaking into live JSON-LD.
// Kept as a safety net for any future field that is added before
// real details are filled in — never let those render as structured data,
// since publishing a fake postal address is worse than omitting one.
const isFilled = (v: string) => Boolean(v) && v.trim().length > 0;

const hasCompleteAddress =
  isFilled(SITE.address.street) && isFilled(SITE.address.postcode);

export const organisationSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: SITE.name,
      // Google treats "mybusinessdeals" as a misspelling of "my business
      // deals" and rewrites the query. alternateName is the documented way to
      // tell it the closed-up form and the spaced form are the same entity —
      // which also reconciles the site with the Google Business Profile, where
      // the business is listed as "My Business Deals".
      alternateName: [...SITE.alternateNames],
      legalName: SITE.legalName,
      url: SITE.url,
      logo: {
        "@type": "ImageObject",
        url: `${SITE.url}/logo.png`,
      },
      description: `Independent UK broker comparing business energy, insurance, waste collection and broadband from ${SUPPLIER_COUNT}+ suppliers.`,
      telephone: SITE.phoneE164,
      email: SITE.email,
      // A bare string identifier tells Google nothing about what the number
      // is. PropertyValue names the register, which is what lets it bind this
      // entity to the correct Companies House record instead of guessing.
      identifier: {
        "@type": "PropertyValue",
        name: "Companies House company number",
        value: SITE.companiesHouseNumber,
      },
      ...(hasCompleteAddress
        ? {
            address: {
              "@type": "PostalAddress",
              streetAddress: SITE.address.street,
              addressLocality: SITE.address.locality,
              addressRegion: SITE.address.region,
              postalCode: SITE.address.postcode,
              addressCountry: SITE.address.country,
            },
          }
        : {}),
      ...(SITE.geo
        ? {
            geo: {
              "@type": "GeoCoordinates",
              latitude: SITE.geo.latitude,
              longitude: SITE.geo.longitude,
            },
          }
        : {}),
      // A single "Country" areaServed tells Google nothing about local
      // relevance. Naming the actual towns is what lets the location pages
      // and the Google Business Profile reinforce each other.
      areaServed: [
        { "@type": "Country", name: "United Kingdom" },
        ...SITE.serviceAreas.map((name) => ({ "@type": "City", name })),
      ],
      openingHoursSpecification: {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [...SITE.openingHours.days],
        opens: SITE.openingHours.opens,
        closes: SITE.openingHours.closes,
      },
      // Free to the client, paid by supplier commission. Stating this
      // explicitly matches the on-page copy and the Ofgem disclosure position.
      isAcceptingNewCustomers: true,
      priceRange: "Free to compare",
      knowsAbout: [
        "Business energy comparison",
        "Business gas and electricity contracts",
        "Deemed and out-of-contract energy rates",
        "Commercial waste collection and Duty of Care",
        "Business insurance",
        "Business broadband and leased lines",
      ],
      // Social profiles alone don't disambiguate a company — anyone can make
      // those. The Companies House and Trustpilot records are what pin this
      // name to a specific legal entity, so they belong in sameAs too.
      // Empty values are still filtered out, so the Google Business Profile
      // link starts contributing automatically once site.ts has it.
      sameAs: [
        ...Object.values(SITE.social),
        ...Object.values(SITE.authorityProfiles),
      ].filter(isFilled),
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
      url: `${SITE.url}/`,
      name: SITE.name,
      // Google's site-name system reads WebSite.name and alternateName on the
      // homepage. Without the spaced form it has nothing tying a search for
      // "my business deals" to this site.
      alternateName: [...SITE.siteAlternateNames],
      publisher: { "@id": ORG_ID },
      inLanguage: "en-GB",
    },
  ],
};

/** Per-service-page schema. Call from each service page's server component. */
/**
 * Absolute canonical URL for structured data.
 *
 * next.config.js sets `trailingSlash: true`, so every page is served at
 * /path/ and /path issues a 301. Schema was emitting the slashless form in
 * `url`, `item` and `@id` — 260 of them across the site — which meant every
 * BreadcrumbList, Service, Article and Person entity pointed at a redirect.
 *
 * Google expects a breadcrumb `item` to be the canonical URL. When it is a
 * redirect the trail is discounted, which is why breadcrumbs were not
 * rendering in results. The same mismatch weakens every other entity that
 * references a page by URL.
 *
 * Everything that builds a schema URL goes through here.
 */
export function absUrl(path: string): string {
  if (!path || path === "/") return `${SITE.url}/`;
  const [bare, hash] = path.split("#");
  // Leave real files alone — /og-image.png must not become /og-image.png/
  const last = bare.split("/").pop() ?? "";
  const isFile = last.includes(".");
  const withSlash = isFile || bare.endsWith("/") ? bare : `${bare}/`;
  return `${SITE.url}${withSlash}${hash ? `#${hash}` : ""}`;
}

export function serviceSchema(opts: {
  name: string;
  description: string;
  path: string;
  /** Pass a town name on location pages so the Service is locally scoped. */
  areaServed?: string;
  /** Service type — helps Google classify the page beyond the name string. */
  serviceType?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name: opts.name,
    description: opts.description,
    url: absUrl(opts.path),
    provider: { "@id": ORG_ID },
    ...(opts.serviceType ? { serviceType: opts.serviceType } : {}),
    areaServed: opts.areaServed
      ? { "@type": "City", name: opts.areaServed }
      : { "@type": "Country", name: "United Kingdom" },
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
      item: absUrl(item.path),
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

/**
 * Article schema.
 *
 * `author` is a Person, not an Organization. On money topics — insurance,
 * energy pricing — Google explicitly weights a named, accountable author.
 * An Organization author is the weakest possible signal here.
 *
 * `reviewedBy` is optional and should be used on regulated content
 * (insurance) to name the FCA-authorised reviewer.
 */
export function articleSchema(opts: {
  title: string;
  description: string;
  path: string;
  publishedAt: string;
  updatedAt: string;
  author: { name: string; role?: string; url?: string };
  reviewedBy?: { name: string; identifier?: string };
  image?: string;
  wordCount?: number;
}) {
  const url = absUrl(opts.path);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: opts.title,
    description: opts.description,
    url,
    datePublished: opts.publishedAt,
    dateModified: opts.updatedAt,
    inLanguage: "en-GB",
    author: {
      "@type": "Person",
      name: opts.author.name,
      ...(opts.author.role ? { jobTitle: opts.author.role } : {}),
      ...(opts.author.url ? { url: absUrl(opts.author.url) } : {}),
      worksFor: { "@id": ORG_ID },
    },
    ...(opts.reviewedBy
      ? {
          reviewedBy: {
            "@type": "Organization",
            name: opts.reviewedBy.name,
            ...(opts.reviewedBy.identifier
              ? { identifier: opts.reviewedBy.identifier }
              : {}),
          },
        }
      : {}),
    ...(opts.wordCount ? { wordCount: opts.wordCount } : {}),
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": `${SITE.url}/#website` },
    image: opts.image ? absUrl(opts.image) : `${SITE.url}/og-image.png`,
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
  };
}

/**
 * HowTo schema for step-by-step guides.
 *
 * Only use where the page visibly renders the same numbered steps. The
 * switching guides are procedural and were being marked up as plain
 * Articles, which forfeits the step-list treatment in results.
 */
export function howToSchema(opts: {
  name: string;
  description: string;
  path: string;
  totalTime?: string; // ISO 8601 duration, e.g. "PT20M"
  /** `anchor` must match an id that is actually rendered on the page. */
  steps: { name: string; text: string; anchor?: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: opts.name,
    description: opts.description,
    ...(opts.totalTime ? { totalTime: opts.totalTime } : {}),
    step: opts.steps.map((st, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: st.name,
      text: st.text,
      ...(st.anchor ? { url: absUrl(`${opts.path}#${st.anchor}`) } : {}),
    })),
  };
}

/**
 * Person schema for author pages. A named author with a real, crawlable
 * bio page is what turns `author: Person` from a string into an entity.
 */
export function personSchema(opts: {
  name: string;
  role: string;
  bio: string;
  path: string;
  sameAs?: string[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": absUrl(`${opts.path}#person`),
    name: opts.name,
    jobTitle: opts.role,
    description: opts.bio,
    url: absUrl(opts.path),
    worksFor: { "@id": ORG_ID },
    ...(opts.sameAs && opts.sameAs.length ? { sameAs: opts.sameAs } : {}),
  };
}