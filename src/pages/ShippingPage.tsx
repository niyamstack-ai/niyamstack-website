import { Link } from "react-router-dom"
import { LegalDocument } from "../components/LegalDocument"
import { company } from "../data/company"

export function ShippingPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Shipping & Digital Delivery"
      updated="16 December 2026"
      path="/shipping"
    >
      <section>
        <h2>1. Digital delivery only</h2>
        <p>
          {company.name}, owned and operated by {company.owner}, sells software products,
          website packages, and related digital services. Fulfilment is digital — account
          access, remote installation, or website go-live — not physical shipping. There is no
          courier, postal, or logistics delivery associated with our orders.
        </p>
      </section>

      <section>
        <h2>2. How products are delivered</h2>
        <p>After successful payment confirmation, delivery typically includes one or more of:</p>
        <ul>
          <li>Licence activation or account access credentials</li>
          <li>Access to Niyamstack Cloud or a scheduled remote installation on a dedicated VPS</li>
          <li>Onboarding information and support handoff via email or other agreed channels</li>
        </ul>
        <p>
          Delivery timelines depend on the product, plan, and whether remote installation is
          required. We aim to begin fulfilment promptly after payment is confirmed, and will
          communicate expected timelines for installs that need scheduling.
        </p>
      </section>

      <section>
        <h2>3. Delivery confirmation</h2>
        <p>
          Access details and fulfilment updates are sent to the email address provided at
          checkout or in your order communication. Please ensure your contact details are
          accurate.
        </p>
      </section>

      <section>
        <h2>4. Failed or delayed delivery</h2>
        <p>
          If you do not receive access information within the communicated timeframe, contact
          us so we can verify payment and complete fulfilment. Delays may occur due to
          incorrect contact details, payment verification, or customer-side readiness for
          remote installation (for example, VPS access not yet available).
        </p>
      </section>

      <section>
        <h2>5. Contact</h2>
        <p>
          For delivery questions, contact {company.owner}:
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
