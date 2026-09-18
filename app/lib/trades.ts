// app/lib/trades.ts
//
// TRADE PAGES — the gap no competitor fills.
//
// Bionic runs 137 insurance-by-trade pages. Business Waste runs 47
// waste-by-sector pages. They cover the SAME trades — cafés, barbers,
// butchers, care homes, gyms, hotels — but each covers one service only,
// because neither brokers all four.
//
// You do. One page per trade covering energy, waste, insurance and
// connectivity together is a page type that does not currently exist in this
// market, and it is the only asset here a single-service competitor cannot
// copy without becoming a different company.
//
// ── THE RULE THAT MAKES OR BREAKS THIS ─────────────────────────────────────
// Bionic's barber insurance page is 2,201 words of genuinely barber-specific
// substance. A trade page that swaps the noun and keeps the boilerplate is a
// doorway page, and Google filters those as spam — it will cost you more than
// publishing nothing. Every section below must say something that is only
// true of THIS trade. If a paragraph would read identically for a florist and
// a foundry, delete it.
//
// Ten researched trades beat sixty templated ones, and the ten will still be
// ranking in two years.
//
// All price ranges are the same figures already published in the blog
// (lib/posts.ts) so the site never contradicts itself. When you refresh those,
// refresh these in the same commit.

import type { ContentBlock, FAQItem } from './posts'

export interface TradeSection {
  /** Short lead line rendered under the section heading. */
  summary: string
  body: ContentBlock[]
}

export interface Trade {
  slug: string
  /** Plural, as a business owner would say it. Used in the H1. */
  name: string
  /** Singular, for mid-sentence use: "a care home", "a café". */
  singular: string
  title: string          // <title>
  description: string    // meta description, 140–160 chars
  /** One-line positioning used on the hub page card. */
  cardBlurb: string
  /** The thing that actually costs this trade money. Rendered as the lead. */
  intro: ContentBlock[]
  energy: TradeSection
  waste: TradeSection
  insurance: TradeSection
  connectivity: TradeSection
  faqs: FAQItem[]
  /** Slugs of related trades — drives the in-page related block. */
  related: string[]
  /** Blog slugs that genuinely help this trade. Keeps the blog connected. */
  guides: string[]
  updatedAt: string
}

export const TRADES: Trade[] = [
  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'care-homes',
    name: 'Care homes',
    singular: 'a care home',
    title: 'Care Home Running Costs (UK, 2026)',
    description:
      'What UK care homes pay for energy, clinical waste, insurance and connectivity in 2026 — and the cost drivers specific to residential care.',
    cardBlurb:
      'The highest energy baseload of any SME sector, plus clinical waste duties most brokers get wrong.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'Care homes carry a cost profile that looks nothing like a typical small business. Heating and hot water run continuously rather than to opening hours, waste is split across streams that carry statutory duties, and insurance has to cover regulated activity rather than just premises and public liability. The result is that generic comparison sites price care homes badly, because they price them like offices.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Care homes run a 24/7 baseload — the usual "switch off at night" advice saves almost nothing here.',
          'Clinical and offensive waste are separate streams with separate carriers, consignment paperwork and costs.',
          'Regulated activity means the insurance conversation starts with abuse and service-user cover, not public liability.',
          'Nurse call, telecare and care-management systems make connectivity a resident-safety issue, not an IT preference.',
        ],
      },
    ],
    energy: {
      summary:
        'A near-flat 24-hour load profile, dominated by space heating and hot water.',
      body: [
        {
          type: 'paragraph',
          text:
            'Most SMEs use energy in a daytime peak and almost nothing overnight. A care home does not. Space heating is held at higher-than-domestic temperatures around the clock because residents are sedentary and vulnerable to cold, hot water demand is continuous, and laundry frequently runs seven days a week. That flat profile changes the economics: suppliers price a predictable, high load-factor site differently from a spiky one, and the difference is worth negotiating rather than accepting the first renewal quote.',
        },
        {
          type: 'paragraph',
          text:
            'The practical consequence is that the standard efficiency advice is close to useless. Turning things off at night is not available to you. The savings in a care home come from the contract, the standing charge, and whether the meter and capacity are correctly rated — not from behaviour change.',
        },
        {
          type: 'list',
          items: [
            'Check whether you are on a half-hourly meter. Larger homes often are, which changes both how you are billed and which suppliers will quote.',
            'Check your available capacity (kVA) if you are half-hourly. Homes that added a passenger lift, extra laundry capacity or air conditioning often pay for capacity they never use — or get penalised for exceeding what they have.',
            'Because your load factor is high and predictable, you are a more attractive customer than a shop. Say so when tendering.',
            'Gas standing charges vary by region and meter type and are worth checking separately from the unit rate — on a continuous-use site they are a smaller share of the bill than most owners assume, so a low standing charge with a poor unit rate is usually a bad trade.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'The out-of-contract trap costs care homes more than most',
          text:
            'Deemed and out-of-contract electricity commonly runs 33–45p per kWh against 23–30p on a negotiated fixed contract. On a site consuming around the clock, that gap compounds faster than it does anywhere else. Rolling off a contract unnoticed is the single most expensive mistake in this sector.',
        },
      ],
    },
    waste: {
      summary:
        'Three or four separate streams, each with its own carrier requirements and paperwork.',
      body: [
        {
          type: 'paragraph',
          text:
            'Care home waste is not one contract. Depending on the level of care you provide you will be handling general waste, mixed recycling, food waste, offensive (hygiene) waste, and — where nursing care is delivered — infectious clinical waste and sharps. Each has different storage requirements, different collection frequencies and different carriers, and the compliance burden sits with you as the producer, not with whoever collects it.',
        },
        {
          type: 'table',
          caption: 'Typical care home waste streams',
          headers: ['Stream', 'What it covers', 'Why it is priced separately'],
          rows: [
            ['General waste', 'Non-recyclable operational waste', 'Standard per-lift pricing'],
            ['Mixed recycling', 'Card, paper, plastics, cans', 'Often cheaper per lift than general — worth right-sizing'],
            ['Food waste', 'Kitchen preparation and plate waste', 'Separate collection is now expected of most producers; segregating it usually reduces general waste volume'],
            ['Offensive / hygiene', 'Incontinence products, non-infectious', 'High volume in residential care; needs a licensed carrier and correct packaging'],
            ['Infectious clinical', 'Where nursing care is delivered', 'Consignment-noted, incinerated or alternative-treated; the most expensive stream per kilo'],
            ['Sharps', 'Where injections are administered', 'Rigid UN-approved containers, separate consignment'],
          ],
        },
        {
          type: 'paragraph',
          text:
            'The most common overspend we see is offensive waste being collected at a frequency set when the home opened and never revisited, or hygiene waste being put through a clinical waste contract at clinical waste prices. Those are different streams at very different costs, and the classification is worth auditing.',
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Duty of Care is yours, not your carrier\u2019s',
          text:
            'You must be able to produce waste transfer notes and, for clinical waste, consignment notes on request. Keeping them is a legal obligation on the producer. Any carrier who is vague about supplying them is a carrier to leave.',
        },
      ],
    },
    insurance: {
      summary:
        'Regulated activity cover comes first. Premises cover is the easy part.',
      body: [
        {
          type: 'paragraph',
          text:
            'A care home\u2019s insurance conversation starts in a different place from most businesses. Employers\u2019 liability is a legal requirement as soon as you have staff, and public liability is standard, but the covers that actually determine whether a claim is paid are the ones specific to regulated care: abuse cover, cover for service-user money and property, medical malpractice or treatment risk where clinical care is delivered, and regulatory defence costs if you face an investigation.',
        },
        {
          type: 'list',
          items: [
            'Employers\u2019 liability \u2014 legally required, minimum \u00a35 million, and care homes typically carry more.',
            'Public liability \u2014 covers residents and visitors; check the limit against any local authority or NHS contract you hold, as commissioners often specify a minimum.',
            'Abuse cover \u2014 frequently excluded or sub-limited on generic policies. In residential care this is the cover you cannot afford to have wrong.',
            'Service-user money and property \u2014 covers residents\u2019 possessions and any funds you hold on their behalf.',
            'Medical malpractice / treatment risk \u2014 needed where nursing or clinical care is delivered, not just personal care.',
            'Regulatory defence and legal expenses \u2014 covers the cost of responding to an inspection or investigation.',
            'Business interruption \u2014 in a home you cannot simply close, this needs to reflect the real cost of continuing to house and staff residents through an incident.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Do not benchmark a care home on price alone',
          text:
            'Two quotes that look similar can differ enormously on the abuse cover sub-limit and on whether treatment risk is included at all. The cheaper policy is often cheaper because it does not cover the thing most likely to produce a large claim. Compare the schedule, not the premium.',
        },
      ],
    },
    connectivity: {
      summary:
        'Nurse call, telecare and electronic care records make this a safety system.',
      body: [
        {
          type: 'paragraph',
          text:
            'Connectivity in a care home is not an office convenience. Electronic care planning systems, medication administration records, telecare and monitoring, and increasingly nurse call systems all depend on the connection staying up. A home also has to cover a physical footprint that domestic-grade equipment was never designed for — multiple floors, thick walls, and residents\u2019 rooms where staff need coverage.',
        },
        {
          type: 'list',
          items: [
            'Standard business fibre typically runs \u00a325\u2013\u00a360 a month and is enough for many single-site homes.',
            'A leased line \u2014 typically \u00a3200\u2013\u00a3600+ a month \u2014 becomes worth it when downtime affects resident safety systems, or across a group where sites share a care records platform.',
            'Whatever you choose, ask specifically about the fix-time SLA. "Best efforts" support is not appropriate for a system that clinical records depend on.',
            'Site survey the coverage, not just the line. A fast connection at the router is irrelevant if the first floor has no signal.',
            'The analogue phone switch-off affects legacy nurse call and telecare equipment that dials out. If your system is analogue, that migration is a project, not a swap.',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Why is our care home energy bill so much higher than a similar-sized office?',
        a:
          'Because you run a 24-hour load. An office consumes for roughly 45 hours a week; a care home heats, lights and provides hot water continuously, and usually runs laundry seven days a week. Per square metre, residential care is one of the most energy-intensive SME sectors in the UK. The saving is in the contract and the meter setup rather than in usage reduction.',
      },
      {
        q: 'Is offensive waste the same as clinical waste?',
        a:
          'No, and confusing the two is expensive. Offensive or hygiene waste \u2014 incontinence products and similar, where there is no infection risk \u2014 is non-infectious and costs considerably less to dispose of than infectious clinical waste. Homes that put everything through a clinical contract routinely overpay. The classification should be reviewed against the care you actually deliver.',
      },
      {
        q: 'Does our public liability policy cover allegations of abuse?',
        a:
          'Often not, or only to a low sub-limit. Abuse cover is frequently a separate extension and is one of the first things to check on any care home schedule. Ask for the sub-limit in writing rather than assuming it is included.',
      },
      {
        q: 'Do we need a leased line for a single care home?',
        a:
          'Usually not, if standard business fibre is available and comes with a real fix-time SLA. The case for a leased line strengthens when you run several homes on a shared care records system, when you are in an area with poor fibre availability, or when nurse call and telecare depend on the connection. The deciding question is what an outage costs you, not what the line costs.',
      },
    ],
    related: ['gyms-and-fitness', 'offices-and-professional-services'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'cafes-and-coffee-shops',
    name: 'Cafés and coffee shops',
    singular: 'a café',
    title: 'Café & Coffee Shop Running Costs 2026',
    description:
      'What UK cafés and coffee shops pay for energy, waste collection, insurance and connectivity in 2026 — and where the money actually goes.',
    cardBlurb:
      'Refrigeration and espresso plant dominate the bill; food waste segregation is now the biggest waste lever.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'A café\u2019s overheads are concentrated in a small number of places, and almost all of them are fixable. Electricity is dominated by refrigeration and espresso plant running far longer than the shop is open. Waste is dominated by cardboard and food, both of which are cheaper to handle correctly than to throw in a general bin. And insurance is priced on food handling and public footfall, which means the trade classification on your policy matters more than the premium.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Refrigeration and espresso machines run outside opening hours \u2014 they are the bill, not the lights.',
          'Cardboard and food waste segregated properly usually shrinks the general waste bin you are paying to lift.',
          'Product liability matters as much as public liability once you serve food and drink.',
          'Card payments and EPOS mean an outage stops trade immediately \u2014 a 4G failover is cheap insurance.',
        ],
      },
    ],
    energy: {
      summary: 'Refrigeration and espresso plant, not lighting, drive the bill.',
      body: [
        {
          type: 'paragraph',
          text:
            'The intuitive assumption is that a café\u2019s electricity goes on lights and the coffee machine while customers are in. In practice, chillers, display fridges and freezers run 24 hours a day, and most espresso machines are left on to hold temperature for far longer than they are pulling shots. Those two categories typically account for the majority of a café\u2019s electricity, which is why usage barely falls on a quiet day.',
        },
        {
          type: 'list',
          items: [
            'Fridge and freezer door seals are the cheapest efficiency fix in the trade and the most commonly ignored. A perished seal makes the compressor run continuously.',
            'Condenser coils clogged with dust force the same outcome. Cleaning them is a maintenance job, not a capital project.',
            'A timer or eco mode on the espresso machine, set around actual trading hours, removes hours of holding load per day.',
            'Open-fronted display chillers are convenient and expensive. Night blinds pay back quickly if you already have them installed.',
          ],
        },
        {
          type: 'paragraph',
          text:
            'On the contract side, most independents fix for one to three years. Negotiated fixed electricity has broadly been running 23\u201330p per kWh, against deemed and out-of-contract rates of 33\u201345p. For a single site the difference is usually worth several hundred pounds a year, and it is entirely a paperwork saving \u2014 nothing about how you trade has to change.',
        },
      ],
    },
    waste: {
      summary:
        'Cardboard and food are the two streams that decide your total cost.',
      body: [
        {
          type: 'paragraph',
          text:
            'Cafés generate a lot of volume but not much weight. Cardboard from deliveries, disposable cups and packaging, and food waste from preparation and plates. Commercial waste collection is priced per lift rather than per kilo, which means a café paying for a general bin full of air is paying for exactly that.',
        },
        {
          type: 'list',
          items: [
            'Break down and separate cardboard. It is the single biggest volume item in most cafés and mixed recycling is normally cheaper per lift than general waste.',
            'Segregate food waste. It is heavy, it contaminates recycling, and separating it usually lets you drop a general waste lift.',
            'Coffee grounds are a genuine food waste stream and often overlooked \u2014 a busy café produces them in real quantity.',
            'Glass, if you serve bottled drinks, is usually a separate collection and is heavy enough to distort a general waste contract.',
          ],
        },
        {
          type: 'paragraph',
          text:
            'Commercial waste collection typically runs \u00a35\u2013\u00a330 per bin per collection depending on size, frequency and waste type. The benchmark to aim for is a bin that is close to full when it is emptied. Two cafés paying the same per-lift price can get very different value if one is emptying a half-full bin twice a week.',
        },
      ],
    },
    insurance: {
      summary:
        'Food handling changes the risk profile — and the trade classification.',
      body: [
        {
          type: 'paragraph',
          text:
            'The moment you serve food and drink, you need product liability alongside public liability: cover for harm caused by what you sold rather than by your premises. Most café policies bundle the two, but the limits are worth checking separately, and so is the trade classification. A site classed as a coffee shop and a site classed as a restaurant with hot food preparation are priced very differently, and being on the wrong one either overcharges you or gives an insurer grounds to argue at claim time.',
        },
        {
          type: 'list',
          items: [
            'Employers\u2019 liability \u2014 legally required as soon as you employ anyone, including casual weekend staff.',
            'Public and product liability \u2014 both, not one. Commonly \u00a31m\u2013\u00a35m; some landlords and shopping centres specify a minimum.',
            'Contents and stock \u2014 include refrigerated stock deterioration if a freezer failure would cost you real money.',
            'Business interruption \u2014 for a single-site café this is often the difference between a bad month and closing. Set the indemnity period against how long a fit-out would realistically take to replace, not a default 12 months.',
            'Glass \u2014 shopfront glazing is a common and irritating claim; it is cheap to add and expensive to omit.',
          ],
        },
      ],
    },
    connectivity: {
      summary: 'When the connection drops, you stop taking money.',
      body: [
        {
          type: 'paragraph',
          text:
            'Card payments, EPOS, and increasingly order-ahead apps all depend on the line. For most cafés a standard business fibre connection at \u00a325\u2013\u00a360 a month is the right product \u2014 a leased line is hard to justify on a single site. What is worth paying for is resilience and support, not raw speed.',
        },
        {
          type: 'list',
          items: [
            'A 4G or 5G failover costs little and keeps card payments running through an outage. For a café this pays for itself the first time it is used.',
            'Ask what the fix-time commitment actually is. Consumer-grade support can mean days.',
            'Keep guest wifi on a separate network from your EPOS and card terminals. It is a security basic and some card processors require it.',
            'Home broadband is not designed for this. It is not illegal to use, but it is usually against your consumer ISP\u2019s terms and carries no business SLA.',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Why is our café electricity bill high even on quiet days?',
        a:
          'Because most of the load is not driven by customers. Chillers, freezers and display fridges run continuously, and an espresso machine left on holds temperature all day whether or not it is being used. That baseload is largely fixed, which is why quiet days barely reduce consumption \u2014 and why the saving comes from the contract and from maintenance rather than from trading less.',
      },
      {
        q: 'Do we legally have to separate food waste?',
        a:
          'Separate collection of food waste is now expected of most commercial producers in the UK, and requirements differ across England, Wales, Scotland and Northern Ireland. Beyond compliance there is a straightforward commercial argument: food waste is heavy and contaminates recycling, and separating it usually lets you reduce general waste frequency.',
      },
      {
        q: 'Is public liability enough for a coffee shop?',
        a:
          'No. Public liability covers harm caused by your premises or operations; product liability covers harm caused by what you served. A café needs both. They are usually sold together, but check that product liability is actually present on the schedule and that the limit is adequate.',
      },
      {
        q: 'Should we get a leased line?',
        a:
          'Almost certainly not for a single café. Business fibre with a 4G failover gives you resilience for a fraction of the cost. Leased lines start to make sense at multi-site operations or where a survey shows fibre genuinely is not available.',
      },
    ],
    related: ['restaurants', 'takeaways-and-fast-food', 'convenience-stores'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-broadband-vs-leased-line'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'restaurants',
    name: 'Restaurants',
    singular: 'a restaurant',
    title: 'Restaurant Running Costs (UK, 2026)',
    description:
      'What UK restaurants pay for energy, commercial waste, insurance and connectivity in 2026 — including extraction, FOG and fire risk.',
    cardBlurb:
      'Kitchen extraction and gas dominate the bill; grease and food waste dominate the waste contract.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'A restaurant is one of the few SME types that uses gas and electricity heavily and simultaneously, produces multiple regulated waste streams, and carries a materially higher fire risk than the businesses either side of it on the same street. Each of those pushes a cost up, and each is negotiable if you know which lever you are pulling.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Extraction and ventilation run whenever the kitchen is on and are often the largest single electrical load.',
          'Fats, oils and grease need separate handling — putting them down the drain creates a bill you did not budget for.',
          'Fire risk drives your insurance premium more than turnover does.',
          'Booking systems and delivery platform tablets make an outage an immediate revenue loss.',
        ],
      },
    ],
    energy: {
      summary:
        'Gas for cooking, electricity for extraction and refrigeration, both at once.',
      body: [
        {
          type: 'paragraph',
          text:
            'Restaurants sit at the top end of energy intensity per square metre. Gas runs the cooking line; electricity runs extraction canopies, walk-in chillers, freezers, dishwashers and hot holding. Extraction in particular is frequently underestimated \u2014 a canopy running at full speed through a service is a substantial continuous load, and in many kitchens it is switched on at open and off at close regardless of what is actually cooking.',
        },
        {
          type: 'list',
          items: [
            'Variable-speed extraction control is the highest-value efficiency upgrade in a commercial kitchen, because it matches fan speed to what the line is actually doing.',
            'Walk-in chiller and freezer door discipline and seal condition matter more than any tariff change you can negotiate.',
            'Staggering the start-up of the cooking line rather than firing everything at once reduces peak demand, which matters if you are on a half-hourly meter with capacity charges.',
            'Gas has broadly been running 7\u20139p per kWh on negotiated fixed contracts against 10\u201314p deemed. On a restaurant\u2019s gas volume that gap is significant.',
          ],
        },
      ],
    },
    waste: {
      summary:
        'Food, oil, glass and packaging — four streams, and the oil one catches people out.',
      body: [
        {
          type: 'paragraph',
          text:
            'Restaurant waste splits into food waste, used cooking oil, glass, cardboard and general. Used cooking oil is the one that surprises operators: it cannot go into general waste or down the drain, it must go to a registered carrier, and it is often collected free or at low cost because it has resale value as biodiesel feedstock. Paying to dispose of it usually means you are with the wrong carrier.',
        },
        {
          type: 'paragraph',
          text:
            'Fats, oils and grease entering the drainage system are the other recurring cost. Water companies can and do recharge for blockages traced to a premises, and a failed grease trap is far more expensive than maintaining one. This sits outside your waste contract but belongs in the same review.',
        },
        {
          type: 'table',
          caption: 'Restaurant waste streams',
          headers: ['Stream', 'Handling', 'Cost note'],
          rows: [
            ['Food waste', 'Separate collection, licensed carrier', 'Heavy — segregating it usually reduces general waste frequency'],
            ['Used cooking oil', 'Registered carrier only', 'Often collected free or paid for — never pay premium rates'],
            ['Glass', 'Separate collection', 'Heavy and voluminous; distorts a general contract badly'],
            ['Cardboard', 'Mixed recycling', 'Break it down — you are paying for volume, not weight'],
            ['General', 'Standard commercial collection', 'Should shrink once the four above are separated'],
          ],
        },
      ],
    },
    insurance: {
      summary: 'Fire risk sets the premium. Cover the interruption properly.',
      body: [
        {
          type: 'paragraph',
          text:
            'Insurers price restaurants primarily on fire risk, and the specifics matter: whether you deep fry, the condition and cleaning schedule of your extraction ductwork, and whether you have suppression fitted over the cooking line. A documented duct cleaning schedule is one of the few things that genuinely moves a restaurant premium, and it is worth having in writing before you go to market.',
        },
        {
          type: 'list',
          items: [
            'Employers\u2019 liability \u2014 legally required, and kitchen staff are a higher-risk employee group than most.',
            'Public and product liability \u2014 both essential; allergen incidents fall under product liability.',
            'Buildings and contents \u2014 commercial kitchen equipment is expensive to reinstate; check you are not underinsured on a figure set years ago.',
            'Business interruption \u2014 set the indemnity period against how long a fire-damaged kitchen would realistically take to rebuild and re-fit. Twelve months is frequently too short for a full strip-out.',
            'Deterioration of refrigerated stock \u2014 a walk-in failure over a bank holiday weekend is a real and common claim.',
          ],
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'Allergen procedures are an insurance issue, not just a food safety one',
          text:
            'Documented allergen handling and staff training support your position under product liability. Insurers increasingly ask about it, and a clear answer helps at renewal.',
        },
      ],
    },
    connectivity: {
      summary:
        'Bookings, card payments and delivery tablets all sit on the same line.',
      body: [
        {
          type: 'paragraph',
          text:
            'A modern restaurant runs a booking platform, an EPOS, card terminals, and often two or three separate delivery-platform tablets, all on one connection. Business fibre at \u00a325\u2013\u00a360 a month generally covers it, but the resilience question matters more than in most trades: an outage on a Friday evening is not recoverable revenue.',
        },
        {
          type: 'list',
          items: [
            '4G/5G failover is the single best value connectivity purchase a restaurant makes.',
            'Segregate guest wifi from EPOS and card terminals on separate networks.',
            'Check upload speed, not just download, if you use cloud-based EPOS with card and stock syncing.',
            'If you run several sites on one platform, the leased line conversation becomes worth having \u2014 typically \u00a3200\u2013\u00a3600+ a month, and justified by what downtime costs rather than by speed.',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Should we be paying to have used cooking oil collected?',
        a:
          'Usually not. Used cooking oil has value as biodiesel feedstock, and registered carriers frequently collect it free of charge or pay for it. If you are paying premium disposal rates for it, that is worth challenging or re-tendering. It must go to a registered carrier — it cannot go into general waste or down the drain.',
      },
      {
        q: 'What actually reduces a restaurant insurance premium?',
        a:
          'Documented fire risk management, more than anything else. A recorded extraction duct cleaning schedule, suppression over the cooking line, and clear allergen procedures are the things insurers respond to. Turnover and claims history matter too, but those you cannot change before renewal — the fire risk documentation you can.',
      },
      {
        q: 'Is extraction really a major part of the electricity bill?',
        a:
          'In most commercial kitchens, yes. A full-speed canopy running through service is a large continuous load, and in many kitchens it runs at full speed all day regardless of what is on the line. Variable-speed control that matches fan speed to actual cooking is usually the highest-return efficiency change available to a restaurant.',
      },
    ],
    related: ['cafes-and-coffee-shops', 'takeaways-and-fast-food'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'takeaways-and-fast-food',
    name: 'Takeaways and fast food',
    singular: 'a takeaway',
    title: 'Takeaway Running Costs (UK, 2026)',
    description:
      'What UK takeaways pay for energy, waste, insurance and connectivity in 2026 — fryers, packaging waste, fire risk and delivery platform uptime.',
    cardBlurb:
      'Fryers and hot holding drive the bill; packaging volume and grease drive the waste contract.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'Takeaways run a concentrated cost profile: a small footprint, very high energy intensity per square metre, a waste stream dominated by packaging volume, and an insurance premium driven almost entirely by deep frying. Trading hours are also unusual \u2014 heavily weighted to evenings and late nights, which affects both the energy profile and the risk picture.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Fryers and hot holding cabinets are the bill. Everything else is a rounding error.',
          'Packaging is high volume and low weight — you are paying to lift air unless you separate it.',
          'Deep frying is the dominant factor in your insurance premium.',
          'Multiple delivery platform tablets on one connection make failover essential, not optional.',
        ],
      },
    ],
    energy: {
      summary: 'Fryers, hot holding and extraction in a very small space.',
      body: [
        {
          type: 'paragraph',
          text:
            'Per square metre, a takeaway is among the most energy-intensive premises an SME operates. Fryers heat and hold at temperature for the whole service, hot holding cabinets run continuously, and extraction runs alongside. Because the site is small, the standing charge is a larger proportion of the bill than it is for a bigger business \u2014 which makes comparing standing charge and unit rate together, rather than chasing a headline unit rate, more important here than almost anywhere else.',
        },
        {
          type: 'list',
          items: [
            'Bring fryers up to temperature on a staggered schedule before service rather than firing everything at open.',
            'Lid your fryers during quiet periods. It is the cheapest heat-retention measure available.',
            'Hot holding at the correct temperature rather than the maximum saves energy and improves product.',
            'Late-night trading means a meaningful share of your consumption falls outside standard daytime hours. If you are on a half-hourly meter, that profile is worth putting in front of suppliers when tendering.',
          ],
        },
      ],
    },
    waste: {
      summary: 'High volume, low weight — the classic case for right-sizing.',
      body: [
        {
          type: 'paragraph',
          text:
            'Takeaway waste is dominated by packaging: boxes, containers, bags, cups. It is bulky and light, which is the worst combination under per-lift pricing. A takeaway with a general waste bin emptied twice a week is often paying two lift charges to remove mostly air.',
        },
        {
          type: 'list',
          items: [
            'Cardboard broken down flat and into mixed recycling is normally cheaper per lift than general waste, and dramatically reduces general volume.',
            'Used cooking oil must go to a registered carrier and is often collected free \u2014 do not pay disposal rates for it.',
            'Food waste is a separate stream and heavy; segregating it usually lets you drop a general lift.',
            'Fats, oils and grease reaching the drains are a recharge risk from your water company. A maintained grease trap is far cheaper than a blockage investigation.',
          ],
        },
        {
          type: 'paragraph',
          text:
            'Commercial waste is priced per lift, typically \u00a35\u2013\u00a330 per bin per collection. The single most effective change for a takeaway is usually not a cheaper price per lift \u2014 it is fewer, fuller lifts.',
        },
      ],
    },
    insurance: {
      summary: 'Deep frying is the premium. Everything else is secondary.',
      body: [
        {
          type: 'paragraph',
          text:
            'Insurers treat deep frying as a materially elevated fire risk, and takeaway premiums reflect that. What moves the number is evidence of control: extraction duct cleaning on a documented schedule, fire suppression over the fryer range, correctly serviced equipment, and a clear closing-down procedure. Bring that documentation to market rather than answering the questions from memory.',
        },
        {
          type: 'list',
          items: [
            'Employers\u2019 liability \u2014 legally required, including for part-time and evening staff.',
            'Public and product liability \u2014 both; allergen incidents sit under product liability and are a real exposure in fast food.',
            'Buildings, contents and stock \u2014 including refrigerated stock deterioration.',
            'Business interruption \u2014 a fire in a small unit can close you for months. Set the indemnity period realistically.',
            'If you employ delivery drivers or they use their own vehicles, check how that is covered. Hired-in and own-vehicle delivery use is a frequent gap.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Delivery drivers are a common cover gap',
          text:
            'A driver using their own car for deliveries generally needs business use and often hire-and-reward cover on their motor policy. Personal social, domestic and pleasure cover will not respond. Confirm this in writing for anyone delivering for you.',
        },
      ],
    },
    connectivity: {
      summary: 'Several delivery tablets, one line, no tolerance for downtime.',
      body: [
        {
          type: 'paragraph',
          text:
            'A takeaway typically runs its own EPOS and card terminal alongside two or three delivery platform tablets, each needing a live connection to accept orders. An outage during a Friday or Saturday evening service is straight lost revenue, and platform algorithms can penalise a store that stops accepting orders.',
        },
        {
          type: 'list',
          items: [
            'Business fibre at \u00a325\u2013\u00a360 a month is the right product; a leased line is not justifiable for a single unit.',
            '4G/5G failover is close to essential given how directly downtime costs you.',
            'Ask for the fix-time SLA in writing. Evening and weekend cover is what matters for this trade, and many entry-level packages do not have it.',
            'Keep the delivery tablets and card terminal on a network separate from any customer or staff wifi.',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Why is our takeaway energy bill so high for such a small unit?',
        a:
          'Because energy intensity is measured per square metre, and a takeaway packs fryers, hot holding and extraction into a very small footprint. It is normal for a takeaway to use more electricity than an office three times its size. The standing charge is also proportionally larger for a small site, which is why the unit rate and standing charge should always be compared together.',
      },
      {
        q: 'How do we reduce a waste bill that is mostly packaging?',
        a:
          'Reduce the number of lifts, not the price per lift. Break cardboard down flat and put it into mixed recycling, segregate food waste, and you can usually drop a general waste collection entirely. Because collection is priced per lift, a fuller bin emptied less often almost always beats a cheaper per-lift rate on the same schedule.',
      },
      {
        q: 'Are our delivery drivers covered on our business insurance?',
        a:
          'Not automatically, and this is one of the most common gaps in the trade. A driver using their own vehicle usually needs business use and often hire-and-reward cover on their own motor policy — standard personal cover will not respond to a delivery claim. Confirm each driver\u2019s cover in writing and keep the records.',
      },
    ],
    related: ['restaurants', 'cafes-and-coffee-shops'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'barbers-and-salons',
    name: 'Barbers and salons',
    singular: 'a salon',
    title: 'Barber & Salon Running Costs 2026',
    description:
      'What UK barbers and hair and beauty salons pay for energy, waste, insurance and connectivity in 2026 — including treatment risk and chemical waste.',
    cardBlurb:
      'Water heating drives energy; treatment risk drives insurance — and salon chemical waste is not general waste.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'Barbers and salons have modest energy bills by hospitality standards but a risk profile that catches people out. Treatment risk is the defining insurance issue, chemical products create a waste stream that is not general waste, and for salons offering skin-piercing or invasive treatments the requirements change again. The cost review is less about kilowatt-hours and more about being correctly classified.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Water heating, not dryers, is usually the largest energy item.',
          'Colour, bleach and developer residues are a chemical waste stream, not general waste.',
          'Treatment risk cover is separate from public liability and is the cover that matters most.',
          'A booking system outage costs you a day of appointments, not just convenience.',
        ],
      },
    ],
    energy: {
      summary: 'Hot water and space heating, with dryers a distant third.',
      body: [
        {
          type: 'paragraph',
          text:
            'Most owners assume hairdryers and styling equipment dominate the bill. They rarely do. Heating water for basins is normally the largest single energy use in a salon, followed by space heating \u2014 salons are kept warm because clients sit still, often with wet hair. Dryers draw a lot of power but for short bursts, which adds up to less than a continuously heated water cylinder.',
        },
        {
          type: 'list',
          items: [
            'If you have a stored hot water cylinder, check the thermostat setting and the insulation. An over-set or poorly lagged cylinder loses heat all day and all night.',
            'Water-saving basin heads reduce the volume you heat, which is where the saving actually is.',
            'Consider whether your water heating needs to run outside opening hours at all. Many salons heat overnight for no reason.',
            'On a small site the standing charge is a meaningful share of the bill \u2014 always compare it alongside the unit rate rather than chasing the headline p/kWh.',
          ],
        },
      ],
    },
    waste: {
      summary:
        'Hair is general waste. Chemical residues and sharps are not.',
      body: [
        {
          type: 'paragraph',
          text:
            'Cut hair itself is general commercial waste and unremarkable. The stream that gets mishandled is chemical: leftover colour, bleach, developer, perming solution and their containers. These should not go down the sink or into a general bin in quantity, and salons using them at volume need a proper disposal route through a licensed carrier.',
        },
        {
          type: 'list',
          items: [
            'Colour and developer residues \u2014 rinse-off is usually acceptable in small dilute quantities, but bulk product and containers need correct disposal. Check your product safety data sheets.',
            'Aerosols \u2014 hairsprays and similar are pressurised containers and should not go into general waste.',
            'Sharps \u2014 salons offering microblading, micropigmentation or any skin-piercing treatment need a sharps container and a licensed clinical waste route.',
            'Packaging and cardboard \u2014 mixed recycling is normally cheaper per lift than general waste.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'Small producer does not mean exempt',
          text:
            'Duty of Care applies regardless of how little waste you produce. You still need waste transfer notes from your carrier and you still need to keep them. A salon using a domestic bin because "it is only hair" is non-compliant even when the volume is genuinely small.',
        },
      ],
    },
    insurance: {
      summary: 'Treatment risk is the cover that decides claims in this trade.',
      body: [
        {
          type: 'paragraph',
          text:
            'Public liability covers a client slipping on a wet floor. It does not cover a chemical burn from a colour service, a reaction to a product, or a poor result from a treatment. That is treatment risk \u2014 sometimes sold as treatment liability or malpractice \u2014 and it is the cover that responds to the claims salons actually get. Many generic small business policies do not include it by default.',
        },
        {
          type: 'list',
          items: [
            'Treatment risk \u2014 essential, and must list the treatments you actually offer. A policy written for cutting and styling will not respond to a claim arising from a beauty treatment you added later.',
            'Product liability \u2014 covers harm from products you sell for home use.',
            'Employers\u2019 liability \u2014 legally required. Note that chair-renting stylists may be self-employed, which changes the position; get the arrangement documented properly rather than assumed.',
            'Public liability \u2014 standard, and some landlords specify a minimum limit.',
            'Contents and stock \u2014 salon equipment and retail stock; include glass for shopfronts.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Tell your insurer when you add a treatment',
          text:
            'Adding lash extensions, microblading, injectables or skin treatments materially changes your risk and often requires specific qualification evidence. Adding a service without updating the policy is one of the most common reasons a salon claim is declined.',
        },
      ],
    },
    connectivity: {
      summary: 'Bookings and card payments — modest needs, low tolerance for downtime.',
      body: [
        {
          type: 'paragraph',
          text:
            'A salon\u2019s connectivity needs are light: a booking platform, a card terminal, music, and client wifi. Standard business fibre at \u00a325\u2013\u00a360 a month is comfortably enough. The value is in reliability rather than speed \u2014 a booking system you cannot reach on a Saturday morning costs you a full day of appointments and the diary you need to rebuild it from.',
        },
        {
          type: 'list',
          items: [
            'Business fibre with a real support commitment, not a consumer package.',
            'Make sure your booking platform is accessible offline or from a phone as a fallback \u2014 know how you would run the day without the line.',
            'Keep client wifi separate from your card terminal network.',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Does public liability cover a chemical burn from a colour service?',
        a:
          'Generally not. Public liability responds to injury caused by your premises or general operations — a slip or a falling object. Harm arising from a treatment you performed falls under treatment risk cover, which is a separate extension and is frequently missing from generic small business policies. For a salon it is the most important cover on the schedule.',
      },
      {
        q: 'How should we dispose of leftover colour and developer?',
        a:
          'Small dilute rinse-off quantities are normally acceptable, but bulk product and containers should not go into a general bin or down the sink. Check the safety data sheets for the products you use and arrange a licensed route for anything classed as hazardous. If you offer microblading or any skin-piercing treatment you also need a sharps container and a clinical waste collection.',
      },
      {
        q: 'We rent chairs to self-employed stylists. Who insures what?',
        a:
          'This needs documenting rather than assuming. Chair renters usually need their own treatment risk and public liability cover, and you need clarity on whether they are genuinely self-employed for employers\u2019 liability purposes. Get the arrangement written down and ask each renter for evidence of their own cover — a claim is the wrong time to discover the gap.',
      },
    ],
    related: ['gyms-and-fitness', 'convenience-stores'],
    guides: ['business-insurance-guide', 'business-contents-insurance-cost', 'commercial-waste-collection-cost'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'convenience-stores',
    name: 'Convenience stores and newsagents',
    singular: 'a convenience store',
    title: 'Convenience Store Running Costs 2026',
    description:
      'What UK convenience stores and newsagents pay for energy, waste, insurance and connectivity in 2026 — refrigeration, stock cover and long trading hours.',
    cardBlurb:
      'Refrigeration can be over half the electricity bill, and stock deterioration is the cover most often missing.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'Convenience retail has one dominant cost driver and one dominant risk. Refrigeration typically accounts for a very large share of a store\u2019s electricity, running continuously across long trading hours. And stock \u2014 particularly chilled and frozen stock, tobacco and alcohol \u2014 is both the largest asset and the most common source of a claim.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Refrigeration commonly accounts for the majority of a convenience store\u2019s electricity.',
          'Long trading hours mean a large share of consumption sits outside standard daytime periods.',
          'Refrigerated stock deterioration cover is regularly missing from retail policies.',
          'EPOS, lottery terminals, card and ATM all depend on the same connection.',
        ],
      },
    ],
    energy: {
      summary:
        'Refrigeration, running 24 hours, across a long trading day.',
      body: [
        {
          type: 'paragraph',
          text:
            'Chillers, freezers, drinks cabinets and ice cream units run continuously regardless of footfall, and in a typical convenience store they dominate the electricity bill. Long opening hours \u2014 often 6am to 10pm or later \u2014 add lighting and heating on top of a refrigeration baseload that never stops.',
        },
        {
          type: 'list',
          items: [
            'Night blinds or covers on open-fronted chillers are the highest-return efficiency measure in convenience retail, and many stores already have them fitted and unused.',
            'Door seals and condenser coils \u2014 a perished seal or a dust-clogged coil makes a compressor run permanently. This is maintenance, not investment.',
            'Check refrigeration set points. Running colder than required costs money continuously.',
            'LED replacement in chiller cabinets reduces both the lighting load and the heat the refrigeration then has to remove \u2014 it saves twice.',
            'Because you trade long hours, a large share of your consumption falls outside standard daytime periods. If you are half-hourly metered, put that profile in front of suppliers when you tender.',
          ],
        },
      ],
    },
    waste: {
      summary: 'Cardboard volume and date-expired food.',
      body: [
        {
          type: 'paragraph',
          text:
            'Convenience store waste is mostly delivery packaging and date-expired stock. Cardboard arrives in large volumes with every delivery, and because collection is priced per lift, an unflattened cardboard load fills a general bin fast and expensively.',
        },
        {
          type: 'list',
          items: [
            'Flatten cardboard and separate it into mixed recycling. In a store taking regular deliveries this alone often removes a weekly general waste lift.',
            'Date-expired food is a food waste stream. Segregating it keeps weight and odour out of general waste and supports redistribution schemes if you use them.',
            'Glass, if you sell bottled alcohol, is heavy enough to justify its own collection.',
            'If you take significant cardboard volume, a small baler can pay back \u2014 baled cardboard takes far less space and some carriers will collect it at a reduced rate or pay for it.',
          ],
        },
      ],
    },
    insurance: {
      summary: 'Stock is the asset. Cover the deterioration and the theft properly.',
      body: [
        {
          type: 'paragraph',
          text:
            'A convenience store\u2019s largest insurable asset is its stock, and a significant part of that stock is refrigerated. Deterioration of refrigerated stock \u2014 cover for a chiller or freezer failure spoiling everything inside \u2014 is one of the most commonly omitted extensions in retail policies and one of the most commonly needed. A compressor failing over a bank holiday weekend is a routine claim.',
        },
        {
          type: 'list',
          items: [
            'Stock \u2014 make sure the sum insured reflects peak stock levels, not an average. Christmas and seasonal peaks are when a fire or flood hurts most.',
            'Deterioration of refrigerated stock \u2014 check it is present and check the limit.',
            'Theft and robbery \u2014 including money cover for cash on premises and in transit. Tobacco and alcohol make convenience stores a target.',
            'Employers\u2019 liability \u2014 legally required, including for family members you employ.',
            'Public liability \u2014 standard retail exposure.',
            'Glass \u2014 shopfront glazing, a frequent and irritating claim.',
            'Business interruption \u2014 if the store closes, the income stops immediately.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'Declare your alcohol and tobacco stock accurately',
          text:
            'These materially affect both the theft risk and the sum insured. Understating them to reduce a premium is the kind of thing that gets a claim reduced or declined.',
        },
      ],
    },
    connectivity: {
      summary: 'EPOS, lottery, card, ATM and PayPoint — all on one line.',
      body: [
        {
          type: 'paragraph',
          text:
            'A convenience store runs more connected services than almost any comparable-sized business: EPOS with stock control, card terminals, lottery, PayPoint or similar bill payment, an ATM, and often CCTV uploading remotely. Each is a separate revenue or service line, and each stops when the connection does.',
        },
        {
          type: 'list',
          items: [
            'Business fibre at \u00a325\u2013\u00a360 a month is normally sufficient bandwidth \u2014 the issue is resilience, not speed.',
            '4G/5G failover is strongly justified here because so many separate services depend on the line.',
            'Check upload speed if you have CCTV uploading to cloud storage; upload is where consumer-grade connections fall short.',
            'Keep payment services on a network separate from customer or staff wifi.',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'What proportion of a convenience store electricity bill is refrigeration?',
        a:
          'In most stores it is the largest single category by a clear margin, because chillers and freezers run continuously while everything else follows trading hours. That is why refrigeration maintenance — seals, coils, set points and night covers — delivers more saving in convenience retail than any other efficiency measure, and why usage barely drops on a quiet day.',
      },
      {
        q: 'Is refrigerated stock covered as standard on a shop policy?',
        a:
          'Frequently not. Deterioration of refrigerated stock is usually a separate extension, and it is one of the most common gaps we see on convenience store policies. Given that a compressor failure over a weekend can spoil an entire chilled and frozen range, it is worth confirming both that the cover is present and what the limit is.',
      },
      {
        q: 'Would a cardboard baler be worth it for a small store?',
        a:
          'It depends on delivery volume. Because commercial waste is priced per lift, the saving comes from removing collections rather than reducing weight. If flattened cardboard is still filling your general bin between lifts, a baler compresses it enough to cut collections, and some carriers will collect baled cardboard at a reduced rate or pay for it. Work it out against your current lift schedule before buying.',
      },
    ],
    related: ['cafes-and-coffee-shops', 'takeaways-and-fast-food'],
    guides: ['business-energy-rates', 'business-contents-insurance-cost', 'commercial-waste-collection-cost'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'gyms-and-fitness',
    name: 'Gyms and fitness studios',
    singular: 'a gym',
    title: 'Gym & Fitness Studio Costs 2026',
    description:
      'What UK gyms and fitness studios pay for energy, waste, insurance and connectivity in 2026 — showers, ventilation, instruction risk and 24-hour access.',
    cardBlurb:
      'Hot water and ventilation dominate energy; instruction and treatment risk dominate insurance.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'Gyms carry a high fixed cost base against membership income that does not flex with usage. Hot water for showers and mechanical ventilation are the two dominant energy loads, both largely independent of how busy you are. On the insurance side, the exposure is instruction and supervision \u2014 not premises \u2014 and 24-hour access models change the risk picture significantly.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Showers and ventilation are the bill; equipment barely registers.',
          '24-hour access means a genuinely flat energy profile and a distinct supervision risk.',
          'Instruction and treatment risk is the cover that responds to real gym claims.',
          'Access control and class booking make connectivity an operational dependency.',
        ],
      },
    ],
    energy: {
      summary: 'Hot water and ventilation, not the equipment.',
      body: [
        {
          type: 'paragraph',
          text:
            'Members assume the treadmills cost the money. They do not. Heating water for showers is normally the largest single load in a gym, followed by mechanical ventilation, which has to run continuously to manage humidity and air quality in a space full of exercising people. Cardio equipment draws relatively little, and some of it generates rather than consumes.',
        },
        {
          type: 'list',
          items: [
            'Shower flow restrictors and timed or push-button showers reduce the volume of water you heat, which is where the money is.',
            'Ventilation on a variable-speed or CO2-linked control rather than permanently at full speed is the largest single efficiency opportunity in most gyms.',
            'If you run 24-hour access, your load is close to flat around the clock \u2014 a profile suppliers price differently and one worth presenting when you tender.',
            'Studios with high-intensity classes need ventilation capacity for peak occupancy, not average \u2014 undersizing it gets solved with air conditioning, which costs more to run.',
          ],
        },
      ],
    },
    waste: {
      summary: 'Modest volumes, but recycling contamination is the usual problem.',
      body: [
        {
          type: 'paragraph',
          text:
            'Gym waste is comparatively simple: general waste, mixed recycling, and \u2014 where you run a café or shake bar \u2014 food waste. The recurring problem is contamination. Member-facing bins collect a mix of bottles, wipes, tape and food, and a contaminated recycling load can be recharged as general waste at a higher rate.',
        },
        {
          type: 'list',
          items: [
            'Clearly signed, separated member bins reduce contamination recharges more than any contract change.',
            'Plastic bottles are the highest-volume recyclable in most gyms and are worth capturing properly.',
            'Sanitising wipes are general waste, not recycling, and are a common contaminant.',
            'If you have a shake bar or café, food waste is a separate stream and segregating it usually reduces general waste frequency.',
          ],
        },
      ],
    },
    insurance: {
      summary: 'The exposure is instruction and supervision, not the premises.',
      body: [
        {
          type: 'paragraph',
          text:
            'A gym\u2019s serious claims come from injury during exercise \u2014 poor instruction, inadequate supervision, faulty or badly maintained equipment. Public liability alone does not respond to a claim that a member was injured because of how they were instructed. Professional or treatment risk cover, listing the activities and disciplines you actually offer, is what does.',
        },
        {
          type: 'list',
          items: [
            'Public liability \u2014 standard, and often specified by landlords at a minimum limit.',
            'Employers\u2019 liability \u2014 legally required. Self-employed personal trainers operating in your space need their own cover; ask for evidence and keep it.',
            'Professional / instruction risk \u2014 covering the advice and supervision you provide. It must list your actual disciplines: adding boxing, Olympic lifting, or a class type not on the schedule can leave a gap.',
            'Equipment and contents \u2014 gym equipment is expensive to replace; check the sum insured is current.',
            'Business interruption \u2014 membership income stops if you close.',
            'If you offer sports massage, physiotherapy or similar, that is treatment risk and needs specifically listing.',
          ],
        },
        {
          type: 'callout',
          variant: 'warning',
          title: '24-hour unstaffed access changes your risk',
          text:
            'Unstaffed hours materially alter the supervision picture and insurers price for it. Emergency procedures, CCTV, panic alarms and inductions are what make it insurable. Do not let an insurer assume you are staffed if you are not — a misdescription is grounds to reduce a claim.',
        },
      ],
    },
    connectivity: {
      summary: 'Access control, class booking and member apps.',
      body: [
        {
          type: 'paragraph',
          text:
            'A modern gym runs door access control, a class booking platform, membership and payment systems, and often member wifi and streamed content in studios. When the line drops during unstaffed hours, members may be unable to get in at all \u2014 which makes connectivity a member-experience issue, not just an admin one.',
        },
        {
          type: 'list',
          items: [
            'Business fibre at \u00a325\u2013\u00a360 a month covers most single-site gyms.',
            'Ask specifically how your access control behaves in an outage. Fail-secure means members are locked out; that needs a plan.',
            '4G failover is worth it if door access depends on the connection.',
            'Keep member wifi separate from access control and payment systems.',
          ],
        },
      ],
    },
    faqs: [
      {
        q: 'Do the treadmills really not cost much to run?',
        a:
          'Relatively little, yes. Cardio equipment is intermittent and moderate draw. Heating water for showers and running mechanical ventilation are continuous and are normally the two largest loads in a gym by a wide margin. If you want to reduce a gym energy bill, start with shower flow and ventilation control rather than the equipment.',
      },
      {
        q: 'Are self-employed personal trainers covered by our policy?',
        a:
          'Generally not. A genuinely self-employed trainer needs their own public liability and instruction risk cover. You should ask for evidence of it, keep a copy, and document the arrangement — otherwise a claim arising from their session can end up pointed at you with no cover behind it.',
      },
      {
        q: 'How does 24-hour access affect insurance?',
        a:
          'Significantly. Unstaffed operating hours change the supervision risk and insurers underwrite for it specifically. What makes it acceptable is documented controls: inductions, emergency call points, CCTV and clear procedures. The important thing is to describe your access model accurately — an insurer who believed you were staffed can reduce or decline a claim that arose during unstaffed hours.',
      },
    ],
    related: ['barbers-and-salons', 'care-homes'],
    guides: ['business-energy-rates', 'business-insurance-guide', 'commercial-waste-collection-cost'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'offices-and-professional-services',
    name: 'Offices and professional services',
    singular: 'an office',
    title: 'Office Running Costs (UK, 2026)',
    description:
      'What UK offices and professional services firms pay for energy, waste, insurance and connectivity in 2026 — including PI, cyber and leased lines.',
    cardBlurb:
      'The lowest energy intensity of any sector — but the highest bar on professional indemnity and connectivity.',
    updatedAt: '2026-09-02',
    intro: [
      {
        type: 'paragraph',
        text:
          'Offices are the least energy-intensive premises most brokers deal with, which means the savings sit elsewhere. For a professional services firm, the two costs that genuinely matter are professional indemnity \u2014 often a contractual requirement before a client will engage you \u2014 and connectivity, where an outage stops the entire business rather than one till.',
      },
      {
        type: 'keyTakeaways',
        items: [
          'Heating, cooling and lighting follow occupancy — hybrid working has changed the profile and often not the contract.',
          'Confidential waste is a separate, regulated stream with its own cost.',
          'Professional indemnity is frequently specified in client contracts at a minimum limit.',
          'This is the sector where the leased line question genuinely arises.',
        ],
      },
    ],
    energy: {
      summary: 'Occupancy-driven, and hybrid working has changed the shape of it.',
      body: [
        {
          type: 'paragraph',
          text:
            'An office\u2019s load follows the working day: HVAC, lighting, IT and hot water for a kitchen. The change worth acting on is hybrid working. Many firms now occupy their space three or four days a week rather than five, but heating and cooling schedules, lighting controls and contracted supply capacity were all set for a five-day, full-occupancy pattern and were never revisited.',
        },
        {
          type: 'list',
          items: [
            'Review HVAC and lighting schedules against your actual occupancy pattern. Heating an empty floor on a Friday is a pure loss.',
            'If you are on a half-hourly meter, check your available capacity (kVA). Firms that downsized headcount or floor space frequently keep paying for capacity they no longer use.',
            'Server rooms and comms cupboards run continuously and often have their own cooling. That is a genuine baseload worth measuring separately.',
            'Negotiated fixed electricity has broadly been 23\u201330p per kWh against 33\u201345p deemed \u2014 for an office, the contract is where nearly all of the available saving sits.',
          ],
        },
      ],
    },
    waste: {
      summary: 'Confidential waste is the stream with cost and legal weight.',
      body: [
        {
          type: 'paragraph',
          text:
            'General office waste is low volume and unremarkable: paper, packaging, kitchen waste. The stream that carries real cost and real obligation is confidential waste. Documents containing personal data cannot go into general recycling, and you need a destruction route that produces evidence \u2014 a certificate of destruction \u2014 for your own UK GDPR accountability.',
        },
        {
          type: 'list',
          items: [
            'Confidential waste \u2014 locked consoles collected by a licensed provider, with certificates of destruction retained.',
            'WEEE \u2014 old IT equipment is electrical waste and cannot go into general waste. Ensure data-bearing devices are wiped or destroyed and get evidence.',
            'Mixed recycling \u2014 paper and card dominate; usually cheaper per lift than general.',
            'Kitchen and food waste \u2014 small volume but the main source of odour and contamination in an office bin.',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'A certificate of destruction is a data protection record',
          text:
            'If personal data is involved, being able to evidence secure destruction is part of your UK GDPR accountability, not just good housekeeping. Keep the certificates with your records rather than discarding them.',
        },
      ],
    },
    insurance: {
      summary:
        'Professional indemnity is the one your clients will ask about.',
      body: [
        {
          type: 'paragraph',
          text:
            'For a professional services firm, professional indemnity is the defining cover: it responds to a claim that your advice or work caused a client financial loss. It is frequently written into client contracts at a specified minimum limit, and some regulators and professional bodies mandate it. Check your contracts before you set the limit rather than after.',
        },
        {
          type: 'list',
          items: [
            'Professional indemnity \u2014 limit set by your client contracts and any regulatory requirement, not by what feels affordable. Note that PI is usually written on a claims-made basis, so continuity of cover matters and run-off cover is needed if you stop trading.',
            'Cyber \u2014 increasingly the most likely large claim for an office-based business. Covers response costs, business interruption and, in many policies, ransom decisions.',
            'Employers\u2019 liability \u2014 legally required.',
            'Public liability \u2014 lower exposure than retail, but usually specified if clients or couriers visit.',
            'Office contents \u2014 IT equipment and furniture. Business contents insurance for a small office typically runs \u00a3100\u2013\u00a3400 a year depending on the sum insured.',
            'Business interruption \u2014 including cover for denial of access if your building becomes unusable.',
          ],
        },
      ],
    },
    connectivity: {
      summary:
        'The one sector where a leased line is frequently the right answer.',
      body: [
        {
          type: 'paragraph',
          text:
            'An office running cloud applications, VoIP telephony and video calls across a team has genuinely different requirements from a single-till retailer. Upload speed matters as much as download, and contention on a shared connection is felt immediately when everyone is on a call at once. This is the sector where the leased line conversation is a real one rather than an upsell.',
        },
        {
          type: 'table',
          caption: 'Business broadband vs leased line for an office',
          headers: ['', 'Business broadband', 'Leased line'],
          rows: [
            ['Connection', 'Shared / contended', 'Dedicated / uncontended'],
            ['Speed', 'Best-efforts, asymmetric', 'Guaranteed, symmetric'],
            ['Service level', 'Limited or none', 'Contractual fix times'],
            ['Typical install', 'Days to a few weeks', '30–90 working days'],
            ['Typical cost', '£25–£60 / month', '£200–£600+ / month'],
          ],
        },
        {
          type: 'paragraph',
          text:
            'The deciding question is not speed, it is what an hour of downtime costs. A ten-person firm on cloud systems and VoIP loses ten people\u2019s output plus every inbound call. Set against that, the gap between broadband and a leased line is often smaller than it first looks \u2014 but for a small team on hybrid working, high-tier full fibre with a 4G failover frequently does the job for a fraction of the price.',
        },
      ],
    },
    faqs: [
      {
        q: 'Has hybrid working changed what we should be paying for energy?',
        a:
          'It changes your consumption pattern, and often your contracted capacity is now wrong. Most firms adjusted their occupancy but never revisited the HVAC and lighting schedules or the available capacity on a half-hourly meter. Reviewing both against actual occupancy is usually the largest single saving available to an office, and it costs nothing but the time to check.',
      },
      {
        q: 'How much professional indemnity cover do we need?',
        a:
          'Start with your client contracts, not with what feels affordable. Many commercial contracts specify a minimum PI limit before a client will engage you, and some professional bodies mandate a level. Also note that PI is normally written on a claims-made basis, which means the policy in force when the claim is made responds — so continuity of cover matters, and you need run-off cover if you stop trading.',
      },
      {
        q: 'Do we need a leased line or is full fibre enough?',
        a:
          'For most small offices, high-tier full fibre with a 4G failover is sufficient and far cheaper. A leased line earns its cost when you cannot tolerate downtime, when you need guaranteed symmetric upload, or when a contractual fix-time SLA matters. Work out what an hour of downtime actually costs your team, then compare that against the difference in monthly price — that is the only calculation that matters.',
      },
      {
        q: 'Can we put confidential paperwork in normal recycling?',
        a:
          'No, not where it contains personal data. It needs a secure destruction route through a licensed provider, and you should retain the certificates of destruction as part of your UK GDPR accountability records. The same principle applies to old IT equipment — data-bearing devices need wiping or destroying with evidence, and the hardware itself is WEEE rather than general waste.',
      },
    ],
    related: ['care-homes', 'gyms-and-fitness'],
    guides: ['business-broadband-vs-leased-line', 'business-contents-insurance-cost', 'business-energy-rates'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'hotels-and-guest-houses',
    name: 'Hotels and guest houses',
    singular: 'a hotel',
    title: 'Hotel & Guest House Costs 2026',
    description:
      'What UK hotels, B&Bs and guest houses pay for energy, waste, insurance and connectivity in 2026 — and how occupancy swings distort every contract.',
    cardBlurb: 'Seasonal occupancy distorts every contract — energy, waste and cover alike.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'Accommodation has the most variable cost base of any trade we work with. A hotel at 90% occupancy and the same hotel at 25% consume, dispose and staff completely differently — yet the energy contract, the waste schedule and the sums insured were almost always set for one of those two states and never revisited. Almost every saving in this sector comes from matching contracts to the actual occupancy curve.' },
      { type: 'keyTakeaways', items: [
        'Guest rooms are heated and lit whether or not they are occupied unless controls say otherwise.',
        'Waste volumes swing enormously by season, but most contracts are fixed frequency.',
        'Guest property, food safety and licensed premises each add a distinct insurance exposure.',
        'Guest wifi is now a review-driving amenity, and it must be separated from your PMS and card systems.',
      ]},
    ],
    energy: {
      summary: 'Hot water, laundry and space heating, spread across a lot of rarely-occupied rooms.',
      body: [
        { type: 'paragraph', text: 'Hotels are energy-intensive per square metre because hot water demand is continuous, laundry runs daily, and public areas are conditioned around the clock. The avoidable cost sits in guest rooms: heating, lighting and sometimes air conditioning running in rooms nobody is in. Key-card power controls and thermostatic setbacks on unoccupied rooms are the single highest-return measure in the sector, and older properties frequently have neither.' },
        { type: 'list', items: [
          'Setback temperatures on vacant rooms, rather than heating the whole floor to occupied levels.',
          'Laundry is often the largest single load after hot water — check whether outsourcing changes your economics, because it moves cost off your meter.',
          'Kitchens attached to a restaurant carry their own extraction and refrigeration profile — treat them as a separate exercise.',
          'If you are half-hourly metered, your peak is usually a morning shower and breakfast overlap. Capacity charges are worth auditing against that peak, not against average use.',
        ]},
        { type: 'callout', variant: 'tip', title: 'Set your contract end date away from your peak', text: 'Renewing in the middle of your busiest month means the person who should be checking the market is doing something else. Where you have a choice, land contract end dates in your quiet season.' },
      ],
    },
    waste: {
      summary: 'High seasonal swing, mixed streams, and a schedule that rarely flexes.',
      body: [
        { type: 'paragraph', text: 'A hotel produces food waste from breakfast and any restaurant service, glass from the bar, high cardboard volumes from deliveries, and general waste from housekeeping. The problem is rarely the price per lift — it is that the schedule set in a good month is wrong in a quiet one, and vice versa. Because collection is priced per lift, a half-full bin emptied on schedule in February is money straight out.' },
        { type: 'list', items: [
          'Ask for a contract that can flex frequency seasonally. Not every carrier will, and that is a real reason to change carrier.',
          'Segregate food waste — it is heavy, it contaminates recycling, and separating it usually lets you reduce general collections.',
          'Glass from a bar is heavy enough to distort a general waste contract on its own.',
          'Single-use toiletries and packaging are a growing volume item and an easy reduction with guest-visible benefit.',
        ]},
      ],
    },
    insurance: {
      summary: 'Guest property, food safety and licensed premises, on top of the building.',
      body: [
        { type: 'paragraph', text: 'Accommodation carries exposures most businesses do not. You are responsible for guests\u2019 property under the Hotel Proprietors Act 1956 where it applies, you are serving food, you are very often licensed, and you have members of the public sleeping on your premises — which makes fire risk assessment and fire safety compliance central to both your legal position and your premium.' },
        { type: 'list', items: [
          'Employers\u2019 and public liability — both, with public liability limits often specified by tour operators or booking partners.',
          'Guests\u2019 property — check the limit and whether it covers items in rooms as well as items deposited with you.',
          'Product liability — you are serving food and drink.',
          'Buildings and contents — including fit-out, and reviewed against current rebuild costs rather than an old figure.',
          'Business interruption — set the indemnity period against a realistic rebuild plus a season to recover trade, not a default twelve months.',
          'Loss of licence, where you are licensed.',
        ]},
        { type: 'callout', variant: 'warning', title: 'Fire risk documentation is the thing that moves your premium', text: 'A current fire risk assessment, tested alarms and emergency lighting, and documented staff training are what insurers respond to in accommodation. Have them in order before you go to market, not after.' },
      ],
    },
    connectivity: {
      summary: 'Guest wifi is a reviewed amenity. Keep it away from your PMS.',
      body: [
        { type: 'paragraph', text: 'Guest wifi is one of the most commonly mentioned items in accommodation reviews, and poor coverage costs bookings in a way that is hard to see in a P&L. The technical problem is usually coverage across a building never designed for it, not raw bandwidth. The security problem is more serious: guest devices must never sit on the same network as your property management system or card terminals.' },
        { type: 'list', items: [
          'Survey coverage room by room. A fast line at the router is irrelevant on the top floor.',
          'Separate networks for guests, staff, PMS and payments — this is a card scheme expectation as well as good practice.',
          'Business fibre at \u00a325\u2013\u00a360 a month covers most small properties; larger hotels with heavy concurrent guest use are where a leased line starts to earn its \u00a3200\u2013\u00a3600+.',
          'The analogue phone switch-off affects legacy room phones, lift lines and fire alarm dialers. Check all three.',
        ]},
      ],
    },
    faqs: [
      { q: 'How do we stop paying to heat empty rooms?', a: 'Key-card power controls and thermostatic setbacks on unoccupied rooms are the standard answer, and many older properties have neither. The principle is that a vacant room should be held at a setback temperature that is comfortable to bring up quickly, not at full occupied conditions. In a property with meaningful seasonal vacancy this is usually the largest single energy saving available.' },
      { q: 'Can we get a waste contract that changes with the season?', a: 'Some carriers will flex frequency seasonally and some will not, and it is worth making it a condition of the tender rather than an afterthought. Because collection is priced per lift, a fixed schedule guarantees you overpay in your quiet months. If your current carrier will not flex, that alone is a reason to re-tender.' },
      { q: 'Are we liable for guests\u2019 belongings?', a: 'In many cases yes, under the Hotel Proprietors Act 1956 where it applies to your business, and there are conditions about displaying the statutory notice that affect the limits. Guests\u2019 property cover is a specific section on an accommodation policy — check both that it is present and what the per-guest limit is, because the defaults are often low.' },
    ],
    related: ['restaurants', 'pubs-and-bars', 'care-homes'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'pubs-and-bars',
    name: 'Pubs and bars',
    singular: 'a pub',
    title: 'Pub & Bar Running Costs (UK, 2026)',
    description:
      'What UK pubs and bars pay for energy, waste collection, insurance and connectivity in 2026 — cellar cooling, glass waste and licensed premises risk.',
    cardBlurb: 'Cellar cooling runs 24/7 and glass dominates the waste contract.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'A pub has two cost drivers that no other trade shares in the same combination: a cellar that must be cooled continuously to a tight temperature band whatever the trade, and a waste stream dominated by glass, which is heavy, voluminous and completely distorts a general waste contract if it is not separated. Add licensed premises risk on the insurance side and you have a cost profile that generic comparison sites handle badly.' },
      { type: 'keyTakeaways', items: [
        'Cellar cooling is a continuous load and often the largest single item on the electricity bill.',
        'Glass needs its own collection — putting it through general waste is expensive twice over.',
        'Loss of licence cover and assault liability are specific to licensed premises.',
        'Card terminals, gaming machines and sports broadcasting all depend on the same connection.',
      ]},
    ],
    energy: {
      summary: 'Cellar cooling, ice, and glasswashers — all running regardless of trade.',
      body: [
        { type: 'paragraph', text: 'A pub\u2019s baseload is remarkably high relative to its trading pattern. Cellar cooling runs 24 hours a day and must hold a tight band, ice machines run continuously, bottle coolers and back-bar fridges never switch off, and glasswashers cycle hot water throughout service. That baseload barely moves on a quiet Tuesday, which is why usage does not track takings and why the contract, not behaviour, is where the saving is.' },
        { type: 'list', items: [
          'Cellar cooling maintenance is the highest-return measure available: a fouled condenser or a failing door seal makes the unit run permanently.',
          'Cellar insulation and a properly sealing door pay back faster than almost any other capital item in a pub.',
          'Ice machines are a large and invisible load — site them away from heat sources and keep the condensers clean.',
          'Kitchen extraction, if you serve food, is a separate and substantial load worth treating as its own exercise.',
        ]},
      ],
    },
    waste: {
      summary: 'Glass is the whole conversation.',
      body: [
        { type: 'paragraph', text: 'Glass is heavy, bulky and endlessly generated. Put it in a general waste bin and you fill the bin fast, pay for the lift, and in many contracts risk weight-based surcharges as well. A separate glass collection is almost always cheaper, and in some areas glass is collected at a reduced rate because it has recycling value.' },
        { type: 'list', items: [
          'Separate glass collection — the single most effective change most pubs can make to a waste bill.',
          'Food waste, if you serve food, is a separate stream and heavy enough to justify segregation on its own.',
          'Cardboard from deliveries should be flattened into mixed recycling, not general.',
          'Used cooking oil, if you have a fryer, must go to a registered carrier and is often collected free — never pay premium disposal rates for it.',
        ]},
        { type: 'callout', variant: 'info', title: 'Weekend peaks are a right-sizing problem, not a price problem', text: 'A pub generates most of its waste across three days. If your bin overflows on Sunday and sits half empty by Thursday, the answer is usually a Monday collection and a larger container rather than a cheaper rate.' },
      ],
    },
    insurance: {
      summary: 'Licensed premises carry exposures a general policy will not cover.',
      body: [
        { type: 'paragraph', text: 'Licensed premises are underwritten differently, and for good reason: alcohol, late hours and crowds change both the frequency and the nature of claims. The covers that matter most are the ones a generic packaged policy often leaves out — loss of licence, assault on staff, and adequate public liability limits for a venue with high footfall and entertainment.' },
        { type: 'list', items: [
          'Employers\u2019 liability — legally required, and bar staff working late carry a distinct risk profile.',
          'Public liability — check the limit against your capacity and any entertainment licence conditions.',
          'Loss of licence — covers the income impact if your licence is suspended or revoked.',
          'Assault cover for staff, which is a real and frequently omitted exposure in late-night venues.',
          'Contents and stock — including cellar stock, and glass for windows and mirrors.',
          'Business interruption — with an indemnity period reflecting a realistic refit, not a default year.',
        ]},
      ],
    },
    connectivity: {
      summary: 'Card, gaming, jukebox, EPOS and sport — one line, no tolerance for failure.',
      body: [
        { type: 'paragraph', text: 'A modern pub runs more connected services than most retailers: card terminals, EPOS, gaming and amusement machines, digital jukeboxes, sports broadcasting and customer wifi. Losing the line on a match night is not a recoverable evening, which makes resilience worth more than headline speed.' },
        { type: 'list', items: [
          'Business fibre at \u00a325\u2013\u00a360 a month is normally ample bandwidth. Buy the support, not the speed.',
          '4G/5G failover is strongly justified — it keeps card payments alive through an outage.',
          'Keep customer wifi on a separate network from EPOS and card terminals.',
          'Check what your sports broadcast provider actually requires; some services have their own connectivity conditions.',
        ]},
      ],
    },
    faqs: [
      { q: 'Why is our electricity bill high when trade is quiet?', a: 'Because most of a pub\u2019s consumption is baseload rather than trade-driven. Cellar cooling, ice machines and bottle coolers run continuously whether you have two customers or two hundred. That is why a quiet week barely reduces the bill, and why cellar cooling maintenance and insulation deliver more saving than anything you can change behind the bar.' },
      { q: 'Do we really need a separate glass collection?', a: 'In almost every case, yes. Glass is heavy and bulky, so it fills a general waste bin quickly and you pay per lift regardless of what is in it — and some contracts add weight surcharges on top. A dedicated glass collection is usually cheaper overall, and in some areas it is collected at a reduced rate because the material has value.' },
      { q: 'What is loss of licence cover?', a: 'It covers the financial impact if your premises licence is suspended, revoked or not renewed — the loss of trade, and in some wordings the reduction in the value of the business. It is specific to licensed premises and is frequently missing from generic packaged policies, so check whether it is on your schedule rather than assuming.' },
    ],
    related: ['restaurants', 'hotels-and-guest-houses', 'cafes-and-coffee-shops'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'nurseries-and-schools',
    name: 'Nurseries and schools',
    singular: 'a nursery',
    title: 'Nursery & School Running Costs 2026',
    description:
      'What UK nurseries, pre-schools and independent schools pay for energy, waste, insurance and connectivity in 2026.',
    cardBlurb: 'Term-time patterns, safeguarding cover, and buildings that leak heat.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'Education settings have a consumption pattern almost no other sector shares: intense use during term time, near-zero for long stretches, and a legal requirement to hold temperatures at a comfortable level for young children whenever they are present. On the insurance side, the defining exposure is not the premises at all — it is safeguarding and abuse cover, and the adequacy of that is what should be checked first.' },
      { type: 'keyTakeaways', items: [
        'Term-time patterns make contract shape and holiday setbacks more valuable than tariff shopping.',
        'Nappy and hygiene waste is a distinct stream in early years settings.',
        'Abuse and safeguarding cover is the section that matters most and is often sub-limited.',
        'Filtering, monitoring and safeguarding obligations shape the connectivity requirement.',
      ]},
    ],
    energy: {
      summary: 'Heating dominates, and holiday setbacks are the biggest lever.',
      body: [
        { type: 'paragraph', text: 'Space heating is the largest cost in most education settings, because young children are sedentary and buildings are frequently older, high-ceilinged and poorly insulated. The saving people miss is the holidays: heating and ventilation schedules are often left on term-time settings through a six-week summer break and every half term, which is weeks of a full heating programme running for an empty building.' },
        { type: 'list', items: [
          'Audit your heating and ventilation schedule against the actual term calendar, including INSET days and half terms.',
          'Frost protection is what an empty building needs, not comfort heating.',
          'Kitchens, where you cook on site, carry their own extraction and refrigeration profile.',
          'If you are half-hourly metered, your peak is the morning warm-up — capacity should be sized to that, and after any building work it frequently is not.',
        ]},
      ],
    },
    waste: {
      summary: 'General, food, recycling — plus a hygiene stream in early years.',
      body: [
        { type: 'paragraph', text: 'Nurseries generate a substantial nappy and hygiene waste stream that is classed as offensive waste rather than clinical, and it needs a licensed carrier and correct packaging. Schools generate high volumes of paper and card, food waste where meals are served on site, and general waste — all with a volume that collapses during holidays while the collection schedule usually does not.' },
        { type: 'list', items: [
          'Offensive/hygiene waste in early years settings — a licensed route, and cheaper than clinical waste, so check you are not being charged clinical rates.',
          'Food waste where meals are prepared or served on site.',
          'Paper and card recycling, which is the dominant volume in schools.',
          'Ask whether your carrier will suspend or reduce collections during holidays — a fixed schedule across a six-week summer is pure waste.',
        ]},
      ],
    },
    insurance: {
      summary: 'Safeguarding and abuse cover comes first. Everything else follows.',
      body: [
        { type: 'paragraph', text: 'For any setting working with children, abuse and safeguarding cover is the section that determines whether a serious claim is met. It is frequently excluded or heavily sub-limited on generic commercial policies, and the limit is the thing to establish in writing before comparing premiums at all.' },
        { type: 'list', items: [
          'Abuse and safeguarding — get the sub-limit in writing. This is not a section to accept on default terms.',
          'Employers\u2019 liability — legally required, including for apprentices and students on placement.',
          'Public liability — check limits against any local authority funding agreement, which frequently specifies a minimum.',
          'Professional indemnity — relevant where educational advice or assessment is provided.',
          'Contents and equipment — play equipment, IT and specialist resources.',
          'Business interruption — a closure has an income effect that continues past reopening, because places take time to refill.',
        ]},
        { type: 'callout', variant: 'warning', title: 'Check your cover before you add a service', text: 'Adding wraparound care, holiday clubs, transport or off-site trips changes the risk materially. Each needs telling your insurer about — adding a service without updating the policy is one of the most common reasons a claim in this sector is disputed.' },
      ],
    },
    connectivity: {
      summary: 'Filtering and monitoring obligations make this a compliance question.',
      body: [
        { type: 'paragraph', text: 'Education settings have safeguarding duties around filtering and monitoring of internet access, so the connectivity conversation is not just about bandwidth. Alongside that sits practical demand: cloud-based learning platforms, parent communication apps, CCTV, door access and registration systems.' },
        { type: 'list', items: [
          'Confirm what filtering and monitoring your provider supports and how it is evidenced — you may be asked to demonstrate it.',
          'Separate networks for staff, learners and guest or parent access.',
          'Business fibre suits most single-site nurseries; larger schools with heavy concurrent device use are where a leased line becomes worth costing.',
          'Check what happens to door access and registration systems during an outage — for a setting responsible for children, that is a safeguarding question, not an IT one.',
        ]},
      ],
    },
    faqs: [
      { q: 'How much can holiday setbacks actually save?', a: 'For a setting with long closures it is usually the single largest energy saving available, because it removes weeks of full heating and ventilation for an empty building. The work is unglamorous — going through the building management system or timeclocks and matching them to the actual term calendar including INSET days — but it costs nothing and recurs every year.' },
      { q: 'Is nappy waste clinical waste?', a: 'Generally no. Nappies and similar hygiene waste from a healthy population are classed as offensive waste, which needs a licensed carrier and correct packaging but costs considerably less than infectious clinical waste. Settings that have been put on a clinical waste contract for nappies are usually overpaying substantially, and it is worth checking your classification.' },
      { q: 'What should we check on abuse cover?', a: 'The sub-limit, in writing, and whether it sits inside or on top of your public liability limit. It is frequently excluded or capped at a level well below the main policy limit on generic commercial cover. For any setting working with children this is the section to establish before comparing premiums, because a cheaper policy is often cheaper precisely here.' },
    ],
    related: ['care-homes', 'offices-and-professional-services'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'dental-and-medical-practices',
    name: 'Dental and medical practices',
    singular: 'a practice',
    title: 'Dental & Medical Practice Costs 2026',
    description:
      'What UK dental and medical practices pay for energy, clinical waste, insurance and connectivity in 2026 — including amalgam and sharps obligations.',
    cardBlurb: 'Clinical waste and decontamination drive the cost; indemnity drives the risk.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'Clinical practices carry a compliance-heavy cost base. Decontamination and sterilisation run continuously through the day, clinical waste splits into several separately regulated streams, and dental practices have specific obligations around amalgam that no other trade shares. Insurance is dominated by professional indemnity, which for clinicians is usually held individually as well as at practice level.' },
      { type: 'keyTakeaways', items: [
        'Autoclaves, compressors and suction run all day and are the electrical baseload.',
        'Clinical waste, sharps, and — for dental — amalgam are separate regulated streams.',
        'Practice cover sits alongside, not instead of, individual clinical indemnity.',
        'Patient records make cyber cover and data protection a front-line issue.',
      ]},
    ],
    energy: {
      summary: 'Decontamination equipment and compressors, running all session.',
      body: [
        { type: 'paragraph', text: 'The electrical load in a clinical practice is dominated by equipment that runs whether or not a patient is in the chair: autoclaves cycling between patients, dental compressors and suction motors running through the session, and air conditioning holding surgery temperatures. Lighting and reception are trivial by comparison. Because the load follows session times rather than opening hours, a practice running extended hours has a longer high-consumption day than the rota suggests.' },
        { type: 'list', items: [
          'Compressor and suction maintenance affects both energy use and downtime — a labouring compressor costs twice.',
          'Stagger equipment start-up rather than energising everything at the start of the session, particularly if you are half-hourly metered with capacity charges.',
          'Surgery air conditioning is a genuine load; setbacks between sessions are usually acceptable and rarely configured.',
        ]},
      ],
    },
    waste: {
      summary: 'Several regulated streams, and dental adds amalgam on top.',
      body: [
        { type: 'paragraph', text: 'Clinical waste is not one contract. Infectious waste, sharps, medicinal waste and offensive waste each have their own packaging, colour coding, carrier requirements and consignment paperwork. Dental practices additionally must capture and separately dispose of amalgam, which is a hazardous waste with its own regime and requires a functioning amalgam separator.' },
        { type: 'table', caption: 'Clinical practice waste streams', headers: ['Stream', 'Handling', 'Cost note'],
          rows: [
            ['Infectious clinical', 'Consignment-noted, treated or incinerated', 'The most expensive stream per kilo'],
            ['Sharps', 'Rigid UN-approved containers', 'Priced per container — right-size them'],
            ['Medicinal / pharmaceutical', 'Separate, consignment-noted', 'Distinct from infectious waste'],
            ['Offensive (non-infectious)', 'Licensed carrier, lower cost', 'Commonly overpaid by being put through a clinical contract'],
            ['Amalgam (dental)', 'Separator plus hazardous waste route', 'Separator servicing is a recurring cost — budget it'],
            ['General and recycling', 'Standard commercial collection', 'Should be the majority of volume by weight'],
          ]},
        { type: 'callout', variant: 'warning', title: 'Offensive waste is not clinical waste', text: 'The most common overspend in this sector is non-infectious offensive waste being disposed of on a clinical contract at clinical prices. The classification is worth auditing against what you actually generate — the difference over a year is substantial.' },
      ],
    },
    insurance: {
      summary: 'Practice cover sits alongside individual clinical indemnity, not instead of it.',
      body: [
        { type: 'paragraph', text: 'Clinical negligence indemnity is normally held by the individual clinician, often through a defence organisation or a regulated insurer, and that is separate from the practice\u2019s own commercial insurance. Both are needed, and the gap between them — who covers the practice as an entity, and who covers an employed or associate clinician — is worth establishing explicitly rather than assuming.' },
        { type: 'list', items: [
          'Employers\u2019 liability — legally required, including for nurses, hygienists and reception staff.',
          'Public liability — for patients and visitors, distinct from clinical negligence.',
          'Practice-level professional indemnity, and clarity on how it interacts with individual clinician indemnity.',
          'Contents and equipment — clinical equipment is expensive to reinstate and specialist to replace.',
          'Business interruption — including the time to re-commission decontamination facilities, which is not quick.',
          'Cyber — patient records make this a front-line exposure, not an optional extra.',
        ]},
      ],
    },
    connectivity: {
      summary: 'Patient records and imaging, with data protection duties attached.',
      body: [
        { type: 'paragraph', text: 'Practice management systems, digital imaging, and increasingly cloud-hosted patient records all depend on the connection, and all of them involve special category health data — which raises the stakes on both availability and security well above a typical small business.' },
        { type: 'list', items: [
          'Digital radiography and imaging generate large files; upload speed matters if records are cloud-hosted or shared.',
          'Segregate patient wifi from the clinical network without exception.',
          'Confirm your backup and recovery position, and that backups are tested — a ransomware incident in a practice is a data protection incident as well as an IT one.',
          'Consider what a full-day outage costs in cancelled appointments before deciding business fibre is enough.',
        ]},
      ],
    },
    faqs: [
      { q: 'Why is our clinical waste bill so high?', a: 'Usually because non-infectious offensive waste is going through the clinical stream at clinical prices. Infectious clinical waste is the most expensive stream per kilo by a wide margin, and a lot of what practices generate does not belong in it. Auditing the classification against what you actually produce is the single biggest saving available in this sector.' },
      { q: 'Do we need an amalgam separator?', a: 'Dental practices placing or removing amalgam are required to capture it rather than allow it into the waste water system, which in practice means a functioning separator that is serviced and whose captured waste goes out through a hazardous waste route. Both the servicing and the disposal are recurring costs worth budgeting rather than treating as incidental.' },
      { q: 'Does practice insurance cover clinical negligence?', a: 'Generally not — clinical negligence indemnity is normally held by the individual clinician through a defence organisation or regulated insurer, while the practice holds commercial cover for premises, employees, equipment and the entity itself. Both are needed. The important thing is to establish explicitly who covers associates and employed clinicians, because that is where gaps appear.' },
    ],
    related: ['care-homes', 'veterinary-practices', 'offices-and-professional-services'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'warehousing-and-logistics',
    name: 'Warehousing and logistics',
    singular: 'a warehouse',
    title: 'Warehouse & Logistics Costs 2026',
    description:
      'What UK warehousing and logistics operations pay for energy, waste, insurance and connectivity in 2026 — capacity charges, lighting and stock cover.',
    cardBlurb: 'Capacity charges and high-bay lighting; stock is the insurance conversation.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'Warehousing has the largest gap between what a business thinks it is paying for and what it is actually paying for. On a half-hourly meter, available capacity is charged whether or not you use it, and a site that has changed its racking, added charging bays or removed a production line is frequently paying for capacity it no longer needs — or being penalised for exceeding what it has. That single item is worth more than most tariff negotiations.' },
      { type: 'keyTakeaways', items: [
        'Available capacity (kVA) is charged whether used or not — audit it after any change.',
        'High-bay lighting is the dominant load in most warehouses and the easiest to fix.',
        'Cardboard and shrink-wrap make waste a right-sizing and baling exercise.',
        'Stock value and the goods-in-transit gap are the insurance issues that matter.',
      ]},
    ],
    energy: {
      summary: 'Lighting, capacity charges, and increasingly EV and MHE charging.',
      body: [
        { type: 'paragraph', text: 'A warehouse\u2019s load is flat and lighting-dominated. High-bay lighting over a large footprint runs whenever the site is operational, and in older facilities it is still discharge lighting that is both inefficient and slow to restrike. Beyond that, materials handling equipment charging — forklifts and increasingly electric vehicles — has quietly become a substantial and growing load that most sites have never re-baselined their capacity against.' },
        { type: 'list', items: [
          'LED replacement with zonal and daylight controls is the highest-return measure in almost every warehouse. Aisles do not need lighting when nobody is in them.',
          'Audit available capacity (kVA) against actual maximum demand. Paying for unused capacity is common and entirely avoidable.',
          'MHE and EV charging should be scheduled off-peak where your tariff makes that worthwhile — on a half-hourly meter it frequently does.',
          'Dock door discipline and air curtains matter if any part of the building is heated or chilled.',
        ]},
        { type: 'callout', variant: 'tip', title: 'Your load factor is a negotiating position', text: 'A flat, predictable, high load factor is attractive to suppliers — far more so than a spiky retail profile. Put your consumption profile in front of them when you tender rather than just asking for a price.' },
      ],
    },
    waste: {
      summary: 'Cardboard, shrink-wrap and pallets — volume, not weight.',
      body: [
        { type: 'paragraph', text: 'Logistics waste is packaging: cardboard, shrink-wrap and stretch film, strapping and broken pallets. All of it is bulky and light, which is the worst possible combination under per-lift pricing. A warehouse filling general waste containers with unbaled cardboard is paying repeatedly to move air.' },
        { type: 'list', items: [
          'A cardboard baler usually pays back quickly at warehouse volumes, and baled cardboard is often collected at a reduced rate or paid for.',
          'Shrink-wrap and film can be separately recycled at volume — worth asking about specifically, as it is often lumped into general.',
          'Broken pallets have a repair and resale market; paying to dispose of them is usually unnecessary.',
          'If you handle any hazardous goods, storage and disposal obligations follow the material, not the building.',
        ]},
      ],
    },
    insurance: {
      summary: 'Stock value, and the gap between premises cover and transit cover.',
      body: [
        { type: 'paragraph', text: 'The insurance conversation in logistics is about goods, and specifically about whose goods they are and where they were when something happened. Stock held at the premises, goods in transit, and goods held on behalf of customers are all distinct, and the gap between them is where uninsured losses appear.' },
        { type: 'list', items: [
          'Stock and contents — valued at peak, not average, and reviewed after any change in what you handle.',
          'Goods in transit, and goods held in trust or on commission for customers, which standard contents cover does not extend to.',
          'Employers\u2019 liability — legally required, and materials handling is a higher-hazard employee group.',
          'Public liability, and product liability where you assemble, repack or label.',
          'Business interruption — including denial of access, which matters on shared estates.',
          'Fleet and haulage cover where you operate vehicles, which is a separate exercise entirely.',
        ]},
        { type: 'callout', variant: 'warning', title: 'Racking changes and sprinkler design', text: 'Changing racking height or configuration can invalidate the fire protection design your policy assumes. Tell your insurer before you re-rack, not after — this is a well-known route to a declined fire claim in this sector.' },
      ],
    },
    connectivity: {
      summary: 'WMS, scanners and telematics across a large physical footprint.',
      body: [
        { type: 'paragraph', text: 'A warehouse management system, handheld scanners, telematics and increasingly automation all depend on coverage across a large, metal-racked building that is genuinely hostile to wireless. The line into the building is rarely the constraint; the network inside it usually is.' },
        { type: 'list', items: [
          'Survey coverage across the racked footprint, not just at the office end. Racking blocks signal in ways an empty-building survey will not reveal.',
          'If the WMS is cloud-hosted, an outage stops picking entirely — the case for a leased line with a contractual fix time is stronger here than in most sectors.',
          'Failover is worth costing against an hour of stopped picking, which is usually a larger number than owners expect.',
          'Keep guest and driver wifi separate from the operational network.',
        ]},
      ],
    },
    faqs: [
      { q: 'What is available capacity and why are we paying for it?', a: 'On a half-hourly metered site you agree a maximum capacity in kVA with your distribution network operator, and you are charged for that capacity whether or not you use it — with penalties if you exceed it. Sites that have removed plant, changed racking or downsized frequently keep paying for capacity they no longer need. It is worth auditing against your actual maximum demand data, and it is one of the few genuinely large savings that requires no operational change.' },
      { q: 'Is a cardboard baler worth it?', a: 'At warehouse volumes, usually yes. Because waste is priced per lift rather than per kilo, the saving comes from removing collections rather than reducing weight — and baling compresses cardboard enough to cut collections substantially. Many carriers will also collect baled cardboard at a reduced rate or pay for it, which changes the payback calculation again. Work it against your current lift schedule before buying.' },
      { q: 'Do we need to tell our insurer about racking changes?', a: 'Yes, and this matters more than most operators realise. Sprinkler and fire protection design is specified against a particular racking height and configuration. Changing it can put you outside the design basis your policy assumes, which is a well-known route to a fire claim being reduced or declined. Notify before the work, not after.' },
    ],
    related: ['construction-contractors', 'convenience-stores', 'offices-and-professional-services'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-broadband-vs-leased-line'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'construction-contractors',
    name: 'Construction and trades contractors',
    singular: 'a contractor',
    title: 'Contractor Costs & Insurance 2026',
    description:
      'What UK construction firms and trades contractors pay for insurance, waste, energy and connectivity in 2026 — including CIS, tools and site waste.',
    cardBlurb: 'Insurance is the whole conversation; site waste and tools cover are where gaps appear.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'For a contractor, the cost review is dominated by insurance rather than utilities — most of the work happens on someone else\u2019s site, drawing someone else\u2019s power. What matters is that the cover matches how you actually work: employed versus subcontracted labour, the height and type of work, whether you handle hot works, and who owns the tools when they are stolen from a van at 3am.' },
      { type: 'keyTakeaways', items: [
        'Public liability limits are usually set by your main contractor or client, not by you.',
        'Labour-only subcontractors normally count for employers\u2019 liability — this is the most common gap in the trade.',
        'Tools in vans are a specific, heavily conditioned cover with overnight requirements.',
        'Site waste needs a registered carrier and transfer notes, even for small volumes.',
      ]},
    ],
    insurance: {
      summary: 'The centre of the whole cost picture for a contractor.',
      body: [
        { type: 'paragraph', text: 'Contractors are underwritten on what work they do, at what height, with what materials, and with what labour arrangement. Get any of those wrong on the proposal and the policy may not respond. The two that cause most disputes are labour-only subcontractors — who normally count as employees for employers\u2019 liability purposes regardless of how they invoice — and hot works, which frequently carry specific conditions.' },
        { type: 'list', items: [
          'Public liability — commonly \u00a32m, \u00a35m or \u00a310m, and usually specified by your client or main contractor rather than chosen by you.',
          'Employers\u2019 liability — legally required, and it normally captures labour-only subcontractors. The test is the working relationship, not the invoice.',
          'Contractors\u2019 all risks — cover for the works themselves while in progress.',
          'Tools and plant — including cover for tools left in a vehicle overnight, which carries specific and strictly applied conditions.',
          'Professional indemnity — needed for any design element, and design-and-build contracts almost always require it.',
          'Hot works conditions — welding, grinding and torch work commonly carry a permit requirement and a fire watch period.',
        ]},
        { type: 'callout', variant: 'warning', title: 'The overnight tools condition is applied strictly', text: 'Most tools-in-transit policies exclude theft from an unattended vehicle overnight unless the tools are removed, or the vehicle is in a locked building or a secured compound. This is one of the most commonly declined claims in the trade, and it is declined on a condition the contractor had agreed to.' },
      ],
    },
    waste: {
      summary: 'Site waste, Duty of Care, and the skip that is not your only option.',
      body: [
        { type: 'paragraph', text: 'Construction waste carries the same Duty of Care obligations as any other commercial waste: a registered carrier and a waste transfer note you must be able to produce. Volume varies hugely by job, which makes flexibility more valuable than a headline rate, and segregation genuinely pays because inert materials are much cheaper to dispose of than mixed loads.' },
        { type: 'list', items: [
          'Segregate inert waste — hardcore, concrete, soil — from mixed construction waste. Mixed loads are priced at the highest common denominator.',
          'Plasterboard is a separate stream with its own requirements and cannot go into general construction waste.',
          'Hazardous materials, including anything containing asbestos, have their own consignment regime — never assume a general carrier will take them.',
          'Skips are not always cheapest. Wait-and-load and grab hire are often better for small volumes or where permits would be needed for a skip on the highway.',
        ]},
      ],
    },
    energy: {
      summary: 'Yard, workshop and stores — modest, but frequently overlooked entirely.',
      body: [
        { type: 'paragraph', text: 'Most contractors think they have no energy contract worth reviewing because the work happens on client sites. In practice most have a yard, a workshop or a stores unit with a supply that has never been looked at, often sitting on deemed rates because the site was taken on without a change of tenancy being completed.' },
        { type: 'list', items: [
          'Check whether your yard or unit is actually on a contract. Premises taken over without completing a change of tenancy default to deemed rates, commonly 33\u201345p per kWh against 23\u201330p on a negotiated fix.',
          'Workshop compressors, welding plant and heating are the loads that matter where they exist.',
          'Site power drawn under a temporary builder\u2019s supply is a separate arrangement and worth checking on longer projects.',
        ]},
      ],
    },
    connectivity: {
      summary: 'Office and yard connectivity, plus mobile data for the field.',
      body: [
        { type: 'paragraph', text: 'The office and yard need a reliable connection for estimating, project management and increasingly cloud-based drawings and site photos. The field need is mobile data, and coverage on site is a practical constraint on any system that requires operatives to upload from a phone.' },
        { type: 'list', items: [
          'Business fibre at the office or yard; upload speed matters if you are moving drawings and site photography.',
          'Check mobile coverage before committing to any site system that requires live upload from operatives.',
          'Consider a mobile data plan across the field team rather than relying on personal allowances, which is both cheaper at scale and cleaner for data protection.',
        ]},
      ],
    },
    faqs: [
      { q: 'Do labour-only subcontractors need to be on our employers\u2019 liability?', a: 'Almost always yes. The test is the working relationship rather than how someone invoices: if you direct and control the work, provide the materials and the tools, and they supply only their labour, they generally count as an employee for employers\u2019 liability purposes. Getting this wrong is one of the most common and most expensive errors in the trade, because it is only discovered when someone is injured.' },
      { q: 'Are our tools covered if stolen from the van overnight?', a: 'Usually only if you complied with the overnight condition, and those conditions are applied strictly. Most policies require tools to be removed from the vehicle overnight, or the vehicle to be inside a locked building or secure compound. This is one of the most frequently declined claims in construction, and it is declined on a term the contractor accepted at inception. Read the condition and work to it.' },
      { q: 'What public liability limit do we need?', a: 'Whatever your client or main contractor specifies, which is usually the binding constraint. £2m is a common minimum for domestic work, £5m is standard on commercial sites, and £10m is frequently required for public sector or larger principal contractors. Check the contract before you renew rather than after you have won the job.' },
    ],
    related: ['warehousing-and-logistics', 'offices-and-professional-services'],
    guides: ['business-insurance-guide', 'commercial-waste-collection-cost', 'business-energy-rates'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'dry-cleaners-and-launderettes',
    name: 'Dry cleaners and launderettes',
    singular: 'a dry cleaner',
    title: 'Dry Cleaner & Launderette Costs 2026',
    description:
      'What UK dry cleaners and launderettes pay for energy, waste, insurance and connectivity in 2026 — solvent handling, gas load and customers\u2019 goods.',
    cardBlurb: 'The most energy-intensive small unit on the high street, with solvent obligations attached.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'Per square metre, a dry cleaner or launderette is among the most energy-intensive businesses on any high street — heating water and generating steam continuously through the trading day. Dry cleaning adds solvent handling, which brings hazardous waste obligations and specific insurance requirements that a general shop policy will not address. And you are holding customers\u2019 property, which is its own cover.' },
      { type: 'keyTakeaways', items: [
        'Water heating and steam generation dominate; gas is often the larger of the two fuel bills.',
        'Solvent residues and filters are hazardous waste with a consignment regime.',
        'Customers\u2019 goods cover is essential and often missing from generic retail policies.',
        'Machine breakdown stops trade completely — business interruption should reflect that.',
      ]},
    ],
    energy: {
      summary: 'Steam, hot water and tumble drying, continuously.',
      body: [
        { type: 'paragraph', text: 'The load is heat. Boilers generating steam for presses and finishing, hot water for washing, and tumble dryers running through the day. In a gas-fired operation, gas is usually the larger bill and the one that gets least attention — most operators shop the electricity contract and leave gas on a rollover. Given the volume of gas a laundry uses, that is usually the wrong way round.' },
        { type: 'list', items: [
          'Tender gas as seriously as electricity. On a steam-based operation it is frequently the bigger number, and negotiated fixed gas has been running 7\u20139p per kWh against 10\u201314p deemed.',
          'Boiler maintenance and descaling directly affect fuel consumption — a scaled boiler burns more for the same steam.',
          'Insulate steam lines and fix leaking traps. Steam leaks are continuous losses that are easy to hear and easy to ignore.',
          'Tumble dryer lint filters and ducting affect drying time, which is the same as affecting your gas or electricity bill.',
          'Heat recovery from waste hot water is a real option at laundry volumes and worth costing.',
        ]},
      ],
    },
    waste: {
      summary: 'Solvent residues and filters are hazardous waste, not general.',
      body: [
        { type: 'paragraph', text: 'Dry cleaning generates still residues, contaminated filters and cartridges that are classified as hazardous waste. They need a licensed carrier, consignment notes and correct storage, and they cannot go into a general commercial bin under any circumstances. The rest of the waste stream — packaging, hangers, polythene — is ordinary but voluminous.' },
        { type: 'list', items: [
          'Solvent still residues, spent filters and cartridges — hazardous waste, consignment-noted, licensed carrier only.',
          'Keep your consignment notes. As the producer, you must be able to produce them.',
          'Polythene covers and packaging are high volume and low weight — a right-sizing problem rather than a price one.',
          'Wire hangers are recyclable as scrap metal at volume and some suppliers operate take-back schemes.',
        ]},
      ],
    },
    insurance: {
      summary: 'Customers\u2019 goods, machinery breakdown, and solvent risk.',
      body: [
        { type: 'paragraph', text: 'You are holding property belonging to other people, and the value of a rail of customer garments can be considerable. Customers\u2019 goods cover — sometimes called bailee cover — is the section that responds when those are damaged, lost or destroyed, and it is frequently absent from generic retail packages. On top of that, solvent use changes your fire risk and the way the premises is rated.' },
        { type: 'list', items: [
          'Customers\u2019 goods / bailee cover — check the limit against the value of garments actually on your premises at a busy point.',
          'Machinery breakdown — a failed press or boiler stops trade entirely, and the equipment is specialist and slow to replace.',
          'Business interruption — with an indemnity period reflecting equipment lead times, which are long.',
          'Employers\u2019 and public liability.',
          'Contents and stock, including glass.',
          'Environmental or pollution cover, relevant where solvents are used and increasingly asked about.',
        ]},
        { type: 'callout', variant: 'info', title: 'Tell your insurer which solvent you use', text: 'Different solvents carry different fire and environmental profiles, and machine type matters too. This is a material fact — describe it accurately at inception and update it if you change machines.' },
      ],
    },
    connectivity: {
      summary: 'Modest needs, but the till and ticketing system is the business.',
      body: [
        { type: 'paragraph', text: 'A dry cleaner\u2019s connectivity requirement is small: card payments, and a ticketing or point-of-sale system that tracks which garment belongs to which customer. That second one is not optional — losing access to it mid-day means you cannot reliably return garments, which is a customer service failure of a different order to a slow card machine.' },
        { type: 'list', items: [
          'Business fibre at \u00a325\u2013\u00a360 a month is comfortably enough bandwidth.',
          'Understand how your ticketing system behaves offline, and make sure there is a manual fallback.',
          '4G failover keeps card payments running through an outage for a small monthly cost.',
        ]},
      ],
    },
    faqs: [
      { q: 'Why is our gas bill higher than our electricity bill?', a: 'Because the business is fundamentally about generating heat. Steam for presses and finishing, hot water for washing, and gas-fired drying all draw on gas, and at laundry volumes that adds up faster than the electrical load from motors and lighting. It is also why gas should be tendered as seriously as electricity — most operators shop the electricity and leave gas rolling over, which is the wrong way round for this trade.' },
      { q: 'How do we dispose of solvent waste?', a: 'Still residues, spent filters and contaminated cartridges are hazardous waste. They require a licensed carrier, correct storage and consignment notes, and they cannot go into general commercial waste under any circumstances. As the producer, the Duty of Care and the paperwork sit with you, so keep the consignment notes rather than relying on your carrier to hold them.' },
      { q: 'Are customers\u2019 garments covered on our shop policy?', a: 'Often not, or only to a low limit. Customers\u2019 goods — sometimes called bailee cover — is a specific section, and it is one of the most commonly missing items on generic retail packages sold to dry cleaners. Check the limit against the value of garments actually on your premises at a busy moment, not an average day.' },
    ],
    related: ['barbers-and-salons', 'convenience-stores'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },

  /* ────────────────────────────────────────────────────────────────────── */
  {
    slug: 'veterinary-practices',
    name: 'Veterinary practices',
    singular: 'a veterinary practice',
    title: 'Veterinary Practice Costs 2026',
    description:
      'What UK veterinary practices pay for energy, clinical and pharmaceutical waste, insurance and connectivity in 2026.',
    cardBlurb: 'Clinical and pharmaceutical waste, 24-hour holding, and animal-in-care cover.',
    updatedAt: '2026-09-03',
    intro: [
      { type: 'paragraph', text: 'Veterinary practices combine a clinical cost base with something no human healthcare setting has: animals staying overnight, which means heating, lighting and monitoring running around the clock. The waste picture is more complicated than most practices realise, because pharmaceutical and anatomical waste sit alongside standard clinical streams. And the insurance question that matters most is animals in your care — a cover that generic commercial policies do not include.' },
      { type: 'keyTakeaways', items: [
        'Overnight inpatient facilities put a 24-hour load underneath a daytime practice.',
        'Pharmaceutical, anatomical and cytotoxic waste are separate, consignment-noted streams.',
        'Animals in your care is a distinct cover and is the one clients will claim on.',
        'Practice management systems and digital imaging make an outage a clinical problem.',
      ]},
    ],
    energy: {
      summary: 'A daytime clinical load with a 24-hour inpatient baseload underneath it.',
      body: [
        { type: 'paragraph', text: 'During the day the load looks like any clinical practice: autoclaves, imaging, lighting and air conditioning. What makes veterinary different is what happens after closing. Kennelling and inpatient areas need heating, ventilation and often monitoring overnight, and warming equipment for post-operative patients runs continuously. That baseload means a vet practice consumes far more outside opening hours than a comparable dental or medical surgery.' },
        { type: 'list', items: [
          'Zone your heating so overnight inpatient areas are conditioned without heating consulting rooms and reception.',
          'Ventilation in kennelling is a genuine continuous load and a welfare requirement — it is not a place to economise, so take the saving from the contract instead.',
          'Autoclaves, imaging and laboratory equipment follow session times; stagger start-up if you are half-hourly metered.',
          'A practice offering 24-hour or emergency cover has a near-flat load profile, which is a better negotiating position than most SMEs have. Say so when you tender.',
        ]},
      ],
    },
    waste: {
      summary: 'More streams than most practices expect, each separately regulated.',
      body: [
        { type: 'paragraph', text: 'Veterinary waste splits further than human clinical waste in some respects. Alongside infectious clinical waste and sharps you have pharmaceutical waste including controlled drugs, anatomical waste, and cytotoxic and cytostatic waste where chemotherapy is provided. Each has its own packaging, colour coding and consignment requirements.' },
        { type: 'table', caption: 'Veterinary practice waste streams', headers: ['Stream', 'Handling', 'Note'],
          rows: [
            ['Infectious clinical', 'Consignment-noted, licensed carrier', 'The most expensive stream per kilo'],
            ['Sharps', 'Rigid UN-approved containers', 'Separate containers where cytotoxic drugs are used'],
            ['Pharmaceutical', 'Separate, consignment-noted', 'Controlled drugs have additional denaturing and record requirements'],
            ['Anatomical', 'Separate, incineration route', 'Includes clinical waste from surgery'],
            ['Cytotoxic / cytostatic', 'Distinct stream where chemotherapy is provided', 'Purple-lidded containers; do not mix with general clinical'],
            ['Offensive (non-infectious)', 'Licensed carrier, lower cost', 'Bedding and similar — commonly overpaid on a clinical contract'],
          ]},
        { type: 'callout', variant: 'warning', title: 'Bedding and soiled non-infectious waste is not clinical waste', text: 'Soiled bedding from a healthy animal is offensive waste, not infectious clinical waste, and costs considerably less to dispose of. Practices routinely put the whole lot through one clinical contract and pay clinical rates for it. Audit the classification against what you actually produce.' },
      ],
    },
    insurance: {
      summary: 'Animals in your care is the cover that decides the claims you get.',
      body: [
        { type: 'paragraph', text: 'Your clients\u2019 animals are, in insurance terms, their property — and they are in your custody. Care, custody and control cover for animals is the section that responds when one is injured, lost or dies while in your care, and it sits outside standard public liability. Alongside it, professional indemnity covering veterinary advice and treatment is normally held through a professional body or specialist insurer.' },
        { type: 'list', items: [
          'Animals in care, custody and control — check the per-animal and aggregate limits.',
          'Professional indemnity for clinical advice and treatment.',
          'Employers\u2019 liability — legally required; veterinary nursing carries real injury risk.',
          'Public liability — including for clients and animals in reception areas.',
          'Contents and equipment — imaging, anaesthetic and laboratory equipment is expensive and specialist.',
          'Business interruption, and deterioration of refrigerated stock for vaccines and temperature-sensitive medicines.',
        ]},
        { type: 'callout', variant: 'info', title: 'Vaccine fridge failure is a real and routine claim', text: 'Temperature-sensitive stock is valuable and a fridge failure over a weekend writes it off. Deterioration cover plus a monitored alarm is cheap against the loss.' },
      ],
    },
    connectivity: {
      summary: 'Practice management, imaging and out-of-hours referral.',
      body: [
        { type: 'paragraph', text: 'Practice management systems hold clinical records, digital radiography generates large files that are frequently shared with referral practices or teleradiology services, and out-of-hours arrangements often depend on records being accessible remotely. An outage is a clinical problem, not just an administrative one.' },
        { type: 'list', items: [
          'Upload speed matters for sharing imaging with referral or teleradiology services — check it specifically rather than the headline download figure.',
          'Confirm how records are accessible during an outage, particularly if you provide or participate in out-of-hours cover.',
          'Separate client wifi from the clinical network.',
          'Tested backups — a ransomware incident in a practice holding clinical records and client payment data is a serious event on both fronts.',
        ]},
      ],
    },
    faqs: [
      { q: 'Why does our practice use so much energy overnight?', a: 'Because inpatients do not go home. Kennelling and recovery areas need heating, ventilation and often monitoring around the clock, and post-operative warming equipment runs continuously. That puts a genuine 24-hour baseload underneath what looks from the rota like a daytime business, and it is why a vet practice consumes considerably more out of hours than a comparable dental or medical surgery.' },
      { q: 'Is soiled bedding clinical waste?', a: 'Generally not. Soiled bedding from a healthy animal is offensive waste — it needs a licensed carrier and correct packaging, but it costs considerably less than infectious clinical waste. A lot of practices put everything through one clinical contract and pay clinical rates throughout. Auditing the classification against what you actually generate is usually the biggest waste saving available.' },
      { q: 'Does our public liability cover a client\u2019s animal being injured?', a: 'Normally not. An animal in your custody is your client\u2019s property in your care, and that falls under care, custody and control cover rather than public liability, which is typically excluded from standard commercial policies. It is the section most likely to be claimed on in a veterinary practice, so check both that it is present and what the per-animal and aggregate limits are.' },
    ],
    related: ['dental-and-medical-practices', 'care-homes'],
    guides: ['business-energy-rates', 'commercial-waste-collection-cost', 'business-insurance-guide'],
  },
]

/* ────────────────────────────────────────────────────────────────────────── */
/*  Helpers                                                                    */
/* ────────────────────────────────────────────────────────────────────────── */

export function getAllTrades(): Trade[] {
  return [...TRADES].sort((a, b) => a.name.localeCompare(b.name))
}

export function getTradeBySlug(slug: string): Trade | undefined {
  return TRADES.find((t) => t.slug === slug)
}

export function getAllTradeSlugs(): string[] {
  return TRADES.map((t) => t.slug)
}

export function getRelatedTrades(trade: Trade, limit = 3): Trade[] {
  const explicit = (trade.related ?? [])
    .map((s) => getTradeBySlug(s))
    .filter((t): t is Trade => Boolean(t) && t!.slug !== trade.slug)
  if (explicit.length >= limit) return explicit.slice(0, limit)
  const rest = getAllTrades().filter(
    (t) => t.slug !== trade.slug && !explicit.some((e) => e.slug === t.slug),
  )
  return [...explicit, ...rest].slice(0, limit)
}

/** Every block on a trade page, flattened — used for wordCount. */
export function tradeBlocks(trade: Trade) {
  return [
    ...trade.intro,
    ...trade.energy.body,
    ...trade.waste.body,
    ...trade.insurance.body,
    ...trade.connectivity.body,
  ]
}

export function tradeSitemapEntries(baseUrl: string) {
  return [
    {
      url: `${baseUrl}/trades`,
      lastModified: new Date(
        TRADES.reduce((a, t) => (t.updatedAt > a ? t.updatedAt : a), '2026-01-01'),
      ),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
    ...TRADES.map((t) => ({
      url: `${baseUrl}/trades/${t.slug}`,
      lastModified: new Date(t.updatedAt),
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    })),
  ]
}