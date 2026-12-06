'use client'

// app/partner/PartnerClient.tsx
//
// REDESIGN + FIXES (6 Nov 2026)
//  • Brand-blue hero, no photo on the critical path. Plain house style: no
//    eyebrows, badges, gradients, shadows or icon-card rows; headings cut
//    to two lines (H1 was "Refer your clients. We do the work. You earn
//    50%."). Em-dashes in the copy replaced.
//  • Ten separate GSAP ScrollTrigger set-ups (all the same "rise in" from
//    opacity 0) replaced by the shared <Reveal>. gsap is no longer imported.
//  • FAQ uses <details>, styled like the homepage, so it works without JS
//    and is announced correctly. Text still comes from lib/faqs.ts so it
//    matches the FAQPage schema in page.tsx.
//  • Sign-up is a real <form>: Enter submits, every field has a label, and
//    the consent box is a real checkbox (it was a clickable <div> that a
//    keyboard user could not tick, which blocked the form for them).
//  • Honeypot `website` field added, matching the other forms.
//  • A failed send now shows an error with the phone number instead of
//    silently doing nothing.
//
// Field names sent to submitLead() are unchanged and all in $LEAD_FIELDS:
// fullName, businessName, email, phone, service, partnerType, clientsRange,
// message, gdpr.

import { useState, type FormEvent } from 'react'
import { ArrowRight, Phone, Mail, CircleCheckBig, Lock, Download } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import { SITE } from '../lib/site'
import { PARTNER_FAQS } from '../lib/faqs'
import Reveal from '../../components/ui/Reveal'
import PlaceBand from '../../components/ui/PlaceBand'

// Points at public/mybusinessdeals-partner-brochure.pdf, which ships with
// every build. The old /downloads/ path only worked because a copy had been
// uploaded to the server by hand; it is not in the repo, so a clean deploy
// would have broken the download.
const BROCHURE_URL = '/mybusinessdeals-partner-brochure.pdf'

// ─── Static content ──────────────────────────────────────────────────────────
const heroStats = [
  { value: '~£600', label: 'Average per referral' },
  { value: '50%', label: 'Of every deal' },
  { value: '£0', label: 'To join' },
  { value: 'Zero', label: 'Admin' },
]

const partnerTypes = [
  'Accountants and bookkeepers',
  'Estate and letting agents',
  'Property managers',
  'IFAs and business advisers',
  'Anyone who advises UK SMEs',
]

const offerStats = [
  { value: '50%', label: 'Share of the deal' },
  { value: '£1,200', label: 'Average deal value' },
  { value: '~£600', label: 'Typically to you' },
  { value: '£0', label: 'Join fee' },
]

const steps = [
  { title: 'Add the lead', desc: "We give you CRM access. Drop in the client's details in under a minute. That's your entire workload." },
  { title: 'We do the work', desc: 'Our team runs the whole-of-market tender, negotiates the rates and manages the switch. Your client deals with specialists; you deal with nobody.' },
  { title: 'Watch it live', desc: 'Track every lead from first contact to signed deal inside the CRM.' },
  { title: 'Get paid', desc: 'When the deal completes, you receive 50% of its value.' },
]

const whyPoints = [
  { title: 'Genuinely zero work', desc: 'You make the intro. We do everything else: sourcing, negotiating, paperwork, switching, support.' },
  { title: 'Total transparency', desc: "Your own CRM login shows every lead's progress in real time, so you never have to chase us for updates." },
  { title: 'Your clients actually win', desc: 'UK businesses have no energy price cap. Those on rollover rates routinely overpay 40–80%. We fix that.' },
  { title: 'More than energy', desc: 'Refer for business energy, insurance, waste management and telecoms. One relationship, multiple ways to earn.' },
  { title: 'Independent & whole-of-market', desc: "We're not tied to a supplier. We benchmark the market and take the best deal for your client." },
  { title: 'Your relationship stays yours', desc: 'We work discreetly alongside you. You keep the client; you just add a new income stream.' },
]

const referServices = [
  { label: 'Business energy', desc: 'Electricity and gas contract reviews and switches' },
  { label: 'Business insurance', desc: 'Cover reviews and re-broking' },
  { label: 'Waste management', desc: 'Commercial waste cost audits' },
  { label: 'Telecoms and connectivity', desc: 'Mobile, broadband and lines' },
]

// FAQ content lives in lib/faqs.ts and is shared with app/partner/page.tsx's
// faqSchema(PARTNER_FAQS) JSON-LD — imported above, not redeclared here.
const faqs = PARTNER_FAQS

const partnerTypeOptions = ['Accountant / Bookkeeper', 'Estate / Letting Agent', 'Property Manager', 'Financial Adviser / FD', 'Business Consultant', 'Other']
const clientRangeOptions = ['1–5', '6–20', '21–50', '50+']

type PartnerForm = {
  fullName: string
  businessName: string
  partnerType: string
  email: string
  phone: string
  clientsRange: string
  notes: string
  gdpr: boolean
  website: string // honeypot
}

const EMPTY: PartnerForm = {
  fullName: '', businessName: '', partnerType: '', email: '', phone: '',
  clientsRange: '', notes: '', gdpr: false, website: '',
}

const DEAL_VALUE = 1200
const PARTNER_SHARE = 0.5

const gbp = (n: number) => '£' + Math.round(n).toLocaleString('en-GB')

export default function PartnerClient() {
  // Calculator state
  const [referrals, setReferrals] = useState(10)
  const annual = referrals * DEAL_VALUE * PARTNER_SHARE

  // Form state
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [sendError, setSendError] = useState('')
  const [form, setForm] = useState<PartnerForm>(EMPTY)
  const [errors, setErrors] = useState<Partial<Record<keyof PartnerForm, string>>>({})

  const set = <K extends keyof PartnerForm>(k: K, v: PartnerForm[K]) => {
    setForm(f => ({ ...f, [k]: v }))
    if (errors[k]) setErrors(e => ({ ...e, [k]: undefined }))
  }

  const validate = () => {
    const e: Partial<Record<keyof PartnerForm, string>> = {}
    if (!form.fullName.trim()) e.fullName = 'Name is required'
    if (!form.businessName.trim()) e.businessName = 'Business / firm name is required'
    if (!form.partnerType) e.partnerType = 'Please select a partner type'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    if (!form.gdpr) e.gdpr = 'Please agree to be contacted'
    return e
  }

  const handleSubmit = async (ev: FormEvent) => {
    ev.preventDefault()
    setSendError('')
    const e = validate()
    if (Object.keys(e).length > 0) {
      setErrors(e)
      document.getElementById(`pt-${Object.keys(e)[0]}`)?.focus()
      return
    }
    setLoading(true)
    const ok = await submitLead({
      source: 'PartnerPage',
      fullName: form.fullName,
      businessName: form.businessName,
      email: form.email,
      phone: form.phone,
      service: form.partnerType,
      partnerType: form.partnerType,
      clientsRange: form.clientsRange,
      message: form.notes,
      gdpr: form.gdpr,
      website: form.website,
    })
    setLoading(false)
    if (ok) setSubmitted(true)
    else setSendError(`Something went wrong sending your application. Please call us on ${SITE.phone}.`)
  }

  const fieldClass = (k: keyof PartnerForm) =>
    `field ${errors[k] ? 'border-waste focus:border-waste focus:ring-waste/15' : ''}`
  const err = (k: keyof PartnerForm) =>
    errors[k] ? <p id={`pt-${k}-err`} className="mt-1.5 text-[13px] font-semibold text-waste">{errors[k]}</p> : null
  const described = (k: keyof PartnerForm) =>
    errors[k] ? { 'aria-invalid': true, 'aria-describedby': `pt-${k}-err` } : {}

  return (
    <main className="min-h-svh bg-white">
      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="partner-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-20 lg:py-24">
          <h1 id="partner-heading" className="max-w-4xl text-display-xl font-black">
            Refer your clients, earn 50%.
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            Accountants, estate agents and property managers already hold the trust we spend months earning. Introduce a business client and we do the work: the tender, the negotiation, the switch. You earn half of every deal we close.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#become-a-partner" className="btn-primary text-base px-7 py-[18px]">
              Become a partner <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a href={BROCHURE_URL} download className="btn-ghost-light text-base px-7 py-[18px]">
              Download brochure <Download size={17} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="bg-brand-dark">
          <dl className="mx-auto grid max-w-site grid-cols-2 gap-6 px-5 sm:px-8 py-8 sm:py-10 lg:grid-cols-4">
            {heroStats.map(s => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-1 text-sm font-semibold text-white">{s.label}</dt>
                <dd className="order-1 text-display-md font-black text-brass">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* A place photograph of the town we work from (not a client or our office) */}
      <PlaceBand photo="market-place-bolton" />

      {/* Who it's for: split, plain list */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="who-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="who-heading" className="text-display-lg font-black text-ink">Who can refer</h2>
            <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-ink">
              Anyone whose clients run businesses. You make one introduction, we do the selling, and you earn half the deal.
            </p>
          </div>
          <Reveal stagger as="ul" className="space-y-4 lg:pt-3">
            {partnerTypes.map(p => (
              <li key={p} className="text-display-md font-black text-brand">{p}</li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* The Offer: full-width numbers */}
      <section className="photo-band photo-deansgate px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white" aria-labelledby="offer-heading">
        <div className="mx-auto max-w-site">
          <h2 id="offer-heading" className="text-display-lg font-black">In plain terms</h2>
          <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-white">
            You earn 50% of the deal value on every client you refer that we convert. The average business energy deal is worth around £1,200, so a typical referral pays you about £600. There&apos;s no cap, no cost to join, and no work beyond making the introduction.
          </p>
          <dl className="mt-14 grid grid-cols-2 gap-8 lg:grid-cols-4">
            {offerStats.map(s => (
              <div key={s.label} className="flex flex-col">
                <dt className="order-2 mt-2 font-semibold text-white">{s.label}</dt>
                <dd className="order-1 text-display-xl font-black text-brass">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* How it works: one row per step */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="steps-heading">
        <div className="mx-auto max-w-site">
          <h2 id="steps-heading" className="text-display-lg font-black text-ink">How it works</h2>
          <Reveal stagger as="ol" className="mt-12 space-y-10">
            {steps.map(s => (
              <li key={s.title} className="grid gap-2 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
                <h3 className="text-display-md font-black text-ink">{s.title}</h3>
                <p className="text-lg leading-relaxed text-ink lg:pt-2">{s.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Earnings calculator */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="calc-heading">
        <div className="mx-auto grid max-w-site items-center gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <h2 id="calc-heading" className="text-display-lg font-black text-ink">What your client book is worth</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">
              Move the slider to a realistic number of referrals a year to see what they could earn you.
            </p>
          </div>

          <Reveal>
            <div className="-mx-5 bg-paper px-5 py-8 sm:mx-0 sm:rounded-3xl sm:p-10">
              <div className="mb-3 flex items-center justify-between gap-4">
                <label htmlFor="referrals" className="font-bold text-ink">Referrals per year (1 to 50)</label>
                <output htmlFor="referrals" className="text-display-md font-black text-brand tabular-nums">{referrals}</output>
              </div>
              <input
                id="referrals"
                type="range"
                min={1}
                max={50}
                step={1}
                value={referrals}
                onChange={e => setReferrals(Number(e.target.value))}
                className="h-11 w-full cursor-pointer accent-brand"
              />

              <dl className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-3" aria-live="polite">
                <div className="flex flex-col">
                  <dt className="order-2 mt-1 text-sm font-semibold text-ink">Estimated annual income</dt>
                  <dd className="order-1 text-3xl font-black tabular-nums text-ink">{gbp(annual)}</dd>
                </div>
                <div className="flex flex-col">
                  <dt className="order-2 mt-1 text-sm font-semibold text-ink">Per month</dt>
                  <dd className="order-1 text-3xl font-black tabular-nums text-brand">{gbp(annual / 12)}</dd>
                </div>
                <div className="flex flex-col">
                  <dt className="order-2 mt-1 text-sm font-semibold text-ink">Per deal</dt>
                  <dd className="order-1 text-3xl font-black tabular-nums text-energy">{gbp(DEAL_VALUE * PARTNER_SHARE)}</dd>
                </div>
              </dl>
            </div>
            <p className="mt-5 text-base leading-relaxed text-ink-muted">
              Illustrative only, based on a £1,200 average energy deal at a 50% partner share. Actual earnings depend on the deals we close.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Why partner with us: three-column text grid */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="why-heading">
        <div className="mx-auto max-w-site">
          <h2 id="why-heading" className="max-w-3xl text-display-lg font-black text-ink">Why professionals choose us</h2>
          <Reveal stagger as="ul" className="mt-12 grid grid-cols-1 gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {whyPoints.map(p => (
              <li key={p.title}>
                <h3 className="text-xl font-black text-ink">{p.title}</h3>
                <p className="mt-2 text-lg leading-relaxed text-ink">{p.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* What you can refer: soft brand field, two columns */}
      <section className="bg-sand px-5 sm:px-8 py-14 sm:py-20 lg:py-24" aria-labelledby="refer-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <h2 id="refer-heading" className="text-display-lg font-black text-ink">What you can refer</h2>
          <Reveal stagger as="ul" className="grid gap-8 sm:grid-cols-2">
            {referServices.map(s => (
              <li key={s.label}>
                <p className="text-2xl font-black text-brand">{s.label}</p>
                <p className="mt-1.5 text-lg leading-relaxed text-ink">{s.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="faq-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="faq-heading" className="text-display-lg font-black text-ink">Partner questions</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">The partner brochure covers the programme in full.</p>
            <a href={BROCHURE_URL} download className="btn-blue mt-6">
              <Download size={16} aria-hidden="true" /> Download brochure
            </a>
          </div>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <details key={f.q} open={i === 0} className="group overflow-hidden rounded-3xl bg-paper">
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 p-5 sm:p-6 text-lg font-bold text-ink [&::-webkit-details-marker]:hidden">
                  {f.q}
                  {/* Plus drawn in CSS, not an icon or a glyph, so the FAQ list does not read as icon cards */}
                  <span aria-hidden="true" className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-brand transition-all duration-300 group-open:rotate-45 group-open:bg-brand group-open:text-white">
                    <span className="relative block h-4 w-4 before:absolute before:left-0 before:top-1/2 before:h-0.5 before:w-4 before:-translate-y-1/2 before:rounded-full before:bg-current before:content-[''] after:absolute after:left-1/2 after:top-0 after:h-4 after:w-0.5 after:-translate-x-1/2 after:rounded-full after:bg-current after:content-['']" />
                  </span>
                </summary>
                <p className="max-w-[65ch] px-5 pb-6 sm:px-6 text-lg leading-relaxed text-ink">{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Signup form */}
      <section id="become-a-partner" className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="join-heading">
        <Reveal className="relative -mx-5 overflow-hidden bg-ink text-white sm:mx-auto sm:max-w-site sm:rounded-4xl">
          <div className="relative grid gap-12 px-5 py-10 sm:p-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:p-14">
            <div>
              <h2 id="join-heading" className="text-display-lg font-black">Become a partner</h2>
              <p className="mt-5 text-lg leading-relaxed text-white">
                Tell us a bit about you and we&apos;ll set up your CRM access and partner agreement. It takes two minutes.
              </p>
              <a href={BROCHURE_URL} download className="mt-6 inline-flex items-center gap-2 font-bold text-brass hover:text-white">
                <Download size={16} aria-hidden="true" /> Prefer to read it first? Download the partner brochure
              </a>
              <div className="mt-10 space-y-3 text-sm text-white">
                <a href={`tel:${SITE.phoneE164}`} className="flex items-center gap-3 font-bold text-white hover:text-brass">
                  <Phone size={16} aria-hidden="true" className="text-brass" /> {SITE.phone}
                </a>
                <a href={`mailto:${SITE.email}`} className="flex items-center gap-3 font-bold text-white hover:text-brass">
                  <Mail size={16} aria-hidden="true" className="text-brass" /> {SITE.email}
                </a>
              </div>
            </div>

            {submitted ? (
              <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink" role="status">
                <span className="flex h-16 w-16 items-center justify-center rounded-full bg-energy-soft text-energy">
                  <CircleCheckBig size={32} aria-hidden="true" />
                </span>
                <h3 className="mt-6 text-2xl font-black">You&apos;re all set</h3>
                <p className="mt-2 max-w-sm text-ink">
                  Thanks for applying. We&apos;ll be in touch within one business day to set up your CRM access and partner agreement.
                </p>
                <button
                  type="button"
                  onClick={() => { setSubmitted(false); setForm(EMPTY); setErrors({}) }}
                  className="btn-blue mt-8"
                >
                  Submit another application
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="-mx-5 bg-white px-5 py-8 text-ink sm:mx-0 sm:rounded-3xl sm:p-8">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="pt-fullName" className="field-label">Full name *</label>
                    <input id="pt-fullName" type="text" autoComplete="name" value={form.fullName}
                      onChange={e => set('fullName', e.target.value)} className={fieldClass('fullName')} {...described('fullName')} />
                    {err('fullName')}
                  </div>
                  <div>
                    <label htmlFor="pt-businessName" className="field-label">Business / firm name *</label>
                    <input id="pt-businessName" type="text" autoComplete="organization" value={form.businessName}
                      onChange={e => set('businessName', e.target.value)} className={fieldClass('businessName')} {...described('businessName')} />
                    {err('businessName')}
                  </div>
                  <div>
                    <label htmlFor="pt-partnerType" className="field-label">Partner type *</label>
                    <select id="pt-partnerType" value={form.partnerType} onChange={e => set('partnerType', e.target.value)}
                      className={fieldClass('partnerType')} {...described('partnerType')}>
                      <option value="">Select one</option>
                      {partnerTypeOptions.map(t => <option key={t}>{t}</option>)}
                    </select>
                    {err('partnerType')}
                  </div>
                  <div>
                    <label htmlFor="pt-clientsRange" className="field-label">Clients you could refer</label>
                    <select id="pt-clientsRange" value={form.clientsRange} onChange={e => set('clientsRange', e.target.value)} className="field">
                      <option value="">Select a range</option>
                      {clientRangeOptions.map(c => <option key={c}>{c}</option>)}
                    </select>
                  </div>
                  <div>
                    <label htmlFor="pt-email" className="field-label">Email address *</label>
                    <input id="pt-email" type="email" autoComplete="email" value={form.email}
                      onChange={e => set('email', e.target.value)} className={fieldClass('email')} {...described('email')} />
                    {err('email')}
                  </div>
                  <div>
                    <label htmlFor="pt-phone" className="field-label">Phone number *</label>
                    <input id="pt-phone" type="tel" inputMode="tel" autoComplete="tel" value={form.phone}
                      onChange={e => set('phone', e.target.value)} className={fieldClass('phone')} {...described('phone')} />
                    {err('phone')}
                  </div>
                  <div className="sm:col-span-2">
                    <label htmlFor="pt-notes" className="field-label">
                      Anything we should know? <span className="font-normal text-ink-subtle">(optional)</span>
                    </label>
                    <textarea id="pt-notes" rows={4} value={form.notes}
                      onChange={e => set('notes', e.target.value)} className="field resize-none" />
                  </div>

                  {/* Honeypot: hidden from people and screen readers, filled by bots. */}
                  <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                    <label htmlFor="pt-website">Website</label>
                    <input id="pt-website" type="text" tabIndex={-1} autoComplete="off"
                      value={form.website} onChange={e => set('website', e.target.value)} />
                  </div>
                </div>

                <div className="mt-5">
                  <label htmlFor="pt-gdpr" className="flex cursor-pointer items-start gap-3">
                    <input id="pt-gdpr" type="checkbox" checked={form.gdpr} onChange={e => set('gdpr', e.target.checked)}
                      className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer rounded accent-brand" {...described('gdpr')} />
                    <span className="text-base leading-relaxed text-ink">
                      I agree to be contacted about the mybusinessdeals Partner Programme. View our{' '}
                      <a href="/privacy/" className="font-semibold text-brand underline underline-offset-2">Privacy Policy</a>. *
                    </span>
                  </label>
                  {err('gdpr')}
                </div>

                {sendError && (
                  <p role="alert" className="mt-5 rounded-xl bg-brass-soft px-4 py-3 text-sm font-semibold text-ink">{sendError}</p>
                )}

                <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-[18px] text-base">
                  {loading ? 'Sending…' : 'Become a partner'}
                  {!loading && <ArrowRight size={18} aria-hidden="true" />}
                </button>
                <p className="mt-4 flex items-center justify-center gap-2 text-center text-[13px] text-ink-subtle">
                  <Lock size={12} aria-hidden="true" />
                  No cost to join · No obligation · We&apos;ll be in touch within one business day
                </p>
              </form>
            )}
          </div>
        </Reveal>
      </section>

      {/* Footer CTA band */}
      <section className="bg-brand px-5 sm:px-8 py-14 sm:py-20 lg:py-24 text-white" aria-labelledby="partner-cta-heading">
        <div className="mx-auto flex max-w-site flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 id="partner-cta-heading" className="text-display-lg font-black">Make your client book pay you</h2>
            <p className="mt-4 text-lg text-white">Introduce a client and we handle the rest.</p>
          </div>
          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <a href="#become-a-partner" className="btn-primary">
              Become a partner <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href={BROCHURE_URL} download className="btn-ghost-light">
              Download brochure <Download size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}
