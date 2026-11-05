// app/energy/page.tsx

'use client'

import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Zap, FileText, CircleCheckBig, Leaf, Lock, Paperclip, X } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import { 
  validateEnergyForm, validatePhone, validateName, validatePostcode, 
  validateNumberRange, formatPostcode, restrictNameInput, 
  restrictPhoneInput, restrictNumberInput, restrictDateInput,
  type ValidationErrors 
} from '../lib/validation'
import { ENERGY_FAQS } from '../lib/faqs'
import CrossSell from '../../components/CrossSell'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

const tabs = [
  { label: 'Gas', desc: 'We compare gas contracts from leading UK suppliers. Fixed rates, variable tariffs, and multi-year deals all in one place.' },
  { label: 'Electricity', desc: 'From standard tariffs to green energy options — find the electricity deal that fits your business and your budget.' },
  { label: 'Dual Fuel', desc: 'Bundle your gas and electricity with one supplier and make life a whole lot simpler. Often cheaper too.' },
]

const steps = [
  { number: '01', title: 'Get Your Quote', desc: 'Tell us a bit about your business and current energy setup. Takes two minutes.', icon: FileText },
  { number: '02', title: 'We Compare The Market', desc: 'We search 30+ suppliers and come back with your best options — no jargon, no fuss.', icon: Zap },
  { number: '03', title: 'We Handle The Switch', desc: "You pick your deal and we sort the paperwork. Your supply won't be interrupted — not even for a second.", icon: CircleCheckBig },
  { number: '04', title: 'Start Saving', desc: "Lower bills, done. We'll even remind you when your contract is up for renewal.", icon: Leaf },
]

// FAQ content lives in lib/faqs.ts and is shared with app/energy/page.tsx's
// faqSchema(ENERGY_FAQS) JSON-LD. Do not hardcode a separate array here —
// Google requires FAQPage markup to match what's visibly rendered, and a
// local copy will silently drift from the schema the moment either is edited.
const faqs = ENERGY_FAQS

type EnergyForm = {
  energyType: string
  currentSupplier: string
  contractEndDate: string
  monthlySpend: string
  postcode: string
  name: string
  phone: string
}

export default function EnergyPage() {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)
  const tabsTitleRef = useRef<HTMLHeadingElement>(null)
  const tabsGridRef = useRef<HTMLDivElement>(null)
  const calcSectionRef = useRef<HTMLElement>(null)
  const calcRef = useRef<HTMLDivElement>(null)
  const stepsTitleRef = useRef<HTMLHeadingElement>(null)
  const stepsGridRef = useRef<HTMLDivElement>(null)
  const faqsTitleRef = useRef<HTMLHeadingElement>(null)
  const faqsListRef = useRef<HTMLDivElement>(null)
  const formSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  const [activeTab, setActiveTab] = useState(0)
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [billFile, setBillFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<EnergyForm>({
    energyType: '',
    currentSupplier: '',
    contractEndDate: '',
    monthlySpend: '',
    postcode: '',
    name: '',
    phone: '',
  })

  const handleBillChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const validTypes = ['application/pdf', 'image/jpeg', 'image/png']
      const maxSize = 10 * 1024 * 1024
      if (validTypes.includes(file.type) && file.size <= maxSize) {
        setBillFile(file)
      } else {
        alert('Please upload a PDF, JPG, or PNG file under 10MB')
      }
    }
  }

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

  const handlePostcodeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, '')
    const formatted = formatPostcode(value)
    setForm(f => ({ ...f, postcode: formatted }))
    setTouched(t => ({ ...t, postcode: true }))
    if (formatted && !validatePostcode(formatted)) {
      setErrors(e => ({ ...e, postcode: 'Please enter a valid UK postcode' }))
    } else {
      setErrors(e => ({ ...e, postcode: '' }))
    }
  }

  const handleMonthlySpendChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictNumberInput(e.target.value)
    setForm(f => ({ ...f, monthlySpend: value }))
    setTouched(t => ({ ...t, monthlySpend: true }))
    if (value && !validateNumberRange(value, 1, 100000)) {
      setErrors(e => ({ ...e, monthlySpend: 'Please enter a valid amount between £1 and £100,000' }))
    } else {
      setErrors(e => ({ ...e, monthlySpend: '' }))
    }
  }

  const handleContractEndDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictDateInput(e.target.value)
    if (value.length === 2 && !value.includes('/')) {
      value = value + '/'
    }
    setForm(f => ({ ...f, contractEndDate: value }))
  }

  const handleSubmit = async () => {
    setTouched({
      name: true,
      phone: true,
      energyType: true,
      monthlySpend: true,
      postcode: true,
    })
    
    const validationErrors = validateEnergyForm(form)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    
    if (!form.phone || !form.name) return
    setLoading(true)

    const formData = new FormData()
    formData.append('source', 'EnergyPage')
    formData.append('energyType', form.energyType)
    formData.append('currentSupplier', form.currentSupplier)
    formData.append('contractEndDate', form.contractEndDate)
    formData.append('monthlySpend', form.monthlySpend)
    formData.append('postcode', form.postcode)
    formData.append('name', form.name)
    formData.append('phone', form.phone)
    if (billFile) formData.append('bill', billFile)

    try {
      const res = await fetch('/api/submit-lead.php', { method: 'POST', body: formData })
      if (res.ok) setSubmitted(true)
    } catch {
      const ok = await submitLead({
        source: 'EnergyPage',
        energyType: form.energyType,
        currentSupplier: form.currentSupplier,
        contractEndDate: form.contractEndDate,
        monthlySpend: form.monthlySpend,
        postcode: form.postcode,
        name: form.name,
        phone: form.phone,
      })
      if (ok) setSubmitted(true)
    }
    setLoading(false)
  }

  const handleReset = () => {
    setSubmitted(false)
    setErrors({})
    setTouched({})
    setBillFile(null)
    setForm({
      energyType: '',
      currentSupplier: '',
      contractEndDate: '',
      monthlySpend: '',
      postcode: '',
      name: '',
      phone: '',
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
      gsap.fromTo(tabsTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: tabsTitleRef.current, start: 'top 85%' } })
      if (tabsGridRef.current) {
        gsap.fromTo(tabsGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: tabsGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx3 = gsap.context(() => {
      gsap.fromTo(calcRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: calcSectionRef.current, start: 'top 80%' } })
    })
    const isMobile = window.matchMedia('(max-width: 768px)').matches
    const ctx4 = gsap.context(() => {
      gsap.fromTo(stepsTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: stepsTitleRef.current, start: 'top 85%' } })
      if (stepsGridRef.current) {
        gsap.fromTo(stepsGridRef.current.children,
          { x: isMobile ? 0 : -40, y: isMobile ? 50 : 0, opacity: 0 },
          { x: 0, y: 0, opacity: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: stepsGridRef.current, start: 'top 80%' } }
        )
      }
    })
    const ctx5 = gsap.context(() => {
      gsap.fromTo(faqsTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: faqsTitleRef.current, start: 'top 85%' } })
      if (faqsListRef.current) {
        gsap.fromTo(faqsListRef.current.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: faqsListRef.current, start: 'top 80%' } })
      }
    })
    const ctx6 = gsap.context(() => {
      gsap.fromTo(formRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: formSectionRef.current, start: 'top 80%' } })
    })
    return () => { ctx1.revert(); ctx2.revert(); ctx3.revert(); ctx4.revert(); ctx5.revert(); ctx6.revert() }
  }, [])

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden">
      <section className="relative w-full min-h-[100vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <Image
          src="/hero.png"
          alt="UK business owner reviewing an energy bill to compare business gas and electricity rates"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div ref={heroImgRef}  />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pl-2 lg:pl-0">
          <p className="mb-3 text-[11px] sm:text-xs font-black uppercase tracking-[0.25em] text-[#FFB547]">Every Bill. Beaten.</p>
          <h1 ref={h1Ref} className="text-4xl lg:text-[5.5rem] font-black text-[#F0EDD5] leading-[0.95] mb-5 tracking-tighter py-2">
            Compare Business<br />Energy Rates
          </h1>
          <p ref={subRef} className="text-sm sm:text-base font-bold mb-8 text-[#dcdcdc] max-w-3xl tracking-wide leading-relaxed">
            We compare 30+ suppliers to find you the best business energy rates — switching is easier than you think.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
            <button 
              ref={btnRef} 
              onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-[#FFB547] text-[#1A1A2E] px-6 sm:px-8 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
            >
              <span className="relative z-10">Get My Energy Quote</span>
              <span className="absolute inset-0 bg-[#e8a030] translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />
            </button>
            <Link
              href="/energy/instant-quote/"
              className="rounded-full border-2 border-white/60 px-6 sm:px-8 py-[10px] font-bold text-xs sm:text-sm tracking-wider text-white transition-colors hover:bg-white hover:text-[#1A1A2E]"
            >
              See Live Prices Now →
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Coverage</p>
            <h2 ref={tabsTitleRef} className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">What We Compare</h2>
          </div>
          <div className="flex gap-2 justify-center mb-8 flex-wrap">
            {tabs.map((tab, i) => (
              <button key={i} onClick={() => setActiveTab(i)} className={`px-5 py-2.5 rounded-full font-bold text-xs tracking-wider transition-all duration-200 ${activeTab === i ? 'bg-[#0057C2] text-white scale-105' : 'bg-white text-[#4A4A5E] hover:bg-[#F5F5F2]'}`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div ref={tabsGridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {tabs.map((tab, i) => (
              <div key={i} onClick={() => setActiveTab(i)} className={`group relative rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-1 cursor-pointer ${activeTab === i ? 'bg-[#0057C2] shadow-md' : 'bg-white border border-[#E0ECFB]'}`}>
                <h4 className={`font-bold text-sm mb-2 tracking-tight ${activeTab === i ? 'text-white' : 'text-[#1A1A2E]'}`}>{tab.label}</h4>
                <p className={`text-xs leading-relaxed ${activeTab === i ? 'text-white/80' : 'text-[#4A4A5E]'}`}>{tab.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-6 lg:px-6" style={{ borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-7xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Process</p>
            <h2 ref={stepsTitleRef} className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">How Switching Works</h2>
          </div>
          <div ref={stepsGridRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 sm:gap-10">
            {steps.map((step, i) => {
              const Icon = step.icon
              return (
                <div key={i} className="group relative bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#FFB547] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <span className="block text-6xl sm:text-7xl font-black text-[#0057C2] leading-none mb-4 select-none">{step.number}</span>
                  <div className="w-10 h-10 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] text-[#0057C2]">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-bold text-sm mb-3 tracking-tight text-[#1A1A2E]">{step.title}</h4>
                  <p className="text-xs text-[#4A4A5E] leading-relaxed">{step.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 px-6 lg:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Guide</p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Understanding Business Energy Contracts</h2>
          </div>
          <div className="space-y-8 text-[#4A4A5E] text-sm leading-relaxed">
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Fixed vs. variable rates</h3>
              <p>A fixed-rate contract locks in your unit price and standing charge for the length of the term, usually one to five years — your bill moves with your usage, not the wholesale market. A variable or deemed rate moves with the market and can rise sharply with little warning. Most businesses on a fixed contract that has lapsed are moved onto a variable or deemed rate automatically, which is usually the most expensive option a supplier offers.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Deemed and out-of-contract rates</h3>
              <p>If you move into new premises without agreeing a contract, or let an existing one expire without renewing, your supplier will put you on a deemed or out-of-contract rate. These are set by the supplier rather than negotiated, and are typically 30&ndash;80% more expensive than a rate you would get by comparing the market. Checking whether you are on one of these rates is often the single biggest saving available to a business that has not switched recently.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Half-hourly vs. non-half-hourly meters</h3>
              <p>Businesses with higher consumption (broadly, a maximum demand above 100kW) are usually on a half-hourly (HH) meter, which records usage every 30 minutes and is billed on time-of-use rates. Most smaller businesses are on non-half-hourly (NHH) meters, billed on a single unit rate. Your meter type affects which suppliers and tariffs are available to you, and it is one of the details we check before benchmarking your rate.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">When to start comparing</h3>
              <p>Ofgem allows business energy contracts to be compared and switched from up to six months before the current contract ends, without triggering early termination charges. Leaving it later than that limits your options, since some suppliers will not quote on a contract with less than a few weeks left to run. We track your renewal date and flag it in good time so you are comparing from a position of choice, not urgency.</p>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-[#E5E5E0]">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Related reading</p>
            <div className="flex flex-col sm:flex-row gap-3">
              <Link href="/blog/business-energy-rates" className="text-sm font-bold text-[#0057C2] hover:underline">
                Business Energy Rates 2026: What UK Businesses Are Paying Per kWh →
              </Link>
              <Link href="/blog/when-can-you-switch-business-energy-supplier" className="text-sm font-bold text-[#0057C2] hover:underline">
                When Can You Switch Business Energy Supplier? →
              </Link>
              <Link href="/blog/how-to-switch-business-energy-supplier" className="text-sm font-bold text-[#0057C2] hover:underline">
                How to Switch Business Energy Supplier: Step-by-Step →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6 lg:px-6">
        <div className="max-w-4xl mx-auto">
          <div className="mb-12 sm:mb-16">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">FAQs</p>
            <h2 ref={faqsTitleRef} className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Got Questions?</h2>
          </div>
          <div ref={faqsListRef} className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className={`bg-white rounded-2xl border-l-4 border-[#0057C2] overflow-hidden transition-all duration-300 ${openFaq === i ? 'shadow-md' : ''}`}>
                <button className="w-full text-left px-6 py-5 flex items-center justify-between gap-4" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <h4 className="font-bold text-sm tracking-tight text-[#1A1A2E]">{faq.q}</h4>
                  <span className={`text-2xl font-black text-[#0057C2] leading-none transition-transform duration-300 shrink-0 ${openFaq === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                {openFaq === i && (
                  <div className="px-6 pb-5">
                    <p className="text-xs text-[#4A4A5E] leading-relaxed">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <CrossSell exclude="/energy" />

      <section ref={formSectionRef} className="py-16 lg:py-20 bg-[#F5F5F2]">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-8 text-[#1A1A2E]">Get Your Free Energy Quote</h2>
          <div ref={formRef} className="bg-[#E0ECFB] rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto text-left" style={{ borderTop: '4px solid #FFB547' }}>
            <p className="text-xs text-[#4A4A5E] text-center tracking-wide mb-8">Two minutes. No obligation. Potentially a lot of money saved.</p>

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
                  <select value={form.energyType} onChange={e => setForm({ ...form, energyType: e.target.value })} className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#1A1A2E]">
                    <option value="">Energy type *</option>
                    <option>Gas</option>
                    <option>Electricity</option>
                    <option>Both (Dual Fuel)</option>
                  </select>
                </div>

                <input type="text" placeholder="Current supplier (e.g. British Gas)" value={form.currentSupplier} onChange={e => setForm({ ...form, currentSupplier: e.target.value })} className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E]" />

                <input type="text" placeholder="Contract end date (e.g. Dec 2025 or MM/YYYY)" value={form.contractEndDate} onChange={handleContractEndDateChange} className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E]" />

                <div>
                  <input type="text" placeholder="Estimated monthly spend (£)" value={form.monthlySpend} onChange={handleMonthlySpendChange} onBlur={() => setTouched(t => ({ ...t, monthlySpend: true }))} className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.monthlySpend && touched.monthlySpend ? 'border-red-500' : 'border-[#E0ECFB]'}`} />
                  {errors.monthlySpend && touched.monthlySpend && <p className="text-[10px] text-red-500 mt-1">{errors.monthlySpend}</p>}
                </div>

                <div>
                  <input type="text" placeholder="Business postcode" value={form.postcode} onChange={handlePostcodeChange} onBlur={() => setTouched(t => ({ ...t, postcode: true }))} className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.postcode && touched.postcode ? 'border-red-500' : 'border-[#E0ECFB]'}`} />
                  {errors.postcode && touched.postcode && <p className="text-[10px] text-red-500 mt-1">{errors.postcode}</p>}
                </div>

                <div>
                  <input type="text" placeholder="Your name *" value={form.name} onChange={handleNameChange} onBlur={() => setTouched(t => ({ ...t, name: true }))} className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.name && touched.name ? 'border-red-500' : 'border-[#E0ECFB]'}`} />
                  {errors.name && touched.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <input type="tel" placeholder="Phone number *" value={form.phone} onChange={handlePhoneChange} onBlur={() => setTouched(t => ({ ...t, phone: true }))} className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.phone && touched.phone ? 'border-red-500' : 'border-[#E0ECFB]'}`} />
                  {errors.phone && touched.phone && <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-[#1A1A2E] mb-2">
                    Upload Your Latest Bill <span className="text-[#4A4A5E] font-normal">(optional — helps us find a better deal)</span>
                  </label>
                  {billFile ? (
                    <div className="flex items-center gap-3 bg-white border-2 border-[#0057C2] rounded-xl px-4 py-3">
                      <Paperclip size={14} className="text-[#0057C2] shrink-0" />
                      <span className="text-xs font-medium text-[#1A1A2E] flex-1 truncate">{billFile.name}</span>
                      <button type="button" onClick={() => setBillFile(null)} className="text-[#4A4A5E] hover:text-red-500 transition-colors">
                        <X size={14} />
                      </button>
                    </div>
                  ) : (
                    <label className="flex items-center gap-3 bg-white border-2 border-dashed border-[#0057C2]/40 rounded-xl px-4 py-4 cursor-pointer hover:border-[#0057C2] transition-colors group">
                      <div className="w-8 h-8 rounded-lg bg-[#E0ECFB] flex items-center justify-center text-[#0057C2] group-hover:bg-[#0057C2] group-hover:text-white transition-colors shrink-0">
                        <Paperclip size={14} />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#1A1A2E]">Click to upload your energy bill</p>
                        <p className="text-[10px] text-[#4A4A5E]">PDF, JPG or PNG — max 10MB</p>
                      </div>
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleBillChange} className="hidden" />
                    </label>
                  )}
                </div>

                <button onClick={handleSubmit} disabled={loading || !form.name || !form.phone || !!errors.name || !!errors.phone} className="group relative text-white bg-[#0057C2] font-bold text-sm px-8 sm:px-10 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200 w-full disabled:opacity-70">
                  <span className="relative z-10">{loading ? 'Submitting…' : 'Get My Free Energy Quote'}</span>
                  <span className="absolute inset-0 bg-[#003E8A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 mt-5 text-[#4A4A5E]">
              <Lock size={12} />
              <p className="text-[10px] font-bold uppercase tracking-widest">Your details are safe with us. We'll never share them.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}