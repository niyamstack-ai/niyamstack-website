import nodemailer from "nodemailer"

function notifyList() {
  const raw =
    process.env.ORDER_NOTIFY_TO ||
    "niyamstack@gmail.com,deepak.kabra11@gmail.com"
  return raw
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean)
}

function mailUser() {
  return process.env.SMTP_USER || process.env.PROPEL_MAIL_USER || ""
}

function mailPass() {
  return process.env.SMTP_PASS || process.env.PROPEL_MAIL_PASSWORD || ""
}

function transporter() {
  const user = mailUser()
  const pass = mailPass()
  if (!user || !pass) return null

  const port = Number(process.env.SMTP_PORT || process.env.PROPEL_MAIL_PORT || 587)
  const secure =
    String(process.env.SMTP_SECURE || (port === 465 ? "true" : "false")) === "true"

  return nodemailer.createTransport({
    host: process.env.SMTP_HOST || process.env.PROPEL_MAIL_HOST || "smtp.gmail.com",
    port,
    secure,
    auth: { user, pass },
  })
}

function inr(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount)
}

function ownerHtml(order) {
  return `
    <h2>New website package booking</h2>
    <p><strong>Package:</strong> ${order.packageName} (${order.packageId})</p>
    <p><strong>Package price:</strong> ${inr(order.priceInr)}</p>
    <p><strong>Amount paid now:</strong> ${inr(order.bookingInr)}</p>
    <p><strong>Razorpay order:</strong> ${order.orderId}</p>
    <p><strong>Razorpay payment:</strong> ${order.paymentId}</p>
    <hr />
    <p><strong>Name:</strong> ${order.customerName}</p>
    <p><strong>Phone / WhatsApp:</strong> ${order.customerPhone}</p>
    <p><strong>Email:</strong> ${order.customerEmail}</p>
    <p><strong>Business:</strong> ${order.businessName || "—"}</p>
    <p><strong>Project note:</strong> ${order.projectNote || "—"}</p>
    <p><strong>Time:</strong> ${new Date().toISOString()}</p>
  `
}

function customerHtml(order) {
  return `
    <h2>Your Niyamstack order is booked</h2>
    <p>Hi ${order.customerName},</p>
    <p>Thank you. We received your booking for <strong>${order.packageName}</strong>.</p>
    <ul>
      <li>Amount paid now: <strong>${inr(order.bookingInr)}</strong></li>
      <li>Package price: ${inr(order.priceInr)}</li>
      <li>Payment ID: ${order.paymentId}</li>
    </ul>
    <p>Razorpay will also send a separate payment receipt.</p>
    <h3>What happens next</h3>
    <ol>
      <li>Send your logo, photos, and website text on WhatsApp: +91-8122181169</li>
      <li>We confirm scope and timeline</li>
      <li>We share a preview, then go live (remaining balance before launch if you paid an advance)</li>
    </ol>
    <p>Questions? Email niyamstack@gmail.com or WhatsApp +91-8122181169.</p>
    <p>— Niyamstack Technologies, Pune</p>
  `
}

export async function sendBookingEmails(order) {
  const tx = transporter()
  if (!tx) {
    console.warn(
      "SMTP_USER / SMTP_PASS not set — skipping booking emails. Payment still succeeded.",
    )
    return { sent: false, reason: "smtp_not_configured" }
  }

  const from =
    process.env.SMTP_FROM || process.env.PROPEL_MAIL_FROM || mailUser()
  const owners = notifyList()

  await tx.sendMail({
    from: `"Niyamstack Orders" <${from}>`,
    to: owners.join(", "),
    subject: `New booking: ${order.packageName} — ${order.customerName}`,
    html: ownerHtml(order),
  })

  await tx.sendMail({
    from: `"Niyamstack Technologies" <${from}>`,
    to: order.customerEmail,
    replyTo: "niyamstack@gmail.com",
    subject: `Order booked — ${order.packageName} | Niyamstack`,
    html: customerHtml(order),
  })

  return { sent: true }
}

export async function sendContactEmail(input) {
  const tx = transporter()
  if (!tx) {
    console.warn("SMTP_USER / SMTP_PASS not set — contact form cannot send.")
    return { sent: false, reason: "smtp_not_configured" }
  }

  const from = process.env.SMTP_FROM || process.env.PROPEL_MAIL_FROM || mailUser()
  const owners = notifyList()
  const topic = input.topic || "General enquiry"

  await tx.sendMail({
    from: `"Niyamstack Contact" <${from}>`,
    to: owners.join(", "),
    replyTo: input.email,
    subject: `Website contact — ${topic} — ${input.name}`,
    html: `
      <h2>New contact form message</h2>
      <p><strong>Name:</strong> ${input.name}</p>
      <p><strong>Email:</strong> ${input.email}</p>
      <p><strong>Phone:</strong> ${input.phone || "—"}</p>
      <p><strong>Topic:</strong> ${topic}</p>
      <p><strong>Message:</strong></p>
      <p>${String(input.message || "").replace(/\n/g, "<br />")}</p>
      <p><strong>Time:</strong> ${new Date().toISOString()}</p>
    `,
  })

  return { sent: true }
}

export function mailConfigured() {
  return Boolean(mailUser() && mailPass())
}
