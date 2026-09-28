import { useState, type FormEvent } from "react"
import { company } from "../data/company"

export function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [topic, setTopic] = useState("Products")
  const [message, setMessage] = useState("")

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const body = [`Name: ${name}`, `Email: ${email}`, "", message].join("\n")
    const href = `mailto:${company.email}?subject=${encodeURIComponent(`Niyamstack — ${topic}`)}&body=${encodeURIComponent(body)}`
    window.location.href = href
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold tracking-wide text-brand uppercase">Contact Us</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">Talk to Niyamstack</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Product interest, installation quotes, or partnerships — call sales or write to us.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="rounded-2xl bg-mist p-6">
            <p className="text-sm font-semibold text-navy">Business</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{company.name}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">Owner: {company.owner}</p>

            <p className="mt-5 text-sm font-semibold text-navy">Address</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{company.address}</p>

            <p className="mt-5 text-sm font-semibold text-navy">Sales</p>
            <a className="mt-1 block text-lg font-semibold text-brand hover:underline" href={company.phoneHref}>
              {company.phone}
            </a>

            <p className="mt-5 text-sm font-semibold text-navy">Email</p>
            <a className="mt-1 block text-brand hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>

            <p className="mt-5 text-sm font-semibold text-navy">Web</p>
            <a className="mt-1 block text-brand hover:underline" href={company.website}>
              {company.websiteLabel}
            </a>
          </div>
        </div>

        <form onSubmit={onSubmit} className="grid gap-4 lg:col-span-3">
          <label className="text-sm font-medium text-navy">
            Name
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="text-sm font-medium text-navy">
            Email
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="text-sm font-medium text-navy">
            Topic
            <select
              value={topic}
              onChange={(event) => setTopic(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            >
              <option>Products</option>
              <option>Pricing / installation quote</option>
              <option>Demo request</option>
              <option>Partnership</option>
              <option>Other</option>
            </select>
          </label>
          <label className="text-sm font-medium text-navy">
            Message
            <textarea
              required
              rows={5}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>
          <button
            type="submit"
            className="w-fit rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
          >
            Open email to {company.email}
          </button>
        </form>
      </div>
    </div>
  )
}
