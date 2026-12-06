import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'half-hourly-electricity-meters',
  title: 'Half-hourly electricity meters: what they are and how HH bills work',
  seoTitle: 'Half-Hourly Meters for Business Explained',
  description:
    'What a half-hourly (HH) meter is, when a business needs one, what is on an HH bill (capacity, DUoS bands, reactive power) and how to cut the cost.',
  category: 'energy-contracts',
  author: TEAM,
  publishedAt: '2026-12-07',
  updatedAt: '2026-12-07',
  related: ['what-is-an-mpan-number', 'business-electricity-standing-charges', 'compare-business-energy-quotes'],
  body: [
    {
      type: 'paragraph',
      text:
        'A **half-hourly (HH) meter** records how much electricity a site uses in every half-hour of the day and sends that data to the supplier automatically. Larger sites must be half-hourly metered and settled, and an HH bill is built differently from a standard business bill: as well as unit rates and a standing charge, you pay for the **capacity** your connection is set up to deliver and for network charges that change with the **time of day**.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Profile class 00 at the start of your MPAN means the supply is half-hourly metered.',
        'Larger non-domestic supplies (profile classes 05 to 08) have had to be settled half-hourly since April 2017, and sites over 100 kW demand must be HH metered.',
        'HH bills include an agreed capacity (kVA) charge, network (DUoS) charges that are highest in the red band, usually 4pm to 7pm, and sometimes reactive power charges.',
        'The two quickest savings are usually moving usage out of the red band and making sure your agreed capacity matches what the site really needs.',
        'Market-wide half-hourly settlement is moving every meter to HH settlement, with an industry deadline of May 2027. If you have a smart or AMR meter there is normally nothing you need to do.',
      ],
    },
    { type: 'heading', level: 2, text: 'What is a half-hourly meter?' },
    {
      type: 'paragraph',
      text:
        'A standard business meter is read every so often, and the industry estimates when in the day you used your electricity using a standard profile. An HH meter removes the estimate. It records consumption in 48 half-hour slots a day, and the data is collected remotely. Your supplier is billed for the electricity your site actually used in each half-hour, and that is passed through to you.',
    },
    {
      type: 'paragraph',
      text:
        'You can tell an HH supply from the full 21-digit MPAN on your bill. The first two digits of the top line are the **profile class**, and **00** means half-hourly. Our guide to [reading your MPAN](/blog/what-is-an-mpan-number/) shows where to find it.',
    },
    { type: 'heading', level: 2, text: 'When does a business have to have a half-hourly meter?' },
    {
      type: 'list',
      items: [
        '**Sites over 100 kW.** A supply whose maximum demand is over 100 kW is a 100 kW metering system and must be half-hourly metered.',
        '**Profile classes 05 to 08.** Under an industry change known as P272, larger non-domestic supplies in profile classes 05 to 08 with advanced meters had to move to half-hourly settlement from 1 April 2017. Once moved, they cannot go back.',
        '**Everyone, eventually.** Market-wide half-hourly settlement (MHHS) is moving all meters, including smaller business and domestic supplies, to half-hourly settlement. More on that below.',
      ],
    },
    { type: 'heading', level: 2, text: 'What is on a half-hourly electricity bill?' },
    {
      type: 'table',
      caption: 'The main charges on a typical HH bill. Exact charges depend on your supplier and your network area.',
      headers: ['Charge', 'What it is', 'What drives it'],
      rows: [
        ['Unit rates', 'The price per kWh of the electricity you use, sometimes split by time of day', 'How much you use, and when'],
        ['Standing charge', 'A fixed daily charge for the supply', 'Fixed per day'],
        ['Agreed capacity (kVA)', 'A daily charge for the capacity your connection is set up to deliver', 'Your agreed supply capacity, whether you use it or not'],
        ['Excess capacity', 'Extra charges when demand goes over your agreed capacity', 'Peaks above the agreed kVA'],
        ['DUoS (network) charges', 'Distribution charges set by your local network operator, by time band', 'How much you use in the red, amber and green bands'],
        ['Reactive power', 'A charge when the site draws a lot of reactive power, often from motors and older lighting', 'Your power factor'],
        ['Meter and data services', 'Meter operator and data collection services that HH metering needs', 'Your metering contract'],
      ],
    },
    { type: 'heading', level: 3, text: 'DUoS red, amber and green bands' },
    {
      type: 'paragraph',
      text:
        'Your local distribution network operator (DNO) charges for using its network through Distribution Use of System (DUoS) charges. For HH sites these are split into time bands. **Red** is the peak, usually 4pm to 7pm on weekdays, and costs the most. **Amber** covers the shoulder periods, and **green** is the cheapest, overnight and early morning. The exact times and rates vary by network area, and DNOs set them well in advance, so check the tariff schedule for your region.',
    },
    { type: 'heading', level: 3, text: 'Agreed capacity (kVA)' },
    {
      type: 'paragraph',
      text:
        'Every HH site has an **agreed supply capacity**, measured in kVA. You pay a daily charge for it whether or not you use it, and you can be charged extra if demand goes over it. A capacity set years ago for a previous occupier, or for machinery you no longer run, is a common hidden cost. Equally, setting it too low leads to excess capacity charges.',
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Check your kVA before you tender',
      text:
        'Look at your highest half-hourly demand over the last 12 months and compare it with your agreed capacity. If there is a big gap, ask your network operator about reducing it. Do it before you sign a new contract, because the capacity is part of how you are priced.',
    },
    { type: 'heading', level: 2, text: 'What a supplier needs to quote a half-hourly site' },
    {
      type: 'list',
      items: [
        'The full MPAN, including the top line, so the supplier can see the profile class and network area.',
        'The agreed supply capacity (kVA) and whether the supply is low voltage (LV) or high voltage (HV).',
        'Up to 12 months of half-hourly consumption data. Your current supplier or data collector can provide it.',
        'Details of your meter operator contract, if you arrange it yourself.',
        'Your current contract end date, so the new deal starts on time.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'HH sites are priced individually, so they cannot be quoted from a postcode alone. Suppliers usually price them as a tender, which takes longer than a standard quote. Starting four to six months before your contract ends gives time to compare properly.',
    },
    { type: 'heading', level: 2, text: 'How to cut a half-hourly electricity bill' },
    {
      type: 'list',
      items: [
        '**Move usage out of the red band.** Running dishwashers, compressors, charging or batch processes before 4pm or after 7pm cuts the most expensive network charges.',
        '**Right-size your agreed capacity.** Pay for the capacity you need, with sensible headroom, not what a previous occupier needed.',
        '**Fix a poor power factor.** Power factor correction equipment can reduce reactive power charges on sites with a lot of motors. Ask an electrician for a survey before buying.',
        '**Use your data.** HH data shows exactly when the site uses power, including what is left running overnight and at weekends.',
        '**Compare the whole bill.** On an HH contract the unit rate is only part of the cost. Compare capacity, standing and pass-through charges too.',
      ],
    },
    { type: 'heading', level: 2, text: 'Market-wide half-hourly settlement (MHHS)' },
    {
      type: 'paragraph',
      text:
        'MHHS moves every electricity meter in Great Britain, not just large sites, to half-hourly settlement. The new central systems went live in September 2025, and Ofgem has kept May 2027 as the deadline for suppliers to complete the migration. Suppliers are moving their customers in stages, so yours will confirm when your supply moves.',
    },
    {
      type: 'paragraph',
      text:
        'For most small businesses with a smart or AMR meter there is nothing to do: the meter already records half-hourly data. If you still have an older meter that cannot, ask your supplier about an upgrade. Separately, the government has said that from 1 September 2027 new fixed-term business contracts for smaller sites must include a term about having a smart or advanced meter.',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'Elexon: profile classes and measurement classes. Ofgem: P272 mandatory half-hourly settlement decision and Market-wide Half-Hourly Settlement change request CR067 (November 2026). Drax and national network operator tariff guidance on DUoS time bands, capacity and reactive power charges. GOV.UK: non-domestic smart meter rollout post-2025, government response (September 2026). Network charges and time bands vary by region; check your DNO tariff schedule.',
    },
    {
      type: 'cta',
      heading: 'Half-hourly site? Get it tendered properly',
      text: 'Send us your latest HH bill and your contract end date. We will check your capacity and charges, and tender the supply across the market.',
      buttonLabel: 'Get my HH review',
      href: '/contact/',
    },
  ],
  faqs: [
    {
      q: 'How do I know if I have a half-hourly meter?',
      a: 'Check the top line of the MPAN on your electricity bill. If the first two digits are 00, the supply is half-hourly metered. Your bill will usually also show capacity (kVA) and time-banded network charges.',
    },
    {
      q: 'Can I switch from a half-hourly meter back to a standard meter?',
      a: 'Usually not. Supplies over 100 kW must be half-hourly metered, and profile class 05 to 08 supplies moved to half-hourly settlement under P272 cannot go back. In any case, market-wide half-hourly settlement is moving every meter to half-hourly settlement.',
    },
    {
      q: 'What is the red band on my electricity bill?',
      a: 'The red band is the peak period for network charges, usually 4pm to 7pm on weekdays. Electricity used then carries the highest Distribution Use of System charges. The exact times depend on your network area.',
    },
    {
      q: 'Why am I paying for capacity I do not use?',
      a: 'Half-hourly sites pay a daily charge for their agreed supply capacity (kVA), whether or not they use it. If your capacity is much higher than your real peak demand, ask your network operator about reducing it.',
    },
    {
      q: 'Do I need to do anything for market-wide half-hourly settlement?',
      a: 'Most businesses with a smart or AMR meter need to do nothing. Your supplier will move your supply to half-hourly settlement before the May 2027 deadline and confirm the timing.',
    },
  ],
}
