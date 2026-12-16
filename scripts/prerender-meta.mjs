/**
 * Writes per-route HTML shells under dist/ with unique title/description/canonical.
 * Safe + fast: try/catch per route, explicit exit (no hang).
 */
import { mkdirSync, readFileSync, writeFileSync, existsSync } from "node:fs"
import { dirname, join } from "node:path"
import { fileURLToPath } from "node:url"

const __dirname = dirname(fileURLToPath(import.meta.url))
const root = join(__dirname, "..")
const dist = join(root, "dist")
const site = "https://www.niyamstack.com"
const indexPath = join(dist, "index.html")

if (!existsSync(indexPath)) {
  console.error("Missing dist/index.html — run vite build first.")
  process.exit(1)
}

const routes = [
  {
    path: "/",
    title: "Website Development in Pune, India & Worldwide | Niyamstack",
    description:
      "Niyamstack builds static and dynamic websites for Pune, across India, and remote clients worldwide — plus Propel coaching institute software.",
  },
  {
    path: "/services",
    title: "Website Packages in Pune | Static from Rs 4,999 | Niyamstack",
    description:
      "Pune launch offer: 1-page website Rs 4,999, 5-page business site Rs 5,999, dynamic sites from Rs 14,999. Pay online with Razorpay to book your order.",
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
      "Website development in Pune — static and dynamic business sites from Rs 4,999. Local team in Tilekar Nagar. Pay online and book your package.",
  },
  {
    path: "/website-development-india",
    title: "Website Development Company in India | Affordable Packages | Niyamstack",
    description:
      "Affordable website development across India — static and dynamic packages, pay online, remote-friendly delivery from Pune.",
  },
  {
    path: "/website-development",
    title: "Website Development for Global & Remote Clients | Niyamstack",
    description:
      "Hire Niyamstack for remote website development worldwide — static and dynamic business sites, English communication, clear packages.",
  },
  {
    path: "/coaching-institute-software-india",
    title: "Coaching Institute Software in India | Propel by Niyamstack",
    description:
      "Coaching institute management software for India — admissions CRM, fees, attendance, placement ATS, and staff HR. Book a demo.",
  },
  {
    path: "/coaching-institute-management-software",
    title: "Coaching Institute Management Software | Propel | Niyamstack",
    description:
      "Coaching institute management software for admissions, fees, attendance, and placement. Propel by Niyamstack — request a demo.",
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
    path: "/pricing",
    title: "Product Plans | Propel SaaS | Niyamstack",
    description:
      "Propel SaaS plan structure — Basic, Pro, Plus. Request a quote. Looking for website packages? See Packages.",
  },
  {
    path: "/about",
    title: "About Niyamstack Technologies | Website Development & SaaS | Pune",
    description:
      "Niyamstack Technologies builds websites for businesses and industry SaaS products from Pune, India.",
  },
  {
    path: "/contact",
    title: "Contact Niyamstack | Website Projects & Propel Demo | Pune",
    description:
      "Contact Niyamstack Technologies in Pune for website development quotes, Propel demos, and partnerships.",
  },
  {
    path: "/stack",
    title: "How We Install | Cloud & Remote VPS | Niyamstack",
    description:
      "Niyamstack products run on one engineering stack — Cloud or remote VPS install.",
  },
  {
    path: "/terms",
    title: "Terms & Conditions | Niyamstack",
    description: "Terms & Conditions for Niyamstack Technologies.",
  },
  {
    path: "/privacy",
    title: "Privacy Policy | Niyamstack",
    description: "Privacy Policy for Niyamstack Technologies.",
  },
  {
    path: "/shipping",
    title: "Shipping & Digital Delivery | Niyamstack",
    description: "Shipping and digital delivery policy for Niyamstack Technologies.",
  },
  {
    path: "/refund",
    title: "Refund & Cancellation Policy | Niyamstack",
    description: "Refund and cancellation policy for Niyamstack Technologies.",
  },
]

function esc(value) {
  return String(value)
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

const template = readFileSync(indexPath, "utf8")
let ok = 0
let fail = 0

for (const route of routes) {
  try {
    process.stdout.write(`prerender ${route.path} ... `)
    const html = applyMeta(template, route)
    if (route.path === "/") {
      writeFileSync(indexPath, html, "utf8")
    } else {
      const outFile = join(dist, route.path.replace(/^\//, ""), "index.html")
      mkdirSync(dirname(outFile), { recursive: true })
      writeFileSync(outFile, html, "utf8")
    }
    process.stdout.write("ok\n")
    ok += 1
  } catch (error) {
    fail += 1
    process.stdout.write("FAIL\n")
    console.error(error)
  }
}

console.log(`Done. ok=${ok} fail=${fail}`)
process.exit(fail > 0 ? 1 : 0)
