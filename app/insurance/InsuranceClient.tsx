'use client'

import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Users, Briefcase, Shield, Car, Building2, Globe, ArrowRight, CircleCheckBig, Lock } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import { 
  validateInsuranceForm, validatePhone, validateName, validateNumberRange, 
  restrictNameInput, restrictPhoneInput, restrictNumberInput,
  type ValidationErrors 
} from '../lib/validation'
import { INSURANCE_FAQS } from '../lib/faqs'
import { COVERS } from '../lib/covers'
import CrossSell from '../../components/CrossSell'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

// Rendered below AND passed to faqSchema(INSURANCE_FAQS) in page.tsx — the
// two must always match, so this page reads from the shared lib/faqs.ts
// rather than declaring its own copy.
const faqs = INSURANCE_FAQS

const covers = [
  { icon: Users, title: 'Public Liability', desc: 'Protect your business if a client or member of the public makes a claim against you. Essential for most businesses.' },
  { icon: Briefcase, title: "Employer's Liability", desc: 'If you have staff — even part-time or casual workers — this cover is a legal requirement. We\'ll make sure you\'re sorted.' },
  { icon: Shield, title: 'Professional Indemnity', desc: 'If you give advice or provide a professional service, this covers you if something goes wrong.' },
  { icon: Car, title: 'Fleet Insurance', desc: 'One policy for all your business vehicles. Simpler, usually cheaper, and way less admin.' },
  { icon: Building2, title: 'Property Insurance', desc: "Your premises, your kit, your stock. We'll find you a policy that covers what matters without the fluff." },
  { icon: Globe, title: 'Cyber Insurance', desc: 'Cyber threats are real — and growing. Don\'t wait until something goes wrong to get covered.' },
]

const businessTypes = ['Retail', 'Restaurant / Hospitality', 'Construction / Trades', 'IT / Technology', 'Healthcare / Medical', 'Professional Services', 'Manufacturing', 'Other']
const coverOptions = ['Public Liability', 'Employer\'s Liability', 'Professional Indemnity', 'Fleet Insurance', 'Property Insurance', 'Cyber Insurance', 'Not Sure — Help Me Choose']
const turnoverOptions = ['Under £100k', '£100k–£500k', '£500k–£1m', '£1m–£5m', '£5m+']

type InsuranceForm = {
  coverType: string
  insProvider: string
  renewalDate: string
  employees: string
  turnover: string
  businessName: string
  name: string
  phone: string
  businessType: string
}

export default function InsurancePage() {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)
  const coversTitleRef = useRef<HTMLHeadingElement>(null)
  const coversGridRef = useRef<HTMLDivElement>(null)
  const midSectionRef = useRef<HTMLElement>(null)
  const midInnerRef = useRef<HTMLDivElement>(null)
  const formSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const faqsTitleRef = useRef<HTMLHeadingElement>(null)
  const faqsListRef = useRef<HTMLDivElement>(null)

  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<InsuranceForm>({
    coverType: '',
    insProvider: '',
    renewalDate: '',
    employees: '',
    turnover: '',
    businessName: '',
    name: '',
    phone: '',
    businessType: '',
  })

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictNameInput(e.target.value)
    setForm(f => ({ ...f, name: value }))
    setTouched(t => ({ ...t, name: true }))
    if (!validateName(value)) {
      setErrors(e => ({ ...e, name: 'Please enter a valid name (letters only, at least 2 characters)' }))
    } else {
      setErrors(e => ({ ...e, name: '' }))
    }
  }

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictPhoneInput(e.target.value)
    if (value.length > 15) value = value.slice(0, 15)
    setForm(f => ({ ...f, phone: value }))
    setTouched(t => ({ ...t, phone: true }))
    if (!validatePhone(value)) {
      setErrors(e => ({ ...e, phone: 'Please enter a valid UK phone number' }))
    } else {
      setErrors(e => ({ ...e, phone: '' }))
    }
  }

  const handleEmployeesChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictNumberInput(e.target.value)
    setForm(f => ({ ...f, employees: value }))
    setTouched(t => ({ ...t, employees: true }))
    if (value && !validateNumberRange(value, 1, 10000)) {
      setErrors(e => ({ ...e, employees: 'Please enter a valid number of employees (1-10,000)' }))
    } else {
      setErrors(e => ({ ...e, employees: '' }))
    }
  }

  const handleSubmit = async () => {
    setTouched({
      name: true,
      phone: true,
      coverType: true,
      employees: true,
    })
    
    const validationErrors = validateInsuranceForm(form)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    
    if (!form.phone || !form.name) return
    setLoading(true)
    
    const ok = await submitLead({
      source: 'InsurancePage',
      coverType: form.coverType,
      insProvider: form.insProvider,
      renewalDate: form.renewalDate,
      employees: form.employees,
      turnover: form.turnover,
      businessName: form.businessName,
      name: form.name,
      phone: form.phone,
      businessType: form.businessType,
    })
    
    setLoading(false)
    if (ok) setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setTouched({})
    setForm({
      coverType: '',
      insProvider: '',
      renewalDate: '',
      employees: '',
      turnover: '',
      businessName: '',
      name: '',
      phone: '',
      businessType: '',
    })
  }

  useEffect(() => {
    const ctx1 = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(heroImgRef.current, { opacity: 0.9 }, { opacity: 1, duration: 1.2 })
        .fromTo(h1Ref.current, { y: 60, opacity: 0, clipPath: 'inset(100% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.8 }, '-=0.3')
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
        .fromTo(btnRef.current, { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.3')
    })
    const ctx2 = gsap.context(() => {
      gsap.fromTo(coversTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: coversTitleRef.current, start: 'top 85%' } })
      if (coversGridRef.current) {
        gsap.fromTo(coversGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: coversGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx3 = gsap.context(() => {
      gsap.fromTo(midInnerRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: midSectionRef.current, start: 'top 80%' } })
    })
    const ctx4 = gsap.context(() => {
      gsap.fromTo(formRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: formSectionRef.current, start: 'top 80%' } })
    })
    return () => { ctx1.revert(); ctx2.revert(); ctx3.revert(); ctx4.revert() }
  }, [])

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden">
      <section className="relative w-full min-h-[100vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <Image
          src="/hero.png"
          alt="UK business owner reviewing a business insurance policy"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div ref={heroImgRef}  />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pl-2 lg:pl-0">
          <p className="mb-3 text-[11px] sm:text-xs font-black uppercase tracking-[0.25em] text-[#FFB547]">Simple, sorted, fast.</p>
          <h1 ref={h1Ref} className="text-4xl lg:text-[5.5rem] font-black text-white lg:text-[#F0EDD5] leading-[0.95] mb-8 tracking-tighter">
            Compare Business<br />Insurance<br />Quotes
          </h1>
          <p ref={subRef} className="text-sm sm:text-base font-bold mb-8 text-[#dcdcdc] max-w-3xl tracking-wide leading-relaxed">
            Public liability, employer's liability, professional indemnity and more — all compared for you, so you get the right cover at the right price.
          </p>
          <button 
            ref={btnRef} 
            onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative bg-[#FFB547] text-[#1A1A2E] px-6 sm:px-8 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            <span className="relative z-10">Get My Insurance Quote</span>
            <span className="absolute inset-0 bg-[#e8a030] translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />
          </button>
        </div>
      </section>

      <section className="bg-[#E0ECFB] py-16 sm:py-20 max-w-[100%] mx-auto px-6 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Coverage</p>
            <h2 ref={coversTitleRef} className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">What Do You Need Covered?</h2>
            <p className="text-xs text-[#4A4A5E] tracking-wide mt-4 text-center max-w-md mx-auto">Every business is different. Pick the cover that fits yours — or let us recommend the right combo.</p>
          </div>
          <div ref={coversGridRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
            {covers.map((cover, i) => {
              const Icon = cover.icon
              return (
                <div key={i} className="group bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#0057C2] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <div className="w-10 h-10 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] text-[#0057C2]">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <h3 className="font-bold text-sm mb-3 tracking-tight text-[#1A1A2E]">{cover.title}</h3>
                  <p className="text-xs text-[#4A4A5E] leading-relaxed">{cover.desc}</p>
                  <button 
                    onClick={() => {
                      setForm(f => ({ ...f, coverType: cover.title }))
                      formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="mt-5 text-xs font-bold flex items-center gap-2 text-[#0057C2] group-hover:text-[#003E8A] transition-colors duration-200 tracking-wide"
                  >
                    Get Covered <ArrowRight size={13} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/*
        Cover-type index.

        The grid above is a form shortcut: its cards are buttons that scroll to
        the quote form, and two of them ("Fleet", "Property") have no page
        behind them. That left all eight /insurance/[cover]/ pages orphaned —
        present in the sitemap, linked from nowhere but each other. Search
        Console reported them as "Discovered - currently not indexed" with last
        crawled N/A: Google knew they existed and never spent crawl budget,
        because nothing on an indexed page pointed at them.

        These are real links, from the hub, to every cover page, driven by
        lib/covers.ts so the list can never drift out of sync with the routes.
      */}
      <section className="py-14 sm:py-16 bg-[#F5F5F2]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-center text-2xl sm:text-3xl font-black tracking-tight text-[#1A1A2E]">
            Every cover, explained
          </h2>
          <p className="text-xs text-[#4A4A5E] tracking-wide mt-3 mb-9 text-center max-w-md mx-auto">
            What each policy actually covers, what it typically costs, and who
            legally needs it.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {COVERS.map((c) => (
              <Link
                key={c.slug}
                href={`/insurance/${c.slug}/`}
                className="group block bg-white rounded-2xl p-6 border-l-4 border-[#0057C2] hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <h3 className="font-bold text-sm mb-2 tracking-tight text-[#1A1A2E]">
                  {c.name}
                </h3>
                <p className="text-xs text-[#4A4A5E] leading-relaxed mb-4">
                  {c.cardBlurb}
                </p>
                <span className="text-xs font-bold flex items-center gap-2 text-[#0057C2] group-hover:text-[#003E8A] transition-colors duration-200 tracking-wide">
                  Read the guide <ArrowRight size={13} aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section ref={midSectionRef} className="py-12 sm:py-14" style={{ borderTop: '4px solid #0057C2', borderBottom: '4px solid #0057C2' }}>
        <div ref={midInnerRef} className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-2xl sm:text-4xl md:text-5xl font-black tracking-tight mb-5 text-[#1A1A2E]">
            Not Sure What You Need?<br />Let's Figure It Out.
          </h2>
          <p className="text-xs text-[#4A4A5E] tracking-wide mb-8 max-w-sm mx-auto">Tell us a bit about your business and we'll point you in the right direction — no insurance jargon, we promise.</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-w-2xl mx-auto">
            {businessTypes.map((type, i) => (
              <button
                key={i}
                onClick={() => setForm(f => ({ ...f, businessType: type }))}
                className={`border-2 rounded-xl px-3 py-3 text-[10px] font-bold tracking-wide transition-all duration-200 ${form.businessType === type ? 'border-[#FFB547] bg-[#FFB547] text-[#1A1A2E]' : 'border-gray-200 hover:border-[#0057C2] hover:bg-[#0057C2] hover:text-white text-[#4A4A5E]'}`}
              >
                {type}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQs ───────────────────────────────────────────────────────────── */}
      <section className="bg-white py-16 sm:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Guide</p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Understanding Business Insurance</h2>
          </div>
          <div className="space-y-8 text-[#4A4A5E] text-sm leading-relaxed">
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Which covers are legally required?</h3>
              <p>Employers&rsquo; liability insurance is a legal requirement for almost any UK business with staff, and you can be fined for each day you operate without it. Public liability is not a legal requirement but is expected by most landlords, clients and contracts, and covers claims from members of the public injured or whose property is damaged because of your business. Professional indemnity is typically required by regulators or clients in advice-giving professions, but is not a general legal requirement.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">How cover limits are set</h3>
              <p>Public and employers&rsquo; liability policies are sold with a limit per claim — commonly £1 million, £2 million, £5 million or £10 million. The right limit depends on your contracts (many commercial clients specify a minimum limit before they will engage you) and the realistic worst-case cost of a claim in your sector. Buying a limit far above what your contracts require or your risk profile justifies is one of the most common ways businesses overpay.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">What affects your premium</h3>
              <p>Insurers price on your trade classification, claims history, turnover, number of employees, and the cover limits and excess you choose. A clean claims history and an accurate trade description usually bring the premium down; under-declaring turnover or activities can lead to a claim being reduced or refused later, so accuracy at quote stage matters more than a lower number.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">When to review your policy</h3>
              <p>Most business insurance runs on a 12-month term with automatic renewal unless you cancel. Renewal is the natural point to re-benchmark, but it is also worth reviewing mid-term if your turnover, headcount, premises or activities have changed significantly, since an outdated policy can leave you under-insured exactly when you need it most.</p>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-[#E5E5E0]">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Related reading</p>
            <div className="flex flex-col gap-3">
              <Link href="/blog/business-contents-insurance-cost" className="text-sm font-bold text-[#0057C2] hover:underline">
                How Much Does Business Contents Insurance Cost? →
              </Link>
              <Link href="/blog/business-insurance-guide" className="text-sm font-bold text-[#0057C2] hover:underline">
                Business Insurance in the UK: Cover, Cost and Claims Explained →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">FAQs</p>
            <h2 ref={faqsTitleRef} className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              Business Insurance, Answered
            </h2>
          </div>
          <div ref={faqsListRef} className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className={`bg-white rounded-2xl border-l-4 border-[#0057C2] overflow-hidden transition-all duration-300 ${openFaq === i ? 'shadow-md' : ''}`}>
                <button className="w-full text-left px-6 py-5 flex items-center justify-between gap-4" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <h4 className="font-bold text-sm text-[#1A1A2E]">{faq.q}</h4>
                  <span className={`text-2xl font-black text-[#0057C2] leading-none transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-sm text-[#4A4A5E] leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CrossSell exclude="/insurance" />

      <section ref={formSectionRef} className="py-16 lg:py-20">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-8 text-[#1A1A2E]">Get Your Free Insurance Quote</h2>
          <div ref={formRef} className="bg-[#F5F5F2] rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto text-left" style={{ borderTop: '4px solid #FFB547' }}>
            <p className="text-xs text-[#4A4A5E] text-center tracking-wide mb-8">Quick, simple, no obligation. Just the right cover, at a price that makes sense.</p>
      
            {submitted ? (
              <div className="text-center py-6">
                <CircleCheckBig size={48} className="text-[#0057C2] mx-auto mb-4" />
                <h3 className="text-2xl font-black tracking-tight text-[#1A1A2E] mb-2">We'll Be In Touch!</h3>
                <p className="text-xs text-[#4A4A5E] tracking-wide mb-4">Expect a call within 2 hours during business hours.</p>
                <button onClick={handleReset} className="text-xs text-[#0057C2] underline hover:no-underline">Get Another Quote →</button>
              </div>
            ) : (
              <div className="space-y-4">
                <div>
                  <select 
                    value={form.coverType} 
                    onChange={e => {
                      setForm({ ...form, coverType: e.target.value })
                      setTouched(t => ({ ...t, coverType: true }))
                    }}
                    onBlur={() => setTouched(t => ({ ...t, coverType: true }))}
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#4A4A5E] ${errors.coverType && touched.coverType ? 'border-red-500' : 'border-gray-200'}`}
                  >
                    <option value="">Cover type *</option>
                    {coverOptions.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                  {errors.coverType && touched.coverType && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.coverType}</p>
                  )}
                </div>
                
                <input 
                  type="text" 
                  placeholder="Current insurance provider" 
                  value={form.insProvider} 
                  onChange={e => setForm({ ...form, insProvider: e.target.value })} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E]" 
                />
                
                <input 
                  type="text" 
                  placeholder="Renewal date (e.g. Mar 2026)" 
                  value={form.renewalDate} 
                  onChange={e => setForm({ ...form, renewalDate: e.target.value })} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E]" 
                />
                
                <div>
                  <input 
                    type="text" 
                    placeholder="Number of employees" 
                    value={form.employees} 
                    onChange={handleEmployeesChange} 
                    onBlur={() => setTouched(t => ({ ...t, employees: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.employees && touched.employees ? 'border-red-500' : 'border-gray-200'}`} 
                  />
                  {errors.employees && touched.employees && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.employees}</p>
                  )}
                </div>
                
                <select 
                  value={form.turnover} 
                  onChange={e => setForm({ ...form, turnover: e.target.value })} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#4A4A5E]"
                >
                  <option value="">Approximate annual turnover</option>
                  {turnoverOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                
                <input 
                  type="text" 
                  placeholder="Business name" 
                  value={form.businessName} 
                  onChange={e => setForm({ ...form, businessName: e.target.value })} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E]" 
                />
                
                <div>
                  <input 
                    type="text" 
                    placeholder="Your name *" 
                    value={form.name} 
                    onChange={handleNameChange} 
                    onBlur={() => setTouched(t => ({ ...t, name: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.name && touched.name ? 'border-red-500' : 'border-gray-200'}`} 
                  />
                  {errors.name && touched.name && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>
                  )}
                </div>
                
                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone number *" 
                    value={form.phone} 
                    onChange={handlePhoneChange} 
                    onBlur={() => setTouched(t => ({ ...t, phone: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.phone && touched.phone ? 'border-red-500' : 'border-gray-200'}`} 
                  />
                  {errors.phone && touched.phone && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>
                  )}
                </div>
                
                <button 
                  onClick={handleSubmit} 
                  disabled={loading || !form.name || !form.phone || !!errors.name || !!errors.phone} 
                  className="group relative text-white bg-[#0057C2] font-bold text-sm px-8 sm:px-10 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200 w-full disabled:opacity-70"
                >
                  <span className="relative z-10">{loading ? 'Submitting…' : 'Get My Free Insurance Quote'}</span>
                  <span className="absolute inset-0 bg-[#003E8A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                </button>
              </div>
            )}
      
            <div className="flex items-center justify-center gap-2 mt-5 text-[#4A4A5E]">
              <Lock size={12} />
              <p className="text-[10px] font-bold uppercase tracking-widest">No spam, no pressure. Your details are safe with us.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}