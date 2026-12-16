import { useState, type FormEvent } from "react"
import { PageMeta } from "../components/PageMeta"
import { company } from "../data/company"

type SubmitState = "idle" | "sending" | "success" | "error"

function paymentsBase() {
  const base = import.meta.env.VITE_PAYMENTS_API
  return typeof base === "string" && base.length > 0 ? base.replace(/\/$/, "") : ""
}

export function ContactPage() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [topic, setTopic] = useState("Website project")
  const [message, setMessage] = useState("")
  const [companyUrl, setCompanyUrl] = useState("")
  const [status, setStatus] = useState<SubmitState>("idle")

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus("sending")

    try {
      const response = await fetch(`${paymentsBase()}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          phone,
          topic,
          message,
          companyUrl,
        }),
      })

      const data = (await response.json().catch(() => ({}))) as { error?: string }
      if (!response.ok) {
        throw new Error(data.error || "Submit failed")
      }

      setStatus("success")
      setName("")
      setEmail("")
      setPhone("")
      setTopic("Website project")
      setMessage("")
      setCompanyUrl("")
    } catch {
      setStatus("error")
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <PageMeta
        title="Contact Niyamstack | Website Projects & Propel Demo | Pune"
        description={`Contact ${company.name} in ${company.city} for website development quotes, Propel demos, and partnerships. Email, phone, or WhatsApp.`}
        path="/contact"
      />

      <p className="text-sm font-semibold tracking-wide text-brand uppercase">Contact Us</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">Let’s talk about your project</h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        Website quotes, Propel demos, or partnerships — send a message and we reply to your inbox.
        Prefer chat? Use WhatsApp.
      </p>

      <div className="mt-10 grid gap-10 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <div className="rounded-2xl bg-mist p-6">
            <p className="text-sm font-semibold text-navy">Business</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{company.name}</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">Owner: {company.owner}</p>

            <p className="mt-5 text-sm font-semibold text-navy">Address</p>
            <p className="mt-1 text-sm leading-6 text-slate-600">{company.address}</p>

            <p className="mt-5 text-sm font-semibold text-navy">Phone</p>
            <a className="mt-1 block text-lg font-semibold text-brand hover:underline" href={company.phoneHref}>
              {company.phone}
            </a>

            <p className="mt-5 text-sm font-semibold text-navy">Email</p>
            <a className="mt-1 block text-brand hover:underline" href={`mailto:${company.email}`}>
              {company.email}
            </a>

            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex w-full items-center justify-center rounded-full bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500"
            >
              Chat on WhatsApp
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
            Phone / WhatsApp
            <input
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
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
              <option>Website project</option>
              <option>Static Starter (1 page)</option>
              <option>Static Business (5 pages)</option>
              <option>Static Growth (10 pages)</option>
              <option>Dynamic Standard</option>
              <option>Dynamic Advanced</option>
              <option>Custom web app</option>
              <option>Propel demo / quote</option>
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

          <label className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden" aria-hidden>
            Company website
            <input
              tabIndex={-1}
              autoComplete="off"
              value={companyUrl}
              onChange={(event) => setCompanyUrl(event.target.value)}
            />
          </label>

          {status === "success" ? (
            <p className="rounded-xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
              Message sent. We will reply to your email soon. You can also reach us on WhatsApp.
            </p>
          ) : null}
          {status === "error" ? (
            <p className="rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              Could not send right now. Please email {company.email} or use WhatsApp.
            </p>
          ) : null}

          <button
            type="submit"
            disabled={status === "sending"}
            className="w-fit rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright disabled:opacity-60"
          >
            {status === "sending" ? "Sending…" : "Send message"}
          </button>
        </form>
      </div>
    </div>
  )
}
