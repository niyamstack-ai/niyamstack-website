import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { PropelUiMockup, SiteMockup } from "../components/SiteMockup"
import { ProofStrip, Testimonials } from "../components/Testimonials"
import { company } from "../data/company"
import { workItems } from "../data/work"

export function WorkPage() {
  return (
    <div>
      <PageMeta
        title="Our Work | Websites & Software | Niyamstack Pune"
        description="100+ projects delivered by Niyamstack — Propel SaaS, illustrative website samples, and client ratings from Pune and across India."
        path="/work"
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-semibold tracking-wide text-brand uppercase">Work</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
          Projects that prove we ship
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Live product software, website samples (illustrative layouts with brand areas blurred), and
          ratings from teams we’ve worked with. Based in {company.city}.
        </p>

        <div className="mt-10">
          <ProofStrip />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {workItems.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col overflow-hidden rounded-2xl border border-line transition hover:border-brand/40 hover:shadow-md"
            >
              {item.slug === "propel" ? (
                <PropelUiMockup className="rounded-none border-0" />
              ) : item.image ? (
                <img
                  src={item.image}
                  alt=""
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              ) : item.mock ? (
                <SiteMockup
                  accent={item.mock.accent}
                  headline={item.mock.headline}
                  blurredLabel={item.mock.blurredLabel}
                  className="rounded-none border-0 border-b"
                />
              ) : null}
              <div className="flex flex-1 flex-col p-6">
                <p className="text-xs font-semibold tracking-wider text-brand uppercase">{item.type}</p>
                <h2 className="mt-2 text-xl font-bold text-navy">{item.title}</h2>
                <p className="mt-3 flex-1 text-sm leading-6 text-slate-600">{item.summary}</p>
                <div className="mt-4 flex flex-wrap gap-2">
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
                    className="mt-6 text-sm font-semibold text-brand hover:underline"
                  >
                    Open live demo
                  </a>
                ) : (
                  <Link
                    to="/contact"
                    className="mt-6 text-sm font-semibold text-brand hover:underline"
                  >
                    Ask about a similar site
                  </Link>
                )}
              </div>
            </article>
          ))}
        </div>

        <p className="mt-6 text-xs leading-5 text-slate-500">
          Website layouts marked “sample” use fictional brand names with blurred identity strips —
          they illustrate style, not named live clients.
        </p>

        <div className="mt-16">
          <Testimonials />
        </div>

        <div className="mt-14 rounded-3xl bg-mist p-8">
          <h2 className="text-2xl font-bold text-navy">Want your business here next?</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Share your goals and we will recommend static, dynamic, or custom — with a clear quote.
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
              className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
