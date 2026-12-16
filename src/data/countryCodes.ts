export type CountryCode = {
  code: string
  label: string
  dial: string
}

/** Common dial codes; India first / default +91 */
export const countryCodes: CountryCode[] = [
  { code: "IN", label: "India", dial: "+91" },
  { code: "US", label: "United States", dial: "+1" },
  { code: "GB", label: "United Kingdom", dial: "+44" },
  { code: "AE", label: "UAE", dial: "+971" },
  { code: "SA", label: "Saudi Arabia", dial: "+966" },
  { code: "SG", label: "Singapore", dial: "+65" },
  { code: "AU", label: "Australia", dial: "+61" },
  { code: "CA", label: "Canada", dial: "+1" },
  { code: "DE", label: "Germany", dial: "+49" },
  { code: "FR", label: "France", dial: "+33" },
  { code: "NP", label: "Nepal", dial: "+977" },
  { code: "BD", label: "Bangladesh", dial: "+880" },
  { code: "LK", label: "Sri Lanka", dial: "+94" },
  { code: "PK", label: "Pakistan", dial: "+92" },
  { code: "MY", label: "Malaysia", dial: "+60" },
  { code: "QA", label: "Qatar", dial: "+974" },
  { code: "KW", label: "Kuwait", dial: "+965" },
  { code: "OM", label: "Oman", dial: "+968" },
  { code: "BH", label: "Bahrain", dial: "+973" },
  { code: "NZ", label: "New Zealand", dial: "+64" },
]

export const defaultCountryDial = "+91"
