export type StackItem = {
  name: string
  layer: "Frontend" | "Backend" | "Data" | "Ops"
}

export const architectureFlow = [
  "React",
  "REST APIs",
  "Spring Boot",
  "PostgreSQL",
  "Redis",
  "RabbitMQ",
] as const

export const stackItems: StackItem[] = [
  { name: "React", layer: "Frontend" },
  { name: "TypeScript", layer: "Frontend" },
  { name: "Tailwind CSS", layer: "Frontend" },
  { name: "Vite", layer: "Frontend" },
  { name: "Java", layer: "Backend" },
  { name: "Spring Boot", layer: "Backend" },
  { name: "REST APIs", layer: "Backend" },
  { name: "JWT", layer: "Backend" },
  { name: "PostgreSQL", layer: "Data" },
  { name: "Redis", layer: "Data" },
  { name: "RabbitMQ", layer: "Data" },
  { name: "MinIO", layer: "Data" },
  { name: "Docker", layer: "Ops" },
  { name: "Nginx", layer: "Ops" },
  { name: "GitHub Actions", layer: "Ops" },
  { name: "Grafana", layer: "Ops" },
]

export const platformCapabilities = [
  {
    name: "Multi-tenant SaaS",
    description: "Isolated tenant data and shared platform operations for every Niyamstack product.",
  },
  {
    name: "Identity & access",
    description: "Secure login, reusable RBAC, and self / team / branch / company data boundaries.",
  },
  {
    name: "Audit & privacy",
    description: "Immutable activity trails, consent, retention, and sensitive-data controls.",
  },
  {
    name: "Notifications",
    description: "Email, SMS, and WhatsApp templates on one notification engine.",
  },
  {
    name: "Files & import",
    description: "Secure document vault plus CSV/Excel import-export with validation.",
  },
  {
    name: "Dashboards",
    description: "Reusable KPI widgets, reports, and scheduled delivery.",
  },
]
