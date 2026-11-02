// app/broadband/page.tsx
// Business Broadband Comparison Page — Brand Theme Only

'use client'

import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { 
  Wifi, FileText, CircleCheckBig, Lock, Paperclip, X, 
  Zap, Shield, Truck, Wallet, ArrowRight, Clock,
  CheckCircle, TrendingUp, Users, Award, 
  Sparkles, Star, BarChart3, Globe
} from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import { 
  validateName, validatePhone, validatePostcode, 
  validateNumberRange, formatPostcode, restrictNameInput, 
  restrictPhoneInput, restrictNumberInput,
  type ValidationErrors 
} from '../lib/validation'
import { BROADBAND_FAQS } from '../lib/faqs'
import CrossSell from '../../components/CrossSell'
import Link from 'next/link'

gsap.registerPlugin(ScrollTrigger)

// ─── Brand Colors ──────────────────────────────────────────────────────────────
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
  border: '#E8E8E5',
  font: "var(--font-dm-sans), system-ui, sans-serif",
}

// ─── Unique Broadband Benefits ──────────────────────────────────────────────
const benefits = [
  { icon: Zap, title: 'Lightning Speed', desc: 'Get the fastest business broadband with minimal latency and maximum uptime.' },
  { icon: Shield, title: 'Reliable Connection', desc: '99.9% uptime guaranteed with dedicated support for your business.' },
  { icon: TrendingUp, title: 'Scale With You', desc: 'Flexible packages that grow as your business grows. No lock-in contracts.' },
  { icon: Wallet, title: 'Save Money', desc: 'Compare 30+ providers and find the best deal for your business needs.' },
]

// ─── Pricing Tiers ────────────────────────────────────────────────────────────
// Indicative market bands only — mybusinessdeals is a broker/introducer, not
// an ISP, so these are not our own fixed prices or a guaranteed quote. Every
// figure below is prefixed "From" and the section carries a visible
// disclaimer, consistent with Terms §4 ("Quotes we provide are indicative
// until confirmed by the supplier"). Do not present these as fixed prices.
const pricingTiers = [
  { 
    name: 'Standard', 
    price: 'From £25',
    speed: 'Up to 100Mbps',
    features: ['Unlimited data', 'Free installation', 'UK support', '24/7 monitoring'],
    popular: false,
  },
  { 
    name: 'Business', 
    price: 'From £45',
    speed: 'Up to 500Mbps',
    features: ['Priority support', 'Free installation', 'Static IP included', 'SLA backed'],
    popular: true,
  },
  { 
    name: 'Enterprise', 
    price: 'From £89',
    speed: 'Up to 1Gbps',
    features: ['Dedicated account manager', '24/7 priority support', 'Custom solutions', 'Multi-site options'],
    popular: false,
  },
]

// ─── FAQ ──────────────────────────────────────────────────────────────────────
// Sourced from lib/faqs.ts so this visible accordion always matches the
// faqSchema(BROADBAND_FAQS) JSON-LD emitted by app/broadband/page.tsx.
const faqs = BROADBAND_FAQS

// ─── Broadband Form Types ─────────────────────────────────────────────────────
type BroadbandForm = {
  name: string
  phone: string
  businessName: string
  postcode: string
  currentProvider: string
  currentSpeed: string
  contractEndDate: string
  monthlySpend: string
  businessType: string
  notes: string
}

// ─── MAIN COMPONENT ──────────────────────────────────────────────────────────
export default function BroadbandPage() {
  // ─── Refs ──────────────────────────────────────────────────────────────────
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)
  const benefitsRef = useRef<HTMLDivElement>(null)
  const statsRef = useRef<HTMLDivElement>(null)
  const pricingRef = useRef<HTMLDivElement>(null)
  const faqsRef = useRef<HTMLDivElement>(null)
  const formSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  // ─── State ──────────────────────────────────────────────────────────────────
  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [billFile, setBillFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<BroadbandForm>({
    name: '',
    phone: '',
    businessName: '',
    postcode: '',
    currentProvider: '',
    currentSpeed: '',
    contractEndDate: '',
    monthlySpend: '',
    businessType: '',
    notes: '',
  })

  // ─── Handlers ───────────────────────────────────────────────────────────────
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
    if (value && !validateNumberRange(value, 1, 10000)) {
      setErrors(e => ({ ...e, monthlySpend: 'Please enter a valid amount between £1 and £10,000' }))
    } else {
      setErrors(e => ({ ...e, monthlySpend: '' }))
    }
  }

  // ─── Submit ─────────────────────────────────────────────────────────────────
  const handleSubmit = async () => {
    setTouched({
      name: true,
      phone: true,
      postcode: true,
    })
    
    const validationErrors: ValidationErrors = {}
    if (!validateName(form.name)) validationErrors.name = 'Please enter a valid name'
    if (!validatePhone(form.phone)) validationErrors.phone = 'Please enter a valid UK phone number'
    if (form.postcode && !validatePostcode(form.postcode)) validationErrors.postcode = 'Please enter a valid UK postcode'
    if (form.monthlySpend && !validateNumberRange(form.monthlySpend, 1, 10000)) {
      validationErrors.monthlySpend = 'Please enter a valid amount between £1 and £10,000'
    }
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    
    if (!form.phone || !form.name) return
    setLoading(true)

    const formData = new FormData()
    formData.append('source', 'BroadbandPage')
    formData.append('name', form.name)
    formData.append('phone', form.phone)
    formData.append('businessName', form.businessName)
    formData.append('postcode', form.postcode)
    formData.append('broadbandSupplier', form.currentProvider)
    formData.append('broadbandSpeed', form.currentSpeed)
    formData.append('broadbandContractEnd', form.contractEndDate)
    formData.append('broadbandMonthlySpend', form.monthlySpend)
    formData.append('businessType', form.businessType)
    formData.append('broadbandNotes', form.notes)
    if (billFile) formData.append('bill', billFile)

    try {
      const res = await fetch('/api/submit-lead.php', { method: 'POST', body: formData })
      if (res.ok) setSubmitted(true)
    } catch {
      const ok = await submitLead({
        source: 'BroadbandPage',
        name: form.name,
        phone: form.phone,
        businessName: form.businessName,
        postcode: form.postcode,
        broadbandSupplier: form.currentProvider,
        broadbandSpeed: form.currentSpeed,
        broadbandContractEnd: form.contractEndDate,
        broadbandMonthlySpend: form.monthlySpend,
        businessType: form.businessType,
        broadbandNotes: form.notes,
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
      name: '',
      phone: '',
      businessName: '',
      postcode: '',
      currentProvider: '',
      currentSpeed: '',
      contractEndDate: '',
      monthlySpend: '',
      businessType: '',
      notes: '',
    })
  }

  // ─── Animations ─────────────────────────────────────────────────────────────
  useEffect(() => {
    const ctx1 = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(heroImgRef.current, { opacity: 0.9 }, { opacity: 1, duration: 1.2 })
        .fromTo(h1Ref.current, { y: 60, opacity: 0, clipPath: 'inset(100% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.8 }, '-=0.3')
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
        .fromTo(btnRef.current, { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, ease: 'back.out(1.7)' }, '-=0.3')
    })
    const ctx2 = gsap.context(() => {
      if (benefitsRef.current) {
        gsap.fromTo(benefitsRef.current.children, 
          { y: 40, opacity: 0, scale: 0.95 }, 
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: benefitsRef.current, start: 'top 80%' } }
        )
      }
    })
    const ctx3 = gsap.context(() => {
      gsap.fromTo(statsRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: statsRef.current, start: 'top 85%' } })
    })
    const ctx4 = gsap.context(() => {
      if (pricingRef.current) {
        gsap.fromTo(pricingRef.current.children,
          { y: 50, opacity: 0, scale: 0.95 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: pricingRef.current, start: 'top 80%' } }
        )
      }
    })
    const ctx5 = gsap.context(() => {
      if (faqsRef.current) {
        gsap.fromTo(faqsRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: faqsRef.current, start: 'top 80%' } }
        )
      }
    })
    const ctx6 = gsap.context(() => {
      gsap.fromTo(formRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: formSectionRef.current, start: 'top 80%' } })
    })
    return () => { ctx1.revert(); ctx2.revert(); ctx3.revert(); ctx4.revert(); ctx5.revert(); ctx6.revert() }
  }, [])

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden" style={{ fontFamily: BRAND.font }}>

      {/* ─── Hero Section ────────────────────────────────────────────────────── */}
      <section className="relative w-full min-h-[100vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <Image
          src="/hero.png"
          alt="UK business owner reviewing a business broadband bill"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div ref={heroImgRef}  />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pl-2 lg:pl-0">
          <p className="mb-3 text-[11px] sm:text-xs font-black uppercase tracking-[0.25em] text-[#FFB547]">Supercharge your connection.</p>
          <h1 ref={h1Ref} className="text-4xl lg:text-[5.5rem] font-black text-[#F0EDD5] leading-[0.95] mb-5 tracking-tighter py-2">
            Compare Business Broadband<br />&amp; Leased Lines
          </h1>
          <p ref={subRef} className="text-sm sm:text-base font-bold mb-8 text-[#dcdcdc] max-w-3xl tracking-wide leading-relaxed">
            From fibre to leased lines — we compare 30+ providers to find you faster, more reliable broadband for less.
          </p>
          <div className="flex flex-wrap gap-3 sm:gap-4 items-center">
            <button 
              ref={btnRef} 
              onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative bg-[#0057C2] text-white px-6 sm:px-8 py-3 rounded-full font-bold text-xs sm:text-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
            >
              <span className="relative z-10">Get My Broadband Quote</span>
              <span className="absolute inset-0 bg-[#003E8A] translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── Benefits Grid ───────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 px-6 bg-[#E0ECFB]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Why Broadband?</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              Better Broadband.<br />Better Business.
            </h2>
          </div>
          <div ref={benefitsRef} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {benefits.map((benefit, i) => {
              const Icon = benefit.icon
              return (
                <div key={i} className="group bg-white rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg border-b-4 border-[#0057C2]">
                  <div className="w-12 h-12 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#0057C2] group-hover:text-white text-[#0057C2]">
                    <Icon size={22} strokeWidth={2} />
                  </div>
                  <h3 className="font-bold text-base text-[#1A1A2E] mb-2">{benefit.title}</h3>
                  <p className="text-sm text-[#4A4A5E] leading-relaxed">{benefit.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ─── Pricing Tiers ───────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 px-6 bg-[#F5F5F2]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Pricing</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              Plans That Fit<br />Your Business
            </h2>
            <p className="text-xs text-[#4A4A5E] mt-4 max-w-md mx-auto">
              Indicative market bands, not a fixed quote — your actual price depends on location, provider and requirements. We compare live options across 30+ providers for your exact address.
            </p>
          </div>
          <div ref={pricingRef} className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {pricingTiers.map((tier, i) => (
              <div 
                key={i} 
                className={`relative bg-white rounded-2xl p-6 sm:p-8 transition-all duration-300 hover:-translate-y-2 hover:shadow-lg border-l-4 ${
                  tier.popular ? 'border-[#FFB547] shadow-md' : 'border-[#0057C2]'
                }`}
              >
                {tier.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[#FFB547] text-[#1A1A2E] text-[10px] font-black uppercase tracking-widest px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}
                <div className="flex items-center gap-2 mb-4">
                  <Wifi className="h-5 w-5 text-[#0057C2]" />
                  <h3 className="font-black text-lg text-[#1A1A2E]">{tier.name}</h3>
                </div>
                <div className="mb-4">
                  <p className="text-3xl font-black text-[#0057C2]">{tier.price}</p>
                  <p className="text-sm font-bold text-[#4A4A5E]">/month</p>
                  <p className="text-xs text-[#4A4A5E] mt-1 font-semibold">{tier.speed}</p>
                </div>
                <ul className="space-y-2 mb-6">
                  {tier.features.map((feature, fi) => (
                    <li key={fi} className="flex items-center gap-2 text-sm text-[#4A4A5E]">
                      <CheckCircle className="h-4 w-4 text-[#0057C2] flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full font-bold text-sm py-3 rounded-full transition-all duration-200 hover:scale-105 active:scale-95 ${
                    tier.popular 
                      ? 'bg-[#FFB547] text-[#1A1A2E] hover:bg-[#E8A030]' 
                      : 'bg-[#0057C2] text-white hover:bg-[#003E8A]'
                  }`}
                >
                  Get This Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQs ───────────────────────────────────────────────────────────── */}
      <section className="py-16 sm:py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Guide</p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Understanding Business Broadband</h2>
          </div>
          <div className="space-y-8 text-[#4A4A5E] text-sm leading-relaxed">
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Contended vs. uncontended connections</h3>
              <p>Standard business broadband is contended, meaning the connection is shared with other users in your area &mdash; the advertised speed is an &ldquo;up to&rdquo; figure, and real-world speed can dip at peak times. A leased line is uncontended and dedicated entirely to your business, so the speed you&rsquo;re sold is the speed you get, at any time of day.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Service level agreements and fix times</h3>
              <p>A standard broadband contract is usually sold on a best-efforts basis, with no contractual guarantee on fix time if it goes down. Leased lines come with a service level agreement (SLA) specifying a guaranteed response and repair time, often with financial compensation if the provider misses it. If downtime would cost your business real money, the SLA is often worth more than a marginally cheaper price.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Installation timelines</h3>
              <p>Switching between providers on the same existing infrastructure typically takes two to four weeks. A new standard fibre installation is usually four to eight weeks. Leased lines take considerably longer — often 30 to 90 working days — because they frequently require new civil works to bring a dedicated line to your premises. If you have a hard deadline (an office move, a contract renewal), starting early matters more for broadband than almost any other utility.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">How much speed you actually need</h3>
              <p>Basic email, web browsing and card payments need relatively little bandwidth. Video conferencing, cloud backups, VoIP phone systems and hosting your own servers need considerably more — and upload speed, which is often overlooked, tends to matter more than download speed for these use cases. Sizing your connection to how the business actually works, rather than buying the fastest available package, is usually the better way to control cost.</p>
            </div>
          </div>
          <div className="mt-10 pt-8 border-t border-[#E5E5E0]">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Related reading</p>
            <div className="flex flex-col gap-3">
              <Link href="/blog/business-broadband-vs-leased-line" className="text-sm font-bold text-[#0057C2] hover:underline">
                Business Broadband vs Leased Line: Cost, Speed and Which You Need →
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">FAQs</p>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              Quick Answers
            </h2>
          </div>
          <div ref={faqsRef} className="space-y-3">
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

      <CrossSell exclude="/broadband" />

      {/* ─── Quote Form ────────────────────────────────────────────────────── */}
      <section ref={formSectionRef} className="py-16 lg:py-20 bg-[#F5F5F2]">
        <div className="max-w-6xl mx-auto px-4 lg:px-6 text-center">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-8 text-[#1A1A2E]">
            Get Your Free Broadband Quote
          </h2>
          <div ref={formRef} className="bg-[#E0ECFB] rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto text-left" style={{ borderTop: '4px solid #FFB547' }}>
            <p className="text-xs text-[#4A4A5E] text-center tracking-wide mb-8">Two minutes. No obligation. Potentially a much faster internet connection.</p>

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
                  <input 
                    type="text" 
                    placeholder="Your name *" 
                    value={form.name} 
                    onChange={handleNameChange} 
                    onBlur={() => setTouched(t => ({ ...t, name: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.name && touched.name ? 'border-red-500' : 'border-[#E0ECFB]'}`} 
                  />
                  {errors.name && touched.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                </div>

                <div>
                  <input 
                    type="tel" 
                    placeholder="Phone number *" 
                    value={form.phone} 
                    onChange={handlePhoneChange} 
                    onBlur={() => setTouched(t => ({ ...t, phone: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.phone && touched.phone ? 'border-red-500' : 'border-[#E0ECFB]'}`} 
                  />
                  {errors.phone && touched.phone && <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Business name" 
                    value={form.businessName} 
                    onChange={e => setForm(f => ({ ...f, businessName: e.target.value }))} 
                    className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E]" 
                  />
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Business postcode" 
                    value={form.postcode} 
                    onChange={handlePostcodeChange} 
                    onBlur={() => setTouched(t => ({ ...t, postcode: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.postcode && touched.postcode ? 'border-red-500' : 'border-[#E0ECFB]'}`} 
                  />
                  {errors.postcode && touched.postcode && <p className="text-[10px] text-red-500 mt-1">{errors.postcode}</p>}
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Current provider (e.g. BT, Virgin)" 
                    value={form.currentProvider} 
                    onChange={e => setForm(f => ({ ...f, currentProvider: e.target.value }))} 
                    className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E]" 
                  />
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Current speed (e.g. 100Mbps)" 
                    value={form.currentSpeed} 
                    onChange={e => setForm(f => ({ ...f, currentSpeed: e.target.value }))} 
                    className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E]" 
                  />
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Contract end date (e.g. Dec 2025)" 
                    value={form.contractEndDate} 
                    onChange={e => setForm(f => ({ ...f, contractEndDate: e.target.value }))} 
                    className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E]" 
                  />
                </div>

                <div>
                  <input 
                    type="text" 
                    placeholder="Monthly spend (£)" 
                    value={form.monthlySpend} 
                    onChange={handleMonthlySpendChange} 
                    onBlur={() => setTouched(t => ({ ...t, monthlySpend: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] ${errors.monthlySpend && touched.monthlySpend ? 'border-red-500' : 'border-[#E0ECFB]'}`} 
                  />
                  {errors.monthlySpend && touched.monthlySpend && <p className="text-[10px] text-red-500 mt-1">{errors.monthlySpend}</p>}
                </div>

                <div>
                  <select 
                    value={form.businessType} 
                    onChange={e => setForm(f => ({ ...f, businessType: e.target.value }))} 
                    className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#1A1A2E]"
                  >
                    <option value="">Business type (optional)</option>
                    <option value="Sole Trader">Sole Trader</option>
                    <option value="Partnership">Partnership</option>
                    <option value="Limited Company">Limited Company</option>
                    <option value="Charity">Charity</option>
                    <option value="Public Sector">Public Sector</option>
                  </select>
                </div>

                <div>
                  <textarea 
                    rows={3} 
                    placeholder="Additional requirements? (optional)" 
                    value={form.notes} 
                    onChange={e => setForm(f => ({ ...f, notes: e.target.value }))} 
                    className="w-full border-2 border-[#E0ECFB] rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-[#4A4A5E] text-[#1A1A2E] resize-none" 
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold tracking-wider text-[#1A1A2E] mb-2">
                    Upload Your Current Bill <span className="text-[#4A4A5E] font-normal">(optional)</span>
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
                        <p className="text-xs font-bold text-[#1A1A2E]">Click to upload your current bill</p>
                        <p className="text-[10px] text-[#4A4A5E]">PDF, JPG or PNG — max 10MB</p>
                      </div>
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleBillChange} className="hidden" />
                    </label>
                  )}
                </div>

                <button 
                  onClick={handleSubmit} 
                  disabled={loading || !form.name || !form.phone || !!errors.name || !!errors.phone} 
                  className="group relative text-white bg-[#0057C2] font-bold text-sm px-8 sm:px-10 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200 w-full disabled:opacity-70"
                >
                  <span className="relative z-10">{loading ? 'Submitting…' : 'Get My Free Broadband Quote'}</span>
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