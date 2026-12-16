export type WorkItem = {
  slug: string
  title: string
  type: string
  summary: string
  href?: string
  image?: string
  tags: string[]
  /** CSS mock theme fallback when no image */
  mock?: {
    accent: string
    headline: string
    blurredLabel: string
    illustrative: boolean
  }
}

export const workItems: WorkItem[] = [
  {
    slug: "propel",
    title: "Propel — Coaching & Placement OS",
    type: "SaaS product",
    summary:
      "End-to-end platform for coaching institutes: admissions, academics, fees, placement, People/HR for staff, and a public institute website.",
    href: "https://propel.testing.niyamstack.com/s/aarohan",
    tags: ["Dynamic", "SaaS", "Education"],
  },
  {
    slug: "northline-clinic",
    title: "Northline Clinic — sample layout",
    type: "Illustrative website",
    summary:
      "Sample multi-section clinic site: services, doctors, map, and click-to-call. Brand name areas are blurred — fictional sample only.",
    image: "/work/northline-clinic.png",
    tags: ["Static", "Healthcare", "Pune-style"],
    mock: {
      accent: "#0ea5e9",
      headline: "Care that feels close to home",
      blurredLabel: "Northline Clinic",
      illustrative: true,
    },
  },
  {
    slug: "riverbend-tutors",
    title: "Riverbend Tutors — sample layout",
    type: "Illustrative website",
    summary:
      "Sample coaching landing page with batch highlights, enquiry form, and WhatsApp CTA. Fictional brand for portfolio style only.",
    image: "/work/riverbend-tutors.png",
    tags: ["Static", "Education"],
    mock: {
      accent: "#1565c0",
      headline: "Results-first coaching for board exams",
      blurredLabel: "Riverbend Tutors",
      illustrative: true,
    },
  },
  {
    slug: "oakstreet-retail",
    title: "Oakstreet Retail — sample layout",
    type: "Illustrative website",
    summary:
      "Sample local retail brochure: gallery, offers, location, and contact. Not a live client — illustrative mockup with blurred identity.",
    image: "/work/oakstreet-retail.png",
    tags: ["Static", "Retail"],
    mock: {
      accent: "#0078f0",
      headline: "Everyday essentials, delivered with care",
      blurredLabel: "Oakstreet Mart",
      illustrative: true,
    },
  },
]
