export type PackageCategory = "static" | "dynamic" | "custom"

export type WebsitePackage = {
  id: string
  name: string
  category: PackageCategory
  badge?: string
  popular?: boolean
  pagesLabel: string
  mrp: number
  price: number
  bookingAmount: number
  bookingLabel: string
  delivery: string
  bestFor: string
  inclusions: string[]
  bookOnline: boolean
  /** Show rolling launch-offer end date (never permanently expires) */
  rollingOffer?: boolean
}

export type WebsiteAddon = {
  name: string
  price: number
  note?: string
}

export function formatInr(amount: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

/** Always ~within the next 15 days; when a window ends, rolls forward. Offer never stops. */
export function rollingOfferEndDate(now = new Date(), cycleDays = 15): Date {
  const dayMs = 24 * 60 * 60 * 1000
  const epoch = Date.UTC(2025, 0, 1)
  const elapsed = Math.max(0, now.getTime() - epoch)
  const cycle = Math.floor(elapsed / (cycleDays * dayMs))
  return new Date(epoch + (cycle + 1) * cycleDays * dayMs)
}

export function formatOfferEnd(date = rollingOfferEndDate()): string {
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  })
}

export const websitePackages: WebsitePackage[] = [
  {
    id: "static-starter",
    name: "Static Starter",
    category: "static",
    pagesLabel: "1 page",
    mrp: 9999,
    price: 4999,
    bookingAmount: 4999,
    bookingLabel: "Pay full & book",
    delivery: "3–5 days",
    bestFor: "Shops, tutors, consultants who need a strong first page",
    inclusions: [
      "1 long landing page",
      "Mobile-friendly layout",
      "WhatsApp + click-to-call buttons",
      "Enquiry form",
      "Basic on-page SEO",
      "Google Maps / location link",
      "1 revision round",
      "15 days free fixes after launch",
    ],
    bookOnline: true,
  },
  {
    id: "static-business",
    name: "Static Business",
    category: "static",
    badge: "Most popular",
    popular: true,
    pagesLabel: "5 pages",
    mrp: 14999,
    price: 5999,
    bookingAmount: 5999,
    bookingLabel: "Pay full & book",
    delivery: "7–10 days",
    bestFor: "Most Pune SMBs — home, about, services, gallery, contact",
    inclusions: [
      "Up to 5 pages (Home, About, Services, Gallery, Contact)",
      "Everything in Starter",
      "On-page SEO on every page",
      "Google Analytics setup",
      "2 revision rounds",
      "30 days free fixes after launch",
    ],
    bookOnline: true,
    rollingOffer: true,
  },
  {
    id: "static-growth",
    name: "Static Growth",
    category: "static",
    pagesLabel: "Up to 10 pages",
    mrp: 24999,
    price: 11999,
    bookingAmount: 6000,
    bookingLabel: "Pay 50% advance & book",
    delivery: "2–3 weeks",
    bestFor: "Growing brands that need more service and story pages",
    inclusions: [
      "Up to 10 pages",
      "Everything in Business",
      "FAQ + testimonials sections",
      "Speed optimisation pass",
      "Google Search Console setup",
      "3 revision rounds",
      "60 days free support",
    ],
    bookOnline: true,
  },
  {
    id: "dynamic-standard",
    name: "Dynamic Standard",
    category: "dynamic",
    pagesLabel: "Up to 10 pages + CMS",
    mrp: 24999,
    price: 14999,
    bookingAmount: 7500,
    bookingLabel: "Pay 50% advance & book",
    delivery: "2–3 weeks",
    bestFor: "Businesses that update content, blogs, or listings often",
    inclusions: [
      "Up to ~10 pages with admin / CMS",
      "Edit text & photos yourself",
      "Blog or news section",
      "Enquiry forms to email / WhatsApp",
      "Gallery / portfolio",
      "Basic SEO + Analytics",
      "Handover guidance",
      "60 days free support",
    ],
    bookOnline: true,
  },
  {
    id: "dynamic-advanced",
    name: "Dynamic Advanced",
    category: "dynamic",
    pagesLabel: "CMS + leads / booking",
    mrp: 39999,
    price: 24999,
    bookingAmount: 12500,
    bookingLabel: "Pay 50% advance & book",
    delivery: "3–4 weeks",
    bestFor: "Teams that need bookings, lead capture, or richer workflows",
    inclusions: [
      "Everything in Dynamic Standard",
      "Lead dashboard or booking / listings (scoped)",
      "Multi-step or upload forms",
      "Training handover session",
      "90 days free support",
    ],
    bookOnline: true,
  },
  {
    id: "custom-app",
    name: "Custom web app",
    category: "custom",
    pagesLabel: "Scoped after discovery",
    mrp: 0,
    price: 49999,
    bookingAmount: 0,
    bookingLabel: "Get a custom quote",
    delivery: "Timeline after scope",
    bestFor: "Portals, dashboards, and product-grade software (same craft as Propel)",
    inclusions: [
      "Requirement workshop",
      "Custom UI and workflows",
      "Role-based access where needed",
      "Cloud or VPS deployment",
      "Written scope before build",
    ],
    bookOnline: false,
  },
]

export const websiteAddons: WebsiteAddon[] = [
  { name: "Extra page", price: 1500 },
  { name: "Blog setup", price: 3000 },
  { name: "Logo design", price: 4000 },
  { name: "CMS upgrade on a static site", price: 5000 },
  { name: "Booking / appointments", price: 6000 },
  { name: "Payment link / simple payments", price: 5000 },
  { name: "Hindi + English", price: 5000 },
  { name: "Monthly care (updates + backups)", price: 999, note: "per month" },
]

export function whatsappBookHref(pkg: WebsitePackage) {
  const text = pkg.bookOnline
    ? `Hi Niyamstack, I want to book *${pkg.name}* (${pkg.pagesLabel}) at ${formatInr(pkg.price)}. Booking amount: ${formatInr(pkg.bookingAmount)}.`
    : `Hi Niyamstack, I want a quote for *${pkg.name}* (from ${formatInr(pkg.price)}).`
  return `https://wa.me/918122181169?text=${encodeURIComponent(text)}`
}
