# Niyamstack website — full fix handoff prompt

Copy everything inside the block below into the other chat (or paste here and say “start fixing”).

---

```
You are working on the Niyamstack company marketing site.

## Project
- Local repo: C:\Users\CE-DeepakKumarkabra\Downloads\learning\niyamstack-website
- Live site: https://niyamstack.com/ (also https://www.niyamstack.com/ — both currently 200)
- Stack: Vite + React + React Router + Tailwind; payments Express API under /server (proxied as /api)
- Brand: Niyamstack Technologies, Pune — website packages + Propel SaaS

## Goal
Implement ALL fixes from a professional live audit, in priority order (P0 → P1 → P2 → P3). Do not only polish visuals. Fix trust, IA, SEO, payments hardening, and conversion. Preserve existing brand (navy + bright blue, Plus Jakarta Sans). Do not invent purple/cream redesigns. Ask before committing/pushing.

## Audit verdict
Commercial readiness ~5.4/10. Booking/Razorpay works and package pricing on Services is good, but trust + nav IA block conversion.

## P0 — do first (blockers)

1) Public demo must NOT use testing subdomain
- Today: propel.testing.niyamstack.com/s/aarohan in src/data/products.ts, src/data/work.ts, src/data/company.ts (propelDemoUrl)
- Change marketing links to a stable production demo URL (prefer https://propel.niyamstack.com/... or a dedicated demo host you confirm). Never expose .testing on the marketing site.

2) Harden POST /api/payments/create-order
- Live endpoint creates real rzp_live_ Razorpay orders with no auth/CAPTCHA/rate limit observed
- Add rate limiting, bot protection (honeypot and/or CAPTCHA), origin checks, package validation (already partially there), and consider abuse alerts
- Do not break legitimate Book & pay flow on /services

3) Fix Pricing vs website packages IA
- Nav “Pricing” currently = SaaS licence plans with all amounts “On request” (src/pages/PricingPage.tsx, src/data/pricing.ts)
- Actual website package prices + Razorpay booking live on /services#pricing (PackagePricing)
- Fix options (pick clearest UX):
  A) Rename nav: “Packages” → /services#pricing and “Product pricing” → /pricing, OR
  B) Move website packages to /pricing and move SaaS plans under Products
- Homepage CTA “Packages & pay online” must still land on bookable packages

4) Rebuild Work / proof
- /work is hollow: Propel (testing URL), “Niyamstack company website” as a case study, generic “client websites” with no names/screenshots
- Add real client proof (screenshots, names/URLs if allowed, city, outcome). Remove self-as-portfolio filler. If no clients yet, use honest framing + strong Propel screenshots — not fake clients.

5) www vs apex duplicate hosts
- Both return 200; canonical + robots sitemap point to www
- Document/implement 301 one host → the other (nginx). Align index.html canonical, og:url, schema url, robots Sitemap, sitemap.xml locs

## P1 — high

6) Product story focus
- /products shows 7 products; only Propel is live; 6 “coming soon” with feature-count theater
- Lead with Propel + website services; collapse roadmap to a short note; don’t look like a vaporware catalog

7) PricingPage missing PageMeta
- Document title on /pricing stays homepage title — add PageMeta like other pages

8) Social / SEO meta
- No og:image, no twitter:card
- Add 1200×630 OG image + meta in index.html; improve PageMeta to also set og:title/description/url where possible
- SPA soft-404: unknown routes return 200 HTML — configure nginx 404 for unknown files; consider prerender later for key routes

9) Homepage conversion
- Hero is text-only with 3 CTAs (Packages / Get a quote / WhatsApp) + header WhatsApp
- One primary CTA, one secondary; add a real visual (site mockup or Propel UI) in/near hero — not abstract gradient only

10) Security headers on nginx
- Add nosniff, referrer-policy, frame-ancestors/CSP basics, hide X-Powered-By; HSTS after host redirect is settled

11) Professional email
- Replace public niyamstack@gmail.com with domain mailbox (e.g. hello@niyamstack.com) in company.ts, schema, footer — confirm the real address with me if unsure

## P2 — polish

12) Favicon/apple icon ~460KB — compress to proper tiny favicon + apple-touch
13) Launch discount ₹14,999→₹5,999 has no end date — add real deadline or drop strikethrough fake-MRP feel
14) BookingModal a11y: role=dialog, aria-modal, focus trap, Esc, restore focus
15) Contact form uses formsubmit.co — prefer own Express endpoint; disclose processors in Privacy if third party remains
16) Soften repeated “no site visits” copy on Pricing; say remote-first once, positively
17) Shrink header Logo (currently up to ~360px wide) so nav isn’t crowded

## P3 — tidy
18) /stack orphaned; /learn redirects home — surface or remove Stack
19) Shipping policy: keep if Razorpay needs it, but word as digital delivery

## What is already good (don’t break)
- Services package cards + Razorpay booking modal flow
- Brand colors / Plus Jakarta Sans
- Legal pages (Terms, Privacy, Shipping, Refund)
- LocalBusiness JSON-LD, robots.txt, sitemap (fix host consistency)
- Mobile layout generally OK at ~390px

## Working rules
- Match existing code style; small focused diffs; no drive-by refactors
- Frontend design: preserve established patterns; hero should prove the product; avoid generic AI purple/cream looks
- Do not commit or push unless I ask
- After each priority band (P0, then P1…), summarize what changed and how to verify on local + what to deploy on the VPS/nginx
- If a decision needs a real demo URL, domain email, or client case studies I haven’t provided, ASK — don’t invent fake clients

## Start now
1. Confirm plan for Pricing IA (option A vs B) with a one-line recommendation
2. Implement P0 items in order
3. Then P1 → P2 → P3
4. Give me a checklist of deploy steps for live (nginx redirect, env, rebuild assets)
```

---

## How to use
1. Open the other chat that already has the website / local server context.
2. Paste the fenced prompt above.
3. Reply with any decisions: preferred demo URL, domain email, Pricing IA option A or B, and real client sites if you have them.
