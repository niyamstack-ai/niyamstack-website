import cors from "cors"
import crypto from "node:crypto"
import dotenv from "dotenv"
import express from "express"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { mailConfigured, sendBookingEmails, sendContactEmail } from "./mail.js"
import { bookablePackages } from "./packages.js"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, "..", ".env") })

const app = express()
app.disable("x-powered-by")

const port = Number(process.env.PAYMENTS_PORT || 8787)
const keyId = process.env.RAZORPAY_KEY_ID || ""
const keySecret = process.env.RAZORPAY_KEY_SECRET || ""

const allowedOrigins = (
  process.env.ALLOWED_ORIGINS ||
  "https://www.niyamstack.com,https://niyamstack.com,http://localhost:5173,http://localhost:5174,http://127.0.0.1:5173,http://127.0.0.1:5174"
)
  .split(",")
  .map((item) => item.trim())
  .filter(Boolean)

/** @type {Map<string, number[]>} */
const rateBuckets = new Map()

function clientIp(req) {
  const forwarded = req.headers["x-forwarded-for"]
  if (typeof forwarded === "string" && forwarded.length > 0) {
    return forwarded.split(",")[0].trim()
  }
  return req.socket.remoteAddress || "unknown"
}

function rateLimit(key, limit, windowMs) {
  const now = Date.now()
  const bucket = (rateBuckets.get(key) || []).filter((ts) => now - ts < windowMs)
  if (bucket.length >= limit) {
    rateBuckets.set(key, bucket)
    return false
  }
  bucket.push(now)
  rateBuckets.set(key, bucket)
  return true
}

function originAllowed(req) {
  const origin = req.headers.origin
  if (!origin) {
    // Same-origin or non-browser clients (health checks); still rate-limited
    return true
  }
  return allowedOrigins.includes(origin)
}

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || allowedOrigins.includes(origin)) {
        callback(null, true)
        return
      }
      // false = deny without throwing (avoids Express 500 HTML error page)
      callback(null, false)
    },
  }),
)
app.use(express.json({ limit: "48kb" }))

app.use((err, _req, res, next) => {
  if (err) {
    const message = err.message || "Request failed"
    if (message.includes("CORS") || message.includes("Origin")) {
      res.status(403).json({ error: "Origin not allowed" })
      return
    }
    if (err.type === "entity.parse.failed") {
      res.status(400).json({ error: "Invalid JSON" })
      return
    }
    console.error(err)
    res.status(500).json({ error: "Server error" })
    return
  }
  next()
})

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

function rejectIfBot(req, res) {
  const honeypot = String(req.body?.companyUrl || req.body?.website || "").trim()
  if (honeypot) {
    console.warn("[abuse] honeypot filled", { ip: clientIp(req) })
    res.status(400).json({ error: "Invalid request" })
    return true
  }
  return false
}

function guardWrite(req, res, routeKey, limit) {
  if (!originAllowed(req)) {
    console.warn("[abuse] bad origin", { ip: clientIp(req), origin: req.headers.origin, routeKey })
    res.status(403).json({ error: "Request not allowed" })
    return false
  }
  const ip = clientIp(req)
  if (!rateLimit(`${routeKey}:${ip}`, limit, 15 * 60 * 1000)) {
    console.warn("[abuse] rate limit", { ip, routeKey })
    res.status(429).json({ error: "Too many requests. Please try again in a few minutes." })
    return false
  }
  if (rejectIfBot(req, res)) return false
  return true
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
  if (!guardWrite(req, res, "create-order", 8)) return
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
  if (!guardWrite(req, res, "verify", 20)) return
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

app.post("/api/contact", async (req, res) => {
  if (!guardWrite(req, res, "contact", 10)) return

  const name = String(req.body?.name || "").trim().slice(0, 120)
  const email = String(req.body?.email || "").trim().slice(0, 120)
  const phone = String(req.body?.phone || "").trim().slice(0, 40)
  const topic = String(req.body?.topic || "").trim().slice(0, 120)
  const message = String(req.body?.message || "").trim().slice(0, 4000)

  if (!name || name.length < 2) {
    res.status(400).json({ error: "Please enter your name" })
    return
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: "Please enter a valid email" })
    return
  }
  if (!message || message.length < 10) {
    res.status(400).json({ error: "Please enter a short message" })
    return
  }

  try {
    const result = await sendContactEmail({ name, email, phone, topic, message })
    if (!result.sent) {
      res.status(503).json({ error: result.reason || "Email is not configured" })
      return
    }
    res.json({ ok: true })
  } catch (error) {
    console.error("Contact email failed:", error)
    res.status(502).json({
      error: error instanceof Error ? error.message : "Could not send message",
    })
  }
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
