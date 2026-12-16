import { PageMeta } from "../components/PageMeta"
import { architectureFlow, platformCapabilities, stackItems } from "../data/stack"

const layers = ["Frontend", "Backend", "Data", "Ops"] as const

export function StackPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageMeta
        title="How We Install | Cloud & Remote VPS | Niyamstack"
        description="Niyamstack products run on one engineering stack — Cloud or remote VPS install. How we deliver software without on-site visits."
        path="/stack"
      />
      <p className="text-sm font-semibold tracking-wide text-brand uppercase">The Niyamstack</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">One stack. Every product.</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Every Niyamstack product runs on the same engineering platform: Spring Boot talking to
        PostgreSQL, Redis, and RabbitMQ, operated with Docker, Nginx, GitHub Actions, and Grafana.
        That stack is what we run on Niyamstack Cloud, or install remotely on a dedicated VPS. We
        do not offer on-prem or on-site installation.
      </p>

      <div className="mt-10 rounded-3xl bg-navy p-6 text-white sm:p-8">
        <p className="text-xs font-semibold tracking-[0.2em] text-sky-300 uppercase">Request path</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {architectureFlow.map((step, index) => (
            <div key={step} className="flex items-center gap-2">
              <span className="rounded-full bg-white/10 px-4 py-2 text-sm font-semibold">{step}</span>
              {index < architectureFlow.length - 1 ? <span className="text-sky-300">→</span> : null}
            </div>
          ))}
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-bold text-navy">16 technologies</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {layers.map((layer) => (
          <div key={layer} className="rounded-2xl border border-line p-5">
            <p className="text-xs font-semibold tracking-wider text-brand uppercase">{layer}</p>
            <ul className="mt-3 space-y-2 text-sm font-medium text-navy">
              {stackItems
                .filter((item) => item.layer === layer)
                .map((item) => (
                  <li key={item.name}>{item.name}</li>
                ))}
            </ul>
          </div>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-bold text-navy">Shared platform</h2>
      <p className="mt-3 max-w-2xl text-slate-600">
        Product modules sit on 32 shared platform capabilities. These are the ones buyers feel first.
      </p>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {platformCapabilities.map((item) => (
          <article key={item.name} className="rounded-2xl bg-mist p-5">
            <h3 className="font-semibold text-navy">{item.name}</h3>
            <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
          </article>
        ))}
      </div>
    </div>
  )
}
