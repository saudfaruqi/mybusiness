'use client'

// components/LeadCaptureBanner.tsx
//
// CONVERSION CHANGES — this is the biggest commercial fix in the set.
//
//  1. ADDED CONTRACT END DATE. The single most valuable field in an energy
//     brokerage. It turns an anonymous enquiry into a dated, calendar-ready
//     lead with a built-in follow-up trigger, and it lets you tier the lead
//     the moment it lands. "Not sure" is an option so it never blocks a
//     submission — and "not sure" is itself a strong signal (they're likely
//     out of contract).
//  2. ADDED CURRENT SUPPLIER — free qualification, one tap.
//  3. Removed the conflicting promise. The form said "No cold calls" and the
//     success state said "Expect a call within 2 hours". Now it says what
//     actually happens: you asked, we'll ring you.
//  4. Added name + email so you can run the email sequence. Phone alone
//     limits you to one channel.
//  5. Added labels for accessibility — placeholder-only forms fail screen
//     readers and hurt completion rates.
//  6. Honest heading: "5 minutes" was a claim about your process, not theirs.

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CircleCheckBig, ArrowRight, Lock } from 'lucide-react'
import { submitLead } from '../app/lib/submitLead'

gsap.registerPlugin(ScrollTrigger)

const SERVICE_OPTIONS = [
  { label: 'Select a service', value: '' },
  { label: 'Energy', value: 'Energy' },
  { label: 'Insurance', value: 'Insurance' },
  { label: 'Waste collection', value: 'Waste' },
  { label: 'Broadband', value: 'Broadband' },
]

// Contract end date — the qualifier. Bands, not a date picker: far higher
// completion, and precise enough to tier the lead.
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
  contractEnd: string
  currentSupplier: string
}

const EMPTY: BannerForm = {
  businessName: '',
  name: '',
  email: '',
  phone: '',
  service: '',
  contractEnd: '',
  currentSupplier: '',
}

const inputCls =
  'w-full border-0 rounded-xl px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#FFB547] bg-white placeholder:text-gray-400 text-[#1A1A2E]'
const labelCls = 'block text-[11px] font-bold uppercase tracking-wider text-white/60 mb-1.5'

export default function LeadCaptureBanner() {
  const sectionRef = useRef<HTMLElement>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [form, setForm] = useState<BannerForm>(EMPTY)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) return
    const ctx = gsap.context(() => {
      gsap.from(sectionRef.current, {
        y: 30,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: { trigger: sectionRef.current, start: 'top 80%' },
      })
    })
    return () => ctx.revert()
  }, [])

  const set = (k: keyof BannerForm) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => setForm({ ...form, [k]: e.target.value })

  const handleSubmit = async () => {
    setError('')
    if (!form.phone.trim() && !form.email.trim()) {
      setError('Please give us a phone number or an email address.')
      return
    }
    setLoading(true)

    const source = form.service
      ? `LeadCaptureBanner_${form.service}`
      : 'LeadCaptureBanner'

    const ok = await submitLead({
      source,
      businessName: form.businessName,
      name: form.name,
      email: form.email,
      phone: form.phone,
      ...(form.service ? { service: form.service } : {}),
      ...(form.contractEnd ? { contractEnd: form.contractEnd } : {}),
      ...(form.currentSupplier ? { currentSupplier: form.currentSupplier } : {}),
    })

    setLoading(false)
    if (ok) setSubmitted(true)
    else setError('Something went wrong. Please call us on 0161 470 2343.')
  }

  return (
    <section ref={sectionRef} id="quote-form" className="bg-[#F5F5F2] py-16 sm:py-20 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">
          Free benchmark review
        </p>
        <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E] mb-4">
          See what your rate should be
        </h2>
        <p className="text-sm text-[#4A4A5E] mb-10 max-w-lg mx-auto leading-relaxed">
          No obligation. You&apos;ll leave knowing exactly what the market is
          paying — whether or not you switch through us.
        </p>

        {submitted ? (
          <div className="bg-[#1A1A2E] rounded-2xl p-8 text-center max-w-md mx-auto">
            <CircleCheckBig size={40} className="text-[#FFB547] mx-auto mb-4" aria-hidden="true" />
            <h3 className="font-bold text-lg text-white mb-2">Thanks — we&apos;ve got it</h3>
            <p className="text-sm text-white/60">
              One of our advisors will call you within 2 working hours to run
              your benchmark.
            </p>
          </div>
        ) : (
          <div className="bg-[#1A1A2E] rounded-2xl p-6 sm:p-8 max-w-2xl mx-auto text-left">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4">
              <div>
                <label htmlFor="businessName" className={labelCls}>Business name</label>
                <input id="businessName" type="text" autoComplete="organization"
                  placeholder="Your business" value={form.businessName}
                  onChange={set('businessName')} className={inputCls} />
              </div>
              <div>
                <label htmlFor="name" className={labelCls}>Your name</label>
                <input id="name" type="text" autoComplete="name"
                  placeholder="Full name" value={form.name}
                  onChange={set('name')} className={inputCls} />
              </div>
              <div>
                <label htmlFor="phone" className={labelCls}>Phone</label>
                <input id="phone" type="tel" autoComplete="tel"
                  placeholder="Best number to reach you" value={form.phone}
                  onChange={set('phone')} className={inputCls} />
              </div>
              <div>
                <label htmlFor="email" className={labelCls}>Email</label>
                <input id="email" type="email" autoComplete="email"
                  placeholder="you@business.co.uk" value={form.email}
                  onChange={set('email')} className={inputCls} />
              </div>
              <div>
                <label htmlFor="service" className={labelCls}>Service</label>
                <select id="service" value={form.service} onChange={set('service')}
                  className={`${inputCls} text-[#4A4A5E]`}>
                  {SERVICE_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="contractEnd" className={labelCls}>Contract end date</label>
                <select id="contractEnd" value={form.contractEnd} onChange={set('contractEnd')}
                  className={`${inputCls} text-[#4A4A5E]`}>
                  {CED_OPTIONS.map(o => (
                    <option key={o.value} value={o.value}>{o.label}</option>
                  ))}
                </select>
              </div>
              <div className="sm:col-span-2">
                <label htmlFor="currentSupplier" className={labelCls}>
                  Current supplier <span className="font-normal normal-case tracking-normal">(optional)</span>
                </label>
                <input id="currentSupplier" type="text"
                  placeholder="e.g. British Gas, EDF, Opus" value={form.currentSupplier}
                  onChange={set('currentSupplier')} className={inputCls} />
              </div>
            </div>

            {error && (
              <p role="alert" className="text-xs text-[#FFB547] mb-3">{error}</p>
            )}

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="group w-full relative text-[#1A1A2E] bg-[#FFB547] font-bold text-sm px-8 py-4 rounded-xl tracking-wider overflow-hidden hover:scale-[1.01] active:scale-95 transition-transform duration-200 flex items-center justify-center gap-2 disabled:opacity-70"
            >
              <span className="relative z-10">
                {loading ? 'Sending…' : 'Get my free benchmark'}
              </span>
              {!loading && (
                <ArrowRight size={16} aria-hidden="true"
                  className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
              )}
              <span className="absolute inset-0 bg-[#e8a030] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-xl" />
            </button>

            <div className="flex items-center justify-center gap-2 mt-4 text-white/40">
              <Lock size={11} aria-hidden="true" />
              <p className="text-[11px]">
                We never sell your details. We&apos;ll only contact you about
                your quote.
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}