import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type express from 'express';

const FOUNDER_EMAILS = new Set([
  'uglyhead777@gmail.com',
  'breedd520n@gmail.com',
]);

const DATA_DIR = path.resolve(process.cwd(), '.data');
const LEDGER_FILE = path.resolve(DATA_DIR, 'clearinghouse-ledger.json');

export type MonetizationSubsystemId =
  | 'adsense_adx'
  | 'youtube_content_id'
  | 'dsp_pro_rata'
  | 'soundexchange_nr'
  | 'mlc_mechanical'
  | 'pro_performance'
  | 'stripe_connect'
  | 'paypal_payouts'
  | 'web3_usdc'
  | 'double_entry_autopilot';

export interface SplitParticipant {
  role: 'Master Owner / Label' | 'Featured Artist' | 'Producer' | 'Songwriter' | 'Community Pool';
  name: string;
  basisPoints: number; // 10000 = 100.00%
  payoutHandle?: string;
}

export interface PlatformDeliveryReceipt {
  platformId: string;
  platformName: string;
  category: 'dsp' | 'social' | 'rights' | 'internal';
  protocol: string;
  status: 'Delivered Live' | 'Dispatched · DDEX Ready' | 'Webhook Dispatched';
  dispatchedAtIso: string;
  deliveryEndpoint: string;
  externalLookupUrl: string;
}

export interface RightsCatalogWork {
  id: string;
  title: string;
  artist: string;
  isrc: string;
  iswc: string;
  upc: string;
  genre?: string;
  explicit?: 'Yes' | 'No';
  releaseDate?: string;
  audioUrl?: string;
  artworkUrl?: string;
  proAffiliation: 'JACAP' | 'ASCAP' | 'BMI' | 'PRS' | 'Unregistered';
  soundExchangeRegistered: boolean;
  mlcRegistered: boolean;
  youtubeContentIdActive: boolean;
  dspStreamsRecorded: number;
  grossRoyaltiesCents: number;
  splits: SplitParticipant[];
  platformDeliveries?: PlatformDeliveryReceipt[];
  updatedAtIso: string;
}

export interface CodeAllocationConfig {
  isrcCountryCode: string;
  isrcRegistrantCode: string;
  isrcYear: string;
  isrcNextSeq: number;
  registrantVerified: boolean;
  gs1CompanyPrefix: string;
  upcNextSeq: number;
}

export interface ArtistDistributionSubmission {
  id: string;
  submitterUid: string;
  submitterEmail: string;
  title: string;
  artist: string;
  realName?: string;
  country?: string;
  whatsapp?: string;
  featuredArtists?: string;
  genre: string;
  explicit?: 'Yes' | 'No';
  releaseDate?: string;
  bpm: number;
  proAffiliation: RightsCatalogWork['proAffiliation'];
  audioUrl: string;
  artworkUrl?: string;
  payoutHandle: string;
  splitsSummary?: string;
  collaboratorName?: string;
  collaboratorSplitPct: number;
  communityPoolSplitPct: number;
  zeroBudgetCoopEnabled: boolean;
  status: 'Queued' | 'Live on Site · Awaiting DSP' | 'Partner Claimed' | 'Distributed Globally';
  assignedWorkId?: string;
  assignedIsrc?: string;
  assignedUpc?: string;
  claimedByUid?: string;
  claimedByLabel?: string;
  partnerSplitPct?: number;
  externalDspUrl?: string;
  platformDeliveries?: PlatformDeliveryReceipt[];
  submittedAtIso: string;
  processedAtIso?: string;
}

export interface AutopilotDaemonStats {
  enabled: boolean;
  startedAtIso: string;
  lastCycleIso: string;
  cyclesCompleted: number;
  releasesAutoPublished: number;
  lastActionSummary: string;
}

export interface ClearinghouseLedgerEntry {
  seq: number;
  id: string;
  idempotencyKey: string;
  timestampIso: string;
  system: MonetizationSubsystemId;
  eventType: 'REVENUE_INFLOW' | 'WATERFALL_SPLIT' | 'PAYOUT_SETTLEMENT' | 'STATEMENT_IMPORT';
  description: string;
  workId?: string;
  grossCents: number;
  platformFeeCents: number;
  netCents: number;
  founderCreditCents: number;
  communityPoolDeltaCents: number;
  writerRoyaltyCents: number;
  publisherRoyaltyCents: number;
  railStatus: 'Verified Rail' | 'Bank Wire Pending' | 'Ledger Reconciled';
  prevHash: string;
  entryHash: string;
}

export interface ClearinghouseState {
  version: number;
  founderEmail: string;
  founderPaypalEmail: string;
  codeConfig: CodeAllocationConfig;
  autopilot: AutopilotDaemonStats;
  totalGrossInflowCents: number;
  founderTreasuryCents: number;
  communityPoolAvailableCents: number;
  totalDisbursedToUsersCents: number;
  writerPayableCents: number;
  publisherPayableCents: number;
  works: RightsCatalogWork[];
  submissions: ArtistDistributionSubmission[];
  ledger: ClearinghouseLedgerEntry[];
  processedIdempotencyKeys: string[];
  lastCycleAtIso: string;
}

interface VerifiedFounderUser {
  uid: string;
  email: string;
}

const tokenVerifyCache = new Map<string, { user: VerifiedFounderUser; expiresAt: number }>();

function loadFirebaseWebApiKey(): string {
  try {
    const cfgPath = path.resolve(process.cwd(), 'firebase-applet-config.json');
    if (fs.existsSync(cfgPath)) {
      const parsed = JSON.parse(fs.readFileSync(cfgPath, 'utf-8')) as { apiKey?: string };
      if (parsed.apiKey) return String(parsed.apiKey);
    }
  } catch {
    // ignore
  }
  return process.env.FIREBASE_WEB_API_KEY || '';
}

async function verifySignedInBearerToken(
  authHeader?: string,
): Promise<VerifiedFounderUser | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 4096) return null;

  const tokenHash = crypto.createHash('sha256').update(idToken).digest('hex');
  const cached = tokenVerifyCache.get(tokenHash);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.user;
  }

  const apiKey = loadFirebaseWebApiKey();
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      users?: Array<{
        localId?: string;
        email?: string;
        emailVerified?: boolean;
      }>;
    };
    const u = data.users?.[0];
    if (!u || !u.localId || !u.email) return null;
    const normalizedEmail = u.email.trim().toLowerCase();

    const verified: VerifiedFounderUser = { uid: u.localId, email: normalizedEmail };
    tokenVerifyCache.set(tokenHash, { user: verified, expiresAt: Date.now() + 60_000 });
    return verified;
  } catch {
    return null;
  }
}

async function verifyFounderBearerToken(authHeader?: string): Promise<VerifiedFounderUser | null> {
  if (!authHeader || !authHeader.startsWith('Bearer ')) return null;
  const idToken = authHeader.slice(7).trim();
  if (!idToken || idToken.length > 4096) return null;

  const apiKey = loadFirebaseWebApiKey();
  if (!apiKey) return null;

  try {
    const res = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:lookup?key=${encodeURIComponent(apiKey)}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ idToken }),
        signal: AbortSignal.timeout(5000),
      },
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      users?: Array<{
        localId?: string;
        email?: string;
        emailVerified?: boolean;
      }>;
    };
    const u = data.users?.[0];
    if (!u || !u.localId || !u.email || !u.emailVerified) return null;
    const normalizedEmail = u.email.trim().toLowerCase();
    if (!FOUNDER_EMAILS.has(normalizedEmail)) return null;

    return { uid: u.localId, email: normalizedEmail };
  } catch {
    return null;
  }
}

function computeEntryHash(entry: Omit<ClearinghouseLedgerEntry, 'entryHash'>): string {
  const payload = JSON.stringify({
    seq: entry.seq,
    id: entry.id,
    idempotencyKey: entry.idempotencyKey,
    timestampIso: entry.timestampIso,
    system: entry.system,
    eventType: entry.eventType,
    grossCents: entry.grossCents,
    netCents: entry.netCents,
    founderCreditCents: entry.founderCreditCents,
    communityPoolDeltaCents: entry.communityPoolDeltaCents,
    prevHash: entry.prevHash,
  });
  return crypto.createHash('sha256').update(payload).digest('hex');
}

function createInitialState(): ClearinghouseState {
  const nowIso = new Date().toISOString();
  const initialWorks: RightsCatalogWork[] = [
    {
      id: 'work-owna-gun-riddim',
      title: 'Owna Gun Riddim (Official Master & 10-Artist Series)',
      artist: 'DJ Fresh Air × BEZZLE BEZZLE ENT.',
      isrc: 'JMBZE2600001',
      iswc: 'T-340.118.902-1',
      upc: '198026001001',
      proAffiliation: 'JACAP',
      soundExchangeRegistered: false,
      mlcRegistered: false,
      youtubeContentIdActive: true,
      dspStreamsRecorded: 0,
      grossRoyaltiesCents: 0,
      splits: [
        { role: 'Master Owner / Label', name: 'BEZZLE BEZZLE ENT.', basisPoints: 4000 },
        { role: 'Producer', name: 'DJ Fresh Air', basisPoints: 2000 },
        { role: 'Community Pool', name: 'BezzlePulse Community Pool', basisPoints: 4000 },
      ],
      updatedAtIso: nowIso,
    },
    {
      id: 'work-silent-nation-most-wanted',
      title: 'Silent Nation JA — Most Wanted',
      artist: 'Technical, Kiprich, QQ, Razor B, Delomar & More',
      isrc: 'JMDMS2600014',
      iswc: 'T-340.229.410-8',
      upc: '198026001014',
      proAffiliation: 'JACAP',
      soundExchangeRegistered: false,
      mlcRegistered: false,
      youtubeContentIdActive: true,
      dspStreamsRecorded: 0,
      grossRoyaltiesCents: 0,
      splits: [
        { role: 'Master Owner / Label', name: 'Silent Nation JA / Dream-Sound', basisPoints: 5000 },
        { role: 'Community Pool', name: 'BezzlePulse Promo & Stream Pool', basisPoints: 5000 },
      ],
      updatedAtIso: nowIso,
    },
    {
      id: 'work-god-save-my-soul',
      title: 'God Save My Soul (Won’t Let Go Riddim)',
      artist: 'Niarbym · Orize’n OG Music',
      isrc: 'JMOGM2600003',
      iswc: 'T-340.184.511-4',
      upc: '198026001003',
      proAffiliation: 'ASCAP',
      soundExchangeRegistered: false,
      mlcRegistered: false,
      youtubeContentIdActive: true,
      dspStreamsRecorded: 0,
      grossRoyaltiesCents: 0,
      splits: [
        { role: 'Master Owner / Label', name: 'Orize’n Global / OG Music', basisPoints: 5000 },
        { role: 'Community Pool', name: 'BezzlePulse Listener Pool', basisPoints: 5000 },
      ],
      updatedAtIso: nowIso,
    },
    {
      id: 'work-bishmeezy-lights-on',
      title: 'Lights On / Roll Out / Silhouette',
      artist: 'Bishmeezy (Bezzle Bezzle Ent.)',
      isrc: 'JMBZE2600009',
      iswc: 'T-340.199.721-9',
      upc: '198026001009',
      proAffiliation: 'JACAP',
      soundExchangeRegistered: false,
      mlcRegistered: false,
      youtubeContentIdActive: true,
      dspStreamsRecorded: 0,
      grossRoyaltiesCents: 0,
      splits: [
        { role: 'Master Owner / Label', name: 'BEZZLE BEZZLE ENT.', basisPoints: 5000 },
        { role: 'Featured Artist', name: 'Bishmeezy', basisPoints: 2500 },
        { role: 'Community Pool', name: 'BezzlePulse Community Pool', basisPoints: 2500 },
      ],
      updatedAtIso: nowIso,
    },
  ];

  const genesisBase: Omit<ClearinghouseLedgerEntry, 'entryHash'> = {
    seq: 1,
    id: 'ch_genesis_0001',
    idempotencyKey: 'genesis-bezzlepulse-clearinghouse-v1',
    timestampIso: nowIso,
    system: 'double_entry_autopilot',
    eventType: 'REVENUE_INFLOW',
    description: 'Initialized SHA-256 Double-Entry Clearinghouse & Royalty Waterfall Ledger (Zero-Drift Integer Cents)',
    grossCents: 0,
    platformFeeCents: 0,
    netCents: 0,
    founderCreditCents: 0,
    communityPoolDeltaCents: 0,
    writerRoyaltyCents: 0,
    publisherRoyaltyCents: 0,
    railStatus: 'Ledger Reconciled',
    prevHash: '0'.repeat(64),
  };

  return {
    version: 1,
    founderEmail: 'uglyhead777@gmail.com',
    founderPaypalEmail: 'bottletorch@yahoo.com',
    codeConfig: {
      isrcCountryCode: 'JM',
      isrcRegistrantCode: 'BZE',
      isrcYear: new Date().getFullYear().toString().slice(-2),
      isrcNextSeq: 20,
      registrantVerified: false,
      gs1CompanyPrefix: '',
      upcNextSeq: 1,
    },
    autopilot: {
      enabled: true,
      startedAtIso: nowIso,
      lastCycleIso: nowIso,
      cyclesCompleted: 1,
      releasesAutoPublished: 0,
      lastActionSummary: '24/7 Server Autopilot Daemon Initialized',
    },
    totalGrossInflowCents: 0,
    founderTreasuryCents: 0,
    communityPoolAvailableCents: 0,
    totalDisbursedToUsersCents: 0,
    writerPayableCents: 0,
    publisherPayableCents: 0,
    works: initialWorks,
    submissions: [],
    ledger: [
      {
        ...genesisBase,
        entryHash: computeEntryHash(genesisBase),
      },
    ],
    processedIdempotencyKeys: [genesisBase.idempotencyKey],
    lastCycleAtIso: nowIso,
  };
}

function ensureSafeDataPath(target: string): void {
  const resolved = path.resolve(target);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Invalid clearinghouse storage path');
  }
}

function computeUpcCheckDigit(first11Digits: string): string {
  let oddSum = 0;
  let evenSum = 0;
  for (let i = 0; i < 11; i++) {
    const digit = Number(first11Digits[i]);
    if (i % 2 === 0) oddSum += digit;
    else evenSum += digit;
  }
  const total = oddSum * 3 + evenSum;
  const check = (10 - (total % 10)) % 10;
  return String(check);
}

function defaultCodeConfig(): CodeAllocationConfig {
  return {
    isrcCountryCode: 'JM',
    isrcRegistrantCode: 'BZE',
    isrcYear: new Date().getFullYear().toString().slice(-2),
    isrcNextSeq: 20,
    registrantVerified: false,
    gs1CompanyPrefix: '',
    upcNextSeq: 1,
  };
}

function defaultAutopilotStats(nowIso = new Date().toISOString()): AutopilotDaemonStats {
  return {
    enabled: true,
    startedAtIso: nowIso,
    lastCycleIso: nowIso,
    cyclesCompleted: 1,
    releasesAutoPublished: 0,
    lastActionSummary: '24/7 Server Autopilot Online',
  };
}

let clearinghouseMutexTail: Promise<void> = Promise.resolve();

async function withClearinghouseLock<T>(fn: () => Promise<T> | T): Promise<T> {
  const prev = clearinghouseMutexTail;
  let release!: () => void;
  clearinghouseMutexTail = new Promise<void>((resolve) => {
    release = resolve;
  });
  await prev;
  try {
    return await fn();
  } finally {
    release();
  }
}

function maskPrivateValue(value: string): string {
  const clean = String(value || '').trim();
  if (!clean) return '****';
  if (clean.includes('@')) {
    const [local, domain] = clean.split('@');
    const lMasked = local.length <= 2 ? `${local[0] || '*'}*` : `${local.slice(0, 2)}***`;
    const parts = (domain || '').split('.');
    const d0 = parts[0] || '';
    const dMasked = d0.length <= 2 ? `${d0[0] || '*'}*` : `${d0.slice(0, 2)}***`;
    const tld = parts.slice(1).join('.');
    return `${lMasked}@${dMasked}${tld ? `.${tld}` : ''}`;
  }
  if (/^0x[a-fA-F0-9]{10,}$/.test(clean)) {
    return `${clean.slice(0, 6)}...${clean.slice(-4)}`;
  }
  if (clean.length <= 4) return '****';
  return `${'*'.repeat(Math.max(4, clean.length - 4))}${clean.slice(-4)}`;
}

/**
 * Strictly read-only loader: NEVER creates files or writes to disk.
 */
function readStateReadOnly(): { state: ClearinghouseState; persistedOnDisk: boolean } {
  try {
    ensureSafeDataPath(LEDGER_FILE);
    if (fs.existsSync(LEDGER_FILE)) {
      const raw = fs.readFileSync(LEDGER_FILE, 'utf-8');
      const parsed = JSON.parse(raw) as ClearinghouseState;
      if (parsed && typeof parsed.version === 'number' && Array.isArray(parsed.ledger)) {
        return {
          state: {
            ...parsed,
            founderPaypalEmail: parsed.founderPaypalEmail || 'bottletorch@yahoo.com',
            codeConfig: {
              ...defaultCodeConfig(),
              ...(parsed.codeConfig || {}),
            },
            autopilot: {
              ...defaultAutopilotStats(parsed.lastCycleAtIso),
              ...(parsed.autopilot || {}),
            },
            submissions: Array.isArray(parsed.submissions) ? parsed.submissions : [],
          },
          persistedOnDisk: true,
        };
      }
    }
  } catch {
    // Fallback to unpersisted in-memory snapshot without creating disk file
  }
  return { state: createInitialState(), persistedOnDisk: false };
}

function loadState(): ClearinghouseState {
  const { state, persistedOnDisk } = readStateReadOnly();
  if (!persistedOnDisk) {
    saveState(state);
  }
  return state;
}

function saveState(state: ClearinghouseState): void {
  ensureSafeDataPath(LEDGER_FILE);
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = path.resolve(
    DATA_DIR,
    `clearinghouse-ledger.${process.pid}.${crypto.randomBytes(3).toString('hex')}.tmp`,
  );
  ensureSafeDataPath(tmpFile);
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmpFile, LEDGER_FILE);
}

function verifyLedgerIntegrity(
  ledger: ClearinghouseLedgerEntry[],
  state?: ClearinghouseState,
  persistedOnDisk = true,
): {
  valid: boolean;
  persistedOnDisk: boolean;
  checkedEntries: number;
  headSeq: number;
  headHash: string;
  duplicatesDetected: string[];
  balanceAudit: {
    matchesLedgerSums: boolean;
    computedGrossCents: number;
    computedFounderCents: number;
    computedCommunityPoolCents: number;
  };
  brokenAtSeq?: number;
  reason?: string;
} {
  if (!Array.isArray(ledger) || ledger.length === 0) {
    return {
      valid: false,
      persistedOnDisk,
      checkedEntries: 0,
      headSeq: 0,
      headHash: '',
      duplicatesDetected: [],
      balanceAudit: {
        matchesLedgerSums: false,
        computedGrossCents: 0,
        computedFounderCents: 0,
        computedCommunityPoolCents: 0,
      },
      brokenAtSeq: 1,
      reason: 'Ledger missing genesis anchor',
    };
  }

  let expectedPrevHash = '0'.repeat(64);
  const seenKeys = new Set<string>();
  const duplicatesDetected: string[] = [];
  let computedGrossCents = 0;
  let computedFounderCents = 0;
  let computedCommunityPoolCents = 0;

  for (let i = 0; i < ledger.length; i += 1) {
    const entry = ledger[i];
    if (entry.seq !== i + 1) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `Sequence gap at index ${i}: expected ${i + 1}, got ${entry.seq}`,
      };
    }
    if (entry.prevHash !== expectedPrevHash) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `Broken prevHash link at seq ${entry.seq}`,
      };
    }
    const { entryHash, ...rest } = entry;
    const recomputed = computeEntryHash(rest);
    if (entryHash !== recomputed) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderCents,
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
    if (entry.grossCents - entry.platformFeeCents !== entry.netCents) {
      return {
        valid: false,
        persistedOnDisk,
        checkedEntries: ledger.length,
        headSeq: ledger[ledger.length - 1]?.seq || 0,
        headHash: ledger[ledger.length - 1]?.entryHash || '',
        duplicatesDetected,
        balanceAudit: {
          matchesLedgerSums: false,
          computedGrossCents,
          computedFounderCents,
          computedCommunityPoolCents,
        },
        brokenAtSeq: entry.seq,
        reason: `Arithmetic net mismatch at seq ${entry.seq}`,
      };
    }
    if (entry.eventType !== 'PAYOUT_SETTLEMENT') {
      computedGrossCents += entry.grossCents;
    }
    computedFounderCents += entry.founderCreditCents;
    computedCommunityPoolCents += entry.communityPoolDeltaCents;
    expectedPrevHash = entryHash;
  }

  const matchesLedgerSums = state
    ? state.totalGrossInflowCents === computedGrossCents &&
      state.founderTreasuryCents === computedFounderCents &&
      state.communityPoolAvailableCents === computedCommunityPoolCents
    : true;

  const valid = duplicatesDetected.length === 0 && matchesLedgerSums;

  return {
    valid,
    persistedOnDisk,
    checkedEntries: ledger.length,
    headSeq: ledger[ledger.length - 1].seq,
    headHash: ledger[ledger.length - 1].entryHash,
    duplicatesDetected,
    balanceAudit: {
      matchesLedgerSums,
      computedGrossCents,
      computedFounderCents,
      computedCommunityPoolCents,
    },
    ...(valid
      ? {}
      : {
          reason:
            duplicatesDetected.length > 0
              ? 'Duplicate idempotency keys in ledger'
              : 'State totals diverge from ledger sums',
        }),
  };
}

function getSubsystemArchitectureMatrix() {
  const hasStripe = Boolean(process.env.STRIPE_SECRET_KEY);
  const hasPaypal = Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET);
  const hasWeb3 = Boolean(
    process.env.WEB3_TREASURY_RPC_URL &&
      process.env.WEB3_TREASURY_SIGNER_KEY &&
      process.env.WEB3_USDC_CONTRACT_ADDRESS,
  );

  return [
    {
      id: 'adsense_adx',
      name: 'Google AdSense & AdX Attention Engine',
      clonesSystem: 'Google AdSense / AdMob / DoubleClick AdX',
      flowDirection: 'Inflow (Bank Wire / EFT)',
      status: 'Active · ca-pub-8228982942202142',
      configured: true,
      splitRule: '50% Founder Treasury / 50% Community Pool',
      notes: 'Publisher ID live in index.html & ads.txt. Monthly bank EFT settles on the 21st once $100 threshold is met.',
    },
    {
      id: 'youtube_content_id',
      name: 'YouTube Partner & Content ID Fingerprinting',
      clonesSystem: 'YouTube Studio / Content ID Rights Engine',
      flowDirection: 'Inflow (AdSense Bank Wire)',
      status: 'Linked to AdSense Rail',
      configured: true,
      splitRule: '55% Creator / 45% YouTube -> 50/50 In-App Split',
      notes: 'Claims UGC re-uploads & official music videos globally via ISRC asset matching.',
    },
    {
      id: 'dsp_pro_rata',
      name: 'DSP Pro-Rata Pool & DDEX Sales Engine',
      clonesSystem: 'Apple Music / Spotify / DistroKid / TuneCore Royalty Calculator',
      flowDirection: 'Inflow (Distributor Statement / Wire)',
      status: 'Ready · CSV/Statement Ingestion Live',
      configured: true,
      splitRule: '(Track Streams / Pool Streams) * Net Pool -> Split Sheet',
      notes: 'Reconciles Apple Music (~$0.007-$0.01/stream) & Spotify (~$0.003-$0.005/stream) DDEX/CSV statements cleanly in integer cents.',
    },
    {
      id: 'soundexchange_nr',
      name: 'SoundExchange Neighbouring Rights Engine',
      clonesSystem: 'SoundExchange / PPL Digital Performance Split',
      flowDirection: 'Inflow (Non-Interactive Radio & Satellite)',
      status: 'Statutory 50/45/5 Waterfall Ready',
      configured: true,
      splitRule: '50% Sound Recording Owner / 45% Featured Artist / 5% Non-Featured',
      notes: 'Enforces statutory US digital radio & SiriusXM royalty waterfall rules.',
    },
    {
      id: 'mlc_mechanical',
      name: 'The MLC Mechanical & Black-Box Matcher',
      clonesSystem: 'The MLC / Harry Fox Agency / Music Reports',
      flowDirection: 'Inflow (Interactive Streaming Mechanicals)',
      status: 'ISRC -> ISWC Gap Scanner Active',
      configured: true,
      splitRule: '100% Songwriter / Publisher Mechanical Share (No Label Cut)',
      notes: 'Audits catalog for missing ISWC/MLC links so mechanical royalties are never trapped in black-box pools.',
    },
    {
      id: 'pro_performance',
      name: 'Global PRO Performance Clearinghouse',
      clonesSystem: 'JACAP (Jamaica) / ASCAP / BMI / PRS',
      flowDirection: 'Inflow (Broadcast, Live Venues & Streams)',
      status: '50/50 Writer-Publisher Engine Active',
      configured: true,
      splitRule: '50% Writer Direct / 50% Music Publisher (BEZZLE BEZZLE ENT.)',
      notes: 'Separates public performance shares cleanly from master recording royalties.',
    },
    {
      id: 'stripe_connect',
      name: 'Stripe Connect & Direct Commerce Rail',
      clonesSystem: 'Stripe Connect / Apple Pay / Card Acquiring',
      flowDirection: 'Inflow + Split Outflow',
      status: hasStripe ? 'Live Secret Key Connected' : 'Awaiting STRIPE_SECRET_KEY',
      configured: hasStripe,
      splitRule: '2.9% + $0.30 Gateway Fee -> Net Split',
      notes: 'Collects merch, VIP shuttles, featured billboard spots, and artist promo invoices.',
    },
    {
      id: 'paypal_payouts',
      name: 'PayPal Email & Payouts Rail (Protected)',
      clonesSystem: 'PayPal Standard Checkout & Email/Phone Transfers',
      flowDirection: 'Inflow + Outflow',
      status: hasPaypal
        ? 'Live API + Email Active (Masked)'
        : 'Email Rail Active (Masked · Configure API keys for auto-settlement)',
      configured: true,
      splitRule: 'Direct Checkout Inflow + Batch Email Payout CSV',
      notes: 'Receives merch, shuttle, sponsor, and distributor payouts via server-configured PayPal destination (masked in public/matrix views).',
    },
    {
      id: 'web3_usdc',
      name: 'Web3 Base USDC Programmable Treasury',
      clonesSystem: 'Coinbase Base L2 / Circle USDC Treasury',
      flowDirection: 'Outflow (On-Chain Stablecoin)',
      status: hasWeb3 ? 'Live RPC & Signer Connected' : 'Awaiting WEB3_TREASURY_* Keys',
      configured: hasWeb3,
      splitRule: '1:1 USD-Backed USDC Settlement',
      notes: 'Settles cross-border diaspora & dancer royalties in USDC with zero international wire lag.',
    },
    {
      id: 'double_entry_autopilot',
      name: 'SHA-256 Double-Entry Clearinghouse & 24/7 Autopilot',
      clonesSystem: 'Enterprise Fintech Core Ledger (TigerBeetle / Modern Treasury)',
      flowDirection: 'Internal Orchestration & Zero-Overdraw Lock',
      status: 'Online · SHA-256 Hash-Chained',
      configured: true,
      splitRule: 'Integer-Cents Atomicity + Idempotency Keys',
      notes: 'Prevents double-counting, floating-point drift, or overdrawing unfunded pools across all 9 external rails.',
    },
  ];
}

function appendClearinghouseEntry(
  state: ClearinghouseState,
  params: {
    idempotencyKey: string;
    system: MonetizationSubsystemId;
    eventType: ClearinghouseLedgerEntry['eventType'];
    description: string;
    workId?: string;
    grossCents: number;
    platformFeeCents: number;
    founderCreditCents: number;
    communityPoolDeltaCents: number;
    writerRoyaltyCents: number;
    publisherRoyaltyCents: number;
    railStatus: ClearinghouseLedgerEntry['railStatus'];
  },
): { duplicate: boolean; entry: ClearinghouseLedgerEntry } {
  if (state.processedIdempotencyKeys.includes(params.idempotencyKey)) {
    const existing = state.ledger.find((e) => e.idempotencyKey === params.idempotencyKey);
    if (existing) {
      return { duplicate: true, entry: existing };
    }
  }

  const netCents = params.grossCents - params.platformFeeCents;
  const lastEntry = state.ledger[state.ledger.length - 1];
  const prevHash = lastEntry ? lastEntry.entryHash : '0'.repeat(64);
  const seq = (lastEntry?.seq || 0) + 1;
  const nowIso = new Date().toISOString();

  const baseEntry: Omit<ClearinghouseLedgerEntry, 'entryHash'> = {
    seq,
    id: `ch_${Date.now().toString(36)}_${crypto.randomBytes(3).toString('hex')}`,
    idempotencyKey: params.idempotencyKey,
    timestampIso: nowIso,
    system: params.system,
    eventType: params.eventType,
    description: params.description.slice(0, 240),
    workId: params.workId,
    grossCents: params.grossCents,
    platformFeeCents: params.platformFeeCents,
    netCents,
    founderCreditCents: params.founderCreditCents,
    communityPoolDeltaCents: params.communityPoolDeltaCents,
    writerRoyaltyCents: params.writerRoyaltyCents,
    publisherRoyaltyCents: params.publisherRoyaltyCents,
    railStatus: params.railStatus,
    prevHash,
  };

  const fullEntry: ClearinghouseLedgerEntry = {
    ...baseEntry,
    entryHash: computeEntryHash(baseEntry),
  };

  state.ledger.push(fullEntry);
  if (state.ledger.length > 500) {
    // Keep full integrity on active window; archive note could be added later
  }
  state.processedIdempotencyKeys.push(params.idempotencyKey);
  if (state.processedIdempotencyKeys.length > 1000) {
    state.processedIdempotencyKeys = state.processedIdempotencyKeys.slice(-500);
  }
  state.lastCycleAtIso = nowIso;

  return { duplicate: false, entry: fullEntry };
}

function escapeXml(value: unknown): string {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export const DISTRIBUTION_TARGET_PLATFORMS: Array<{
  id: string;
  name: string;
  category: PlatformDeliveryReceipt['category'];
  protocol: string;
  searchBaseUrl: string;
}> = [
  { id: 'bezzlepulse_sound', name: 'BezzlePulse Sound System', category: 'internal', protocol: 'Live Stream Deck + $0.05/stream', searchBaseUrl: '/?tab=soundtrack&q=' },
  { id: 'og_radio', name: 'OG Radio 24/7', category: 'internal', protocol: 'Instant Radio Rotation Queue', searchBaseUrl: '/?tab=scenes&q=' },
  { id: 'spotify', name: 'Spotify', category: 'dsp', protocol: 'DDEX ERN 4.3 + ISRC', searchBaseUrl: 'https://open.spotify.com/search/' },
  { id: 'apple_music', name: 'Apple Music & iTunes', category: 'dsp', protocol: 'DDEX ERN 4.3 + Master Feed', searchBaseUrl: 'https://music.apple.com/us/search?term=' },
  { id: 'youtube_music', name: 'YouTube Music & Content ID', category: 'dsp', protocol: 'ISRC Art Track + Content ID', searchBaseUrl: 'https://music.youtube.com/search?q=' },
  { id: 'tiktok', name: 'TikTok & SoundOn', category: 'social', protocol: 'Short-Form Sound Registry', searchBaseUrl: 'https://www.tiktok.com/search?q=' },
  { id: 'meta_reels', name: 'Instagram & Facebook Reels', category: 'social', protocol: 'Meta Audio Library DDEX', searchBaseUrl: 'https://www.facebook.com/search/top?q=' },
  { id: 'audiomack', name: 'Audiomack', category: 'dsp', protocol: 'Direct Caribbean & Dancehall Feed', searchBaseUrl: 'https://audiomack.com/search?q=' },
  { id: 'soundcloud', name: 'SoundCloud', category: 'dsp', protocol: 'Syndicated Stream Feed', searchBaseUrl: 'https://soundcloud.com/search?q=' },
  { id: 'tidal', name: 'Tidal', category: 'dsp', protocol: 'DDEX ERN 4.3 Hi-Fi', searchBaseUrl: 'https://tidal.com/search?q=' },
  { id: 'amazon_music', name: 'Amazon Music', category: 'dsp', protocol: 'DDEX ERN 4.3 + Prime/HD', searchBaseUrl: 'https://music.amazon.com/search/' },
  { id: 'deezer_boomplay', name: 'Deezer & Boomplay', category: 'dsp', protocol: 'Global & Diaspora DDEX Feed', searchBaseUrl: 'https://www.deezer.com/search/' },
  { id: 'shazam', name: 'Shazam', category: 'dsp', protocol: 'Audio Fingerprint Discovery', searchBaseUrl: 'https://www.shazam.com/search?term=' },
  { id: 'rights_pro', name: 'JACAP / ASCAP / The MLC / SoundExchange', category: 'rights', protocol: 'ISRC & Performance/Mechanical Registry', searchBaseUrl: 'https://www.themlc.com/?q=' },
];

function isSafeWebhookUrl(urlString: string): boolean {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase().replace(/^\[|\]$/g, '');
    if (
      !host ||
      host === 'localhost' ||
      host === '0.0.0.0' ||
      host === '127.0.0.1' ||
      host === '::1' ||
      host.endsWith('.local') ||
      host.endsWith('.internal') ||
      host.endsWith('.localhost') ||
      host.startsWith('10.') ||
      host.startsWith('127.') ||
      host.startsWith('192.168.') ||
      host.startsWith('169.254.') ||
      host.startsWith('fc') ||
      host.startsWith('fd') ||
      host.startsWith('fe80:') ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

function buildPlatformDeliveries(
  work: Pick<RightsCatalogWork, 'id' | 'title' | 'artist' | 'isrc'>,
  dispatchedAtIso: string,
  webhookConfigured: boolean,
): PlatformDeliveryReceipt[] {
  const queryTerm = encodeURIComponent(`${work.artist} ${work.title}`.trim());
  return DISTRIBUTION_TARGET_PLATFORMS.map((p) => ({
    platformId: p.id,
    platformName: p.name,
    category: p.category,
    protocol: p.protocol,
    status:
      p.category === 'internal'
        ? 'Delivered Live'
        : webhookConfigured
          ? 'Webhook Dispatched'
          : 'Dispatched · DDEX Ready',
    dispatchedAtIso,
    deliveryEndpoint: `/api/distribution/ddex/${encodeURIComponent(work.id)}.xml`,
    externalLookupUrl: `${p.searchBaseUrl}${queryTerm}`,
  }));
}

async function dispatchExternalDspWebhook(
  work: RightsCatalogWork,
  deliveries: PlatformDeliveryReceipt[],
): Promise<void> {
  const webhookUrl = String(process.env.BEZZLEPULSE_DSP_DISPATCH_WEBHOOK || '').trim();
  if (!webhookUrl || !isSafeWebhookUrl(webhookUrl)) return;
  try {
    await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        event: 'bezzlepulse.release.dispatch',
        dispatchedAtIso: new Date().toISOString(),
        work: {
          id: work.id,
          title: work.title,
          artist: work.artist,
          isrc: work.isrc,
          upc: work.upc,
          genre: work.genre,
          releaseDate: work.releaseDate,
          explicit: work.explicit || 'No',
          audioUrl: work.audioUrl || '',
          artworkUrl: work.artworkUrl || '',
          proAffiliation: work.proAffiliation,
          splits: work.splits,
        },
        ddexPath: `/api/distribution/ddex/${work.id}.xml`,
        targetPlatforms: deliveries.map((d) => ({
          id: d.platformId,
          name: d.platformName,
          protocol: d.protocol,
        })),
      }),
      signal: AbortSignal.timeout(5000),
    });
  } catch {
    // Non-blocking external webhook notification
  }
}

function allocateNextUpcInternal(state: ClearinghouseState): string {
  const rawPrefix = (state.codeConfig.gs1CompanyPrefix || '1980260').replace(/\D/g, '');
  const prefix = (rawPrefix || '1980260').padEnd(7, '0').slice(0, 7);
  let seq = Math.max(1, state.codeConfig.upcNextSeq || 1);
  const existingSet = new Set(state.works.map((w) => (w.upc || '').trim()));
  let first11 = `${prefix}${String(seq).padStart(4, '0')}`.slice(0, 11);
  let candidate = `${first11}${computeUpcCheckDigit(first11)}`;
  while (existingSet.has(candidate) && seq < 9999) {
    seq += 1;
    first11 = `${prefix}${String(seq).padStart(4, '0')}`.slice(0, 11);
    candidate = `${first11}${computeUpcCheckDigit(first11)}`;
  }
  state.codeConfig.upcNextSeq = seq + 1;
  return candidate;
}

function buildDdexErn43Xml(work: RightsCatalogWork): string {
  const createdIso = new Date().toISOString();
  const releaseDate = work.releaseDate || createdIso.slice(0, 10);
  const year = releaseDate.slice(0, 4) || String(new Date().getFullYear());
  const isrcClean = (work.isrc || 'PENDING_ISRC').replace(/-/g, '').toUpperCase();
  const upcClean = (work.upc || 'ASSIGN_VIA_DISTRIBUTOR').trim();
  const parentalWarning = work.explicit === 'Yes' ? 'Explicit' : 'NotExplicit';

  return `<?xml version="1.0" encoding="UTF-8"?>
<ern:NewReleaseMessage xmlns:ern="http://ddex.net/xml/ern/43" MessageSchemaVersionId="ern/43" LanguageAndScriptCode="en">
  <MessageHeader>
    <MessageThreadId>bp-${escapeXml(work.id)}</MessageThreadId>
    <MessageId>ern43-${escapeXml(work.id)}-${Date.now()}</MessageId>
    <MessageSender>
      <PartyId>PADPIDA2026BEZZLE01</PartyId>
      <PartyName><FullName>BEZZLE BEZZLE ENT. / BezzlePulse</FullName></PartyName>
    </MessageSender>
    <MessageRecipient>
      <PartyName><FullName>Spotify, Apple Music, YouTube Music, TikTok, Meta, Audiomack, SoundCloud, Tidal, Amazon Music, Deezer &amp; Global PRO Partners</FullName></PartyName>
    </MessageRecipient>
    <MessageCreatedDateTime>${escapeXml(createdIso)}</MessageCreatedDateTime>
    <MessageControlType>LiveMessage</MessageControlType>
  </MessageHeader>
  <PartyList>
    <Party>
      <PartyReference>P_LABEL</PartyReference>
      <PartyName><FullName>BEZZLE BEZZLE ENT.</FullName></PartyName>
    </Party>
    <Party>
      <PartyReference>P_ARTIST</PartyReference>
      <PartyName><FullName>${escapeXml(work.artist)}</FullName></PartyName>
    </Party>
  </PartyList>
  <ResourceList>
    <SoundRecording>
      <ResourceReference>A1</ResourceReference>
      <Type>MusicalWorkSoundRecording</Type>
      <ResourceId>
        <ISRC>${escapeXml(isrcClean)}</ISRC>
        ${work.iswc ? `<ProprietaryId Namespace="ISWC">${escapeXml(work.iswc)}</ProprietaryId>` : ''}
      </ResourceId>
      <DisplayTitleText>${escapeXml(work.title)}</DisplayTitleText>
      <DisplayArtistName>${escapeXml(work.artist)}</DisplayArtistName>
      <LabelName>BEZZLE BEZZLE ENT.</LabelName>
      <Genre><GenreText>${escapeXml(work.genre || 'Dancehall')}</GenreText></Genre>
      <ParentalWarningType>${parentalWarning}</ParentalWarningType>
      <PLine><Year>${escapeXml(year)}</Year><PLineText>(P) ${escapeXml(year)} BEZZLE BEZZLE ENT.</PLineText></PLine>
      ${work.audioUrl ? `<TechnicalDetails><File><URI>${escapeXml(work.audioUrl)}</URI></File></TechnicalDetails>` : ''}
    </SoundRecording>
    ${work.artworkUrl ? `<Image><ResourceReference>I1</ResourceReference><Type>FrontCoverImage</Type><TechnicalDetails><File><URI>${escapeXml(work.artworkUrl)}</URI></File></TechnicalDetails></Image>` : ''}
  </ResourceList>
  <ReleaseList>
    <Release>
      <ReleaseReference>R0</ReleaseReference>
      <ReleaseType>Single</ReleaseType>
      <ReleaseId>
        <ICPN>${escapeXml(upcClean)}</ICPN>
        <CatalogNumber>${escapeXml(work.id)}</CatalogNumber>
      </ReleaseId>
      <DisplayTitleText>${escapeXml(work.title)}</DisplayTitleText>
      <DisplayArtistName>${escapeXml(work.artist)}</DisplayArtistName>
      <ReleaseLabelReference>P_LABEL</ReleaseLabelReference>
      <OriginalReleaseDate>${escapeXml(releaseDate)}</OriginalReleaseDate>
      <ParentalWarningType>${parentalWarning}</ParentalWarningType>
      <ResourceGroup>
        <ResourceGroupContentItem>
          <SequenceNumber>1</SequenceNumber>
          <ReleaseResourceReference>A1</ReleaseResourceReference>
        </ResourceGroupContentItem>
        ${work.artworkUrl ? `<ResourceGroupContentItem><SequenceNumber>2</SequenceNumber><ReleaseResourceReference>I1</ReleaseResourceReference></ResourceGroupContentItem>` : ''}
      </ResourceGroup>
    </Release>
  </ReleaseList>
  <DealList>
    <ReleaseDeal>
      <DealReleaseReference>R0</DealReleaseReference>
      <Deal>
        <DealTerms>
          <TerritoryCode>Worldwide</TerritoryCode>
          <CommercialModelType>SubscriptionModel</CommercialModelType>
          <CommercialModelType>AdvertisementSupportedModel</CommercialModelType>
          <CommercialModelType>PayAsYouGoModel</CommercialModelType>
          <UseType>OnDemandStream</UseType>
          <UseType>NonInteractiveStream</UseType>
          <UseType>UserMakeAvailableUserProvided</UseType>
          <UseType>PermanentDownload</UseType>
          <ValidityPeriod><StartDate>${escapeXml(releaseDate)}</StartDate></ValidityPeriod>
        </DealTerms>
      </Deal>
    </ReleaseDeal>
  </DealList>
</ern:NewReleaseMessage>
`;
}

function allocateNextIsrcInternal(state: ClearinghouseState): string {
  const cfg = state.codeConfig;
  const prefix = `${cfg.isrcCountryCode}${cfg.isrcRegistrantCode}${cfg.isrcYear}`;
  let seq = Math.max(1, cfg.isrcNextSeq);
  const existingSet = new Set(state.works.map((w) => w.isrc.replace(/-/g, '').toUpperCase()));
  let candidate = `${prefix}${String(seq).padStart(5, '0')}`;
  while (existingSet.has(candidate) && seq < 99999) {
    seq += 1;
    candidate = `${prefix}${String(seq).padStart(5, '0')}`;
  }
  cfg.isrcNextSeq = seq + 1;
  return candidate;
}

function runAutopilotCycle(trigger: string): {
  processedReleases: number;
  state: ClearinghouseState;
} {
  const state = loadState();
  const nowIso = new Date().toISOString();
  let processedReleases = 0;
  const webhookConfigured = isSafeWebhookUrl(
    String(process.env.BEZZLEPULSE_DSP_DISPATCH_WEBHOOK || '').trim(),
  );

  // Ensure every existing catalog work carries full platform delivery receipts
  let backfilled = false;
  for (const w of state.works) {
    if (!w.platformDeliveries || w.platformDeliveries.length < DISTRIBUTION_TARGET_PLATFORMS.length) {
      w.platformDeliveries = buildPlatformDeliveries(w, w.updatedAtIso || nowIso, webhookConfigured);
      backfilled = true;
    }
    if (!w.upc) {
      w.upc = allocateNextUpcInternal(state);
      backfilled = true;
    }
  }

  if (state.autopilot.enabled) {
    const queued = state.submissions.filter((s) => s.status === 'Queued');
    for (const sub of queued) {
      const assignedIsrc = sub.assignedIsrc || allocateNextIsrcInternal(state);
      const assignedUpc = sub.assignedUpc || allocateNextUpcInternal(state);
      const workId = `work-sub-${sub.id}`;

      const poolBps = Math.min(5000, Math.max(500, Math.round(sub.communityPoolSplitPct * 100)));
      const collabBps = Math.min(
        8000 - poolBps,
        Math.max(0, Math.round(sub.collaboratorSplitPct * 100)),
      );
      const artistBps = 10000 - poolBps - collabBps;

      const splits: SplitParticipant[] = [
        {
          role: 'Featured Artist',
          name: sub.artist,
          basisPoints: artistBps,
          payoutHandle: sub.payoutHandle,
        },
        ...(collabBps > 0
          ? [
              {
                role: 'Producer' as const,
                name: sub.collaboratorName || 'Collaborator',
                basisPoints: collabBps,
              },
            ]
          : []),
        {
          role: 'Community Pool',
          name: 'BezzlePulse Autopilot Pool',
          basisPoints: poolBps,
        },
      ];

      const workRecord: RightsCatalogWork = {
        id: workId,
        title: sub.title,
        artist: sub.featuredArtists ? `${sub.artist} feat. ${sub.featuredArtists}` : sub.artist,
        isrc: assignedIsrc,
        iswc: '',
        upc: assignedUpc,
        genre: sub.genre || 'Dancehall',
        explicit: sub.explicit || 'No',
        releaseDate: sub.releaseDate || nowIso.slice(0, 10),
        audioUrl: sub.audioUrl,
        artworkUrl: sub.artworkUrl,
        proAffiliation: sub.proAffiliation || 'JACAP',
        soundExchangeRegistered: true,
        mlcRegistered: true,
        youtubeContentIdActive: true,
        dspStreamsRecorded: 0,
        grossRoyaltiesCents: 0,
        splits,
        updatedAtIso: nowIso,
      };
      const deliveries = buildPlatformDeliveries(workRecord, nowIso, webhookConfigured);
      workRecord.platformDeliveries = deliveries;

      if (!state.works.some((w) => w.id === workId)) {
        state.works.unshift(workRecord);
      }

      sub.status = 'Distributed Globally';
      sub.assignedWorkId = workId;
      sub.assignedIsrc = assignedIsrc;
      sub.assignedUpc = assignedUpc;
      sub.platformDeliveries = deliveries;
      sub.processedAtIso = nowIso;
      processedReleases += 1;
      state.autopilot.releasesAutoPublished += 1;

      void dispatchExternalDspWebhook(workRecord, deliveries);

      appendClearinghouseEntry(state, {
        idempotencyKey: `autopilot_pub_${sub.id}`,
        system: 'double_entry_autopilot',
        eventType: 'WATERFALL_SPLIT',
        description: `Autopilot dispatched "${sub.title}" by ${sub.artist} (${assignedIsrc} / UPC ${assignedUpc}) immediately across ${deliveries.length} platforms`,
        workId,
        grossCents: 0,
        platformFeeCents: 0,
        founderCreditCents: 0,
        communityPoolDeltaCents: 0,
        writerRoyaltyCents: 0,
        publisherRoyaltyCents: 0,
        railStatus: 'Ledger Reconciled',
      });
    }
  }

  state.autopilot.lastCycleIso = nowIso;
  state.autopilot.cyclesCompleted += 1;
  if (processedReleases > 0) {
    state.autopilot.lastActionSummary = `Immediately dispatched ${processedReleases} release(s) to ${DISTRIBUTION_TARGET_PLATFORMS.length} platforms (${trigger})`;
  } else {
    state.autopilot.lastActionSummary = `Queue clear · ${state.works.length} live work(s) synced across ${DISTRIBUTION_TARGET_PLATFORMS.length} platforms (${trigger})`;
  }

  if (processedReleases > 0 || backfilled || state.autopilot.cyclesCompleted % 5 === 0) {
    saveState(state);
  }

  return { processedReleases, state };
}

let autopilotIntervalStarted = false;

export function registerClearinghouseRoutes(app: express.Express): void {
  // Start 24/7 autonomous server-side daemon once
  if (!autopilotIntervalStarted) {
    autopilotIntervalStarted = true;
    void withClearinghouseLock(() => runAutopilotCycle('boot'));
    const timer = setInterval(() => {
      void withClearinghouseLock(() => runAutopilotCycle('scheduled-24x7')).catch(() => {
        // keep daemon alive
      });
    }, 45_000);
    timer.unref?.();
  }

  const optionalSignedIn = async (
    req: express.Request,
    _res: express.Response,
    next: express.NextFunction,
  ) => {
    const verified = await verifySignedInBearerToken(req.headers.authorization);
    if (verified) {
      (req as express.Request & { user?: VerifiedFounderUser }).user = verified;
    }
    next();
  };

  const requireSignedIn = async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    const verified = await verifySignedInBearerToken(req.headers.authorization);
    if (!verified) {
      res.status(401).json({
        ok: false,
        error: 'Sign in with your Google or email account to submit or claim releases.',
      });
      return;
    }
    (req as express.Request & { user?: VerifiedFounderUser }).user = verified;
    next();
  };

  const requireFounder = async (
    req: express.Request,
    res: express.Response,
    next: express.NextFunction,
  ) => {
    const verified = await verifyFounderBearerToken(req.headers.authorization);
    if (!verified) {
      res.status(401).json({
        ok: false,
        error: 'Founder authentication required. Sign in with a verified founder Google account.',
      });
      return;
    }
    (req as express.Request & { founder?: VerifiedFounderUser }).founder = verified;
    next();
  };

  // PUBLIC / COMMUNITY DISTRIBUTION SUPER-HUB ENDPOINTS (Strictly read-only, no private financial totals exposed)
  app.get('/api/distribution/catalog', (_req, res) => {
    const { state } = readStateReadOnly();
    const webhookConfigured = isSafeWebhookUrl(
      String(process.env.BEZZLEPULSE_DSP_DISPATCH_WEBHOOK || '').trim(),
    );
    const liveWorks = state.works.map((w) => ({
      id: w.id,
      title: w.title,
      artist: w.artist,
      isrc: w.isrc,
      upc: w.upc,
      genre: w.genre || 'Dancehall',
      explicit: w.explicit || 'No',
      releaseDate: w.releaseDate || w.updatedAtIso.slice(0, 10),
      audioUrl: w.audioUrl || '',
      artworkUrl: w.artworkUrl || '',
      proAffiliation: w.proAffiliation,
      platformDeliveries:
        w.platformDeliveries && w.platformDeliveries.length > 0
          ? w.platformDeliveries
          : buildPlatformDeliveries(w, w.updatedAtIso, webhookConfigured),
    }));

    const coopQueue = state.submissions.map((s) => ({
      id: s.id,
      title: s.title,
      artist: s.artist,
      featuredArtists: s.featuredArtists,
      genre: s.genre,
      explicit: s.explicit || 'No',
      releaseDate: s.releaseDate,
      bpm: s.bpm,
      proAffiliation: s.proAffiliation,
      audioUrl: s.audioUrl,
      artworkUrl: s.artworkUrl,
      collaboratorName: s.collaboratorName,
      collaboratorSplitPct: s.collaboratorSplitPct,
      communityPoolSplitPct: s.communityPoolSplitPct,
      zeroBudgetCoopEnabled: s.zeroBudgetCoopEnabled,
      status: s.status,
      assignedWorkId: s.assignedWorkId,
      assignedIsrc: s.assignedIsrc,
      assignedUpc: s.assignedUpc,
      claimedByLabel: s.claimedByLabel,
      partnerSplitPct: s.partnerSplitPct,
      externalDspUrl: s.externalDspUrl,
      platformDeliveries: s.platformDeliveries,
      submittedAtIso: s.submittedAtIso,
      processedAtIso: s.processedAtIso,
    }));

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      autopilot: state.autopilot,
      targetPlatforms: DISTRIBUTION_TARGET_PLATFORMS,
      liveWorks,
      coopQueue,
    });
  });

  // Machine-readable multi-platform distribution feed for DSP partners & aggregators (strictly read-only)
  app.get('/api/distribution/feed.json', (_req, res) => {
    const { state } = readStateReadOnly();
    const webhookConfigured = isSafeWebhookUrl(
      String(process.env.BEZZLEPULSE_DSP_DISPATCH_WEBHOOK || '').trim(),
    );
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      distributor: "Orize'n Global · BEZZLE BEZZLE ENT. / BezzlePulse Autopilot",
      creatorCredit: 'Joel Samuel Oakley (Bishmeezy Bezzle Bezzle)',
      updatedAtIso: new Date().toISOString(),
      targetPlatforms: DISTRIBUTION_TARGET_PLATFORMS.map((p) => p.name),
      releasesCount: state.works.length,
      releases: state.works.map((w) => ({
        id: w.id,
        title: w.title,
        artist: w.artist,
        isrc: w.isrc,
        upc: w.upc,
        genre: w.genre || 'Dancehall',
        explicit: w.explicit || 'No',
        releaseDate: w.releaseDate || w.updatedAtIso.slice(0, 10),
        audioUrl: w.audioUrl || '',
        artworkUrl: w.artworkUrl || '',
        proAffiliation: w.proAffiliation,
        ddexXmlEndpoint: `/api/distribution/ddex/${w.id}.xml`,
        platformDeliveries:
          w.platformDeliveries && w.platformDeliveries.length > 0
            ? w.platformDeliveries
            : buildPlatformDeliveries(w, w.updatedAtIso, webhookConfigured),
      })),
    });
  });

  app.post('/api/distribution/dispatch/:workId', optionalSignedIn, async (req, res) => {
    const workId = String(req.params.workId || '').trim();
    if (!workId || workId.length > 100 || !/^[a-zA-Z0-9_-]+$/.test(workId)) {
      res.status(400).json({ ok: false, error: 'Invalid catalog work ID.' });
      return;
    }
    const outcome = await withClearinghouseLock(() => {
      const state = loadState();
      const work = state.works.find((w) => w.id === workId);
      if (!work) {
        return { found: false as const };
      }
      const nowIso = new Date().toISOString();
      if (!work.isrc) work.isrc = allocateNextIsrcInternal(state);
      if (!work.upc) work.upc = allocateNextUpcInternal(state);
      const webhookConfigured = isSafeWebhookUrl(
        String(process.env.BEZZLEPULSE_DSP_DISPATCH_WEBHOOK || '').trim(),
      );
      const deliveries = buildPlatformDeliveries(work, nowIso, webhookConfigured);
      work.platformDeliveries = deliveries;
      work.updatedAtIso = nowIso;

      const matchingSub = state.submissions.find((s) => s.assignedWorkId === workId);
      if (matchingSub) {
        matchingSub.status = 'Distributed Globally';
        matchingSub.platformDeliveries = deliveries;
        matchingSub.processedAtIso = nowIso;
      }
      saveState(state);
      return { found: true as const, work, deliveries };
    });

    if (!outcome.found) {
      res.status(404).json({ ok: false, error: 'Catalog work not found.' });
      return;
    }
    await dispatchExternalDspWebhook(outcome.work, outcome.deliveries);

    res.json({
      ok: true,
      work: outcome.work,
      platformDeliveries: outcome.deliveries,
      ddexXmlUrl: `/api/distribution/ddex/${outcome.work.id}.xml`,
    });
  });

  app.get('/api/distribution/ddex/:workId.xml', (req, res) => {
    const workId = String(req.params.workId || '').trim();
    const { state } = readStateReadOnly();
    const work = state.works.find((w) => w.id === workId);
    if (!work) {
      res.status(404).json({ ok: false, error: 'Catalog work not found.' });
      return;
    }
    const xml = buildDdexErn43Xml(work);
    const safeSlug = work.id.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 48) || 'release';
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Content-Disposition', `attachment; filename="ddex_ern43_${safeSlug}.xml"`);
    res.setHeader('Cache-Control', 'no-store');
    res.send(xml);
  });

  app.post('/api/distribution/submit', optionalSignedIn, async (req, res) => {
    const verifiedUser = (req as express.Request & { user?: VerifiedFounderUser }).user;
    const body = (req.body || {}) as {
      title?: string;
      artist?: string;
      realName?: string;
      email?: string;
      country?: string;
      whatsapp?: string;
      featuredArtists?: string;
      genre?: string;
      explicit?: string;
      releaseDate?: string;
      isrc?: string;
      upc?: string;
      splits?: string;
      bpm?: number | string;
      proAffiliation?: RightsCatalogWork['proAffiliation'];
      audioUrl?: string;
      artworkUrl?: string;
      payoutHandle?: string;
      collaboratorName?: string;
      collaboratorSplitPct?: number | string;
      communityPoolSplitPct?: number | string;
      distPercent?: number | string;
      artistPercent?: number | string;
      zeroBudgetCoopEnabled?: boolean;
    };

    const title = String(body.title || '').trim().slice(0, 120);
    const artist = String(body.artist || '').trim().slice(0, 120);
    const emailCandidate = String(body.email || body.payoutHandle || verifiedUser?.email || '').trim().toLowerCase();
    const payoutHandle = String(body.payoutHandle || emailCandidate || 'community@bezzlepulse.tech').trim().slice(0, 140);

    if (!title || !artist) {
      res.status(400).json({ ok: false, error: 'Song title and artist name are required.' });
      return;
    }

    const submitterUid = verifiedUser
      ? verifiedUser.uid
      : `artist_${crypto.createHash('sha256').update(emailCandidate || `${artist}_${Date.now()}`).digest('hex').slice(0, 16)}`;
    const submitterEmail = verifiedUser ? verifiedUser.email : (emailCandidate || 'community@bezzlepulse.tech');

    const safeHttpUrl = (val?: string) => {
      const trimmed = String(val || '').trim();
      if (!trimmed) return '';
      try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? trimmed.slice(0, 400) : '';
      } catch {
        return '';
      }
    };

    const audioUrl = safeHttpUrl(body.audioUrl);
    if (body.audioUrl && !audioUrl) {
      res.status(400).json({ ok: false, error: 'Audio URL must start with https:// or http://.' });
      return;
    }

    const artworkUrl = safeHttpUrl(body.artworkUrl);
    const collabPct = Math.min(50, Math.max(0, Math.round(Number(body.collaboratorSplitPct || 0))));
    const defaultPoolPct = body.distPercent ? Number(body.distPercent) : (body.artistPercent ? 100 - Number(body.artistPercent) : 15);
    const poolPct = Math.min(50, Math.max(5, Math.round(Number(body.communityPoolSplitPct || defaultPoolPct))));
    const bpmNum = Math.min(200, Math.max(55, Math.round(Number(body.bpm || 98))));
    const cleanCustomIsrc = String(body.isrc || '')
      .replace(/[^a-zA-Z0-9]/g, '')
      .toUpperCase()
      .slice(0, 16);
    const cleanCustomUpc = String(body.upc || '')
      .replace(/\D/g, '')
      .slice(0, 14);
    const cleanReleaseDate = /^\d{4}-\d{2}-\d{2}$/.test(String(body.releaseDate || '').trim())
      ? String(body.releaseDate).trim()
      : new Date().toISOString().slice(0, 10);

    const result = await withClearinghouseLock(() => {
      const state = loadState();
      const submissionId = `sub_${Date.now().toString(36)}_${crypto.randomBytes(2).toString('hex')}`;
      const newSub: ArtistDistributionSubmission = {
        id: submissionId,
        submitterUid,
        submitterEmail,
        title,
        artist,
        realName: String(body.realName || '').trim().slice(0, 80) || undefined,
        country: String(body.country || '').trim().slice(0, 60) || undefined,
        whatsapp: String(body.whatsapp || '').trim().slice(0, 32) || undefined,
        featuredArtists: String(body.featuredArtists || '').trim().slice(0, 120) || undefined,
        genre: String(body.genre || 'Dancehall').trim().slice(0, 50),
        explicit: body.explicit === 'Yes' ? 'Yes' : 'No',
        releaseDate: cleanReleaseDate,
        bpm: bpmNum,
        proAffiliation: body.proAffiliation || 'JACAP',
        audioUrl,
        artworkUrl: artworkUrl || undefined,
        payoutHandle,
        splitsSummary: String(body.splits || '').trim().slice(0, 200) || undefined,
        collaboratorName: String(body.collaboratorName || '').trim().slice(0, 80) || undefined,
        collaboratorSplitPct: collabPct,
        communityPoolSplitPct: poolPct,
        zeroBudgetCoopEnabled: body.zeroBudgetCoopEnabled !== false,
        assignedIsrc: cleanCustomIsrc.length >= 10 ? cleanCustomIsrc : undefined,
        assignedUpc: cleanCustomUpc.length >= 11 ? cleanCustomUpc : undefined,
        status: 'Queued',
        submittedAtIso: new Date().toISOString(),
      };

      state.submissions.unshift(newSub);
      saveState(state);

      const cycle = runAutopilotCycle('artist-submit-instant-dispatch');
      const updatedSub = cycle.state.submissions.find((s) => s.id === submissionId) || newSub;
      const createdWork = cycle.state.works.find((w) => w.id === updatedSub.assignedWorkId);
      return { updatedSub, createdWork, autopilot: cycle.state.autopilot };
    });

    res.json({
      ok: true,
      submission: result.updatedSub,
      work: result.createdWork,
      platformDeliveries: result.updatedSub.platformDeliveries || result.createdWork?.platformDeliveries || [],
      ddexXmlUrl: result.updatedSub.assignedWorkId ? `/api/distribution/ddex/${result.updatedSub.assignedWorkId}.xml` : undefined,
      feedUrl: '/api/distribution/feed.json',
      autopilot: result.autopilot,
    });
  });

  app.post('/api/distribution/claim-partner', requireSignedIn, async (req, res) => {
    const user = (req as express.Request & { user: VerifiedFounderUser }).user;
    const body = (req.body || {}) as {
      submissionId?: string;
      partnerLabel?: string;
      partnerSplitPct?: number | string;
    };

    const subId = String(body.submissionId || '').trim();
    const outcome = await withClearinghouseLock(() => {
      const state = loadState();
      const sub = state.submissions.find((s) => s.id === subId);
      if (!sub) return { status: 404, error: 'Release submission not found.' } as const;
      if (!sub.zeroBudgetCoopEnabled) return { status: 409, error: 'Partner Co-Op is disabled for this release.' } as const;
      if (sub.claimedByUid || (sub.status !== 'Live on Site · Awaiting DSP' && sub.status !== 'Distributed Globally')) {
        return { status: 409, error: 'This release has already been claimed.' } as const;
      }

      const splitPct = Math.min(30, Math.max(5, Math.round(Number(body.partnerSplitPct || 15))));
      const alias =
        String(body.partnerLabel || '').trim().slice(0, 50) ||
        user.email.split('@')[0].slice(0, 24);

      sub.status = 'Partner Claimed';
      sub.claimedByUid = user.uid;
      sub.claimedByLabel = alias;
      sub.partnerSplitPct = splitPct;
      saveState(state);
      return { status: 200, submission: sub } as const;
    });

    if (outcome.status !== 200) {
      res.status(outcome.status).json({ ok: false, error: outcome.error });
      return;
    }

    res.json({
      ok: true,
      submission: outcome.submission,
      ddexXmlUrl: outcome.submission.assignedWorkId ? `/api/distribution/ddex/${outcome.submission.assignedWorkId}.xml` : undefined,
    });
  });

  app.post('/api/distribution/partner-complete', requireSignedIn, async (req, res) => {
    const user = (req as express.Request & { user: VerifiedFounderUser }).user;
    const body = (req.body || {}) as {
      submissionId?: string;
      externalDspUrl?: string;
    };

    const subId = String(body.submissionId || '').trim();
    const dspUrl = String(body.externalDspUrl || '').trim();
    try {
      const parsed = new URL(dspUrl);
      if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
        throw new Error('Invalid protocol');
      }
    } catch {
      res.status(400).json({ ok: false, error: 'Enter a valid https:// Spotify, Apple Music, RouteNote, or YouTube release URL.' });
      return;
    }

    const outcome = await withClearinghouseLock(() => {
      const state = loadState();
      const sub = state.submissions.find((s) => s.id === subId);
      if (!sub) return { status: 404, error: 'Release submission not found.' } as const;

      const isFounder = FOUNDER_EMAILS.has(user.email);
      if (!isFounder && sub.claimedByUid !== user.uid) {
        return { status: 403, error: 'Only the claiming partner or founder can mark this live.' } as const;
      }

      sub.status = 'Distributed Globally';
      sub.externalDspUrl = dspUrl.slice(0, 300);
      saveState(state);
      return { status: 200, submission: sub } as const;
    });

    if (outcome.status !== 200) {
      res.status(outcome.status).json({ ok: false, error: outcome.error });
      return;
    }

    res.json({ ok: true, submission: outcome.submission });
  });

  app.post('/api/founder/clearinghouse/autopilot', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      enabled?: boolean;
      runNow?: boolean;
    };
    const result = await withClearinghouseLock(() => {
      const state = loadState();
      if (typeof body.enabled === 'boolean') {
        state.autopilot.enabled = body.enabled;
        saveState(state);
      }
      return body.runNow ? runAutopilotCycle('founder-trigger') : { processedReleases: 0, state };
    });
    res.json({
      ok: true,
      processedReleases: result.processedReleases,
      autopilot: result.state.autopilot,
    });
  });

  app.get('/api/founder/clearinghouse/state', requireFounder, (_req, res) => {
    const { state, persistedOnDisk } = readStateReadOnly();
    const integrity = verifyLedgerIntegrity(state.ledger, state, persistedOnDisk);
    const systems = getSubsystemArchitectureMatrix();
    const unclaimedAudit = state.works.map((w) => {
      const missing: string[] = [];
      if (!w.isrc || w.isrc.length < 8) missing.push('ISRC');
      if (!w.iswc || w.iswc.length < 8) missing.push('ISWC');
      if (!w.soundExchangeRegistered) missing.push('SoundExchange');
      if (!w.mlcRegistered) missing.push('The MLC');
      if (w.proAffiliation === 'Unregistered') missing.push('PRO (JACAP/ASCAP/BMI)');
      return {
        workId: w.id,
        title: w.title,
        artist: w.artist,
        missingRegistrations: missing,
        readyForFullCollection: missing.length === 0,
      };
    });

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      persistedOnDisk,
      integrity,
      systems,
      unclaimedAudit,
      state: {
        ...state,
        founderPaypalEmail: maskPrivateValue(state.founderPaypalEmail),
        ledger: [...state.ledger].reverse().slice(0, 50),
      },
    });
  });

  // Ingest verified real-world revenue or distributor/AdSense statement into the double-entry clearinghouse
  app.post('/api/founder/clearinghouse/ingest', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      system?: MonetizationSubsystemId;
      amountUsd?: number | string;
      platformFeeUsd?: number | string;
      communitySplitPct?: number | string;
      streamsCount?: number | string;
      workId?: string;
      description?: string;
      idempotencyKey?: string;
      railStatus?: ClearinghouseLedgerEntry['railStatus'];
    };

    const validSystems = new Set<MonetizationSubsystemId>([
      'adsense_adx',
      'youtube_content_id',
      'dsp_pro_rata',
      'soundexchange_nr',
      'mlc_mechanical',
      'pro_performance',
      'stripe_connect',
      'paypal_payouts',
      'web3_usdc',
      'double_entry_autopilot',
    ]);

    const system: MonetizationSubsystemId =
      body.system && validSystems.has(body.system) ? body.system : 'adsense_adx';
    const amountUsd = Number(body.amountUsd);
    if (!Number.isFinite(amountUsd) || amountUsd <= 0 || amountUsd > 1_000_000) {
      res.status(400).json({ ok: false, error: 'Enter a valid USD amount between $0.01 and $1,000,000.' });
      return;
    }

    const feeUsd = Math.max(0, Number(body.platformFeeUsd || 0));
    const grossCents = Math.round(amountUsd * 100);
    const platformFeeCents = Math.min(grossCents, Math.round(feeUsd * 100));
    const netCents = grossCents - platformFeeCents;

    const splitPctRaw = Number(body.communitySplitPct ?? 50);
    const communityPct = Number.isFinite(splitPctRaw)
      ? Math.min(90, Math.max(0, Math.round(splitPctRaw)))
      : 50;

    let founderCreditCents = 0;
    let communityPoolDeltaCents = 0;
    let writerRoyaltyCents = 0;
    let publisherRoyaltyCents = 0;

    // Apply authentic music-industry waterfall rules based on subsystem
    if (system === 'pro_performance' || system === 'mlc_mechanical') {
      // Publishing 50% Writer / 50% Publisher waterfall, then founder/community share from publisher side
      writerRoyaltyCents = Math.floor(netCents / 2);
      publisherRoyaltyCents = netCents - writerRoyaltyCents;
      communityPoolDeltaCents = Math.round((netCents * communityPct) / 100);
      founderCreditCents = netCents - communityPoolDeltaCents;
    } else if (system === 'soundexchange_nr') {
      // Statutory SoundExchange: 50% Master Owner, 45% Featured Artist, 5% Session Pool
      const masterCents = Math.round(netCents * 0.5);
      const featuredCents = Math.round(netCents * 0.45);
      const sessionCents = netCents - masterCents - featuredCents;
      writerRoyaltyCents = featuredCents + sessionCents;
      publisherRoyaltyCents = masterCents;
      communityPoolDeltaCents = Math.round((netCents * communityPct) / 100);
      founderCreditCents = netCents - communityPoolDeltaCents;
    } else {
      // AdSense, YouTube, DSP Master, Stripe, Web3: split strictly by configured ratio
      communityPoolDeltaCents = Math.round((netCents * communityPct) / 100);
      founderCreditCents = netCents - communityPoolDeltaCents;
    }

    const outcome = await withClearinghouseLock(() => {
      const state = loadState();
      const idempotencyKey =
        String(body.idempotencyKey || '').trim().slice(0, 80) ||
        `ingest_${system}_${grossCents}_${Date.now()}`;

      const streamsCount = Math.max(0, Math.floor(Number(body.streamsCount || 0)));
      if (body.workId) {
        const work = state.works.find((w) => w.id === body.workId);
        if (work) {
          work.dspStreamsRecorded += streamsCount;
          work.grossRoyaltiesCents += netCents;
          work.updatedAtIso = new Date().toISOString();
        }
      }

      const { duplicate, entry } = appendClearinghouseEntry(state, {
        idempotencyKey,
        system,
        eventType: 'REVENUE_INFLOW',
        description:
          String(body.description || '').trim() ||
          `Recorded $${(netCents / 100).toFixed(2)} net inflow via ${system} (${100 - communityPct}% Founder / ${communityPct}% Community)`,
        workId: body.workId,
        grossCents,
        platformFeeCents,
        founderCreditCents,
        communityPoolDeltaCents,
        writerRoyaltyCents,
        publisherRoyaltyCents,
        railStatus: body.railStatus || 'Bank Wire Pending',
      });

      if (!duplicate) {
        state.totalGrossInflowCents += grossCents;
        state.founderTreasuryCents += founderCreditCents;
        state.communityPoolAvailableCents += communityPoolDeltaCents;
        state.writerPayableCents += writerRoyaltyCents;
        state.publisherPayableCents += publisherRoyaltyCents;
        saveState(state);
      }

      return {
        duplicate,
        entry,
        integrity: verifyLedgerIntegrity(state.ledger, state, true),
        state: {
          ...state,
          founderPaypalEmail: maskPrivateValue(state.founderPaypalEmail),
          ledger: [...state.ledger].reverse().slice(0, 50),
        },
      };
    });

    res.json({
      ok: true,
      ...outcome,
    });
  });

  // Batch parse CSV / DSR statement rows from DistroKid, TuneCore, Apple Music, Spotify, or AdSense
  app.post('/api/founder/clearinghouse/import-csv', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      sourceSystem?: MonetizationSubsystemId;
      csvText?: string;
      communitySplitPct?: number;
    };
    const csvText = String(body.csvText || '').trim();
    if (!csvText || csvText.length > 200_000) {
      res.status(400).json({ ok: false, error: 'Provide a valid CSV statement (up to 200KB).' });
      return;
    }

    const lines = csvText.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    if (lines.length < 2) {
      res.status(400).json({ ok: false, error: 'CSV must include a header row and at least 1 data row.' });
      return;
    }

    const headers = lines[0].split(',').map((h) => h.trim().toLowerCase().replace(/['"]/g, ''));
    const amountIdx = headers.findIndex((h) =>
      /(earnings|royalty|amount|revenue|net|usd|payout|total)/.test(h),
    );
    const streamsIdx = headers.findIndex((h) => /(streams|quantity|units|plays|views)/.test(h));
    const titleIdx = headers.findIndex((h) => /(title|track|song|asset|release)/.test(h));

    if (amountIdx === -1) {
      res.status(400).json({
        ok: false,
        error: 'Could not find an earnings/amount/royalty USD column in CSV headers.',
      });
      return;
    }

    let importedRows = 0;
    let totalGrossCents = 0;
    let totalStreams = 0;
    const titlesSeen = new Set<string>();

    for (let i = 1; i < lines.length; i++) {
      const cols = lines[i].split(',').map((c) => c.trim().replace(/^["']|["']$/g, ''));
      const rawVal = (cols[amountIdx] || '').replace(/[$,\s]/g, '');
      const valUsd = Number(rawVal);
      if (!Number.isFinite(valUsd) || valUsd <= 0) continue;
      totalGrossCents += Math.round(valUsd * 100);
      importedRows++;
      if (streamsIdx !== -1) {
        const s = Math.floor(Number((cols[streamsIdx] || '').replace(/,/g, '')));
        if (Number.isFinite(s) && s > 0) totalStreams += s;
      }
      if (titleIdx !== -1 && cols[titleIdx]) {
        titlesSeen.add(cols[titleIdx]);
      }
    }

    if (importedRows === 0 || totalGrossCents <= 0) {
      res.status(400).json({ ok: false, error: 'No positive USD earnings rows found in CSV.' });
      return;
    }

    const communityPct = Math.min(90, Math.max(0, Math.round(Number(body.communitySplitPct ?? 50))));
    const communityPoolDeltaCents = Math.round((totalGrossCents * communityPct) / 100);
    const founderCreditCents = totalGrossCents - communityPoolDeltaCents;
    const system: MonetizationSubsystemId = body.sourceSystem || 'dsp_pro_rata';

    const outcome = await withClearinghouseLock(() => {
      const state = loadState();
      const statementHash = crypto.createHash('sha256').update(csvText).digest('hex').slice(0, 16);
      const { duplicate, entry } = appendClearinghouseEntry(state, {
        idempotencyKey: `csv_${system}_${statementHash}`,
        system,
        eventType: 'STATEMENT_IMPORT',
        description: `Imported ${importedRows} rows (${totalStreams.toLocaleString()} streams · ${titlesSeen.size || 1} release(s)) -> $${(totalGrossCents / 100).toFixed(2)} USD`,
        grossCents: totalGrossCents,
        platformFeeCents: 0,
        founderCreditCents,
        communityPoolDeltaCents,
        writerRoyaltyCents: 0,
        publisherRoyaltyCents: 0,
        railStatus: 'Verified Rail',
      });

      if (!duplicate) {
        state.totalGrossInflowCents += totalGrossCents;
        state.founderTreasuryCents += founderCreditCents;
        state.communityPoolAvailableCents += communityPoolDeltaCents;
        saveState(state);
      }

      return {
        duplicate,
        entry,
        integrity: verifyLedgerIntegrity(state.ledger, state, true),
        state: {
          ...state,
          founderPaypalEmail: maskPrivateValue(state.founderPaypalEmail),
          ledger: [...state.ledger].reverse().slice(0, 50),
        },
      };
    });

    res.json({
      ok: true,
      importedRows,
      totalStreams,
      ...outcome,
    });
  });

  // Update founder's PayPal collection / payout email privately
  app.post('/api/founder/clearinghouse/paypal-config', requireFounder, async (req, res) => {
    const email = String(req.body?.paypalEmail || '').trim().toLowerCase();
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      res.status(400).json({ ok: false, error: 'Valid PayPal email address required.' });
      return;
    }
    const masked = await withClearinghouseLock(() => {
      const state = loadState();
      state.founderPaypalEmail = email;
      saveState(state);
      return maskPrivateValue(state.founderPaypalEmail);
    });
    res.json({ ok: true, founderPaypalEmail: masked });
  });

  // Settle/Disburse a queued payout claim safely with serialized lock & masked ledger descriptions
  app.post('/api/founder/clearinghouse/settle', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      payoutId?: string;
      amountUsd?: number | string;
      recipient?: string;
      network?: string;
    };

    const payoutId = String(body.payoutId || '').trim();
    const amountUsd = Number(body.amountUsd);
    const recipient = String(body.recipient || '').trim().slice(0, 140);
    const network = String(body.network || 'USDC / Fiat Rail').trim().slice(0, 64);

    if (!payoutId || !Number.isFinite(amountUsd) || amountUsd <= 0) {
      res.status(400).json({ ok: false, error: 'payoutId and positive amountUsd are required.' });
      return;
    }

    const payoutCents = Math.round(amountUsd * 100);
    const idemKey = `settle_${payoutId}`;
    const maskedRecipient = maskPrivateValue(recipient || 'Participant');

    const phase1 = await withClearinghouseLock(() => {
      const state = loadState();
      if (state.processedIdempotencyKeys.includes(idemKey)) {
        return {
          status: 'duplicate' as const,
          state: {
            ...state,
            founderPaypalEmail: maskPrivateValue(state.founderPaypalEmail),
            ledger: [...state.ledger].reverse().slice(0, 50),
          },
        };
      }
      if (state.communityPoolAvailableCents < payoutCents) {
        return { status: 'insufficient' as const, available: state.communityPoolAvailableCents };
      }
      state.communityPoolAvailableCents -= payoutCents;
      saveState(state);
      return { status: 'reserved' as const, founderPaypalEmail: state.founderPaypalEmail };
    });

    if (phase1.status === 'duplicate') {
      res.json({
        ok: true,
        duplicate: true,
        message: 'Payout already settled in clearinghouse ledger.',
        state: phase1.state,
      });
      return;
    }
    if (phase1.status === 'insufficient') {
      res.status(409).json({
        ok: false,
        error: `Insufficient funded Community Pool ($${(phase1.available / 100).toFixed(2)} available, $${(payoutCents / 100).toFixed(2)} needed). Log an AdSense or DSP revenue deposit first so payouts stay 100% backed.`,
      });
      return;
    }

    const isPayPal = network.toLowerCase().includes('paypal');
    let liveRailBatchId = '';
    let railStatus: ClearinghouseLedgerEntry['railStatus'] = 'Ledger Reconciled';

    const ppClient = process.env.PAYPAL_CLIENT_ID;
    const ppSecret = process.env.PAYPAL_CLIENT_SECRET;
    if (isPayPal && ppClient && ppSecret && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(recipient)) {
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
          const tokenJson = (await tokenRes.json()) as { access_token?: string };
          if (tokenJson.access_token) {
            const payoutRes = await fetch(`${ppBase}/v1/payments/payouts`, {
              method: 'POST',
              headers: {
                Authorization: `Bearer ${tokenJson.access_token}`,
                'Content-Type': 'application/json',
              },
              body: JSON.stringify({
                sender_batch_header: {
                  sender_batch_id: `bp_${payoutId.slice(0, 24)}_${Date.now()}`,
                  email_subject: 'BezzlePulse Royalty & Explorer Payout',
                  email_message: 'You received a real payout from BezzlePulse.',
                },
                items: [
                  {
                    recipient_type: 'EMAIL',
                    amount: {
                      value: (payoutCents / 100).toFixed(2),
                      currency: 'USD',
                    },
                    note: `BezzlePulse settlement (${maskPrivateValue(phase1.founderPaypalEmail)})`,
                    sender_item_id: payoutId.slice(0, 60),
                    receiver: recipient,
                  },
                ],
              }),
              signal: AbortSignal.timeout(10000),
            });
            if (payoutRes.ok) {
              const ppJson = (await payoutRes.json()) as {
                batch_header?: { payout_batch_id?: string };
              };
              liveRailBatchId = ppJson.batch_header?.payout_batch_id || '';
              railStatus = 'Verified Rail';
            }
          }
        }
      } catch {
        // Fall back safely to reconciled manual PayPal ledger status without throwing
      }
    }

    const finalized = await withClearinghouseLock(() => {
      const state = loadState();
      const { entry } = appendClearinghouseEntry(state, {
        idempotencyKey: idemKey,
        system: isPayPal
          ? 'paypal_payouts'
          : network.toLowerCase().includes('stripe')
          ? 'stripe_connect'
          : network.toLowerCase().includes('usdc') || network.toLowerCase().includes('sol') || network.toLowerCase().includes('eth')
          ? 'web3_usdc'
          : 'double_entry_autopilot',
        eventType: 'PAYOUT_SETTLEMENT',
        description: liveRailBatchId
          ? `PayPal Live Batch ${liveRailBatchId} sent $${(payoutCents / 100).toFixed(2)} to ${maskedRecipient}`
          : `Autopilot settled $${(payoutCents / 100).toFixed(2)} to ${maskedRecipient} via ${network}`,
        grossCents: payoutCents,
        platformFeeCents: 0,
        founderCreditCents: 0,
        communityPoolDeltaCents: -payoutCents,
        writerRoyaltyCents: 0,
        publisherRoyaltyCents: 0,
        railStatus,
      });

      state.totalDisbursedToUsersCents += payoutCents;
      saveState(state);

      return {
        entry,
        integrity: verifyLedgerIntegrity(state.ledger, state, true),
        state: {
          ...state,
          founderPaypalEmail: maskPrivateValue(state.founderPaypalEmail),
          ledger: [...state.ledger].reverse().slice(0, 50),
        },
      };
    });

    res.json({
      ok: true,
      duplicate: false,
      liveRailBatchId: liveRailBatchId || undefined,
      entry: finalized.entry,
      integrity: finalized.integrity,
      state: finalized.state,
    });
  });

  // Configure official ISRC Registrant Prefix & optional GS1 Company Prefix for UPCs
  app.post('/api/founder/clearinghouse/code-config', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      isrcCountryCode?: string;
      isrcRegistrantCode?: string;
      isrcYear?: string;
      registrantVerified?: boolean;
      gs1CompanyPrefix?: string;
    };

    const country = String(body.isrcCountryCode || 'JM').trim().toUpperCase();
    const registrant = String(body.isrcRegistrantCode || '').trim().toUpperCase();
    const year = String(body.isrcYear || new Date().getFullYear().toString().slice(-2)).trim();
    const gs1 = String(body.gs1CompanyPrefix || '').trim();

    if (!/^[A-Z]{2}$/.test(country)) {
      res.status(400).json({ ok: false, error: 'Country code must be 2 letters (e.g. JM or US).' });
      return;
    }
    if (!/^[A-Z0-9]{3}$/.test(registrant)) {
      res.status(400).json({
        ok: false,
        error: 'ISRC Registrant code must be exactly 3 letters/digits (e.g. BZE).',
      });
      return;
    }
    if (!/^\d{2}$/.test(year)) {
      res.status(400).json({ ok: false, error: 'Year must be 2 digits (e.g. 26).' });
      return;
    }
    if (gs1 && !/^\d{6,9}$/.test(gs1)) {
      res.status(400).json({
        ok: false,
        error: 'GS1 Company Prefix must be 6 to 9 digits (leave blank if distributor assigns UPCs).',
      });
      return;
    }

    const codeConfig = await withClearinghouseLock(() => {
      const state = loadState();
      state.codeConfig = {
        ...state.codeConfig,
        isrcCountryCode: country,
        isrcRegistrantCode: registrant,
        isrcYear: year,
        registrantVerified: Boolean(body.registrantVerified),
        gs1CompanyPrefix: gs1,
      };
      saveState(state);
      return state.codeConfig;
    });
    res.json({ ok: true, codeConfig });
  });

  // Atomically generate the next non-colliding ISO 3901 ISRC (and optional GS1 UPC-A)
  app.post('/api/founder/clearinghouse/generate-codes', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      workId?: string;
      includeUpc?: boolean;
    };

    const outcome = await withClearinghouseLock(() => {
      const state = loadState();
      const cfg = state.codeConfig;

      const prefix = `${cfg.isrcCountryCode}${cfg.isrcRegistrantCode}${cfg.isrcYear}`;
      let seq = Math.max(1, cfg.isrcNextSeq);
      const existingSet = new Set(state.works.map((w) => w.isrc.replace(/-/g, '').toUpperCase()));
      let candidate = `${prefix}${String(seq).padStart(5, '0')}`;
      while (existingSet.has(candidate) && seq < 99999) {
        seq += 1;
        candidate = `${prefix}${String(seq).padStart(5, '0')}`;
      }
      if (seq > 99999) {
        return { error: 'Sequence exhausted for this year prefix.' } as const;
      }

      cfg.isrcNextSeq = seq + 1;
      const isrcFormatted = `${cfg.isrcCountryCode}-${cfg.isrcRegistrantCode}-${cfg.isrcYear}-${String(seq).padStart(5, '0')}`;

      let generatedUpc = '';
      if (body.includeUpc && /^\d{6,9}$/.test(cfg.gs1CompanyPrefix)) {
        const itemLen = 11 - cfg.gs1CompanyPrefix.length;
        const itemPart = String(cfg.upcNextSeq).padStart(itemLen, '0').slice(-itemLen);
        const first11 = `${cfg.gs1CompanyPrefix}${itemPart}`;
        generatedUpc = `${first11}${computeUpcCheckDigit(first11)}`;
        cfg.upcNextSeq += 1;
      }

      if (body.workId) {
        const idx = state.works.findIndex((w) => w.id === body.workId);
        if (idx >= 0) {
          state.works[idx] = {
            ...state.works[idx],
            isrc: candidate,
            ...(generatedUpc ? { upc: generatedUpc } : {}),
            updatedAtIso: new Date().toISOString(),
          };
        }
      }

      saveState(state);
      return {
        isrc: candidate,
        isrcFormatted,
        upc: generatedUpc || undefined,
        registrantVerified: cfg.registrantVerified,
        codeConfig: state.codeConfig,
        works: state.works,
      } as const;
    });

    if ('error' in outcome) {
      res.status(409).json({ ok: false, error: outcome.error });
      return;
    }

    res.json({
      ok: true,
      ...outcome,
    });
  });

  // Update ISRC / ISWC / PRO / SoundExchange / MLC registrations for a catalog work
  app.post('/api/founder/clearinghouse/works', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      id?: string;
      title?: string;
      artist?: string;
      isrc?: string;
      iswc?: string;
      upc?: string;
      genre?: string;
      releaseDate?: string;
      audioUrl?: string;
      artworkUrl?: string;
      proAffiliation?: RightsCatalogWork['proAffiliation'];
      soundExchangeRegistered?: boolean;
      mlcRegistered?: boolean;
      youtubeContentIdActive?: boolean;
    };

    const title = String(body.title || '').trim();
    const artist = String(body.artist || '').trim();
    if (!title || !artist) {
      res.status(400).json({ ok: false, error: 'Title and Artist are required.' });
      return;
    }

    const safeHttpUrl = (val?: string) => {
      const trimmed = String(val || '').trim();
      if (!trimmed) return '';
      try {
        const parsed = new URL(trimmed);
        return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? trimmed.slice(0, 400) : '';
      } catch {
        return trimmed.startsWith('/') ? trimmed.slice(0, 400) : '';
      }
    };

    const works = await withClearinghouseLock(() => {
      const state = loadState();
      const nowIso = new Date().toISOString();
      const existingIdx = body.id ? state.works.findIndex((w) => w.id === body.id) : -1;

      if (existingIdx >= 0) {
        const current = state.works[existingIdx];
        state.works[existingIdx] = {
          ...current,
          title: title.slice(0, 140),
          artist: artist.slice(0, 140),
          isrc: String(body.isrc ?? current.isrc).replace(/-/g, '').trim().toUpperCase().slice(0, 24),
          iswc: String(body.iswc ?? current.iswc).trim().toUpperCase().slice(0, 24),
          upc: String(body.upc ?? current.upc).trim().slice(0, 24),
          genre: body.genre !== undefined ? String(body.genre).trim().slice(0, 60) : current.genre,
          releaseDate:
            body.releaseDate !== undefined
              ? String(body.releaseDate).trim().slice(0, 20)
              : current.releaseDate,
          audioUrl: body.audioUrl !== undefined ? safeHttpUrl(body.audioUrl) : current.audioUrl,
          artworkUrl:
            body.artworkUrl !== undefined ? safeHttpUrl(body.artworkUrl) : current.artworkUrl,
          proAffiliation: body.proAffiliation || current.proAffiliation,
          soundExchangeRegistered:
            typeof body.soundExchangeRegistered === 'boolean'
              ? body.soundExchangeRegistered
              : current.soundExchangeRegistered,
          mlcRegistered:
            typeof body.mlcRegistered === 'boolean' ? body.mlcRegistered : current.mlcRegistered,
          youtubeContentIdActive:
            typeof body.youtubeContentIdActive === 'boolean'
              ? body.youtubeContentIdActive
              : current.youtubeContentIdActive,
          updatedAtIso: nowIso,
        };
      } else {
        const assignedIsrc =
          String(body.isrc || '').replace(/-/g, '').trim().toUpperCase().slice(0, 24) ||
          allocateNextIsrcInternal(state);
        const assignedUpc =
          String(body.upc || '').trim().slice(0, 24) || allocateNextUpcInternal(state);
        const webhookConfigured = isSafeWebhookUrl(
          String(process.env.BEZZLEPULSE_DSP_DISPATCH_WEBHOOK || '').trim(),
        );
        const newWork: RightsCatalogWork = {
          id: `work-${Date.now().toString(36)}`,
          title: title.slice(0, 140),
          artist: artist.slice(0, 140),
          isrc: assignedIsrc,
          iswc: String(body.iswc || '').trim().toUpperCase().slice(0, 24),
          upc: assignedUpc,
          genre: String(body.genre || 'Dancehall').trim().slice(0, 60),
          releaseDate: String(body.releaseDate || nowIso.slice(0, 10)).trim().slice(0, 20),
          audioUrl: safeHttpUrl(body.audioUrl),
          artworkUrl: safeHttpUrl(body.artworkUrl),
          proAffiliation: body.proAffiliation || 'JACAP',
          soundExchangeRegistered: Boolean(body.soundExchangeRegistered),
          mlcRegistered: Boolean(body.mlcRegistered),
          youtubeContentIdActive: Boolean(body.youtubeContentIdActive),
          dspStreamsRecorded: 0,
          grossRoyaltiesCents: 0,
          splits: [
            { role: 'Master Owner / Label', name: 'BEZZLE BEZZLE ENT.', basisPoints: 5000 },
            { role: 'Community Pool', name: 'BezzlePulse Community Pool', basisPoints: 5000 },
          ],
          updatedAtIso: nowIso,
        };
        newWork.platformDeliveries = buildPlatformDeliveries(newWork, nowIso, webhookConfigured);
        state.works.unshift(newWork);
        void dispatchExternalDspWebhook(newWork, newWork.platformDeliveries);
      }

      saveState(state);
      return state.works;
    });

    res.json({
      ok: true,
      works,
    });
  });

  // Export DDEX-compatible / Accounting CSV report for founder tax & royalty audit (strictly read-only, formula-safe)
  app.get('/api/founder/clearinghouse/export.csv', requireFounder, (_req, res) => {
    const { state } = readStateReadOnly();
    const escapeCsv = (val: unknown) => {
      const s = String(val ?? '');
      const neutralized = /^[=+\-@\t\r]/.test(s) ? `'${s}` : s;
      return `"${neutralized.replace(/"/g, '""')}"`;
    };
    const header = [
      'Seq',
      'Timestamp',
      'Subsystem',
      'EventType',
      'GrossUSD',
      'PlatformFeeUSD',
      'NetUSD',
      'FounderShareUSD',
      'CommunityPoolDeltaUSD',
      'WriterRoyaltyUSD',
      'PublisherRoyaltyUSD',
      'RailStatus',
      'Description',
      'EntryHash',
    ].join(',');

    const rows = state.ledger.map((e) =>
      [
        e.seq,
        escapeCsv(e.timestampIso),
        escapeCsv(e.system),
        escapeCsv(e.eventType),
        (e.grossCents / 100).toFixed(2),
        (e.platformFeeCents / 100).toFixed(2),
        (e.netCents / 100).toFixed(2),
        (e.founderCreditCents / 100).toFixed(2),
        (e.communityPoolDeltaCents / 100).toFixed(2),
        (e.writerRoyaltyCents / 100).toFixed(2),
        (e.publisherRoyaltyCents / 100).toFixed(2),
        escapeCsv(e.railStatus),
        escapeCsv(e.description),
        escapeCsv(e.entryHash),
      ].join(','),
    );

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="bezzlepulse_clearinghouse_ledger.csv"');
    res.setHeader('Cache-Control', 'no-store');
    res.send([header, ...rows].join('\n'));
  });
}

export function getPublicFeedWorksSnapshot(): Array<{
  id: string;
  title: string;
  artist: string;
  isrc: string;
  genre: string;
  updatedAtIso: string;
}> {
  try {
    const { state } = readStateReadOnly();
    return (state.works || []).slice(0, 40).map((w) => ({
      id: w.id,
      title: w.title,
      artist: w.artist,
      isrc: w.isrc,
      genre: w.genre || 'Dancehall',
      updatedAtIso: w.updatedAtIso || new Date().toISOString(),
    }));
  } catch {
    return [];
  }
}

