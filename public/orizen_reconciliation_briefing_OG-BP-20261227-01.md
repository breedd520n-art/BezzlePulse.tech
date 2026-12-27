# Orize’n Global × BezzlePulse — Read-Only Revenue Reconciliation Package

**Reference:** `OG-BP-20261227-01`  
**Prepared For:** ARU 777 × Trapaneur (Read-Only Reconciliation Pilot)  
**Founder & Creator Credit:** Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")  
**Entity / Publisher:** Orize’n Global / BEZZLE BEZZLE ENT. (Saint Thomas, Jamaica)  
**Mode:** Read-Only Verification & Reconciliation (No live payouts or production changes authorized)

---

## Companion Archive
- **Sanitized Full Source & Synthetic Samples ZIP (24 files, 0 secrets):** `/orizen_reconciliation_pilot_OG-BP-20261227-01.zip`

---

## 1. Full Monetization Backend Source & Imported Local Modules

All monetization, clearinghouse, ledger hash-chain, idempotency, waterfall, payout, and server entry source files are packaged (with all bank accounts, emails, wallet addresses, publisher IDs, and secret placeholders redacted) under `backend/` inside `/orizen_reconciliation_pilot_OG-BP-20261227-01.zip`:

- `backend/api/orizenMonetization.ts` — Complete standalone & mountable Orize’n Global monetization engine:
  - Path-traversal guard (`ensureSafeStoragePath`) verifying storage writes stay strictly inside `.data/`
  - Timing-safe founder auth (`verifyFounderRequest` supporting `X-Orizen-Founder-Key` or verified Firebase Founder ID tokens via Google Identity Toolkit)
  - Integer-cents ledger with SHA-256 hash chaining (`computeLedgerHash`, `verifyOrizenLedgerIntegrity`)
  - Atomic JSON persistence (`loadOrizenState`, temp-file + `fs.renameSync` in `saveOrizenState`)
  - Idempotency deduplication (`appendOrizenLedgerEntry` + `processedIdempotencyKeys`)
  - Revenue intake & statutory/treasury waterfall (`POST /api/orizen/monetization/ingest`)
  - Payout intake (`POST /api/orizen/monetization/payouts/request`), zero-overdraw settlement (`POST /api/orizen/monetization/payouts/settle`), and formula-safe CSV export (`GET /api/orizen/monetization/ledger/export.csv`)
  - Standalone Express app factory (`createOrizenMonetizationApp()`)
- `backend/api/clearinghouse.ts` — 10-subsystem clearinghouse, DDEX ERN 4.3 XML generator, ISRC/UPC allocator, CSV statement parser, and 24/7 autopilot cycle daemon.
- `backend/server.ts` — Main Express 4 server mounting all `/api/*` routes, compression, headers, and Vite/dist SPA delivery.
- Imported local route modules: `backend/api/payouts/process.ts`, `backend/api/health.ts`, `backend/api/realtime.ts`, `backend/api/share-meta.ts`, `backend/api/music/search.ts`, `backend/api/music/preview.ts`, `backend/api/video/search.ts`.

---

## 2. Project Manifests, Runtime, Build/Start & Test Status

- **Included in ZIP:** `package.json`, `bun.lock` (workspace lockfile; no `package-lock.json` is present), `tsconfig.json`.
- **Observed Node.js Runtime:** `v22.24.0` (`npm 10.9.9`) · Container base in `Dockerfile`: `node:20-alpine` (`"type": "module"`).
- **TypeScript Config:** `target: ES2022`, `moduleResolution: bundler`, `allowImportingTsExtensions: true`, `noEmit: true`.
- **Build / Run Instructions:**
  - Install dependencies: `npm install` (or `bun install`)
  - Typecheck / Lint: `npm run lint` (`tsc --noEmit`)
  - Build SPA bundle: `npm run build` (`vite build` -> `dist/`)
  - Development server: `npm run dev` (`tsx server.ts` on `0.0.0.0:3000`)
  - Production server: `NODE_ENV=production npx tsx server.ts`
- **Existing Tests:** None currently exist in the repository (no `test` script in `package.json` and no `*.test.*` files). Automated verification currently consists of `tsc --noEmit`, `vite build`, and Firestore security rule linting via `eslint.config.mjs` (`@firebase/eslint-plugin-security-rules`).

---

## 3. Backend Topology, Storage Locations, Route List & Redacted `.env`

### Hosting & Runtime Topology
- Single Express 4 process (`server.ts`) listening on `0.0.0.0:${PORT || 3000}`.
- Dev mode attaches Vite middleware; production (`Dockerfile` / `docker-compose.yml`) serves `dist/` behind Caddy HTTPS reverse proxy (`80`/`443`).
- `vercel.json` defines SPA rewrites and serverless adapters for `api/health.ts`, `api/payouts/process.ts`, and `api/share-meta.ts`.

### Where Revenue & Ledger Records Are Actually Stored
*(No relational SQL database or SQL migrations exist in the codebase.)*
1. **Server-Side Atomic JSON Files (`.data/`):**
   - `.data/orizen-monetization-ledger.json` (`OrizenMonetizationState`)
   - `.data/clearinghouse-ledger.json` (`ClearinghouseState`)
   - Writes use temp-file + `fs.renameSync` inside `DATA_DIR`. *Note:* Stateless containers overwrite ephemeral `.data/` on container replacement unless mounted to persistent storage or migrated to a database.
2. **Cloud Firestore (Client SDK + Security Rules):**
   - Financial collections: `/users/{userId}`, `/payoutRequests/{payoutId}`, `/adsenseLedger/{entryId}`, `/referrals/{referralId}`, `/pulseShares/{shareId}`, `/transportBookings/{bookingId}`.
   - Full schema and rules are included in `schema/firebase-blueprint.json`, `schema/firestore.rules`, and `schema/ledger-json-schema.md`.

### API Base Path & Route/Method Inventory
- **Orize’n Global Monetization (`/api/orizen`):**
  - `GET /api/orizen/credits` (Public creator/entity attribution)
  - `GET /api/orizen/monetization/status` (Public rail readiness, split policy, masked receivers, ledger hash integrity)
  - `POST /api/orizen/monetization/payouts/request` (Validated payout queue intake -> `Queued`)
  - `GET /api/orizen/monetization/ledger` (Founder Auth: full USD balances, queue, recent ledger)
  - `POST /api/orizen/monetization/ingest` (Founder Auth: record revenue inflow + waterfall split)
  - `POST /api/orizen/monetization/payouts/settle` (Founder Auth: idempotent zero-overdraw payout settlement)
  - `GET /api/orizen/monetization/ledger/export.csv` (Founder Auth: formula-safe CSV audit export)
- **Legacy Payout & Autopilot (`/api/payouts`, `/api/autopilot`):**
  - `GET /api/payouts/status`, `GET /api/payouts/installed-config`, `GET /api/autopilot/status`, `POST /api/payouts/process`
- **Clearinghouse & Distribution (`/api/distribution`, `/api/founder/clearinghouse`):**
  - `GET /api/distribution/catalog`, `GET /api/distribution/feed.json`, `GET /api/distribution/ddex/:workId.xml`
  - `POST /api/distribution/dispatch/:workId`, `/submit`, `/claim-partner`, `/partner-complete`
  - Founder-authenticated: `POST /api/founder/clearinghouse/autopilot`, `GET /state`, `POST /ingest`, `POST /import-csv`, `POST /paypal-config`, `POST /settle`, `POST /code-config`, `POST /generate-codes`, `POST /works`, `GET /export.csv`
- **Health, Feed & Media:**
  - `GET /api/health`, `/api/share-meta`, `/ads.txt`, `/feed.xml`, `/rss.xml`, `/api/feed/official`, `/api/music/preview`, `/api/music/search`, `/api/video/search`, `/api/realtime/*`, `POST /api/realtime/heartbeat`.

### Redacted `.env.example` (Variable Names ONLY)
`APP_DOMAIN`, `APP_URL`, `BEZZLEPULSE_DSP_DISPATCH_WEBHOOK`, `FIREBASE_WEB_API_KEY`, `GEMINI_API_KEY`, `NODE_ENV`, `ORIZEN_CIBC_ACCOUNT`, `ORIZEN_FOUNDER_API_KEY`, `ORIZEN_PAYPAL_EMAIL`, `ORIZEN_USDT_BEP20_ADDRESS`, `PAYOUT_WEBHOOK_SECRET`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_SANDBOX`, `PORT`, `STRIPE_SECRET_KEY`, `WEB3_TREASURY_RPC_URL`, `WEB3_TREASURY_SIGNER_KEY`, `WEB3_USDC_CONTRACT_ADDRESS`

---

## 4. Synthetic & Anonymized Sample Exports (Zero Real PII or Bank Details)

Full machine-readable files are included in `samples/synthetic_provider_statements.csv`, `samples/synthetic_internal_ledger.json`, and `samples/reconciliation_cases_readme.md`.

### Synthetic Provider Statement CSV Preview
```csv
provider_account_ref,external_id,date,currency,gross,fees,adjustments_refunds,net,status,evidence_ref,reconciliation_note
SYN-ADSENSE-PUB-0001,SYN-EXT-20261201-01,2026-12-01T12:00:00Z,USD,250.00,0.00,0.00,250.00,Settled,SYN-STMT-ADSENSE-DEC-A1,Exact match with ledger seq 2
SYN-YT-CMS-0002,SYN-EXT-20261205-02,2026-12-05T15:30:00Z,USD,120.00,0.00,0.00,120.00,Settled,SYN-STMT-YT-CID-DEC-B2,Exact match with ledger seq 3
SYN-YT-CMS-0002,SYN-EXT-20261205-02,2026-12-05T15:31:12Z,USD,120.00,0.00,0.00,120.00,Settled,SYN-STMT-YT-CID-DEC-B2-DUP,KNOWN_DUPLICATE: Same external_id delivered twice; blocked by idempotencyKey
SYN-PAYPAL-MERCH-0003,SYN-EXT-20261210-03,2026-12-10T18:45:00Z,USD,100.00,3.20,-5.00,91.80,Adjusted,SYN-STMT-PAYPAL-ADJ-C3,KNOWN_MISMATCH: Provider $91.80 net vs ledger $97.10 net (-$5.30 variance)
SYN-SX-NR-0004,SYN-EXT-20261215-04,2026-12-15T09:00:00Z,USD,200.00,0.00,0.00,200.00,Settled,SYN-STMT-SX-Q4-D4,Matched SoundExchange 50/45/5 statutory inflow (ledger seq 5)
SYN-PAYOUT-QUEUE-0005,SYN-EXT-20261220-05,2026-12-20T21:15:00Z,USD,45.00,0.00,0.00,45.00,Unsettled / Queued,SYN-REQ-ORZ-QUEUE-E5,KNOWN_UNSETTLED: Queued payout request awaiting review; not yet debited
```

---

## 5. Revenue Streams & Payout Rails Implementation Status

| Stream / Rail | Status | Sandbox / Live API | Settlement Evidence | Currency / Unit |
|---|---|---|---|---|
| `adsense_adx` | Implemented (Manual Ingest + Tag) | No AdSense API polling | Monthly AdSense statement ref | USD (integer cents) |
| `youtube_content_id` | Implemented (Manual/CSV Ingest) | No YouTube CMS API polling | YouTube revenue CSV + ISRC ref | USD (integer cents) |
| `dsp_streaming` | Implemented (DDEX 4.3 XML + CSV Ingest) | Outbound webhook optional; no DSP polling | Distributor CSV/DSR + DDEX XML | USD (integer cents) |
| `soundexchange_nr` | Implemented (50/45/5 Math + Manual Ingest) | No external API | SoundExchange statement ref | USD (integer cents) |
| `mlc_mechanical` | Implemented (Gap Audit + 50/50 Math + Ingest) | No external API | The MLC distribution statement ref | USD (integer cents) |
| `pro_performance` | Implemented (50/50 Writer/Pub + Ingest) | No external API | PRO statement ref (JACAP/ASCAP/BMI/PRS) | USD (integer cents) |
| `brand_sponsorship` | Implemented (Manual Ingest) | Manual | Invoice / wire confirmation ref | USD (integer cents) |
| `PayPal` (`paypal_direct`) | Implemented (Queue + Optional REST API v1) | Sandbox (`PAYPAL_SANDBOX=true`) & Live via env keys; Inflow manual | `liveBatchId` (`payout_batch_id`) or `Ledger Reconciled` | USD |
| `Stripe Connect` (`stripe_commerce`) | **Planned / Disabled** (Checks env readiness only) | Not implemented | None yet (`Ledger Reconciled` if logged manually) | USD (cents) |
| `USDT BEP-20` / `Base USDC` (`web3_usdc_bep20`) | **Planned / Manual Queue Only** | Validates `0x` address format; no RPC signer/broadcaster implemented | Manual external tx hash note only | USD cents tracking BNB Chain USDT / Base USDC |
| `CIBC Bank EFT` / `Manual Wire` | **Manual Queue Only** | No bank API/ACH integration | External bank wire/EFT receipt + `Ledger Reconciled` | USD (cents) |

---

## 6. Rights, Attribution, Governance & Existing Approved Split Policy

*(Reflects only entities and splits explicitly encoded in the repository; no new percentages or commercial agreements are assumed.)*

- **Proposed Pilot Attribution:** Joint read-only reconciliation between **Orize’n Global × BezzlePulse** and **ARU 777 / Trapaneur** under Ref `OG-BP-20261227-01`.
- **Merchant / Publisher Entity Name:** `Orize'n Global / BEZZLE BEZZLE ENT.` (Saint Thomas, Jamaica; Founder Credit: Joel Samuel Oakley / "Bishmeezy Bezzle Bezzle").
- **Authorized Finance Roles:**
  - **Founder / Admin:** Verified admin via `ORIZEN_FOUNDER_API_KEY` or verified Firebase founder account / `/admins/{uid}` (full read/ingest/settle/export).
  - **Authorized Producer:** Upload-scoped role via `/producerConfig/djfreshair` (no treasury/payout access).
  - **Signed-In Explorer / Co-Op Partner:** Release submission, partner co-op claiming, personal Firestore logs, and queued payout intake requests only.
  - **Read-Only Pilot Reviewer:** Offline reconciliation of exported statements and anonymized ledger records only.
- **Code-Defined Split Policies:**
  - **Treasury / Community Pool Default:** 50% Founder Treasury / 50% Community Pool (`0–90%` configurable per `/ingest` call).
  - **Publishing / Mechanical (`pro_performance`, `mlc_mechanical`):** 50% Writer / 50% Publisher waterfall.
  - **Statutory Neighbouring Rights (`soundexchange_nr`):** 50% Master Owner / 45% Featured Artist / 5% Non-Featured Session Pool.
  - **Catalog & Co-Op Distribution (`clearinghouse.ts`):** Work-specific sheets (`40/20/40`, `50/50`, `50/25/25`) and Co-Op submissions (default 15% Community Pool, 5–30% claiming partner split).
