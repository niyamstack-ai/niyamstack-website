import { useEffect, useState } from "react"
import { Link, Outlet, useLocation } from "react-router-dom"
import { company } from "../data/company"
import { Logo } from "./Logo"

const nav = [
  { to: "/services", label: "Services", end: true },
  { to: "/services#pricing", label: "Packages", hash: "pricing" },
  { to: "/work", label: "Work" },
  { to: "/products", label: "Products" },
  { to: "/about", label: "About" },
  { to: "/contact", label: "Contact" },
] as const

function linkClass(active: boolean) {
  return [
    "rounded-full px-3 py-2 text-sm font-medium transition",
    active ? "bg-white/10 text-white" : "text-slate-200 hover:bg-white/5 hover:text-white",
  ].join(" ")
}

export function Layout() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const hash = location.hash.replace(/^#/, "")

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : ""
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  function navActive(item: (typeof nav)[number]) {
    if ("hash" in item && item.hash) {
      return location.pathname === "/services" && hash === item.hash
    }
    if (item.to === "/services") {
      return location.pathname === "/services" && hash !== "pricing"
    }
    if (item.to === "/products") {
      return (
        location.pathname === "/products" ||
        location.pathname.startsWith("/products/") ||
        location.pathname === "/pricing"
      )
    }
    return location.pathname === item.to
  }

  return (
    <div className="flex min-h-svh flex-col bg-white">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-navy/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-4 sm:px-6">
          <Link to="/" className="flex shrink-0 items-center" onClick={() => setOpen(false)}>
            <Logo className="h-10 w-[min(100%,200px)] sm:h-11 sm:w-[220px] md:h-12 md:w-[240px]" />
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {nav.map((item) => {
              const active = navActive(item)
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  className={linkClass(active)}
                  aria-current={active ? "page" : undefined}
                >
                  {item.label}
                </Link>
              )
            })}
            <a
              href={company.whatsappHref}
              target="_blank"
              rel="noreferrer"
              className="ml-2 rounded-full bg-brand-bright px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500"
            >
              WhatsApp
            </a>
          </nav>

          <button
            type="button"
            className="rounded-lg p-2 text-white lg:hidden"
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
          <div className="border-t border-white/10 bg-navy px-4 py-4 lg:hidden">
            <nav className="flex flex-col gap-1">
              {nav.map((item) => {
                const active = navActive(item)
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={linkClass(active)}
                    aria-current={active ? "page" : undefined}
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                  </Link>
                )
              })}
              <a
                href={company.whatsappHref}
                target="_blank"
                rel="noreferrer"
                className="mt-2 rounded-full bg-brand-bright px-4 py-2 text-center text-sm font-semibold text-white"
                onClick={() => setOpen(false)}
              >
                WhatsApp
              </a>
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
            <Logo className="h-12 w-[min(100%,240px)] sm:h-14 sm:w-[280px]" />
            <p className="mt-5 max-w-md text-sm leading-6 text-slate-400">
              {company.name} builds websites for businesses and industry SaaS from {company.city}.
              Static and dynamic sites. Live products like Propel.
            </p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-sky-200 uppercase">Explore</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/services" className="hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link to="/work" className="hover:text-white">
                  Work
                </Link>
              </li>
              <li>
                <Link to="/services#pricing" className="hover:text-white">
                  Packages
                </Link>
              </li>
              <li>
                <Link to="/website-development-pune" className="hover:text-white">
                  Websites · Pune
                </Link>
              </li>
              <li>
                <Link to="/website-development-india" className="hover:text-white">
                  Websites · India
                </Link>
              </li>
              <li>
                <Link to="/website-development" className="hover:text-white">
                  Websites · Worldwide
                </Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-white">
                  Products
                </Link>
              </li>
              <li>
                <Link to="/products/propel" className="hover:text-white">
                  Propel
                </Link>
              </li>
              <li>
                <Link to="/coaching-institute-management-software" className="hover:text-white">
                  Coaching software
                </Link>
              </li>
              <li>
                <Link to="/pricing" className="hover:text-white">
                  Product plans
                </Link>
              </li>
              <li>
                <Link to="/stack" className="hover:text-white">
                  How we install
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-white">
                  About
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-white">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-wider text-sky-200 uppercase">Legal</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/terms" className="hover:text-white">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="hover:text-white">
                  Shipping Policy
                </Link>
              </li>
              <li>
                <Link to="/refund" className="hover:text-white">
                  Refund & Cancellation
                </Link>
              </li>
              <li>
                <a
                  className="hover:text-white"
                  href={company.whatsappHref}
                  target="_blank"
                  rel="noreferrer"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-5 text-xs text-slate-400 sm:px-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-1">
              <p>
                {company.name} · {company.owner}
              </p>
              <p>{company.address}</p>
              <p>
                <a className="hover:text-white" href={company.phoneHref}>
                  {company.phone}
                </a>
                {" · "}
                <a className="hover:text-white" href={`mailto:${company.email}`}>
                  {company.email}
                </a>
              </p>
            </div>
            <p className="tracking-[0.18em] text-sky-200/80 uppercase">
              Websites. Software. Built in Pune.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}
