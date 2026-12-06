'use client'

// app/complaints/ComplaintsClient.tsx
//
// WHAT CHANGED AND WHY
//
// 1. ESCALATION ROUTES — the substantive fix. The old page sent EVERY
//    complaint to the Energy Ombudsman. That is wrong for four of your five
//    services: the Energy Ombudsman has no jurisdiction over insurance,
//    , broadband or waste complaints, so those customers would be
//    turned away after waiting 8 weeks. Routes are now per service, and each
//    one is gated on a membership flag you must set truthfully.
//
// 2. NO UNVERIFIED SCHEME CLAIMS — every escalation route only renders if the
//    corresponding flag in ESCALATION is set to true. Publishing a redress
//    route you do not belong to is worse than publishing none: the customer
//    waits, then gets refused, then complains about that too.
//
// 3. TIMESCALES — "as quickly as possible" is not a commitment. Added a
//    definite final-response timescale and a deadlock route.
//
// 4. WHAT TO INCLUDE — added, so complaints arrive complete and you are not
//    trading emails to establish basic facts.
//
// 5. ICO ROUTE — added for data protection complaints. Your privacy policy
//    points here, so this page has to cover it.
//
// 6. Technical: next/image with a contrast scrim (the old hero had two empty
//    <div className="absolute" /> leftovers and no scrim, so cream text sat
//    on an unknown photo); GSAP no longer starts content at opacity 0;
//    heading hierarchy h2 -> h3; phone formatted as 0161 470 2343 to match
//    the rest of the site; contact details read from lib/site.ts.
//
// 7. REDESIGN (6 Nov 2026): plain house style. Brand-blue hero with no
//    photo; GSAP replaced by the shared <Reveal>; no eyebrows, badges,
//    shadows, numbered or icon cards; surfaces separated by tone only.
//    The complaints text itself is unchanged.

import { Mail, Phone, ArrowRight, ExternalLink } from 'lucide-react'
import { SITE } from './../lib/site'
import Reveal from '../../components/ui/Reveal'

// ─────────────────────────────────────────────────────────────────────────────
// ⚠️ SET THESE TRUTHFULLY. A route only appears if its flag is true.
// Do not enable one "to look complete" — an unusable route is a complaint
// waiting to happen and, for energy, a compliance issue.
// ─────────────────────────────────────────────────────────────────────────────
const ESCALATION = {
  // Energy broker ADR. Named in lib/site.ts (SITE.adrScheme). This renders
  // the escalation route microbusiness customers are entitled to.
  energy: Boolean(SITE.adrScheme),

  // FOS covers FCA-regulated firms. Only true if you are FCA authorised or an
  // appointed representative for these introductions. If you are not, the
  // customer complains to the insurer or lender directly — which the fallback
  // text below explains.
  // FOS covers FCA-regulated firms. We are an introducer, not FCA authorised
  // and not an appointed representative — insurance is placed through our
  // FCA-authorised partner, and the customer contracts directly with them.
  // So FOS escalation runs through the insurer, which the fallback text
  // below explains. Set true only if My Energy Deals Ltd becomes authorised
  // or an appointed representative in its own right.
  financialServices: false,

  // Communications ADR (Ombudsman Services: Communications, or CISAS).
  // Membership is normally held by the provider, not the broker.
  // Communications ADR membership (Ombudsman Services: Communications, or
  // CISAS) is held by the connectivity provider, not by an introducing
  // broker. The customer escalates through their provider.
  communications: false,

  // There is no ombudsman for commercial waste. Left here for clarity.
  waste: false,
}

const contactMethods = [
  {
    title: 'Online form',
    desc: 'Send us the details through our contact form, including how you would like the complaint resolved.',
    action: 'Go to contact page',
    href: '/contact/',
    external: false,
  },
  {
    title: 'Email us',
    desc: 'Send your complaint and any supporting documents to our customer service team.',
    action: SITE.email,
    href: `mailto:${SITE.email}`,
    external: false,
  },
  {
    title: 'Call us',
    desc: 'Speak to our team directly. We will make a written record of what you tell us.',
    action: SITE.phone,
    href: `tel:${SITE.phoneE164}`,
    external: false,
  },
]

const steps = [
  {
    title: 'We acknowledge',
    desc: 'We confirm we have received your complaint within 2 working days and tell you who is handling it.',
  },
  {
    title: 'We investigate',
    desc: 'We review what happened, speak to anyone involved, and keep you updated at least every 10 working days.',
  },
  {
    title: 'We respond',
    desc: 'We aim to give you a final written response within 4 weeks, and no later than 8 weeks.',
  },
]

const includeInComplaint = [
  'Your name, business name and the best number to reach you on',
  'Which service the complaint relates to — energy, insurance, waste, or broadband',
  'What happened, and roughly when',
  'Who you dealt with, if you know',
  'Any reference numbers, quotes or contract details you have',
  'What you would like us to do to put it right',
]

// Internal reminder for the site owner about the ESCALATION flags. Kept in
// the code so it can be found, but never rendered on the live page.
const SHOW_OWNER_NOTE = false

export default function ComplaintsClient() {
  const anyEscalation =
    ESCALATION.energy || ESCALATION.financialServices || ESCALATION.communications

  const sub = 'rounded-2xl bg-white p-6'
  const h4 = 'mb-2 text-lg font-black text-ink'
  const body = 'leading-relaxed text-ink'
  const link = 'inline-flex min-h-[44px] items-center gap-1.5 font-bold text-brand hover:text-brand-dark'

  return (
    <main className="min-h-svh bg-white">

      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="complaints-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-20 lg:py-24">
          <h1 id="complaints-heading" className="text-display-xl font-black">
            Complaints procedure
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            If something has gone wrong, we want to hear about it. This page
            explains how to tell us, what we will do, how long it will take,
            and where to go if you are still not satisfied.
          </p>
        </div>
      </section>

      {/* How to complain: split, methods as plain rows */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="how-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="how-heading" className="text-display-lg font-black text-ink">
              How to make a complaint
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">
              Use whichever method suits you. There is no charge, and you do
              not need to put it in any particular format.
            </p>
          </div>

          <div>
            <Reveal stagger as="ul" className="space-y-20">
              {contactMethods.map(method => (
                <li key={method.title}>
                  <h3 className="text-display-md font-black text-ink">{method.title}</h3>
                  <p className={`mt-2 ${body}`}>{method.desc}</p>
                  <a href={method.href} className={`${link} mt-1 break-all`}>
                    {method.action}
                    <ArrowRight size={15} aria-hidden="true" className="shrink-0" />
                  </a>
                </li>
              ))}
            </Reveal>

            {/* What to include: makes complaints arrive complete */}
            <div className="mt-14 rounded-3xl bg-paper p-6 sm:p-8">
              <h3 className="text-xl font-black text-ink">What to include</h3>
              <p className={`mt-2 ${body}`}>
                The more you can tell us up front, the faster we can look into
                it. Where possible please include:
              </p>
              <ul className="mt-4 list-disc space-y-2 pl-5 marker:text-brand">
                {includeInComplaint.map(item => (
                  <li key={item} className={body}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* What happens next: three columns on a soft brand field */}
      <section className="bg-sand px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="next-heading">
        <div className="mx-auto max-w-site">
          <h2 id="next-heading" className="text-display-lg font-black text-ink">What happens next</h2>
          <p className="mt-5 max-w-xl text-lg leading-relaxed text-ink">
            These are commitments, not aspirations. If we miss one, tell us.
          </p>
          <Reveal stagger as="ol" className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
            {steps.map(step => (
              <li key={step.title}>
                <h3 className="text-display-md font-black text-brand">{step.title}</h3>
                <p className={`mt-3 text-lg ${body}`}>{step.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Escalation: long-form column */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="escalate-heading">
        <div className="mx-auto max-w-3xl">
          <h2 id="escalate-heading" className="text-display-lg font-black text-ink">
            Escalating your complaint
          </h2>
          <p className="mt-4 text-lg text-ink">Still not satisfied? There are two further steps.</p>

          {/* Senior review */}
          <div className="mt-10">
            <h3 className="text-2xl font-black text-ink">1. Ask for a senior review</h3>
            <p className={`mt-3 text-lg ${body}`}>
              At any point you can ask for your complaint to be reviewed by a
              senior member of our team. Contact us using any method above and
              say you would like it escalated. We will acknowledge that request
              within 2 working days.
            </p>
          </div>

          {/* Independent escalation */}
          <div className="mt-12">
            <h3 className="text-2xl font-black text-ink">2. Independent dispute resolution</h3>
            <p className={`mt-3 text-lg ${body}`}>
              If we cannot resolve things between us, you may be able to refer
              the matter to an independent scheme, free of charge. Which scheme
              applies depends on the service your complaint relates to. You can
              normally do this once <strong>8 weeks</strong> have
              passed, or sooner if we send you a deadlock letter confirming we
              have reached the end of our process.
            </p>

            <Reveal stagger step={60} className="-mx-5 mt-8 space-y-3 bg-paper px-3 py-3 sm:mx-0 sm:rounded-3xl sm:p-4">
              {/* ENERGY — renders only if you hold a qualifying scheme */}
              {ESCALATION.energy && (
                <div className={sub}>
                  <h4 className={h4}>
                    Business energy — {SITE.adrScheme}
                  </h4>
                  <p className={body}>Independent &amp; free.</p>
                  <a href={SITE.adrSchemeUrl} target="_blank" rel="noopener noreferrer" className={link}>
                    Visit {SITE.adrScheme}
                    <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              )}

              {/* INSURANCE */}
              {ESCALATION.financialServices ? (
                <div className={sub}>
                  <h4 className={h4}>
                    Insurance — Financial Ombudsman Service
                  </h4>
                  <p className={`mb-2 ${body}`}>
                    Most small businesses can use the Financial Ombudsman
                    Service: those with an annual turnover under £6.5 million
                    that also have either fewer than 50 employees or a balance
                    sheet total under £5 million.
                  </p>
                  <div className="flex flex-wrap gap-x-6">
                    <a href="https://www.financial-ombudsman.org.uk" target="_blank" rel="noopener noreferrer" className={link}>
                      financial-ombudsman.org.uk <ExternalLink size={13} aria-hidden="true" />
                    </a>
                    <a href="tel:08000234567" className={link}>0800 023 4567</a>
                  </div>
                </div>
              ) : (
                <div className={sub}>
                  <h4 className={h4}>Insurance</h4>
                  <p className={body}>
                    We introduce you to insurers rather
                    than providing those products ourselves. If your complaint is
                    about the product, the policy or the lending decision, it
                    should go to the provider you contracted with — their
                    complaints procedure will tell you how to escalate it,
                    usually to the Financial Ombudsman Service. If your complaint
                    is about <em>our</em> conduct in making the introduction,
                    raise it with us using the methods above.
                  </p>
                </div>
              )}

              {/* BROADBAND */}
              {ESCALATION.communications ? (
                <div className={sub}>
                  <h4 className={h4}>
                    Business broadband — communications ADR
                  </h4>
                  <p className={body}>
                    {/* Dev note (not rendered): name your communications
                        ADR scheme and add contact details before flipping
                        ESCALATION.communications to true above. */}
                    If we cannot resolve a complaint about our conduct to your
                    satisfaction, you may be able to refer it to our
                    communications alternative dispute resolution scheme. Contact
                    us and we will provide the scheme&apos;s name and how to reach
                    them.
                  </p>
                </div>
              ) : (
                <div className={sub}>
                  <h4 className={h4}>Business broadband</h4>
                  <p className={body}>
                    Complaints about your connection, service quality or billing
                    should go to your provider. Ofcom-approved ADR schemes are
                    available through them once their own process is exhausted.
                    Complaints about how we handled the comparison or
                    introduction should come to us.
                  </p>
                </div>
              )}

              {/* WASTE */}
              <div className={sub}>
                <h4 className={h4}>Commercial waste</h4>
                <p className={body}>
                  There is no ombudsman scheme for commercial waste. Complaints
                  about missed collections, bins or billing should go to your
                  waste carrier. If you have concerns about how waste is being
                  handled or disposed of, you can contact the{' '}
                  <a href="https://www.gov.uk/government/organisations/environment-agency"
                     target="_blank" rel="noopener noreferrer"
                     className="font-bold text-brand underline underline-offset-2">
                    Environment Agency
                  </a>.
                </p>
              </div>

              {/* DATA PROTECTION — referenced from the privacy policy */}
              <div className={sub}>
                <h4 className={h4}>Data protection complaints</h4>
                <p className={`mb-1 ${body}`}>
                  If your complaint is about how we have handled your personal
                  data, please tell us first so we can put it right. You can also
                  complain to the Information Commissioner&apos;s Office at any
                  time — you do not have to come to us first.
                </p>
                <div className="flex flex-wrap gap-x-6">
                  <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer" className={link}>
                    ico.org.uk/make-a-complaint <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <a href="tel:03031231113" className={link}>0303 123 1113</a>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Owner-only reminder. Never shown on the live site: set SHOW_OWNER_NOTE
              to true locally if you want to see it while configuring ESCALATION. */}
          {SHOW_OWNER_NOTE && !anyEscalation && (
            <p className="mt-6 rounded-2xl bg-brass-soft p-5 leading-relaxed text-ink">
              <strong>Note for the site owner —
              remove this block before publishing.</strong> No independent
              escalation route is currently enabled. Set the flags at the top
              of this file once you have confirmed which schemes you actually
              belong to. See COMPLAINTS-PAGE.md.
            </p>
          )}
        </div>
      </section>

      {/* Footer CTA */}
      <section className="bg-brand px-5 sm:px-8 py-14 sm:py-20 lg:py-24 text-white" aria-labelledby="help-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
          <div>
            <h2 id="help-heading" className="text-display-lg font-black">Not sure where to start?</h2>
            <p className="mt-5 max-w-xl text-lg leading-relaxed text-white">
              If you need help making a complaint, or you are not sure whether
              something counts as one, just get in touch. We would rather hear
              about a small problem early than a large one late.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:justify-end">
            <a href={`mailto:${SITE.email}`} className="btn-primary">
              <Mail size={16} aria-hidden="true" />
              <span className="break-all">{SITE.email}</span>
            </a>
            <a href={`tel:${SITE.phoneE164}`} className="btn-ghost-light">
              <Phone size={16} aria-hidden="true" />
              {SITE.phone}
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
