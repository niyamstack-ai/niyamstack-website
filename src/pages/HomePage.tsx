import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { company } from "../data/company"
import { products } from "../data/products"
import { services } from "../data/services"

export function HomePage() {
  const propel = products.find((product) => product.slug === "propel")

  return (
    <div>
      <PageMeta
        title="Website Development in Pune | Niyamstack Technologies"
        description="Niyamstack builds static and dynamic websites for businesses in Pune, India, and remote clients — plus Propel, our live coaching & placement software."
      />

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.28),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(21,101,192,0.35),transparent_40%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-semibold tracking-[0.22em] text-sky-300 uppercase">
            Website development · {company.city}, {company.country}
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            Websites that get your business found.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Niyamstack designs and builds static and dynamic websites for local businesses,
            institutes, and growing brands — from Pune to clients across India and overseas. We
            also build industry SaaS, starting with Propel for coaching institutes.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/services#pricing"
              className="rounded-full bg-brand-bright px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500"
            >
              Packages & pay online
            </Link>
            <Link
              to="/contact"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              Get a quote
            </Link>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-6 py-3 text-sm font-semibold text-emerald-100 hover:bg-emerald-500/25"
            >
              WhatsApp us
            </a>
          </div>
          <p className="mt-6 text-sm text-sky-200">
            Pune launch offer · 5-page site{" "}
            <span className="line-through opacity-70">₹14,999</span>{" "}
            <span className="font-semibold text-white">₹5,999</span> · Pay & book online
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Services</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              Static, dynamic, and custom web work
            </h2>
            <p className="mt-3 max-w-2xl text-slate-600">
              Clear packages for brochure sites, updateable websites, and custom web apps — so
              customers in {company.city} and beyond can reach you online.
            </p>
          </div>
          <Link to="/services" className="text-sm font-semibold text-brand hover:underline">
            All services
          </Link>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {services.map((service) => (
            <Link
              key={service.slug}
              to="/services"
              className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
            >
              <h3 className="text-xl font-bold text-navy">{service.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{service.headline}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-sm font-semibold tracking-wide text-brand uppercase">Live product</p>
              <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
                Propel — coaching & placement software
              </h2>
              <p className="mt-4 text-base leading-7 text-slate-600">
                {propel?.summary} Built by the same team that builds client websites — proof we ship
                real software, not just marketing pages.
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                {propel?.demoUrl ? (
                  <a
                    href={propel.demoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
                  >
                    See live demo
                  </a>
                ) : null}
                <Link
                  to="/products/propel"
                  className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
                >
                  Explore Propel
                </Link>
              </div>
            </div>
            <div className="rounded-3xl bg-navy p-8 text-white">
              <p className="text-xs font-semibold tracking-[0.2em] text-sky-300 uppercase">Also building</p>
              <h3 className="mt-3 text-2xl font-bold">More industry products on one stack</h3>
              <p className="mt-3 text-sm leading-7 text-slate-200">
                HR, clinics, schools, hotels, travel, and procurement products are on the roadmap —
                same platform foundations as Propel.
              </p>
              <Link to="/products" className="mt-6 inline-block text-sm font-semibold text-sky-300 hover:underline">
                View product family
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="rounded-3xl border border-line bg-white p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-navy">Ready to start a website project?</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Tell us what you need — a simple business site or a dynamic portal. Based in{" "}
            {company.city}, working with clients across {company.country} and remotely abroad.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to="/services#pricing"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
            >
              Book a package
            </Link>
            <Link
              to="/work"
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
            >
              See our work
            </Link>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-emerald-600/30 bg-emerald-50 px-6 py-3 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
