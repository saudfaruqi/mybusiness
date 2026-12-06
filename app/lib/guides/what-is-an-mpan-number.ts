import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'what-is-an-mpan-number',
  title: 'What is an MPAN number? How to find and read your supply number',
  seoTitle: 'MPAN and MPRN Numbers Explained',
  description:
    'What an MPAN and MPRN are, where to find them on a business energy bill, how to read each part of the supply number, and how to find a lost one.',
  category: 'energy-contracts',
  author: TEAM,
  publishedAt: '2026-11-06',
  updatedAt: '2026-12-07',
  related: ['how-to-switch-business-energy-supplier', 'when-can-you-switch-business-energy-supplier', 'business-energy-rates'],
  body: [
    {
      type: 'paragraph',
      text:
        'An **MPAN** (Meter Point Administration Number) is the unique reference for an electricity supply point, shown on your bill as the **supply number**. The full version is 21 digits laid out in a box starting with a large **S**; the last 13 digits are the core number that identifies your connection. Gas has its own equivalent, the **MPRN** (Meter Point Reference Number), a shorter single-line number.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'The MPAN identifies the electricity supply point, not the meter itself. It stays with the premises when you change supplier.',
        'The top line describes how the supply is metered and charged. The bottom line (the core) identifies the connection.',
        'Profile class 00 means half-hourly metering. Classes 01 to 08 are non-half-hourly, with 03 to 08 used for businesses.',
        'Lost your bill? Electricity numbers can be found through ECOES or your network operator. Gas numbers through Find My Supplier.',
        'Brokers ask for the MPAN and MPRN because suppliers cannot price a contract without them.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is an MPAN number?',
    },
    {
      type: 'paragraph',
      text:
        "Every electricity connection in Great Britain has an MPAN. It tells the industry which local network your site is on, how the supply is metered and which charges apply. Ofgem describes MPANs and MPRNs as the numbers that identify a property's electricity and gas supply points.",
    },
    {
      type: 'paragraph',
      text:
        'The number belongs to the supply point, not the meter. If your meter is replaced, the MPAN normally stays the same. If you change supplier, it stays the same too, which is why every new supplier asks for it. A large site can have more than one MPAN, for example a separate supply for a car park or a second building.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is an MPRN?',
    },
    {
      type: 'paragraph',
      text:
        'The MPRN is the gas equivalent. It is a single number with no top line, normally printed on your gas bill as the meter point reference. It is often also on a label or tag on the gas pipe next to the meter. Like the MPAN, it stays with the premises when you change supplier.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Where do I find my MPAN on a bill?',
    },
    {
      type: 'paragraph',
      text:
        'Look on the first or second page of your electricity bill for a box labelled **supply number**, often with a large **S** on the left and two rows of numbers. Some suppliers print only the 13-digit core and call it the MPAN or supply number. Citizens Advice notes that for most purposes only the bottom row is needed. Your online account will usually show it too.',
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Smart and half-hourly meters',
      text:
        'If you have a half-hourly or larger commercial meter, the full 21 digits matter more because the top line tells a supplier how your site is settled. Send a photo of the whole box rather than retyping it. Our [half-hourly meters guide](/blog/half-hourly-electricity-meters/) explains how HH bills work.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do you read an MPAN?',
    },
    {
      type: 'paragraph',
      text:
        'The full MPAN has a **top line** of 8 digits (supplementary data) and a **bottom line** of 13 digits (the core). Here is what each part means:',
    },
    {
      type: 'table',
      caption: 'The parts of a 21-digit MPAN',
      headers: ['Part', 'Digits', 'What it tells you'],
      rows: [
        ['Profile class', 'Top line, first 2', 'The type of supply and how it is settled (00 is half-hourly)'],
        ['Meter time switch code', 'Top line, next 3', 'How the meter registers work, for example single rate or day/night'],
        ['Line loss factor class', 'Top line, last 3', 'Which distribution charges and network loss factors apply'],
        ['Distributor ID', 'Core, first 2', 'Your regional electricity network operator (10 to 23)'],
        ['Unique identifier', 'Core, next 10', 'The specific supply point within that network'],
        ['Check digit', 'Core, last 1', 'A digit calculated from the others to catch typing errors'],
      ],
    },
    {
      type: 'paragraph',
      text:
        "The **distributor ID** is useful on its own. It tells you which network region you are in, which affects your standing charge and network costs. For example, 16 is North West England, 12 is London and 23 is Yorkshire. If you are not sure who your network operator is, the code on your bill points you to it.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'What do MPAN profile classes 00 to 08 mean?',
    },
    {
      type: 'paragraph',
      text:
        'The profile class is the first two digits on the top line. It tells suppliers if your usage is recorded every half hour or estimated using a standard pattern (a profile).',
    },
    {
      type: 'table',
      caption: 'Electricity profile classes',
      headers: ['Profile class', 'Meaning', 'Typical user'],
      rows: [
        ['00', 'Half-hourly metered', 'Larger sites, and an increasing number of smaller ones'],
        ['01', 'Domestic, single rate', 'Homes'],
        ['02', 'Domestic, two or more rates (Economy 7 type)', 'Homes'],
        ['03', 'Non-domestic, single rate', 'Small shops, offices, workshops'],
        ['04', 'Non-domestic, two rates', 'Small businesses on day/night tariffs'],
        ['05 to 08', 'Non-domestic with maximum demand recording, grouped by load factor', 'Larger non-half-hourly sites'],
      ],
    },
    {
      type: 'paragraph',
      text:
        "**Half-hourly (00)** sites have usage recorded and billed in 48 half-hour slots a day. **Non-half-hourly (01 to 08)** sites are billed on meter readings, with usage shared across the day using a standard profile. The industry is moving every supply to half-hourly settlement under Elexon's market-wide half-hourly settlement programme, which has a migration deadline in 2027, so you may see a profile class change on your bill.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do I find a lost MPAN or MPRN?',
    },
    {
      type: 'paragraph',
      text:
        'If you have no bill, perhaps because you have just moved into new premises, use the official lookup routes:',
    },
    {
      type: 'list',
      items: [
        '**Ask your current supplier** or check your online account. This is the quickest route if you know who supplies you.',
        '**Electricity (MPAN): ECOES.** Electricity North West and other network operators point property occupiers to the ECOES service for MPAN lookups. You need to be the owner or occupier.',
        "**Electricity: your network operator.** The Energy Networks Association has a postcode tool to find your distribution network operator, which can tell you the MPAN for your address.",
        '**Gas (MPRN): Find My Supplier.** This service, listed by Ofgem, shows your gas supplier, MPRN and gas transporter. Ofgem also lists the Meter Number Helpline on 0870 608 1524.',
      ],
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Just moved in?',
      text:
        'If you have taken on premises and not agreed a contract, you are probably on deemed rates already. As a guide, deemed business electricity commonly runs around 33 to 45p per kWh against 23 to 30p for a negotiated fix (indicative ranges from our [business energy rates](/blog/business-energy-rates/) guide). Finding your MPAN and MPRN is the first step to getting off them.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Why do energy brokers ask for your MPAN?',
    },
    {
      type: 'paragraph',
      text:
        'A supplier cannot give an accurate price without knowing exactly which supply point it is quoting for. The MPAN tells them your region, meter type and charges; the MPRN does the same for gas. With those plus your annual usage, a broker can request prices from several suppliers at once and confirm the contract is placed on the right meter.',
    },
    {
      type: 'paragraph',
      text:
        'Giving out your MPAN is low risk on its own: it identifies a supply point, not you or your bank account. Even so, only share it with a supplier or broker you have chosen to deal with. If you are getting ready to renew, check your dates with our [contract end date checker](/energy/contract-end-date-checker/) and read [how to switch business energy supplier](/blog/how-to-switch-business-energy-supplier/).',
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'Ofgem: Energy terms explained and Find your energy supplier. Citizens Advice: guidance on finding your MPAN. Electricity North West: Metering Point Administration Service guidance (ECOES). Energy Networks Association: Who is my network operator. Elexon: market-wide half-hourly settlement programme (migration deadline May 2027). Profile class and MPAN structure follow the standard industry definitions. Energy prices are indicative ranges from this site, not quotes.',
    },
    {
      type: 'cta',
      heading: 'Have your bill to hand?',
      text: 'Send us your latest electricity and gas bills and we will benchmark your rates against the market.',
      buttonLabel: 'Get my free benchmark',
      href: '/energy/',
    },
  ],
  faqs: [
    {
      q: 'Is the MPAN the same as the meter serial number?',
      a: 'No. The MPAN identifies the supply point and stays with the premises. The meter serial number identifies the physical meter and changes if the meter is replaced.',
    },
    {
      q: 'How many digits is an MPAN?',
      a: 'The full MPAN is 21 digits: an 8-digit top line and a 13-digit core. Many bills and suppliers only need the 13-digit core on the bottom row.',
    },
    {
      q: 'What does profile class 00 mean?',
      a: 'Profile class 00 means the supply is half-hourly metered, so usage is recorded in half-hour slots. Classes 01 to 08 are non-half-hourly supplies billed on meter readings and a standard profile.',
    },
    {
      q: 'How do I find my MPRN without a bill?',
      a: 'Use the Find My Supplier service or the Meter Number Helpline listed by Ofgem. You can also check the tag on the gas pipe next to your meter.',
    },
    {
      q: 'Does my MPAN change if I switch supplier?',
      a: 'No. The MPAN and MPRN stay with the premises when you switch, which is how the new supplier knows which supply to take over.',
    },
  ],
}
