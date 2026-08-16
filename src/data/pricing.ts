export const plans = [
  {
    id: "basic",
    name: "Basic",
    tagline: "Go-live core for one location",
    mapsTo: "Foundation / Starter",
    featured: false,
    highlights: [
      "One organisation, one location",
      "Core product modules to start operations",
      "Standard roles and audit trail",
      "Email support during business hours",
      "Scheduled backups",
      "Niyamstack Cloud, or a remote VPS install",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Multi-location operations",
    mapsTo: "Growth",
    featured: true,
    highlights: [
      "Everything in Basic",
      "Multi-branch / multi-center",
      "Payments, WhatsApp, and common integrations",
      "Import/export and report builder",
      "Priority support and faster response",
      "Optional managed VPS operations (remote)",
    ],
  },
  {
    id: "plus",
    name: "Plus",
    tagline: "Enterprise controls and dedicated VPS",
    mapsTo: "Scale / Enterprise",
    featured: false,
    highlights: [
      "Everything in Pro",
      "White-label branding and custom domain",
      "SSO, advanced privacy, auditor mode",
      "Dedicated VPS in your cloud account, installed remotely",
      "Named success contact and SLA",
    ],
  },
] as const

export type PlanId = (typeof plans)[number]["id"]
export type HostingId = "cloud" | "vps"

export const hostingOptions = [
  {
    id: "cloud" as const,
    name: "Niyamstack Cloud",
    summary:
      "Default. We host in the cloud and operate the product — uptime, backups, and upgrades. No visit to your location.",
  },
  {
    id: "vps" as const,
    name: "Dedicated VPS",
    summary:
      "We install remotely on a VPS in your cloud account (SSH). You own the instance. We do not install on office machines and we do not visit the site.",
  },
]

/**
 * Fill INR amounts when commercial figures are confirmed.
 * `null` renders as “On request” across the site.
 */
export const prices: {
  installation: Record<HostingId, Record<PlanId, number | null>>
  recurringMonthly: Record<HostingId, Record<PlanId, number | null>>
  managedOpsMonthly: Record<PlanId, number | null>
} = {
  installation: {
    cloud: { basic: null, pro: null, plus: null },
    vps: { basic: null, pro: null, plus: null },
  },
  recurringMonthly: {
    cloud: { basic: null, pro: null, plus: null },
    vps: { basic: null, pro: null, plus: null },
  },
  managedOpsMonthly: { basic: null, pro: null, plus: null },
}

export const comparison = [
  { label: "Core product modules", basic: true, pro: true, plus: true },
  { label: "One location", basic: true, pro: true, plus: true },
  { label: "Multi-branch / multi-center", basic: false, pro: true, plus: true },
  { label: "Payments & WhatsApp", basic: false, pro: true, plus: true },
  { label: "White-label / custom domain", basic: false, pro: false, plus: true },
  { label: "SSO & enterprise security", basic: false, pro: false, plus: true },
  { label: "Dedicated VPS (remote install)", basic: true, pro: true, plus: true },
  { label: "Managed VPS operations (optional)", basic: false, pro: true, plus: true },
  { label: "Named SLA", basic: false, pro: false, plus: true },
  { label: "On-prem / site visit", basic: false, pro: false, plus: false },
]

export const installationIncludes = {
  cloud: [
    "Tenant setup and plan configuration",
    "Admin users and basic branding",
    "Master-data import assistance (remote)",
    "Go-live checklist",
  ],
  vps: [
    "Remote install on your Ubuntu VPS over SSH",
    "App, database, reverse proxy, SSL, backups",
    "Admin handover and runbook",
    "Go-live checklist — no on-site visit",
  ],
}

export const recurringIncludes = [
  "Product licence for the chosen plan",
  "Version updates for that plan",
  "Support as per plan",
  "Cloud: hosting, monitoring, and backups included",
  "Dedicated VPS: licence + support; the VPS bill is yours",
]

export function formatInr(amount: number | null) {
  if (amount === null) return "On request"
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}
