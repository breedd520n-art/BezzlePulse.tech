# BezzlePulse — Vercel & Hostinger Domain Deployment Guide

## 🚀 Live Production Status
- **Vercel Live URL:** [https://bezzlepulse.vercel.app](https://bezzlepulse.vercel.app)
- **Custom Domain:** [https://bezzlepulse.tech](https://bezzlepulse.tech) (Redirects from `www.bezzlepulse.tech`)
- **Vercel Project Dashboard:** [https://vercel.com/smart-trackerv8/bezzlepulse](https://vercel.com/smart-trackerv8/bezzlepulse)
- **Google AdSense Verified:** `ca-pub-8228982942202142` (accessible at `https://bezzlepulse.vercel.app/ads.txt`)
- **Status:** **DEPLOYED TO PRODUCTION**

---

## 🛠️ Complete Hostinger DNS Setup (1 Minute)

Your BezzlePulse application is already deployed and configured on Vercel under your account. To point your Hostinger domain `bezzlepulse.tech` to your Vercel deployment:

### Method 1: Hostinger DNS Records (Recommended)
Log in to your **[Hostinger hPanel](https://hpanel.hostinger.com)**:
1. Go to **Domains** → Click **`bezzlepulse.tech`** → Select **DNS / Nameservers**.
2. Locate the existing **A record** with Name `@` (currently pointing to `179.236.88.49`):
   - Click **Edit**
   - **Type:** `A`
   - **Name:** `@`
   - **Points to / Value:** `76.76.21.21`
   - **TTL:** `300` (or default)
   - Click **Save**
3. Locate or add the **CNAME record** for `www`:
   - **Type:** `CNAME`
   - **Name:** `www`
   - **Points to / Value:** `cname.vercel-dns.com`
   - **TTL:** `300` (or default)
   - Click **Save**

---

### Method 2: Change Hostinger Nameservers (Alternative)
If you prefer Vercel to handle all SSL certificates and DNS routing automatically:
1. In Hostinger hPanel under **`bezzlepulse.tech`**, click **Change Nameservers**.
2. Select **Use my own nameservers**:
   - **Nameserver 1:** `ns1.vercel-dns.com`
   - **Nameserver 2:** `ns2.vercel-dns.com`
3. Click **Save**.

---

## ⚡ Verification Checklist
- [x] Vite single-page application built and optimized.
- [x] Vercel Serverless API functions deployed (`/api/health`, `/api/music/preview`, `/api/payouts/process`).
- [x] Multi-gateway disbursements active (BEP-20 BNB Chain, TRC-20 USDT, Base, Polygon, Arbitrum, Ethereum, Solana, Bitcoin Lightning, Stripe, PayPal, Wise, Cash App, Venmo, Jamaican Banks).
- [x] AdSense `ads.txt` verified and serving at root.
- [x] Domains `bezzlepulse.tech` and `www.bezzlepulse.tech` linked and verified on Vercel.
- [x] Automatic 308 redirect from `www.bezzlepulse.tech` to `bezzlepulse.tech` configured.
