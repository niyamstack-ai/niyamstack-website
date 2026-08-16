import { Link } from "react-router-dom"
import { products } from "../data/products"

export function AboutPage() {
  return (
    <div>
      <section className="bg-navy">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-20">
          <img
            src="/brand/lockup-white.png"
            alt="Niyamstack Technologies"
            className="h-20 w-auto max-w-full object-contain sm:h-28 md:h-32"
          />
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
            We build and sell industry software on one shared SaaS platform.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">About</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">A product company</h1>
            <div className="mt-8 flex justify-center lg:justify-start">
              <img
                src="/brand/mark-blue.png"
                alt=""
                className="h-28 w-28 object-contain sm:h-32 sm:w-32"
              />
            </div>
          </div>
          <div className="space-y-5 text-base leading-8 text-slate-600 lg:col-span-7">
            <p>
              Niyamstack Technologies designs, builds, and sells commercial products for operators
              who run institutes, companies, clinics, schools, hotels, travel agencies, and
              procurement teams.
            </p>
            <p>
              The seven products are not unrelated apps. They share tenancy, identity, files,
              notifications, workflows, and operations. Each product then adds the modules its
              market needs.
            </p>
            <p>
              This website is the company and product home — for buyers and partners, not for
              classroom programs.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "One platform",
              text: "Shared SaaS foundations so every product is secure, multi-tenant, and ready to operate.",
            },
            {
              title: "Seven markets",
              text: "Coaching, HR, healthcare, schools, hotels, travel, and vendor procurement.",
            },
            {
              title: "How we sell",
              text: "Basic, Pro, or Plus. One-time installation, then a recurring licence — cloud or remote VPS. No on-prem visits.",
            },
          ].map((item) => (
            <article key={item.title} className="rounded-2xl border border-line bg-mist p-6">
              <h2 className="text-lg font-bold text-navy">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-slate-600">{item.text}</p>
            </article>
          ))}
        </div>

        <h2 className="mt-16 text-2xl font-bold text-navy">The product lineup</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              key={product.slug}
              to={`/products/${product.slug}`}
              className="rounded-2xl border border-line p-5 transition hover:border-brand/40 hover:shadow-md"
            >
              <h3 className="font-bold text-navy">{product.name}</h3>
              <p className="mt-1 text-sm text-brand">{product.positioning}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{product.buyer}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/products"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
          >
            See products
          </Link>
          <Link
            to="/pricing"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
          >
            See pricing
          </Link>
        </div>
      </section>
    </div>
  )
}
