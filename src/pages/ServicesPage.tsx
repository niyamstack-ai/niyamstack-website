import { Link } from "react-router-dom"
import { PackagePricing } from "../components/PackagePricing"
import { PageMeta } from "../components/PageMeta"
import { company } from "../data/company"
import { serviceProcess, services } from "../data/services"

export function ServicesPage() {
  return (
    <div>
      <PageMeta
        title="Website Packages in Pune | Static from ₹4,999 | Niyamstack"
        description="Pune launch offer: 1-page website ₹4,999, 5-page business site ₹5,999, dynamic sites from ₹14,999. Pay online with Razorpay to book your order."
        path="/services"
      />

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold tracking-wide text-sky-300 uppercase">
            Services · Pune launch offer
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            Website packages with clear prices
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            Static and dynamic websites for businesses in {company.city}, across {company.country},
            and remote clients. See what’s included, then pay online to book your slot.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#pricing"
              className="rounded-full bg-brand-bright px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500"
            >
              See packages & pay
            </a>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
          <p className="mt-6 text-sm text-sky-200">
            5-page business website —{" "}
            <span className="line-through opacity-70">₹14,999</span>{" "}
            <span className="font-semibold text-white">₹5,999</span>
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-3">
          {services.map((service) => (
            <article key={service.slug} className="rounded-2xl border border-line p-7">
              <h2 className="text-2xl font-bold text-navy">{service.name}</h2>
              <p className="mt-2 font-medium text-brand">{service.headline}</p>
              <p className="mt-4 text-sm leading-7 text-slate-600">{service.description}</p>
              <ul className="mt-5 space-y-2 text-sm text-slate-600">
                {service.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-line bg-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <PackagePricing />
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <h2 className="text-3xl font-bold tracking-tight text-navy">How we work</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Simple process — pay to book, share your content, we build and launch.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {serviceProcess.map((item) => (
              <article key={item.step} className="rounded-2xl bg-white p-6 ring-1 ring-line">
                <p className="text-xs font-semibold tracking-[0.2em] text-brand uppercase">
                  Step {item.step}
                </p>
                <h3 className="mt-2 text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl bg-navy p-8 text-white sm:p-10">
          <h2 className="text-2xl font-bold">Looking for coaching institute software too?</h2>
          <p className="mt-3 max-w-2xl text-slate-200">
            Besides client websites, we build Propel — a live coaching and placement operating
            system. See the demo, then talk to us about a website or a product licence.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/products/propel"
              className="rounded-full bg-brand-bright px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
            >
              About Propel
            </Link>
            <Link
              to="/work"
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              See our work
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
