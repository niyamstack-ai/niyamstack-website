import cors from "cors"
import crypto from "node:crypto"
import dotenv from "dotenv"
import express from "express"
import path from "node:path"
import { fileURLToPath } from "node:url"
import { bookablePackages } from "./packages.js"

const __dirname = path.dirname(fileURLToPath(import.meta.url))
dotenv.config({ path: path.join(__dirname, "..", ".env") })

const app = express()
const port = Number(process.env.PAYMENTS_PORT || 8787)
const keyId = process.env.RAZORPAY_KEY_ID || ""
const keySecret = process.env.RAZORPAY_KEY_SECRET || ""

app.use(cors({ origin: true }))
app.use(express.json({ limit: "32kb" }))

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

app.get("/api/payments/health", (_req, res) => {
  res.json({
    ok: true,
    razorpayConfigured: Boolean(keyId && keySecret),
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

  const customerName = String(req.body?.name || "").trim().slice(0, 120)
  const customerEmail = String(req.body?.email || "").trim().slice(0, 120)
  const customerPhone = String(req.body?.phone || "").trim().slice(0, 30)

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
          customerName,
          customerEmail,
          customerPhone,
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
        name: customerName || undefined,
        email: customerEmail || undefined,
        contact: customerPhone || undefined,
      },
    })
  } catch (error) {
    res.status(502).json({
      error: error instanceof Error ? error.message : "Payment order failed",
    })
  }
})

app.post("/api/payments/verify", (req, res) => {
  if (!requireKeys(res)) return

  const orderId = String(req.body?.orderId || "")
  const paymentId = String(req.body?.paymentId || "")
  const signature = String(req.body?.signature || "")
  const packageId = String(req.body?.packageId || "")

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

  res.json({
    ok: true,
    packageId: pkg.id,
    packageName: pkg.name,
    orderId,
    paymentId,
    bookingInr: pkg.bookingInr,
  })
})

app.listen(port, () => {
  console.log(`Niyamstack payments API on http://localhost:${port}`)
  console.log(
    keyId && keySecret
      ? "Razorpay keys loaded (same account style as Propel)."
      : "WARNING: RAZORPAY_KEY_ID / RAZORPAY_KEY_SECRET missing.",
  )
})
