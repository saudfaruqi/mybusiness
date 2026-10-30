'use client'

import Image from 'next/image'
import { useRef, useEffect, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Phone, MessageSquare, Clock, ArrowRight, CircleCheckBig, Lock } from 'lucide-react'
import { submitLead } from '../lib/submitLead'

gsap.registerPlugin(ScrollTrigger)

// ─── WhatsApp config ─────────────────────────────────────────────────────
// ⚠️ STILL NEEDS A REAL NUMBER — the value below is your 0161 landline,
// reformatted into wa.me's required international-digits-only syntax so the
// link at least resolves correctly. But a landline cannot run WhatsApp, so
// this button will currently fail for anyone who taps it. Replace
// WHATSAPP_NUMBER with a real WhatsApp Business *mobile* number before this
// card goes live — international format, digits only, no leading 0, no
// spaces/dashes (e.g. UK mobile 07123 456789 -> '447123456789').
const WHATSAPP_NUMBER = '441614702343'
const WHATSAPP_MESSAGE = "Hi, I'd like to find out more about a business deal."
const WHATSAPP_LINK = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`

const contactCards = [
  { icon: Phone, title: 'Call Us', desc: 'Mon–Fri, 9am–5pm', value: ' ', sub: '0161 470 2343', href: 'tel:01614702343' },
  { icon: MessageSquare, title: 'WhatsApp', desc: 'Usually reply within 30 mins', value: 'Open WhatsApp →', sub: 'Message us anytime', href: WHATSAPP_LINK },
  { icon: Clock, title: 'Business Hours', desc: 'Same-day callback guaranteed', value: 'Mon–Fri, 9am–5pm', sub: "When we're available", href: null as string | null },
]

const services = ['Energy', 'Insurance', 'Waste Collection', 'Broadband', 'Not Sure — Help Me Choose']
const times = ['Morning (9am–12pm)', 'Afternoon (12pm–3pm)', 'Late Afternoon (3pm–5pm)', 'Any Time']

type ContactForm = {
  fullName: string
  businessName: string
  email: string
  phone: string
  service: string
  bestTime: string
  message: string
  gdpr: boolean
}

export default function ContactClient() {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const heroRef = useRef<HTMLDivElement>(null)
  const cardsTitleRef = useRef<HTMLHeadingElement>(null)
  const cardsGridRef = useRef<HTMLDivElement>(null)
  const formSectionRef = useRef<HTMLElement>(null)
  const formRef = useRef<HTMLDivElement>(null)

  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState<ContactForm>({
    fullName: '', businessName: '', email: '', phone: '',
    service: '', bestTime: '', message: '', gdpr: false,
  })
  const [errors, setErrors] = useState<Partial<Record<keyof ContactForm, string>>>({})

  useEffect(() => {
    const ctx1 = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(heroRef.current, { opacity: 0.9 }, { opacity: 1, duration: 1.2 })
        .fromTo(h1Ref.current, { y: 60, opacity: 0, clipPath: 'inset(100% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.8 }, '-=0.3')
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
    })
    const ctx2 = gsap.context(() => {
      gsap.fromTo(cardsTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: cardsTitleRef.current, start: 'top 85%' } })
      if (cardsGridRef.current) {
        gsap.fromTo(cardsGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: cardsGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx3 = gsap.context(() => {
      gsap.fromTo(formRef.current, { y: 50, opacity: 0, scale: 0.97 }, { y: 0, opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: formSectionRef.current, start: 'top 80%' } })
    })
    return () => { ctx1.revert(); ctx2.revert(); ctx3.revert() }
  }, [])

  const validate = () => {
    const e: Partial<Record<keyof ContactForm, string>> = {}
    if (!form.fullName.trim()) e.fullName = 'Name is required'
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = 'Valid email is required'
    if (!form.phone.trim()) e.phone = 'Phone number is required'
    if (!form.service) e.service = 'Please select a service'
    if (!form.gdpr) e.gdpr = 'Please agree to be contacted'
    return e
  }

  const handleSubmit = async () => {
    const e = validate()
    if (Object.keys(e).length > 0) { setErrors(e); return }
    setLoading(true)
    const ok = await submitLead({
      source: 'ContactPage',
      fullName: form.fullName,
      businessName: form.businessName,
      email: form.email,
      phone: form.phone,
      message: `Service: ${form.service}${form.bestTime ? ` | Best time: ${form.bestTime}` : ''}${form.message ? ` | ${form.message}` : ''}`,
      gdpr: form.gdpr,
    })
    setLoading(false)
    if (ok) setSubmitted(true)
  }

  const inputClass = (field: keyof ContactForm) =>
    `w-full border-2 rounded-xl px-4 py-3 text-xs font-medium focus:outline-none transition-colors bg-white placeholder:text-gray-400 text-[#1A1A2E] ${errors[field] ? 'border-red-400 focus:border-red-400' : 'border-gray-200 focus:border-[#0057C2]'}`

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden">
      {/* Hero */}
      <section className="relative w-full min-h-[80vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <Image
          src="/hero.png"
          alt="Contact the mybusinessdeals team"
          fill
          priority
          sizes="100vw"
          className="absolute inset-0 object-cover"
        />
        <div ref={heroRef} />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pl-2 lg:pl-0 pt-24 text-center">
          <h1 ref={h1Ref} className="text-4xl lg:text-7xl font-black text-white leading-[0.95] mb-8 tracking-tighter">
            Let's Find You<br />
            <span className="relative inline-block">
              A Better Deal.
              <span className="absolute -bottom-1 left-0 w-full h-[4px] bg-[#FFB547]" />
            </span>
          </h1>
          <p ref={subRef} className="lg:text-sm text-base text-center font-bold mb-8 text-white/85 max-w-4xl mx-auto tracking-wide leading-relaxed">
            Fill in the form and one of our team will be in touch within 2 hours during office hours (Mon–Fri, 9am–5pm). No obligation, no spam. Just honest advice.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6 lg:px-6" style={{ borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 sm:mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">Reach Us Directly</p>
            <h2 ref={cardsTitleRef} className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">We're Here To Help.</h2>
          </div>
          <div ref={cardsGridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {contactCards.map((card, i) => {
              const Icon = card.icon
              const isLink = Boolean(card.href)
              const isExternal = isLink && card.href!.startsWith('http')
              const CardTag: any = isLink ? 'a' : 'div'
              const cardProps = isLink
                ? {
                    href: card.href!,
                    ...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {}),
                  }
                : {}
              return (
                <CardTag
                  key={i}
                  {...cardProps}
                  className={`group bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#0057C2] hover:shadow-lg transition-all duration-300 hover:-translate-y-1 block ${isLink ? 'cursor-pointer' : ''}`}
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-5 transition-all duration-300 group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] text-[#0057C2]">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-bold text-sm tracking-tight text-[#1A1A2E] mb-1">{card.title}</h4>
                  <p className="text-[10px] text-[#4A4A5E] uppercase tracking-widest mb-3">{card.sub}</p>
                  <p className="text-sm font-bold text-[#1A1A2E] mb-1">{card.value}</p>
                  <p className="text-xs text-[#4A4A5E] tracking-wide">{card.desc}</p>
                </CardTag>
              )
            })}
          </div>
        </div>
      </section>

      {/* Form */}
      <section ref={formSectionRef} className="bg-white py-16 sm:py-20 px-6 lg:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="mb-10 text-center">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Free Enquiry</p>
            <h2 className="text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Send Your Enquiry</h2>
          </div>
          <div ref={formRef} className="bg-[#F5F5F2] rounded-2xl p-8 sm:p-12 max-w-3xl mx-auto" style={{ borderTop: '4px solid #FFB547' }}>
            {submitted ? (
              <div className="text-center py-8">
                <CircleCheckBig size={56} className="text-[#0057C2] mx-auto mb-5" />
                <h2 className="text-3xl font-black tracking-tight text-[#1A1A2E] mb-3">You're All Set!</h2>
                <p className="text-sm text-[#4A4A5E] tracking-wide mb-2 leading-relaxed max-w-sm mx-auto">
                  Thanks for getting in touch. One of our team will call you back within 2 hours during business hours.
                </p>
                <p className="text-xs text-[#4A4A5E] uppercase tracking-widest mb-8">
                  If you need us sooner, give us a ring or drop us a WhatsApp — details above.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({ fullName: '', businessName: '', email: '', phone: '', service: '', bestTime: '', message: '', gdpr: false })
                    setErrors({})
                  }}
                  className="bg-[#0057C2] text-white font-bold text-xs px-8 py-3 rounded-full tracking-wider hover:bg-[#003E8A] hover:scale-105 transition-all"
                >
                  Submit Another Enquiry
                </button>
              </div>
            ) : (
              <>
                <p className="text-xs text-[#4A4A5E] text-center tracking-wide mb-8">
                  Quick, simple, no obligation. Just honest options for your business.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <input type="text" placeholder="Full name *" value={form.fullName} onChange={e => setForm({ ...form, fullName: e.target.value })} className={inputClass('fullName')} />
                    {errors.fullName && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.fullName}</p>}
                  </div>
                  <input type="text" placeholder="Business name" value={form.businessName} onChange={e => setForm({ ...form, businessName: e.target.value })} className={inputClass('businessName')} />
                  <div>
                    <input type="email" placeholder="Email address *" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className={inputClass('email')} />
                    {errors.email && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <input type="tel" placeholder="Phone number *" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className={inputClass('phone')} />
                    {errors.phone && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.phone}</p>}
                  </div>
                  <div>
                    <select value={form.service} onChange={e => setForm({ ...form, service: e.target.value })} className={inputClass('service')}>
                      <option value="">Service needed *</option>
                      {services.map(s => <option key={s}>{s}</option>)}
                    </select>
                    {errors.service && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.service}</p>}
                  </div>
                  <select value={form.bestTime} onChange={e => setForm({ ...form, bestTime: e.target.value })} className={inputClass('bestTime')}>
                    <option value="">Best time to call</option>
                    {times.map(t => <option key={t}>{t}</option>)}
                  </select>
                </div>
                <textarea
                  placeholder="Message (optional)"
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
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
                      I agree to be contacted by mybusinessdeals regarding my enquiry. We'll never share your details with third parties for marketing purposes. View our{' '}
                      <a href="/privacy/" className="text-[#0057C2] underline">Privacy Policy</a>. *
                    </p>
                  </label>
                  {errors.gdpr && <p className="text-red-400 text-[10px] font-bold mt-1">{errors.gdpr}</p>}
                </div>
                <button
                  onClick={handleSubmit}
                  disabled={loading}
                  className="group relative w-full text-white bg-[#0057C2] font-bold text-sm px-8 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-[1.02] active:scale-95 transition-transform duration-200 mt-6 flex items-center justify-center gap-2 disabled:opacity-70"
                >
                  <span className="relative z-10">{loading ? 'Sending…' : 'Send My Enquiry'}</span>
                  <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
                  <span className="absolute inset-0 bg-[#003E8A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
                </button>
                <div className="flex items-center justify-center gap-2 mt-5 text-[#4A4A5E]">
                  <Lock size={12} />
                  <p className="text-[10px] font-bold uppercase tracking-widest">GDPR compliant. We'll only contact you about your enquiry.</p>
                </div>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  )
}