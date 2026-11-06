import type { Post } from '../posts'
import { ADVISORS } from '../post-authors'

export const post: Post = {
  slug: 'pstn-switch-off-business',
  title: "PSTN switch off 2027: what UK businesses need to do before 31 January",
  seoTitle: 'PSTN Switch Off 2027: A Business Guide',
  description:
    "The PSTN and ISDN switch off is 31 January 2027. What stops working (alarms, card terminals, lift lines), VoIP and SoGEA explained, plus a checklist.",
  category: 'broadband',
  author: ADVISORS,
  publishedAt: '2026-11-06',
  updatedAt: '2026-11-06',
  related: ['business-broadband-vs-leased-line', 'business-insurance-guide'],
  body: [
    {
      type: 'paragraph',
      text:
        "Openreach is closing the UK's old analogue phone network (the PSTN) on **31 January 2027**, and ISDN lines close with it. Every business phone line, and anything else plugged into one, has to move to a digital service before then. Openreach has said repeatedly that the date will not be extended.",
    },
    {
      type: 'keyTakeaways',
      items: [
        'The deadline is 31 January 2027 for both PSTN and ISDN lines run over the Openreach network.',
        'It is not only phones. Alarms, card terminals, lift emergency lines, door entry, fax, franking machines and telecare can all depend on the copper line.',
        'Lines that have not moved by the deadline may go onto a basic emergency service with limited capacity, or be ceased.',
        'Digital phone lines need power and broadband, so plan for power cuts on anything safety critical.',
        'Start with an audit of every device on your lines. Equipment changes are what take the time.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is the PSTN switch off?',
    },
    {
      type: 'paragraph',
      text:
        "The PSTN (public switched telephone network) is the copper network that has carried landline calls in the UK for decades. ISDN is a digital version of the same idea, used by many businesses for multi-line phone systems. Both run on equipment that is reaching the end of its life, so Openreach, which runs most of the UK's phone lines, is retiring them and moving everyone onto internet-based (IP) services.",
    },
    {
      type: 'paragraph',
      text:
        "You may also see this called the **digital switchover**, the **Big Switch Off** or **All IP**. They all describe the same change. Openreach stopped selling new PSTN and ISDN lines some time ago, and the government's telecoms timeline (updated July 2026) confirms that all users of the Openreach PSTN must be migrated by 31 January 2027.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'When is the PSTN switch off date?',
    },
    {
      type: 'paragraph',
      text:
        "The current date is **31 January 2027**. It was originally planned for the end of 2025 and was moved back once. In its updates through 2026, Openreach has said the date is fixed. Its September 2026 update estimated that around **1.2 million lines** were still on the old network, including around **350,000 business premises**.",
    },
    {
      type: 'paragraph',
      text:
        "Your own provider may move you earlier than the deadline, and Openreach has already raised the wholesale price of old copper line rental in stages during 2026. If your phone bill went up this year, that may be part of the reason.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'What happens if you have not switched by 31 January 2027?',
    },
    {
      type: 'paragraph',
      text:
        "Openreach has set out a last-resort service called **EVAc** (emergency voice access). Lines that have not migrated may be moved onto it after the PSTN closes. It is a basic, voice-only service. It cannot be ordered in advance, capacity is limited and cannot be reserved, and it may not support features such as caller display, call forwarding or voicemail. Lines that cannot go onto EVAc will be ceased in batches.",
    },
    {
      type: 'callout',
      variant: 'warning',
      title: 'Do not plan around the fallback',
      text:
        "Openreach describes EVAc as a temporary safety net for the most critical lines, not a way to delay. If a business line is ceased, anything connected to it, such as an alarm or card terminal, stops working too.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'What stops working when the PSTN is switched off?',
    },
    {
      type: 'paragraph',
      text:
        "Ordinary phone calls are the obvious part. The risk for most businesses is the equipment that quietly uses the phone line in the background. Openreach's business guidance lists these among the services affected:",
    },
    {
      type: 'table',
      caption: 'Common equipment that may rely on an analogue or ISDN line',
      headers: ['Equipment', 'Why it matters', 'Who to ask'],
      rows: [
        ['Intruder and fire alarms (monitored)', 'May stop signalling the monitoring centre, which can affect insurance', 'Your alarm company'],
        ['Card payment terminals', 'Older dial-up terminals cannot take payments', 'Your card terminal provider'],
        ['Lift emergency phones', 'Required safety line inside the lift car', 'Your lift maintenance contractor'],
        ['Door entry and intercoms', 'Systems that call out over a line may stop', 'Your door entry installer'],
        ['Fax machines', 'Fax over IP is unreliable on many services', 'Your phone provider'],
        ['Telecare and health alarms', 'Must be tested and moved safely', 'The telecare provider'],
        ['CCTV, franking, meter readers, ISDN phone systems', 'Any device dialling out over copper', 'The equipment supplier'],
      ],
    },
    {
      type: 'paragraph',
      text:
        "If you rent premises, some of these may belong to your landlord or building manager. Ask them directly what they are doing about lift lines and fire alarm monitoring, rather than assuming it is in hand.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is VoIP?',
    },
    {
      type: 'paragraph',
      text:
        "**VoIP** (voice over internet protocol) means your calls travel over a broadband connection instead of a dedicated copper phone line. Your number can usually stay the same. In practice there are a few common setups:",
    },
    {
      type: 'list',
      items: [
        '**Digital phone line**: the simplest swap. Your existing phone plugs into the back of your router instead of the wall socket.',
        '**Hosted or cloud phone system**: a VoIP system run by the provider, with desk phones, mobile apps and features such as call routing. This usually replaces an ISDN-based phone system.',
        '**SIP trunks**: digital lines that connect an existing on-site phone system (PBX) to the network, if that system is compatible.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is SoGEA?',
    },
    {
      type: 'paragraph',
      text:
        "**SoGEA** stands for Single Order Generic Ethernet Access. It is Openreach's name for broadband without a traditional phone line. It runs over the same fibre-to-the-cabinet network as most current broadband, but the old copper voice service is removed. Calls then go over the broadband, through the router.",
    },
    {
      type: 'paragraph',
      text:
        "If **full fibre** (FTTP) is available at your address, that is usually the better long-term option. SoGEA is the common choice where full fibre has not arrived yet. Even if you only want a phone and no internet, you will need a broadband connection under the new setup, so ask your provider for a voice-only digital option. For sites that rely heavily on calls and cloud systems, our guide to [business broadband vs leased lines](/blog/business-broadband-vs-leased-line/) explains when a dedicated line makes sense, and our [leased line cost calculator](/broadband/leased-line-cost-calculator/) gives a rough monthly figure.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'Do digital phone lines work in a power cut?',
    },
    {
      type: 'paragraph',
      text:
        "Usually not on their own. Old copper lines carried their own power, so a basic phone kept working when the electricity went off. Digital lines rely on your router, which needs mains power. Openreach's business guidance says digital lines may not work in a power cut unless you have backup power.",
    },
    {
      type: 'paragraph',
      text:
        "For anything safety related, such as lift lines, alarms or a lone worker's only phone, ask your provider about a battery backup unit or a mobile (4G) failover, and test it.",
    },
    {
      type: 'heading',
      level: 2,
      text: 'PSTN switch off checklist for businesses',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        '**List every line.** Check phone bills for each number and line type (PSTN, ISDN2, ISDN30). Include lines you no longer use; you may be paying for them.',
        '**Trace what is plugged in.** Walk the building and note every device using a phone socket: alarms, terminals, lifts, door entry, fax, franking.',
        '**Call each equipment supplier.** Ask whether the device works on a digital line, needs reconfiguring or needs replacing, plus the cost and lead time.',
        '**Talk to your landlord or building manager** about shared systems such as lifts and fire alarm monitoring.',
        '**Choose your replacement.** Digital phone line, hosted VoIP or SIP trunks, over full fibre or SoGEA where available.',
        '**Plan for power cuts** on safety critical lines.',
        '**Test after the switch.** Make a test call, run a card payment and ask your alarm company to confirm a test signal arrives.',
        '**Tell your insurer** if a monitored alarm is a condition of your policy and its signalling method changes. Our [business insurance guide](/blog/business-insurance-guide/) covers what insurers usually ask about.',
      ],
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'Use the switch to review costs',
      text:
        "Moving to digital is a natural point to check you are not paying for unused lines or an old broadband contract. Openreach suggests reviewing whether a new provider suits you better while you are making the change anyway.",
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        "Openreach: \"Switching your business to digital\" guidance; \"Time for a big switch up as PSTN switch off looms\" (5 February 2026); \"Openreach to protect broadband connections as PSTN closure approaches\" (24 September 2026). GOV.UK: Telecommunications modernisation connectivity timeline (updated 29 July 2026). Line counts are Openreach estimates and change over time. General information, not advice: check details for your own lines with your provider.",
    },
    {
      type: 'cta',
      heading: 'Get your lines ready for digital',
      text: 'Tell us what lines and equipment you have and we will compare digital phone and broadband options for your premises.',
      buttonLabel: 'Compare business broadband',
      href: '/broadband/',
    },
  ],
  faqs: [
    {
      q: 'When is the PSTN switch off?',
      a: 'Openreach is closing the PSTN on 31 January 2027. All analogue and ISDN lines on its network need to move to a digital service before then, and Openreach has said the date will not be extended.',
    },
    {
      q: 'Is ISDN being switched off too?',
      a: 'Yes. Openreach says all services supported by ISDN must move to an IP service by January 2027 or they will be ceased. Most businesses replace ISDN with a hosted VoIP system or SIP trunks.',
    },
    {
      q: 'Will I keep my business phone number?',
      a: 'In most cases yes. Numbers can normally be moved to a digital line or VoIP service. Confirm this with your new provider before you cancel anything.',
    },
    {
      q: 'Will my alarm still work after the PSTN switch off?',
      a: 'Not necessarily. Monitored alarms that signal over a phone line may need upgrading or reconfiguring. Ask your alarm company to confirm compatibility and test the signal after you switch.',
    },
    {
      q: 'What is the difference between SoGEA and full fibre?',
      a: 'SoGEA is broadband without a phone line, delivered over the existing fibre-to-the-cabinet network with copper to your building. Full fibre runs fibre all the way to your premises and is usually faster and more reliable where it is available.',
    },
  ],
}
