import { Link } from "react-router-dom"
import { LegalDocument } from "../components/LegalDocument"
import { company } from "../data/company"

export function TermsPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Terms & Conditions"
      updated="28 September 2026"
      path="/terms"
    >
      <section>
        <h2>1. About these terms</h2>
        <p>
          These Terms & Conditions govern access to and use of the website{" "}
          {company.websiteLabel} and the software products and services offered by{" "}
          {company.name} (“we”, “us”, “our”), owned and operated by {company.owner}. By
          accessing this website or purchasing any product or service from us, you agree to
          these terms.
        </p>
      </section>

      <section>
        <h2>2. Business details</h2>
        <ul>
          <li>Business name: {company.name}</li>
          <li>Business owner: {company.owner}</li>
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
        </ul>
      </section>

      <section>
        <h2>3. Products and services</h2>
        <p>
          {company.name} designs, builds, and sells industry software on a shared SaaS
          platform. Products may include cloud-hosted access, remote installation on a
          dedicated VPS, licences, and related support. Exact scope, features, and fees are
          as described on the website or in a written quotation at the time of purchase.
        </p>
      </section>

      <section>
        <h2>4. Accounts and access</h2>
        <p>
          You are responsible for providing accurate information, keeping login credentials
          confidential, and for all activity under your account. You must not misuse the
          services, attempt unauthorised access, reverse engineer the software except as
          permitted by law, or use the products for unlawful purposes.
        </p>
      </section>

      <section>
        <h2>5. Fees and payment</h2>
        <p>
          Prices are as published on the website or as agreed in writing. Payments may be
          collected through authorised payment gateways such as Razorpay. You agree to pay
          the applicable installation, licence, and other charges. Taxes (including GST,
          where applicable) may be charged in addition to listed fees.
        </p>
      </section>

      <section>
        <h2>6. Intellectual property</h2>
        <p>
          All software, trademarks, branding, documentation, and website content remain the
          property of {company.name} / {company.owner} or their licensors. Purchase of a
          licence grants you a limited, non-exclusive, non-transferable right to use the
          product as agreed — it does not transfer ownership of the software.
        </p>
      </section>

      <section>
        <h2>7. Acceptable use</h2>
        <p>
          You agree not to interfere with the platform, overload infrastructure, share access
          beyond your licence, or process data in violation of applicable law. We may suspend
          or terminate access for material breach of these terms.
        </p>
      </section>

      <section>
        <h2>8. Disclaimer and limitation of liability</h2>
        <p>
          Services are provided on a commercially reasonable basis. To the fullest extent
          permitted by law, {company.name} is not liable for indirect, incidental, special,
          or consequential damages, or loss of profits, data, or business arising from use
          of the website or products. Our total liability for any claim relating to a
          purchase shall not exceed the fees paid by you for that purchase in the three
          months preceding the claim.
        </p>
      </section>

      <section>
        <h2>9. Related policies</h2>
        <p>
          These terms should be read with our{" "}
          <Link className="text-brand hover:underline" to="/privacy">
            Privacy Policy
          </Link>
          ,{" "}
          <Link className="text-brand hover:underline" to="/shipping">
            Shipping Policy
          </Link>
          , and{" "}
          <Link className="text-brand hover:underline" to="/refund">
            Refund & Cancellation Policy
          </Link>
          .
        </p>
      </section>

      <section>
        <h2>10. Governing law</h2>
        <p>
          These terms are governed by the laws of India. Courts in {company.jurisdiction}{" "}
          shall have exclusive jurisdiction, subject to applicable law.
        </p>
      </section>

      <section>
        <h2>11. Contact</h2>
        <p>
          For questions about these terms, contact {company.owner} at{" "}
          <a className="text-brand hover:underline" href={`mailto:${company.email}`}>
            {company.email}
          </a>{" "}
          or see our{" "}
          <Link className="text-brand hover:underline" to="/contact">
            Contact Us
          </Link>{" "}
          page.
        </p>
      </section>
    </LegalDocument>
  )
}
