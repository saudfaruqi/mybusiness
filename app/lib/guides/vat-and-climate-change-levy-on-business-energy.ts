import type { Post } from '../posts'
import { TEAM } from '../post-authors'

export const post: Post = {
  slug: 'vat-and-climate-change-levy-on-business-energy',
  title: 'VAT on business energy and the Climate Change Levy: a 2026 UK guide',
  seoTitle: 'VAT & Climate Change Levy: Business Energy',
  description:
    'When business energy is charged 20%, 5% or 0% VAT, what the Climate Change Levy costs in 2026/27, who is exempt, and how to check your bill is right.',
  category: 'energy-rates',
  author: TEAM,
  publishedAt: '2026-11-06',
  updatedAt: '2026-11-06',
  related: ['business-energy-rates', 'how-to-switch-business-energy-supplier', 'when-can-you-switch-business-energy-supplier'],
  body: [
    {
      type: 'paragraph',
      text:
        'Most UK businesses pay **VAT at the standard rate of 20%** on gas and electricity, plus the **Climate Change Levy (CCL)**, which from 1 April 2026 is **0.801p per kWh** on both electricity and gas. You pay a lower VAT rate, and no CCL, only if your energy counts as "qualifying use": very low usage under HMRC\'s de minimis limits, domestic use, or non-business use by a charity. Here is how each charge works and how to check you are not paying too much.',
    },
    {
      type: 'keyTakeaways',
      items: [
        'Business gas and electricity is standard-rated for VAT unless it is for qualifying use.',
        'Supplies under **33 kWh a day of electricity** or **145 kWh a day of gas** are treated as domestic use, even for a business.',
        'Qualifying electricity in Great Britain has a **temporary 0% VAT rate** from 1 October 2026. Qualifying gas stays at 5%.',
        'The CCL main rate for 2026/27 is **0.801p per kWh** for electricity and gas. VAT is charged on top of it.',
        'If part of your supply qualifies, a **VAT declaration** to your supplier is how you claim the lower rate.',
      ],
    },
    {
      type: 'heading',
      level: 2,
      text: 'How much VAT do businesses pay on energy?',
    },
    {
      type: 'paragraph',
      text:
        "HMRC's guidance (VAT Notice 701/19, Fuel and power) says supplies of fuel and power are charged at the **standard rate** unless they qualify for a reduced rate. For a typical shop, office, workshop or restaurant that means **20% VAT** on the whole energy bill, including the standing charge.",
    },
    {
      type: 'paragraph',
      text:
        'If you are VAT-registered and use the energy for your taxable business, you can normally reclaim that VAT as input tax in the usual way. The VAT rate still matters, because a supplier charging the wrong rate creates errors in your own VAT return and, for businesses that cannot reclaim VAT, a real cost.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'When does the reduced rate of VAT apply to business energy?',
    },
    {
      type: 'paragraph',
      text:
        'The lower rate applies to supplies for **qualifying use**. HMRC defines that as **domestic use** or **non-business use by a charity**. A business can fall into it in three ways.',
    },
    {
      type: 'list',
      items: [
        '**De minimis usage.** Small supplies are treated as domestic use automatically, whoever the customer is. You do not need a certificate for these.',
        '**Domestic accommodation.** Energy used in qualifying residential accommodation, such as a flat above a shop, can qualify. Hotels, inns and similar establishments do not count as residential accommodation for this purpose.',
        '**Charity non-business use.** Energy a charity uses for activities that are not business activities qualifies. Trading activities, such as a charity shop, generally do not.',
      ],
    },
    {
      type: 'table',
      caption: "HMRC de minimis limits for fuel and power (VAT Notice 701/19). Supplies within these limits are treated as domestic use.",
      headers: ['Fuel', 'Daily average limit', 'Monthly limit'],
      rows: [
        ['Electricity', '33 kWh a day', '1,000 kWh a month'],
        ['Piped gas', '145 kWh a day', '4,397 kWh a month'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'As a rough guide, 1,000 kWh a month is about 12,000 kWh of electricity a year. A small office or a single-room salon can sit under that. If your annual usage on your bill is below these levels, check what VAT rate your supplier is charging.',
    },
    {
      type: 'heading',
      level: 3,
      text: 'The temporary 0% rate on qualifying electricity',
    },
    {
      type: 'paragraph',
      text:
        "The government introduced a **temporary zero rate of VAT** for qualifying supplies of electricity in **Great Britain** (England, Scotland and Wales) from **1 October 2026**. HMRC's VAT Notice 701/19 says Budget 2026 extended it by three months, so it now runs to **30 June 2027**. The qualifying-use rules, including the de minimis limits, are the same as for the 5% rate. In practice, a low-usage business inside the electricity de minimis limit should now see **0% VAT** on its electricity.",
    },
    {
      type: 'list',
      items: [
        'It covers **electricity only**. Qualifying gas stays at the **5%** reduced rate.',
        'In **Northern Ireland**, qualifying electricity stays at **5%**.',
        'From 1 November 2026, publicly accessible and workplace **EV charging** is not treated as domestic use, and the de minimis rule does not apply to it.',
      ],
    },
    {
      type: 'heading',
      level: 3,
      text: 'Mixed use and the 60% rule',
    },
    {
      type: 'paragraph',
      text:
        'Some premises mix business and qualifying use, for example a pub with a landlord\'s flat on one meter. If **60% or more** of the supply is for qualifying use, the **whole supply** gets the lower rate. Below 60%, only the qualifying part does and the rest is standard-rated. To claim this you give your supplier a **VAT declaration** (often called a VAT certificate), one per premises, stating the exact percentage of qualifying use and signed by a responsible person. HMRC can charge a penalty if a declaration is wrong, so base the percentage on a fair assessment and tell your supplier if your use changes.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'What is the Climate Change Levy?',
    },
    {
      type: 'paragraph',
      text:
        'The Climate Change Levy is an environmental tax on energy used by businesses and the public sector. Your supplier charges it on your bill and pays it to HMRC. Households do not pay it, and nor do supplies that count as qualifying use for VAT.',
    },
    {
      type: 'table',
      caption: 'Climate Change Levy main rates, from HMRC (Climate Change Levy rates, updated 27 November 2025).',
      headers: ['Commodity', 'From 1 April 2025', 'From 1 April 2026', 'From 1 April 2027'],
      rows: [
        ['Electricity', '0.775p per kWh', '0.801p per kWh', '0.827p per kWh'],
        ['Natural gas', '0.775p per kWh', '0.801p per kWh', '0.827p per kWh'],
      ],
    },
    {
      type: 'paragraph',
      text:
        'For a business using 20,000 kWh of electricity a year, the 2026/27 main rate works out at about **£160 a year** before VAT. It is small next to the unit rate, but it is worth checking it is charged correctly. HMRC also confirms that **VAT is charged on the CCL-inclusive value** of the supply, so the levy carries VAT on top.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'Who is exempt from the Climate Change Levy?',
    },
    {
      type: 'list',
      items: [
        "**Small users.** HMRC's CCL guidance treats supplies within **1,000 kWh a month of electricity** or **4,397 kWh a month of piped gas** as domestic, so no CCL is due.",
        '**Domestic and charity non-business use.** Excluded in the same way as for VAT, using the same 60% rule for mixed use and a VAT declaration to the supplier.',
        '**Climate Change Agreement holders.** Energy-intensive businesses with a certified agreement pay a reduced rate. For 2025 to 2027 the discount is **92%** on electricity and **89%** on gas.',
        '**Mineralogical and metallurgical processes**, such as glass, cement, ceramics and steel making, are exempt from the main rates.',
        '**Non-fuel use**, where the energy is used in a process rather than burned or consumed as fuel, such as electrolysis.',
      ],
    },
    {
      type: 'paragraph',
      text:
        'For the reliefs other than domestic and charity use, you complete HMRC form **PP10** (a supporting analysis you send to HMRC) and give your supplier a **PP11 supplier certificate** showing the percentage of relief. Your supplier cannot apply relief until it has the certificate, so a late form means paying the full levy in the meantime.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do VAT and CCL show on a business energy bill?',
    },
    {
      type: 'paragraph',
      text:
        'On most bills the order is the same: energy charges (unit rate times kWh, plus the standing charge), then the Climate Change Levy as its own line, then VAT on the total. Look for these details:',
    },
    {
      type: 'list',
      items: [
        'The **VAT rate** printed next to the VAT line (20%, 5% or 0%).',
        'A **CCL line** showing kWh and the rate. On a bill from April 2026 onwards it should be 0.801p per kWh unless you have a relief.',
        'Any **percentage split** where a VAT declaration or PP11 is in place, for example "60% qualifying".',
      ],
    },
    {
      type: 'callout',
      variant: 'tip',
      title: 'A quick check if you are a low user',
      text:
        'Divide your annual kWh on the bill by 365. If electricity comes out under 33 kWh a day, or gas under 145 kWh a day, you would expect the lower VAT rate and no CCL. If your bill shows 20% VAT and a CCL line, ask your supplier to explain why.',
    },
    {
      type: 'heading',
      level: 2,
      text: 'How do I check I am not being overcharged?',
    },
    {
      type: 'list',
      ordered: true,
      items: [
        'Pull your last 12 months of bills and note the annual kWh for each meter.',
        'Compare the usage against the de minimis limits above.',
        'If part of the building is a home, or you are a charity, work out the qualifying percentage and send your supplier a **VAT declaration** for each premises.',
        'If you qualify for a CCL relief, make sure a current **PP11** is with the supplier. It must be reviewed at least once a year.',
        'If you think you were charged the wrong rate in the past, ask your supplier to review and correct the bills. They will want evidence that the use qualified.',
        'If you are changing supplier, give the new supplier your VAT declaration and PP11 before the start date. Our guide on [how to switch business energy supplier](/blog/how-to-switch-business-energy-supplier/) covers the rest of the paperwork.',
      ],
    },
    {
      type: 'paragraph',
      text:
        "Taxes are only one part of the bill. The bigger cost is usually the unit rate and standing charge, which you can benchmark using our [business energy rates guide](/blog/business-energy-rates/) and our guide to [business electricity standing charges](/blog/business-electricity-standing-charges/). If your contract has ended, read our guide to [deemed rates](/blog/deemed-rates-business-energy/) first, because those cost far more than any tax line.",
    },
    {
      type: 'callout',
      variant: 'info',
      title: 'Sources',
      text:
        'HMRC, VAT Notice 701/19 Fuel and power (updated 28 October 2026). HMRC, Temporary zero rate of VAT in Great Britain for domestic electricity (published 8 September 2026). HMRC, Climate Change Levy rates (updated 27 November 2025). HMRC, Excise Notice CCL1/3 Climate Change Levy reliefs and special treatments (updated 24 March 2026). HMRC, VAT Fuel and Power Manual VFUP5000. HMRC, PP10 and PP11 forms. General information, not tax advice: check your own position with HMRC or your accountant.',
    },
    {
      type: 'cta',
      heading: 'Check your energy bill line by line',
      text: 'Send us a recent bill. We will check the rates, standing charge and tax lines, and benchmark your prices against the market.',
      buttonLabel: 'Get my free benchmark',
      href: '/energy/',
    },
  ],
  faqs: [
    {
      q: 'Do businesses pay 20% VAT on electricity?',
      a: 'Usually yes. Business energy is standard-rated at 20% unless the supply is for qualifying use, such as usage under the de minimis limits, domestic accommodation or charity non-business use.',
    },
    {
      q: 'What is the de minimis limit for VAT on business energy?',
      a: 'HMRC treats electricity supplies of up to 33 kWh a day (1,000 kWh a month) and piped gas supplies of up to 145 kWh a day (4,397 kWh a month) as domestic use, even when the customer is a business.',
    },
    {
      q: 'Is VAT on business electricity 0% now?',
      a: 'Only for qualifying use. From 1 October 2026 qualifying electricity in Great Britain has a temporary 0% VAT rate, which HMRC currently says runs to 30 June 2027. Standard business use is still charged 20%.',
    },
    {
      q: 'What is the Climate Change Levy rate for 2026/27?',
      a: 'From 1 April 2026 the main rate is 0.801p per kWh for both electricity and gas, rising to 0.827p per kWh from 1 April 2027.',
    },
    {
      q: 'Do small businesses pay the Climate Change Levy?',
      a: 'Most do. A business is only outside the levy if its supply is within the small-quantity limits, is for domestic or charity non-business use, or qualifies for a specific relief.',
    },
    {
      q: 'Is VAT charged on the Climate Change Levy?',
      a: 'Yes. HMRC says VAT is chargeable on the CCL-inclusive value of the supply, so VAT is added after the levy.',
    },
  ],
}
