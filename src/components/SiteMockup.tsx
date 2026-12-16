type SiteMockupProps = {
  accent: string
  headline: string
  blurredLabel: string
  className?: string
}

/** CSS browser-frame mock with blurred brand strip — no real client identity. */
export function SiteMockup({ accent, headline, blurredLabel, className = "" }: SiteMockupProps) {
  return (
    <div
      className={`overflow-hidden rounded-xl border border-line bg-white shadow-sm ${className}`}
      aria-hidden
    >
      <div className="flex items-center gap-1.5 border-b border-line bg-mist px-3 py-2">
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="h-2 w-2 rounded-full bg-slate-300" />
        <span className="ml-2 h-2 flex-1 rounded-full bg-slate-200" />
      </div>
      <div className="relative bg-gradient-to-br from-slate-50 to-sky-50 p-4 sm:p-5">
        <div
          className="mb-3 inline-block max-w-[70%] select-none rounded px-2 py-1 text-xs font-semibold text-transparent"
          style={{
            backgroundColor: accent,
            filter: "blur(5px)",
          }}
        >
          {blurredLabel}
        </div>
        <p className="max-w-[90%] text-sm font-bold leading-snug text-navy sm:text-base">{headline}</p>
        <div className="mt-3 flex gap-2">
          <span className="h-6 w-16 rounded-full" style={{ backgroundColor: accent }} />
          <span className="h-6 w-14 rounded-full bg-slate-200" />
        </div>
        <div className="mt-4 grid grid-cols-3 gap-2">
          <span className="h-12 rounded-lg bg-white/80 ring-1 ring-line" />
          <span className="h-12 rounded-lg bg-white/80 ring-1 ring-line" />
          <span className="h-12 rounded-lg bg-white/80 ring-1 ring-line" />
        </div>
        <p className="pointer-events-none absolute right-3 bottom-2 text-[10px] font-semibold tracking-wide text-slate-400 uppercase">
          Sample layout
        </p>
      </div>
    </div>
  )
}

export function PropelUiMockup({ className = "" }: { className?: string }) {
  return (
    <div
      className={`overflow-hidden rounded-2xl border border-white/10 bg-slate-900 shadow-xl ${className}`}
      aria-hidden
    >
      <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-sky-400" />
        <span className="text-xs font-semibold tracking-wide text-sky-200 uppercase">Propel</span>
        <span className="ml-auto text-[10px] text-slate-400">Dashboard preview</span>
      </div>
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {["Enquiries", "Batches", "Fees due"].map((label) => (
          <div key={label} className="rounded-xl bg-white/5 p-3 ring-1 ring-white/10">
            <p className="text-[10px] tracking-wide text-slate-400 uppercase">{label}</p>
            <p className="mt-1 text-lg font-bold text-white">{label === "Fees due" ? "₹1.2L" : "48"}</p>
          </div>
        ))}
      </div>
      <div className="space-y-2 px-4 pb-4">
        {[72, 54, 88].map((width, index) => (
          <div key={index} className="flex items-center gap-3 rounded-lg bg-white/5 px-3 py-2">
            <span className="h-6 w-6 rounded-full bg-sky-500/40" />
            <span
              className="h-2 rounded-full bg-white/20"
              style={{ width: `${width}%` }}
            />
          </div>
        ))}
      </div>
    </div>
  )
}
