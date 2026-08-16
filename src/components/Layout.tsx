import { useEffect, useState } from "react"
import { Link, NavLink, Outlet } from "react-router-dom"
import { Logo } from "./Logo"

const nav = [
  { to: "/products", label: "Products" },
  { to: "/pricing", label: "Pricing" },
  { to: "/stack", label: "Platform" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
]

function linkClass({ isActive }: { isActive: boolean }) {
  return [
    "rounded-full px-3 py-2 text-sm font-medium transition",
    isActive ? "bg-white/10 text-white" : "text-slate-200 hover:bg-white/5 hover:text-white",
  ].join(" ")
}

export function Layout() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <div className="flex min-h-svh flex-col bg-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
            <Logo className="h-14 w-[min(100%,280px)] sm:h-16 sm:w-[320px] md:h-[4.75rem] md:w-[360px]" />
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} className={linkClass}>
                {item.label}
              </NavLink>
            ))}
            <Link
              to="/contact"
              className="ml-2 rounded-full bg-brand-bright px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
            >
              Talk to us
            </Link>
          </nav>

          <button
            type="button"
            className="rounded-lg p-2 text-white md:hidden"
            aria-expanded={open}
            aria-label="Toggle menu"
            onClick={() => setOpen((value) => !value)}
          >
            <span className="block h-0.5 w-5 bg-white" />
            <span className="mt-1.5 block h-0.5 w-5 bg-white" />
            <span className="mt-1.5 block h-0.5 w-5 bg-white" />
          </button>
        </div>

        {open ? (
          <div className="border-t border-white/10 bg-navy px-4 py-4 md:hidden">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={linkClass}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        ) : null}
      </header>

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="bg-navy text-slate-300">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
          <div className="md:col-span-2">
            <Logo className="h-16 w-[min(100%,320px)] sm:h-20 sm:w-[380px]" />
            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
              Niyamstack Technologies builds and sells industry software on one shared SaaS
              platform. One stack. Many products.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-sky-200 uppercase">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/products" className="hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white">
                  Pricing
                </Link>
              </li>
              <li>
                <Link to="/stack" className="hover:text-white">
                  Platform
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-sky-200 uppercase">Sales</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a className="hover:text-white" href="tel:+918122181169">
                  +91-8122181169
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="mailto:info@niyamstack.com">
                  info@niyamstack.com
                </a>
              </li>
              <li>
                <a className="hover:text-white" href="https://www.niyamstack.com">
                  www.niyamstack.com
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <p className="mx-auto max-w-6xl px-4 py-5 text-center text-xs tracking-[0.18em] text-sky-200/80 uppercase sm:px-6">
            One stack. Many products. Endless possibilities.
          </p>
        </div>
      </footer>
    </div>
  )
}
