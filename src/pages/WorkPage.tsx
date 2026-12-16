import { useMemo, useState } from "react"
import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { PropelUiMockup } from "../components/SiteMockup"
import { ProofStrip, Testimonials } from "../components/Testimonials"
import { company } from "../data/company"
import { workFilters, workItems, type WorkKind } from "../data/work"

export function WorkPage() {
  const [filter, setFilter] = useState<"all" | WorkKind>("all")

  const samples = useMemo(
    () =>
      filter === "all" ? workItems : workItems.filter((item) => item.kind === filter),
    [filter],
  )

  return (
    <div>
      <PageMeta
        title="Our Work | Website Samples & Propel | Niyamstack Pune"
        description="See website design samples from Niyamstack — static, dynamic, and live SaaS like Propel. 100+ projects delivered from Pune."
        path="/work"
      />

      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.25),transparent_45%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold tracking-[0.22em] text-sky-300 uppercase">Work</p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            See our samples
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">
            Real product work and polished website styles we ship — static brochure sites, dynamic
            portals, and live SaaS. Samples show design quality only; we don’t list client brand
            names here.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ProofStrip />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-6 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Gallery</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">
              10 website & product samples
            </h2>
            <p className="mt-2 max-w-2xl text-slate-600">
              Browse static, dynamic, and SaaS looks. Pick a style you like — we’ll tailor it to
              your business.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {workFilters.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setFilter(item.id)}
                className={[
                  "rounded-full px-4 py-2 text-sm font-semibold transition",
                  filter === item.id
                    ? "bg-navy text-white"
                    : "border border-line bg-white text-navy hover:border-brand",
                ].join(" ")}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-8 sm:grid-cols-2">
          {samples.map((item) => (
            <article key={item.slug} className="group flex flex-col">
              <div className="overflow-hidden rounded-2xl border border-line bg-mist shadow-sm transition group-hover:border-brand/40 group-hover:shadow-lg">
                {item.slug === "propel" ? (
                  <PropelUiMockup className="rounded-none border-0" />
                ) : item.image ? (
                  <img
                    src={item.image}
                    alt=""
                    className="aspect-[16/10] w-full object-cover object-top transition duration-500 group-hover:scale-[1.02]"
                    loading="lazy"
                  />
                ) : null}
              </div>
              <div className="mt-4 flex flex-1 flex-col px-1">
                <p className="text-xs font-semibold tracking-wider text-brand uppercase">
                  {item.kindLabel}
                </p>
                <h3 className="mt-1 text-xl font-bold text-navy">{item.title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-slate-600">{item.summary}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-mist px-3 py-1 text-xs font-semibold text-slate-600"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-4 text-sm font-semibold text-brand hover:underline"
                  >
                    Open live demo →
                  </a>
                ) : (
                  <Link
                    to="/services#pricing"
                    className="mt-4 text-sm font-semibold text-brand hover:underline"
                  >
                    Get a site like this →
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <Testimonials />
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="rounded-3xl bg-mist p-8 sm:p-10">
          <h2 className="text-2xl font-bold text-navy">Like a sample? We’ll build yours next.</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Book a package online or tell us what you need — static, dynamic, or custom. Based in{" "}
            {company.city}.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/services#pricing"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
            >
              View packages
            </Link>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-line bg-white px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
