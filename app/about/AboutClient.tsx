'use client'

import { useRef, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Heart, Zap, MessageCircle, Users, Handshake, TrendingUp, Star, ArrowRight, Wifi, Shield, Truck, Wallet } from 'lucide-react'
import Image from 'next/image'
import { SITE } from '../lib/site'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { value: '2,000+', label: 'UK Businesses Helped' },
  { value: '30+', label: 'Suppliers Compared' },
  { value: '5 Min', label: 'Average Quote Time' },
]

const values = [
  { icon: Heart, title: 'Honesty First', desc: "We'll always tell you what's best for your business — even if it means saying 'actually, your current deal isn't that bad.' We're here for the long game." },
  { icon: Zap, title: 'Speed That Matters', desc: "Business doesn't wait around. We don't either. Quick quotes, fast callbacks, no sitting in a queue." },
  { icon: MessageCircle, title: 'Genuinely Helpful', desc: 'No scripts, no pushy sales tactics. Just straight-talking advice from people who know their stuff.' },
]

const quickFacts = [
  { icon: Users, q: 'Who We Are', a: 'A small, passionate team of ex-business owners who got fed up paying too much.' },
  { icon: Handshake, q: 'What We Do', a: "We compare energy, insurance, waste, and broadband so you don't have to." },
  { icon: TrendingUp, q: "Why It's Free", a: "We're paid by the suppliers when you switch — never by you." },
  { icon: Heart, q: "Where We're Based", a: '100% UK-based. We work with UK businesses every single day.' },
]

const story = [
  "mybusinessdeals was built by people who'd been there — business owners who'd spent too long overpaying for energy, and scrambling for insurance quotes. We thought: there has to be a better way.",
  "So we built it. A single platform where UK businesses can compare energy, insurance, waste collection, and broadband — all in one place, all without the hassle. No jargon. No hard sell. Just better deals, sorted fast.",
  // "and lenders" removed Sept 2026. Google's AI Overview read that one word
  // and generated a fifth service line — "Finance: connects businesses with
  // vetted lenders and funding options" — attributed to this site. Business
  // finance is not an activated line, and /privacy/ and /terms/ both state we
  // are not a lender. Do not reintroduce the word outside those disclaimers.
  "We work with a handpicked network of trusted UK suppliers. Every option on our platform has been vetted — because your time is precious and you deserve options you can actually trust.",
  "We're based in the UK, working with UK businesses every day. And we're proud of every deal we help secure.",
]

const services = [
  { icon: Zap, label: 'Energy', color: '#00C48C' },
  { icon: Shield, label: 'Insurance', color: '#0D9488' },
  { icon: Truck, label: 'Waste', color: '#F97316' },
  { icon: Wifi, label: 'Broadband', color: '#7C3AED' },
]

export default function AboutClient() {
  const h1Ref = useRef<HTMLHeadingElement>(null)
  const subRef = useRef<HTMLParagraphElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const heroImgRef = useRef<HTMLDivElement>(null)
  const statsLabelRef = useRef<HTMLParagraphElement>(null)
  const statsGridRef = useRef<HTMLDivElement>(null)
  const storyTitleRef = useRef<HTMLHeadingElement>(null)
  const storyParasRef = useRef<HTMLDivElement>(null)
  const factsGridRef = useRef<HTMLDivElement>(null)
  const valuesTitleRef = useRef<HTMLHeadingElement>(null)
  const valuesGridRef = useRef<HTMLDivElement>(null)
  const ctaRef = useRef<HTMLElement>(null)
  const servicesGridRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx1 = gsap.context(() => {
      gsap.timeline({ defaults: { ease: 'power3.out' } })
        .fromTo(heroImgRef.current, { opacity: 0.9 }, { opacity: 1, duration: 1.2 })
        .fromTo(badgeRef.current, { y: 20, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5 }, '-=0.6')
        .fromTo(h1Ref.current, { y: 60, opacity: 0, clipPath: 'inset(100% 0 0 0)' }, { y: 0, opacity: 1, clipPath: 'inset(0% 0 0 0)', duration: 0.8 }, '-=0.3')
        .fromTo(subRef.current, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.6 }, '-=0.4')
    })
    const ctx2 = gsap.context(() => {
      gsap.fromTo(statsLabelRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: statsLabelRef.current, start: 'top 85%' } })
      if (statsGridRef.current) {
        gsap.fromTo(statsGridRef.current.children, { y: 40, opacity: 0, scale: 0.9 }, { y: 0, opacity: 1, scale: 1, duration: 0.5, stagger: 0.1, ease: 'back.out(1.5)', scrollTrigger: { trigger: statsGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx3 = gsap.context(() => {
      gsap.fromTo(storyTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: storyTitleRef.current, start: 'top 85%' } })
      if (storyParasRef.current) {
        gsap.fromTo(storyParasRef.current.children, { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: 'power3.out', scrollTrigger: { trigger: storyParasRef.current, start: 'top 80%' } })
      }
      if (factsGridRef.current) {
        gsap.fromTo(factsGridRef.current.children, { y: 50, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: 0.12, ease: 'power3.out', scrollTrigger: { trigger: factsGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx4 = gsap.context(() => {
      gsap.fromTo(valuesTitleRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: valuesTitleRef.current, start: 'top 85%' } })
      if (valuesGridRef.current) {
        gsap.fromTo(valuesGridRef.current.children, { y: 60, opacity: 0, scale: 0.95 }, { y: 0, opacity: 1, scale: 1, duration: 0.65, stagger: 0.15, ease: 'power3.out', scrollTrigger: { trigger: valuesGridRef.current, start: 'top 80%' } })
      }
    })
    const ctx5 = gsap.context(() => {
      gsap.fromTo(servicesGridRef.current, { y: 50, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: servicesGridRef.current, start: 'top 80%' } })
    })
    const ctx6 = gsap.context(() => {
      gsap.fromTo(ctaRef.current, { y: 40, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7, ease: 'power3.out', scrollTrigger: { trigger: ctaRef.current, start: 'top 80%' } })
    })

    return () => { ctx1.revert(); ctx2.revert(); ctx3.revert(); ctx4.revert(); ctx5.revert(); ctx6.revert() }
  }, [])

  return (
    <main className="min-h-screen bg-[#F5F5F2] overflow-hidden">
      {/* Hero */}
      <section className="relative w-full min-h-[100vh] flex items-center px-4 sm:px-10 overflow-hidden">
        <Image src="/hero.png" alt="UK business owner reviewing utility bills" fill priority sizes="100vw" className="absolute inset-0 w-full h-full object-cover" />
        <div ref={heroImgRef}  />
        <div className="absolute bottom-0 left-0 w-full h-[5px] bg-[#0057C2] z-20" />
        <div className="relative z-20 max-w-6xl mx-auto w-full pl-2 lg:pl-0 pt-24">
          <h1 ref={h1Ref} className="text-4xl lg:text-[5.5rem] font-black text-[#F0EDD5] leading-[0.95] mb-8 tracking-tighter">
            We Built This<br /><span className="text-white">Because Business</span><br />
            <span className="relative inline-block text-[#FFB547]">
              Deserves Better.
              <span className="absolute -bottom-1 left-0 w-full h-[4px] bg-[#FFB547]" />
            </span>
          </h1>
          <p ref={subRef} className="text-sm sm:text-base font-bold mb-8 text-[#dcdcdc] max-w-3xl tracking-wide leading-relaxed">
            A single platform where UK businesses compare energy, insurance, waste, and broadband — without the hassle.
          </p>
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 sm:py-16 px-6 bg-[#F5F5F2]">
        <div className="max-w-6xl mx-auto">
          <p ref={statsLabelRef} className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#4A4A5E] text-center mb-6">By The Numbers</p>
          <div ref={statsGridRef} className="grid grid-cols-3 gap-6">
            {stats.map((s, i) => (
              <div key={i} className="text-center">
                <div className="text-3xl sm:text-5xl font-black text-[#0057C2] leading-none mb-1">{s.value}</div>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4A4A5E]">{s.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services We Compare */}
      <section className="bg-[#0057C2] py-12 sm:py-16 px-6">
        <div className="max-w-6xl mx-auto">
          <p className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/40 text-center mb-4">What We Compare</p>
          <div ref={servicesGridRef} className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {services.map((svc, i) => {
              const Icon = svc.icon
              return (
                <div 
                  key={i} 
                  className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/10 border border-white/10 hover:bg-white/20 transition-all duration-200"
                >
                  <Icon size={16} style={{ color: svc.color }} />
                  <span className="text-xs font-bold text-white/80 tracking-wide">{svc.label}</span>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Story */}
      <section className="bg-[#E0ECFB] py-16 sm:py-20 px-6 lg:px-6" style={{ borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-start">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Our Story</p>
              <h2 ref={storyTitleRef} className="text-4xl sm:text-5xl font-black tracking-tight mb-8 leading-tight text-[#1A1A2E]">
                The People<br />Behind The<br />Platform.
              </h2>
              <div ref={storyParasRef} className="space-y-4">
                {story.map((p, i) => (
                  <p key={i} className="text-sm text-[#4A4A5E] leading-relaxed">{p}</p>
                ))}
              </div>
            </div>
            <div ref={factsGridRef} className="grid grid-cols-1 sm:grid-cols-2 gap-4 lg:pt-20">
              {quickFacts.map((f, i) => {
                const Icon = f.icon
                return (
                  <div key={i} className="group bg-white rounded-2xl p-6 border-l-4 border-[#FFB547] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                    <div className="w-10 h-10 rounded-xl bg-[#E0ECFB] flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#0057C2] group-hover:text-white text-[#0057C2]">
                      <Icon size={18} strokeWidth={2.2} />
                    </div>
                    <h4 className="font-bold text-xs tracking-wider text-[#1A1A2E] mb-2">{f.q}</h4>
                    <p className="text-xs text-[#4A4A5E] leading-relaxed">{f.a}</p>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="bg-[#F5F5F2] py-16 sm:py-20 px-6 lg:px-6" style={{ borderBottom: '4px solid #0057C2' }}>
        <div className="max-w-6xl mx-auto">
          <div className="mb-12">
            <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3 text-center">What We're About</p>
            <h2 ref={valuesTitleRef} className="text-center text-4xl sm:text-5xl font-black tracking-tight text-[#1A1A2E]">Our Values</h2>
          </div>
          <div ref={valuesGridRef} className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
            {values.map((v, i) => {
              const Icon = v.icon
              return (
                <div key={i} className="group relative bg-white rounded-2xl p-6 sm:p-8 border-l-4 border-[#0057C2] hover:shadow-lg transition-all duration-300 hover:-translate-y-1">
                  <span className="block text-6xl sm:text-7xl font-black text-[#E0ECFB] leading-none mb-4 select-none">0{i + 1}</span>
                  <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center mb-4 transition-all duration-300 group-hover:bg-[#FFB547] group-hover:text-[#1A1A2E] text-[#0057C2]">
                    <Icon size={18} strokeWidth={2.2} />
                  </div>
                  <h4 className="font-bold text-sm mb-3 tracking-tight text-[#1A1A2E]">{v.title}</h4>
                  <p className="text-xs text-[#4A4A5E] leading-relaxed">{v.desc}</p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Why businesses trust us — substantiable signals only.
          The old block rendered 'FCA', 'BIBA' and 'ISO 27001' badges the
          business does not hold. Implying FCA authorisation you do not hold is
          a criminal offence under FSMA 2000, and unheld standards badges breach
          the CAP Code — so they are replaced with claims that are true and
          verifiable today. Add a real badge back only once the accreditation
          actually exists. */}
      <section className="bg-[#0057C2] py-12 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs text-white/60 font-bold uppercase tracking-[0.3em] mb-6">Why Businesses Trust Us</p>
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4">
            {[
              'Independent & whole-of-market',
              'Paid by suppliers, never by you',
              'One named advisor, every renewal',
              `Registered in England & Wales · No. ${SITE.companiesHouseNumber}`,
            ].map(item => (
              <div key={item} className="bg-white rounded-xl px-5 sm:px-6 py-2.5 sm:py-3 text-xs font-bold tracking-wider text-[#4A4A5E] border-2 border-gray-100">
                {item}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-white/60 mt-6 leading-relaxed max-w-xl mx-auto">
            {SITE.legalName}, registered in England &amp; Wales (company no.{' '}
            {SITE.companiesHouseNumber}). We compare a whole-of-market panel and are
            paid a commission by suppliers only when you switch — disclosed to you
            in writing before you sign, never charged to you.
          </p>
        </div>
      </section>

      {/* CTA */}
      <section ref={ctaRef} className="bg-[#F5F5F2] py-16 lg:py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[#4A4A5E] mb-3">Let's Talk</p>
          <h2 className="text-3xl sm:text-5xl font-black tracking-tight mb-4 text-[#1A1A2E]">
            Ready To Get A<br />Better Deal?
          </h2>
          <p className="text-xs text-[#4A4A5E] tracking-wide mb-8 max-w-sm mx-auto leading-relaxed">
            Whether you know exactly what you need or you're just starting to look around — we're here to help. No pressure, no fuss.
          </p>
          <a
            href="/contact/"
            className="group relative inline-flex items-center gap-2 text-white bg-[#0057C2] font-bold text-sm px-10 py-4 rounded-full shadow-sm tracking-wider overflow-hidden hover:scale-105 active:scale-95 transition-transform duration-200"
          >
            <span className="relative z-10">Get In Touch</span>
            <ArrowRight size={16} className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            <span className="absolute inset-0 bg-[#003E8A] scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left rounded-full" />
          </a>
        </div>
      </section>
    </main>
  )
}