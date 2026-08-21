'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  Handshake, Wallet, Eye, TrendingUp, Users, Building2, Landmark,
  Briefcase, ClipboardCheck, Zap, Shield, Recycle, Wifi, ArrowRight,
  ChevronDown, Phone, Mail, CircleCheckBig, Lock, Download,
} from 'lucide-react'
import { submitLead } from '../lib/submitLead'

gsap.registerPlugin(ScrollTrigger)

// ─── Brand Colors (matches Services.tsx / About / Contact) ─────────────────
const BRAND = {
  blue: '#0057C2',
  blueDeep: '#003E8A',
  bluePale: '#E0ECFB',
  cream: '#F0EDD5',
  ink: '#1A1A2E',
  slate: '#4A4A5E',
  offWhite: '#F5F5F2',
  green: '#00C48C',
  amber: '#FFB547',
}

const BROCHURE_URL = '/downloads/mybusinessdeals-partner-brochure.pdf'

const scrollToForm = () => {
  const el = document.getElementById('become-a-partner')
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

// ─── Static content ──────────────────────────────────────────────────────────
const heroStats = [
  { value: '~£600', label: 'Avg Per Referral' },
  { value: '50%', label: 'Of Every Deal' },
  { value: '£0', label: 'To Join' },
  { value: 'Zero', label: 'Admin' },
]

const partnerTypes = [
  { icon: Landmark, label: 'Accountants & Bookkeepers' },
  { icon: Building2, label: 'Estate & Letting Agents' },
  { icon: Briefcase, label: 'Property Managers' },
  { icon: TrendingUp, label: 'Fractional FDs & Finance Consultants' },
  { icon: Wallet, label: 'IFAs & Business Advisers' },
  { icon: Users, label: 'Anyone Who Advises UK SMEs' },
]

const offerStats = [
  { value: '50%', label: 'Share Of The Deal' },
  { value: '£1,200', label: 'Avg Deal Value' },
  { value: '~£600', label: 'Typically To You' },
  { value: '£0', label: 'Join Fee' },
]

const steps = [
  { n: '01', title: 'Add the lead', desc: "We give you CRM access. Drop in the client's details in under a minute — that's your entire workload." },
  { n: '02', title: 'We do the work', desc: 'Our team runs the whole-of-market tender, negotiates the rates and manages the switch. Your client deals with specialists; you deal with nobody.' },
  { n: '03', title: 'Watch it live', desc: 'Track every lead from first contact to signed deal inside the CRM. Full transparency, start to finish.' },
  { n: '04', title: 'Get paid', desc: 'When the deal completes, you receive 50% of its value. Simple.' },
]

const whyPoints = [
  { icon: ClipboardCheck, title: 'Genuinely zero work', desc: 'You make the intro. We do everything else — sourcing, negotiating, paperwork, switching, support.' },
  { icon: Eye, title: 'Total transparency', desc: "Your own CRM login shows every lead's progress in real time. No black box, no chasing us for updates." },
  { icon: TrendingUp, title: 'Your clients actually win', desc: 'UK businesses have no energy price cap. Those on rollover rates routinely overpay 40–80%. We fix that.' },
  { icon: Handshake, title: 'More than energy', desc: 'Refer for business energy, insurance, waste management and telecoms. One relationship, multiple ways to earn.' },
  { icon: Shield, title: 'Independent & whole-of-market', desc: "We're not tied to a supplier. We benchmark the market and take the best deal for your client." },
  { icon: Users, title: 'Your relationship stays yours', desc: 'We work discreetly alongside you. You keep the client; you just add a new income stream.' },
]

const referServices = [
  { icon: Zap, label: 'Business Energy', desc: 'Electricity & gas contract reviews and switches', color: BRAND.green },
  { icon: Shield, label: 'Business Insurance', desc: 'Cover reviews and re-broking', color: BRAND.blue },
  { icon: Recycle, label: 'Waste Management', desc: 'Commercial waste cost audits', color: '#F97316' },
  { icon: Wifi, label: 'Telecoms & Connectivity', desc: 'Mobile, broadband and lines', color: BRAND.blue },
]

const faqs = [
  { q: 'How much do I actually earn?', a: '50% of the value of every deal we close from your referral. On a typical £1,200 energy deal that\u2019s around £600. There\u2019s no cap on how many you refer.' },
  { q: 'Is there any cost to join?', a: 'No. Joining is free and there\u2019s no minimum commitment.' },
  { q: 'Do I have to sell anything?', a: 'No. Your only job is the introduction. We handle every conversation, quote and negotiation.' },
  { q: 'How do I know what\u2019s happening with my leads?', a: 'You get your own CRM login and can see each lead\u2019s status from first contact through to completion — full transparency, always.' },
  { q: 'When do I get paid?', a: 'You\u2019re paid your 50% share once the deal completes and commission clears. We\u2019ll confirm the exact schedule when you join.' },
  { q: 'What kind of clients should I refer?', a: 'Any UK business — especially those out of contract, on rollover rates, or that have recently moved premises. If they get a business energy bill, they\u2019re a fit.' },
  { q: 'Is my client relationship protected?', a: 'Yes. We work in the background and to your standards. You stay the trusted adviser; we just deliver the saving.' },
  { q: 'How can you afford to pay 50%?', a: 'Suppliers pay us to place business. We\u2019d rather share that generously with partners who send us quality clients than spend it chasing cold leads.' },
]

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
}

const DEAL_VALUE = 1200
const PARTNER_SHARE = 0.5

const gbp = (n: number) => '£' + Math.round(n).toLocaleString('en-GB')

export default function PartnerPage() {
  // Hero refs
  const heroRef = useRef<HTMLDivElement>(null)
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const heroStatsRef = useRef<HTMLDivElement>(null)

  // Section refs
  const whoTitleRef = useRef<HTMLHeadingElement>(null)
  const whoGridRef = useRef<HTMLDivElement>(null)
  const offerStatsRef = useRef<HTMLDivElement>(null)
  const stepsTitleRef = useRef<HTMLHeadingElement>(null)
  const stepsGridRef = useRef<HTMLDivElement>(null)
  const calcRef = useRef<HTMLDivElement>(null)
  const whyTitleRef = useRef<HTMLHeadingElement>(null)
  const whyGridRef = useRef<HTMLDivElement>(null)
  const referGridRef = useRef<HTMLDivElement>(null)
  const faqGridRef = useRef<HTMLDivElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const formSectionRef = useRef<HTMLElement>(null)
  const ctaRef = useRef<HTMLElement>(null)

  // Calculator state
  const [referrals, setReferrals] = useState(10)
  const annual = referrals * DEAL_VALUE * PARTNER_SHARE

  // FAQ state
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  // Form state
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<PartnerForm>({
    fullName: '', businessName: '', partnerType: '', email: '', phone: '',
    clientsRange: '', notes: '', gdpr: false,
  })
  const [errors, setErrors] = useState<Partial<Record<keyof PartnerForm, string>>>({})

  useEffect(() => {
    const ctx1 = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(heroRef.current, { opacity: 0.9 }, { opacity: 1, duration: 1.2 })
        .fromTo(h1Ref.current, { y: 60, opacity: 0, clipPath: 'inset(100% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.8 }, '-=0.3')
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
        .fromTo(heroStatsRef.current?.children ?? [], { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1 }, '-=0.3')
    })
    const ctx2 = gsap.context(() => {
      gsap.fromTo(whoTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: whoTitleRef.current, start: 'top 85%' } })
      if (whoGridRef.current) {
        gsap.fromTo(whoGridRef.current.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: 'power3.out', scrollTrigger: { trigger: whoGridRef.current, start: 'top 85%' } })
      }
    })
    const ctx3 = gsap.context(() => {
      if (offerStatsRef.current) {
        gsap.fromTo(offerStatsRef.current.children, { y: 40, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)', scrollTrigger: { trigger: offerStatsRef.current, start: 'top 80%' } })
      }
    })
    const ctx4 = gsap.context(() => {
      gsap.fromTo(stepsTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: stepsTitleRef.current, start: 'top 85%' } })
      if (stepsGridRef.current) {
        gsap.fromTo(stepsGridRef.current.children, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: stepsGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx5 = gsap.context(() => {
      gsap.fromTo(calcRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: calcRef.current, start: 'top 80%' } })
    })
    const ctx6 = gsap.context(() => {
      gsap.fromTo(whyTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: whyTitleRef.current, start: 'top 85%' } })
      if (whyGridRef.current) {
        gsap.fromTo(whyGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: whyGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx7 = gsap.context(() => {
      if (referGridRef.current) {
        gsap.fromTo(referGridRef.current.children, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.55, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: referGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx8 = gsap.context(() => {
      if (faqGridRef.current) {
        gsap.fromTo(faqGridRef.current.children, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.4, stagger: 0.06, ease: 'power3.out', scrollTrigger: { trigger: faqGridRef.current, start: 'top 85%' } })
      }
    })
    const ctx9 = gsap.context(() => {
      gsap.fromTo(formRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: formSectionRef.current, start: 'top 80%' } })
    })
    const ctx10 = gsap.context(() => {
      gsap.fromTo(ctaRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' } })
    })

    return () => {
      ctx1.revert(); ctx2.revert(); ctx3.revert(); ctx4.revert(); ctx5.revert()
      ctx6.revert(); ctx7.revert(); ctx8.revert(); ctx9.revert(); ctx10.revert()
    }
  }, [])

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

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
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
    })
    setLoading(false)
    if (ok) setSubmitted(true)
  }

  const inputClass = (field: keyof PartnerForm) =>
    `w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors[field] ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-[#0057C2]'}`

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden">
      {/* Hero */}
      <section className="relative w-full min-h-[100vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <img src="/hero.png" alt="hero" className="absolute inset-0 w-full h-full object-cover" />
        <div ref={heroRef}  />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pl-2 lg:pl-0 pt-24">

          <h1 ref={h1Ref} className="text-4xl lg:text-[4.75rem] font-black text-white leading-[0.95] mb-8 tracking-tighter">
            Refer your clients.<br />We do the work.<br />
            <span className="relative inline-block text-[#F0EDD5]">
              You earn 50%.
              <span className="absolute -bottom-1 left-0 w-full h-[4px] bg-[#FFB547]" />
            </span>
          </h1>
          <p ref={subRef} className="text-sm sm:text-base font-bold mb-10 text-[#dcdcdc] max-w-2xl tracking-wide leading-relaxed">
            Accountants, estate agents and property managers already hold the trust we spend months earning. Introduce a business client, and we handle the rest — the tender, the negotiation, the switch — while you earn half of every deal we close.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 mb-14">
            <button
              onClick={scrollToForm}
              className="group relative bg-[#0057C2] text-white px-10 py-5 rounded-sm font-bold text-sm tracking-widest overflow-hidden transition-transform active:scale-95 shadow-[0_0_20px_rgba(0,87,194,0.3)] w-fit"
            >
              <span className="relative z-10 flex items-center gap-3">
                Become a Partner <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform" />
              </span>
              <div className="absolute inset-0 bg-[#003E8A] translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </button>

            <a
              href={BROCHURE_URL}
              download
              className="group relative inline-flex items-center gap-3 bg-transparent border-2 border-white/50 text-white px-10 py-5 rounded-sm font-bold text-sm tracking-widest transition-colors hover:bg-white/10 hover:border-white active:scale-95 w-fit"
            >
              Download Brochure <Download size={17} className="group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>

          <div ref={heroStatsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-2xl">
            {heroStats.map((s, i) => (
              <div key={i}>
                <div className="text-2xl sm:text-4xl font-black text-white leading-none mb-1">{s.value}</div>
                <div className="text-[9px] sm:text-[10px] font-bold uppercase tracking-[0.15em] text-white/60">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Who it's for */}
      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Who It's For</p>
          <h2 ref={whoTitleRef} className="text-center text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E] mb-4 max-w-3xl mx-auto">
            Built for professionals with a book of business clients.
          </h2>
          <p className="text-sm text-[#4A4A5E] text-center max-w-xl mx-auto mb-12 leading-relaxed">
            If your clients run businesses, you're sitting on referral income you're currently giving away.
          </p>
          <div ref={whoGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {partnerTypes.map((p, i) => {
              const Icon = p.icon
              return (
                <div key={i} className="flex items-center gap-3 bg-white rounded-xl px-5 py-4 border border-[#E8E8E5] hover:border-[#0057C2]/40 transition-colors">
                  <div className="flex-shrink-0 w-9 h-9 rounded-lg bg-[#E0ECFB] flex items-center justify-center text-[#0057C2]">
                    <Icon size={16} strokeWidth={2.2} />
                  </div>
                  <span className="text-xs font-bold text-[#1A1A2E]">{p.label}</span>
                </div>
              )
            })}
          </div>
          <p className="text-center text-sm font-bold text-[#0057C2] mt-10 tracking-wide">
            One introduction. No selling. Half the deal.
          </p>
        </div>
      </section>

      {/* The Offer */}
      <section className="bg-[#0057C2] py-16 sm:py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-white/40 mb-3">The Offer</p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white mb-4">In plain terms.</h2>
          <p className="text-sm text-white/60 max-w-2xl mx-auto mb-12 leading-relaxed">
            You earn 50% of the deal value on every client you refer that we convert. The average business energy deal is worth around £1,200 — so a typical referral pays you about £600. There's no cap, no cost to join, and no work beyond making the introduction.
          </p>
          <div ref={offerStatsRef} className="grid grid-cols-2 sm:grid-cols-4 gap-6">
            {offerStats.map((s, i) => (
              <div key={i}>
                <div className="text-3xl sm:text-5xl font-black text-[#FFB547] leading-none mb-2">{s.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6" style={{ borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">How It Works</p>
          <h2 ref={stepsTitleRef} className="text-center text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E] mb-14">
            Four steps. That's the whole job.
          </h2>
          <div ref={stepsGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((s, i) => (
              <div key={i} className="bg-white rounded-2xl p-6 border-t-4 border-[#FFB547] hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <span className="block text-4xl font-black text-[#E0ECFB] mb-3 select-none">{s.n}</span>
                <h4 className="font-black text-sm text-[#1A1A2E] mb-2 tracking-tight">{s.title}</h4>
                <p className="text-xs text-[#4A4A5E] leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Earnings calculator */}
      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Earnings Calculator</p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E] mb-4">
            See what your client book is worth.
          </h2>
          <p className="text-sm text-[#4A4A5E] mb-12 leading-relaxed">
            Most partners underestimate this. Move the slider to a realistic number of referrals a year.
          </p>

          <div ref={calcRef} className="bg-white rounded-2xl p-8 sm:p-12" style={{ borderTop: '4px solid #FFB547' }}>
            <div className="flex items-center justify-between mb-2">
              <label htmlFor="referrals" className="text-xs font-bold uppercase tracking-widest text-[#4A4A5E]">
                Referrals per year
              </label>
              <span className="text-2xl font-black text-[#0057C2]">{referrals}</span>
            </div>
            <input
              id="referrals"
              type="range"
              min={1}
              max={50}
              step={1}
              value={referrals}
              onChange={e => setReferrals(Number(e.target.value))}
              aria-label="Referrals per year"
              className="w-full h-2 rounded-full appearance-none cursor-pointer accent-[#0057C2] bg-[#E0ECFB] mb-10"
            />

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-[#E8E8E5]">
              <div>
                <div className="text-3xl sm:text-4xl font-black text-[#1A1A2E] leading-none mb-1">{gbp(annual)}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#4A4A5E]">Estimated Annual Income</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-[#0057C2] leading-none mb-1">{gbp(annual / 12)}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#4A4A5E]">Per Month</div>
              </div>
              <div>
                <div className="text-3xl sm:text-4xl font-black text-[#00C48C] leading-none mb-1">{gbp(DEAL_VALUE * PARTNER_SHARE)}</div>
                <div className="text-[10px] font-bold uppercase tracking-widest text-[#4A4A5E]">Per Deal</div>
              </div>
            </div>
          </div>
          <p className="text-[10px] text-[#4A4A5E] mt-6 uppercase tracking-widest leading-relaxed">
            Illustrative only, based on a £1,200 average energy deal at a 50% partner share.<br className="hidden sm:block" /> Actual earnings depend on the deals we close.
          </p>
        </div>
      </section>

      {/* Why partner with us */}
      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-6" style={{ borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-6xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Why Partner With Us</p>
          <h2 ref={whyTitleRef} className="text-center text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E] mb-14">
            Why professionals choose mybusinessdeals.
          </h2>
          <div ref={whyGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {whyPoints.map((p, i) => {
              const Icon = p.icon
              return (
                <div key={i} className="group bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#0057C2] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] text-[#0057C2]">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-bold text-sm mb-3 tracking-tight text-[#1A1A2E]">{p.title}</h4>
                  <p className="text-xs text-[#4A4A5E] leading-relaxed">{p.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* What you can refer */}
      <section className="bg-[#0057C2] py-16 sm:py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 text-center mb-4">What You Can Refer</p>
          <h2 className="text-center text-3xl sm:text-5xl font-black tracking-tight text-white mb-14">
            Four lines. One partnership.
          </h2>
          <div ref={referGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {referServices.map((s, i) => {
              const Icon = s.icon
              return (
                <div key={i} className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300">
                  <div className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center mb-4" style={{ color: s.color }}>
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-black text-sm text-white mb-2 tracking-tight">{s.label}</h4>
                  <p className="text-xs text-white/50 leading-relaxed">{s.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">FAQ</p>
          <h2 className="text-center text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E] mb-12">
            Partner questions, answered.
          </h2>
          <div ref={faqGridRef} className="space-y-3">
            {faqs.map((f, i) => {
              const open = openFaq === i
              return (
                <div key={i} className="bg-white rounded-xl border border-[#E8E8E5] overflow-hidden">
                  <button
                    onClick={() => setOpenFaq(open ? null : i)}
                    className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left"
                    aria-expanded={open}
                  >
                    <span className="text-sm font-bold text-[#1A1A2E]">{f.q}</span>
                    <ChevronDown size={18} className={`flex-shrink-0 text-[#0057C2] transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
                  </button>
                  <div
                    className="grid transition-all duration-300 ease-out"
                    style={{ gridTemplateRows: open ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4 text-xs text-[#4A4A5E] leading-relaxed">{f.a}</p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Signup form */}
      <section id="become-a-partner" ref={formSectionRef} className="bg-white py-16 sm:py-20 px-6 scroll-mt-20">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Join The Programme</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Become a Partner</h2>
            <p className="text-sm text-[#4A4A5E] mt-4 max-w-lg mx-auto leading-relaxed">
              Tell us a bit about you and we'll set up your CRM access and partner agreement. It takes two minutes.
            </p>
            <a
              href={BROCHURE_URL}
              download
              className="inline-flex items-center gap-2 text-[#0057C2] text-xs font-bold tracking-wide mt-5 hover:text-[#003E8A] transition-colors"
            >
              <Download size={14} /> Prefer to read it first? Download the partner brochure
            </a>
          </div>
          <div ref={formRef} className="bg-[#F5F5F2] rounded-2xl p-8 sm:p-12 max-w-3xl mx-auto" style={{ borderTop: '4px solid #FFB547' }}>
            {submitted ? (
              <div className="text-center py-8">
                <CircleCheckBig size={56} className="text-[#0057C2] mx-auto mb-5" />
                <h2 className="text-3xl font-black tracking-tight text-[#1A1A2E] mb-3">You're All Set!</h2>
                <p className="text-sm text-[#4A4A5E] tracking-wide mb-8 leading-relaxed max-w-sm mx-auto">
                  Thanks for applying. We'll be in touch within one business day to set up your CRM access and partner agreement.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({ fullName: '', businessName: '', partnerType: '', email: '', phone: '', clientsRange: '', notes: '', gdpr: false })
                    setErrors({})
                  }}
                  className="bg-[#0057C2] text-white font-bold text-xs px-8 py-3 rounded-full tracking-wider hover:bg-[#003E8A] hover:scale-105 transition-all"
                >
                  Submit Another Application
                </button>
              </div>
            ) : (
              <>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input type="text" placeholder="Full name *" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} className={inputClass('fullName')} />
                    {errors.fullName && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.fullName}</p>}
                  </div>
                  <div>
                    <input type="text" placeholder="Business / firm name *" value={form.businessName} onChange={e => setForm({ ...form, businessName: e.target.value })} className={inputClass('businessName')} />
                    {errors.businessName && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.businessName}</p>}
                  </div>
                  <div>
                    <select value={form.partnerType} onChange={e => setForm({ ...form, partnerType: e.target.value })} className={inputClass('partnerType')}>
                      <option value="">Partner type *</option>
                      {partnerTypeOptions.map(t => <option key={t}>{t}</option>)}
                    </select>
                    {errors.partnerType && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.partnerType}</p>}
                  </div>
                  <select value={form.clientsRange} onChange={e => setForm({ ...form, clientsRange: e.target.value })} className={inputClass('clientsRange')}>
                    <option value="">Clients you could refer</option>
                    {clientRangeOptions.map(c => <option key={c}>{c}</option>)}
                  </select>
                  <div>
                    <input type="email" placeholder="Email address *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass('email')} />
                    {errors.email && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <input type="tel" placeholder="Phone number *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass('phone')} />
                    {errors.phone && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.phone}</p>}
                  </div>
                </div>
                <textarea
                  placeholder="Anything we should know? (optional)"
                  rows={4}
                  value={form.notes}
                  onChange={e => setForm({ ...form, notes: e.target.value })}
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 resize-none mt-4 text-[#1A1A2E]"
                />
                <div className="mt-4">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <div
                      onClick={() => setForm({ ...form, gdpr: !form.gdpr })}
                      className={`w-5 h-5 rounded border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all duration-200 ${form.gdpr ? 'bg-[#FFB547] border-[#FFB547]' : 'border-gray-300 bg-white'}`}
                    >
                      {form.gdpr && <CircleCheckBig size={12} className="text-[#1A1A2E]" />}
                    </div>
                    <p className="text-[10px] font-medium tracking-wide text-[#4A4A5E] leading-relaxed">
                      I agree to be contacted about the mybusinessdeals Partner Programme. View our{' '}
                      <a href="/privacy" className="text-[#0057C2] underline">Privacy Policy</a>. *
                    </p>
                  </label>
                  {errors.gdpr && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.gdpr}</p>}
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="group relative w-full text-white bg-[#0057C2] font-bold text-sm px-8 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-[1.02] active:scale-95 transition-transform duration-200 mt-6 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  <span className="relative z-10">{loading ? 'Sending…' : 'Become a Partner'}</span>
                  <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="absolute inset-0 bg-[#003E8A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                </button>
                <div className="flex items-center justify-center gap-2 mt-5 text-[#4A4A5E]">
                  <Lock size={12} />
                  <p className="text-[10px] font-bold uppercase tracking-widest text-center">No cost to join · No obligation · We'll be in touch within one business day</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Footer CTA band */}
      <section ref={ctaRef} className="bg-[#0057C2] py-16 lg:py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-white leading-tight">
            Your clients are already overpaying someone.<br className="hidden sm:block" /> Make it worth something to you.
          </h2>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-6">
            <button
              onClick={scrollToForm}
              className="group relative inline-flex items-center gap-2 text-[#0057C2] bg-white font-bold text-sm px-10 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
            >
              <span className="relative z-10">Become a Partner</span>
              <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
            <a
              href={BROCHURE_URL}
              download
              className="group relative inline-flex items-center gap-2 text-white bg-transparent border-2 border-white/50 font-bold text-sm px-10 py-4 rounded-full tracking-wider hover:bg-white/10 hover:border-white transition-colors duration-200"
            >
              <span>Download Brochure</span>
              <Download size={16} className="transition-transform duration-300 group-hover:-translate-y-0.5" />
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 mt-8 flex-wrap">
            <a href="tel:01614702343" className="flex items-center gap-2 text-white/80 hover:text-white text-xs font-bold tracking-wide transition-colors">
              <Phone size={13} /> 0161 470 2343
            </a>
            <a href="mailto:hello@mybusinessdeals.co.uk" className="flex items-center gap-2 text-white/80 hover:text-white text-xs font-bold tracking-wide transition-colors">
              <Mail size={13} /> hello@mybusinessdeals.co.uk
            </a>
          </div>
        </div>
      </section>
    </main>
  )
}