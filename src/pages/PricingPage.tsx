import { useState } from "react"
import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import {
  comparison,
  formatInr,
  hostingOptions,
  installationIncludes,
  plans,
  prices,
  recurringIncludes,
  type HostingId,
} from "../data/pricing"

export function PricingPage() {
  const [hosting, setHosting] = useState<HostingId>("cloud")
  const hostLabel = hosting === "cloud" ? "Niyamstack Cloud" : "Dedicated VPS"

  return (
    <div>
      <PageMeta
        title="Product Plans | Propel SaaS | Niyamstack"
        description="Propel SaaS plan structure — Basic, Pro, Plus. Request a quote for installation and licence. Looking for website packages with prices? See Packages."
        path="/pricing"
      />

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <p className="text-sm font-semibold tracking-[0.2em] text-sky-300 uppercase">
            Product plans
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Install once. Pay as you run.
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            SaaS products like Propel use a one-time installation, then a recurring licence. Choose
            Basic, Pro, or Plus — then request a quote. Final amounts depend on hosting and scope.
          </p>
          <p className="mt-4 text-sm text-sky-200">
            Need a business website with fixed online prices?{" "}
            <Link to="/services#pricing" className="font-semibold text-white underline">
              View website packages & pay online
            </Link>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-4 md:grid-cols-2">
          <article className="rounded-2xl border border-line p-6">
            <p className="text-xs font-semibold tracking-wider text-brand uppercase">Step 1 · One-time</p>
            <h2 className="mt-2 text-xl font-bold text-navy">Installation</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Paid once per product go-live. Cloud is tenant setup and onboarding. Dedicated VPS is
              a remote SSH install — we work remote-first.
            </p>
          </article>
          <article className="rounded-2xl border border-line p-6">
            <p className="text-xs font-semibold tracking-wider text-brand uppercase">Step 2 · Recurring</p>
            <h2 className="mt-2 text-xl font-bold text-navy">Licence + operations</h2>
            <p className="mt-2 text-sm leading-6 text-slate-600">
              Billed monthly or annually while the product is in use. Covers the plan licence,
              updates, and support. Optional managed operations if we run the stack on your VPS
              remotely.
            </p>
          </article>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <h2 className="text-2xl font-bold text-navy">Where it runs</h2>
          <div className="inline-flex rounded-full border border-line bg-mist p-1">
            {hostingOptions.map((option) => (
              <button
                key={option.id}
                type="button"
                onClick={() => setHosting(option.id)}
                className={[
                  "rounded-full px-4 py-2 text-sm font-semibold",
                  hosting === option.id ? "bg-navy text-white" : "text-navy",
                ].join(" ")}
              >
                {option.name}
              </button>
            ))}
          </div>
        </div>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-slate-600">
          {hostingOptions.find((option) => option.id === hosting)?.summary}
        </p>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              className={[
                "flex flex-col rounded-3xl border p-7",
                plan.featured ? "border-brand bg-navy text-white shadow-lg" : "border-line bg-white",
              ].join(" ")}
            >
              {plan.featured ? (
                <p className="text-xs font-semibold tracking-wider text-sky-300 uppercase">Most teams start here</p>
              ) : (
                <p className="text-xs font-semibold tracking-wider text-brand uppercase">{plan.mapsTo}</p>
              )}
              <h3 className="mt-2 text-3xl font-extrabold">{plan.name}</h3>
              <p className={plan.featured ? "mt-1 text-sky-100" : "mt-1 text-slate-500"}>{plan.tagline}</p>
              <div className="mt-6 space-y-3 text-sm">
                <p>
                  <span className={plan.featured ? "text-slate-300" : "text-slate-500"}>Installation · </span>
                  <span className="font-semibold">{formatInr(prices.installation[hosting][plan.id])}</span>
                </p>
                <p>
                  <span className={plan.featured ? "text-slate-300" : "text-slate-500"}>Then monthly · </span>
                  <span className="font-semibold">{formatInr(prices.recurringMonthly[hosting][plan.id])}</span>
                </p>
              </div>
              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {plan.highlights.map((item) => (
                  <li key={item} className={plan.featured ? "text-slate-100" : "text-slate-600"}>
                    {item}
                  </li>
                ))}
              </ul>
              <p className={`mt-4 text-xs ${plan.featured ? "text-slate-300" : "text-slate-500"}`}>
                {hostLabel}. Annual billing available.
              </p>
              <Link
                to="/contact"
                className={[
                  "mt-6 rounded-full px-4 py-2.5 text-center text-sm font-semibold",
                  plan.featured ? "bg-brand-bright text-white hover:bg-sky-500" : "bg-brand text-white hover:bg-brand-bright",
                ].join(" ")}
              >
                Request this plan
              </Link>
            </article>
          ))}
        </div>
        <p className="mt-6 text-center text-sm text-slate-500">
          Amounts show as “On request” until we confirm hosting and plan for your institute. Request
          a quote and we’ll send clear numbers — plan structure (Basic / Pro / Plus) stays the same.
        </p>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-navy">What you compare</h2>
          <div className="mt-6 overflow-x-auto rounded-2xl border border-line bg-white">
            <table className="w-full min-w-[40rem] text-left text-sm">
              <thead className="bg-navy text-white">
                <tr>
                  <th className="px-4 py-3 font-semibold">Capability</th>
                  {plans.map((plan) => (
                    <th key={plan.id} className="px-4 py-3 font-semibold">
                      {plan.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {comparison.map((row) => (
                  <tr key={row.label} className="border-t border-line">
                    <td className="px-4 py-3 text-navy">{row.label}</td>
                    <td className="px-4 py-3">{row.basic ? "Yes" : "—"}</td>
                    <td className="px-4 py-3">{row.pro ? "Yes" : "—"}</td>
                    <td className="px-4 py-3">{row.plus ? "Yes" : "—"}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-bold text-navy">Installation covers</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
              {installationIncludes[hosting].map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-navy">Recurring covers</h2>
            <ul className="mt-4 space-y-2 text-sm leading-6 text-slate-600">
              {recurringIncludes.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="mt-10 rounded-2xl bg-navy p-8 text-white">
          <h2 className="text-xl font-bold">Same rule on every product</h2>
          <p className="mt-3 max-w-3xl text-sm leading-7 text-slate-200">
            Propel and roadmap products sell as Basic, Pro, or Plus — installation then a recurring
            licence on Niyamstack Cloud or a dedicated VPS. Delivery is remote-first over SSH and
            online onboarding.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-brand-bright px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
            >
              Get a quote · +91-8122181169
            </Link>
            <Link to="/products" className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white">
              See products
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
