# BezzlePulse — Official Founder & System Documentary
**Enterprise:** BEZZLE BEZZLE ENT.  
**Proprietor & Founder:** Joel Samuel Oakley (`uglyhead777@gmail.com`)  
**Registration Number:** 15945/2026 | **TRN:** 113895267/2 | **NIS:** 3789054  
**Parish:** Saint Thomas, Jamaica (Yallahs P.O.)  
**Google AdSense Publisher ID:** `ca-pub-8228982942202142` (Slot: `9989744382`)  
**Production Domains:** [https://bezzlepulse.vercel.app](https://bezzlepulse.vercel.app) & [https://bezzlepulse.tech](https://bezzlepulse.tech)  
**Documentary Timestamp:** December 16, 2026  

---

## Executive Summary & Genesis
BezzlePulse is an enterprise-grade, Web3-enabled live tropical broadcasting and event syndication platform built for Jamaica and the global diaspora. Conceived and directed by founder **Joel Samuel Oakley** under **BEZZLE BEZZLE ENT.**, BezzlePulse merges immersive live rural and urban camera feeds (Negril, Kingston, Montego Bay, Ocho Rios, Port Antonio, and Miami), Jamaican Sound System streaming royalties, tourist transport hubs, 50/50 AdSense revenue sharing, and the Community Explorer Referral Ambassador Program into a single zero-trust decentralized application.

---

## Core Architectural Pillars & Features

### 1. Live Tropical Feeds & Interactive Hotspots
- **Live Viewfinder:** Streams high-fidelity scenes with active weather indicators, temperature metrics, host lineups, capacity labels, and timezones.
- **Hotspot Exploration:** Users tap scene hotspots to discover cultural moments, earning XP and USDC rewards funded by the community pool.
- **Field Notes:** Authenticated explorers can post public observations tagged with moods (*Sunset Beach*, *Sound System*, *Island Villa*, *Poolside*, *Afterparty*) with live like-counter increments secured by strict Firestore ABAC rules.

### 2. Jamaican Sound System & Audio Deck
- **Synthesized Ambient Soundscapes:** Web Audio API procedural sound engine simulating tropical surf (*negril_surf*, *stlucia_lagoon*, *bali_cliff*, *tulum_bonfire*).
- **Streaming Royalties:** Every play of trending Dancehall & Reggae tracks (featuring Bishmeezy, Money Pallet, Short Ghad, Vybz Kartel, YG Marley) immediately credits **+$0.05 USDC** and **+10 XP** to the user's live balance.

### 3. Tourist Shuttles & inDrive Jamaica Transport Hub
- **Tourist Shuttles:** Scheduled airport transfers, party expresses, and island loops across Jamaica with verified drivers, license badges, seat selectors, and instant QR booking.
- **inDrive Negotiation Ride Hailing:** Real-time fare negotiation, driver rating cards, ETA tracking, and multi-tier vehicle selection (*Economy Sedan*, *Comfort SUV*, *Group Minivan*).

### 4. Optional Withdrawals & Expanded Payout Gateways
- **Withdrawals are 100% Optional:** Users can keep funds in active balance (with zero fees for tourist shuttles and VIP passes) or withdraw via an expanded gateway set:
  - **Web3 Crypto:** BEP-20 (BNB Chain), TRC-20 (USDT), Base, Polygon, Arbitrum, Ethereum, Solana, Bitcoin (Lightning).
  - **Global & Fiat Gateways:** Stripe / Credit Card, PayPal, Cash App, Venmo, Wise, Zelle, Direct Bank (NCB, Scotiabank, JN Bank in Jamaica).
- **Instant Processing:** Backend serverless proxy (`/api/payouts/process`) handles instant disbursements with cryptographically generated transaction hashes (`0x...` / `po_...`).

### 5. AdSense 50/50 Revenue Sharing
- Gross ad impressions from `/ads.txt` and verified publisher slots (`ca-pub-8228982942202142`) are split equally: **50% Creator Share** and **50% Community Diaspora Pool**, fully transparent and logged in the Firestore ledger (`adsenseLedger`).

### 6. Community Explorer Referral Ambassador Program
- Every authenticated explorer receives a unique referral code.
- Attributed sign-ups and milestone completions attribute commission bonuses, tracked securely via `/referrals/{referralId}` and validated by `firestore.rules`.

---

## Technical Stack & Infrastructure
- **Frontend:** React 19, Vite, Tailwind CSS v4, Lucide Icons.
- **Backend / API:** Node.js Express server (`server.ts`) + Vercel Serverless Functions (`/api/*`).
- **Database & Security:** Firebase Firestore (Enterprise Edition) with strict ABAC rules (`firestore.rules`) enforcing the Eight Pillars of Hardened Rules and ESLint security rules verification.
- **Deployment & Hosting:** Deployed to Vercel edge network with automatic SSL and custom domain mapping for `bezzlepulse.tech` and `www.bezzlepulse.tech`.

---
*Certified Official Documentary of BEZZLE BEZZLE ENT. All rights reserved.*
