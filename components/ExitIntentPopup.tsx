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
//
// Visual refresh 6 Nov 2026 (plain house style): no backdrop blur, shadows,
// eyebrow or accent stripe; the modal is a real <form> so Enter submits;
// visible labels; 44px close targets; a failed send now says so instead of
// doing nothing. Trigger, mobile-banner and dismissal logic unchanged.

import { useEffect, useState, useCallback, type FormEvent } from 'react'
import { X, ArrowRight, Lock } from 'lucide-react'
import { submitLead } from '../app/lib/submitLead'
import { SITE } from '../app/lib/site'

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

// Closed (or sent) once, the popup stays away for the rest of that calendar
// day on this device, across tabs and visits (owner, 9 Dec 2026). The key
// holds the visitor's local date, so it comes back the next day.
const DISMISS_KEY = 'mbd_popup_dismissed_on'
const today = () => new Date().toLocaleDateString('en-CA') // YYYY-MM-DD, local time

export default function ExitIntentPopup() {
  const [visible, setVisible] = useState(false)
  const [isMobile, setIsMobile] = useState(false)
  const [loading, setLoading] = useState(false)
  const [submitted, setSubmitted] = useState(false)
  const [failed, setFailed] = useState(false)
  const [formData, setFormData] = useState({
    name: '', phone: '', service: '', contractEndDate: '', website: '',
  })

  const dismiss = useCallback(() => {
    setVisible(false)
    try { localStorage.setItem(DISMISS_KEY, today()) } catch {}
  }, [])

  useEffect(() => {
    let dismissed = false
    try { dismissed = localStorage.getItem(DISMISS_KEY) === today() } catch {}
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

  const handleSubmit = async (e?: FormEvent) => {
    e?.preventDefault()
    if (!formData.phone && !formData.name) return
    setFailed(false)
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
    else setFailed(true)
  }

  if (!visible) return null

  // ── MOBILE: compact bottom banner (no interstitial penalty) ──────────────
  if (isMobile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 z-[100] bg-ink px-4 py-3 text-white">
        <div className="flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-sm font-bold leading-tight">
              Paying too much?
            </p>
            <p className="truncate text-[13px] text-white">
              Free benchmark in 2 minutes.
            </p>
          </div>
          <a
            href="#quote-form"
            onClick={dismiss}
            className="btn-primary shrink-0 min-h-[44px] px-4 py-3 text-sm"
          >
            Check my rate
          </a>
          <button
            type="button"
            onClick={dismiss}
            aria-label="Close"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-white hover:bg-white/10"
          >
            <X size={18} aria-hidden="true" />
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
      <div className="absolute inset-0 bg-ink/80" onClick={dismiss} />

      <div className="relative max-h-[calc(100dvh-2rem)] w-full max-w-[31rem] overflow-y-auto rounded-3xl bg-white p-6 sm:p-8 [&_.field]:py-2.5 [&_.field]:text-[15px]">
        <button
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-3 flex h-11 w-11 items-center justify-center rounded-full text-ink hover:bg-paper"
          aria-label="Close"
        >
          <X size={20} aria-hidden="true" />
        </button>

        <h2 id="popup-title" className="pr-10 text-[1.6rem] font-black leading-[1.1] tracking-[-0.02em] text-ink sm:text-[1.75rem]">
          Before you go, see what your rate should be
        </h2>

        <p className="mt-2 mb-5 text-[15px] leading-relaxed text-ink-muted">
          A free two-minute benchmark against the current market. No obligation
          to switch.
        </p>

        {submitted ? (
          <div className="rounded-2xl bg-energy-soft p-5 text-center" role="status">
            <p className="font-bold text-ink">
              Thanks, we&apos;ll be in touch shortly.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <div className="relative mb-4 space-y-3">
              {/* Honeypot */}
              <div aria-hidden="true" className="absolute w-px h-px overflow-hidden -left-[9999px]">
                <label htmlFor="p-website">Website</label>
                <input id="p-website" type="text" tabIndex={-1} autoComplete="off"
                  value={formData.website}
                  onChange={e => setFormData({ ...formData, website: e.target.value })} />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
              <div>
                <label htmlFor="p-name" className="field-label">Your name</label>
                <input id="p-name" type="text" autoComplete="name"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  className="field" />
              </div>

              <div>
                <label htmlFor="p-phone" className="field-label">Phone number</label>
                <input id="p-phone" type="tel" inputMode="tel" autoComplete="tel"
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                  className="field" />
              </div>
              </div>

              <div className="grid grid-cols-2 gap-3 [&>div]:min-w-0">
                <div>
                  <label htmlFor="p-service" className="field-label">Service</label>
                  <select id="p-service" value={formData.service}
                    onChange={e => setFormData({ ...formData, service: e.target.value })}
                    className="field">
                    {SERVICE_OPTIONS.map(o => (
                      <option key={o.value} value={o.value}>{o.value ? o.label : 'Select'}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor="p-ced" className="field-label">Contract ends</label>
                  <select id="p-ced" value={formData.contractEndDate}
                    onChange={e => setFormData({ ...formData, contractEndDate: e.target.value })}
                    className="field">
                    {CED_OPTIONS.map(o => (
                      <option key={o.value} value={o.value}>{o.value ? o.label : 'Select'}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {failed && (
              <p role="alert" className="mb-4 rounded-xl bg-brass-soft px-4 py-3 text-sm font-semibold text-ink">
                Something went wrong. Please call us on {SITE.phone}.
              </p>
            )}

            <button type="submit" disabled={loading} className="btn-primary mb-1 w-full py-3.5 text-base">
              {loading ? 'Sending…' : 'Get my free benchmark'}
              {!loading && <ArrowRight size={16} aria-hidden="true" />}
            </button>

            <button
              type="button"
              onClick={dismiss}
              className="min-h-[44px] w-full text-center text-sm text-ink hover:text-brand"
            >
              No thanks
            </button>
          </form>
        )}

        <p className="mt-2 flex items-center justify-center gap-2 text-[13px] text-ink-muted">
          <Lock size={12} aria-hidden="true" />
          We&apos;ll only contact you about your quote.
        </p>
      </div>
    </div>
  )
}
