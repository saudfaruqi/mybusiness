// app/privacy/page.tsx
//
// ⚠️ SOLICITOR REVIEW REQUIRED BEFORE PUBLISHING.
// This is a well-structured draft covering UK GDPR and PECR for your actual
// data flows (web forms, bill uploads, Resend, Google Sheets, supplier
// introductions). It is not legal advice. Every bracketed field must be
// an incomplete privacy notice is worse than none, because it states things
// about your business that are not true.
//
// Fields to confirm with your DPO or solicitor, all in one place:
//   • ICO registration number  → lib/site.ts (SITE.icoNumber)
//   • Registered office        → lib/site.ts (SITE.address)
//   • Retention periods        → confirm against your actual practice
//   • Analytics                → the cookie section assumes GA4. If you use
//                                something else, or nothing, amend it.
//   • Sub-processors           → confirm the list matches reality

import type { Metadata } from 'next'
import { LegalPage } from '../../components/LegalPage'
import { SITE } from './../lib/site'

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'How mybusinessdeals collects, uses and protects your personal data, your rights under UK GDPR, and how to contact us or complain.',
  alternates: { canonical: `${SITE.url}/privacy` },
  // Not indexed: it stays in the footer for customers (as Ofgem requires), but
  // in Google it was taking the brand search's only sitelink slot.
  robots: { index: false, follow: true },
}

const UPDATED = '23 July 2026'

export default function PrivacyPage() {
  const ico = SITE.icoNumber ? SITE.icoNumber : null
  const addr =
    SITE.address.street && SITE.address.locality && SITE.address.region && SITE.address.postcode
      ? `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.postcode}`
      : null

  return (
    <LegalPage
      title="Privacy policy"
      updated={UPDATED}
      intro="How we collect, use and protect your information — and the rights you have over it."
    >
      <h2>1. Who we are</h2>
      <p>
        This site is operated by <strong>{SITE.legalName}</strong>, trading as{' '}
        <strong>{SITE.name}</strong>, a company registered in England and Wales
        under company number <strong>{SITE.companiesHouseNumber}</strong>
        {addr ? <> with its registered office at {addr}</> : null}.
      </p>
      <p>
        For the purposes of UK data protection law we are the{' '}
        <strong>data controller</strong> for the personal data described in this
        notice. {ico ? <>We are registered with the Information Commissioner&apos;s Office under registration number <strong>{ico}</strong>.</> : null}
      </p>
      <p>
        You can contact us about anything in this policy at{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or {SITE.phone}.
      </p>

      <h2>2. What this policy covers</h2>
      <p>
        This policy explains what we do with information about you when you use
        our website, request a quote, upload a bill, speak to one of our
        advisors, or are contacted by us about your business utilities.
      </p>
      <p>
        We are an <strong>introducer</strong>, not a supplier, insurer or
        lender. Where we introduce you to a supplier and you enter into a
        contract with them, that supplier becomes a data controller in its own
        right for the information it holds about you. Its own privacy notice
        will apply to that relationship, and we will tell you who they are.
      </p>

      <h2>3. Information we collect</h2>

      <h3>Information you give us</h3>
      <ul>
        <li>
          <strong>Contact details</strong> — your name, business name, phone
          number, email address and business postcode.
        </li>
        <li>
          <strong>Business details</strong> — business type, number of
          employees, approximate turnover, and the services you are interested
          in.
        </li>
        <li>
          <strong>Supply and contract details</strong> — your current supplier,
          contract end date, unit rates, consumption, monthly spend, cover
          type, waste streams and collection frequency, connection type and
          speed, depending on the service.
        </li>
        <li>
          <strong>Uploaded documents</strong> — where you choose to upload a
          bill or invoice. See section 4.
        </li>
        <li>
          <strong>Anything else you tell us</strong> — in a message, on a call,
          or by email.
        </li>
      </ul>

      <h3>Information we collect automatically</h3>
      <ul>
        <li>
          Your IP address, submission timestamp, and which page or form the
          enquiry came from. We record this to help prevent fraudulent and
          automated submissions.
        </li>
        <li>
          Statistical analytics data about how the site is used, unless you
          opt out. See section 10.
        </li>
      </ul>

      <h3>Information from other sources</h3>
      <ul>
        <li>
          <strong>Publicly available business information</strong> — for
          example Companies House records, publicly listed business contact
          details, and business directories, which we use to identify and
          contact businesses that may benefit from our service.
        </li>
        <li>
          <strong>Suppliers and industry data</strong> — where you authorise us
          to act on your behalf, suppliers and industry databases may provide
          us with information about your existing supply, meter details and
          contract dates.
        </li>
      </ul>

      <h2>4. Bills and documents you upload</h2>
      <p>
        Uploading a bill is optional. It is genuinely useful to us because it
        contains the information needed to benchmark your rates accurately
        rather than estimate them — your supplier, unit rates, consumption,
        meter numbers and contract dates.
      </p>
      <p>
        Because a bill can also contain your site address, account number and
        other identifying details, we treat uploads with particular care:
      </p>
      <ul>
        <li>Files are stored outside the publicly accessible area of our website.</li>
        <li>Access is restricted to staff who need it to prepare your quote.</li>
        <li>
          We accept PDF, JPG and PNG files up to 10&nbsp;MB. Please do not
          upload documents containing information we have not asked for.
        </li>
        <li>
          Uploaded documents are deleted in line with the retention periods in
          section 8.
        </li>
      </ul>
      <p>
        If you would prefer not to upload anything, you can give us the same
        details over the phone.
      </p>

      <h2>5. Why we use your information, and our lawful basis</h2>
      <p>
        Under UK GDPR we must have a lawful basis for each use of your personal
        data. Ours are set out below.
      </p>
      <table>
        <thead>
          <tr>
            <th>What we do</th>
            <th>Lawful basis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Respond to your enquiry and prepare a quote or benchmark review</td>
            <td>Steps taken at your request prior to entering a contract, and our legitimate interests in operating our business</td>
          </tr>
          <tr>
            <td>Approach suppliers on your behalf and arrange a contract</td>
            <td>Performance of our agreement with you, or steps taken at your request</td>
          </tr>
          <tr>
            <td>Contact businesses that may benefit from our service, using publicly available business contact details</td>
            <td>Our legitimate interests in marketing business-to-business services, balanced against your interests and rights</td>
          </tr>
          <tr>
            <td>Send you market updates, renewal reminders and marketing</td>
            <td>Your consent, or our legitimate interests where permitted for existing business customers</td>
          </tr>
          <tr>
            <td>Keep records of contracts, commission and complaints</td>
            <td>Legal obligation, and our legitimate interests in defending claims</td>
          </tr>
          <tr>
            <td>Prevent fraudulent and automated form submissions</td>
            <td>Our legitimate interests in protecting our systems</td>
          </tr>
          <tr>
            <td>Analytics and improving the website</td>
            <td>Your consent</td>
          </tr>
        </tbody>
      </table>
      <p>
        Where we rely on legitimate interests, we have considered whether that
        interest is overridden by your rights. You can object to any processing
        based on legitimate interests — see section 9.
      </p>

      <h2>6. Marketing and your choices</h2>
      <p>
        If you ask us for a quote, we will contact you about that quote. That
        is service communication, not marketing, and you cannot opt out of it
        while your enquiry is open — though you can ask us to close it at any
        time.
      </p>
      <p>
        <strong>Marketing is separate.</strong> We will only add you to market
        updates and renewal reminders where you have opted in, or where the law
        permits us to contact your business without prior consent. Every
        marketing email we send identifies us clearly and contains a working
        unsubscribe link.
      </p>
      <p>
        You can opt out at any time by clicking unsubscribe, replying to any
        email, or emailing{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We act on opt-outs
        promptly and keep a suppression list so you are not contacted again in
        error.
      </p>
      <p>
        You can also register with the{' '}
        <a
          href="https://www.tpsonline.org.uk/"
          target="_blank"
          rel="noopener noreferrer"
        >
          Telephone Preference Service
        </a>{' '}
        or Corporate TPS to reduce marketing calls generally.
      </p>

      <h2>7. Who we share your information with</h2>
      <p>We share personal data only where we need to:</p>
      <ul>
        <li>
          <strong>Suppliers and providers</strong> — energy suppliers,
          insurers, waste carriers, connectivity providers so they can quote for your business. We tell you who has
          been approached.
        </li>
        <li>
          <strong>Service providers acting on our instructions</strong> —
          including our website host, email delivery provider, and the
          spreadsheet and CRM tools we use to manage enquiries. These act as
          processors under contract and may not use your data for their own
          purposes.
        </li>
        <li>
          <strong>Professional advisors</strong> — accountants, auditors and
          lawyers, where necessary.
        </li>
        <li>
          <strong>Regulators and authorities</strong> — where we are required
          to by law, or to establish or defend legal claims.
        </li>
      </ul>
      <p>
        <strong>We do not sell your personal data.</strong> We do not share it
        with unrelated third parties for their own marketing.
      </p>

      <h2>8. How long we keep it</h2>
      <p>
        We keep personal data only as long as we need it. Our general periods
        are:
      </p>
      <table>
        <thead>
          <tr>
            <th>Information</th>
            <th>Retention period</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Enquiries that do not proceed</td>
            <td>24 months, to allow contact ahead of your next renewal</td>
          </tr>
          <tr>
            <td>Customer and contract records</td>
            <td>6 years after the contract ends, for limitation and tax purposes</td>
          </tr>
          <tr>
            <td>Uploaded bills and invoices</td>
            <td>Deleted once your quote is complete or the contract is arranged</td>
          </tr>
          <tr>
            <td>Marketing suppression list</td>
            <td>Indefinitely, so we can honour your opt-out</td>
          </tr>
          <tr>
            <td>Complaints records</td>
            <td>3 years from resolution</td>
          </tr>
        </tbody>
      </table>
      {/* Dev note (not rendered): the retention periods above are
          industry-typical defaults, not confirmed operational fact. Check
          each row against your actual practice before relying on this page —
          a published retention promise you do not keep is a compliance risk
          in itself. */}
      <p>
        When a retention period ends we delete the data or anonymise it so it
        can no longer identify you.
      </p>

      <h2>9. Your rights</h2>
      <p>Under UK data protection law you have the right to:</p>
      <ul>
        <li><strong>Access</strong> — ask for a copy of the personal data we hold about you.</li>
        <li><strong>Rectification</strong> — ask us to correct information that is wrong or incomplete.</li>
        <li><strong>Erasure</strong> — ask us to delete your data, where there is no overriding reason to keep it.</li>
        <li><strong>Restriction</strong> — ask us to pause processing while a concern is resolved.</li>
        <li><strong>Object</strong> — object to processing based on legitimate interests, and to direct marketing at any time.</li>
        <li><strong>Portability</strong> — receive certain data in a portable format.</li>
        <li><strong>Withdraw consent</strong> — where we rely on consent, withdraw it at any time.</li>
      </ul>
      <p>
        To exercise any of these, email{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a>. We will respond
        within one month. There is normally no charge. We may need to verify
        your identity first.
      </p>

      <h2>10. Cookies and analytics</h2>
      <p>
        Cookies are small files stored on your device. We use them sparingly.
      </p>
      <ul>
        <li>
          <strong>Essential cookies</strong> — needed for the site to work, for
          example remembering that you have dismissed a message. These do not
          require consent.
        </li>
        <li>
          <strong>Analytics cookies</strong> — we use Google Analytics 4
          (provided by Google) solely to collect statistics about how the site
          is used, such as which pages are most helpful and which forms are
          submitted, so we can improve it. Its cookies are named{' '}
          <code>_ga</code> and <code>_ga_…</code> and last up to two years.
          Google&rsquo;s advertising features, Google signals and ad
          personalisation are switched off, and the data is not used to
          profile you or for advertising. Under the Privacy and Electronic
          Communications Regulations as amended by the Data (Use and Access)
          Act 2025, cookies used only for this statistical purpose do not
          need prior consent, but you can object at any time, free of charge
          (see below). We do not use advertising cookies.
        </li>
      </ul>
      <p>
        <strong>To opt out of analytics,</strong> use the &ldquo;Analytics
        opt-out&rdquo; link at the bottom of every page. One click turns
        Google Analytics off for your browser and deletes its cookies. If your
        browser sends a Global Privacy Control signal, we treat that as an
        opt-out automatically. You can also control or delete cookies through
        your browser settings. Blocking essential cookies may stop parts of
        the site working.
      </p>

      <h2>11. International transfers</h2>
      <p>
        Some of our service providers are based outside the UK, including in
        the United States. Where personal data is transferred outside the UK we
        make sure appropriate safeguards are in place — such as the UK
        International Data Transfer Agreement or Addendum, or transfers to
        countries the UK government has decided provide adequate protection.
      </p>
      <p>
        You can ask us for details of the safeguards applying to a particular
        transfer.
      </p>

      <h2>12. Security</h2>
      <p>
        We take appropriate technical and organisational measures to protect
        your information, including encrypted connections to our website,
        access controls limiting who can see enquiry data, and storing uploaded
        documents outside the publicly accessible area of our site.
      </p>
      <p>
        No system is completely secure. If a breach occurs that is likely to
        result in a risk to your rights, we will notify the ICO and, where
        required, you.
      </p>

      <h2>13. Children</h2>
      <p>
        Our services are for businesses. We do not knowingly collect data about
        anyone under 18. If you believe we have, contact us and we will delete
        it.
      </p>

      <h2>14. Changes to this policy</h2>
      <p>
        We may update this policy from time to time. The date at the top shows
        when it was last changed. Where changes are significant we will make
        that clear on this page.
      </p>

      <h2>15. Complaints</h2>
      <p>
        If you are unhappy with how we have handled your personal data, please
        tell us first at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> so we
        can put it right. Our full{' '}
        <a href="/complaints/">complaints procedure</a> sets out how we handle
        complaints generally.
      </p>
      <p>
        You also have the right to complain to the Information Commissioner&apos;s
        Office at any time:
      </p>
      <ul>
        <li>
          <a href="https://ico.org.uk/make-a-complaint/" target="_blank" rel="noopener noreferrer">
            ico.org.uk/make-a-complaint
          </a>
        </li>
        <li>Helpline: 0303 123 1113</li>
        <li>
          Information Commissioner&apos;s Office, Wycliffe House, Water Lane,
          Wilmslow, Cheshire, SK9 5AF
        </li>
      </ul>
    </LegalPage>
  )
}