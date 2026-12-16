import { useEffect, useState, type FormEvent } from "react"
import { formatInr, type WebsitePackage } from "../data/websitePackages"

export type BookingDetails = {
  name: string
  email: string
  phone: string
  businessName: string
  projectNote: string
}

type BookingModalProps = {
  pkg: WebsitePackage
  open: boolean
  busy: boolean
  error: string | null
  onClose: () => void
  onSubmit: (details: BookingDetails) => void
}

export function BookingModal({ pkg, open, busy, error, onClose, onSubmit }: BookingModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [businessName, setBusinessName] = useState("")
  const [projectNote, setProjectNote] = useState("")

  useEffect(() => {
    if (!open) return
    document.body.style.overflow = "hidden"
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  if (!open) return null

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      businessName: businessName.trim(),
      projectNote: projectNote.trim(),
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/50 p-4 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close booking form"
        onClick={onClose}
      />
      <div className="relative z-10 w-full max-w-lg rounded-2xl bg-white p-6 shadow-xl sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold tracking-wider text-brand uppercase">Book package</p>
            <h2 className="mt-1 text-2xl font-bold text-navy">{pkg.name}</h2>
            <p className="mt-1 text-sm text-slate-600">
              {pkg.pagesLabel} · Pay now {formatInr(pkg.bookingAmount)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-mist"
          >
            Close
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 grid gap-3">
          <label className="text-sm font-medium text-navy">
            Full name *
            <input
              required
              value={name}
              onChange={(event) => setName(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="text-sm font-medium text-navy">
            Email *
            <input
              required
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="text-sm font-medium text-navy">
            Phone / WhatsApp *
            <input
              required
              value={phone}
              onChange={(event) => setPhone(event.target.value)}
              placeholder="+91…"
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="text-sm font-medium text-navy">
            Business / project name
            <input
              value={businessName}
              onChange={(event) => setBusinessName(event.target.value)}
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>
          <label className="text-sm font-medium text-navy">
            Project note
            <textarea
              rows={3}
              value={projectNote}
              onChange={(event) => setProjectNote(event.target.value)}
              placeholder="Briefly describe what you need"
              className="mt-1 w-full rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
            />
          </label>

          {error ? <p className="text-sm text-red-600">{error}</p> : null}

          <button
            type="submit"
            disabled={busy}
            className="mt-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-bright disabled:opacity-60"
          >
            {busy ? "Opening Razorpay…" : `Proceed to pay ${formatInr(pkg.bookingAmount)}`}
          </button>
          <p className="text-xs text-slate-500">
            After payment you’ll get a confirmation email. Razorpay also sends a payment receipt.
          </p>
        </form>
      </div>
    </div>
  )
}
