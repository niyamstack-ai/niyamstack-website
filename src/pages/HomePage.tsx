import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { ProofStrip, Testimonials } from "../components/Testimonials"
import { company } from "../data/company"
import { products } from "../data/products"
import { services } from "../data/services"
import { formatInr, formatOfferEnd, websitePackages } from "../data/websitePackages"

export function HomePage() {
  const propel = products.find((product) => product.slug === "propel")
  const launch = websitePackages.find((pkg) => pkg.id === "static-business")

  return (
    <div>
      <PageMeta
        title="Website Development in Pune, India & Worldwide | Niyamstack"
        description="Niyamstack builds static and dynamic websites for Pune, across India, and remote clients worldwide — plus Propel coaching institute software."
        path="/"
      />

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.28),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(21,101,192,0.35),transparent_40%)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 sm:py-24 lg:grid-cols-2">
          <div>
            <p className="text-sm font-semibold tracking-[0.22em] text-sky-300 uppercase">
              Niyamstack · {company.city} · India · Worldwide remote
            </p>
            <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-5xl lg:text-6xl">
              Websites that get your business found.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">
              Static and dynamic sites for businesses in Pune, across India, and remote clients
              worldwide — plus Propel, our live coaching & placement software.
            </p>
            <div className="mt-10 flex flex-wrap gap-3">
              <Link
                to="/services#pricing"
                className="rounded-full bg-brand-bright px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500"
              >
                Packages & pay online
              </Link>
              <Link
                to="/work"
                className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
              >
                See sample websites
              </Link>
            </div>
            {launch ? (
              <p className="mt-6 text-sm text-sky-200">
                Pune launch offer · 5-page site{" "}
                <span className="line-through opacity-70">{formatInr(launch.mrp)}</span>{" "}
                <span className="font-semibold text-white">{formatInr(launch.price)}</span>
                {launch.rollingOffer ? <> · ends {formatOfferEnd()}</> : null}
              </p>
            ) : null}
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10 shadow-2xl shadow-black/40">
            <img
              src="/samples/sample-clinic.webp"
              alt="Sample business website design by Niyamstack"
              className="aspect-[16/10] w-full object-cover object-top"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProofStrip />
        <div className="mt-8 flex flex-wrap gap-3 text-sm">
          <Link to="/website-development-pune" className="font-semibold text-brand hover:underline">
            Website development Pune
          </Link>
          <span className="text-slate-300">·</span>
          <Link to="/website-development-india" className="font-semibold text-brand hover:underline">
            Website development India
          </Link>
          <span className="text-slate-300">·</span>
          <Link to="/website-development" className="font-semibold text-brand hover:underline">
            Worldwide / remote
          </Link>
          <span className="text-slate-300">·</span>
          <Link
            to="/coaching-institute-management-software"
            className="font-semibold text-brand hover:underline"
          >
            Coaching software
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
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
            <div className="overflow-hidden rounded-2xl border border-line shadow-md">
              <img
                src="/samples/sample-propel.webp"
                alt="Propel coaching software dashboard sample"
                className="aspect-[16/10] w-full object-cover object-top"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Testimonials limit={2} />
        <div className="mt-8">
          <Link to="/work" className="text-sm font-semibold text-brand hover:underline">
            See more work & reviews →
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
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
          </div>
        </div>
      </section>
    </div>
  )
}
