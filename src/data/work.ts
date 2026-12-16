export type WorkItem = {
  slug: string
  title: string
  type: string
  summary: string
  href?: string
  tags: string[]
}

export const workItems: WorkItem[] = [
  {
    slug: "propel",
    title: "Propel — Coaching & Placement OS",
    type: "SaaS product",
    summary:
      "End-to-end platform for coaching institutes: admissions, academics, fees, placement, and a public institute website.",
    href: "https://propel.testing.niyamstack.com/s/aarohan",
    tags: ["Dynamic", "SaaS", "Education"],
  },
  {
    slug: "niyamstack-website",
    title: "Niyamstack company website",
    type: "Marketing website",
    summary:
      "This site — product storytelling, services, pricing, and lead capture for a Pune-based software company.",
    href: "https://www.niyamstack.com",
    tags: ["Static", "Brand", "SEO"],
  },
  {
    slug: "custom-sites",
    title: "Business websites for local brands",
    type: "Client websites",
    summary:
      "Static and dynamic sites for shops, institutes, clinics, and service businesses — built to be found in their city and easy to contact.",
    tags: ["Static", "Dynamic", "Pune"],
  },
]
