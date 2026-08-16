import { Link, useParams } from "react-router-dom"
import { getProduct, products } from "../data/products"

export function ProductDetailPage() {
  const { slug } = useParams()
  const product = slug ? getProduct(slug) : undefined

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <h1 className="text-2xl font-bold text-navy">Product not found</h1>
        <Link to="/products" className="mt-4 inline-block text-brand hover:underline">
          Back to products
        </Link>
      </div>
    )
  }

  const others = products.filter((item) => item.slug !== product.slug)

  return (
    <div>
      <section className="bg-navy text-white">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
          <Link to="/products" className="text-sm font-medium text-sky-300 hover:underline">
            All products
          </Link>
          <p className="mt-6 text-sm font-semibold tracking-[0.2em] text-sky-300 uppercase">Coming soon</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-tight sm:text-5xl">{product.name}</h1>
          <p className="mt-3 text-xl text-sky-100">{product.positioning}</p>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-200">{product.summary}</p>
          <p className="mt-6 text-sm text-slate-300">Built for {product.buyer}.</p>
          <Link
            to="/pricing"
            className="mt-8 inline-flex rounded-full bg-brand-bright px-5 py-2.5 text-sm font-semibold text-white hover:bg-sky-500"
          >
            Basic · Pro · Plus pricing
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-2xl font-bold text-navy">Foundation capabilities</h2>
        <p className="mt-2 max-w-2xl text-slate-600">
          The Basic plan starts here. Pro and Plus add Growth and Scale modules on the same product.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2">
          {product.highlights.map((item) => (
            <article key={item.name} className="rounded-2xl border border-line p-5">
              <p className="text-xs font-semibold tracking-wider text-brand uppercase">{item.category}</p>
              <h3 className="mt-2 font-semibold text-navy">{item.name}</h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.description}</p>
            </article>
          ))}
        </div>
        <div className="mt-10 rounded-2xl bg-mist p-6">
          <p className="text-sm text-slate-600">
            {product.name} follows the company rule: one-time installation, then a recurring Basic,
            Pro, or Plus licence — on Niyamstack Cloud or a dedicated VPS (remote install, no site visit).
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Link
              to="/pricing"
              className="inline-flex rounded-full bg-brand px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-bright"
            >
              View pricing
            </Link>
            <Link
              to="/contact"
              className="inline-flex rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-navy hover:border-brand"
            >
              Request a quote
            </Link>
          </div>
        </div>
      </section>

      <section className="border-t border-line">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <h2 className="text-lg font-bold text-navy">More products</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            {others.map((item) => (
              <Link
                key={item.slug}
                to={`/products/${item.slug}`}
                className="rounded-full border border-line px-4 py-2 text-sm font-medium text-navy hover:border-brand hover:text-brand"
              >
                {item.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
