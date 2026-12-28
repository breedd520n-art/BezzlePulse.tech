# BezzlePulse Global × BezzlePulse — Read-Only Revenue Reconciliation Package

**Reference:** `OG-BP-20261227-01`  
**Prepared For:** ARU 777 × Trapaneur (Read-Only Reconciliation Pilot)  
**Founder & Creator Credit:** Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")  
**Entity / Publisher:** BezzlePulse Global / BEZZLE BEZZLE ENT. (Saint Thomas, Jamaica)  
**Mode:** Read-Only Verification & Reconciliation (No live payouts or production changes authorized)

---

## Companion Archive
- **Sanitized Full Source & Synthetic Samples ZIP (0 secrets, 0 raw PII):** `/orizen_reconciliation_pilot_OG-BP-20261227-01.zip` (also served at `/api/orizen/reconciliation-pilot.zip`)
- **Live Full Backend Module Reader:** `GET /api/orizen/source-code` returns the standalone BezzlePulse Global backend file plus all 4 complete live backend modules (`api/orizenMonetization.ts`, `api/commerce.ts`, `api/clearinghouse.ts`, `server.ts`) without truncation.

---

## ARUENGO Hardening Upgrades Completed (All 5 Items)

1. **Genuinely Read-Only GET Endpoints**
   - `GET /api/orizen/monetization/status`, `GET /api/orizen/monetization/ledger`, `GET /api/orizen/monetization/ledger/verify`, `GET /api/orizen/reconciliation/report`, `GET /api/orizen/monetization/ledger/export.csv` use `readOrizenStateReadOnly()` and never create or mutate `.data/orizen-monetization-ledger.json`.
   - `GET /api/distribution/catalog`, `GET /api/distribution/feed.json`, `GET /api/distribution/ddex/:workId.xml`, `GET /api/founder/clearinghouse/state`, and `GET /api/founder/clearinghouse/export.csv` use `readStateReadOnly()` and never create or mutate `.data/clearinghouse-ledger.json`.
   - `GET /api/commerce/catalog` uses `readCommerceStateReadOnly()` and never creates or mutate `.data/commerce-store.json`.
2. **Serialized Concurrency & Atomic Persistence**
   - Added async mutex locks (`withOrizenLedgerLock`, `withClearinghouseLock`, `withCommerceLock`) across every mutating route and scheduled autopilot cycle so simultaneous transactions never overwrite each other.
   - Atomic temp-file writes use random suffixes + `fs.renameSync` inside `.data/`.
   - Payout settlements use two-phase reservation before any external rail call.
3. **Full SHA-256 Transaction Hash-Chain Verification**
   - `GET /api/orizen/monetization/ledger/verify` and `verifyLedgerIntegrity()` in `api/clearinghouse.ts` verify sequence continuity (`seq`), `prevHash` linkage, recomputed SHA-256 entry hashes (legacy v1 & full-field v2), duplicate idempotency keys, integer-cents arithmetic invariants, and treasury/pool balance sums.
4. **Private Payout Information Protection**
   - Emails, bank account numbers, and wallet strings are masked on all public status, catalog, payout config, clearinghouse matrix, and ledger/CSV views (`maskPrivateDestination` / `maskPrivateValue`).
   - CSV exports neutralize formula injection prefixes (`=`, `+`, `-`, `@`, `\t`, `\r`).
5. **External Revenue Statement Reconciliation Engine**
   - `POST /api/orizen/reconciliation/statements` accepts external statement arrays (supports `dryRun: true` or live ingestion) and classifies every line as `MATCHED`, `MATCHED_AND_INGESTED`, `DUPLICATE_STATEMENT`, `AMOUNT_MISMATCH`, `ARITHMETIC_MISMATCH`, `UNRECORDED_SETTLED_REVENUE`, or `UNSETTLED_EXTERNAL`.
   - `GET /api/orizen/reconciliation/report` provides a strictly read-only summary report and integrity check.
   - Both the full hash-chain verifier and dry-run reconciliation runner are wired into the Creator Dashboard.

---

## 1. Full Monetization Backend Source & Imported Local Modules

All monetization, commerce, clearinghouse, ledger hash-chain, idempotency, waterfall, payout, and server entry source files are packaged under `backend/` inside `/orizen_reconciliation_pilot_OG-BP-20261227-01.zip` (with all emails, bank accounts, wallet addresses, publisher IDs, and key placeholders redacted):

- `backend/api/orizenMonetization.ts` — Standalone & mountable BezzlePulse Global monetization engine (path-traversal guard, timing-safe founder auth, serialized mutex, read-only GET loaders, full SHA-256 hash-chain verifier, payout destination masking, two-phase payout settlement, and statement reconciliation engine).
- `backend/api/commerce.ts` — 10-stream Marketplace engine (server-authoritative integer-cents pricing, QR/license code issuance, Sound Clash leaderboard, Diaspora Business directory, Founder order confirmation desk, and complete `/api/orizen/source-code` module server).
- `backend/api/clearinghouse.ts` — 10-subsystem clearinghouse, DDEX ERN 4.3 XML generator, ISO 3901 ISRC / GS1 UPC allocator, CSV statement parser, read-only GET routes, locked POST mutations, masked payout state, full hash-chain audit, and 24/7 autopilot cycle daemon.
- `backend/api/payouts/process.ts` — Payout handler returning masked destination strings only.
- `backend/server.ts` — Main Express 4 server mounting all `/api/*` routes, masked `/api/payouts/*` status endpoints, ZIP/briefing download endpoints, compression, security headers, and Vite/dist SPA delivery.
- Imported local route modules: `backend/api/health.ts`, `backend/api/realtime.ts`, `backend/api/share-meta.ts`, `backend/api/music/search.ts`, `backend/api/music/preview.ts`, `backend/api/video/search.ts`.

---

## 2. Project Manifests, Runtime, Build/Start & Test Status

- **Included in ZIP:** `project/package.json`, `project/bun.lock`, `project/tsconfig.json`, `project/Dockerfile`, `project/docker-compose.yml`, `project/vercel.json`, `project/eslint.config.mjs`.
- **Observed Node.js Runtime:** `v22.x` (`"type": "module"`) · Container base in `Dockerfile`: `node:20-alpine`.
- **Build / Run Instructions:**
  - Install dependencies: `npm install` (or `bun install`)
  - Typecheck / Lint: `npm run lint` (`tsc --noEmit`)
  - Build SPA bundle: `npm run build` (`vite build` -> `dist/`)
  - Development server: `npm run dev` (`tsx server.ts` on `0.0.0.0:3000`)
  - Production server: `NODE_ENV=production npx tsx server.ts`
- **Existing Tests:** Automated verification currently consists of `tsc --noEmit`, `vite build`, Firestore rule linting, and live HTTP endpoint/concurrency/integrity test runs.

---

## 3. Backend Topology, Storage Locations, Route List & Redacted `.env`

### Hosting & Runtime Topology
- Single Express 4 process (`server.ts`) listening on `0.0.0.0:${PORT || 3000}`.
- Dev mode attaches Vite middleware; production serves `dist/` behind Caddy HTTPS reverse proxy (`80`/`443`).

### Where Revenue & Ledger Records Are Actually Stored
*(No relational SQL database or SQL migrations exist for the monetization backend.)*
1. **Server-Side Atomic JSON Files (`.data/`):**
   - `.data/orizen-monetization-ledger.json` (`OrizenMonetizationState`)
   - `.data/clearinghouse-ledger.json` (`ClearinghouseState`)
   - `.data/commerce-store.json` (`CommerceStoreState`)
   - Writes are serialized per store via async promise mutexes and persisted with random-suffix temp files + `fs.renameSync`.
2. **Cloud Firestore (Client SDK + Security Rules):**
   - Full schema and rules are included in `schema/firebase-blueprint.json`, `schema/firestore.rules`, and `schema/ledger-json-schema.md`.

### API Base Path & Route/Method Inventory
- **BezzlePulse Global Monetization & Reconciliation (`/api/orizen`):**
  - `GET /api/orizen/credits` (Public creator/entity attribution)
  - `GET /api/orizen/source-code` (Full standalone backend + 4 live backend modules)
  - `GET /api/orizen/reconciliation-pilot.zip` (Sanitized archive download)
  - `GET /api/orizen/reconciliation-briefing.md` (This briefing document)
  - `GET /api/orizen/monetization/status` (Read-only public rail readiness, masked receivers, hash integrity)
  - `POST /api/orizen/monetization/payouts/request` (Validated payout queue intake -> `Queued`)
  - `GET /api/orizen/monetization/ledger` (Founder Auth, strictly read-only)
  - `GET /api/orizen/monetization/ledger/verify` (Founder Auth, full SHA-256 chain & balance sum audit)
  - `GET /api/orizen/reconciliation/report` (Founder Auth, read-only reconciliation summary)
  - `POST /api/orizen/reconciliation/statements` (Founder Auth, verify/reconcile external statement batches with `dryRun` support)
  - `POST /api/orizen/monetization/ingest` (Founder Auth, locked revenue inflow + waterfall split)
  - `POST /api/orizen/monetization/payouts/settle` (Founder Auth, locked two-phase payout settlement)
  - `GET /api/orizen/monetization/ledger/export.csv` (Founder Auth, read-only formula-safe CSV audit export)
- **10-Stream Marketplace (`/api/commerce`):**
  - `GET /api/commerce/catalog` (Read-only, masked payment destinations)
  - Order creation, Sound Clash voting, Diaspora Business submission, and Founder confirmation endpoints
- **Legacy Payout & Autopilot (`/api/payouts`, `/api/autopilot`):**
  - `GET /api/payouts/status` (masked), `GET /api/payouts/installed-config` (masked), `GET /api/autopilot/status`, `POST /api/payouts/process` (masked response)
- **Clearinghouse & Distribution (`/api/distribution`, `/api/founder/clearinghouse`):**
  - Read-only GETs: `GET /api/distribution/catalog`, `/feed.json`, `/ddex/:workId.xml`, `GET /api/founder/clearinghouse/state`, `/export.csv`
  - Locked POSTs: `POST /api/distribution/dispatch/:workId`, `/submit`, `/claim-partner`, `/partner-complete`, `POST /api/founder/clearinghouse/autopilot`, `/ingest`, `/import-csv`, `/paypal-config`, `/settle`, `/code-config`, `/generate-codes`, `/works`
- **Health, Feed & Media:**
  - `GET /api/health`, `/api/share-meta`, `/ads.txt`, `/feed.xml`, `/rss.xml`, `/api/feed/official`, `/api/music/preview`, `/api/music/search`, `/api/video/search`, `/api/realtime/*`, `POST /api/realtime/heartbeat`.

### Redacted `.env.example` (Variable Names ONLY)
`APP_DOMAIN`, `APP_URL`, `BEZZLEPULSE_DSP_DISPATCH_WEBHOOK`, `FIREBASE_WEB_API_KEY`, `GEMINI_API_KEY`, `NODE_ENV`, `ORIZEN_CIBC_ACCOUNT`, `ORIZEN_FOUNDER_API_KEY`, `ORIZEN_PAYPAL_EMAIL`, `ORIZEN_USDT_BEP20_ADDRESS`, `PAYOUT_WEBHOOK_SECRET`, `PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_SANDBOX`, `PORT`, `STRIPE_SECRET_KEY`, `WEB3_TREASURY_RPC_URL`, `WEB3_TREASURY_SIGNER_KEY`, `WEB3_USDC_CONTRACT_ADDRESS`

---

## 4. Synthetic & Anonymized Sample Exports (Zero Real PII or Bank Details)

Full machine-readable files are included inside the ZIP under `samples/`:
- `samples/synthetic_provider_statements.csv`
- `samples/synthetic_provider_statements.json`
- `samples/synthetic_internal_ledger.json`
- `samples/reconciliation_cases_readme.md`

Includes test rows covering `MATCHED`, `DUPLICATE_STATEMENT`, `AMOUNT_MISMATCH`, `ARITHMETIC_MISMATCH`, `UNRECORDED_SETTLED_REVENUE`, and `UNSETTLED_EXTERNAL`.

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
| `marketplace_10_streams` | Implemented (Catalog + Server-Priced Orders + Founder Confirm) | Manual confirmation | Order ref + QR/license receipt | USD (integer cents) |
| `PayPal` (`paypal_direct`) | Implemented (Queue + Optional REST API v1) | Sandbox (`PAYPAL_SANDBOX=true`) & Live via env keys | `liveBatchId` (`payout_batch_id`) or `Ledger Reconciled` | USD |
| `Stripe Connect` (`stripe_commerce`) | **Planned / Disabled** (Checks env readiness only) | Not implemented | None yet | USD (cents) |
| `USDT BEP-20` / `Base USDC` (`web3_usdc_bep20`) | **Planned / Manual Queue Only** | Validates `0x` address format; no RPC signer | Manual external tx hash note only | USD cents tracking BNB Chain USDT / Base USDC |
| `CIBC Bank EFT` / `Manual Wire` | **Manual Queue Only** | No bank API/ACH integration | External bank wire/EFT receipt + `Ledger Reconciled` | USD (cents) |

---

## 6. Rights, Attribution, Governance & Existing Approved Split Policy

- **Proposed Pilot Attribution:** Joint read-only reconciliation between **BezzlePulse Global × BezzlePulse** and **ARU 777 / Trapaneur** under Ref `OG-BP-20261227-01`.
- **Merchant / Publisher Entity Name:** `BezzlePulse Global / BEZZLE BEZZLE ENT.` (Saint Thomas, Jamaica; Founder Credit: Joel Samuel Oakley / "Bishmeezy Bezzle Bezzle").
- **Authorized Finance Roles:**
  - **Founder / Admin:** Verified admin via `ORIZEN_FOUNDER_API_KEY` or verified Firebase founder account / `/admins/{uid}` (full read/ingest/settle/reconcile/export).
  - **Authorized Producer:** Upload-scoped role via `/producerConfig/djfreshair` (no treasury/payout access).
  - **Signed-In Explorer / Co-Op Partner:** Release submission, partner co-op claiming, personal Firestore logs, and queued payout intake requests only.
  - **Read-Only Pilot Reviewer:** Offline reconciliation of exported statements and anonymized ledger records only.
- **Code-Defined Split Policies:**
  - **Treasury / Community Pool Default:** 50% Founder Treasury / 50% Community Pool (`0–90%` configurable per `/ingest` call).
  - **Publishing / Mechanical (`pro_performance`, `mlc_mechanical`):** 50% Writer / 50% Publisher waterfall.
  - **Statutory Neighbouring Rights (`soundexchange_nr`):** 50% Master Owner / 45% Featured Artist / 5% Non-Featured Session Pool.
  - **Catalog & Co-Op Distribution (`clearinghouse.ts`):** Work-specific sheets (`40/20/40`, `50/50`, `50/25/25`) and Co-Op submissions (default 15% Community Pool, 5–30% claiming partner split).
