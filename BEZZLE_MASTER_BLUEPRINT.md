# BEZZLE BEZZLE ENT. — Universal Master Application Architecture & Developer Blueprint
**Enterprise:** BEZZLE BEZZLE ENT.  
**Proprietor & Founder:** Joel Samuel Oakley (`uglyhead777@gmail.com`)  
**Parish:** Saint Thomas, Jamaica (Yallahs P.O.)  
**Registration Number:** 15945/2026 | **TRN:** 113895267/2 | **NIS:** 3789054  
**Google AdSense Publisher ID:** `ca-pub-8228982942202142`  

---

## 1. Executive Vision & Universal Mandate
This document establishes the master architectural blueprint and standardized operating procedures for **all current and future applications** developed under **BEZZLE BEZZLE ENT.** 

Every application must uphold three core pillars:
1. **Verified Enterprise Authority:** Official founder credentials, TRN/NIS compliance, and legal entity branding.
2. **Zero-Trust Security & Firestore ABAC:** Hardened security rules enforcing the Eight Pillars of PII isolation, atomic writes, and payload validation.
3. **Multi-Gateway Financial Sovereignty:** Optional withdrawals supporting Web3 crypto (BEP-20 BNB Chain, TRC-20 USDT, Base, Polygon, Arbitrum, Ethereum, Solana, Bitcoin Lightning) and global fiat gateways (Stripe, PayPal, Cash App, Venmo, Wise, Zelle, Jamaican Banks).

---

## 2. Standardized Application Stack (Web & Mobile)
- **Frontend Framework:** React 19 / TypeScript / Vite / Tailwind CSS v4.
- **Backend Proxy & API:** Node.js Express (`server.ts`) + Vercel Serverless Functions (`/api/*`).
- **Database & Auth:** Firebase Firestore (Enterprise Edition) + Firebase Auth (Google Sign-In with account selector prompt).
- **Monetization & Ads:** 50/50 AdSense revenue sharing (`/ads.txt` verified) + Streaming Royalties + Referral Ambassador Commissions.

---

## 3. Mandatory Security & Database Blueprint (`firebase-blueprint.json`)
Every future project must initialize with a strict blueprint defining:
- `/users/{userId}`: PII-isolated explorer profile, wallet address, referral code, and AdSense publisher configuration.
- `/payoutRequests/{payoutId}`: Multi-network Web3 and fiat payout queue.
- `/referrals/{referralId}`: Ambassador commission attribution log.
- `/adsenseLedger/{entryId}`: 50/50 revenue split ledger.

---

## 4. Master Deployment & Custom Domain Playbook
1. **Repository Export & Build:** Run `npm run build` to generate optimized static bundles in `dist/`.
2. **Vercel Edge Deployment:** Link project via `vercel.json` with SPA rewrites and serverless function routing.
3. **Hostinger Custom Domain DNS:**
   - **Root A Record (`@`):** Point to Vercel IP `76.76.21.21`.
   - **Subdomain CNAME (`www`):** Point to `cname.vercel-dns.com`.
   - **Alternative:** Use Vercel nameservers (`ns1.vercel-dns.com`, `ns2.vercel-dns.com`).

---
*Universal Master Blueprint — BEZZLE BEZZLE ENT. All rights reserved.*
