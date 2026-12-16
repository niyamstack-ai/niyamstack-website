import { Link } from "react-router-dom"
import { LegalDocument } from "../components/LegalDocument"
import { company } from "../data/company"

export function RefundPage() {
  return (
    <LegalDocument
      eyebrow="Legal"
      title="Refund & Cancellation Policy"
      updated="28 September 2026"
      path="/refund"
    >
      <section>
        <h2>1. No refunds</h2>
        <p>
          All sales of products and services by {company.name}, owned and operated by{" "}
          {company.owner}, are final. We do not offer refunds, returns, or chargebacks for
          any reason once payment is successfully completed, including but not limited to
          change of mind, unused licences, partial use, or dissatisfaction after delivery of
          digital access or installation services.
        </p>
      </section>

      <section>
        <h2>2. Cancellations</h2>
        <p>
          Orders cannot be cancelled after payment confirmation. Recurring licence renewals,
          where applicable, may be discontinued for future billing periods by written notice
          before the next renewal date; fees already paid for the current period remain
          non-refundable.
        </p>
      </section>

      <section>
        <h2>3. Duplicate or failed payments</h2>
        <p>
          If a payment is duplicated due to a technical error, or an amount is charged
          incorrectly by our payment partner, contact us promptly with the transaction
          reference. Verified duplicate or erroneous charges may be reversed or adjusted at
          our discretion after investigation with the payment gateway.
        </p>
      </section>

      <section>
        <h2>4. Service issues</h2>
        <p>
          If you experience a fulfilment or technical issue preventing access to a product
          you have paid for, contact us so we can complete delivery or remediate the issue.
          Remediation does not create a right to a refund.
        </p>
      </section>

      <section>
        <h2>5. Contact</h2>
        <p>
          For billing questions, contact {company.owner}:
        </p>
        <ul>
          <li>Business: {company.name}</li>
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
