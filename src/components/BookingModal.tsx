import { useEffect, useState, type FormEvent } from "react"
import { countryCodes, defaultCountryDial } from "../data/countryCodes"
import { formatInr, type WebsitePackage } from "../data/websitePackages"

export type BookingDetails = {
  name: string
  email: string
  phone: string
  businessName: string
  projectNote: string
}

export type BookingPhase = "form" | "paying" | "confirming"

type BookingModalProps = {
  pkg: WebsitePackage
  open: boolean
  phase: BookingPhase
  error: string | null
  onClose: () => void
  onSubmit: (details: BookingDetails) => void
}

export function BookingModal({ pkg, open, phase, error, onClose, onSubmit }: BookingModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [countryDial, setCountryDial] = useState(defaultCountryDial)
  const [phoneLocal, setPhoneLocal] = useState("")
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

  const locked = phase !== "form"

  function handleSubmit(event: FormEvent) {
    event.preventDefault()
    const local = phoneLocal.replace(/\D/g, "")
    onSubmit({
      name: name.trim(),
      email: email.trim(),
      phone: `${countryDial}${local}`,
      businessName: businessName.trim(),
      projectNote: projectNote.trim(),
    })
  }

  if (phase === "confirming") {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-navy/70 p-4">
        <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-xl">
          <div
            className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-line border-t-brand"
            aria-hidden
          />
          <p className="mt-6 text-xs font-semibold tracking-wider text-emerald-700 uppercase">
            Payment received
          </p>
          <h2 className="mt-2 text-2xl font-bold text-navy">Confirming your order…</h2>
          <p className="mt-3 text-sm leading-6 text-slate-600">
            Please don’t close this window. We’re verifying payment and sending your confirmation
            email.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-navy/50 p-4 sm:items-center">
      <button
        type="button"
        className="absolute inset-0 cursor-default"
        aria-label="Close booking form"
        disabled={locked}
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
          {!locked ? (
            <button
              type="button"
              onClick={onClose}
              className="rounded-full px-3 py-1 text-sm text-slate-500 hover:bg-mist"
            >
              Close
            </button>
          ) : null}
        </div>

        {phase === "paying" ? (
          <div className="mt-8 text-center">
            <div
              className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-line border-t-brand"
              aria-hidden
            />
            <p className="mt-4 text-sm font-semibold text-navy">Waiting for Razorpay…</p>
            <p className="mt-2 text-sm text-slate-600">Complete payment in the Razorpay window.</p>
          </div>
        ) : (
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
            <div>
              <p className="text-sm font-medium text-navy">Phone / WhatsApp *</p>
              <div className="mt-1 flex gap-2">
                <label className="sr-only" htmlFor="country-code">
                  Country code
                </label>
                <select
                  id="country-code"
                  value={countryDial}
                  onChange={(event) => setCountryDial(event.target.value)}
                  className="w-[9.5rem] shrink-0 rounded-xl border border-line bg-white px-2 py-2.5 text-sm outline-none focus:border-brand"
                >
                  {countryCodes.map((country) => (
                    <option key={`${country.code}-${country.dial}`} value={country.dial}>
                      {country.dial} {country.code}
                    </option>
                  ))}
                </select>
                <input
                  required
                  inputMode="numeric"
                  autoComplete="tel-national"
                  value={phoneLocal}
                  onChange={(event) => setPhoneLocal(event.target.value.replace(/[^\d\s-]/g, ""))}
                  placeholder="Mobile number"
                  className="min-w-0 flex-1 rounded-xl border border-line px-3 py-2.5 text-sm outline-none focus:border-brand"
                />
              </div>
            </div>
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
              className="mt-2 rounded-full bg-brand px-5 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
            >
              Proceed to pay {formatInr(pkg.bookingAmount)}
            </button>
            <p className="text-xs text-slate-500">
              After payment you’ll get a confirmation email. Razorpay also sends a payment receipt.
            </p>
          </form>
        )}
      </div>
    </div>
  )
}
