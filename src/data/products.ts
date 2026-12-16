export type ProductFeature = {
  category: string
  name: string
  description: string
}

export type ProductStatus = "live" | "coming_soon"

export type Product = {
  slug: string
  name: string
  positioning: string
  buyer: string
  featureCount: number
  summary: string
  status: ProductStatus
  /** When set, product is live as a module inside another product (not standalone yet) */
  liveInside?: string
  statusLabel?: string
  demoUrl?: string
  highlights: ProductFeature[]
}

export const products: Product[] = [
  {
    slug: "propel",
    name: "Propel",
    positioning: "Coaching & Placement Operating System",
    buyer: "Institute owner / Placement head",
    featureCount: 95,
    status: "live",
    demoUrl: "https://propel.testing.niyamstack.com/s/aarohan",
    summary:
      "Run coaching institutes from inquiry to enrollment, academics, fees, placement, and staff/HR (People) on one operating system.",
    highlights: [
      { category: "Institute Setup", name: "Course catalog & batches", description: "Programs, fees, eligibility, faculty mapping, and batch lifecycle." },
      { category: "CRM & Admissions", name: "Inquiry to enrollment", description: "Lead capture, counseling pipeline, and conversion into enrolled students." },
      { category: "Student Information", name: "Student master profile", description: "One student record with documents, guardians, and lifecycle status." },
      { category: "Academics", name: "Timetable, attendance & exams", description: "Schedules, attendance, content library, assignments, and assessments." },
      { category: "Fees", name: "Fee plans & receipts", description: "Installments, collections, dues reminders, and ledgers." },
      { category: "People / HR", name: "Staff & faculty HR", description: "Institute staff directory, attendance, leave, and payroll workflows inside Propel." },
      { category: "Placement", name: "Drives & ATS", description: "Company master, job drives, applications, and interview rounds." },
      { category: "Communication", name: "Omnichannel alerts", description: "Email, SMS, WhatsApp, and institute announcements." },
    ],
  },
  {
    slug: "people",
    name: "People",
    positioning: "Employee / HRMS — live inside Propel",
    buyer: "Institute owner / HR head",
    featureCount: 100,
    status: "live",
    liveInside: "propel",
    statusLabel: "Live in Propel",
    demoUrl: "https://propel.testing.niyamstack.com/s/aarohan",
    summary:
      "Staff and faculty HR for coaching institutes — directory, attendance, leave, and payroll workflows. Live today as a module inside Propel (not a separate standalone product yet).",
    highlights: [
      { category: "Organization", name: "Company & org structure", description: "Legal entities, departments, designations, org chart, and approval matrices." },
      { category: "Employee data", name: "Employee master", description: "Unique employee ID, documents, eKYC, probation, and directory." },
      { category: "Time", name: "Attendance & regularization", description: "Web/mobile punches, registers, and missed-punch corrections." },
      { category: "Leave", name: "Policies & approvals", description: "Leave types, balances, holidays, and team leave calendars." },
      { category: "Payroll", name: "India statutory payroll", description: "Salary structures, payslips, PF/ESI/PT/LWF, and TDS declarations." },
      { category: "Workplace", name: "Assets", description: "Issue and recover laptops, phones, SIMs, and access cards." },
      { category: "Experience", name: "ESS & manager self-service", description: "Attendance, leave, payslips, letters, and team approvals in one place." },
      { category: "Exit", name: "Resignation to relieving", description: "Notice period, clearance checklists, and experience letters." },
    ],
  },
  {
    slug: "care",
    name: "Care",
    positioning: "Clinic / Healthcare Management",
    buyer: "Clinic owner / Admin doctor",
    featureCount: 80,
    status: "coming_soon",
    summary:
      "Run OPD and IPD clinic operations from registration and EMR to pharmacy, lab, billing, and patient engagement.",
    highlights: [
      { category: "Front desk", name: "Registration & appointments", description: "UHID, doctor slots, tokens, and live OPD queues." },
      { category: "Clinical EMR", name: "Longitudinal chart", description: "Visits, SOAP notes, vitals, allergies, history, and e-prescriptions." },
      { category: "Orders", name: "Labs & procedures", description: "Order labs, radiology, and procedures from consultation." },
      { category: "IPD", name: "Beds & occupancy", description: "Admissions, ward/bed allocation, and occupancy tracking." },
      { category: "Diagnostics", name: "Lab information", description: "Sample collection, results entry, and report publish." },
      { category: "Pharmacy", name: "Stock & dispensing", description: "Batches, expiry, reorder levels, and billing against prescriptions." },
      { category: "Billing", name: "OPD/IPD billing & GST", description: "Rate cards, receipts, advances, and GST-compliant invoices." },
      { category: "Engagement", name: "Alerts & teleconsult", description: "WhatsApp/SMS reminders and video consults with notes." },
    ],
  },
  {
    slug: "edunify",
    name: "Edunify",
    positioning: "School ERP",
    buyer: "Principal / School admin",
    featureCount: 80,
    status: "coming_soon",
    summary:
      "A school operating system for admissions, academics, exams, fees, and parent communication across classes and sections.",
    highlights: [
      { category: "Admissions", name: "Inquiry CRM & online forms", description: "Counseling, applications with documents, and conversion." },
      { category: "Student information", name: "Student master", description: "One profile across academics, fees, transport, and guardians." },
      { category: "Academics", name: "Timetable & attendance", description: "Class-section setup, substitutions, homework, and shortage alerts." },
      { category: "Exams", name: "Gradebook & report cards", description: "Marks entry, grading schemes, and printable/digital report cards." },
      { category: "Fees", name: "Collection & online pay", description: "Fee heads, receipts, payment gateway, and dues reminders." },
      { category: "Parents", name: "Parent portal / app", description: "Attendance, homework, fees, exams, and notices." },
      { category: "Communication", name: "Circulars & emergency broadcast", description: "School-wide alerts over SMS, email, and WhatsApp." },
      { category: "Admin", name: "Staff directory & KPIs", description: "Teacher attendance, school dashboard, and data migration." },
    ],
  },
  {
    slug: "stayease",
    name: "StayEase",
    positioning: "Hotel / Property Management",
    buyer: "Hotel owner / GM",
    featureCount: 72,
    status: "coming_soon",
    summary:
      "Property management for hotels, resorts, and PGs: reservations, front office, housekeeping, GST billing, and occupancy KPIs.",
    highlights: [
      { category: "Platform", name: "Multi-property SaaS", description: "Hotels, resorts, and PGs across properties with isolation." },
      { category: "Reservations", name: "Direct booking & OTAs", description: "Live availability, group bookings, and channel manager sync." },
      { category: "Rates", name: "Seasonal rate plans", description: "BAR, corporate, seasonal, and promotional plans." },
      { category: "Front office", name: "Check-in to night audit", description: "ID capture, room rack, guest CRM, folio, and end-of-day close." },
      { category: "Rooms", name: "Inventory & housekeeping", description: "Room types, dirty/clean/inspect, and out-of-order blocking." },
      { category: "Payments", name: "Collections & GST", description: "Cash/card/UPI, deposits, and hotel tax invoices." },
      { category: "Compliance", name: "Guest ID logs", description: "Police verification records and statutory guest logs." },
      { category: "Analytics", name: "Occupancy, ADR, RevPAR", description: "Cancellations, revenue mix, and housekeeping productivity." },
    ],
  },
  {
    slug: "aryayatra",
    name: "AryaYatra",
    positioning: "Travel / Tour Management",
    buyer: "Travel agency owner / Ops head",
    featureCount: 69,
    status: "coming_soon",
    summary:
      "Build packages, quote inquiries, confirm bookings, issue vouchers, and run trip operations for travel agencies.",
    highlights: [
      { category: "Catalog", name: "Package & itinerary builder", description: "Fixed/custom packages, day-wise itineraries, and seasonal markups." },
      { category: "Sales", name: "Inquiry CRM & quotations", description: "Follow-ups, multi-option quotes, and booking confirmation." },
      { category: "Booking", name: "B2C portal", description: "Customer self-serve package discovery and booking." },
      { category: "Operations", name: "Suppliers & vouchers", description: "Hotels, cabs, guides, vouchers, and confirmation tracking." },
      { category: "Documents", name: "Traveler vault", description: "Passports, visas, e-tickets, and expiry alerts." },
      { category: "Payments", name: "Invoices & dues", description: "Receipts, balances, and GST/agency accounting exports." },
      { category: "Experience", name: "Live itinerary sharing", description: "Share itineraries and trip alerts on WhatsApp, email, or link." },
      { category: "Analytics", name: "Sales dashboard", description: "Bookings, revenue, margin, conversion, and upcoming departures." },
    ],
  },
  {
    slug: "vendorshub",
    name: "VendorsHub",
    positioning: "Vendor / Procurement Portal",
    buyer: "Procurement head / Finance",
    featureCount: 73,
    status: "coming_soon",
    summary:
      "Onboard vendors, run RFQs, raise POs, receive goods, and 3-way match invoices with GST and TDS fields for India.",
    highlights: [
      { category: "Vendors", name: "Onboarding & KYC", description: "Self-serve registration, GST/PAN/MSME vault, and approval workflows." },
      { category: "Sourcing", name: "RFQ / RFP", description: "Invite vendors, collect quotes, and reuse RFQ templates." },
      { category: "Catalog", name: "Prices & validity", description: "Vendor catalogs, specs, UOMs, and contracted price windows." },
      { category: "Procurement", name: "PR to GRN", description: "Requisitions, purchase orders, acknowledgements, and goods/service receipt." },
      { category: "Finance", name: "3-way match", description: "Match PO, receipt, and invoice with exception queues." },
      { category: "Vendor portal", name: "Invoice & payment status", description: "Vendors submit invoices and track approved, paid, or rejected." },
      { category: "Compliance", name: "TDS / GST fields", description: "India tax fields on invoices and vendor documents." },
      { category: "Collaboration", name: "Buyer-vendor inbox", description: "Threaded messages on RFQ, PO, and invoice plus email/WhatsApp alerts." },
    ],
  },
]

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug)
}
