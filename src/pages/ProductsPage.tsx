import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { products } from "../data/products"

export function ProductsPage() {
  const live = products.filter((product) => product.status === "live")
  const roadmap = products.filter((product) => product.status !== "live")

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageMeta
        title="Products | Propel & People | Niyamstack"
        description="Propel is live for coaching institutes, including the People HR module. More industry SaaS products are coming on the same platform."
        path="/products"
      />

      <p className="text-sm font-semibold tracking-wide text-brand uppercase">Products</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        Propel is live — People included
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Website packages for local businesses, plus Propel for coaching institutes. People (staff /
        HR) ships as a live module inside Propel today.
      </p>
      <p className="mt-4">
        <Link to="/pricing" className="text-sm font-semibold text-brand hover:underline">
          View product plans (Basic · Pro · Plus) →
        </Link>
      </p>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {live.map((product) => (
          <article
            key={product.slug}
            className="flex flex-col rounded-3xl border border-brand/30 bg-white p-7 shadow-sm sm:p-8"
          >
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  {product.statusLabel || "Live"}
                </span>
                <h2 className="mt-3 text-3xl font-extrabold text-navy">{product.name}</h2>
                <p className="mt-1 font-medium text-brand">{product.positioning}</p>
              </div>
            </div>
            <p className="mt-4 flex-1 text-sm leading-7 text-slate-600">{product.summary}</p>
            <p className="mt-3 text-xs font-medium tracking-wide text-slate-500 uppercase">
              Buyer: {product.buyer}
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {product.demoUrl ? (
                <a
                  href={product.demoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-bright"
                >
                  See live demo
                </a>
              ) : null}
              <Link
                to={`/products/${product.slug}`}
                className="rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy hover:border-brand"
              >
                Explore {product.name}
              </Link>
              {product.slug === "propel" ? (
                <Link
                  to="/services#pricing"
                  className="rounded-full border border-emerald-600/30 bg-emerald-50 px-5 py-2.5 text-sm font-semibold text-emerald-800 hover:bg-emerald-100"
                >
                  Website packages
                </Link>
              ) : null}
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 rounded-2xl bg-mist p-6 sm:p-8">
        <h2 className="text-xl font-bold text-navy">Coming on the same platform</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-600">
          Standalone products for clinics, schools, hotels, travel, and procurement — same install +
          licence model. Ask if you want early access for your industry.
        </p>
        <ul className="mt-5 flex flex-wrap gap-2">
          {roadmap.map((product) => (
            <li key={product.slug}>
              <Link
                to={`/products/${product.slug}`}
                className="inline-flex rounded-full border border-line bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 hover:border-brand hover:text-brand"
              >
                {product.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
