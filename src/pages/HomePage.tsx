import { Link } from "react-router-dom"
import { architectureFlow } from "../data/stack"
import { products } from "../data/products"

export function HomePage() {
  return (
    <div>
      <section className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(14,165,233,0.28),transparent_42%),radial-gradient(circle_at_bottom_left,rgba(21,101,192,0.35),transparent_40%)]" />
        <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
          <p className="text-sm font-semibold tracking-[0.22em] text-sky-300 uppercase">
            Product software for real businesses
          </p>
          <h1 className="mt-5 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">
            One stack. Many products.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-200">
            Niyamstack Technologies designs, builds, and sells industry SaaS — coaching and
            placement, HR, clinics, schools, hotels, travel, and procurement — on one shared
            platform.
          </p>
          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              to="/products"
              className="rounded-full bg-brand-bright px-6 py-3 text-sm font-semibold text-white hover:bg-sky-500"
            >
              Explore products
            </Link>
            <Link
              to="/pricing"
              className="rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-white hover:bg-white/10"
            >
              See pricing
            </Link>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-mist">
        <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
          <p className="text-center text-xs font-semibold tracking-[0.2em] text-brand uppercase">
            How the platform runs
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
            {architectureFlow.map((step, index) => (
              <div key={step} className="flex items-center gap-2">
                <span className="rounded-full bg-white px-4 py-2 text-sm font-semibold text-navy shadow-sm ring-1 ring-line">
                  {step}
                </span>
                {index < architectureFlow.length - 1 ? (
                  <span className="text-slate-400" aria-hidden="true">
                    →
                  </span>
                ) : null}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">Products</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">Seven products. One platform.</h2>
          </div>
          <Link to="/products" className="text-sm font-semibold text-brand hover:underline">
            View all products
          </Link>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.slug}
              to={`/products/${product.slug}`}
              className="rounded-2xl border border-line bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
            >
              <p className="text-xs font-semibold tracking-wider text-brand uppercase">Coming soon</p>
              <h3 className="mt-2 text-xl font-bold text-navy">{product.name}</h3>
              <p className="mt-1 text-sm font-medium text-slate-500">{product.positioning}</p>
              <p className="mt-3 text-sm leading-6 text-slate-600">{product.summary}</p>
            </Link>
          ))}
        </div>
      </section>

      <section className="bg-mist">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 md:grid-cols-2">
          <div className="rounded-3xl bg-navy p-8 text-white">
            <h2 className="text-2xl font-bold">Built once. Sold as many products.</h2>
            <p className="mt-3 text-sm leading-7 text-slate-200">
              Multi-tenant SaaS, identity, files, notifications, and dashboards are shared. Each
              product adds its own domain — coaching, HR, clinics, schools, hotels, travel, or
              procurement.
            </p>
            <Link to="/stack" className="mt-6 inline-block text-sm font-semibold text-sky-300 hover:underline">
              See the platform
            </Link>
          </div>
          <div className="rounded-3xl border border-line bg-white p-8">
            <h2 className="text-2xl font-bold text-navy">Install, then subscribe</h2>
            <p className="mt-3 text-sm leading-7 text-slate-600">
              Every product is Basic, Pro, or Plus. You pay a one-time installation, then a
              recurring licence — on Niyamstack Cloud, or a dedicated VPS we install remotely.
            </p>
            <Link to="/pricing" className="mt-6 inline-block text-sm font-semibold text-brand hover:underline">
              How pricing works
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
