import type { ReactNode } from "react"

type LegalDocumentProps = {
  eyebrow: string
  title: string
  updated: string
  children: ReactNode
}

export function LegalDocument({ eyebrow, title, updated, children }: LegalDocumentProps) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <p className="text-sm font-semibold tracking-wide text-brand uppercase">{eyebrow}</p>
      <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-navy">{title}</h1>
      <p className="mt-3 text-sm text-slate-500">Last updated: {updated}</p>
      <div className="mt-10 space-y-8 text-base leading-8 text-slate-600 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:tracking-tight [&_h2]:text-navy [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
        {children}
      </div>
    </div>
  )
}
