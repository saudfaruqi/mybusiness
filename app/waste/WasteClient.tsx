'use client'

import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { CircleCheckBig, Paperclip, X, Lock } from 'lucide-react'
import { submitLead } from '../lib/submitLead'
import { 
  validateWasteForm, validatePhone, validateName, validatePostcode, 
  validateNumberRange, formatPostcode, restrictNameInput, 
  restrictPhoneInput, restrictNumberInput,
  type ValidationErrors 
} from '../lib/validation'
import { WASTE_FAQS } from '../lib/faqs'
import Link from 'next/link'
import CrossSell from '../../components/CrossSell'

gsap.registerPlugin(ScrollTrigger)

// Rendered in the FAQ accordion below AND passed to
// faqSchema(WASTE_FAQS) in page.tsx — must always match.
const faqs = WASTE_FAQS

const wasteTypes = [
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M10 11v6" /><path d="M14 11v6" /><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" /><path d="M3 6h18" /><path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
      </svg>
    ),
    title: 'General Commercial',
    description: "Bins, bags, bulky waste — sorted. Regular collections that fit around your business hours.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M7 19H4.815a1.83 1.83 0 0 1-1.57-.881 1.785 1.785 0 0 1-.004-1.784L7.196 9.5" />
        <path d="M11 19h8.203a1.83 1.83 0 0 0 1.556-.89 1.784 1.784 0 0 0 0-1.775l-1.226-2.12" />
        <path d="m14 16-3 3 3 3" /><path d="M8.293 13.596 7.196 9.5 3.1 10.598" />
      </svg>
    ),
    title: 'Recycling Collections',
    description: "Do your bit for the planet and often cut your costs at the same time.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 2v6a2 2 0 0 0 .245.96l5.51 10.08A2 2 0 0 1 18 22H6a2 2 0 0 1-1.755-2.96l5.51-10.08A2 2 0 0 0 10 8V2" />
        <path d="M6.453 15h11.094" /><path d="M8.5 2h7" />
      </svg>
    ),
    title: 'Hazardous Waste',
    description: "Chemicals, solvents, oils — hazardous waste needs specialist handling.",
  },
  {
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
        <path d="M15 18H9" /><path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
        <circle cx="17" cy="18" r="2" /><circle cx="7" cy="18" r="2" />
      </svg>
    ),
    title: 'Skip Hire',
    description: "One-off clearance or a regular need? We compare skip hire prices so you get the best deal near you.",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
        <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
      </svg>
    ),
    title: 'Clinical Waste',
    description: "Clinics, salons, and healthcare businesses — clinical waste has to be handled correctly.",
  },
]

const schedules = [
  { title: 'Weekly', description: "For high-volume businesses — restaurants, hospitality, retail." },
  { title: 'Fortnightly', description: "Less waste? Fortnightly collections keep things tidy without the extra cost." },
  { title: 'On-Demand', description: "Only need a collection when things pile up? On-demand gives you flexibility." },
]

const wasteTypeOptions = ['General Commercial', 'Recycling', 'Hazardous Waste', 'Skip Hire', 'Clinical Waste', 'Mixed — Multiple Types']
const frequencyOptions = ['Daily', 'Weekly', 'Fortnightly', 'Monthly', 'On-Demand']

const ArrowRight = ({ size = 13 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
  </svg>
)

type WasteForm = {
  wasteStreams: string
  wasteFrequency: string
  wasteProvider: string
  wasteSpend: string
  postcode: string
  name: string
  phone: string
}

export default function WastePage() {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)
  const wasteTypesTitleRef = useRef<HTMLHeadingElement>(null)
  const wasteTypesGridRef = useRef<HTMLDivElement>(null)
  const postcodeSectionRef = useRef<HTMLElement>(null)
  const postcodeInnerRef = useRef<HTMLDivElement>(null)
  const schedulesTitleRef = useRef<HTMLHeadingElement>(null)
  const schedulesGridRef = useRef<HTMLDivElement>(null)
  const formSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)
  const faqsTitleRef = useRef<HTMLHeadingElement>(null)
  const faqsListRef = useRef<HTMLDivElement>(null)

  const [openFaq, setOpenFaq] = useState<number | null>(null)
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [billFile, setBillFile] = useState<File | null>(null)
  const [errors, setErrors] = useState<ValidationErrors>({})
  const [touched, setTouched] = useState<Record<string, boolean>>({})
  const [form, setForm] = useState<WasteForm>({
    wasteStreams: '',
    wasteFrequency: '',
    wasteProvider: '',
    wasteSpend: '',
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

  const handleSpendChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = restrictNumberInput(e.target.value)
    setForm(f => ({ ...f, wasteSpend: value }))
    setTouched(t => ({ ...t, wasteSpend: true }))
    if (value && !validateNumberRange(value, 1, 50000)) {
      setErrors(e => ({ ...e, wasteSpend: 'Please enter a valid amount between £1 and £50,000' }))
    } else {
      setErrors(e => ({ ...e, wasteSpend: '' }))
    }
  }

  const handleSubmit = async () => {
    setTouched({
      name: true,
      phone: true,
      wasteStreams: true,
      wasteSpend: true,
      postcode: true,
    })
    
    const validationErrors = validateWasteForm(form)
    
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }
    
    if (!form.phone || !form.name) return
    setLoading(true)

    const formData = new FormData()
    formData.append('source', 'WastePage')
    formData.append('wasteStreams', form.wasteStreams)
    formData.append('wasteFrequency', form.wasteFrequency)
    formData.append('wasteProvider', form.wasteProvider)
    formData.append('wasteSpend', form.wasteSpend)
    formData.append('postcode', form.postcode)
    formData.append('name', form.name)
    formData.append('phone', form.phone)
    if (billFile) formData.append('bill', billFile)

    try {
      const res = await fetch('/api/submit-lead.php', { method: 'POST', body: formData })
      if (res.ok) setSubmitted(true)
    } catch {
      const ok = await submitLead({
        source: 'WastePage',
        wasteStreams: form.wasteStreams,
        wasteFrequency: form.wasteFrequency,
        wasteProvider: form.wasteProvider,
        wasteSpend: form.wasteSpend,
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
      wasteStreams: '',
      wasteFrequency: '',
      wasteProvider: '',
      wasteSpend: '',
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
      gsap.fromTo(wasteTypesTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: wasteTypesTitleRef.current, start: 'top 85%' } })
      if (wasteTypesGridRef.current) {
        gsap.fromTo(wasteTypesGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: wasteTypesGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx3 = gsap.context(() => {
      gsap.fromTo(postcodeInnerRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: postcodeSectionRef.current, start: 'top 80%' } })
    })
    const ctx4 = gsap.context(() => {
      gsap.fromTo(schedulesTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: schedulesTitleRef.current, start: 'top 85%' } })
      if (schedulesGridRef.current) {
        gsap.fromTo(schedulesGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: schedulesGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx5 = gsap.context(() => {
      gsap.fromTo(formRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: formSectionRef.current, start: 'top 80%' } })
    })
    return () => { ctx1.revert(); ctx2.revert(); ctx3.revert(); ctx4.revert(); ctx5.revert() }
  }, [])

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden">
      <section className="relative w-full min-h-[100vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <Image
          src="/hero.png"
          alt="UK business owner reviewing a commercial waste collection bill"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div ref={heroImgRef}  />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pt-24 pb-12">
          <p className="mb-3 text-[11px] sm:text-xs font-black uppercase tracking-[0.25em] text-[#FFB547]">Reliable collections. Right price.</p>
          <h1 ref={h1Ref} className="text-4xl lg:text-[5.5rem] py-3 font-black text-[#F0EDD5] leading-[0.9] mb-8 tracking-tighter">
            Compare Commercial<br />Waste Collection<br />
            <span className="relative">
              Prices
              <span className="absolute -bottom-1 left-0 w-full h-[4px] bg-[#FFB547]" />
            </span>
          </h1>
          <p ref={subRef} className="text-sm sm:text-base font-bold mb-8 text-[#dcdcdc] max-w-3xl tracking-wide leading-relaxed">
            Compare the best business waste management prices and deals — general, recycling, hazardous and skip hire — across the UK. Find the right service, at the right price, for your business.
          </p>
          <button 
            ref={btnRef} 
            onClick={() => formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })}
            className="group relative bg-[#FFB547] text-[#1A1A2E] px-8 py-4 rounded-full font-bold text-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200 shadow-sm"
          >
            <span className="relative z-10">Get My Waste Quote →</span>
            <span className="absolute inset-0 bg-[#e8a030] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
          </button>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto mb-12 sm:mb-16 text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Services</p>
          <h2 ref={wasteTypesTitleRef} className="text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">What Do You Need Collected?</h2>
        </div>
        <div ref={wasteTypesGridRef} className="grid grid-cols-1 md:grid-cols-12 gap-6 auto-rows-[280px]">
          {wasteTypes.map((item, index) => {
            const layouts = ["md:col-span-7", "md:col-span-5", "md:col-span-4", "md:col-span-4", "md:col-span-4"]
            return (
              <div key={item.title} className={`group relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#F8F9FC] to-[#EEF3FA] border border-[#E3E8F2] lg:px-7 px-8 py-4 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_60px_rgba(0,87,194,0.15)] ${layouts[index]}`}>
                <div className="absolute -top-20 -right-20 w-52 h-52 rounded-full bg-[#FFB547]/10 blur-3xl opacity-0 group-hover:opacity-100 transition duration-500" />
                <div className="relative z-10 flex items-start justify-between">
                  <div className="w-14 h-14 rounded-2xl bg-[#0057C2] text-white flex items-center justify-center shadow-lg shadow-[#0057C2]/20 transition-all duration-300 group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E]">
                    {item.icon}
                  </div>
                  <span className="text-[10px] tracking-[0.25em] text-[#0057C2] font-bold">0{index + 1}</span>
                </div>
                <div className="relative z-10 my-8">
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-[#1A1A2E] leading-tight">{item.title}</h3>
                  <p className="mt-4 text-sm text-[#4A4A5E] leading-relaxed max-w-sm">{item.description}</p>
                </div>
                <div className="absolute bottom-2 left-7 right-7 flex items-center justify-between">
                  <button 
                    onClick={() => {
                      setForm(f => ({ ...f, wasteStreams: item.title }))
                      formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="flex items-center gap-2 text-xs font-bold tracking-wider text-[#0057C2] transition-all duration-300 group-hover:gap-3"
                  >
                    Get Quote <ArrowRight size={16} />
                  </button>
                  <div className="w-10 h-10 rounded-full border border-[#D9E3F5] flex items-center justify-center text-[#0057C2] group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] group-hover:border-[#FFB547] transition-all duration-300">→</div>
                </div>
              </div>
            )
          })}
        </div>
      </section>

      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ borderTop: '4px solid #0057C2', borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-12 sm:mb-16 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Scheduling</p>
            <h2 ref={schedulesTitleRef} className="text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Collections On<br />Your Schedule</h2>
          </div>
          <div ref={schedulesGridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-10">
            {schedules.map((item) => (
              <div key={item.title} className="group bg-white rounded-2xl p-6 sm:p-8 text-center hover:shadow-lg hover:-translate-y-1 transition-all duration-300">
                <h3 className="font-bold text-sm mb-4 tracking-tight text-[#1A1A2E]">{item.title}</h3>
                <p className="text-xs text-[#4A4A5E] leading-relaxed">{item.description}</p>
                <button 
                  onClick={() => {
                    setForm(f => ({ ...f, wasteFrequency: item.title }))
                    formSectionRef.current?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="mt-5 text-xs font-bold text-[#0057C2] hover:underline"
                >
                  Get Quote →
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── FAQs ───────────────────────────────────────────────────────────── */}
      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Guide</p>
            <h2 className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Understanding Commercial Waste Contracts</h2>
          </div>
          <div className="space-y-8 text-[#4A4A5E] text-sm leading-relaxed">
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Your Duty of Care obligation</h3>
              <p>Under the Environmental Protection Act 1990, every UK business has a legal Duty of Care to ensure its waste is stored safely, handled only by a registered waste carrier, and disposed of properly — this responsibility does not end when a bin is collected. Using an unregistered carrier, even unknowingly, can leave your business liable if the waste is later fly-tipped or mishandled.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Waste transfer notes</h3>
              <p>Every time waste changes hands — from you to your carrier, and from your carrier to the disposal or recycling site — a waste transfer note should be raised, describing the waste and confirming both parties are authorised to handle it. You should keep copies for at least two years; they are the paper trail that demonstrates you met your Duty of Care if it is ever queried.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">General, recycling, and hazardous waste</h3>
              <p>General commercial waste covers everyday non-hazardous material and is usually the cheapest stream. Recycling streams (cardboard, glass, mixed dry recyclables) often cost less per collection and can reduce your overall bill if volumes justify a dedicated bin. Hazardous and clinical waste — including certain chemicals, batteries, oils, and medical waste — has stricter handling, documentation (consignment notes) and disposal rules, and must go to a specifically licensed facility.</p>
            </div>
            <div>
              <h3 className="font-bold text-base tracking-tight text-[#1A1A2E] mb-2">Right-sizing your collections</h3>
              <p>Bin size and collection frequency are the two levers that most affect your bill. Businesses often overpay by keeping a collection schedule set when they moved in, long after their actual waste volumes changed. A quick audit of what is really going into each bin, and how full it typically is on collection day, is usually enough to spot easy savings.</p>
            </div>
          </div>
        </div>
      </section>

      {/* ─── How much does it cost? (answer-first) ──────────────────────────── */}
      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Costs</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-[#1A1A2E]">
              How much does commercial waste collection cost?
            </h2>
          </div>

          <p className="text-sm sm:text-base text-[#4A4A5E] leading-relaxed mb-8">
            As a rough guide for 2026, commercial waste collection typically costs
            around <strong>£5&ndash;£30 per bin, per collection</strong>, driven mainly
            by bin size, how often it&rsquo;s emptied and the type of waste. A small
            business on a fortnightly 240-litre general-waste bin might pay roughly
            £8&ndash;£15 a lift, while a larger 1,100-litre bin collected weekly runs
            closer to £20&ndash;£35. The figures below are indicative market ranges to
            benchmark against &mdash; not a quote.
          </p>

          <div className="overflow-x-auto rounded-2xl border border-white bg-white mb-8">
            <table className="w-full text-left text-sm">
              <caption className="sr-only">Indicative commercial waste collection cost per lift by bin size, 2026</caption>
              <thead>
                <tr className="bg-[#0057C2] text-white">
                  <th className="px-4 py-3 font-bold">Bin size</th>
                  <th className="px-4 py-3 font-bold">Typical use</th>
                  <th className="px-4 py-3 font-bold">Indicative cost per lift</th>
                </tr>
              </thead>
              <tbody className="text-[#4A4A5E]">
                {[
                  ['240 litre', 'Small shop, office, café', '£5–£12'],
                  ['660 litre', 'Busy café, small restaurant', '£10–£20'],
                  ['1,100 litre', 'Restaurant, larger premises', '£15–£35'],
                  ['Recycling (mixed dry)', 'Cardboard, paper, cans', 'Often less than general waste'],
                ].map(([size, use, cost]) => (
                  <tr key={size} className="border-t border-[#E5E5E0]">
                    <td className="px-4 py-3 font-bold text-[#1A1A2E]">{size}</td>
                    <td className="px-4 py-3">{use}</td>
                    <td className="px-4 py-3">{cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="bg-white rounded-2xl border-l-4 border-[#FFB547] p-5 sm:p-6 mb-8">
            <h3 className="font-bold text-base text-[#1A1A2E] mb-2">What actually moves the price</h3>
            <p className="text-sm text-[#4A4A5E] leading-relaxed">
              Four things decide your bill more than anything else: <strong>bin size</strong>,{' '}
              <strong>collection frequency</strong>, <strong>waste type</strong> (general vs
              recycling vs hazardous), and your <strong>location and access</strong>. Landfill
              tax also pushes up the cost of general waste that could have been recycled &mdash;
              which is why segregating recycling is often the quickest way to bring a waste bill
              down. A good rate isn&rsquo;t the lowest headline price; it&rsquo;s the right bin
              size and frequency for what you actually throw away.
            </p>
          </div>

          <div className="bg-white rounded-2xl p-5 sm:p-6 mb-8">
            <h3 className="font-bold text-base text-[#1A1A2E] mb-2">
              What&rsquo;s the best price for business waste management?
            </h3>
            <p className="text-sm text-[#4A4A5E] leading-relaxed">
              There&rsquo;s no single &ldquo;best&rdquo; price &mdash; the best deal is the
              cheapest quote for a bin size and collection frequency that actually matches your
              volumes, from a registered carrier, with no hidden container-rental or admin fees.
              We compare quotes from multiple UK commercial waste providers against your postcode,
              bin size and waste type, so you can see the best business waste management prices
              available to you rather than accepting the first quote a single provider offers.
            </p>
          </div>

          <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
            <Link
              href="/blog/commercial-waste-collection-cost"
              className="text-sm font-bold text-[#0057C2] hover:underline"
            >
              Read the full guide: what does commercial waste collection cost? &rarr;
            </Link>
            <a
              href="#quoteform"
              className="text-sm font-bold text-white bg-[#0057C2] px-6 py-3 rounded-full hover:bg-[#003E8A] transition-colors text-center"
            >
              Benchmark my waste bill
            </a>
          </div>
        </div>
      </section>

      <section className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">FAQs</p>
            <h2 ref={faqsTitleRef} className="text-3xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">
              Commercial Waste, Answered
            </h2>
          </div>
          <div ref={faqsListRef} className="space-y-3">
            {faqs.map((faq, i) => (
              <div key={i} className={`bg-[#F5F5F2] rounded-2xl border-l-4 border-[#0057C2] overflow-hidden transition-all duration-300 ${openFaq === i ? 'shadow-md' : ''}`}>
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

      <CrossSell exclude="/waste" />

      <section id="quoteform" ref={formSectionRef} className="bg-white py-16 sm:py-20 px-4 sm:px-6 lg:px-8" style={{ borderTop: '4px solid #0057C2' }}>
        <div className="max-w-2xl mx-auto">
          <div ref={formRef} className="bg-[#F5F5F2] rounded-2xl p-8 sm:p-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Free Quote</p>
            <h2 className="text-3xl sm:text-4xl font-black tracking-tight text-center mb-2 text-[#1A1A2E]">Get Your Free<br />Waste Quote</h2>
            <p className="text-xs text-[#4A4A5E] text-center tracking-wide mb-8">Tell us a bit about what you need and we'll come back with your best options — fast.</p>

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
                    value={form.wasteStreams} 
                    onChange={(e) => {
                      setForm({ ...form, wasteStreams: e.target.value })
                      setTouched(t => ({ ...t, wasteStreams: true }))
                    }}
                    onBlur={() => setTouched(t => ({ ...t, wasteStreams: true }))}
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#4A4A5E] ${errors.wasteStreams && touched.wasteStreams ? 'border-red-500' : 'border-gray-200'}`}
                  >
                    <option value="">Waste type *</option>
                    {wasteTypeOptions.map(opt => <option key={opt}>{opt}</option>)}
                  </select>
                  {errors.wasteStreams && touched.wasteStreams && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.wasteStreams}</p>
                  )}
                </div>
                
                <select 
                  value={form.wasteFrequency} 
                  onChange={(e) => setForm({ ...form, wasteFrequency: e.target.value })} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white text-[#4A4A5E]"
                >
                  <option value="">Collection frequency</option>
                  {frequencyOptions.map(opt => <option key={opt}>{opt}</option>)}
                </select>
                
                <input 
                  type="text" 
                  placeholder="Current waste provider (if any)" 
                  value={form.wasteProvider} 
                  onChange={(e) => setForm({ ...form, wasteProvider: e.target.value })} 
                  className="w-full border-2 border-gray-200 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E]" 
                />
                
                <div>
                  <input 
                    type="text" 
                    placeholder="Current monthly spend on waste (£)" 
                    value={form.wasteSpend} 
                    onChange={handleSpendChange} 
                    onBlur={() => setTouched(t => ({ ...t, wasteSpend: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.wasteSpend && touched.wasteSpend ? 'border-red-500' : 'border-gray-200'}`} 
                  />
                  {errors.wasteSpend && touched.wasteSpend && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.wasteSpend}</p>
                  )}
                </div>
                
                <div>
                  <input 
                    type="text" 
                    placeholder="Business postcode" 
                    value={form.postcode} 
                    onChange={handlePostcodeChange} 
                    onBlur={() => setTouched(t => ({ ...t, postcode: true }))} 
                    className={`w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none focus:border-[#0057C2] transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors.postcode && touched.postcode ? 'border-red-500' : 'border-gray-200'}`} 
                  />
                  {errors.postcode && touched.postcode && (
                    <p className="text-[10px] text-red-500 mt-1">{errors.postcode}</p>
                  )}
                </div>
                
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

                <div>
                  <label className="block text-xs font-bold tracking-wider text-[#1A1A2E] mb-2">
                    Upload Your Latest Waste Invoice <span className="text-[#4A4A5E] font-normal">(optional — helps us find a better deal)</span>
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
                        <p className="text-xs font-bold text-[#1A1A2E]">Click to upload your waste invoice</p>
                        <p className="text-[10px] text-[#4A4A5E]">PDF, JPG or PNG — max 10MB</p>
                      </div>
                      <input type="file" accept=".pdf,.jpg,.jpeg,.png" onChange={handleBillChange} className="hidden" />
                    </label>
                  )}
                </div>

                <button 
                  onClick={handleSubmit} 
                  disabled={loading || !form.name || !form.phone || !!errors.name || !!errors.phone} 
                  className="group relative w-full bg-[#0057C2] text-white font-bold text-sm px-8 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-[1.02] active:scale-95 transition-transform duration-200 disabled:opacity-70"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {loading ? 'Submitting…' : <> Get My Free Quote <ArrowRight size={15} /> </>}
                  </span>
                  <span className="absolute inset-0 bg-[#003E8A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                </button>
              </div>
            )}

            <div className="flex items-center justify-center gap-2 mt-5 text-[#4A4A5E]">
              <Lock size={12} />
              <p className="text-[10px] font-bold uppercase tracking-widest">No obligation. No spam. Just a better deal for your business.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}