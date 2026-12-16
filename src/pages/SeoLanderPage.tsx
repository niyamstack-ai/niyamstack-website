import { useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { company } from "../data/company"
import { seoLanders } from "../data/seoLanders"
import { NotFoundPage } from "./NotFoundPage"

export function SeoLanderPage() {
  const { pathname } = useLocation()
  const normalized = pathname.replace(/\/+$/, "") || "/"
  const lander = seoLanders.find((item) => item.path === normalized)

  useEffect(() => {
    if (!lander) return
    const scriptId = "seo-lander-faq"
    document.getElementById(scriptId)?.remove()
    const script = document.createElement("script")
    script.id = scriptId
    script.type = "application/ld+json"
    script.text = JSON.stringify({
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: lander.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    })
    document.head.appendChild(script)
    return () => {
      document.getElementById(scriptId)?.remove()
    }
  }, [lander])

  if (!lander) return <NotFoundPage />

  const secondaryHref =
    lander.secondaryCta?.href === "whatsapp"
      ? company.whatsappHref
      : lander.secondaryCta?.href

  return (
    <div>
      <PageMeta title={lander.title} description={lander.description} path={lander.path} />

      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <p className="text-sm font-semibold tracking-[0.2em] text-sky-300 uppercase">
            {lander.eyebrow}
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-extrabold tracking-tight sm:text-5xl">
            {lander.h1}
          </h1>
          <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-200">{lander.lead}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              to={lander.primaryCta.to}
              className="rounded-full bg-brand-bright px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500"
            >
              {lander.primaryCta.label}
            </Link>
            {lander.secondaryCta ? (
              secondaryHref ? (
                <a
                  href={secondaryHref}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  {lander.secondaryCta.label}
                </a>
              ) : lander.secondaryCta.to ? (
                <Link
                  to={lander.secondaryCta.to}
                  className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
                >
                  {lander.secondaryCta.label}
                </Link>
              ) : null
            ) : null}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <p className="text-sm font-semibold tracking-wide text-brand uppercase">Who it’s for</p>
        <p className="mt-3 max-w-3xl text-lg leading-8 text-slate-600">{lander.audience}</p>
        <ul className="mt-8 grid gap-3 sm:grid-cols-2">
          {lander.bullets.map((item) => (
            <li
              key={item}
              className="flex gap-3 rounded-2xl border border-line bg-white px-4 py-3 text-sm leading-6 text-slate-600"
            >
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <h2 className="text-2xl font-bold text-navy">Frequently asked questions</h2>
          <div className="mt-8 space-y-4">
            {lander.faqs.map((faq) => (
              <details
                key={faq.q}
                className="rounded-2xl border border-line bg-white px-5 py-4 open:shadow-sm"
              >
                <summary className="cursor-pointer list-none font-semibold text-navy">
                  {faq.q}
                </summary>
                <p className="mt-3 text-sm leading-7 text-slate-600">{faq.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <h2 className="text-xl font-bold text-navy">Related pages</h2>
        <ul className="mt-4 flex flex-wrap gap-3">
          {lander.related.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                className="inline-flex rounded-full border border-line px-4 py-2 text-sm font-semibold text-navy hover:border-brand hover:text-brand"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-10 rounded-3xl bg-navy p-8 text-white">
          <h2 className="text-2xl font-bold">Ready to talk?</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-200">
            Tell us your city and goals — website package or Propel demo. We reply on email and
            WhatsApp.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              to="/contact"
              className="rounded-full bg-brand-bright px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
            >
              Contact
            </Link>
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}
