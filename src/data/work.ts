export type WorkKind = "saas" | "static" | "dynamic"

export type WorkItem = {
  slug: string
  title: string
  kind: WorkKind
  kindLabel: string
  summary: string
  href?: string
  image?: string
  imageAlt: string
  tags: string[]
}

/** Portfolio samples — no client/company names; design style only */
export const workItems: WorkItem[] = [
  {
    slug: "propel",
    title: "Propel — coaching & placement OS",
    kind: "saas",
    kindLabel: "Live SaaS",
    summary:
      "Admissions, academics, fees, placement, and People/HR for institutes — plus a public institute site.",
    href: "https://propel.testing.niyamstack.com/s/aarohan",
    image: "/samples/sample-propel.webp",
    imageAlt: "Propel coaching software dashboard sample",
    tags: ["SaaS", "Education", "Dynamic"],
  },
  {
    slug: "clinic",
    title: "Clinic & healthcare brochure",
    kind: "static",
    kindLabel: "Static website",
    summary: "Trust-led hero, services, and appointment CTA — built for local clinics.",
    image: "/samples/sample-clinic.webp",
    imageAlt: "Sample clinic website homepage design",
    tags: ["Static", "Healthcare"],
  },
  {
    slug: "coaching",
    title: "Coaching institute site",
    kind: "static",
    kindLabel: "Static website",
    summary: "Courses, results, and enquiry flow for coaching brands.",
    image: "/samples/sample-coaching.webp",
    imageAlt: "Sample coaching institute website homepage",
    tags: ["Static", "Education"],
  },
  {
    slug: "retail",
    title: "Boutique / retail lookbook",
    kind: "static",
    kindLabel: "Static website",
    summary: "Product-forward homepage with collections and shop CTAs.",
    image: "/samples/sample-retail.webp",
    imageAlt: "Sample retail boutique website homepage",
    tags: ["Static", "Retail"],
  },
  {
    slug: "restaurant",
    title: "Restaurant & dining",
    kind: "static",
    kindLabel: "Static website",
    summary: "Food photography hero, menu highlights, and table booking CTA.",
    image: "/samples/sample-restaurant.webp",
    imageAlt: "Sample restaurant website homepage",
    tags: ["Static", "Hospitality"],
  },
  {
    slug: "consulting",
    title: "Consulting / professional services",
    kind: "static",
    kindLabel: "Static website",
    summary: "Clean corporate storytelling with case-style cards and contact.",
    image: "/samples/sample-consulting.webp",
    imageAlt: "Sample consulting firm website homepage",
    tags: ["Static", "Services"],
  },
  {
    slug: "realty",
    title: "Real estate listings site",
    kind: "dynamic",
    kindLabel: "Dynamic website",
    summary: "Property search, listing cards, and enquiry — updateable inventory style.",
    image: "/samples/sample-realty.webp",
    imageAlt: "Sample real estate listings website",
    tags: ["Dynamic", "Real estate"],
  },
  {
    slug: "fitness",
    title: "Fitness & gym brand",
    kind: "static",
    kindLabel: "Static website",
    summary: "Bold lifestyle hero, class strip, and join CTA for gyms.",
    image: "/samples/sample-fitness.webp",
    imageAlt: "Sample fitness gym website homepage",
    tags: ["Static", "Fitness"],
  },
  {
    slug: "travel",
    title: "Travel & tours",
    kind: "dynamic",
    kindLabel: "Dynamic website",
    summary: "Destination hero, package cards, and trip enquiry — package-driven layout.",
    image: "/samples/sample-travel.webp",
    imageAlt: "Sample travel and tours website homepage",
    tags: ["Dynamic", "Travel"],
  },
  {
    slug: "dental",
    title: "Dental practice site",
    kind: "static",
    kindLabel: "Static website",
    summary: "Bright clinical look with treatments grid and book-visit CTA.",
    image: "/samples/sample-dental.webp",
    imageAlt: "Sample dental clinic website homepage",
    tags: ["Static", "Healthcare"],
  },
  {
    slug: "portal",
    title: "Student / campus portal UI",
    kind: "dynamic",
    kindLabel: "Dynamic web app",
    summary: "Dashboard-style portal for attendance, fees, and courses — CMS/admin ready.",
    image: "/samples/sample-portal.webp",
    imageAlt: "Sample student campus portal dashboard",
    tags: ["Dynamic", "Portal"],
  },
]

export const workFilters: { id: "all" | WorkKind; label: string }[] = [
  { id: "all", label: "All samples" },
  { id: "static", label: "Static" },
  { id: "dynamic", label: "Dynamic" },
  { id: "saas", label: "SaaS" },
]
