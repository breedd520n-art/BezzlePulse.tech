/**
 * ============================================================================
 * Orize'n Global — Monetization, Clearinghouse, Reconciliation & Payout Backend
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
  platform: "Orize'n Global & BezzlePulse",
  label: 'BEZZLE BEZZLE ENT.',
  ecosystem: 'Orize’n Global × BezzlePulse',
  creatorName: 'Joel Samuel Oakley',
  creatorAlias: 'Bishmeezy Bezzle Bezzle',
  creatorRole: 'Founder, Creator & Executive Producer',
  founderEmail: 'uglyhead777@gmail.com',
  location: 'Saint Thomas, Jamaica',
  adsensePublisherId: 'ca-pub-8228982942202142',
  copyright: `© ${new Date().getFullYear()} Orize'n Global & BezzlePulse · BEZZLE BEZZLE ENT. — Credited to Joel Samuel Oakley (Bishmeezy Bezzle Bezzle). All rights reserved.`,
} as const;

export function getPublicOrizenCredits() {
  return {
    ...ORIZEN_MONETIZATION_CREDITS,
    founderEmail: maskPrivateDestination(ORIZEN_MONETIZATION_CREDITS.founderEmail),
  };
}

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
  externalRef?: string;
  hashVersion?: 1 | 2;
  prevHash: string;
  entryHash: string;
}

export interface OrizenPayoutRequest {
  id: string;
  requestRef: string;
  createdAtIso: string;
  recipientLabel: string;
  destination: string;
  destinationMasked?: string;
  destinationHash?: string;
  rail: OrizenPayoutRail;
  amountCents: number;
  source: string;
  status: 'Queued' | 'Processing' | 'Settled' | 'Rejected';
  liveBatchId?: string;
  settledAtIso?: string;
}

export interface ExternalStatementLineInput {
  externalId: string;
  statementDate: string;
  currency?: string;
  stream: OrizenRevenueStream;
  grossCents: number;
  feeCents: number;
  refundOrAdjustmentCents?: number;
  netCents: number;
  status: 'settled' | 'pending' | 'held' | 'disputed';
  evidenceRef?: string;
}

export type ReconciliationLineDisposition =
  | 'MATCHED'
  | 'MATCHED_AND_INGESTED'
  | 'DUPLICATE_STATEMENT'
  | 'AMOUNT_MISMATCH'
  | 'ARITHMETIC_MISMATCH'
  | 'UNRECORDED_SETTLED_REVENUE'
  | 'UNSETTLED_EXTERNAL';

export interface ReconciliationLineResult {
  externalId: string;
  statementDate: string;
  stream: OrizenRevenueStream;
  disposition: ReconciliationLineDisposition;
  externalNetCents: number;
  ledgerNetCents: number | null;
  deltaCents: number;
  matchedLedgerId?: string;
  matchedEntryHash?: string;
  evidenceRef?: string;
  note: string;
}

export interface ReconciliationBatchReport {
  batchId: string;
  provider: string;
  statementPeriod: string;
  reconciledAtIso: string;
  autoIngestVerified: boolean;
  totalLines: number;
  matchedCount: number;
  ingestedCount: number;
  duplicateCount: number;
  mismatchCount: number;
  unrecordedCount: number;
  unsettledCount: number;
  totalExternalNetCents: number;
  totalDeltaCents: number;
  ledgerIntegrityValid: boolean;
  results: ReconciliationLineResult[];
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
  reconciliationReports?: ReconciliationBatchReport[];
  reconciledExternalIds?: string[];
  ledger: OrizenLedgerEntry[];
  processedIdempotencyKeys: string[];
  updatedAtIso: string;
}

export interface LedgerVerificationResult {
  valid: boolean;
  persistedOnDisk: boolean;
  checkedEntries: number;
  headSeq: number;
  genesisHash: string;
  headHash: string;
  duplicatesDetected: string[];
  balanceAudit: {
    matchesLedgerSums: boolean;
    computedGrossCents: number;
    computedFounderTreasuryCents: number;
    computedCommunityPoolCents: number;
  };
  brokenAtSeq?: number;
  reason?: string;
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

/**
 * Serialized async mutex so concurrent HTTP/webhook writes never overwrite each other.
 */
let ledgerMutexTail: Promise<void> = Promise.resolve();

export async function withOrizenLedgerLock<T>(fn: () => Promise<T> | T): Promise<T> {
  const prev = ledgerMutexTail;
  let release!: () => void;
  ledgerMutexTail = new Promise<void>((resolve) => {
    release = resolve;
  });
  await prev;
  try {
    return await fn();
  } finally {
    release();
  }
}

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

export async function verifyFounderRequest(
  req: express.Request,
): Promise<VerifiedFounderContext | null> {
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

function computeLedgerHashV1(entry: Omit<OrizenLedgerEntry, 'entryHash'>): string {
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

function computeLedgerHashV2(entry: Omit<OrizenLedgerEntry, 'entryHash'>): string {
  const canonical = JSON.stringify({
    hashVersion: 2,
    seq: entry.seq,
    id: entry.id,
    idempotencyKey: entry.idempotencyKey,
    timestampIso: entry.timestampIso,
    stream: entry.stream,
    eventType: entry.eventType,
    description: entry.description,
    grossCents: entry.grossCents,
    gatewayFeeCents: entry.gatewayFeeCents,
    netCents: entry.netCents,
    founderTreasuryCents: entry.founderTreasuryCents,
    communityPoolDeltaCents: entry.communityPoolDeltaCents,
    writerRoyaltyCents: entry.writerRoyaltyCents,
    publisherRoyaltyCents: entry.publisherRoyaltyCents,
    railStatus: entry.railStatus,
    attributedTo: entry.attributedTo,
    externalRef: entry.externalRef || '',
    prevHash: entry.prevHash,
  });
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

export function verifyOrizenLedgerIntegrity(
  ledger: OrizenLedgerEntry[],
  state?: OrizenMonetizationState,
  persistedOnDisk = true,
): LedgerVerificationResult {
  if (!Array.isArray(ledger) || ledger.length === 0) {
    return {
      valid: false,
      persistedOnDisk,
      checkedEntries: 0,
      headSeq: 0,
      genesisHash: '',
      headHash: '',
      duplicatesDetected: [],
      balanceAudit: {
        matchesLedgerSums: false,
        computedGrossCents: 0,
        computedFounderTreasuryCents: 0,
        computedCommunityPoolCents: 0,
      },
      brokenAtSeq: 1,
      reason: 'Ledger has no genesis anchor',
    };
  }

  let expectedPrev = '0'.repeat(64);
  const seenKeys = new Set<string>();
  const duplicatesDetected: string[] = [];
  let computedGrossCents = 0;
  let computedFounderTreasuryCents = 0;
  let computedCommunityPoolCents = 0;

  for (let i = 0; i < ledger.length; i += 1) {
    const entry = ledger[i];
    const expectedSeq = i + 1;

    if (entry.seq !== expectedSeq) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        genesisHash: ledger[0]?.entryHash || '',
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderTreasuryCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `Sequence discontinuity at index ${i}: expected seq ${expectedSeq}, got ${entry.seq}`,
      };
    }

    if (entry.prevHash !== expectedPrev) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        genesisHash: ledger[0]?.entryHash || '',
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderTreasuryCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `Broken prevHash link at seq ${entry.seq}`,
      };
    }

    const { entryHash, ...rest } = entry;
    const expectedHash =
      entry.hashVersion === 2 ? computeLedgerHashV2(rest) : computeLedgerHashV1(rest);
    if (entryHash !== expectedHash) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        genesisHash: ledger[0]?.entryHash || '',
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderTreasuryCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `SHA-256 digest mismatch at seq ${entry.seq}`,
      };
    }

    if (seenKeys.has(entry.idempotencyKey)) {
      duplicatesDetected.push(entry.idempotencyKey);
    }
    seenKeys.add(entry.idempotencyKey);

    if (
      !Number.isInteger(entry.grossCents) ||
      !Number.isInteger(entry.gatewayFeeCents) ||
      !Number.isInteger(entry.netCents) ||
      entry.grossCents - entry.gatewayFeeCents !== entry.netCents
    ) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        genesisHash: ledger[0]?.entryHash || '',
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderTreasuryCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `Arithmetic net mismatch at seq ${entry.seq}`,
      };
    }

    if (
      (entry.eventType === 'REVENUE_INFLOW' || entry.eventType === 'ROYALTY_WATERFALL') &&
      entry.founderTreasuryCents + entry.communityPoolDeltaCents !== entry.netCents
    ) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        genesisHash: ledger[0]?.entryHash || '',
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderTreasuryCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `Split invariant mismatch at seq ${entry.seq}`,
      };
    }

    if (entry.eventType !== 'PAYOUT_SETTLEMENT') {
      computedGrossCents += entry.grossCents;
    }
    computedFounderTreasuryCents += entry.founderTreasuryCents;
    computedCommunityPoolCents += entry.communityPoolDeltaCents;
    expectedPrev = entryHash;
  }

  const matchesLedgerSums = state
    ? state.totalGrossInflowCents === computedGrossCents &&
      state.founderTreasuryCents === computedFounderTreasuryCents &&
      state.communityPoolAvailableCents === computedCommunityPoolCents
    : true;

  const valid = duplicatesDetected.length === 0 && matchesLedgerSums;

  return {
    valid,
    persistedOnDisk,
    checkedEntries: ledger.length,
    headSeq: ledger[ledger.length - 1].seq,
    genesisHash: ledger[0].entryHash,
    headHash: ledger[ledger.length - 1].entryHash,
    duplicatesDetected,
    balanceAudit: {
      matchesLedgerSums,
      computedGrossCents,
      computedFounderTreasuryCents,
      computedCommunityPoolCents,
    },
    ...(valid
      ? {}
      : {
          reason:
            duplicatesDetected.length > 0
              ? 'Duplicate idempotency keys present in chain'
              : 'State totals do not match verified ledger sums',
        }),
  };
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
    externalRef: '',
    hashVersion: 2,
    prevHash: '0'.repeat(64),
  };

  return {
    version: 2,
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
    reconciliationReports: [],
    reconciledExternalIds: [],
    ledger: [
      {
        ...genesisBase,
        entryHash: computeLedgerHashV2(genesisBase),
      },
    ],
    processedIdempotencyKeys: [genesisBase.idempotencyKey],
    updatedAtIso: nowIso,
  };
}

/**
 * Strictly READ-ONLY loader: never creates files or mutates disk state on GET endpoints.
 */
function readOrizenStateReadOnly(): { state: OrizenMonetizationState; persistedOnDisk: boolean } {
  try {
    ensureSafeStoragePath(ORIZEN_LEDGER_FILE);
    if (fs.existsSync(ORIZEN_LEDGER_FILE)) {
      const parsed = JSON.parse(
        fs.readFileSync(ORIZEN_LEDGER_FILE, 'utf-8'),
      ) as OrizenMonetizationState;
      if (parsed && typeof parsed.version === 'number' && Array.isArray(parsed.ledger)) {
        return {
          state: {
            ...parsed,
            credits: ORIZEN_MONETIZATION_CREDITS,
            reconciliationReports: parsed.reconciliationReports || [],
            reconciledExternalIds: parsed.reconciledExternalIds || [],
          },
          persistedOnDisk: true,
        };
      }
    }
  } catch {
    // Fall back safely to unpersisted in-memory snapshot
  }
  return {
    state: createInitialOrizenState(),
    persistedOnDisk: false,
  };
}

/**
 * Write-mode loader: ONLY called inside withOrizenLedgerLock during mutations.
 */
function loadOrizenStateForWrite(): OrizenMonetizationState {
  const { state, persistedOnDisk } = readOrizenStateReadOnly();
  if (!persistedOnDisk) {
    saveOrizenState(state);
  }
  return state;
}

function saveOrizenState(state: OrizenMonetizationState): void {
  ensureSafeStoragePath(ORIZEN_LEDGER_FILE);
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = path.resolve(
    DATA_DIR,
    `orizen-monetization.${process.pid}.${crypto.randomBytes(3).toString('hex')}.tmp`,
  );
  ensureSafeStoragePath(tmpFile);
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmpFile, ORIZEN_LEDGER_FILE);
}

function appendOrizenLedgerEntry(
  state: OrizenMonetizationState,
  input: Omit<
    OrizenLedgerEntry,
    'seq' | 'id' | 'timestampIso' | 'prevHash' | 'entryHash' | 'hashVersion'
  >,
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
    hashVersion: 2,
    ...input,
    externalRef: input.externalRef ? String(input.externalRef).slice(0, 120) : '',
    description: input.description.slice(0, 240),
  };

  const entry: OrizenLedgerEntry = {
    ...base,
    entryHash: computeLedgerHashV2(base),
  };

  state.ledger.push(entry);
  state.processedIdempotencyKeys.push(input.idempotencyKey);
  if (state.processedIdempotencyKeys.length > 2000) {
    state.processedIdempotencyKeys = state.processedIdempotencyKeys.slice(-1000);
  }
  state.updatedAtIso = nowIso;
  return { duplicate: false, entry };
}

function sanitizeCsvCell(value: unknown): string {
  const raw = String(value ?? '');
  const neutralized = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${neutralized.replace(/"/g, '""')}"`;
}

export function maskPrivateDestination(value: string): string {
  const clean = String(value || '').trim();
  if (!clean) return '****';
  if (clean.includes('@')) {
    const [local, domain] = clean.split('@');
    const localMasked = local.length <= 2 ? `${local[0] || '*'}*` : `${local.slice(0, 2)}***`;
    const domainParts = (domain || '').split('.');
    const d0 = domainParts[0] || '';
    const dMasked = d0.length <= 2 ? `${d0[0] || '*'}*` : `${d0.slice(0, 2)}***`;
    const tld = domainParts.slice(1).join('.');
    return `${localMasked}@${dMasked}${tld ? `.${tld}` : ''}`;
  }
  if (/^0x[a-fA-F0-9]{10,}$/.test(clean)) {
    return `${clean.slice(0, 6)}...${clean.slice(-4)}`;
  }
  if (clean.length <= 4) return '****';
  return `${'*'.repeat(Math.max(4, clean.length - 4))}${clean.slice(-4)}`;
}

function sanitizePayoutRequestForView(req: OrizenPayoutRequest) {
  const masked = req.destinationMasked || maskPrivateDestination(req.destination);
  const hash =
    req.destinationHash ||
    crypto.createHash('sha256').update(String(req.destination || '')).digest('hex').slice(0, 16);
  return {
    id: req.id,
    requestRef: req.requestRef,
    createdAtIso: req.createdAtIso,
    recipientLabel: req.recipientLabel,
    destinationMasked: masked,
    destinationHash: hash,
    rail: req.rail,
    amountCents: req.amountCents,
    source: req.source,
    status: req.status,
    liveBatchId: req.liveBatchId,
    settledAtIso: req.settledAtIso,
  };
}

function sanitizeConfiguredReceivers(state: OrizenMonetizationState) {
  return {
    paypalMasked: maskPrivateDestination(state.destinations.paypalEmail),
    usdtBep20Masked: maskPrivateDestination(state.destinations.usdtBep20Address),
    cibcAccountMasked: maskPrivateDestination(state.destinations.cibcAccountNumber),
    adsensePublisherId: ORIZEN_MONETIZATION_CREDITS.adsensePublisherId,
  };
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

function applyInflowToState(
  state: OrizenMonetizationState,
  params: {
    stream: OrizenRevenueStream;
    grossCents: number;
    gatewayFeeCents?: number;
    communitySplitPct?: number;
    idempotencyKey: string;
    description: string;
    externalRef?: string;
  },
): { duplicate: boolean; entry: OrizenLedgerEntry } {
  const grossCents = Math.max(0, Math.round(params.grossCents));
  const gatewayFeeCents = Math.min(
    grossCents,
    Math.max(0, Math.round(params.gatewayFeeCents || 0)),
  );
  const netCents = grossCents - gatewayFeeCents;
  const communityPct = Math.min(90, Math.max(0, Math.round(params.communitySplitPct ?? 50)));
  const stream: OrizenRevenueStream = VALID_STREAMS.has(params.stream)
    ? params.stream
    : 'stripe_commerce';

  let writerRoyaltyCents = 0;
  let publisherRoyaltyCents = 0;
  if (stream === 'pro_performance' || stream === 'mlc_mechanical') {
    writerRoyaltyCents = Math.floor(netCents / 2);
    publisherRoyaltyCents = netCents - writerRoyaltyCents;
  } else if (stream === 'soundexchange_nr') {
    const masterCents = Math.round(netCents * 0.5);
    const featuredCents = Math.round(netCents * 0.45);
    const sessionCents = netCents - masterCents - featuredCents;
    writerRoyaltyCents = featuredCents + sessionCents;
    publisherRoyaltyCents = masterCents;
  }

  const communityPoolDeltaCents = Math.round((netCents * communityPct) / 100);
  const founderTreasuryCents = netCents - communityPoolDeltaCents;

  const { duplicate, entry } = appendOrizenLedgerEntry(state, {
    idempotencyKey: params.idempotencyKey.slice(0, 120),
    stream,
    eventType: 'REVENUE_INFLOW',
    description: params.description.slice(0, 240),
    grossCents,
    gatewayFeeCents,
    netCents,
    founderTreasuryCents,
    communityPoolDeltaCents,
    writerRoyaltyCents,
    publisherRoyaltyCents,
    railStatus: 'Ledger Reconciled',
    attributedTo: `${ORIZEN_MONETIZATION_CREDITS.creatorName} (${ORIZEN_MONETIZATION_CREDITS.platform})`,
    externalRef: params.externalRef || '',
  });

  if (!duplicate) {
    state.totalGrossInflowCents += grossCents;
    state.founderTreasuryCents += founderTreasuryCents;
    state.communityPoolAvailableCents += communityPoolDeltaCents;
    state.writerPayableCents += writerRoyaltyCents;
    state.publisherPayableCents += publisherRoyaltyCents;
  }

  return { duplicate, entry };
}

type InflowListener = (entry: OrizenLedgerEntry) => void | Promise<void>;
let orizenInflowListener: InflowListener | null = null;

export function setOrizenInflowListener(listener: InflowListener | null): void {
  orizenInflowListener = listener;
}

export function getOrizenLedgerSnapshotReadOnly(): {
  persistedOnDisk: boolean;
  totalGrossInflowCents: number;
  totalFounderTreasuryCents: number;
  entries: OrizenLedgerEntry[];
} {
  const { state, persistedOnDisk } = readOrizenStateReadOnly();
  return {
    persistedOnDisk,
    totalGrossInflowCents: state.totalGrossInflowCents,
    totalFounderTreasuryCents: state.founderTreasuryCents,
    entries: [...state.ledger],
  };
}

export async function recordOrizenConfirmedInflow(params: {
  stream: OrizenRevenueStream;
  grossCents: number;
  gatewayFeeCents?: number;
  communitySplitPct?: number;
  idempotencyKey: string;
  description: string;
  externalRef?: string;
}): Promise<{
  duplicate: boolean;
  entry: OrizenLedgerEntry;
  integrity: LedgerVerificationResult;
}> {
  const result = await withOrizenLedgerLock(() => {
    const state = loadOrizenStateForWrite();
    const { duplicate, entry } = applyInflowToState(state, params);
    if (!duplicate) {
      saveOrizenState(state);
    }
    return {
      duplicate,
      entry,
      integrity: verifyOrizenLedgerIntegrity(state.ledger, state, true),
    };
  });

  if (!result.duplicate && orizenInflowListener) {
    void Promise.resolve(orizenInflowListener(result.entry)).catch(() => {
      // Keep primary inflow transaction successful even if downstream reserve hook logs an error
    });
  }
  return result;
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

  // Public creator attribution & ownership credit endpoint (strictly read-only)
  app.get('/api/orizen/credits', attachCreditHeaders, (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.json({
      ok: true,
      credits: getPublicOrizenCredits(),
    });
  });

  // Public monetization status & rail readiness — genuinely read-only & masked payout info
  app.get('/api/orizen/monetization/status', attachCreditHeaders, (_req, res) => {
    const { state, persistedOnDisk } = readOrizenStateReadOnly();
    const rails = getRailReadiness();
    const integrity = verifyOrizenLedgerIntegrity(state.ledger, state, persistedOnDisk);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      credits: getPublicOrizenCredits(),
      splitPolicy: state.splitPolicy,
      rails,
      settlementMode: rails.liveAutoDisbursementReady
        ? 'Live API Rail Connected'
        : 'Manual Review Queue (Configure gateway keys in server secrets for automated cash/on-chain payouts)',
      configuredReceiversSummary: sanitizeConfiguredReceivers(state),
      ledgerIntegrity: integrity,
      timestamp: new Date().toISOString(),
    });
  });

  // Public/User payout request intake — serialized lock + masked receipt response
  app.post('/api/orizen/monetization/payouts/request', attachCreditHeaders, async (req, res) => {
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
    const requestRef = `orz_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`;
    const createdAtIso = new Date().toISOString();
    const destinationMasked = maskPrivateDestination(destination);
    const destinationHash = crypto.createHash('sha256').update(destination).digest('hex').slice(0, 16);

    const record: OrizenPayoutRequest = {
      id: `req_${crypto.randomUUID()}`,
      requestRef,
      createdAtIso,
      recipientLabel: String(body.recipientLabel || 'Orize’n Creator').trim().slice(0, 80),
      destination,
      destinationMasked,
      destinationHash,
      rail,
      amountCents,
      source: String(body.source || "Orize'n Global Rewards").trim().slice(0, 80),
      status: 'Queued',
    };

    await withOrizenLedgerLock(() => {
      const state = loadOrizenStateForWrite();
      state.payoutRequests.unshift(record);
      if (state.payoutRequests.length > 500) {
        state.payoutRequests = state.payoutRequests.slice(0, 500);
      }
      state.updatedAtIso = createdAtIso;
      saveOrizenState(state);
    });

    res.status(201).json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      request: {
        ...sanitizePayoutRequestForView(record),
        amountUsd: Number((amountCents / 100).toFixed(2)),
      },
      message: `Payout request ${requestRef} for $${(amountCents / 100).toFixed(2)} USD via ${rail} (${destinationMasked}) queued for Orize'n Global owner review.`,
    });
  });

  // Founder-only: strictly READ-ONLY ledger inspection (no file creation on disk, masked payout PII, full chain audit)
  app.get('/api/orizen/monetization/ledger', attachCreditHeaders, requireFounder, (_req, res) => {
    const { state, persistedOnDisk } = readOrizenStateReadOnly();
    const integrity = verifyOrizenLedgerIntegrity(state.ledger, state, persistedOnDisk);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      persistedOnDisk,
      credits: ORIZEN_MONETIZATION_CREDITS,
      rails: getRailReadiness(),
      integrity,
      summaryUsd: {
        totalGrossInflow: Number((state.totalGrossInflowCents / 100).toFixed(2)),
        founderTreasury: Number((state.founderTreasuryCents / 100).toFixed(2)),
        communityPoolAvailable: Number((state.communityPoolAvailableCents / 100).toFixed(2)),
        totalDisbursed: Number((state.totalDisbursedCents / 100).toFixed(2)),
        writerPayable: Number((state.writerPayableCents / 100).toFixed(2)),
        publisherPayable: Number((state.publisherPayableCents / 100).toFixed(2)),
      },
      destinationsMasked: sanitizeConfiguredReceivers(state),
      payoutRequests: state.payoutRequests.slice(0, 100).map(sanitizePayoutRequestForView),
      recentLedger: [...state.ledger].reverse().slice(0, 100),
    });
  });

  // Founder-only: dedicated full transaction hash-chain verification endpoint (strictly read-only)
  app.get('/api/orizen/monetization/ledger/verify', attachCreditHeaders, requireFounder, (_req, res) => {
    const { state, persistedOnDisk } = readOrizenStateReadOnly();
    const integrity = verifyOrizenLedgerIntegrity(state.ledger, state, persistedOnDisk);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: integrity.valid,
      readOnly: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      integrity,
    });
  });

  // Founder-only: record verified revenue inflow under async write lock
  app.post('/api/orizen/monetization/ingest', attachCreditHeaders, requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      stream?: OrizenRevenueStream;
      amountUsd?: number | string;
      gatewayFeeUsd?: number | string;
      communitySplitPct?: number | string;
      description?: string;
      idempotencyKey?: string;
      externalRef?: string;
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
    const communitySplitPct = Number(body.communitySplitPct ?? 50);
    const idempotencyKey =
      String(body.idempotencyKey || '').trim().slice(0, 100) ||
      `orizen_${stream}_${grossCents}_${Date.now()}_${crypto.randomBytes(2).toString('hex')}`;

    const result = await recordOrizenConfirmedInflow({
      stream,
      grossCents,
      gatewayFeeCents,
      communitySplitPct,
      idempotencyKey,
      externalRef: String(body.externalRef || '').trim().slice(0, 120),
      description:
        String(body.description || '').trim() ||
        `Orize'n Global inflow $${((grossCents - gatewayFeeCents) / 100).toFixed(2)} via ${stream}`,
    });

    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      ...result,
    });
  });

  // Founder-only: settle a queued payout with two-phase serialized reservation (prevents race/double-spend)
  app.post('/api/orizen/monetization/payouts/settle', attachCreditHeaders, requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      requestId?: string;
      amountUsd?: number | string;
      destination?: string;
      rail?: OrizenPayoutRail;
    };

    const requestId = String(body.requestId || '').trim().slice(0, 100);
    const amountUsd = Number(body.amountUsd);
    const suppliedDest = String(body.destination || '').trim().slice(0, 140);
    const rail = body.rail && VALID_RAILS.has(body.rail) ? body.rail : 'PayPal';

    if (!requestId || !Number.isFinite(amountUsd) || amountUsd <= 0) {
      res.status(400).json({
        ok: false,
        error: 'requestId and positive amountUsd are required.',
      });
      return;
    }

    const payoutCents = Math.round(amountUsd * 100);
    const idemKey = `orizen_settle_${requestId}`;

    // Phase 1: Under lock, check idempotency, resolve internal destination, verify pool funds, and reserve balance
    const phase1 = await withOrizenLedgerLock(() => {
      const state = loadOrizenStateForWrite();
      if (state.processedIdempotencyKeys.includes(idemKey)) {
        return { status: 'duplicate' as const };
      }

      const queuedItem = state.payoutRequests.find(
        (r) => r.id === requestId || r.requestRef === requestId,
      );
      if (queuedItem && queuedItem.status === 'Processing') {
        return { status: 'processing' as const };
      }

      const resolvedDestination = queuedItem?.destination || suppliedDest;
      if (!resolvedDestination) {
        return { status: 'missing_dest' as const };
      }

      if (state.communityPoolAvailableCents < payoutCents) {
        return {
          status: 'insufficient' as const,
          available: state.communityPoolAvailableCents,
        };
      }

      // Reserve funds & lock request status atomically before outbound network IO
      state.communityPoolAvailableCents -= payoutCents;
      if (queuedItem) queuedItem.status = 'Processing';
      saveOrizenState(state);

      return {
        status: 'reserved' as const,
        resolvedDestination,
        paypalSenderEmail: state.destinations.paypalEmail,
      };
    });

    if (phase1.status === 'duplicate') {
      res.json({ ok: true, duplicate: true, message: 'Payout already settled in Orize’n Global ledger.' });
      return;
    }
    if (phase1.status === 'processing') {
      res.status(409).json({ ok: false, error: 'Payout is currently processing in another request.' });
      return;
    }
    if (phase1.status === 'missing_dest') {
      res.status(400).json({ ok: false, error: 'Payout destination not found for requestId.' });
      return;
    }
    if (phase1.status === 'insufficient') {
      res.status(409).json({
        ok: false,
        error: `Insufficient funded Community Pool ($${(phase1.available / 100).toFixed(2)} available, $${(payoutCents / 100).toFixed(2)} requested).`,
      });
      return;
    }

    // External payment rail dispatch (outside lock so mutex isn't blocked on slow network)
    let liveBatchId = '';
    let railStatus: OrizenLedgerEntry['railStatus'] = 'Ledger Reconciled';
    const destination = phase1.resolvedDestination;
    const maskedDest = maskPrivateDestination(destination);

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
                    note: `Orize'n Global settlement (${maskPrivateDestination(phase1.paypalSenderEmail)})`,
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
        // Safely fall back to reconciled ledger settlement without losing reservation
      }
    }

    // Phase 2: Under lock, finalize hash-chained ledger entry and mark payout settled
    const finalized = await withOrizenLedgerLock(() => {
      const state = loadOrizenStateForWrite();
      const { entry } = appendOrizenLedgerEntry(state, {
        idempotencyKey: idemKey,
        stream:
          rail === 'PayPal'
            ? 'paypal_direct'
            : rail === 'Stripe Connect'
              ? 'stripe_commerce'
              : 'web3_usdc_bep20',
        eventType: 'PAYOUT_SETTLEMENT',
        description: liveBatchId
          ? `PayPal Live Batch ${liveBatchId} sent $${(payoutCents / 100).toFixed(2)} to ${maskedDest}`
          : `Settled $${(payoutCents / 100).toFixed(2)} to ${maskedDest} via ${rail}`,
        grossCents: payoutCents,
        gatewayFeeCents: 0,
        netCents: payoutCents,
        founderTreasuryCents: 0,
        communityPoolDeltaCents: -payoutCents,
        writerRoyaltyCents: 0,
        publisherRoyaltyCents: 0,
        railStatus,
        attributedTo: `${ORIZEN_MONETIZATION_CREDITS.creatorName} (${ORIZEN_MONETIZATION_CREDITS.platform})`,
        externalRef: liveBatchId || requestId,
      });

      state.totalDisbursedCents += payoutCents;
      const queuedItem = state.payoutRequests.find(
        (r) => r.id === requestId || r.requestRef === requestId,
      );
      if (queuedItem) {
        queuedItem.status = 'Settled';
        queuedItem.settledAtIso = new Date().toISOString();
        queuedItem.destinationMasked = maskedDest;
        if (liveBatchId) queuedItem.liveBatchId = liveBatchId;
      }
      saveOrizenState(state);

      return {
        entry,
        integrity: verifyOrizenLedgerIntegrity(state.ledger, state, true),
      };
    });

    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      liveBatchId: liveBatchId || undefined,
      entry: finalized.entry,
      integrity: finalized.integrity,
    });
  });

  // Founder-only: Verified Revenue Statement Reconciliation Engine (ARUENGO × Orize'n Global)
  app.post('/api/orizen/reconciliation/statements', attachCreditHeaders, requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      provider?: string;
      statementPeriod?: string;
      autoIngestVerified?: boolean;
      lines?: ExternalStatementLineInput[];
    };

    const provider = String(body.provider || 'external_provider').trim().slice(0, 60);
    const statementPeriod = String(body.statementPeriod || new Date().toISOString().slice(0, 7))
      .trim()
      .slice(0, 40);
    const autoIngestVerified = Boolean(body.autoIngestVerified);
    const lines = Array.isArray(body.lines) ? body.lines.slice(0, 200) : [];

    if (lines.length === 0) {
      res.status(400).json({ ok: false, error: 'Provide at least one external statement line.' });
      return;
    }

    const report = await withOrizenLedgerLock(() => {
      const state = loadOrizenStateForWrite();
      const seenBatchExternalIds = new Set<string>();
      const reconciledSet = new Set(state.reconciledExternalIds || []);
      const results: ReconciliationLineResult[] = [];

      let matchedCount = 0;
      let ingestedCount = 0;
      let duplicateCount = 0;
      let mismatchCount = 0;
      let unrecordedCount = 0;
      let unsettledCount = 0;
      let totalExternalNetCents = 0;
      let totalDeltaCents = 0;

      for (const rawLine of lines) {
        const externalId = String(rawLine.externalId || '').trim().slice(0, 100);
        const statementDate = String(rawLine.statementDate || '').trim().slice(0, 40);
        const currency = String(rawLine.currency || 'USD').trim().toUpperCase();
        const stream: OrizenRevenueStream =
          rawLine.stream && VALID_STREAMS.has(rawLine.stream) ? rawLine.stream : 'stripe_commerce';
        const grossCents = Math.round(Number(rawLine.grossCents || 0));
        const feeCents = Math.round(Number(rawLine.feeCents || 0));
        const adjCents = Math.round(Number(rawLine.refundOrAdjustmentCents || 0));
        const netCents = Math.round(Number(rawLine.netCents || 0));
        const status = rawLine.status || 'settled';
        const evidenceRef = String(rawLine.evidenceRef || '').trim().slice(0, 100);

        totalExternalNetCents += netCents;

        if (!externalId || currency !== 'USD') {
          mismatchCount += 1;
          results.push({
            externalId: externalId || 'missing_id',
            statementDate,
            stream,
            disposition: 'ARITHMETIC_MISMATCH',
            externalNetCents: netCents,
            ledgerNetCents: null,
            deltaCents: netCents,
            evidenceRef,
            note: 'Missing externalId or non-USD currency.',
          });
          continue;
        }

        if (seenBatchExternalIds.has(externalId) || reconciledSet.has(`${provider}:${externalId}`)) {
          duplicateCount += 1;
          results.push({
            externalId,
            statementDate,
            stream,
            disposition: 'DUPLICATE_STATEMENT',
            externalNetCents: netCents,
            ledgerNetCents: null,
            deltaCents: 0,
            evidenceRef,
            note: 'Duplicate external statement line safely ignored.',
          });
          continue;
        }
        seenBatchExternalIds.add(externalId);

        if (grossCents - feeCents - adjCents !== netCents) {
          mismatchCount += 1;
          const expectedNet = grossCents - feeCents - adjCents;
          const delta = netCents - expectedNet;
          totalDeltaCents += delta;
          results.push({
            externalId,
            statementDate,
            stream,
            disposition: 'ARITHMETIC_MISMATCH',
            externalNetCents: netCents,
            ledgerNetCents: expectedNet,
            deltaCents: delta,
            evidenceRef,
            note: `Statement math mismatch (gross - fee - adj = ${expectedNet}c vs reported ${netCents}c).`,
          });
          continue;
        }

        if (status !== 'settled') {
          unsettledCount += 1;
          results.push({
            externalId,
            statementDate,
            stream,
            disposition: 'UNSETTLED_EXTERNAL',
            externalNetCents: netCents,
            ledgerNetCents: null,
            deltaCents: netCents,
            evidenceRef,
            note: `External statement status is "${status}" — held out of settled treasury.`,
          });
          continue;
        }

        const matchedEntry = state.ledger.find(
          (e) => e.externalRef === externalId || e.idempotencyKey === externalId || e.idempotencyKey === `stmt_${provider}_${externalId}`,
        );

        if (matchedEntry) {
          const delta = netCents - matchedEntry.netCents;
          if (delta === 0) {
            matchedCount += 1;
            reconciledSet.add(`${provider}:${externalId}`);
            results.push({
              externalId,
              statementDate,
              stream,
              disposition: 'MATCHED',
              externalNetCents: netCents,
              ledgerNetCents: matchedEntry.netCents,
              deltaCents: 0,
              matchedLedgerId: matchedEntry.id,
              matchedEntryHash: matchedEntry.entryHash,
              evidenceRef,
              note: 'Verified 1:1 match against SHA-256 ledger.',
            });
          } else {
            mismatchCount += 1;
            totalDeltaCents += delta;
            results.push({
              externalId,
              statementDate,
              stream,
              disposition: 'AMOUNT_MISMATCH',
              externalNetCents: netCents,
              ledgerNetCents: matchedEntry.netCents,
              deltaCents: delta,
              matchedLedgerId: matchedEntry.id,
              matchedEntryHash: matchedEntry.entryHash,
              evidenceRef,
              note: `Ledger net (${matchedEntry.netCents}c) differs from statement net (${netCents}c).`,
            });
          }
          continue;
        }

        if (autoIngestVerified && netCents > 0) {
          const { duplicate, entry } = applyInflowToState(state, {
            stream,
            grossCents,
            gatewayFeeCents: feeCents + adjCents,
            communitySplitPct: 50,
            idempotencyKey: `stmt_${provider}_${externalId}`,
            externalRef: externalId,
            description: `Verified statement ${provider} (${externalId}) · ${statementPeriod}`,
          });
          if (!duplicate && orizenInflowListener) {
            void Promise.resolve(orizenInflowListener(entry)).catch(() => {
              // Keep reconciliation response intact
            });
          }
          ingestedCount += 1;
          reconciledSet.add(`${provider}:${externalId}`);
          results.push({
            externalId,
            statementDate,
            stream,
            disposition: 'MATCHED_AND_INGESTED',
            externalNetCents: netCents,
            ledgerNetCents: entry.netCents,
            deltaCents: 0,
            matchedLedgerId: entry.id,
            matchedEntryHash: entry.entryHash,
            evidenceRef,
            note: 'Verified settled statement ingested & linked into SHA-256 ledger.',
          });
        } else {
          unrecordedCount += 1;
          totalDeltaCents += netCents;
          results.push({
            externalId,
            statementDate,
            stream,
            disposition: 'UNRECORDED_SETTLED_REVENUE',
            externalNetCents: netCents,
            ledgerNetCents: null,
            deltaCents: netCents,
            evidenceRef,
            note: 'Settled external line not yet in internal ledger (pass autoIngestVerified: true to ingest).',
          });
        }
      }

      const integrity = verifyOrizenLedgerIntegrity(state.ledger, state, true);
      const batchReport: ReconciliationBatchReport = {
        batchId: `recon_${Date.now().toString(36)}_${crypto.randomBytes(2).toString('hex')}`,
        provider,
        statementPeriod,
        reconciledAtIso: new Date().toISOString(),
        autoIngestVerified,
        totalLines: lines.length,
        matchedCount,
        ingestedCount,
        duplicateCount,
        mismatchCount,
        unrecordedCount,
        unsettledCount,
        totalExternalNetCents,
        totalDeltaCents,
        ledgerIntegrityValid: integrity.valid,
        results,
      };

      state.reconciledExternalIds = Array.from(reconciledSet).slice(-5000);
      state.reconciliationReports = [batchReport, ...(state.reconciliationReports || [])].slice(0, 50);
      state.updatedAtIso = batchReport.reconciledAtIso;
      saveOrizenState(state);

      return batchReport;
    });

    res.json({
      ok: true,
      credits: ORIZEN_MONETIZATION_CREDITS,
      report,
    });
  });

  // Founder-only: strictly READ-ONLY reconciliation summary report
  app.get('/api/orizen/reconciliation/report', attachCreditHeaders, requireFounder, (_req, res) => {
    const { state, persistedOnDisk } = readOrizenStateReadOnly();
    const integrity = verifyOrizenLedgerIntegrity(state.ledger, state, persistedOnDisk);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      persistedOnDisk,
      credits: ORIZEN_MONETIZATION_CREDITS,
      integrity,
      destinationsMasked: sanitizeConfiguredReceivers(state),
      recentReports: (state.reconciliationReports || []).slice(0, 20),
    });
  });

  // Founder-only: export formula-safe CSV audit trail (strictly read-only)
  app.get('/api/orizen/monetization/ledger/export.csv', attachCreditHeaders, requireFounder, (_req, res) => {
    const { state } = readOrizenStateReadOnly();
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
      'ExternalRef',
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
        sanitizeCsvCell(e.externalRef || ''),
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
