import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"
import {
  formatInr,
  formatOfferEnd,
  websiteAddons,
  websitePackages,
  whatsappBookHref,
  type WebsitePackage,
} from "../data/websitePackages"
import { bookPackageWithCheckout } from "../lib/razorpayCheckout"
import { BookingModal, type BookingDetails, type BookingPhase } from "./BookingModal"

function PackageCard({
  pkg,
  onBook,
}: {
  pkg: WebsitePackage
  onBook: (pkg: WebsitePackage) => void
}) {
  const save = pkg.mrp > 0 ? pkg.mrp - pkg.price : 0

  return (
    <article
      className={[
        "flex flex-col rounded-2xl border p-6",
        pkg.popular ? "border-brand bg-white shadow-md ring-1 ring-brand/20" : "border-line bg-white",
      ].join(" ")}
    >
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-semibold tracking-wider text-brand uppercase">
            {pkg.category === "static"
              ? "Static website"
              : pkg.category === "dynamic"
                ? "Dynamic website"
                : "Custom"}
          </p>
          <h3 className="mt-1 text-xl font-bold text-navy">{pkg.name}</h3>
          <p className="mt-1 text-sm text-slate-500">{pkg.pagesLabel}</p>
        </div>
        {pkg.badge ? (
          <span className="rounded-full bg-brand px-3 py-1 text-xs font-semibold text-white">
            {pkg.badge}
          </span>
        ) : null}
      </div>

      <div className="mt-5">
        {pkg.mrp > 0 ? (
          <p className="text-sm text-slate-400 line-through">{formatInr(pkg.mrp)}</p>
        ) : (
          <p className="text-sm text-slate-500">Starting from</p>
        )}
        <p className="text-3xl font-extrabold tracking-tight text-navy">
          {pkg.bookOnline ? formatInr(pkg.price) : `${formatInr(pkg.price)}+`}
        </p>
        {save > 0 ? (
          <p className="mt-1 text-sm font-medium text-emerald-700">
            You save {formatInr(save)}
            {pkg.rollingOffer ? ` · offer ends ${formatOfferEnd()}` : ""}
          </p>
        ) : null}
        {pkg.bookOnline ? (
          <p className="mt-2 text-xs text-slate-500">
            To book: {formatInr(pkg.bookingAmount)} · {pkg.bookingLabel}
          </p>
        ) : (
          <p className="mt-2 text-xs text-slate-500">Scoped after a short discovery call</p>
        )}
      </div>

      <p className="mt-4 text-sm leading-6 text-slate-600">{pkg.bestFor}</p>
      <p className="mt-3 text-xs font-semibold tracking-wide text-slate-500 uppercase">
        Delivery {pkg.delivery}
      </p>

      <ul className="mt-4 flex-1 space-y-2 text-sm text-slate-600">
        {pkg.inclusions.map((item) => (
          <li key={item} className="flex gap-2">
            <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
            <span>{item}</span>
          </li>
        ))}
      </ul>

      <div className="mt-6 flex flex-col gap-2">
        <button
          type="button"
          onClick={() => {
            if (!pkg.bookOnline) {
              window.open(whatsappBookHref(pkg), "_blank", "noreferrer")
              return
            }
            onBook(pkg)
          }}
          className={[
            "inline-flex items-center justify-center rounded-full px-5 py-3 text-sm font-semibold text-white",
            pkg.popular ? "bg-brand hover:bg-brand-bright" : "bg-navy hover:bg-navy-mid",
          ].join(" ")}
        >
          {pkg.bookOnline ? "Book & pay" : "Get a custom quote"}
        </button>
        {pkg.bookOnline ? (
          <a
            href={whatsappBookHref(pkg)}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center rounded-full border border-emerald-600/30 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
          >
            Prefer WhatsApp?
          </a>
        ) : null}
      </div>
    </article>
  )
}

export function PackagePricing() {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<WebsitePackage | null>(null)
  const [phase, setPhase] = useState<BookingPhase>("form")
  const [error, setError] = useState<string | null>(null)

  const staticPackages = websitePackages.filter((pkg) => pkg.category === "static")
  const dynamicPackages = websitePackages.filter((pkg) => pkg.category === "dynamic")
  const customPackage = websitePackages.find((pkg) => pkg.category === "custom")

  async function onSubmitBooking(details: BookingDetails) {
    if (!selected) return
    setError(null)
    setPhase("paying")
    try {
      await bookPackageWithCheckout(selected.id, details, {
        onPaymentCaptured: () => setPhase("confirming"),
      })
      const packageId = selected.id
      setSelected(null)
      setPhase("form")
      navigate(`/order-success?package=${encodeURIComponent(packageId)}`)
    } catch (err) {
      const message = err instanceof Error ? err.message : "Payment failed"
      if (message.includes("closed before paying")) {
        setPhase("form")
        setError(null)
      } else {
        setPhase("form")
        setError(message)
      }
    }
  }

  return (
    <div id="pricing" className="scroll-mt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">Pune launch offer</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
            Clear packages. Book with details, then pay on Razorpay.
          </h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Fill your name, phone, email and project note first. Then pay with the same Razorpay
            Checkout used by Propel.
          </p>
        </div>
        <Link to="/contact" className="text-sm font-semibold text-brand hover:underline">
          Need help choosing?
        </Link>
      </div>

      <h3 className="mt-10 text-lg font-bold text-navy">Static websites</h3>
      <div className="mt-4 grid gap-5 lg:grid-cols-3">
        {staticPackages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} onBook={setSelected} />
        ))}
      </div>

      <h3 className="mt-12 text-lg font-bold text-navy">Dynamic websites</h3>
      <div className="mt-4 grid gap-5 lg:grid-cols-2">
        {dynamicPackages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} onBook={setSelected} />
        ))}
      </div>

      {customPackage ? (
        <div className="mt-12">
          <h3 className="text-lg font-bold text-navy">Custom software</h3>
          <div className="mt-4 max-w-xl">
            <PackageCard pkg={customPackage} onBook={setSelected} />
          </div>
        </div>
      ) : null}

      <div className="mt-14 overflow-x-auto rounded-2xl border border-line">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-mist text-navy">
            <tr>
              <th className="px-4 py-3 font-semibold">Compare</th>
              {websitePackages
                .filter((pkg) => pkg.bookOnline)
                .map((pkg) => (
                  <th key={pkg.id} className="px-4 py-3 font-semibold">
                    {pkg.name}
                  </th>
                ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-line text-slate-600">
            <tr>
              <td className="px-4 py-3 font-medium text-navy">Pages</td>
              {websitePackages
                .filter((pkg) => pkg.bookOnline)
                .map((pkg) => (
                  <td key={pkg.id} className="px-4 py-3">
                    {pkg.pagesLabel}
                  </td>
                ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-navy">Offer price</td>
              {websitePackages
                .filter((pkg) => pkg.bookOnline)
                .map((pkg) => (
                  <td key={pkg.id} className="px-4 py-3">
                    {formatInr(pkg.price)}
                  </td>
                ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-navy">Book now</td>
              {websitePackages
                .filter((pkg) => pkg.bookOnline)
                .map((pkg) => (
                  <td key={pkg.id} className="px-4 py-3">
                    {formatInr(pkg.bookingAmount)}
                  </td>
                ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-navy">CMS / admin</td>
              {websitePackages
                .filter((pkg) => pkg.bookOnline)
                .map((pkg) => (
                  <td key={pkg.id} className="px-4 py-3">
                    {pkg.category === "dynamic" ? "Yes" : "Add-on"}
                  </td>
                ))}
            </tr>
            <tr>
              <td className="px-4 py-3 font-medium text-navy">Delivery</td>
              {websitePackages
                .filter((pkg) => pkg.bookOnline)
                .map((pkg) => (
                  <td key={pkg.id} className="px-4 py-3">
                    {pkg.delivery}
                  </td>
                ))}
            </tr>
          </tbody>
        </table>
      </div>

      <div className="mt-10 rounded-2xl bg-mist p-6 sm:p-8">
        <h3 className="text-lg font-bold text-navy">Popular add-ons</h3>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {websiteAddons.map((addon) => (
            <div key={addon.name} className="rounded-xl bg-white px-4 py-3 ring-1 ring-line">
              <p className="text-sm font-semibold text-navy">{addon.name}</p>
              <p className="mt-1 text-sm text-brand">
                {formatInr(addon.price)}
                {addon.note ? ` ${addon.note}` : ""}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="mt-6 text-xs leading-5 text-slate-500">
        Pune launch offer on Static Business — current window ends {formatOfferEnd()}. Payments via
        Razorpay. After payment we email you a confirmation; Razorpay sends the payment receipt.
        Domain and hosting are arranged at actual cost. GST extra if applicable.
      </p>

      {selected ? (
        <BookingModal
          pkg={selected}
          open
          phase={phase}
          error={error}
          onClose={() => {
            if (phase === "form") {
              setSelected(null)
              setError(null)
            }
          }}
          onSubmit={(details) => void onSubmitBooking(details)}
        />
      ) : null}
    </div>
  )
}
