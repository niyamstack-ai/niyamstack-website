import cors from "cors"
import crypto from "node:crypto"
import dotenv from "dotenv"
import express from "express"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { mailConfigured, sendBookingEmails } from "./mail.js"
import { bookablePackages } from "./packages.js"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, "..", ".env") })

const app = express()
const port = Number(process.env.PAYMENTS_PORT || 8787)
const keyId = process.env.RAZORPAY_KEY_ID || ""
const keySecret = process.env.RAZORPAY_KEY_SECRET || ""

app.use(cors({ origin: true }))
app.use(express.json({ limit: "48kb" }))

function requireKeys(res) {
  if (!keyId || !keySecret) {
    res.status(503).json({
      error:
        "Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in .env (same keys as Propel).",
    })
    return false
  }
  return true
}

function authHeader() {
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`
}

function readCustomer(body) {
  const customerName = String(body?.name || "").trim().slice(0, 120)
  const customerEmail = String(body?.email || "").trim().slice(0, 120)
  const customerPhone = String(body?.phone || "").trim().slice(0, 30)
  const businessName = String(body?.businessName || "").trim().slice(0, 160)
  const projectNote = String(body?.projectNote || "").trim().slice(0, 1000)
  return { customerName, customerEmail, customerPhone, businessName, projectNote }
}

function validateCustomer(customer) {
  if (!customer.customerName || customer.customerName.length < 2) {
    return "Please enter your full name"
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.customerEmail)) {
    return "Please enter a valid email"
  }
  const digits = customer.customerPhone.replace(/\D/g, "")
  if (digits.length < 10) {
    return "Please enter a valid phone / WhatsApp number"
  }
  return null
}

app.get("/api/payments/health", (_req, res) => {
  res.json({
    ok: true,
    razorpayConfigured: Boolean(keyId && keySecret),
    mailConfigured: mailConfigured(),
    keyIdPrefix: keyId ? `${keyId.slice(0, 8)}…` : null,
  })
})

app.post("/api/payments/create-order", async (req, res) => {
  if (!requireKeys(res)) return

  const packageId = String(req.body?.packageId || "")
  const pkg = bookablePackages[packageId]
  if (!pkg) {
    res.status(400).json({ error: "Unknown package" })
    return
  }

  const customer = readCustomer(req.body)
  const invalid = validateCustomer(customer)
  if (invalid) {
    res.status(400).json({ error: invalid })
    return
  }

  const amountPaise = pkg.bookingInr * 100
  const receipt = `ns_${pkg.id}_${Date.now()}`.slice(0, 40)

  try {
    const response = await fetch("https://api.razorpay.com/v1/orders", {
      method: "POST",
      headers: {
        Authorization: authHeader(),
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        amount: amountPaise,
        currency: "INR",
        receipt,
        notes: {
          product: "niyamstack-website-package",
          packageId: pkg.id,
          packageName: pkg.name,
          packagePriceInr: String(pkg.priceInr),
          bookingInr: String(pkg.bookingInr),
          customerName: customer.customerName,
          customerEmail: customer.customerEmail,
          customerPhone: customer.customerPhone,
          businessName: customer.businessName,
          projectNote: customer.projectNote.slice(0, 200),
        },
      }),
    })

    const data = await response.json()
    if (!response.ok) {
      res.status(502).json({
        error: data?.error?.description || "Could not create Razorpay order",
      })
      return
    }

    res.json({
      checkout: true,
      keyId,
      orderId: data.id,
      amountPaise,
      currency: "INR",
      name: "Niyamstack Technologies",
      description: `${pkg.name} — booking`,
      packageId: pkg.id,
      packageName: pkg.name,
      bookingInr: pkg.bookingInr,
      prefill: {
        name: customer.customerName,
        email: customer.customerEmail,
        contact: customer.customerPhone,
      },
    })
  } catch (error) {
    res.status(502).json({
      error: error instanceof Error ? error.message : "Payment order failed",
    })
  }
})

app.post("/api/payments/verify", async (req, res) => {
  if (!requireKeys(res)) return

  const orderId = String(req.body?.orderId || "")
  const paymentId = String(req.body?.paymentId || "")
  const signature = String(req.body?.signature || "")
  const packageId = String(req.body?.packageId || "")
  const customer = readCustomer(req.body)

  const pkg = bookablePackages[packageId]
  if (!pkg || !orderId || !paymentId || !signature) {
    res.status(400).json({ error: "Invalid payment verification payload" })
    return
  }

  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${orderId}|${paymentId}`)
    .digest("hex")

  if (expected !== signature) {
    res.status(400).json({ error: "Payment signature mismatch" })
    return
  }

  let email = { sent: false }
  try {
    email = await sendBookingEmails({
      packageId: pkg.id,
      packageName: pkg.name,
      priceInr: pkg.priceInr,
      bookingInr: pkg.bookingInr,
      orderId,
      paymentId,
      customerName: customer.customerName || "Customer",
      customerEmail: customer.customerEmail,
      customerPhone: customer.customerPhone,
      businessName: customer.businessName,
      projectNote: customer.projectNote,
    })
  } catch (error) {
    console.error("Booking email failed:", error)
    email = {
      sent: false,
      reason: error instanceof Error ? error.message : "email_failed",
    }
  }

  res.json({
    ok: true,
    packageId: pkg.id,
    packageName: pkg.name,
    orderId,
    paymentId,
    bookingInr: pkg.bookingInr,
    email,
  })
})

app.listen(port, () => {
  console.log(`Niyamstack payments API on http://localhost:${port}`)
  console.log(
    keyId && keySecret
      ? "Razorpay keys loaded (same account style as Propel)."
      : "WARNING: RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET missing.",
  )
  console.log(
    mailConfigured()
      ? "SMTP mail configured — owner + customer emails enabled."
      : "WARNING: SMTP_USER / SMTP_PASS missing — emails disabled until set.",
  )
})
