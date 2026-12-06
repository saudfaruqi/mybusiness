'use client'

// components/LeadCaptureBanner.tsx
//
// REDESIGN + FIXES (6 Nov 2026)
//  • BUG FIX: the contract end date was sent as `contractEnd`, a field the
//    PHP endpoint does not accept (its LEAD_FIELDS list has
//    `contractEndDate`). Every homepage lead arrived without the single most
//    valuable qualifier. It now sends `contractEndDate`.
//  • Real <form> element: Enter submits, the browser's own required-field and
//    email checks work, and password managers / autofill behave.
//  • Honeypot `website` field added, same as the other forms, so bot
//    submissions are dropped server-side.
//  • Split layout: what happens next on the left, the form on the right.
//
// Kept from before: contract end date bands, optional supplier, phone OR
// email required, honest success message.

import { useEffect, useState, type FormEvent } from 'react'
import { CircleCheckBig, ArrowRight } from 'lucide-react'
import { submitLead } from '../app/lib/submitLead'
import { SITE } from '../app/lib/site'

const SERVICE_OPTIONS = [
  { label: 'Select a service', value: '' },
  { label: 'Energy', value: 'Energy' },
  { label: 'Insurance', value: 'Insurance' },
  { label: 'Waste collection', value: 'Waste' },
  { label: 'Broadband', value: 'Broadband' },
]

// Bands, not a date picker: far higher completion, and precise enough to
// tier the lead.
const CED_OPTIONS = [
  { label: 'When does your contract end?', value: '' },
  { label: 'Already out of contract', value: 'OutOfContract' },
  { label: 'Within 3 months', value: '0-3m' },
  { label: '3–6 months', value: '3-6m' },
  { label: '6–12 months', value: '6-12m' },
  { label: 'More than 12 months', value: '12m+' },
  { label: "I'm not sure", value: 'Unknown' },
]

type BannerForm = {
  businessName: string
  name: string
  email: string
  phone: string
  service: string
  contractEndDate: string
  currentSupplier: string
  website: string // honeypot
}

const EMPTY: BannerForm = {
  businessName: '',
  name: '',
  email: '',
  phone: '',
  service: '',
  contractEndDate: '',
  currentSupplier: '',
  website: '',
}

const nextSteps = [
  'We read your details and pull current market rates.',
  'An advisor calls within 2 working hours, Monday to Friday.',
  'You get a straight benchmark. Switch or stay, your call.',
]

export default function LeadCaptureBanner() {
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState<BannerForm>(EMPTY)

  // The homepage renewal planner pre-fills the contract-end band.
  useEffect(() => {
    const onPick = (e: Event) => {
      const band = (e as CustomEvent<string>).detail
      if (band) setForm(f => ({ ...f, contractEndDate: band, service: f.service || 'Energy' }))
    }
    window.addEventListener('mbd:contract-end', onPick)
    return () => window.removeEventListener('mbd:contract-end', onPick)
  }, [])

  const set = (k: keyof BannerForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm(f => ({ ...f, [k]: e.target.value }))

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError('')
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Please give us a phone number or an email address.')
      return
    }
    setLoading(true)

    const ok = await submitLead({
      source: form.service ? `LeadCaptureBanner_${form.service}` : 'LeadCaptureBanner',
      businessName: form.businessName,
      name: form.name,
      email: form.email,
      phone: form.phone,
      website: form.website,
      ...(form.service ? { service: form.service } : {}),
      ...(form.contractEndDate ? { contractEndDate: form.contractEndDate } : {}),
      ...(form.currentSupplier ? { currentSupplier: form.currentSupplier } : {}),
    })

    setLoading(false)
    if (ok) setSubmitted(true)
    else setError(`Something went wrong. Please call us on ${SITE.phone}.`)
  }

  return (
    // Full width on every screen, one level of padding, no card inside a
    // card (the old version squeezed the form into a narrow column on phones).
    <section id="quote-form" className="bg-ink px-5 py-12 sm:py-16 text-white sm:px-8 lg:py-28" aria-labelledby="quote-heading">
      <div className="mx-auto grid max-w-site gap-10 lg:grid-cols-[42%_1fr] lg:gap-0">
          {/* Left: promise + what happens next */}
          <div className="lg:pr-14">
            <h2 id="quote-heading" className="text-display-lg font-black">
              See what your rate should be
            </h2>
            <p className="mt-5 max-w-[40ch] text-lg leading-relaxed text-white">
              No obligation. You&apos;ll know what the market is paying, whether or not you switch through us.
            </p>

            <ol className="mt-8 hidden list-decimal space-y-3 pl-5 text-white marker:font-bold marker:text-brass lg:block">
              {nextSteps.map(t => <li key={t} className="pl-1 leading-snug">{t}</li>)}
            </ol>

            <p className="mt-8 text-white">
              Rather talk now?{' '}
              <a href={`tel:${SITE.phoneE164}`} className="inline-flex min-h-[44px] items-center font-bold underline decoration-brass decoration-2 underline-offset-4">
                {SITE.phone}
              </a>
            </p>
          </div>

          {/* Right: form */}
          {submitted ? (
            <div className="flex flex-col items-start justify-center bg-white p-8 text-ink sm:p-10" role="status">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-energy-soft text-energy">
                <CircleCheckBig size={32} aria-hidden="true" />
              </span>
              <h3 className="mt-6 text-2xl font-black">Thanks, we&apos;ve got it</h3>
              <p className="mt-2 max-w-sm text-ink-muted">
                One of our advisors will call you within 2 working hours to run your benchmark.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="relative">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="lc-businessName" className="field-label text-white">Business name</label>
                  <input id="lc-businessName" type="text" autoComplete="organization" placeholder="Your business"
                    value={form.businessName} onChange={set('businessName')} className="field" />
                </div>
                <div>
                  <label htmlFor="lc-name" className="field-label text-white">Your name</label>
                  <input id="lc-name" type="text" autoComplete="name" placeholder="Full name"
                    value={form.name} onChange={set('name')} className="field" />
                </div>
                <div>
                  <label htmlFor="lc-phone" className="field-label text-white">Phone</label>
                  <input id="lc-phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="Best number to reach you"
                    value={form.phone} onChange={set('phone')} className="field" />
                </div>
                <div>
                  <label htmlFor="lc-email" className="field-label text-white">Email</label>
                  <input id="lc-email" type="email" autoComplete="email" placeholder="you@business.co.uk"
                    value={form.email} onChange={set('email')} className="field" />
                </div>
                <div>
                  <label htmlFor="lc-service" className="field-label text-white">Service</label>
                  <select id="lc-service" value={form.service} onChange={set('service')} className="field">
                    {SERVICE_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div>
                  <label htmlFor="lc-contractEnd" className="field-label text-white">Contract end date</label>
                  <select id="lc-contractEnd" value={form.contractEndDate} onChange={set('contractEndDate')} className="field">
                    {CED_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label htmlFor="lc-currentSupplier" className="field-label text-white">
                    Current supplier <span className="font-normal text-white/70">(optional)</span>
                  </label>
                  <input id="lc-currentSupplier" type="text" placeholder="e.g. British Gas, EDF, Opus"
                    value={form.currentSupplier} onChange={set('currentSupplier')} className="field" />
                </div>

                {/* Honeypot: hidden from people and screen readers, filled by bots. */}
                <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
                  <label htmlFor="lc-website">Website</label>
                  <input id="lc-website" type="text" tabIndex={-1} autoComplete="off"
                    value={form.website} onChange={set('website')} />
                </div>
              </div>

              {error && (
                <p role="alert" className="mt-4 bg-brass-soft px-4 py-3 text-[15px] font-semibold text-ink">{error}</p>
              )}

              <button type="submit" disabled={loading} className="btn-primary mt-6 w-full py-[18px] text-base sm:w-auto sm:px-10">
                {loading ? 'Sending…' : 'Get my free benchmark'}
                {!loading && <ArrowRight size={18} aria-hidden="true" />}
              </button>

              <p className="mt-4 text-[14px] text-white/75">
                We never sell your details. We&apos;ll only contact you about your quote.
              </p>
            </form>
          )}
      </div>
    </section>
  )
}
