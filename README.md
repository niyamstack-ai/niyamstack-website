# Niyamstack Technologies website

Marketing site for [niyamstack.com](https://www.niyamstack.com).

```bash
npm install
npm install --prefix server
npm run dev:payments   # terminal 1 — Razorpay order API on :8787
npm run dev            # terminal 2 — Vite on :5174 (proxies /api → :8787)
```

Build output is `dist/` (`npm run build`).

## Razorpay Checkout + booking emails

Package booking uses **Razorpay Orders + Checkout.js** (same popup as Propel).

Flow: booking form → Razorpay pay → emails to owners + customer confirmation.

1. Copy `.env.example` → `.env`
2. Paste Propel `RAZORPAY_KEY_ID` / `RAZORPAY_KEY_SECRET`
3. For emails, create a **Gmail App Password** for `niyamstack@gmail.com` and set `SMTP_PASS`
4. `ORDER_NOTIFY_TO` defaults to `niyamstack@gmail.com,deepak.kabra11@gmail.com`
5. Start payments API (`npm run payments`) + Vite (`npm run dev`)
6. Open `/services#pricing` → **Book & pay**

### Production (VPS)

1. Put `.env` with Razorpay keys next to the app (not committed)
2. `npm install --prefix server`
3. Run the API with systemd/pm2, e.g. `node server/index.js` on port `8787`
4. Proxy in nginx for `niyamstack.com`:

```nginx
location /api/ {
    proxy_pass http://127.0.0.1:8787;
    proxy_http_version 1.1;
    proxy_set_header Host $host;
    proxy_set_header X-Real-IP $remote_addr;
}
```

5. Rebuild frontend: `npm run build` and serve `dist/` as today

### Deploy reminder

```bash
cd /var/www/niyamstack.com
git pull origin main
npm install
npm install --prefix server
npm run build
# restart payments process (pm2/systemd), then:
sudo nginx -t && sudo systemctl reload nginx
```
