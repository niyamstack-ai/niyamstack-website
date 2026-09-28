import { useEffect } from "react"
import { Navigate, Route, Routes, useLocation } from "react-router-dom"
import { Layout } from "./components/Layout"
import { AboutPage } from "./pages/AboutPage"
import { ContactPage } from "./pages/ContactPage"
import { HomePage } from "./pages/HomePage"
import { PricingPage } from "./pages/PricingPage"
import { PrivacyPage } from "./pages/PrivacyPage"
import { ProductDetailPage } from "./pages/ProductDetailPage"
import { ProductsPage } from "./pages/ProductsPage"
import { RefundPage } from "./pages/RefundPage"
import { ShippingPage } from "./pages/ShippingPage"
import { StackPage } from "./pages/StackPage"
import { TermsPage } from "./pages/TermsPage"

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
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
        </Route>
      </Routes>
    </>
  )
}
