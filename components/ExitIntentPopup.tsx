'use client'

// components/ExitIntentPopup.tsx
//
// SEO FIX — GOOGLE MOBILE INTERSTITIAL PENALTY
//
// The old version fired on exit intent AND on a blind 30-second timer.
// Exit intent can't fire on mobile (no mouseleave), but the timer did — so
// mobile visitors got a full-screen `fixed inset-0` overlay after 30s. That
// is precisely Google's definition of an intrusive interstitial and it
// carries a mobile ranking penalty.
//
// Now:
//  • Desktop  → exit-intent modal, unchanged behaviour.
//  • Mobile   → compact bottom slide-up banner, well under the ~15% viewport
//               threshold, and only after real engagement (scroll depth),
//               never on a blind timer.
//  • Both     → dismissal persisted for the session so it can't nag.
//  • Added contract end date here too — same qualifier as the main form.
//  • Removed the "No thanks, I'll pay full price" guilt-trip dismissal.
//    Negative-option copy measurably damages brand trust, and it's the kind
//    of dark pattern that shows up in reviews.
//  • TYPE FIX: `contractEnd` is not a LeadPayload field — the correct name is
//    `contractEndDate`, which the API route already handles.
//  • Added the honeypot field so bot submissions are dropped server-side.

import { useEffect, useState, useCallback } from 'react'
import { X, ArrowRight, Lock } from 'lucide-react'
import { submitLead } from '../app/lib/submitLead'

const SERVICE_OPTIONS = [
  { label: 'Service required?', value: '' },
  { label: 'Energy', value: 'Energy' },
  { label: 'Insurance', value: 'Insurance' },
  { label: 'Waste collection', value: 'Waste' },
  { label: 'Broadband', value: 'Broadband' },
]

const CED_OPTIONS = [
  { label: 'Contract end date?', value: '' },
  { label: 'Already out of contract', value: 'OutOfContract' },
  { label: 'Within 3 months', value: '0-3m' },
  { label: '3–6 months', value: '3-6m' },
  { label: '6–12 months', value: '6-12m' },
  { label: 'More than 12 months', value: '12m+' },
  { label: "Not sure", value: 'Unknown' },
]

const DISMISS_KEY = 'mbd_popup_dismissed'

export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [formData, setFormData] = useState({
    name: '', phone: '', service: '', contractEndDate: '', website: '',
  })

  const dismiss = useCallback(() => {
    setVisible(false)
    try { sessionStorage.setItem(DISMISS_KEY, '1') } catch {}
  }, [])

  useEffect(() => {
    let dismissed = false
    try { dismissed = sessionStorage.getItem(DISMISS_KEY) === '1' } catch {}
    if (dismissed) return

    const mobile = window.matchMedia('(max-width: 768px)').matches
    setIsMobile(mobile)

    if (mobile) {
      // Engagement-based, not timer-based. Small banner, no penalty risk.
      const onScroll = () => {
        const depth =
          window.scrollY / (document.body.scrollHeight - window.innerHeight)
        if (depth > 0.5) {
          setVisible(true)
          window.removeEventListener('scroll', onScroll)
        }
      }
      window.addEventListener('scroll', onScroll, { passive: true })
      return () => window.removeEventListener('scroll', onScroll)
    }

    // Desktop: genuine exit intent only.
    const onLeave = (e: MouseEvent) => {
      if (e.clientY <= 0) setVisible(true)
    }
    document.addEventListener('mouseleave', onLeave)
    return () => document.removeEventListener('mouseleave', onLeave)
  }, [])

  const handleSubmit = async () => {
    if (!formData.phone && !formData.name) return
    setLoading(true)
    const ok = await submitLead({
      source: formData.service
        ? `ExitIntentPopup_${formData.service}`
        : 'ExitIntentPopup',
      name: formData.name,
      phone: formData.phone,
      website: formData.website,
      ...(formData.service ? { service: formData.service } : {}),
      ...(formData.contractEndDate ? { contractEndDate: formData.contractEndDate } : {}),
    })
    setLoading(false)
    if (ok) { setSubmitted(true); setTimeout(dismiss, 2500) }
  }

  if (!visible) return null

  const fieldCls =
    'w-full bg-[#F5F5F2] border border-[#E0ECFB] rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#0057C2] transition-colors text-[#1A1A2E] placeholder:text-[#4A4A5E]'

  // ── MOBILE: compact bottom banner (no interstitial penalty) ──────────────
  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-[100] bg-white border-t-4 border-[#FFB547] shadow-2xl px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-[#1A1A2E] leading-tight">
              Paying too much?
            </p>
            <p className="text-xs text-[#4A4A5E] truncate">
              Free benchmark in 2 minutes.
            </p>
          </div>
          <a
            href="#quote-form"
            onClick={dismiss}
            className="shrink-0 bg-[#0057C2] text-white text-xs font-bold px-4 py-2.5 rounded-full"
          >
            Check my rate
          </a>
          <button onClick={dismiss} aria-label="Close" className="shrink-0 p-1 text-[#4A4A5E]">
            <X size={18} />
          </button>
        </div>
      </div>
    )
  }

  // ── DESKTOP: exit-intent modal ───────────────────────────────────────────
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center px-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="popup-title"
    >
      <div className="absolute inset-0 bg-[#1A1A2E]/75 backdrop-blur-sm" onClick={dismiss} />

      <div
        className="relative bg-white rounded-2xl max-w-md w-full p-8 sm:p-10 shadow-2xl"
        style={{ borderTop: '4px solid #FFB547' }}
      >
        <button
          onClick={dismiss}
          className="absolute top-4 right-4 text-[#4A4A5E] hover:text-[#1A1A2E] transition-colors"
          aria-label="Close"
        >
          <X size={20} />
        </button>

        <p className="text-xs font-bold uppercase tracking-[0.25em] mb-3 text-[#0057C2]">
          Before you go
        </p>

        <h2 id="popup-title" className="text-2xl sm:text-3xl font-black mb-3 leading-tight text-[#1A1A2E]">
          Find out what your rate should be
        </h2>

        <p className="text-sm text-[#4A4A5E] leading-relaxed mb-7">
          A free two-minute benchmark against the current market. No obligation
          to switch.
        </p>

        {submitted ? (
          <div className="text-center py-4">
            <p className="text-[#0057C2] font-bold text-sm">
              Thanks — we&apos;ll be in touch shortly.
            </p>
          </div>
        ) : (
          <>
            <div className="space-y-3 mb-5">
              {/* Honeypot */}
              <div aria-hidden="true" className="absolute w-px h-px overflow-hidden -left-[9999px]">
                <label htmlFor="p-website">Website</label>
                <input id="p-website" type="text" tabIndex={-1} autoComplete="off"
                  value={formData.website}
                  onChange={e => setFormData({ ...formData, website: e.target.value })} />
              </div>

              <label htmlFor="p-name" className="sr-only">Your name</label>
              <input id="p-name" type="text" autoComplete="name" placeholder="Your name"
                value={formData.name}
                onChange={e => setFormData({ ...formData, name: e.target.value })}
                className={fieldCls} />

              <label htmlFor="p-phone" className="sr-only">Phone number</label>
              <input id="p-phone" type="tel" autoComplete="tel" placeholder="Phone number"
                value={formData.phone}
                onChange={e => setFormData({ ...formData, phone: e.target.value })}
                className={fieldCls} />

              <label htmlFor="p-service" className="sr-only">Service required</label>
              <select id="p-service" value={formData.service}
                onChange={e => setFormData({ ...formData, service: e.target.value })}
                className={`${fieldCls} text-[#4A4A5E]`}>
                {SERVICE_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>

              <label htmlFor="p-ced" className="sr-only">Contract end date</label>
              <select id="p-ced" value={formData.contractEndDate}
                onChange={e => setFormData({ ...formData, contractEndDate: e.target.value })}
                className={`${fieldCls} text-[#4A4A5E]`}>
                {CED_OPTIONS.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>

            <button
              onClick={handleSubmit}
              disabled={loading}
              className="group w-full relative text-white font-bold text-sm px-8 py-4 rounded-full overflow-hidden hover:scale-[1.02] active:scale-95 transition-transform duration-200 flex items-center justify-center gap-2 mb-4 disabled:opacity-70 bg-[#0057C2]"
            >
              <span className="relative z-10">
                {loading ? 'Sending…' : 'Get my free benchmark'}
              </span>
              <ArrowRight size={15} aria-hidden="true"
                className="relative z-10 transition-transform duration-300 group-hover:translate-x-1" />
            </button>

            <button
              onClick={dismiss}
              className="w-full text-center text-xs text-[#4A4A5E] hover:text-[#1A1A2E] transition-colors"
            >
              No thanks
            </button>
          </>
        )}

        <div className="flex items-center justify-center gap-2 mt-5 text-[#4A4A5E]">
          <Lock size={11} aria-hidden="true" />
          <p className="text-xs">We&apos;ll only contact you about your quote.</p>
        </div>
      </div>
    </div>
  )
}