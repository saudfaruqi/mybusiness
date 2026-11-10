// app/terms/page.tsx
//
// ⚠️ SOLICITOR REVIEW REQUIRED BEFORE PUBLISHING.
// This draft is written around your actual model — a multi-service introducer
// paid by commission — and deliberately leads on commission transparency,
// because that is your stated market position and a claim you must be able
// to stand behind contractually as well as in marketing.
//
// THE CLAUSES THAT NEED PROFESSIONAL INPUT
//   • Section 3 ( and insurance) — whether you are FCA authorised, an
//     appointed representative, or relying on an exclusion, changes what you
//     may lawfully say and do. Get this checked. Getting it wrong is a
//     regulatory matter, not a drafting one.
//   • Section 5 (commission) — must match what you actually disclose, and
//     Ofgem's microbusiness rules on written commission disclosure.
//   • Section 12 (ADR) — name your real redress scheme, or delete it.
//   • Section 11 (liability) — limitation clauses must be reasonable under
//     the Unfair Contract Terms Act 1977 to be enforceable.
//
// Depends on SITE.adrScheme and SITE.address in lib/site.ts

import type { Metadata } from 'next'
import { LegalPage } from '../../components/LegalPage'
import { SITE } from './../lib/site'

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description:
    'The terms on which mybusinessdeals provides its business utility comparison and introduction service, including how we are paid.',
  alternates: { canonical: `${SITE.url}/terms` },
  // Not indexed: it stays in the footer for customers (as Ofgem requires), but
  // in Google it was taking the brand search's only sitelink slot.
  robots: { index: false, follow: true },
}

const UPDATED = '23 July 2026'

export default function TermsPage() {
  const addr = SITE.address.street
    ? `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.region}, ${SITE.address.postcode}`
    : null
  const adr = SITE.adrScheme || null

  return (
    <LegalPage
      title="Terms & conditions"
      updated={UPDATED}
      intro="The terms on which we provide our comparison and introduction service — including, in plain English, how we get paid."
    >
      <h2>1. About us</h2>
      <p>
        This website is operated by <strong>{SITE.legalName}</strong>, trading
        as <strong>{SITE.name}</strong>, registered in England and Wales under
        company number <strong>{SITE.companiesHouseNumber}</strong>
        {addr ? <>, registered office {addr}</> : null}.
      </p>
      <p>
        Contact us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or{' '}
        {SITE.phone}.
      </p>

      <h2>2. These terms</h2>
      <p>
        These terms apply when you use this website, request a quote, or ask us
        to compare or arrange business services on your behalf. By doing any of
        those things you accept these terms.
      </p>
      <p>
        Our service is for <strong>businesses</strong>. It is not intended for
        consumers acting outside the course of a business, and consumer
        protections that apply to household customers do not apply here.
      </p>

      <h2>3. What we do — and what we do not do</h2>
      <p>
        We are an <strong>introducer and comparison service</strong>. We compare
        offers from a panel of suppliers and providers and, where you ask us
        to, arrange a contract on your behalf.
      </p>
      <p>
        <strong>We are not a supplier.</strong> We do not supply gas,
        electricity, waste collection or connectivity. We do not underwrite
        insurance and we do not lend money. Any contract for those services is
        between you and the supplier, insurer or lender — not with us.
      </p>
      <p>
        This means the supplier is responsible for delivering the service,
        billing you, and handling faults, claims and service issues under their
        own terms. We will help where we can, but we cannot be responsible for
        their performance.
      </p>
      <p>
        {/* REGULATORY STATUS — confirm before publishing. State plainly whether
            you are FCA authorised (with your firm reference number), an
            appointed representative of an authorised firm (name them), or
            relying on an exclusion for insurance introductions. Do
            not publish a claim you cannot evidence — implying FCA
            authorisation you do not hold is a criminal offence under the
            Financial Services and Markets Act 2000. The paragraph below is
            deliberately non-committal until that status is confirmed. */}
        Where we introduce you to insurance products as part of
        our service, we do so only within the scope permitted by law. Full
        details of our regulatory position, including any relevant
        authorisation or exclusion, are available from us on request.
      </p>

      <h2>4. Quotes and comparisons</h2>
      <p>
        Quotes we provide are <strong>indicative until confirmed</strong> by
        the supplier. Prices in the energy and connectivity markets move
        frequently and a quote may be withdrawn or repriced before a contract
        is signed.
      </p>
      <p>
        We compare a panel of suppliers. That panel is wide but it is not every
        supplier in the market, and not every supplier will quote for every
        business. You are always free to approach suppliers directly and to
        compare our quote against others.
      </p>
      <p>
        Any savings figure we give is an estimate based on the information you
        provide and the rates available at that time. Actual savings depend on
        your consumption and the contract you ultimately sign. We cannot
        guarantee a saving, and we will tell you if we think your existing deal
        is already competitive.
      </p>
      <p>
        Nothing on this website is advice about which product is suitable for
        your business. It is information to help you decide.
      </p>

      <h2>5. How we are paid</h2>
      <p>
        <strong>Our comparison service is free to you.</strong> We are paid a
        commission by the supplier when you enter into a contract we have
        arranged. You do not pay us a fee.
      </p>
      <p>
        For energy contracts, commission is usually included in the unit rate
        you are quoted — an amount per kilowatt hour added to the supplier&apos;s
        rate. It is not an additional charge on top of the price you are shown.
      </p>
      <p>
        <strong>We will tell you what we earn.</strong> Before you sign, we
        will disclose in writing the commission we will receive on your
        contract, so you can judge the deal with that in front of you. If you
        have not received that disclosure, ask us for it before signing —
        and please tell us, because you should not have to.
      </p>
      <p>
        Because commission varies between suppliers, we may have a financial
        interest in which supplier you choose. We tell you what we earn
        precisely so you can weigh our recommendation with that in mind.
      </p>
      {/* Dev note (not rendered): confirm this section reflects your
          actual practice and Ofgem's microbusiness commission disclosure
          requirements. A published promise you do not keep is worse than no
          promise. */}

      <h2>6. Letter of Authority</h2>
      <p>
        To get accurate quotes we usually need a Letter of Authority (LOA).
        This authorises us to obtain information about your existing supply
        from your current supplier and to approach other suppliers on your
        behalf.
      </p>
      <p>An LOA:</p>
      <ul>
        <li>does not switch your supply or commit you to anything;</li>
        <li>does not give us permission to sign a contract for you;</li>
        <li>can be withdrawn by telling us in writing at any time.</li>
      </ul>
      <p>
        Only someone authorised to act for the business should sign an LOA.
      </p>

      <h2>7. Your responsibilities</h2>
      <p>By using our service you confirm that:</p>
      <ul>
        <li>you are authorised to act on behalf of the business concerned;</li>
        <li>
          the information you give us is accurate and complete — quotes are
          based on it, and inaccurate information produces inaccurate quotes;
        </li>
        <li>
          you will tell us promptly if your circumstances change during the
          quote process;
        </li>
        <li>
          you will read the supplier&apos;s contract terms before signing. Those
          terms, not ours, govern your supply.
        </li>
      </ul>

      <h2>8. Using this website</h2>
      <p>You must not:</p>
      <ul>
        <li>use the site unlawfully or fraudulently;</li>
        <li>submit false information, or another business&apos;s details without authority;</li>
        <li>
          attempt to gain unauthorised access to the site, its servers, or any
          connected system;
        </li>
        <li>
          introduce malicious code, or use automated means to scrape or
          overload the site;</li>
        <li>copy or reuse our content other than as permitted in section 9.</li>
      </ul>

      <h2>9. Intellectual property</h2>
      <p>
        All content on this website — text, design, graphics, logos and
        layout — is owned by us or licensed to us and is protected by
        copyright and trade mark law. You may view and print pages for your own
        business use. You may not reproduce, republish or commercially exploit
        our content without our written permission.
      </p>
      <p>
        Supplier names and logos are the property of their respective owners
        and appear for identification only.
      </p>

      <h2>10. Availability and accuracy</h2>
      <p>
        We aim to keep the site available and accurate but we do not guarantee
        uninterrupted access. We may suspend, withdraw or change any part of it
        without notice.
      </p>
      <p>
        Market information, including any rates or benchmarks we publish, is
        provided for general guidance and is accurate as at the date shown.
        Rates change. Always confirm current pricing before making a decision.
      </p>
      <p>
        Where we link to other websites, we do not control them and are not
        responsible for their content.
      </p>

      <h2>11. Our liability</h2>
      <p>
        Nothing in these terms limits or excludes our liability for death or
        personal injury caused by our negligence, for fraud or fraudulent
        misrepresentation, or for anything else that cannot lawfully be limited.
      </p>
      <p>Subject to that, and because our service is provided to businesses:</p>
      <ul>
        <li>
          we are not liable for loss of profit, loss of business, business
          interruption, or loss of anticipated savings;
        </li>
        <li>
          we are not liable for the acts, omissions, service quality, billing
          or insolvency of any supplier, insurer or lender you contract with;
        </li>
        <li>
          we are not liable for any indirect or consequential loss, however
          caused;
        </li>
        <li>
          our total liability arising out of or in connection with our service
          is limited to the amount of commission we received in respect of the
          contract to which the claim relates.
        </li>
      </ul>
      {/* Dev note (not rendered): a limitation clause is only
          enforceable if reasonable under the Unfair Contract Terms Act 1977.
          Have this reviewed by a solicitor before relying on it. */}

      <h2>12. Complaints</h2>
      <p>
        If something goes wrong, tell us. Email{' '}
        <a href={`mailto:${SITE.email}`}>{SITE.email}</a> or call {SITE.phone}.
        Our <a href="/complaints/">complaints procedure</a> sets out how we
        handle complaints and how long we take.
      </p>
      {adr ? (
        <p>
          If we cannot resolve your complaint, you may be able to refer it to{' '}
          <strong>{adr}</strong>, an independent dispute resolution scheme, free
          of charge.
        </p>
      ) : (
        <p>
        </p>
      )}

      <h2>13. Data protection</h2>
      <p>
        We handle personal data in line with our{' '}
        <a href="/privacy/">privacy policy</a>, which explains what we collect,
        why, who we share it with, and your rights.
      </p>

      <h2>14. Changes to these terms</h2>
      <p>
        We may amend these terms from time to time. The version in force is the
        one published here, dated at the top of this page. The terms that apply
        to a particular enquiry are those in force when you made it.
      </p>

      <h2>15. General</h2>
      <p>
        If any provision of these terms is found to be unenforceable, the rest
        remain in force. A delay in enforcing our rights is not a waiver of
        them. These terms do not create rights for any third party.
      </p>

      <h2>16. Governing law</h2>
      <p>
        These terms and any dispute arising from them are governed by the law
        of England and Wales, and the courts of England and Wales have
        exclusive jurisdiction.
      </p>
    </LegalPage>
  )
}