/**
 * ============================================================================
 * Orize'n Global — Monetization, Clearinghouse & Multi-Rail Payout Backend
 * ----------------------------------------------------------------------------
 * Organization             : Orize'n Global / BEZZLE BEZZLE ENT.
 * Founder & Creator Credit : Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")
 * Origin                   : Saint Thomas, Jamaica
 * Founder Contact          : uglyhead777@gmail.com
 * Ownership & Rights       : © Orize'n Global · Created for Joel Samuel Oakley
 * ============================================================================
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';

export const ORIZEN_MONETIZATION_CREDITS = {
  platform: "Orize'n Global",
  label: 'BEZZLE BEZZLE ENT.',
  ecosystem: 'Orize’n Global × BezzlePulse',
  creatorName: 'Joel Samuel Oakley',
  creatorAlias: 'Bishmeezy Bezzle Bezzle',
  creatorRole: 'Founder, Creator & Executive Producer',
  founderEmail: 'uglyhead777@gmail.com',
  location: 'Saint Thomas, Jamaica',
  adsensePublisherId: 'ca-pub-8228982942202142',
  copyright: `© ${new Date().getFullYear()} Orize'n Global & BEZZLE BEZZLE ENT. — Credited to Joel Samuel Oakley (Bishmeezy Bezzle Bezzle). All rights reserved.`,
} as const;

const FOUNDER_EMAILS = new Set([
  'uglyhead777@gmail.com',
  'breedd520n@gmail.com',
]);

const DATA_DIR = path.resolve(process.cwd(), '.data');
const ORIZEN_LEDGER_FILE = path.resolve(DATA_DIR, 'orizen-monetization-ledger.json');

export type OrizenRevenueStream =
  | 'adsense_adx'
  | 'youtube_content_id'
  | 'dsp_streaming'
  | 'soundexchange_nr'
  | 'mlc_mechanical'
  | 'pro_performance'
  | 'stripe_commerce'
  | 'paypal_direct'
  | 'web3_usdc_bep20'
  | 'brand_sponsorship';

export type OrizenPayoutRail =
  | 'PayPal'
  | 'USDT BEP-20'
  | 'CIBC Bank EFT'
  | 'Stripe Connect'
  | 'Base USDC'
  | 'Manual Wire';

export interface OrizenLedgerEntry {
  seq: number;
  id: string;
  idempotencyKey: string;
  timestampIso: string;
  stream: OrizenRevenueStream;
  eventType: 'REVENUE_INFLOW' | 'ROYALTY_WATERFALL' | 'PAYOUT_SETTLEMENT';
  description: string;
  grossCents: number;
  gatewayFeeCents: number;
  netCents: number;
  founderTreasuryCents: number;
  communityPoolDeltaCents: number;
  writerRoyaltyCents: number;
  publisherRoyaltyCents: number;
  railStatus: 'Live Rail Settled' | 'Queued Manual Review' | 'Ledger Reconciled';
  attributedTo: string;
  prevHash: string;
  entryHash: string;
}

export interface OrizenPayoutRequest {
  id: string;
  requestRef: string;
  createdAtIso: string;
  recipientLabel: string;
  destination: string;
  rail: OrizenPayoutRail;
  amountCents: number;
  source: string;
  status: 'Queued' | 'Settled' | 'Rejected';
  liveBatchId?: string;
  settledAtIso?: string;
}

export interface OrizenMonetizationState {
  version: number;
  credits: typeof ORIZEN_MONETIZATION_CREDITS;
  splitPolicy: {
    founderTreasuryPct: number;
    communityPoolPct: number;
  };
  destinations: {
    paypalEmail: string;
    usdtBep20Address: string;
    cibcAccountNumber: string;
  };
  totalGrossInflowCents: number;
  founderTreasuryCents: number;
  communityPoolAvailableCents: number;
  totalDisbursedCents: number;
  writerPayableCents: number;
  publisherPayableCents: number;
  payoutRequests: OrizenPayoutRequest[];
  ledger: OrizenLedgerEntry[];
  processedIdempotencyKeys: string[];
  updatedAtIso: string;
}

interface VerifiedFounderContext {
  authMethod: 'firebase_id_token' | 'founder_api_key';
  identity: string;
}

const VALID_STREAMS = new Set<OrizenRevenueStream>([
  'adsense_adx',
  'youtube_content_id',
  'dsp_streaming',
  'soundexchange_nr',
  'mlc_mechanical',
  'pro_performance',
  'stripe_commerce',
  'paypal_direct',
  'web3_usdc_bep20',
  'brand_sponsorship',
]);

const VALID_RAILS = new Set<OrizenPayoutRail>([
  'PayPal',
  'USDT BEP-20',
  'CIBC Bank EFT',
  'Stripe Connect',
  'Base USDC',
  'Manual Wire',
]);

function ensureSafeStoragePath(targetPath: string): void {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Unsafe storage path blocked');
  }
}

function timingSafeSecretMatch(provided: string, expected: string): boolean {
  if (!provided || !expected) return false;
  const a = crypto.createHash('sha256').update(provided).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

function loadFirebaseApiKey(): string {
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(cfgPath)) {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf-8')) as { apiKey?: string };
      if (parsed.apiKey) return String(parsed.apiKey);
    }
  } catch {
    // Ignore missing config when running standalone outside Firebase workspace
  }
  return String(process.env.FIREBASE_WEB_API_KEY || '').trim();
}

async function verifyFounderRequest(req: express.Request): Promise<VerifiedFounderContext | null> {
  const expectedKey = String(process.env.ORIZEN_FOUNDER_API_KEY || '').trim();
  const headerKey = String(req.headers['x-orizen-founder-key'] || '').trim();
  const authHeader = String(req.headers.authorization || '').trim();
  const bearerToken = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';

  if (expectedKey && headerKey && timingSafeSecretMatch(headerKey, expectedKey)) {
    return { authMethod: 'founder_api_key', identity: ORIZEN_MONETIZATION_CREDITS.founderEmail };
  }

  if (expectedKey && bearerToken && timingSafeSecretMatch(bearerToken, expectedKey)) {
    return { authMethod: 'founder_api_key', identity: ORIZEN_MONETIZATION_CREDITS.founderEmail };
  }

  if (!bearerToken || bearerToken.length > 4096) return null;
  const firebaseApiKey = loadFirebaseApiKey();
  if (!firebaseApiKey) return null;

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(firebaseApiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken: bearerToken }),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return null;
    const payload = (await res.json()) as {
      users?: Array<{ localId?: string; email?: string; emailVerified?: boolean }>;
    };
    const user = payload.users?.[0];
    if (!user?.localId || !user.email || !user.emailVerified) return null;
    const email = user.email.trim().toLowerCase();
    if (!FOUNDER_EMAILS.has(email)) return null;
    return { authMethod: 'firebase_id_token', identity: email };
  } catch {
    return null;
  }
}

function computeLedgerHash(entry: Omit<OrizenLedgerEntry, 'entryHash'>): string {
  const canonical = JSON.stringify({
    seq: entry.seq,
    id: entry.id,
    idempotencyKey: entry.idempotencyKey,
    timestampIso: entry.timestampIso,
    stream: entry.stream,
    eventType: entry.eventType,
    grossCents: entry.grossCents,
    netCents: entry.netCents,
    founderTreasuryCents: entry.founderTreasuryCents,
    communityPoolDeltaCents: entry.communityPoolDeltaCents,
    prevHash: entry.prevHash,
  });
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

export function verifyOrizenLedgerIntegrity(ledger: OrizenLedgerEntry[]): {
  valid: boolean;
  checkedEntries: number;
  brokenAtSeq?: number;
} {
  let expectedPrev = '0'.repeat(64);
  for (const entry of ledger) {
    if (entry.prevHash !== expectedPrev) {
      return { valid: false, checkedEntries: ledger.length, brokenAtSeq: entry.seq };
    }
    const { entryHash, ...rest } = entry;
    if (entryHash !== computeLedgerHash(rest)) {
      return { valid: false, checkedEntries: ledger.length, brokenAtSeq: entry.seq };
    }
    expectedPrev = entryHash;
  }
  return { valid: true, checkedEntries: ledger.length };
}

function createInitialOrizenState(): OrizenMonetizationState {
  const nowIso = new Date().toISOString();
  const genesisBase: Omit<OrizenLedgerEntry, 'entryHash'> = {
    seq: 1,
    id: 'orizen_genesis_0001',
    idempotencyKey: 'orizen-global-monetization-genesis-v1',
    timestampIso: nowIso,
    stream: 'adsense_adx',
    eventType: 'REVENUE_INFLOW',
    description:
      "Initialized Orize'n Global SHA-256 Monetization Ledger · Credited to Joel Samuel Oakley (Bishmeezy Bezzle Bezzle)",
    grossCents: 0,
    gatewayFeeCents: 0,
    netCents: 0,
    founderTreasuryCents: 0,
    communityPoolDeltaCents: 0,
    writerRoyaltyCents: 0,
    publisherRoyaltyCents: 0,
    railStatus: 'Ledger Reconciled',
    attributedTo: `${ORIZEN_MONETIZATION_CREDITS.creatorName} (${ORIZEN_MONETIZATION_CREDITS.platform})`,
    prevHash: '0'.repeat(64),
  };

  return {
    version: 1,
    credits: ORIZEN_MONETIZATION_CREDITS,
    splitPolicy: {
      founderTreasuryPct: 50,
      communityPoolPct: 50,
    },
    destinations: {
      paypalEmail: String(process.env.ORIZEN_PAYPAL_EMAIL || 'bottletorch@yahoo.com').trim(),
      usdtBep20Address: String(
        process.env.ORIZEN_USDT_BEP20_ADDRESS || '0x1be1F6Cb57a9d6DA8a616A6680F6386f45E15746',
      ).trim(),
      cibcAccountNumber: String(process.env.ORIZEN_CIBC_ACCOUNT || '1002409159').trim(),
    },
    totalGrossInflowCents: 0,
    founderTreasuryCents: 0,
    communityPoolAvailableCents: 0,
    totalDisbursedCents: 0,
    writerPayableCents: 0,
    publisherPayableCents: 0,
    payoutRequests: [],
    ledger: [
      {
        ...genesisBase,
        entryHash: computeLedgerHash(genesisBase),
      },
    ],
    processedIdempotencyKeys: [genesisBase.idempotencyKey],
    updatedAtIso: nowIso,
  };
}

function loadOrizenState(): OrizenMonetizationState {
  try {
    ensureSafeStoragePath(ORIZEN_LEDGER_FILE);
    if (fs.existsSync(ORIZEN_LEDGER_FILE)) {
      const parsed = JSON.parse(
        fs.readFileSync(ORIZEN_LEDGER_FILE, 'utf-8'),
      ) as OrizenMonetizationState;
      if (parsed && typeof parsed.version === 'number' && Array.isArray(parsed.ledger)) {
        return {
          ...parsed,
          credits: ORIZEN_MONETIZATION_CREDITS,
        };
      }
    }
  } catch {
    // Re-initialize cleanly if file is absent or unreadable
  }
  const initial = createInitialOrizenState();
  saveOrizenState(initial);
  return initial;
}

function saveOrizenState(state: OrizenMonetizationState): void {
  ensureSafeStoragePath(ORIZEN_LEDGER_FILE);
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = path.resolve(DATA_DIR, `orizen-monetization.${process.pid}.tmp`);
  ensureSafeStoragePath(tmpFile);
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmpFile, ORIZEN_LEDGER_FILE);
}

function appendOrizenLedgerEntry(
  state: OrizenMonetizationState,
  input: Omit<OrizenLedgerEntry, 'seq' | 'id' | 'timestampIso' | 'prevHash' | 'entryHash'>,
): { duplicate: boolean; entry: OrizenLedgerEntry } {
  const existing = state.ledger.find((e) => e.idempotencyKey === input.idempotencyKey);
  if (existing) {
    return { duplicate: true, entry: existing };
  }

  const prevEntry = state.ledger[state.ledger.length - 1];
  const seq = (prevEntry?.seq || 0) + 1;
  const prevHash = prevEntry ? prevEntry.entryHash : '0'.repeat(64);
  const nowIso = new Date().toISOString();

  const base: Omit<OrizenLedgerEntry, 'entryHash'> = {
    seq,
    id: `orizen_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`,
    timestampIso: nowIso,
    prevHash,
    ...input,
    description: input.description.slice(0, 240),
  };

  const entry: OrizenLedgerEntry = {
    ...base,
    entryHash: computeLedgerHash(base),
  };

  state.ledger.push(entry);
  state.processedIdempotencyKeys.push(input.idempotencyKey);
  if (state.processedIdempotencyKeys.length > 1000) {
    state.processedIdempotencyKeys = state.processedIdempotencyKeys.slice(-500);
  }
  state.updatedAtIso = nowIso;
  return { duplicate: false, entry };
}

function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

function maskAccountTail(value: string): string {
  const clean = value.trim();
  if (clean.length <= 4) return '****';
  return `${'*'.repeat(Math.max(4, clean.length - 4))}${clean.slice(-4)}`;
}

function getRailReadiness() {
  const hasStripe = Boolean(process.env.STRIPE_SECRET_KEY);
  const hasPaypalApi = Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
  const hasWeb3Treasury = Boolean(
    process.env.WEB3_TREASURY_RPC_URL &&
      process.env.WEB3_TREASURY_SIGNER_KEY &&
      process.env.WEB3_USDC_CONTRACT_ADDRESS,
  );
  return {
    stripeLiveApi: hasStripe,
    paypalLiveApi: hasPaypalApi,
    web3LiveTreasury: hasWeb3Treasury,
    liveAutoDisbursementReady: hasStripe || hasPaypalApi || hasWeb3Treasury,
    adsensePublisherActive: true,
  };
}

export function registerOrizenMonetizationRoutes(app: express.Express): void {
  const attachCreditHeaders: express.RequestHandler = (_req, res, next) => {
    res.setHeader('X-Orizen-Organization', "Orize'n Global / BEZZLE BEZZLE ENT.");
    res.setHeader(
      'X-Orizen-Creator-Credit',
      'Joel Samuel Oakley (Bishmeezy Bezzle Bezzle) - Founder',
    );
    next();
  };

  const requireFounder: express.RequestHandler = async (req, res, next) => {
    const verified = await verifyFounderRequest(req);
    if (!verified) {
      res.status(401).json({
        ok: false,
        error:
          'Founder authorization required. Sign in as verified founder or supply X-Orizen-Founder-Key.',
      });
      return;
    }
    (req as express.Request & { orizenFounder?: VerifiedFounderContext }).orizenFounder = verified;
    next();
  };

  // Public creator attribution & ownership credit endpoint
  app.get('/api/orizen/credits', attachCreditHeaders, (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
    });
  });

  // Public monetization status & rail readiness (never exposes private account numbers or internal balances)
  app.get('/api/orizen/monetization/status', attachCreditHeaders, (_req, res) => {
    const state = loadOrizenState();
    const rails = getRailReadiness();
    const integrity = verifyOrizenLedgerIntegrity(state.ledger);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      splitPolicy: state.splitPolicy,
      rails,
      settlementMode: rails.liveAutoDisbursementReady
        ? 'Live API Rail Connected'
        : 'Manual Review Queue (Configure gateway keys in server secrets for automated cash/on-chain payouts)',
      configuredReceiversSummary: {
        paypalEmail: state.destinations.paypalEmail,
        usdtBep20Address: state.destinations.usdtBep20Address,
        cibcAccountMasked: maskAccountTail(state.destinations.cibcAccountNumber),
        adsensePublisherId: ORIZEN_MONETIZATION_CREDITS.adsensePublisherId,
      },
      ledgerIntegrity: integrity,
      timestamp: new Date().toISOString(),
    });
  });

  // Public/User payout request intake (validated & queued safely; no automatic payout without live rail + founder approval)
  app.post('/api/orizen/monetization/payouts/request', attachCreditHeaders, (req, res) => {
    const body = (req.body || {}) as {
      amountUsd?: number | string;
      rail?: OrizenPayoutRail;
      destination?: string;
      recipientLabel?: string;
      source?: string;
    };

    const amountUsd = Number(body.amountUsd);
    if (!Number.isFinite(amountUsd) || amountUsd < 0.25 || amountUsd > 10_000) {
      res.status(400).json({
        ok: false,
        error: 'Payout amount must be between $0.25 and $10,000.00 USD.',
      });
      return;
    }

    const rail = body.rail && VALID_RAILS.has(body.rail) ? body.rail : 'PayPal';
    const destination = String(body.destination || '').trim().slice(0, 140);
    if (!destination || destination.length < 4) {
      res.status(400).json({
        ok: false,
        error: 'A valid payout destination (email, BEP-20/Base address, or bank handle) is required.',
      });
      return;
    }

    if (
      (rail === 'USDT BEP-20' || rail === 'Base USDC') &&
      !/^0x[a-fA-F0-9]{40}$/.test(destination)
    ) {
      res.status(400).json({
        ok: false,
        error: 'EVM wallet destination must be a valid 42-character 0x address.',
      });
      return;
    }

    const amountCents = Math.round(amountUsd * 100);
    const state = loadOrizenState();
    const requestRef = `orz_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;
    const createdAtIso = new Date().toISOString();

    const record: OrizenPayoutRequest = {
      id: `req_${crypto.randomUUID()}`,
      requestRef,
      createdAtIso,
      recipientLabel: String(body.recipientLabel || 'Orize’n Creator').trim().slice(0, 80),
      destination,
      rail,
      amountCents,
      source: String(body.source || "Orize'n Global Rewards").trim().slice(0, 80),
      status: 'Queued',
    };

    state.payoutRequests.unshift(record);
    if (state.payoutRequests.length > 500) {
      state.payoutRequests = state.payoutRequests.slice(0, 500);
    }
    state.updatedAtIso = createdAtIso;
    saveOrizenState(state);

    res.status(201).json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      request: {
        ...record,
        amountUsd: Number((amountCents / 100).toFixed(2)),
      },
      message: `Payout request ${requestRef} for $${(amountCents / 100).toFixed(2)} USD via ${rail} queued for Orize'n Global owner review.`,
    });
  });

  // Founder-only: inspect full treasury balances, payout queue, and SHA-256 ledger
  app.get('/api/orizen/monetization/ledger', attachCreditHeaders, requireFounder, (_req, res) => {
    const state = loadOrizenState();
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      rails: getRailReadiness(),
      integrity: verifyOrizenLedgerIntegrity(state.ledger),
      summaryUsd: {
        totalGrossInflow: Number((state.totalGrossInflowCents / 100).toFixed(2)),
        founderTreasury: Number((state.founderTreasuryCents / 100).toFixed(2)),
        communityPoolAvailable: Number((state.communityPoolAvailableCents / 100).toFixed(2)),
        totalDisbursed: Number((state.totalDisbursedCents / 100).toFixed(2)),
        writerPayable: Number((state.writerPayableCents / 100).toFixed(2)),
        publisherPayable: Number((state.publisherPayableCents / 100).toFixed(2)),
      },
      destinations: state.destinations,
      payoutRequests: state.payoutRequests.slice(0, 100),
      recentLedger: [...state.ledger].reverse().slice(0, 100),
    });
  });

  // Founder-only: record verified revenue inflow & execute automated integer-cents waterfall split
  app.post('/api/orizen/monetization/ingest', attachCreditHeaders, requireFounder, (req, res) => {
    const body = (req.body || {}) as {
      stream?: OrizenRevenueStream;
      amountUsd?: number | string;
      gatewayFeeUsd?: number | string;
      communitySplitPct?: number | string;
      description?: string;
      idempotencyKey?: string;
    };

    const amountUsd = Number(body.amountUsd);
    if (!Number.isFinite(amountUsd) || amountUsd <= 0 || amountUsd > 1_000_000) {
      res.status(400).json({
        ok: false,
        error: 'Enter a valid USD inflow between $0.01 and $1,000,000.00.',
      });
      return;
    }

    const stream: OrizenRevenueStream =
      body.stream && VALID_STREAMS.has(body.stream) ? body.stream : 'adsense_adx';

    const grossCents = Math.round(amountUsd * 100);
    const feeUsdRaw = Number(body.gatewayFeeUsd || 0);
    const gatewayFeeCents =
      Number.isFinite(feeUsdRaw) && feeUsdRaw >= 0
        ? Math.min(grossCents, Math.round(feeUsdRaw * 100))
        : 0;
    const netCents = grossCents - gatewayFeeCents;

    const splitPctRaw = Number(body.communitySplitPct ?? 50);
    const communityPct = Number.isFinite(splitPctRaw)
      ? Math.min(90, Math.max(0, Math.round(splitPctRaw)))
      : 50;

    let writerRoyaltyCents = 0;
    let publisherRoyaltyCents = 0;
    let communityPoolDeltaCents = 0;
    let founderTreasuryCents = 0;

    if (stream === 'pro_performance' || stream === 'mlc_mechanical') {
      writerRoyaltyCents = Math.floor(netCents / 2);
      publisherRoyaltyCents = netCents - writerRoyaltyCents;
      communityPoolDeltaCents = Math.round((netCents * communityPct) / 100);
      founderTreasuryCents = netCents - communityPoolDeltaCents;
    } else if (stream === 'soundexchange_nr') {
      const masterCents = Math.round(netCents * 0.5);
      const featuredCents = Math.round(netCents * 0.45);
      const sessionCents = netCents - masterCents - featuredCents;
      writerRoyaltyCents = featuredCents + sessionCents;
      publisherRoyaltyCents = masterCents;
      communityPoolDeltaCents = Math.round((netCents * communityPct) / 100);
      founderTreasuryCents = netCents - communityPoolDeltaCents;
    } else {
      communityPoolDeltaCents = Math.round((netCents * communityPct) / 100);
      founderTreasuryCents = netCents - communityPoolDeltaCents;
    }

    const idempotencyKey =
      String(body.idempotencyKey || '').trim().slice(0, 100) ||
      `orizen_${stream}_${grossCents}_${Date.now()}`;

    const state = loadOrizenState();
    const { duplicate, entry } = appendOrizenLedgerEntry(state, {
      idempotencyKey,
      stream,
      eventType: 'REVENUE_INFLOW',
      description:
        String(body.description || '').trim() ||
        `Orize'n Global inflow $${(netCents / 100).toFixed(2)} via ${stream} (${100 - communityPct}% Founder / ${communityPct}% Community)`,
      grossCents,
      gatewayFeeCents,
      netCents,
      founderTreasuryCents,
      communityPoolDeltaCents,
      writerRoyaltyCents,
      publisherRoyaltyCents,
      railStatus: 'Ledger Reconciled',
      attributedTo: `${ORIZEN_MONETIZATION_CREDITS.creatorName} (${ORIZEN_MONETIZATION_CREDITS.platform})`,
    });

    if (!duplicate) {
      state.totalGrossInflowCents += grossCents;
      state.founderTreasuryCents += founderTreasuryCents;
      state.communityPoolAvailableCents += communityPoolDeltaCents;
      state.writerPayableCents += writerRoyaltyCents;
      state.publisherPayableCents += publisherRoyaltyCents;
      saveOrizenState(state);
    }

    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      duplicate,
      entry,
      integrity: verifyOrizenLedgerIntegrity(state.ledger),
    });
  });

  // Founder-only: settle a queued payout with zero-overdraw enforcement & optional live PayPal Payouts API
  app.post('/api/orizen/monetization/payouts/settle', attachCreditHeaders, requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      requestId?: string;
      amountUsd?: number | string;
      destination?: string;
      rail?: OrizenPayoutRail;
    };

    const requestId = String(body.requestId || '').trim().slice(0, 100);
    const amountUsd = Number(body.amountUsd);
    const destination = String(body.destination || '').trim().slice(0, 140);
    const rail = body.rail && VALID_RAILS.has(body.rail) ? body.rail : 'PayPal';

    if (!requestId || !Number.isFinite(amountUsd) || amountUsd <= 0 || !destination) {
      res.status(400).json({
        ok: false,
        error: 'requestId, positive amountUsd, and destination are required.',
      });
      return;
    }

    const payoutCents = Math.round(amountUsd * 100);
    const state = loadOrizenState();
    const idemKey = `orizen_settle_${requestId}`;
    if (state.processedIdempotencyKeys.includes(idemKey)) {
      res.json({
        ok: true,
        duplicate: true,
        message: 'Payout already settled in Orize’n Global ledger.',
      });
      return;
    }

    if (state.communityPoolAvailableCents < payoutCents) {
      res.status(409).json({
        ok: false,
        error: `Insufficient funded Community Pool ($${(state.communityPoolAvailableCents / 100).toFixed(2)} available, $${(payoutCents / 100).toFixed(2)} requested).`,
      });
      return;
    }

    let liveBatchId = '';
    let railStatus: OrizenLedgerEntry['railStatus'] = 'Ledger Reconciled';

    const ppClient = String(process.env.PAYPAL_CLIENT_ID || '').trim();
    const ppSecret = String(process.env.PAYPAL_CLIENT_SECRET || '').trim();
    if (rail === 'PayPal' && ppClient && ppSecret && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(destination)) {
      try {
        const ppBase =
          process.env.PAYPAL_SANDBOX === 'true'
            ? 'https://api-m.sandbox.paypal.com'
            : 'https://api-m.paypal.com';
        const basicAuth = Buffer.from(`${ppClient}:${ppSecret}`).toString('base64');
        const tokenRes = await fetch(`${ppBase}/v1/oauth2/token`, {
          method: 'POST',
          headers: {
            Authorization: `Basic ${basicAuth}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: 'grant_type=client_credentials',
          signal: AbortSignal.timeout(8000),
        });
        if (tokenRes.ok) {
          const tokenData = (await tokenRes.json()) as { access_token?: string };
          if (tokenData.access_token) {
            const payoutRes = await fetch(`${ppBase}/v1/payments/payouts`, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${tokenData.access_token}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                sender_batch_header: {
                  sender_batch_id: `orizen_${requestId.slice(0, 24)}_${Date.now()}`,
                  email_subject: "Orize'n Global Royalty & Creator Payout",
                  email_message:
                    "You received a payout from Orize'n Global (Founder: Joel Samuel Oakley).",
                },
                items: [
                  {
                    recipient_type: 'EMAIL',
                    amount: { value: (payoutCents / 100).toFixed(2), currency: 'USD' },
                    note: `Orize'n Global settlement (${state.destinations.paypalEmail})`,
                    sender_item_id: requestId.slice(0, 60),
                    receiver: destination,
                  },
                ],
              }),
              signal: AbortSignal.timeout(10000),
            });
            if (payoutRes.ok) {
              const ppJson = (await payoutRes.json()) as {
                batch_header?: { payout_batch_id?: string };
              };
              liveBatchId = ppJson.batch_header?.payout_batch_id || '';
              if (liveBatchId) railStatus = 'Live Rail Settled';
            }
          }
        }
      } catch {
        // Safely fall back to reconciled ledger settlement without crashing
      }
    }

    const { entry } = appendOrizenLedgerEntry(state, {
      idempotencyKey: idemKey,
      stream: rail === 'PayPal' ? 'paypal_direct' : rail === 'Stripe Connect' ? 'stripe_commerce' : 'web3_usdc_bep20',
      eventType: 'PAYOUT_SETTLEMENT',
      description: liveBatchId
        ? `PayPal Live Batch ${liveBatchId} sent $${(payoutCents / 100).toFixed(2)} to ${destination}`
        : `Settled $${(payoutCents / 100).toFixed(2)} to ${destination} via ${rail}`,
      grossCents: payoutCents,
      gatewayFeeCents: 0,
      netCents: payoutCents,
      founderTreasuryCents: 0,
      communityPoolDeltaCents: -payoutCents,
      writerRoyaltyCents: 0,
      publisherRoyaltyCents: 0,
      railStatus,
      attributedTo: `${ORIZEN_MONETIZATION_CREDITS.creatorName} (${ORIZEN_MONETIZATION_CREDITS.platform})`,
    });

    state.communityPoolAvailableCents -= payoutCents;
    state.totalDisbursedCents += payoutCents;
    const queuedItem = state.payoutRequests.find(
      (r) => r.id === requestId || r.requestRef === requestId,
    );
    if (queuedItem) {
      queuedItem.status = 'Settled';
      queuedItem.settledAtIso = new Date().toISOString();
      if (liveBatchId) queuedItem.liveBatchId = liveBatchId;
    }
    saveOrizenState(state);

    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      liveBatchId: liveBatchId || undefined,
      entry,
      integrity: verifyOrizenLedgerIntegrity(state.ledger),
    });
  });

  // Founder-only: export formula-safe CSV audit trail for Orize'n Global accounting
  app.get('/api/orizen/monetization/ledger/export.csv', attachCreditHeaders, requireFounder, (_req, res) => {
    const state = loadOrizenState();
    const header = [
      'Seq',
      'TimestampISO',
      'Stream',
      'EventType',
      'GrossUSD',
      'GatewayFeeUSD',
      'NetUSD',
      'FounderTreasuryUSD',
      'CommunityPoolDeltaUSD',
      'RailStatus',
      'AttributedTo',
      'Description',
      'EntryHash',
    ].join(',');

    const rows = state.ledger.map((e) =>
      [
        e.seq,
        sanitizeCsvCell(e.timestampIso),
        sanitizeCsvCell(e.stream),
        sanitizeCsvCell(e.eventType),
        (e.grossCents / 100).toFixed(2),
        (e.gatewayFeeCents / 100).toFixed(2),
        (e.netCents / 100).toFixed(2),
        (e.founderTreasuryCents / 100).toFixed(2),
        (e.communityPoolDeltaCents / 100).toFixed(2),
        sanitizeCsvCell(e.railStatus),
        sanitizeCsvCell(e.attributedTo),
        sanitizeCsvCell(e.description),
        sanitizeCsvCell(e.entryHash),
      ].join(','),
    );

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="orizen_global_monetization_ledger.csv"');
    res.setHeader('Cache-Control', 'no-store');
    res.send([header, ...rows].join('\n'));
  });
}

/**
 * Standalone Express factory for running Orize'n Global's monetization backend independently.
 * Example standalone entry:
 *   import { createOrizenMonetizationApp } from './api/orizenMonetization.ts';
 *   createOrizenMonetizationApp().listen(process.env.PORT || 3000);
 */
export function createOrizenMonetizationApp(): express.Express {
  const app = express();
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });
  app.use(express.json({ limit: '512kb' }));
  app.get('/api/health', (_req, res) => {
    res.json({
      ok: true,
      service: "Orize'n Global Monetization Backend",
      founder: ORIZEN_MONETIZATION_CREDITS.creatorName,
      alias: ORIZEN_MONETIZATION_CREDITS.creatorAlias,
    });
  });
  registerOrizenMonetizationRoutes(app);
  return app;
}
