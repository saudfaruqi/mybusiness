'use client'

// app/insurance/InsuranceClient.tsx
//
// REDESIGN (6 Nov 2026), matching the new homepage.
//  • Plain brand hero instead of the stock photo, so the H1 is the LCP
//    element. H1 text unchanged. Follows the "no AI slop" amendment: no
//    eyebrows, badges, gradients, shadows, icon-card rows or numbering.
//  • Per-element GSAP "rise on scroll" replaced with <Reveal>. Nothing starts
//    at opacity 0; reduced motion is respected by Reveal and globals.css.
//  • FAQs are <details> elements (keyboard and no-JS friendly) and still
//    render INSURANCE_FAQS, which page.tsx feeds to faqSchema().
//  • BUG FIX: the form sent the cover as `coverType`, which is not in
//    $LEAD_FIELDS in public/api/submit-lead.php, so the cover a visitor asked
//    for was silently dropped from every insurance lead. It now sends
//    `coverNeeded`, the canonical field.
//  • Real <form>: Enter submits, every input has a label, honeypot `website`
//    field added, and a failed submission now tells the visitor instead of
//    doing nothing.

import { useRef, useState, type FormEvent } from 'react'
import Link from 'next/link'
import { ArrowRight, CircleCheckBig, Lock, Check } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import {
  validateInsuranceForm, validatePhone, validateName, validateNumberRange,
  restrictNameInput, restrictPhoneInput, restrictNumberInput,
  type ValidationErrors,
} from '../lib/validation'
import { INSURANCE_FAQS } from '../lib/faqs'
import { COVERS } from '../lib/covers'
import { SITE } from '../lib/site'
import PlaceBand from '../../components/ui/PlaceBand'
import Reveal from '../../components/ui/Reveal'

// Titles double as form values, so they stay as written; show them in sentence case.
const sentence = (t: string) => t.charAt(0) + t.slice(1).toLowerCase()

// Rendered below AND passed to faqSchema(INSURANCE_FAQS) in page.tsx. The
// two must always match, so this page reads from the shared lib/faqs.ts.
const faqs = INSURANCE_FAQS

// Other services, as a plain list (the shared CrossSell renders icon cards).
const more = [
  { href: '/energy/', title: 'Business energy', desc: 'Compare business gas and electricity rates from 30+ UK suppliers.' },
  { href: '/waste/', title: 'Commercial waste', desc: 'Cut commercial waste collection costs with a better-fitting contract.' },
  { href: '/broadband/', title: 'Business broadband', desc: 'Business fibre, leased lines and connectivity, compared.' },
]

const covers = [
  { title: 'Public Liability', desc: 'Protect your business if a client or member of the public makes a claim against you. Expected by most landlords and clients.' },
  { title: "Employer's Liability", desc: 'If you have staff, even part-time or casual workers, this cover is a legal requirement.' },
  { title: 'Professional Indemnity', desc: 'If you give advice or provide a professional service, this covers you if a client says your work cost them money.' },
  { title: 'Fleet Insurance', desc: 'One policy for all your business vehicles, with one renewal date. Usually cheaper than insuring each vehicle.' },
  { title: 'Property Insurance', desc: 'Your premises, your equipment and your stock, covered against damage and theft.' },
  { title: 'Cyber Insurance', desc: 'Covers the cost of a data breach or cyber attack, from restoring systems to notifying customers.' },
]

const businessTypes = ['Retail', 'Restaurant / Hospitality', 'Construction / Trades', 'IT / Technology', 'Healthcare / Medical', 'Professional Services', 'Manufacturing', 'Other']
const coverOptions = ['Public Liability', "Employer's Liability", 'Professional Indemnity', 'Fleet Insurance', 'Property Insurance', 'Cyber Insurance', 'Not sure, help me choose']
const turnoverOptions = ['Under £100k', '£100k–£500k', '£500k–£1m', '£1m–£5m', '£5m+']

const guide = [
  {
    title: 'Which covers are legally required?',
    body: 'Employers’ liability insurance is a legal requirement for almost any UK business with staff, and you can be fined for each day you operate without it. Public liability is not a legal requirement but is expected by most landlords, clients and contracts, and covers claims from members of the public injured or whose property is damaged because of your business. Professional indemnity is typically required by regulators or clients in advice-giving professions, but is not a general legal requirement.',
  },
  {
    title: 'How cover limits are set',
    body: 'Public and employers’ liability policies are sold with a limit per claim, commonly £1 million, £2 million, £5 million or £10 million. The right limit depends on your contracts (many commercial clients specify a minimum limit before they will engage you) and the realistic worst-case cost of a claim in your sector. Buying a limit far above what your contracts require or your risk profile justifies is one of the most common ways businesses overpay.',
  },
  {
    title: 'What affects your premium',
    body: 'Insurers price on your trade classification, claims history, turnover, number of employees, and the cover limits and excess you choose. A clean claims history and an accurate trade description usually bring the premium down; under-declaring turnover or activities can lead to a claim being reduced or refused later, so accuracy at quote stage matters more than a lower number.',
  },
  {
    title: 'When to review your policy',
    body: 'Most business insurance runs on a 12-month term with automatic renewal unless you cancel. Renewal is the natural point to re-benchmark, but it is also worth reviewing mid-term if your turnover, headcount, premises or activities have changed significantly, since an outdated policy can leave you under-insured exactly when you need it most.',
  },
]

type InsuranceForm = {
  coverNeeded: string
  insProvider: string
  renewalDate: string
  employees: string
  turnover: string
  businessName: string
  name: string
  phone: string
  businessType: string
  website: string // honeypot
}

const EMPTY: InsuranceForm = {
  coverNeeded: '',
  insProvider: '',
  renewalDate: '',
  employees: '',
  turnover: '',
  businessName: '',
  name: '',
  phone: '',
  businessType: '',
  website: '',
}

export default function InsurancePage() {
  const formSectionRef = useRef<HTMLElement>(null)

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitError, setSubmitError] = useState('')
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<InsuranceForm>(EMPTY)

  const scrollToForm = () => formSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const pickCover = (title: string) => {
    setForm(f => ({ ...f, coverNeeded: title }))
    scrollToForm()
  }

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = restrictNameInput(e.target.value)
    setForm(f => ({ ...f, name: value }))
    setTouched(t => ({ ...t, name: true }))
    setErrors(er => ({ ...er, name: validateName(value) ? '' : 'Please enter a valid name (letters only, at least 2 characters)' }))
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictPhoneInput(e.target.value)
    if (value.length > 15) value = value.slice(0, 15)
    setForm(f => ({ ...f, phone: value }))
    setTouched(t => ({ ...t, phone: true }))
    setErrors(er => ({ ...er, phone: validatePhone(value) ? '' : 'Please enter a valid UK phone number' }))
  }

  const handleEmployeesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = restrictNumberInput(e.target.value)
    setForm(f => ({ ...f, employees: value }))
    setTouched(t => ({ ...t, employees: true }))
    setErrors(er => ({
      ...er,
      employees: value && !validateNumberRange(value, 1, 10000) ? 'Please enter a valid number of employees (1-10,000)' : '',
    }))
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setSubmitError('')
    setTouched({ name: true, phone: true, employees: true })

    const validationErrors = validateInsuranceForm(form)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    if (!form.phone || !form.name) return
    setLoading(true)

    const ok = await submitLead({
      source: 'InsurancePage',
      coverNeeded: form.coverNeeded,
      insProvider: form.insProvider,
      renewalDate: form.renewalDate,
      employees: form.employees,
      turnover: form.turnover,
      businessName: form.businessName,
      name: form.name,
      phone: form.phone,
      businessType: form.businessType,
      website: form.website,
    })

    setLoading(false)
    if (ok) setSubmitted(true)
    else setSubmitError(`Something went wrong. Please call us on ${SITE.phone}.`)
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setTouched({})
    setSubmitError('')
    setForm(EMPTY)
  }

  const fieldErr = (k: string) => (errors[k] && touched[k] ? errors[k] : '')
  const errCls = (k: string) => (fieldErr(k) ? ' border-waste focus:border-waste focus:ring-waste/15' : '')

  return (
    <main className="min-h-svh bg-white">
      {/* Hero */}
      <section className="bg-brand text-white pt-[68px] lg:pt-[80px]" aria-labelledby="ins-hero-heading">
        <div className="mx-auto max-w-site px-5 sm:px-8 py-12 sm:py-24 lg:py-32">
          <h1 id="ins-hero-heading" className="max-w-4xl text-[2.1rem] leading-[1.05] tracking-tight font-black sm:text-display-xl">
            Compare Business Insurance Quotes
          </h1>
          <p className="mt-6 max-w-2xl text-lg sm:text-xl leading-relaxed text-white">
            Public liability, employer&apos;s liability, professional indemnity and more, all compared
            for you, so you get the right cover at the right price.
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={scrollToForm} className="btn-primary text-base px-7 py-[18px]">
              Get my insurance quote <ArrowRight size={18} aria-hidden="true" />
            </button>
            <a href="#covers-index" className="btn-ghost-light text-base px-7 py-[18px]">
              Every cover, explained
            </a>
          </div>
        </div>
      </section>

      <PlaceBand photo="man-and-scythe-churchgate" />

      {/* Cover types: each one pre-fills the quote form */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="covers-heading">
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <h2 id="covers-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
              What do you need covered?
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink">
              Pick the cover you need, or tell us about your business and we will suggest what it usually needs.
            </p>
          </div>
          <Reveal stagger as="ul" className="grid gap-x-12 gap-y-12 sm:grid-cols-2">
            {covers.map(cover => (
              <li key={cover.title}>
                <h3 className="text-2xl font-black text-ink">{sentence(cover.title)}</h3>
                <p className="mt-3 leading-relaxed text-ink">{cover.desc}</p>
                <button type="button" onClick={() => pickCover(cover.title)} className="link-arrow mt-3 min-h-[44px]">
                  Quote for this cover <ArrowRight size={16} aria-hidden="true" />
                </button>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/*
        Cover-type index.

        The list above is a form shortcut: its items are buttons that scroll to
        the quote form, and two of them ("Fleet", "Property") have no page
        behind them. That left all eight /insurance/[cover]/ pages orphaned:
        present in the sitemap, linked from nowhere but each other. Search
        Console reported them as "Discovered - currently not indexed" with last
        crawled N/A: Google knew they existed and never spent crawl budget,
        because nothing on an indexed page pointed at them.

        These are real links, from the hub, to every cover page, driven by
        lib/covers.ts so the list can never drift out of sync with the routes.
      */}
      <section id="covers-index" className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="covers-index-heading">
        <div className="mx-auto max-w-site">
          <h2 id="covers-index-heading" className="text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
            Every cover, explained
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink">
            What each policy actually covers, what it typically costs, and who legally needs it.
          </p>
          <Reveal stagger as="ul" className="mt-12 grid gap-x-12 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {COVERS.map(c => (
              <li key={c.slug}>
                <Link
                  href={`/insurance/${c.slug}/`}
                  className="inline-flex min-h-[44px] items-center text-xl font-black leading-snug text-ink underline-offset-4 hover:text-brand hover:underline"
                >
                  {c.name}
                </Link>
                <p className="mt-1 leading-relaxed text-ink">{c.cardBlurb}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Business type picker, on a full-width brand field */}
      <section className="photo-band photo-octagon px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white" aria-labelledby="not-sure-heading">
        <div className="mx-auto max-w-site text-center">
          <h2 id="not-sure-heading" className="text-[1.75rem] leading-tight font-black sm:text-display-lg">
            Not sure what you need?
          </h2>
          <p className="mx-auto mt-5 max-w-xl text-lg leading-relaxed text-white">
            Pick your trade and we&apos;ll point you to the cover businesses like yours usually need.
          </p>
          <ul className="mx-auto mt-10 flex max-w-3xl flex-wrap justify-center gap-3">
            {businessTypes.map(label => {
              const on = form.businessType === label
              return (
                <li key={label}>
                  <button
                    type="button"
                    aria-pressed={on}
                    onClick={() => setForm(f => ({ ...f, businessType: on ? '' : label }))}
                    className={`inline-flex min-h-[48px] items-center gap-2 rounded-full px-5 py-3 text-[15px] font-bold transition-colors ${
                      on ? 'bg-brass text-ink' : 'bg-brand-dark text-white hover:bg-brand-deep'
                    }`}
                  >
                    {on && <Check size={16} strokeWidth={3} aria-hidden="true" />}
                    {label}
                  </button>
                </li>
              )
            })}
          </ul>
          <button type="button" onClick={scrollToForm} className="btn-primary mt-10">
            Get my insurance quote <ArrowRight size={17} aria-hidden="true" />
          </button>
        </div>
      </section>

      {/* Guide */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="guide-heading">
        <div className="mx-auto max-w-site">
          <h2 id="guide-heading" className="max-w-3xl text-[1.75rem] leading-tight font-black text-ink sm:text-display-lg">
            Understanding business insurance
          </h2>
          <Reveal stagger as="ol" className="mt-12 grid gap-x-16 gap-y-12 md:grid-cols-2">
            {guide.map(g => (
              <li key={g.title}>
                <h3 className="text-2xl font-black text-ink">{g.title}</h3>
                <p className="mt-3 max-w-[62ch] text-lg leading-relaxed text-ink">{g.body}</p>
              </li>
            ))}
          </Reveal>
          <div className="mt-14 rounded-3xl bg-paper p-6 sm:p-8">
            <p className="font-bold text-ink">Related reading</p>
            <ul className="mt-3 space-y-2">
              <li>
                <Link href="/blog/business-contents-insurance-cost/" className="link-arrow min-h-[44px]">
                  How Much Does Business Contents Insurance Cost? <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
              <li>
                <Link href="/blog/business-insurance-guide/" className="link-arrow min-h-[44px]">
                  Business Insurance in the UK: Cover, Cost and Claims Explained <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* FAQs: visible content that the FAQPage schema describes. All open,
          question left, answer right, as on the homepage. */}
      <section className="bg-paper px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="ins-faq-heading">
        <div className="mx-auto max-w-site">
          <h2 id="ins-faq-heading" className="text-display-lg font-black text-ink">Insurance questions, answered</h2>
          <p className="mt-5 max-w-[56ch] text-lg leading-relaxed text-ink">
            Question not here? Talk to an advisor, Monday to Friday, 9am to 5pm, on{' '}
            <a href={`tel:${SITE.phoneE164}`} className="whitespace-nowrap font-bold underline underline-offset-4 hover:text-brand">{SITE.phone}</a>.
          </p>
          <dl className="mt-14 grid gap-12 lg:gap-14">
            {faqs.map(faq => (
              <Reveal key={faq.q} className="grid gap-3 lg:grid-cols-[42%_1fr]">
                <dt className="text-xl font-black leading-snug text-ink lg:pr-12">{faq.q}</dt>
                <dd className="max-w-[62ch] text-lg leading-relaxed text-ink">{faq.a}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      {/* Other services: a plain list in large type */}
      <section className="bg-white px-5 sm:px-8 py-14 sm:py-20 lg:py-28" aria-labelledby="more-costs-heading">
        <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[42%_1fr] lg:gap-0">
          <h2 id="more-costs-heading" className="text-display-lg font-black text-ink lg:pr-12">More of your business costs</h2>
          <Reveal stagger as="ul" className="grid gap-10">
            {more.map(m => (
              <li key={m.href}>
                <Link href={m.href} className="inline-flex min-h-[44px] items-center text-display-md font-black text-ink underline-offset-[6px] hover:text-brand hover:underline">
                  {m.title}
                </Link>
                <p className="mt-2 max-w-[52ch] text-lg leading-relaxed text-ink">{m.desc}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Quote form */}
      <section
        id="insurance-quote"
        ref={formSectionRef}
        className="bg-ink px-5 sm:px-8 py-14 sm:py-20 lg:py-28 text-white scroll-mt-20"
        aria-labelledby="ins-form-heading"
      >
        <div className="mx-auto grid max-w-site gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <h2 id="ins-form-heading" className="text-[1.75rem] leading-tight font-black sm:text-display-lg">
              Get your free insurance quote
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white">
              No obligation. An advisor calls you back with cover options and prices.
            </p>
            <p className="mt-10 text-white">
              Rather talk now?{' '}
              <a href={`tel:${SITE.phoneE164}`} className="font-bold text-brass underline-offset-4 hover:underline">
                {SITE.phone}
              </a>
            </p>
          </div>

          {submitted ? (
            <div className="flex flex-col items-center justify-center rounded-3xl bg-white p-10 text-center text-ink" role="status">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-energy-soft text-energy">
                <CircleCheckBig size={32} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-black">We&apos;ll be in touch</h3>
              <p className="mt-2 max-w-sm text-ink">Expect a call within 2 hours during business hours.</p>
              <button type="button" onClick={handleReset} className="link-arrow mt-6 min-h-[44px]">
                Get another quote <ArrowRight size={15} aria-hidden="true" />
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="relative rounded-3xl bg-white p-5 sm:p-8 text-ink">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="ins-cover" className="field-label">Cover type</label>
                  <select
                    id="ins-cover"
                    value={form.coverNeeded}
                    onChange={e => setForm(f => ({ ...f, coverNeeded: e.target.value }))}
                    className="field"
                  >
                    <option value="">Choose a cover</option>
                    {coverOptions.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="ins-provider" className="field-label">Current insurance provider</label>
                  <input id="ins-provider" type="text" placeholder="If you have one"
                    value={form.insProvider} onChange={e => setForm(f => ({ ...f, insProvider: e.target.value }))} className="field" />
                </div>
                <div>
                  <label htmlFor="ins-renewal" className="field-label">Renewal date</label>
                  <input id="ins-renewal" type="text" placeholder="e.g. Mar 2026"
                    value={form.renewalDate} onChange={e => setForm(f => ({ ...f, renewalDate: e.target.value }))} className="field" />
                </div>

                <div>
                  <label htmlFor="ins-employees" className="field-label">Number of employees</label>
                  <input
                    id="ins-employees" type="text" inputMode="numeric" placeholder="e.g. 12"
                    value={form.employees} onChange={handleEmployeesChange}
                    onBlur={() => setTouched(t => ({ ...t, employees: true }))}
                    aria-invalid={!!fieldErr('employees')}
                    aria-describedby={fieldErr('employees') ? 'ins-employees-err' : undefined}
                    className={'field' + errCls('employees')}
                  />
                  {fieldErr('employees') && <p id="ins-employees-err" className="mt-1.5 text-[13px] font-semibold text-waste">{fieldErr('employees')}</p>}
                </div>
                <div>
                  <label htmlFor="ins-turnover" className="field-label">Approximate annual turnover</label>
                  <select id="ins-turnover" value={form.turnover} onChange={e => setForm(f => ({ ...f, turnover: e.target.value }))} className="field">
                    <option value="">Select a range</option>
                    {turnoverOptions.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="ins-business" className="field-label">Business name</label>
                  <input id="ins-business" type="text" autoComplete="organization" placeholder="Your business"
                    value={form.businessName} onChange={e => setForm(f => ({ ...f, businessName: e.target.value }))} className="field" />
                </div>
                <div>
                  <label htmlFor="ins-type" className="field-label">Business type</label>
                  <select id="ins-type" value={form.businessType} onChange={e => setForm(f => ({ ...f, businessType: e.target.value }))} className="field">
                    <option value="">Select a type</option>
                    {businessTypes.map(b => <option key={b}>{b}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="ins-name" className="field-label">Your name <span className="text-waste">*</span></label>
                  <input
                    id="ins-name" type="text" autoComplete="name" placeholder="Full name" required
                    value={form.name} onChange={handleNameChange}
                    onBlur={() => setTouched(t => ({ ...t, name: true }))}
                    aria-invalid={!!fieldErr('name')}
                    aria-describedby={fieldErr('name') ? 'ins-name-err' : undefined}
                    className={'field' + errCls('name')}
                  />
                  {fieldErr('name') && <p id="ins-name-err" className="mt-1.5 text-[13px] font-semibold text-waste">{fieldErr('name')}</p>}
                </div>
                <div>
                  <label htmlFor="ins-phone" className="field-label">Phone number <span className="text-waste">*</span></label>
                  <input
                    id="ins-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Best number to reach you" required
                    value={form.phone} onChange={handlePhoneChange}
                    onBlur={() => setTouched(t => ({ ...t, phone: true }))}
                    aria-invalid={!!fieldErr('phone')}
                    aria-describedby={fieldErr('phone') ? 'ins-phone-err' : undefined}
                    className={'field' + errCls('phone')}
                  />
                  {fieldErr('phone') && <p id="ins-phone-err" className="mt-1.5 text-[13px] font-semibold text-waste">{fieldErr('phone')}</p>}
                </div>

                {/* Honeypot: hidden from people and screen readers, filled by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="ins-website">Website</label>
                  <input id="ins-website" type="text" tabIndex={-1} autoComplete="off"
                    value={form.website} onChange={e => setForm(f => ({ ...f, website: e.target.value }))} />
                </div>
              </div>

              {submitError && (
                <p role="alert" className="mt-4 rounded-xl bg-brass-soft px-4 py-3 text-sm font-semibold text-ink">{submitError}</p>
              )}

              <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-[18px] text-base">
                {loading ? 'Submitting…' : 'Get my free insurance quote'}
                {!loading && <ArrowRight size={18} aria-hidden="true" />}
              </button>

              <p className="mt-4 flex items-center justify-center gap-2 text-[13px] text-ink-muted">
                <Lock size={12} aria-hidden="true" />
                No spam, no pressure. Your details are safe with us.
              </p>
            </form>
          )}
        </div>
      </section>
    </main>
  )
}
