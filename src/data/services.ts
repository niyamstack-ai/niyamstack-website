export type ServiceOffer = {
  slug: string
  name: string
  headline: string
  description: string
  points: string[]
}

export const services: ServiceOffer[] = [
  {
    slug: "static",
    name: "Static websites",
    headline: "Fast brochure sites that look sharp and load quickly",
    description:
      "Ideal for shops, clinics, coaching centres, consultants, and local brands that need a professional online presence without a heavy backend.",
    points: [
      "Home, about, services, gallery, and contact pages",
      "Mobile-first design with clear call-to-action",
      "Basic SEO setup so people in your city can find you",
      "Hosting guidance and handover documentation",
    ],
  },
  {
    slug: "dynamic",
    name: "Dynamic websites",
    headline: "Sites you can update — blogs, listings, dashboards, forms",
    description:
      "When content changes often, or customers need login, bookings, enquiry tracking, or admin panels, we build a dynamic site around your workflow.",
    points: [
      "CMS or admin panel so you can edit content yourself",
      "Enquiry forms, lead capture, and WhatsApp integration",
      "Listings, bookings, or simple customer portals",
      "Secure hosting and ongoing support options",
    ],
  },
  {
    slug: "custom",
    name: "Custom web apps",
    headline: "Purpose-built software when WordPress is not enough",
    description:
      "From institute portals to internal tools, we design and build custom applications — the same craft that powers Propel and the Niyamstack product line.",
    points: [
      "Requirement workshop and clear scope",
      "Modern web stack with responsive UI",
      "Role-based access and business workflows",
      "Deployed on cloud or your preferred VPS",
    ],
  },
]

export const serviceProcess = [
  {
    step: "01",
    title: "Discover",
    text: "We understand your business, audience, and what the website must achieve.",
  },
  {
    step: "02",
    title: "Design & build",
    text: "Clear structure, brand-aligned pages, and clean code that works on phone and desktop.",
  },
  {
    step: "03",
    title: "Launch & support",
    text: "Go live with SEO basics, then stay available for updates and improvements.",
  },
]
