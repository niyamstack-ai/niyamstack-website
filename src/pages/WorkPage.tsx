import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { company } from "../data/company"
import { workItems } from "../data/work"

export function WorkPage() {
  return (
    <div>
      <PageMeta
        title="Our Work | Websites & Software | Niyamstack Pune"
        description="Selected work from Niyamstack Technologies — SaaS products like Propel and business websites for brands in Pune and beyond."
      />

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <p className="text-sm font-semibold tracking-wide text-brand uppercase">Work</p>
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
          Selected projects
        </h1>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
          Product software and client websites. Based in {company.city} — building for institutes,
          local businesses, and remote teams.
        </p>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {workItems.map((item) => (
            <article
              key={item.slug}
              className="flex flex-col rounded-2xl border border-line p-7 transition hover:border-brand/40 hover:shadow-md"
            >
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
                  Open project
                </a>
              ) : (
                <Link to="/contact" className="mt-6 text-sm font-semibold text-brand hover:underline">
                  Ask about similar work
                </Link>
              )}
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl bg-mist p-8">
          <h2 className="text-2xl font-bold text-navy">Want your business here next?</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            Share your goals and we will recommend static, dynamic, or custom — with a clear quote.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
            >
              Start a project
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
