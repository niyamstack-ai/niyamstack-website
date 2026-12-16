import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"
import { company } from "../data/company"
import { products } from "../data/products"

export function AboutPage() {
  return (
    <div>
      <PageMeta
        title={`About ${company.name} | Website Development & SaaS | ${company.city}`}
        description={`${company.name} builds websites for businesses and industry SaaS products from ${company.city}, ${company.country}. Owned by ${company.owner}.`}
        path="/about"
      />

      <section className="bg-navy">
        <div className="mx-auto flex max-w-6xl flex-col items-center px-4 py-16 text-center sm:px-6 sm:py-20">
          <img
            src="/brand/lockup-white.png"
            alt="Niyamstack Technologies"
            className="h-20 w-auto max-w-full object-contain sm:h-28 md:h-32"
          />
          <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-200">
            We build websites for businesses — and industry software on one shared SaaS platform.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-brand uppercase">About</p>
            <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">
              Software craft from {company.city}
            </h1>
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
              {company.name}, owned by {company.owner}, helps businesses get online with static and
              dynamic websites — and builds commercial SaaS products for operators who run
              institutes, companies, clinics, schools, hotels, travel agencies, and procurement
              teams.
            </p>
            <p>
              Our flagship product, Propel, is live for coaching and placement institutes. More
              products share the same tenancy, identity, files, notifications, and workflows.
            </p>
            <p>
              Based in {company.city}, we work with clients across {company.country} and remotely
              with teams abroad.
            </p>
          </div>
        </div>

        <div className="mt-16 grid gap-5 md:grid-cols-3">
          {[
            {
              title: "Website development",
              text: "Static sites, dynamic websites, and custom web apps for local and remote businesses.",
            },
            {
              title: "Industry SaaS",
              text: "Propel is live. More products for HR, healthcare, schools, hotels, travel, and procurement are on the roadmap.",
            },
            {
              title: "How we work",
              text: "Clear scope, mobile-first delivery, and practical support after launch — from Pune to remote clients.",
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
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-bold text-navy">{product.name}</h3>
                <span className="text-xs font-semibold text-brand">
                  {product.status === "live" ? "Live" : "Soon"}
                </span>
              </div>
              <p className="mt-1 text-sm text-brand">{product.positioning}</p>
              <p className="mt-2 text-sm leading-6 text-slate-600">{product.buyer}</p>
            </Link>
          ))}
        </div>

        <div className="mt-12 flex flex-wrap gap-3">
          <Link
            to="/services"
            className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
          >
            Website services
          </Link>
          <Link
            to="/products"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
          >
            See products
          </Link>
          <Link
            to="/contact"
            className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
          >
            Contact us
          </Link>
        </div>
      </section>
    </div>
  )
}
