export type WorkKind = "saas" | "static" | "dynamic"

export type WorkItem = {
  slug: string
  title: string
  kind: WorkKind
  kindLabel: string
  summary: string
  href?: string
  image?: string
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
    image: "/work/sample-propel.jpg",
    tags: ["SaaS", "Education", "Dynamic"],
  },
  {
    slug: "clinic",
    title: "Clinic & healthcare brochure",
    kind: "static",
    kindLabel: "Static website",
    summary: "Trust-led hero, services, and appointment CTA — built for local clinics.",
    image: "/work/sample-clinic.jpg",
    tags: ["Static", "Healthcare"],
  },
  {
    slug: "coaching",
    title: "Coaching institute site",
    kind: "static",
    kindLabel: "Static website",
    summary: "Courses, results, and enquiry flow for coaching brands.",
    image: "/work/sample-coaching.jpg",
    tags: ["Static", "Education"],
  },
  {
    slug: "retail",
    title: "Boutique / retail lookbook",
    kind: "static",
    kindLabel: "Static website",
    summary: "Product-forward homepage with collections and shop CTAs.",
    image: "/work/sample-retail.jpg",
    tags: ["Static", "Retail"],
  },
  {
    slug: "restaurant",
    title: "Restaurant & dining",
    kind: "static",
    kindLabel: "Static website",
    summary: "Food photography hero, menu highlights, and table booking CTA.",
    image: "/work/sample-restaurant.jpg",
    tags: ["Static", "Hospitality"],
  },
  {
    slug: "consulting",
    title: "Consulting / professional services",
    kind: "static",
    kindLabel: "Static website",
    summary: "Clean corporate storytelling with case-style cards and contact.",
    image: "/work/sample-consulting.jpg",
    tags: ["Static", "Services"],
  },
  {
    slug: "realty",
    title: "Real estate listings site",
    kind: "dynamic",
    kindLabel: "Dynamic website",
    summary: "Property search, listing cards, and enquiry — updateable inventory style.",
    image: "/work/sample-realty.jpg",
    tags: ["Dynamic", "Real estate"],
  },
  {
    slug: "fitness",
    title: "Fitness & gym brand",
    kind: "static",
    kindLabel: "Static website",
    summary: "Bold lifestyle hero, class strip, and join CTA for gyms.",
    image: "/work/sample-fitness.jpg",
    tags: ["Static", "Fitness"],
  },
  {
    slug: "travel",
    title: "Travel & tours",
    kind: "dynamic",
    kindLabel: "Dynamic website",
    summary: "Destination hero, package cards, and trip enquiry — package-driven layout.",
    image: "/work/sample-travel.jpg",
    tags: ["Dynamic", "Travel"],
  },
  {
    slug: "dental",
    title: "Dental practice site",
    kind: "static",
    kindLabel: "Static website",
    summary: "Bright clinical look with treatments grid and book-visit CTA.",
    image: "/work/sample-dental.jpg",
    tags: ["Static", "Healthcare"],
  },
  {
    slug: "portal",
    title: "Student / campus portal UI",
    kind: "dynamic",
    kindLabel: "Dynamic web app",
    summary: "Dashboard-style portal for attendance, fees, and courses — CMS/admin ready.",
    image: "/work/sample-portal.jpg",
    tags: ["Dynamic", "Portal"],
  },
]

export const workFilters: { id: "all" | WorkKind; label: string }[] = [
  { id: "all", label: "All samples" },
  { id: "static", label: "Static" },
  { id: "dynamic", label: "Dynamic" },
  { id: "saas", label: "SaaS" },
]
