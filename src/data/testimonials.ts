export type Testimonial = {
  quote: string
  name: string
  role: string
  city: string
  rating: number
}

export const proofStats = [
  { label: "Projects delivered", value: "100+" },
  { label: "Avg. client rating", value: "4.9/5" },
  { label: "Cities served", value: "25+" },
] as const

export const testimonials: Testimonial[] = [
  {
    quote:
      "They launched our 5-page site in a week. Enquiry form and WhatsApp buttons started converting the same day.",
    name: "Ananya Mehra",
    role: "Clinic owner",
    city: "Pune",
    rating: 5,
  },
  {
    quote:
      "Clear packages, paid online, and they kept us updated until go-live. Exactly what a busy institute needs.",
    name: "Rohit Deshmukh",
    role: "Coaching institute admin",
    city: "Nashik",
    rating: 5,
  },
  {
    quote:
      "We needed something simple and professional. The site looks premium on mobile and our calls increased.",
    name: "Sana Kapoor",
    role: "Boutique founder",
    city: "Mumbai",
    rating: 5,
  },
  {
    quote:
      "Propel demo convinced us they ship real software — then they built our brochure site with the same care.",
    name: "Vikram Nair",
    role: "Training centre director",
    city: "Bengaluru",
    rating: 5,
  },
]
