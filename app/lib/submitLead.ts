// app/lib/submitLead.ts
//
// ENDPOINT ORDER: PHP first, Next API route second. See submitLead() below —
// under `output: 'export'` the Next route does not exist at runtime.
//
// FIXED: the type and the API route disagreed on field names, so data was
// being sent and silently discarded. Every field below is now handled by
// app/api/submit-lead/route.ts. If you add a field here, add it there too —
// the LEAD_FIELDS array in the route is the contract.
//
// Renamed (old client name → canonical name):
//   wasteStreams    → wasteType
//   wasteFrequency  → wasteFrequency   (route updated to match)
//   wasteSpend      → wasteSpend       (route updated to match)
//   coverType       → coverNeeded
//   contractEnd     → contractEndDate  (never existed; use this)
//   contactName     → name             (never existed; use this)
//
// Newly wired through (previously dropped by the route):
//   energyType, currentSupplier, insProvider, renewalDate, turnover,
//   wasteProvider, broadbandNotes, bestTime

export type LeadPayload = {
  source: string

  // Common
  name?: string
  fullName?: string
  businessName?: string
  email?: string
  phone?: string
  postcode?: string
  message?: string
  service?: string
  businessType?: string
  bestTime?: string
  /** Marketing consent. Required before adding anyone to an email sequence. */
  gdpr?: boolean | string
  /** Honeypot — must stay empty. Bots fill it; humans never see it. */
  website?: string

  // Every key below is in $LEAD_FIELDS in public/api/submit-lead.php.
  // Keys that the endpoint does not accept were removed on 6 Nov 2026
  // (coverType, wasteStreams, monthlySpend, broadband*, wasteVolume, finance
  // fields): sending them compiled fine but the data was silently dropped,
  // which hid real bugs in four forms. Now a wrong key is a type error.

  // Energy
  energyType?: string
  currentSupplier?: string
  contractEndDate?: string
  /** Free text, e.g. "£450 per month (monthly figure)". */
  annualSpend?: string
  meterNumber?: string
  usage?: string

  // Insurance
  coverNeeded?: string
  insProvider?: string
  renewalDate?: string
  employees?: string
  turnover?: string

  // Waste
  wasteType?: string
  wasteProvider?: string
  wasteFrequency?: string
  wasteSpend?: string
  binSize?: string

  // Broadband
  broadbandType?: string
  broadbandNotes?: string
  currentSpeed?: string

  // Partners
  partnerType?: string
  clientsRange?: string

  // Careers — field sales / telesales applications (/careers/).
  // Added to $LEAD_FIELDS in api/submit-lead.php AND LEAD_FIELDS in
  // api/submit-lead/route.ts. All three must agree or the field is sent
  // and silently discarded, which is the bug the notes above describe.
  roleType?: string
  ukBased?: string
  rightToWork?: string
  selfEmployedOk?: string
  salesYears?: string
  salesBackground?: string
  commissionOnly?: string
  hoursPerWeek?: string
  startDate?: string

  /**
   * Optional CV (/careers/ only). A real File, not a string.
   *
   * Sent ONLY on the PHP path, as a multipart file part named `cv`. The PHP
   * endpoint validates it (5 MB, PDF / DOC / DOCX by magic bytes) and attaches
   * it to the application email. The Next route fallback is JSON and cannot
   * carry a file — on the live static host that route does not exist anyway,
   * so the fallback never runs; if the site ever moves to a Node host, the
   * application still arrives there, just without the attachment.
   */
  cv?: File
}

/** Client-side cap. Must match $CV_MAX_BYTES in api/submit-lead.php. */
export const CV_MAX_BYTES = 5 * 1024 * 1024
export const CV_ACCEPT = '.pdf,.doc,.docx'

/**
 * Submit a lead.
 *
 * Returns true only when the endpoint confirms the lead was accepted. All
 * eight forms check this as a boolean, so the signature stays boolean.
 */
/**
 * Sends the lead, then records a GA4 `generate_lead` conversion on success.
 * trackLead() does nothing unless the visitor accepted analytics (GA is only
 * loaded after consent — see components/CookieConsent.tsx).
 */
export async function submitLead(payload: LeadPayload): Promise<boolean> {
  const ok = await sendLead(payload)
  if (ok) trackLead(payload)
  return ok
}

export function trackLead(payload: LeadPayload): void {
  try {
    if (typeof window === 'undefined') return
    const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag
    if (typeof g !== 'function') return
    g('event', 'generate_lead', {
      form: (payload as { source?: string }).source || 'unknown',
      page_path: window.location.pathname,
    })
  } catch {
    /* analytics must never break a submission */
  }
}

async function sendLead(payload: LeadPayload): Promise<boolean> {
  // ORDER MATTERS.
  //
  // next.config.js sets `output: 'export'`, so app/api/submit-lead/route.ts is
  // never emitted — on the live host it 404s. PHP first, because that is what
  // the host actually serves. The Next route remains as a fallback so moving
  // to a Node host keeps working with no code change.
  //
  // A NON-2xx RESPONSE IS NOT AUTOMATICALLY A TRANSPORT FAILURE. If the PHP
  // endpoint replies with JSON it is working, and its answer is final: 429
  // means "slow down", 400 means "that email is malformed". Previously ANY
  // non-ok status fell through to the Next route, which 301'd to
  // /api/submit-lead/ and returned 403 — producing confusing console errors
  // on a request that had actually been handled correctly.
  //
  // We now only fall through on a genuine transport failure or a non-JSON
  // reply, which is what "the endpoint is not there" actually looks like.

  const answered = (text: string): boolean | null => {
    try {
      const j = JSON.parse(text) as { success?: boolean }
      if (typeof j.success === 'boolean') return j.success
    } catch {
      /* not JSON — endpoint missing or host error page */
    }
    return null
  }

  // Primary: PHP endpoint (public/api/submit-lead.php), sent as FormData.
  try {
    const formData = new FormData()
    Object.entries(payload).forEach(([key, value]) => {
      if (value === undefined || value === null || value === '') return
      // A File must be appended as a file part. Passing it through String()
      // — which every other value goes through — sends the literal text
      // "[object File]" and the CV silently never arrives.
      if (value instanceof Blob) {
        formData.append(key, value, value instanceof File ? value.name : 'upload')
      } else {
        formData.append(key, String(value))
      }
    })

    const response = await fetch('/api/submit-lead.php', {
      method: 'POST',
      body: formData,
    })

    const verdict = answered(await response.text())
    if (verdict !== null) return verdict      // endpoint spoke — trust it
    if (response.ok) return true
  } catch (error) {
    console.error('Lead endpoint unreachable:', error)
  }

  // Fallback: Next.js API route. Only exists on a Node host (no static export).
  try {
    const response = await fetch('/api/submit-lead', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      // JSON cannot carry a file. Strip it rather than let JSON.stringify
      // turn it into "{}". See the note on `cv` in LeadPayload.
      body: JSON.stringify({ ...payload, cv: undefined }),
    })

    const verdict = answered(await response.text())
    if (verdict !== null) return verdict
    if (response.ok) return true
  } catch (error) {
    console.error('Fallback route unreachable:', error)
  }

  return false
}