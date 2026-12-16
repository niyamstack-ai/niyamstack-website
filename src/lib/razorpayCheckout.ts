export type CheckoutOrder = {
  checkout?: boolean
  keyId?: string
  orderId?: string
  amountPaise?: number
  currency?: string
  name?: string
  description?: string
  packageId?: string
  packageName?: string
  bookingInr?: number
  prefill?: {
    name?: string
    email?: string
    contact?: string
  }
}

type RazorpayCtor = new (opts: Record<string, unknown>) => { open: () => void }

function paymentsBase() {
  const base = import.meta.env.VITE_PAYMENTS_API
  return typeof base === "string" && base.length > 0 ? base.replace(/\/$/, "") : ""
}

async function loadScript() {
  if (document.querySelector('script[src="https://checkout.razorpay.com/v1/checkout.js"]')) {
    return
  }
  await new Promise<void>((resolve, reject) => {
    const el = document.createElement("script")
    el.src = "https://checkout.razorpay.com/v1/checkout.js"
    el.onload = () => resolve()
    el.onerror = () => reject(new Error("Could not load Razorpay Checkout"))
    document.head.appendChild(el)
  })
}

export async function createPackageOrder(input: {
  packageId: string
  name?: string
  email?: string
  phone?: string
}) {
  const response = await fetch(`${paymentsBase()}/api/payments/create-order`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(input),
  })
  const data = (await response.json()) as CheckoutOrder & { error?: string }
  if (!response.ok) {
    throw new Error(data.error || "Could not start payment")
  }
  return data
}

export async function verifyPackagePayment(input: {
  packageId: string
  orderId: string
  paymentId: string
  signature: string
}) {
  const response = await fetch(`${paymentsBase()}/api/payments/verify`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify(input),
  })
  const data = (await response.json()) as { ok?: boolean; error?: string; packageId?: string }
  if (!response.ok || !data.ok) {
    throw new Error(data.error || "Payment verification failed")
  }
  return data
}

export async function openRazorpay(order: CheckoutOrder) {
  if (!order.keyId || !order.orderId) {
    throw new Error("Razorpay order is missing")
  }
  await loadScript()
  const Razorpay = (window as unknown as { Razorpay: RazorpayCtor }).Razorpay
  return new Promise<{ orderId: string; paymentId: string; signature: string }>((resolve, reject) => {
    const rzp = new Razorpay({
      key: order.keyId,
      amount: order.amountPaise,
      currency: order.currency || "INR",
      name: order.name || "Niyamstack Technologies",
      description: order.description,
      order_id: order.orderId,
      prefill: order.prefill,
      handler: (response: {
        razorpay_order_id: string
        razorpay_payment_id: string
        razorpay_signature: string
      }) => {
        resolve({
          orderId: response.razorpay_order_id,
          paymentId: response.razorpay_payment_id,
          signature: response.razorpay_signature,
        })
      },
      modal: {
        ondismiss: () => reject(new Error("Payment window closed before paying")),
      },
      theme: { color: "#0078f0" },
    })
    rzp.open()
  })
}

export async function bookPackageWithCheckout(
  packageId: string,
  customer?: { name?: string; email?: string; phone?: string },
) {
  const order = await createPackageOrder({ packageId, ...customer })
  const paid = await openRazorpay(order)
  await verifyPackagePayment({
    packageId,
    orderId: paid.orderId,
    paymentId: paid.paymentId,
    signature: paid.signature,
  })
  return { packageId, paymentId: paid.paymentId }
}
