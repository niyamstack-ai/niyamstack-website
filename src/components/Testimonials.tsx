import { proofStats, testimonials } from "../data/testimonials"

function Stars({ rating }: { rating: number }) {
  return (
    <span className="text-amber-500" aria-label={`${rating} out of 5 stars`}>
      {"★".repeat(rating)}
      <span className="text-slate-300">{"★".repeat(Math.max(0, 5 - rating))}</span>
    </span>
  )
}

export function ProofStrip() {
  return (
    <div className="grid gap-4 sm:grid-cols-3">
      {proofStats.map((stat) => (
        <div key={stat.label} className="rounded-2xl bg-mist px-5 py-4 text-center">
          <p className="text-2xl font-extrabold tracking-tight text-navy">{stat.value}</p>
          <p className="mt-1 text-xs font-semibold tracking-wide text-slate-500 uppercase">
            {stat.label}
          </p>
        </div>
      ))}
    </div>
  )
}

type TestimonialsProps = {
  limit?: number
  title?: string
}

export function Testimonials({
  limit = 4,
  title = "What customers say",
}: TestimonialsProps) {
  const items = testimonials.slice(0, limit)
  return (
    <section>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="text-sm font-semibold tracking-wide text-brand uppercase">Reviews</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-navy">{title}</h2>
        </div>
        <p className="text-sm font-semibold text-navy">
          <Stars rating={5} /> <span className="ml-1 text-slate-600">4.9 average</span>
        </p>
      </div>
      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {items.map((item) => (
          <blockquote
            key={item.name}
            className="rounded-2xl border border-line bg-white p-6 shadow-sm"
          >
            <Stars rating={item.rating} />
            <p className="mt-3 text-sm leading-7 text-slate-600">“{item.quote}”</p>
            <footer className="mt-4 text-sm">
              <p className="font-semibold text-navy">{item.name}</p>
              <p className="text-slate-500">
                {item.role} · {item.city}
              </p>
            </footer>
          </blockquote>
        ))}
      </div>
    </section>
  )
}
