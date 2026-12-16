export type SeoLander = {
  slug: string
  path: string
  title: string
  description: string
  eyebrow: string
  h1: string
  lead: string
  audience: string
  bullets: string[]
  faqs: { q: string; a: string }[]
  primaryCta: { label: string; to: string }
  secondaryCta?: { label: string; to?: string; href?: string; external?: boolean }
  related: { label: string; to: string }[]
}

export const seoLanders: SeoLander[] = [
  {
    slug: "website-development-pune",
    path: "/website-development-pune",
    title: "Website Development Company in Pune | Niyamstack",
    description:
      "Website development in Pune — static and dynamic business sites from ₹4,999. Local team in Tilekar Nagar. Pay online and book your package.",
    eyebrow: "Pune · Local + remote delivery",
    h1: "Website development company in Pune",
    lead: "Niyamstack builds clear, mobile-friendly websites for Pune businesses — shops, clinics, coaching institutes, and growing brands. Based in Tilekar Nagar, with packages you can book and pay online.",
    audience: "Best for Pune SMBs who want a fast launch and a local team they can call or WhatsApp.",
    bullets: [
      "Static and dynamic website packages with transparent INR pricing",
      "WhatsApp, click-to-call, enquiry forms, and on-page SEO basics",
      "Pay online with Razorpay to reserve your build slot",
      "Office: 301 Mathura Tower, Tilekar Nagar, Pune 411048",
    ],
    faqs: [
      {
        q: "Do you only work with Pune clients?",
        a: "No. We’re based in Pune and serve local businesses first, but we also deliver across India and to remote clients worldwide.",
      },
      {
        q: "How fast can a 5-page site go live?",
        a: "Typical Static Business delivery is about 7–10 days after content and payment, depending on revisions.",
      },
      {
        q: "Can I visit your office?",
        a: "Yes — we’re in Tilekar Nagar, Pune. Most projects also run smoothly over WhatsApp and video calls.",
      },
    ],
    primaryCta: { label: "See packages & pay", to: "/services#pricing" },
    secondaryCta: { label: "WhatsApp us", href: "whatsapp" },
    related: [
      { label: "Website development India", to: "/website-development-india" },
      { label: "Remote / worldwide websites", to: "/website-development" },
      { label: "Sample websites", to: "/work" },
    ],
  },
  {
    slug: "website-development-india",
    path: "/website-development-india",
    title: "Website Development Company in India | Affordable Packages | Niyamstack",
    description:
      "Affordable website development across India — static & dynamic packages, pay online, remote-friendly delivery from Pune. Serving businesses nationwide.",
    eyebrow: "India · Pan-India remote delivery",
    h1: "Website development for businesses across India",
    lead: "From Pune we build static and dynamic websites for clients anywhere in India — clear packages, online booking, and WhatsApp support in Indian time zones.",
    audience: "Ideal for Indian SMBs, coaching institutes, clinics, and retailers who want a professional site without agency confusion.",
    bullets: [
      "Transparent packages starting from ₹4,999 (1-page) and ₹5,999 (5-page launch offer)",
      "Remote delivery across metros and smaller cities",
      "Razorpay checkout in INR with order confirmation by email",
      "SEO-friendly structure so customers in your city can find you",
    ],
    faqs: [
      {
        q: "Do I need to be in Pune?",
        a: "No. Most India projects are fully remote — WhatsApp, email, and screen shares. Pune clients can also meet locally.",
      },
      {
        q: "Is GST extra?",
        a: "Package prices are listed in INR. GST is extra if applicable — we’ll confirm on booking.",
      },
      {
        q: "Can you help with domain and hosting?",
        a: "Yes — we arrange domain and hosting at actual cost as an add-on when you need it.",
      },
    ],
    primaryCta: { label: "View India packages", to: "/services#pricing" },
    secondaryCta: { label: "Get a quote", to: "/contact" },
    related: [
      { label: "Website development Pune", to: "/website-development-pune" },
      { label: "Worldwide / remote websites", to: "/website-development" },
      { label: "Coaching institute software India", to: "/coaching-institute-software-india" },
    ],
  },
  {
    slug: "website-development",
    path: "/website-development",
    title: "Website Development for Global & Remote Clients | Niyamstack",
    description:
      "Hire Niyamstack for remote website development worldwide — static and dynamic business sites, English communication, clear packages, pay online.",
    eyebrow: "Worldwide · Remote-first",
    h1: "Website development for clients worldwide",
    lead: "Need a business website built remotely? Niyamstack designs and develops static and dynamic sites for clients in India and overseas — clear scope, English communication, and online payment.",
    audience: "For founders and small businesses anywhere who want a reliable remote web partner without enterprise agency overhead.",
    bullets: [
      "Remote-first delivery — WhatsApp, email, and video calls",
      "English project communication and documented scope",
      "Fixed website packages or custom quotes for larger work",
      "Same engineering team that ships live SaaS (Propel)",
    ],
    faqs: [
      {
        q: "What time zone do you work in?",
        a: "We’re based in India (IST). We overlap with most Asia, Middle East, Europe mornings, and flexible slots for US clients.",
      },
      {
        q: "Can overseas clients pay online?",
        a: "INR Razorpay checkout is available for listed packages. For international invoicing, contact us and we’ll confirm a suitable payment path.",
      },
      {
        q: "Do you only build brochure sites?",
        a: "We build static brochure sites, dynamic/CMS sites, and custom web apps. Start with a package or request a custom quote.",
      },
    ],
    primaryCta: { label: "See packages", to: "/services#pricing" },
    secondaryCta: { label: "Contact for remote project", to: "/contact" },
    related: [
      { label: "Website development India", to: "/website-development-india" },
      { label: "Website development Pune", to: "/website-development-pune" },
      { label: "Coaching management software", to: "/coaching-institute-management-software" },
    ],
  },
  {
    slug: "coaching-institute-software-india",
    path: "/coaching-institute-software-india",
    title: "Coaching Institute Software in India | Propel by Niyamstack",
    description:
      "Coaching institute management software for India — admissions CRM, fees, attendance, placement ATS, and staff HR. Propel by Niyamstack. Book a demo.",
    eyebrow: "India · Coaching institutes",
    h1: "Coaching institute software for India",
    lead: "Propel helps coaching institutes across India run admissions, academics, fees, placement, and staff/HR on one system — built by Niyamstack in Pune.",
    audience: "For institute owners and placement heads who need India-ready operations, not a generic school ERP.",
    bullets: [
      "Inquiry-to-enrollment CRM and student profiles",
      "Fee plans, receipts, and dues follow-ups",
      "Attendance, batches, and academics",
      "Placement drives / ATS plus People HR for staff",
    ],
    faqs: [
      {
        q: "Is Propel only for coaching institutes?",
        a: "Yes — it’s built for coaching and placement-focused institutes. School ERP and other products are on our roadmap.",
      },
      {
        q: "Can we try a demo?",
        a: "Yes — open the live demo or contact us for a walkthrough on WhatsApp.",
      },
      {
        q: "Cloud or our own server?",
        a: "Niyamstack Cloud by default, or remote install on a dedicated VPS. Remote-first delivery.",
      },
    ],
    primaryCta: { label: "Explore Propel", to: "/products/propel" },
    secondaryCta: { label: "Product plans", to: "/pricing" },
    related: [
      { label: "Global coaching management software", to: "/coaching-institute-management-software" },
      { label: "Website packages for institutes", to: "/services#pricing" },
      { label: "See live demo context", to: "/work" },
    ],
  },
  {
    slug: "coaching-institute-management-software",
    path: "/coaching-institute-management-software",
    title: "Coaching Institute Management Software | Propel | Niyamstack",
    description:
      "Coaching institute management software for admissions, fees, attendance, and placement. Propel by Niyamstack — cloud or remote VPS. Request a demo.",
    eyebrow: "Worldwide · Coaching operations",
    h1: "Coaching institute management software",
    lead: "Propel is a coaching & placement operating system — admissions CRM, fees, academics, placement ATS, and staff HR — for institutes that want one platform instead of scattered tools.",
    audience: "For coaching businesses that need end-to-end operations software, with English demos and remote onboarding.",
    bullets: [
      "Admissions pipeline and student information",
      "Fees, attendance, and academic workflows",
      "Placement / ATS for campus hiring drives",
      "People module for faculty and staff HR",
    ],
    faqs: [
      {
        q: "How is this different from a school ERP?",
        a: "Propel is tuned for coaching institutes and placement workflows — not a full K-12 school ERP.",
      },
      {
        q: "Do you support remote institutes outside India?",
        a: "Yes — we onboard remotely. Confirm hosting and billing preferences when you request a demo.",
      },
      {
        q: "Where can I see it live?",
        a: "Use the Propel live demo from the product page, or ask us for a guided walkthrough.",
      },
    ],
    primaryCta: { label: "See Propel product", to: "/products/propel" },
    secondaryCta: { label: "Request a demo", to: "/contact" },
    related: [
      { label: "Coaching software India", to: "/coaching-institute-software-india" },
      { label: "Product plans", to: "/pricing" },
      { label: "Website development worldwide", to: "/website-development" },
    ],
  },
]

export function getSeoLander(slug: string) {
  return seoLanders.find((item) => item.slug === slug)
}

export function getSeoLanderByPath(path: string) {
  return seoLanders.find((item) => item.path === path)
}
