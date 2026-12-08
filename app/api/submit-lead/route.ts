// app/api/submit-lead/route.ts
//
// FIXES
//  1. FIELD ALIGNMENT. The old handler ignored currentSupplier, energyType,
//     insProvider, renewalDate, turnover, wasteProvider and broadbandNotes —
//     they were in LeadPayload, sent by the forms, and silently dropped. It
//     also used different names for waste/insurance fields than the client
//     did. Everything now flows through one LEAD_FIELDS contract.
//  2. HTML ESCAPING. buildEmailHtml interpolated raw user input into the
//     notification email. Anyone could submit HTML — including a link — and
//     it rendered inside an email arriving from your own domain. That's a
//     phishing vector aimed at your own team. All values are escaped now.
//  3. HONEYPOT. A public endpoint that sends email through Resend with no
//     spam protection burns your quota and can damage sender reputation.
//     Bots fill the hidden `website` field; those submissions are dropped
//     silently with a 200 so the bot doesn't retry.
//  4. AWAITED SHEET WEBHOOK. It was fire-and-forget. On serverless the
//     function can terminate before the request completes, so rows went
//     missing at random. Now awaited with a timeout.
//  5. ALLOWED_ORIGIN default corrected to www — it pointed at the non-www
//     host while the site serves www.
//  6. Basic email/phone sanity checks and a length cap on every field.

import { NextRequest, NextResponse } from 'next/server'
import { Resend } from 'resend'

const NOTIFY_EMAIL = process.env.NOTIFY_EMAIL || 'mybusinessdealsmanagement@gmail.com'
const FROM_EMAIL = process.env.FROM_EMAIL || 'hello@mybusinessdeals.co.uk'
const ALLOWED_ORIGIN = process.env.ALLOWED_ORIGIN || 'https://www.mybusinessdeals.co.uk'
const SHEET_WEBHOOK = process.env.GOOGLE_SHEET_WEBHOOK || ''

const MAX_LEN = 500

/** The single contract between client and server. Add fields here only. */
const LEAD_FIELDS: { key: string; label: string }[] = [
  { key: 'source', label: 'Source' },
  { key: 'name', label: 'Name' },
  { key: 'businessName', label: 'Business' },
  { key: 'email', label: 'Email' },
  { key: 'phone', label: 'Phone' },
  { key: 'service', label: 'Service' },
  { key: 'postcode', label: 'Postcode' },
  { key: 'businessType', label: 'Business type' },
  { key: 'bestTime', label: 'Best time to call' },
  // Energy
  { key: 'energyType', label: 'Energy type' },
  { key: 'currentSupplier', label: 'Current supplier' },
  { key: 'contractEndDate', label: 'Contract end' },
  { key: 'monthlySpend', label: 'Monthly spend' },
  // Insurance
  { key: 'coverNeeded', label: 'Cover needed' },
  { key: 'insProvider', label: 'Current insurer' },
  { key: 'renewalDate', label: 'Renewal date' },
  { key: 'employees', label: 'Employees' },
  { key: 'turnover', label: 'Turnover' },
  // Waste
  { key: 'wasteType', label: 'Waste type' },
  { key: 'wasteProvider', label: 'Current waste provider' },
  { key: 'wasteFrequency', label: 'Collection frequency' },
  { key: 'wasteVolume', label: 'Volume' },
  { key: 'wasteSpend', label: 'Waste spend' },
  // Broadband
  { key: 'broadbandSupplier', label: 'Broadband supplier' },
  { key: 'broadbandSpeed', label: 'Broadband speed' },
  { key: 'broadbandContractEnd', label: 'Broadband contract end' },
  { key: 'broadbandMonthlySpend', label: 'Broadband monthly spend' },
  { key: 'broadbandNotes', label: 'Broadband notes' },
  // Finance
  { key: 'financeType', label: 'Finance type' },
  { key: 'amount', label: 'Amount needed' },
  { key: 'tradingHistory', label: 'Trading history' },
  // Partners
  { key: 'partnerType', label: 'Partner type' },
  { key: 'clientsRange', label: 'Clients to refer' },
  // Careers (/careers/)
  { key: 'roleType', label: 'Role applied for' },
  { key: 'ukBased', label: 'UK based' },
  { key: 'rightToWork', label: 'Right to work in the UK' },
  { key: 'selfEmployedOk', label: 'OK with self-employed commission-only' },
  { key: 'salesYears', label: 'Years in sales' },
  { key: 'salesBackground', label: 'Sales background' },
  { key: 'commissionOnly', label: 'Worked commission-only before' },
  { key: 'hoursPerWeek', label: 'Hours per week available' },
  { key: 'startDate', label: 'Could start' },
]

const corsHeaders = {
  'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
}

export async function OPTIONS() {
  return new NextResponse(null, { status: 204, headers: corsHeaders })
}

/** Escape everything that reaches the email template. */
function esc(v: unknown): string {
  return String(v ?? '')
    .slice(0, MAX_LEN)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

export async function POST(req: NextRequest) {
  const headers = { 'Access-Control-Allow-Origin': ALLOWED_ORIGIN }

  let data: Record<string, string> = {}
  const contentType = req.headers.get('content-type') || ''

  try {
    if (contentType.includes('application/json')) {
      data = await req.json()
    } else {
      const form = await req.formData()
      form.forEach((v, k) => {
        data[k] = String(v)
      })
    }
  } catch {
    return NextResponse.json(
      { success: false, error: 'Invalid request body' },
      { status: 400, headers }
    )
  }

  // Honeypot — silent 200 so bots don't retry.
  if (data.website) {
    return NextResponse.json({ success: true, message: 'Lead received' }, { headers })
  }

  const name = (data.fullName || data.name || '').trim()
  const phone = (data.phone || '').trim()
  const email = (data.email || '').trim()

  if (!name && !phone && !email) {
    return NextResponse.json(
      { success: false, error: 'A name, phone number or email is required' },
      { status: 422, headers }
    )
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return NextResponse.json(
      { success: false, error: 'Please enter a valid email address' },
      { status: 422, headers }
    )
  }
  if (phone && phone.replace(/\D/g, '').length < 9) {
    return NextResponse.json(
      { success: false, error: 'Please enter a valid phone number' },
      { status: 422, headers }
    )
  }

  const lead: Record<string, string> = {}
  for (const { key } of LEAD_FIELDS) {
    lead[key] = String(data[key] ?? '').slice(0, MAX_LEN).trim()
  }
  lead.name = name
  lead.phone = phone
  lead.email = email
  lead.source = lead.source || 'Unknown'
  lead.message = String(data.message ?? '').slice(0, 2000).trim()
  lead.gdpr = data.gdpr === 'true' || data.gdpr === '1' ? 'Yes' : 'No'
  lead.submittedAt = new Date().toISOString()
  lead.ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown'

  // A job application is not a sales lead. Tagging it separately keeps the
  // inbox filterable — applications and leads have different owners and
  // different response times.
  const isApplication = lead.source === 'CareersPage'

  const subjectService = isApplication
    ? lead.roleType || 'Sales role'
    : lead.service || lead.partnerType || lead.financeType || 'General enquiry'
  const subjectName = lead.name || lead.businessName || 'Unknown'

  // Flag the hot ones in the subject line so you can triage from the inbox.
  const hot =
    lead.contractEndDate === 'OutOfContract' || lead.contractEndDate === '0-3m'
  const prefix = isApplication ? '[APPLICATION]' : hot ? '[HOT LEAD]' : '[Lead]'

  const resend = new Resend(process.env.RESEND_API_KEY)
  const { error: resendError } = await resend.emails.send({
    from: `mybusinessdeals <${FROM_EMAIL}>`,
    to: NOTIFY_EMAIL,
    replyTo: lead.email || FROM_EMAIL,
    subject: `${prefix} ${subjectService} | ${subjectName}`,
    html: buildEmailHtml(lead),
  })

  if (resendError) {
    console.error('Resend error:', resendError)
    return NextResponse.json(
      { success: false, error: 'Email delivery failed' },
      { status: 500, headers }
    )
  }

  // Awaited — fire-and-forget drops rows when the serverless function ends.
  if (SHEET_WEBHOOK) {
    try {
      await fetch(SHEET_WEBHOOK, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(lead),
        signal: AbortSignal.timeout(4000),
      })
    } catch (e) {
      console.error('Sheet webhook failed:', e)
      // Lead is already emailed, so still report success to the user.
    }
  }

  return NextResponse.json({ success: true, message: 'Lead received' }, { headers })
}

function row(label: string, value: string) {
  if (!value) return ''
  return `
    <tr>
      <td style="padding:6px 12px 6px 0;font-weight:600;color:#1A1A2E;white-space:nowrap;vertical-align:top">${esc(label)}</td>
      <td style="padding:6px 0;color:#4A4A5E">${esc(value)}</td>
    </tr>`
}

function buildEmailHtml(l: Record<string, string>) {
  const rows = LEAD_FIELDS.map(f => row(f.label, l[f.key])).join('')
  return `<!DOCTYPE html>
<html>
<head><meta charset="UTF-8"></head>
<body style="margin:0;padding:0;background:#F5F5F2;font-family:sans-serif">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#F5F5F2;padding:32px 16px">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="background:#fff;border-radius:16px;overflow:hidden;border-top:4px solid #0057C2">
        <tr style="background:#0057C2">
          <td style="padding:24px 32px">
            <p style="margin:0;font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#0057C2">New lead</p>
            <h1 style="margin:4px 0 0;font-size:22px;font-weight:900;color:#fff">mybusinessdeals</h1>
          </td>
        </tr>
        <tr><td style="padding:32px">
          <p style="margin:0 0 20px;font-size:13px;color:#4A4A5E">
            Submitted via <strong style="color:#0057C2">${esc(l.source)}</strong>.
          </p>
          <table cellpadding="0" cellspacing="0" style="font-size:13px;width:100%">
            ${rows}
            ${row('Marketing consent', l.gdpr)}
          </table>
          ${
            l.message
              ? `<div style="margin-top:20px;padding:16px;background:#F5F5F2;border-radius:10px;border-left:3px solid #0057C2">
            <p style="margin:0 0 6px;font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:2px;color:#4A4A5E">Message</p>
            <p style="margin:0;font-size:13px;color:#1A1A2E">${esc(l.message)}</p>
          </div>`
              : ''
          }
        </td></tr>
        <tr style="background:#F5F5F2">
          <td style="padding:16px 32px;font-size:11px;color:#4A4A5E">
            ${esc(new Date(l.submittedAt).toLocaleString('en-GB', { timeZone: 'Europe/London' }))}
            &nbsp;·&nbsp; IP: ${esc(l.ip)}
          </td>
        </tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}