import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { products } from "../data/products"

export function ProductsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageMeta
        title="Products | Propel & Industry SaaS | Niyamstack"
        description="Niyamstack product family — Propel is live for coaching institutes. More industry SaaS products coming on one shared platform."
      />

      <p className="text-sm font-semibold tracking-wide text-brand uppercase">Product family</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
        Seven products on one SaaS platform
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Propel is live today. The rest of the lineup shares the same platform and sells as Basic,
        Pro, or Plus — installation first, then a recurring licence.
      </p>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        {products.map((product) => (
          <Link
            key={product.slug}
            to={`/products/${product.slug}`}
            className="flex flex-col rounded-2xl border border-line p-7 transition hover:border-brand/40 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-2xl font-bold text-navy">{product.name}</h2>
              <span
                className={[
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  product.status === "live"
                    ? "bg-emerald-50 text-emerald-700"
                    : "bg-mist text-brand",
                ].join(" ")}
              >
                {product.status === "live" ? "Live" : "Coming soon"}
              </span>
            </div>
            <p className="mt-1 font-medium text-brand">{product.positioning}</p>
            <p className="mt-3 text-sm leading-6 text-slate-600">{product.summary}</p>
            <p className="mt-4 text-xs font-medium tracking-wide text-slate-500 uppercase">
              Buyer: {product.buyer}
            </p>
            {product.status === "live" && product.demoUrl ? (
              <span className="mt-4 text-sm font-semibold text-brand">See live demo →</span>
            ) : null}
          </Link>
        ))}
      </div>
    </div>
  )
}
