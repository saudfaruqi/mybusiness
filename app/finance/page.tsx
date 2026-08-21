'use client'

import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CircleCheckBig, Lock } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import { 
  validateFinanceForm, validatePhone, validateName, 
  restrictNameInput, restrictPhoneInput,
  type ValidationErrors 
} from '../lib/validation'

gsap.registerPlugin(ScrollTrigger)

const financeProducts = [
  {
    badge: 'Most Popular',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
        <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
      </svg>
    ),
    title: 'Business Loans',
    description: "Need funds to grow? We compare business loans from a wide range of lenders — so you get the best rate without the runaround.",
  },
  {
    badge: null,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M16 7h6v6" /><path d="m22 7-8.5 8.5-5-5L2 17" />
      </svg>
    ),
    title: 'Invoice Finance',
    description: "Waiting on invoices is painful. Invoice finance turns outstanding payments into working capital — fast.",
  },
  {
    badge: null,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
        <path d="M12 22V12" /><polyline points="3.29 7 12 12 20.71 7" />
      </svg>
    ),
    title: 'Asset Finance',
    description: "Need new equipment or vehicles? Spread the cost with asset finance that works around your cash flow.",
  },
  {
    badge: 'Fast Decision',
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <rect width="20" height="14" x="2" y="5" rx="2" /><line x1="2" x2="22" y1="10" y2="10" />
      </svg>
    ),
    title: 'Merchant Cash Advance',
    description: "If you take card payments, a merchant cash advance can give you a quick, flexible funding boost.",
  },
  {
    badge: null,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
        <path d="M9 12a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.4 22.4 0 0 1-4 2z" />
      </svg>
    ),
    title: 'Start-Up Finance',
    description: "Just getting started? We work with lenders who back early-stage businesses — even without a long trading history.",
  },
]

const tradingOptions = ['Under 1 year', '1–2 years', '2–5 years', '5+ years']
const amountOptions = ['Under £10k', '£10k–£50k', '£50k–£250k', '£250k+']
const typeOptions = ['Business Loan', 'Invoice Finance', 'Asset Finance', 'Merchant Cash Advance', 'Start-Up Finance', 'Not Sure — Help Me Choose']

const ArrowRight = ({ size = 13 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transition-transform duration-300 group-hover:translate-x-1.5">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
)

type FinanceForm = {
  financeType: string
  amount: string
  tradingHistory: string
  businessName: string
  name: string
  phone: string
}

export default function FinancePage() {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)
  const productsTitleRef = useRef<HTMLHeadingElement>(null)
  const productsGridRef = useRef<HTMLDivElement>(null)
  const eligibilitySectionRef = useRef<HTMLElement>(null)
  const eligibilityInnerRef = useRef<HTMLDivElement>(null)
  const formSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  const [step, setStep] = useState(0)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<FinanceForm>({
    financeType: '',
    amount: '',
    tradingHistory: '',
    businessName: '',
    name: '',
    phone: '',
  })

  const handleTradingSelect = (option: string) => {
    setForm(f => ({ ...f, tradingHistory: option }))
    setStep(1)
  }

  const handleAmountSelect = (option: string) => {
    setForm(f => ({ ...f, amount: option }))
    setStep(2)
  }

  const handleTypeSelect = (option: string) => {
    setForm(f => ({ ...f, financeType: option }))
    setStep(3)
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

  const handleSubmit = async () => {
    setTouched({
      name: true,
      phone: true,
      businessName: true,
    })
    
    const validationErrors = validateFinanceForm(form)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    
    if (!form.phone || !form.name) return
    setLoading(true)
    
    const ok = await submitLead({
      source: 'FinancePage',
      financeType: form.financeType,
      amount: form.amount,
      tradingHistory: form.tradingHistory,
      businessName: form.businessName,
      name: form.name,
      phone: form.phone,
    })
    
    setLoading(false)
    if (ok) {
      setSubmitted(true)
      setForm({
        financeType: '',
        amount: '',
        tradingHistory: '',
        businessName: '',
        name: '',
        phone: '',
      })
    }
  }

  const handleReset = () => {
    setStep(0)
    setSubmitted(false)
    setErrors({})
    setTouched({})
    setForm({
      financeType: '',
      amount: '',
      tradingHistory: '',
      businessName: '',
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
      gsap.fromTo(productsTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: productsTitleRef.current, start: 'top 85%' } })
      if (productsGridRef.current) {
        gsap.fromTo(productsGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: productsGridRef.current, start: 'top 80%' } })
      }
    })

    const ctx3 = gsap.context(() => {
      gsap.fromTo(eligibilityInnerRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: eligibilitySectionRef.current, start: 'top 80%' } })
    })

    const ctx4 = gsap.context(() => {
      gsap.fromTo(formRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: formSectionRef.current, start: 'top 80%' } })
    })

    return () => { ctx1.revert(); ctx2.revert(); ctx3.revert(); ctx4.revert() }
  }, [])

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden">
      <section className="relative w-full min-h-[100vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <img src="/hero.png" alt="Business finance hero" className="absolute inset-0 w-full h-full object-cover" />
        <div ref={heroImgRef}  />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pt-24 pb-12">
          <h1 ref={h1Ref} className="text-4xl lg:text-[5.5rem] py-2 font-black text-[#F0EDD5] leading-[0.9] mb-8 tracking-tighter">
            Business Finance.<br />Fast, Fair, And<br />
            <span className="relative">
              Actually Helpful.
              <span className="absolute -bottom-1 left-0 w-full h-[4px] bg-[#FFB547]" />
            </span>
          </h1>
          <p ref={subRef} className="text-sm sm:text-base font-bold mb-8 text-[#dcdcdc] max-w-3xl tracking-wide leading-relaxed">
            From business loans to invoice finance — we connect you with the right lender for your situation, not just the first one we find.
          </p>
          <button 
            ref={btnRef}
            onClick={() => eligibilitySectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative bg-[#FFB547] text-[#1A1A2E] px-8 py-4 rounded-full font-bold text-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            <span className="relative z-10">Check Your Eligibility →</span>
            <span className="absolute inset-0 bg-[#e8a030] translate-y-full group-hover:translate-y-0 transition-transform duration-300 rounded-full" />
          </button>
        </div>
      </section>

      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6 lg:px-6">
        <div className="max-w-6xl mx-auto mb-12 sm:mb-16 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Products</p>
          <h2 ref={productsTitleRef} className="text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">What Are You Looking For?</h2>
        </div>
        <div ref={productsGridRef} className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[320px]">
          {financeProducts.map((item, index) => {
            const layouts = ["md:col-span-5", "md:col-span-7", "md:col-span-4", "md:col-span-4", "md:col-span-4"]
            return (
              <div key={item.title} className={`group relative overflow-hidden rounded-[32px] border border-white/50 bg-white/70 backdrop-blur-xl lg:px-7 px-8 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.05)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_30px_80px_rgba(0,87,194,0.18)] ${layouts[index]}`}>
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition duration-700">
                  <div className="absolute top-0 right-0 w-64 h-64 bg-[#FFB547]/10 blur-3xl rounded-full" />
                </div>
                <div className="absolute bottom-2 right-5 text-[90px] leading-none font-black text-[#0057C2]/5 select-none">0{index + 1}</div>
                <div className="relative z-10 flex items-start justify-between">
                  <div className="w-16 h-16 rounded-2xl bg-[#0057C2] text-white flex items-center justify-center shadow-lg shadow-[#0057C2]/20 transition-all duration-300 group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E]">
                    {item.icon}
                  </div>
                  {item.badge && (
                    <span className="rounded-full bg-[#0057C2] px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-white">{item.badge}</span>
                  )}
                </div>
                <div className="relative z-10 mt-6">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#1A1A2E] leading-tight">{item.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-[#4A4A5E] max-w-md">{item.description}</p>
                </div>
                <div className="absolute bottom-2 left-7 right-7 z-10 flex items-center justify-between">
                  <button 
                    onClick={() => {
                      setForm(f => ({ ...f, financeType: item.title }))
                      eligibilitySectionRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0057C2] transition-all duration-300 group-hover:gap-3"
                  >
                    Find Out More <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section ref={eligibilitySectionRef} className="py-16 sm:py-20 px-6" style={{ borderTop: '4px solid #0057C2', borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-2xl mx-auto">
          <div ref={eligibilityInnerRef} className="bg-[#E0ECFB] rounded-2xl p-8 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Soft Check Only — No Credit Impact</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-center mb-2 text-[#1A1A2E]">Find Out What You<br />Could Be Eligible For</h2>
            <p className="text-xs text-[#4A4A5E] tracking-wide text-center mb-10">Answer three quick questions. No commitment, no credit check.</p>
            <div className="flex gap-2 mb-8">
              {[0, 1, 2].map((i) => (
                <div key={i} className={`h-1 flex-1 rounded-full transition-all duration-500 ${i < step ? 'bg-[#0057C2]' : i === step ? 'bg-[#0057C2]' : 'bg-white'}`} />
              ))}
            </div>

            {step === 0 && (
              <>
                <h3 className="font-bold text-sm mb-6 tracking-tight text-[#1A1A2E] text-center">How long have you been trading?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {tradingOptions.map((option) => (
                    <button key={option} onClick={() => handleTradingSelect(option)} className="border-2 border-white hover:border-[#0057C2] hover:bg-[#0057C2] rounded-xl px-4 py-4 text-xs font-bold tracking-wide text-[#4A4A5E] hover:text-white transition-all duration-200 text-center bg-white">
                      {option}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-[#4A4A5E] uppercase text-center mt-6 tracking-widest">Question 1 of 3</p>
              </>
            )}

            {step === 1 && (
              <>
                <h3 className="font-bold text-sm mb-6 tracking-tight text-[#1A1A2E] text-center">How much finance do you need?</h3>
                <div className="grid grid-cols-2 gap-3">
                  {amountOptions.map((option) => (
                    <button key={option} onClick={() => handleAmountSelect(option)} className="border-2 border-white hover:border-[#0057C2] hover:bg-[#0057C2] rounded-xl px-4 py-4 text-xs font-bold tracking-wide text-[#4A4A5E] hover:text-white transition-all duration-200 text-center bg-white">
                      {option}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-[#4A4A5E] uppercase text-center mt-6 tracking-widest">Question 2 of 3</p>
              </>
            )}

            {step === 2 && (
              <>
                <h3 className="font-bold text-sm mb-6 tracking-tight text-[#1A1A2E] text-center">What type of finance are you looking for?</h3>
                <div className="grid grid-cols-1 gap-3">
                  {typeOptions.map((option) => (
                    <button key={option} onClick={() => handleTypeSelect(option)} className={`border-2 rounded-xl px-4 py-4 text-xs font-bold tracking-wide transition-all duration-200 text-left ${form.financeType === option ? 'border-[#0057C2] bg-[#0057C2] text-white' : 'border-white bg-white text-[#4A4A5E] hover:border-[#0057C2] hover:bg-[#0057C2] hover:text-white'}`}>
                      {option}
                    </button>
                  ))}
                </div>
                <p className="text-[10px] text-[#4A4A5E] uppercase text-center mt-6 tracking-widest">Question 3 of 3</p>
              </>
            )}

            {step === 3 && (
              <>
                {submitted ? (
                  <div className="text-center py-6">
                    <CircleCheckBig size={48} className="text-[#0057C2] mx-auto mb-4" />
                    <h3 className="text-xl font-black tracking-tight text-[#1A1A2E] mb-2">We'll Be In Touch!</h3>
                    <p className="text-xs text-[#4A4A5E] mb-4">Expect a call within 2 hours during business hours.</p>
                    <button onClick={handleReset} className="text-xs text-[#0057C2] underline hover:no-underline">
                      Start Over →
                    </button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-bold text-sm mb-6 tracking-tight text-[#1A1A2E] text-center">Almost there — just a few details</h3>
                    <div className="space-y-4">
                      <input 
                        type="text" 
                        placeholder="Business name (optional)" 
                        value={form.businessName} 
                        onChange={(e) => setForm(f => ({ ...f, businessName: e.target.value }))}
                        className="w-full border-2 border-white rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E]"
                      />
                      
                      <div>
                        <input 
                          type="text" 
                          placeholder="Your full name *" 
                          value={form.name} 
                          onChange={handleNameChange}
                          onBlur={() => setTouched(t => ({ ...t, name: true }))}
                          className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.name && touched.name ? 'border-red-500' : 'border-white'}`}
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
                          className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.phone && touched.phone ? 'border-red-500' : 'border-white'}`}
                        />
                        {errors.phone && touched.phone && (
                          <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>
                        )}
                      </div>
                      
                      <button 
                        onClick={handleSubmit} 
                        disabled={loading || !form.name || !form.phone || !!errors.name || !!errors.phone}
                        className="w-full bg-[#FFB547] text-[#1A1A2E] font-bold text-sm px-8 py-3 rounded-full shadow-sm tracking-wider hover:scale-[1.02] active:scale-95 transition-transform duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        {loading ? 'Submitting...' : 'Get My Results →'}
                      </button>
                    </div>
                    <p className="text-[10px] text-[#4A4A5E] text-center mt-4 flex items-center justify-center gap-1">
                      <Lock size={10} /> Soft check only — no credit score impact
                    </p>
                  </>
                )}
              </>
            )}
          </div>
        </div>
      </section>

      <section className="bg-[#0057C2] py-8 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-wide text-white mb-1">Important — FCA Compliance Notice</p>
          <p className="text-[10px] text-white/80 leading-relaxed">
            mybusinessdeals.co.uk is an introducer. We are not a lender. Finance products are subject to eligibility, status, and lender approval. Your business assets may be at risk if you do not keep up repayments on a secured loan.
          </p>
        </div>
      </section>

      <section ref={formSectionRef} className="py-16 lg:py-20 bg-white" style={{ borderTop: '4px solid #0057C2' }}>
        <div className="max-w-6xl mx-auto px-4 lg:px-6 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Free Quote</p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight mb-8 text-[#1A1A2E]">Ready To Explore<br />Your Options?</h2>
          <div ref={formRef} className="bg-[#F5F5F2] rounded-2xl p-8 sm:p-12 max-w-2xl mx-auto text-left">
            <p className="text-xs text-[#4A4A5E] text-center tracking-wide mb-8">No obligation, no hard sell. Just honest options for your business.</p>
      
            {submitted ? (
              <div className="text-center py-6">
                <CircleCheckBig size={48} className="text-[#0057C2] mx-auto mb-4" />
                <h3 className="text-2xl font-black tracking-tight text-[#1A1A2E] mb-2">We'll Be In Touch!</h3>
                <p className="text-xs text-[#4A4A5E] tracking-wide">Expect a call within 2 hours during business hours.</p>
                <button onClick={handleReset} className="mt-4 text-xs text-[#0057C2] underline">Start Over →</button>
              </div>
            ) : (
              <div className="space-y-4">
                <select value={form.financeType} onChange={(e) => setForm({ ...form, financeType: e.target.value })} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#4A4A5E]">
                  <option value="">Finance type *</option>
                  {typeOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                
                <select value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#4A4A5E]">
                  <option value="">Amount needed</option>
                  {amountOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                
                <select value={form.tradingHistory} onChange={(e) => setForm({ ...form, tradingHistory: e.target.value })} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#4A4A5E]">
                  <option value="">Trading history</option>
                  {tradingOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                
                <input type="text" placeholder="Business name" value={form.businessName} onChange={(e) => setForm({ ...form, businessName: e.target.value })} className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E]" />
                
                <div>
                  <input type="text" placeholder="Your name *" value={form.name} onChange={handleNameChange} onBlur={() => setTouched(t => ({ ...t, name: true }))} className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.name && touched.name ? 'border-red-500' : 'border-gray-200'}`} />
                  {errors.name && touched.name && <p className="text-[10px] text-red-500 mt-1">{errors.name}</p>}
                </div>
                
                <div>
                  <input type="tel" placeholder="Phone number *" value={form.phone} onChange={handlePhoneChange} onBlur={() => setTouched(t => ({ ...t, phone: true }))} className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.phone && touched.phone ? 'border-red-500' : 'border-gray-200'}`} />
                  {errors.phone && touched.phone && <p className="text-[10px] text-red-500 mt-1">{errors.phone}</p>}
                </div>
                
                <button onClick={handleSubmit} disabled={loading || !form.name || !form.phone || !!errors.name || !!errors.phone} className="group relative w-full bg-[#FFB547] text-[#1A1A2E] font-bold text-sm px-8 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-[1.02] active:scale-95 transition-transform duration-200 disabled:opacity-70">
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? 'Submitting…' : <> Check My Eligibility — Free <ArrowRight size={15} /> </>}
                  </span>
                  <span className="absolute inset-0 bg-[#e8a030] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                </button>
              </div>
            )}
      
            <div className="flex items-center justify-center gap-2 mt-5 text-[#4A4A5E]">
              <Lock size={12} />
              <p className="text-[10px] font-bold uppercase tracking-widest">Soft check only — no credit score impact. Details stay safe with us.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}