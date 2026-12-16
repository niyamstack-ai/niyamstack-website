import { Link, useSearchParams } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { company } from "../data/company"
import { websitePackages } from "../data/websitePackages"

export function OrderSuccessPage() {
  const [params] = useSearchParams()
  const packageId = params.get("package")
  const pkg = packageId ? websitePackages.find((item) => item.id === packageId) : undefined

  const whatsappText = pkg
    ? `Hi Niyamstack, I just paid / booked *${pkg.name}*. Please start my project. Business name: `
    : "Hi Niyamstack, I just completed a website package payment. Please confirm my booking. Business name: "

  const whatsappHref = `https://wa.me/${company.whatsapp}?text=${encodeURIComponent(whatsappText)}`

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <PageMeta
        title="Order booked | Niyamstack"
        description="Your website package booking with Niyamstack was received. Share your business details on WhatsApp to begin."
        path="/order-success"
      />

      <p className="text-sm font-semibold tracking-wide text-emerald-700 uppercase">Order booked</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">Thank you — you’re in.</h1>
      <p className="mt-4 text-lg leading-8 text-slate-600">
        {pkg
          ? `Your ${pkg.name} booking is reserved. Check your email for confirmation. Razorpay will also send a payment receipt.`
          : "If you completed payment on Razorpay, your slot is reserved. Check your email for confirmation."}
      </p>

      <ol className="mt-8 list-decimal space-y-3 pl-5 text-sm leading-6 text-slate-600">
        <li>WhatsApp us your logo, photos, and website text.</li>
        <li>We confirm scope and timeline.</li>
        <li>We build, share a preview, then launch after final balance (if any).</li>
      </ol>

      <div className="mt-10 flex flex-wrap gap-3">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="rounded-full bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
        >
          Send details on WhatsApp
        </a>
        <Link
          to="/services#pricing"
          className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
        >
          Back to packages
        </Link>
        <Link
          to="/contact"
          className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
        >
          Contact form
        </Link>
      </div>
    </div>
  )
}
