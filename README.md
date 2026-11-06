# mybusinessdeals.co.uk

Marketing site for mybusinessdeals (My Energy Deals Ltd). Next.js 14 app router,
exported as static HTML (`output: "export"`), Tailwind CSS, GSAP for motion.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # writes the static site to out/
```

`out/` is the deployable site. It is build output and is not committed.

## Where things live

- `app/lib/site.ts`: company details, phone, addresses, registrations. Every page reads from here.
- `app/lib/*.ts`: page data (blog posts, trades, locations, suppliers, bins, insurance covers, FAQs).
- `app/lib/schema.ts`: JSON-LD structured data helpers.
- `tailwind.config.js` and `app/globals.css`: the design system. Brand colours are named
  tokens (`brand`, `amber`, `ink`, `paper`, `cream`, ...) and shared classes
  (`.btn-primary`, `.card`, `.field`, `.eyebrow`, ...). Use these instead of hex values.
- `components/ui/`: shared building blocks (`Reveal` scroll animation, `SectionHeading`,
  `CountUp`, `TrustStrip`, `Breadcrumbs`).
- `public/api/submit-lead.php`: the lead form endpoint on the live host. Its `$LEAD_FIELDS`
  list is the contract: a form field not in that list is silently dropped.

## Rules worth keeping

- Never hide content for an animation (no starting at opacity 0). Respect reduced motion.
- No invented testimonials, reviews, savings figures or awards. See `components/Testimonials.tsx`.
- Change a page's date in `app/sitemap.ts` in the same commit as its content.
