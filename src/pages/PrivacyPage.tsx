import { Link } from "react-router-dom"
import { LegalDocument } from "../components/LegalDocument"
import { company } from "../data/company"

export function PrivacyPage() {
  return (
    <LegalDocument eyebrow="Legal" title="Privacy Policy" updated="28 September 2026" path="/privacy">
      <section>
        <h2>1. Introduction</h2>
        <p>
          This Privacy Policy explains how {company.name} (“we”, “us”, “our”), owned and
          operated by {company.owner}, collects, uses, and protects personal information when
          you use {company.websiteLabel} or purchase our software products and services.
        </p>
      </section>

      <section>
        <h2>2. Information we collect</h2>
        <p>We may collect:</p>
        <ul>
          <li>Identity and contact details such as name, email address, phone number, and business name</li>
          <li>Billing and payment-related information processed via payment partners (we do not store full card details)</li>
          <li>Communications you send us (forms, emails, support requests)</li>
          <li>Technical data such as IP address, browser type, and pages visited (where analytics or logs are used)</li>
          <li>Account and usage data needed to deliver and support licensed products</li>
        </ul>
      </section>

      <section>
        <h2>3. How we use information</h2>
        <p>We use personal information to:</p>
        <ul>
          <li>Respond to enquiries and provide demos, quotes, and support</li>
          <li>Process orders, payments, invoices, and licence activation</li>
          <li>Deliver digital access credentials and service communications</li>
          <li>Improve our website, products, and customer experience</li>
          <li>Comply with legal, tax, and regulatory obligations</li>
        </ul>
      </section>

      <section>
        <h2>4. Payment processing</h2>
        <p>
          Payments may be processed by third-party providers such as Razorpay. Those
          providers handle payment credentials under their own security and privacy
          practices. We receive confirmation of payment success or failure and limited
          transaction references needed for order fulfilment and accounting.
        </p>
      </section>

      <section>
        <h2>4A. Contact form</h2>
        <p>
          Messages sent through our website contact form are delivered to our team by email
          using our own mail server credentials (SMTP). We use the details you submit only to
          reply to your enquiry and related project communication.
        </p>
      </section>

      <section>
        <h2>5. Sharing of information</h2>
        <p>
          We do not sell personal information. We may share information with service
          providers who help us operate the business (hosting, email, payments, analytics),
          with professional advisers, or when required by law. Sharing is limited to what is
          needed for those purposes.
        </p>
      </section>

      <section>
        <h2>6. Data retention and security</h2>
        <p>
          We retain information for as long as needed to provide services, meet legal
          obligations, resolve disputes, and enforce agreements. We apply reasonable
          administrative and technical safeguards; no method of transmission or storage is
          completely secure.
        </p>
      </section>

      <section>
        <h2>7. Your choices</h2>
        <p>
          You may request access to, correction of, or deletion of personal information we
          hold about you, subject to legal and contractual requirements. Contact us using
          the details below.
        </p>
      </section>

      <section>
        <h2>8. Cookies</h2>
        <p>
          Our website may use cookies or similar technologies that are necessary for basic
          operation or to understand usage. You can control cookies through your browser
          settings.
        </p>
      </section>

      <section>
        <h2>9. Children’s privacy</h2>
        <p>
          Our products and website are directed to businesses and professionals. We do not
          knowingly collect personal information from children for marketing purposes.
        </p>
      </section>

      <section>
        <h2>10. Changes</h2>
        <p>
          We may update this Privacy Policy from time to time. The “Last updated” date at
          the top of this page will reflect the latest revision.
        </p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>
          For privacy requests, contact {company.owner} at {company.name}:
        </p>
        <ul>
          <li>Address: {company.address}</li>
          <li>
            Email:{" "}
            <a className="text-brand hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>
          </li>
          <li>
            Phone:{" "}
            <a className="text-brand hover:underline" href={company.phoneHref}>
              {company.phone}
            </a>
          </li>
          <li>
            <Link className="text-brand hover:underline" to="/contact">
              Contact Us
            </Link>
          </li>
        </ul>
      </section>
    </LegalDocument>
  )
}
