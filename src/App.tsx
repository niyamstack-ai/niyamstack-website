import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import { Layout } from "./components/Layout"
import { AboutPage } from "./pages/AboutPage"
import { ContactPage } from "./pages/ContactPage"
import { HomePage } from "./pages/HomePage"
import { OrderSuccessPage } from "./pages/OrderSuccessPage"
import { PricingPage } from "./pages/PricingPage"
import { PrivacyPage } from "./pages/PrivacyPage"
import { ProductDetailPage } from "./pages/ProductDetailPage"
import { ProductsPage } from "./pages/ProductsPage"
import { RefundPage } from "./pages/RefundPage"
import { ServicesPage } from "./pages/ServicesPage"
import { ShippingPage } from "./pages/ShippingPage"
import { StackPage } from "./pages/StackPage"
import { TermsPage } from "./pages/TermsPage"
import { NotFoundPage } from "./pages/NotFoundPage"
import { SeoLanderPage } from "./pages/SeoLanderPage"
import { WorkPage } from "./pages/WorkPage"

function ScrollToTop() {
  const { pathname, hash } = useLocation()
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "")
      requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: "smooth" })
      })
      return
    }
    window.scrollTo(0, 0)
  }, [pathname, hash])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/order-success" element={<OrderSuccessPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/website-development" element={<SeoLanderPage />} />
          <Route path="/website-development-pune" element={<SeoLanderPage />} />
          <Route path="/website-development-india" element={<SeoLanderPage />} />
          <Route path="/coaching-institute-software-india" element={<SeoLanderPage />} />
          <Route path="/coaching-institute-management-software" element={<SeoLanderPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/products/:slug" element={<ProductDetailPage />} />
          <Route path="/stack" element={<StackPage />} />
          <Route path="/pricing" element={<PricingPage />} />
          <Route path="/learn" element={<Navigate to="/" replace />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/privacy" element={<PrivacyPage />} />
          <Route path="/shipping" element={<ShippingPage />} />
          <Route path="/refund" element={<RefundPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </>
  )
}
