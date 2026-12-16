import { Link } from "react-router-dom"
import { PageMeta } from "../components/PageMeta"

export function NotFoundPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-24 text-center sm:px-6">
      <PageMeta
        title="Page not found | Niyamstack"
        description="This page does not exist on niyamstack.com."
        path="/404"
      />
      <p className="text-sm font-semibold tracking-wide text-brand uppercase">404</p>
      <h1 className="mt-3 text-4xl font-extrabold tracking-tight text-navy">Page not found</h1>
      <p className="mt-4 text-slate-600">
        That link doesn’t match any page on this site. Try services, work samples, or contact.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="rounded-full bg-brand px-6 py-3 text-sm font-semibold text-white hover:bg-brand-bright"
        >
          Home
        </Link>
        <Link
          to="/services#pricing"
          className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
        >
          Packages
        </Link>
        <Link
          to="/work"
          className="rounded-full border border-line px-6 py-3 text-sm font-semibold text-navy hover:border-brand"
        >
          Sample websites
        </Link>
      </div>
    </div>
  )
}
