/**
 * Writes per-route HTML shells under dist/ with unique title, description, canonical, og tags.
 * Google/Bing see the right meta without waiting for JS. No headless browser required.
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, "..")
const dist = join(root, "dist")
const site = "https://www.niyamstack.com"

const routes = [
  {
    path: "/",
    title: "Website Development in Pune, India & Worldwide | Niyamstack",
    description:
      "Niyamstack builds static and dynamic websites for Pune, across India, and remote clients worldwide — plus Propel coaching institute software.",
  },
  {
    path: "/services",
    title: "Website Packages in Pune | Static from ₹4,999 | Niyamstack",
    description:
      "Pune launch offer: 1-page website ₹4,999, 5-page business site ₹5,999, dynamic sites from ₹14,999. Pay online with Razorpay to book your order.",
  },
  {
    path: "/work",
    title: "Our Work | Website Samples & Propel | Niyamstack Pune",
    description:
      "See website design samples from Niyamstack — static, dynamic, and live SaaS like Propel. 100+ projects delivered from Pune.",
  },
  {
    path: "/website-development-pune",
    title: "Website Development Company in Pune | Niyamstack",
    description:
      "Website development in Pune — static and dynamic business sites from ₹4,999. Local team in Tilekar Nagar. Pay online and book your package.",
  },
  {
    path: "/website-development-india",
    title: "Website Development Company in India | Affordable Packages | Niyamstack",
    description:
      "Affordable website development across India — static & dynamic packages, pay online, remote-friendly delivery from Pune. Serving businesses nationwide.",
  },
  {
    path: "/website-development",
    title: "Website Development for Global & Remote Clients | Niyamstack",
    description:
      "Hire Niyamstack for remote website development worldwide — static and dynamic business sites, English communication, clear packages, pay online.",
  },
  {
    path: "/coaching-institute-software-india",
    title: "Coaching Institute Software in India | Propel by Niyamstack",
    description:
      "Coaching institute management software for India — admissions CRM, fees, attendance, placement ATS, and staff HR. Propel by Niyamstack. Book a demo.",
  },
  {
    path: "/coaching-institute-management-software",
    title: "Coaching Institute Management Software | Propel | Niyamstack",
    description:
      "Coaching institute management software for admissions, fees, attendance, and placement. Propel by Niyamstack — cloud or remote VPS. Request a demo.",
  },
  {
    path: "/products",
    title: "Products | Propel & People | Niyamstack",
    description:
      "Propel is live for coaching institutes, including the People HR module. More industry SaaS products are coming on the same platform.",
  },
  {
    path: "/products/propel",
    title: "Propel | Coaching Institute Management Software | Niyamstack",
    description:
      "Propel coaching institute software — admissions CRM, fees, attendance, placement ATS, and People/HR. Live demo from Niyamstack, Pune.",
  },
  {
    path: "/products/people",
    title: "People | HR Module Inside Propel | Niyamstack",
    description:
      "Staff and faculty HR for coaching institutes — live as a module inside Propel from Niyamstack.",
  },
  {
    path: "/products/care",
    title: "Care | Clinic / Healthcare Management | Niyamstack",
    description:
      "Care clinic management software — coming on the Niyamstack platform. Request early access.",
  },
  {
    path: "/products/edunify",
    title: "Edunify | School ERP | Niyamstack",
    description: "Edunify school ERP — coming on the Niyamstack platform. Request early access.",
  },
  {
    path: "/products/stayease",
    title: "StayEase | Hotel / Property Management | Niyamstack",
    description:
      "StayEase hotel and property management — coming on the Niyamstack platform. Request early access.",
  },
  {
    path: "/products/aryayatra",
    title: "AryaYatra | Travel / Tour Management | Niyamstack",
    description:
      "AryaYatra travel and tour management — coming on the Niyamstack platform. Request early access.",
  },
  {
    path: "/products/vendorshub",
    title: "VendorsHub | Vendor / Procurement Portal | Niyamstack",
    description:
      "VendorsHub procurement portal — coming on the Niyamstack platform. Request early access.",
  },
  {
    path: "/pricing",
    title: "Product Plans | Propel SaaS | Niyamstack",
    description:
      "Propel SaaS plan structure — Basic, Pro, Plus. Request a quote for installation and licence. Looking for website packages with prices? See Packages.",
  },
  {
    path: "/about",
    title: "About Niyamstack Technologies | Website Development & SaaS | Pune",
    description:
      "Niyamstack Technologies builds websites for businesses and industry SaaS products from Pune, India. Owned by Chanchal Kabra.",
  },
  {
    path: "/contact",
    title: "Contact Niyamstack | Website Projects & Propel Demo | Pune",
    description:
      "Contact Niyamstack Technologies in Pune for website development quotes, Propel demos, and partnerships. Email, phone, or WhatsApp.",
  },
  {
    path: "/stack",
    title: "How We Install | Cloud & Remote VPS | Niyamstack",
    description:
      "Niyamstack products run on one engineering stack — Cloud or remote VPS install. How we deliver software without on-site visits.",
  },
  {
    path: "/terms",
    title: "Terms & Conditions | Niyamstack",
    description: "Terms & Conditions for Niyamstack Technologies website packages and software products.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Niyamstack",
    description: "Privacy Policy for Niyamstack Technologies website packages and software products.",
  },
  {
    path: "/shipping",
    title: "Shipping & Digital Delivery | Niyamstack",
    description: "Shipping & Digital Delivery for Niyamstack Technologies website packages and software products.",
  },
  {
    path: "/refund",
    title: "Refund & Cancellation Policy | Niyamstack",
    description: "Refund & Cancellation Policy for Niyamstack Technologies website packages and software products.",
  },
]

function esc(value) {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
}

function applyMeta(html, route) {
  const url = `${site}${route.path === "/" ? "/" : route.path}`
  const title = esc(route.title)
  const description = esc(route.description)
  const image = `${site}/og-default.png`

  let out = html
  out = out.replace(/<title>[^<]*<\/title>/i, `<title>${title}</title>`)
  out = out.replace(
    /<meta\s+name="description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="description" content="${description}" />`,
  )
  out = out.replace(
    /<link\s+rel="canonical"\s+href="[^"]*"\s*\/?>/i,
    `<link rel="canonical" href="${url}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:title" content="${title}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:description" content="${description}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:url"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:url" content="${url}" />`,
  )
  out = out.replace(
    /<meta\s+property="og:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta property="og:image" content="${image}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:title"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:title" content="${title}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:description"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:description" content="${description}" />`,
  )
  out = out.replace(
    /<meta\s+name="twitter:image"\s+content="[^"]*"\s*\/?>/i,
    `<meta name="twitter:image" content="${image}" />`,
  )
  return out
}

const template = readFileSync(join(dist, "index.html"), "utf8")

for (const route of routes) {
  const html = applyMeta(template, route)
  if (route.path === "/") {
    writeFileSync(join(dist, "index.html"), html)
    console.log("prerender meta → /")
    continue
  }
  const outFile = join(dist, route.path.replace(/^\//, ""), "index.html")
  mkdirSync(dirname(outFile), { recursive: true })
  writeFileSync(outFile, html)
  console.log(`prerender meta → ${route.path}`)
}

console.log(`Done. ${routes.length} route shells written.`)
