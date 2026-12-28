/**
 * ============================================================================
 * Orize'n Global × BezzlePulse — Automated Ad Reinvestment & Campaign Engine
 * ----------------------------------------------------------------------------
 * Organization : Orize'n Global / BEZZLE BEZZLE ENT. (Saint Thomas, Jamaica)
 * Founder      : Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")
 *
 * Automatically earmarks a configurable percentage of the verified Founder
 * Treasury share from confirmed ledger inflows (AdSense/traffic, commerce,
 * royalties, sponsorships) into a dedicated Ad Reinvestment Reserve.
 *
 * Whenever the reserve reaches the founder's trigger threshold, it creates a
 * complete Google Shopping + Meta/TikTok campaign package and queues it for
 * explicit Founder Approval. It NEVER touches the Community Pool or Artist /
 * Writer / Publisher payouts, and NEVER spends real money without connected
 * ad-account credentials and explicit founder approval.
 * ============================================================================
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { COMMERCE_CATALOG } from './commerce.ts';
import {
  getOrizenLedgerSnapshotReadOnly,
  setOrizenInflowListener,
  verifyFounderRequest,
  type OrizenLedgerEntry,
  type OrizenRevenueStream,
} from './orizenMonetization.ts';

export type CampaignChannelSplit = 'combined_google_meta' | 'google_only' | 'meta_only';

export interface AdReinvestmentPolicy {
  enabled: boolean;
  /** Percentage earmarked from verified Founder Treasury share (0–50%). */
  reinvestmentPct: number;
  /** Reserve trigger threshold in integer USD cents (default $50.00 = 5000). */
  autoCampaignThresholdCents: number;
  channelSplit: CampaignChannelSplit;
  eligibleStreams: OrizenRevenueStream[];
}

export interface AdCampaignPackage {
  id: string;
  campaignCode: string;
  createdAtIso: string;
  status: 'Queued for Founder Approval' | 'Approved · Ready for Ad Account' | 'Dispatched via Webhook' | 'Cancelled · Budget Refunded';
  budgetCents: number;
  googleBudgetCents: number;
  metaBudgetCents: number;
  channelSplit: CampaignChannelSplit;
  triggerThresholdCents: number;
  sourceEntryIds: string[];
  sourceStreamBreakdownCents: Record<string, number>;
  featuredProductIds: string[];
  featuredProductTitles: string[];
  targetMarkets: string[];
  landingUrl: string;
  googleMerchantFeedUrl: string;
  metaCatalogCsvUrl: string;
  sitemapUrl: string;
  headlines: string[];
  descriptions: string[];
  keywords: string[];
  approvedAtIso?: string;
  cancelledAtIso?: string;
  webhookDispatchStatus?: string;
}

interface AdReinvestmentState {
  version: number;
  policy: AdReinvestmentPolicy;
  /** Total cumulative cents earmarked from verified Founder Treasury inflows. */
  totalEarmarkedCents: number;
  /** Reserve cents currently unallocated and waiting to hit threshold. */
  reserveAvailableCents: number;
  /** Reserve cents currently committed to Queued or Approved campaigns. */
  totalCommittedCents: number;
  /** Total cents recorded across cancelled campaigns refunded back to reserve. */
  totalRefundedCents: number;
  /** Breakdown of cumulative earmarked cents per verified revenue stream. */
  earmarkedByStreamCents: Record<string, number>;
  /** Exact ledger entry IDs already processed to prevent double-counting. */
  processedEntryIds: string[];
  /** Rotation pointer so consecutive campaigns promote all 10 Marketplace streams. */
  productRotationCursor: number;
  campaigns: AdCampaignPackage[];
  lastSyncedAtIso?: string;
  updatedAtIso: string;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const RESERVE_FILE = path.resolve(DATA_DIR, 'orizen-ad-reinvestment.json');

const ALL_STREAMS: OrizenRevenueStream[] = [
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
];

const TARGET_MARKETS = [
  'Jamaica (Kingston, Montego Bay, Negril, Ocho Rios)',
  'United States (New York, Miami, Atlanta)',
  'United Kingdom (London, Birmingham)',
  'Canada (Toronto, Montreal)',
  'Global Caribbean Diaspora',
];

const DEFAULT_KEYWORDS = [
  'dancehall beat lease wav',
  'custom sound system dubplate',
  'jamaica vip event tickets qr',
  'reggae sync licensing music',
  'jamaican streetwear hoodie',
  'advertise caribbean business',
];

let reserveLockChain: Promise<unknown> = Promise.resolve();
function withAdReserveLock<T>(fn: () => Promise<T> | T): Promise<T> {
  const run = reserveLockChain.then(() => fn(), () => fn());
  reserveLockChain = run.then(
    () => undefined,
    () => undefined,
  );
  return run;
}

function ensureSafePath(filePath: string): void {
  const resolved = path.resolve(filePath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Unsafe storage path rejected.');
  }
}

function resolveDefaultOrigin(): string {
  const configured = String(process.env.APP_URL || '').trim().replace(/\/+$/, '');
  return configured && /^https?:\/\//i.test(configured) ? configured : 'https://bezzlepulse.tech';
}

function createInitialState(): AdReinvestmentState {
  return {
    version: 1,
    policy: {
      enabled: true,
      reinvestmentPct: 15,
      autoCampaignThresholdCents: 5000, // $50.00 USD
      channelSplit: 'combined_google_meta',
      eligibleStreams: [...ALL_STREAMS],
    },
    totalEarmarkedCents: 0,
    reserveAvailableCents: 0,
    totalCommittedCents: 0,
    totalRefundedCents: 0,
    earmarkedByStreamCents: {},
    processedEntryIds: [],
    productRotationCursor: 0,
    campaigns: [],
    updatedAtIso: new Date().toISOString(),
  };
}

/**
 * Strictly READ-ONLY loader: GET endpoints never create or modify disk files.
 */
function readReserveStateReadOnly(): { state: AdReinvestmentState; persistedOnDisk: boolean } {
  try {
    ensureSafePath(RESERVE_FILE);
    if (fs.existsSync(RESERVE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(RESERVE_FILE, 'utf-8')) as AdReinvestmentState;
      if (parsed && typeof parsed.version === 'number' && parsed.policy && Array.isArray(parsed.campaigns)) {
        return { state: parsed, persistedOnDisk: true };
      }
    }
  } catch {
    // Fall back to clean in-memory initial state
  }
  return { state: createInitialState(), persistedOnDisk: false };
}

function loadReserveStateForWrite(): AdReinvestmentState {
  return readReserveStateReadOnly().state;
}

function saveReserveState(state: AdReinvestmentState): void {
  ensureSafePath(RESERVE_FILE);
  fs.mkdirSync(DATA_DIR, { recursive: true });
  state.updatedAtIso = new Date().toISOString();
  const tmpFile = `${RESERVE_FILE}.${process.pid}.${crypto.randomBytes(6).toString('hex')}.tmp`;
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmpFile, RESERVE_FILE);
}

function computeBudgetSplit(budgetCents: number, split: CampaignChannelSplit) {
  if (split === 'google_only') {
    return { googleBudgetCents: budgetCents, metaBudgetCents: 0 };
  }
  if (split === 'meta_only') {
    return { googleBudgetCents: 0, metaBudgetCents: budgetCents };
  }
  const googleBudgetCents = Math.round(budgetCents * 0.6);
  return { googleBudgetCents, metaBudgetCents: budgetCents - googleBudgetCents };
}

function createCampaignPackageFromReserve(
  state: AdReinvestmentState,
  origin: string,
  budgetCents: number,
  sourceEntryIds: string[],
  sourceStreamBreakdownCents: Record<string, number>,
): AdCampaignPackage {
  const count = Math.min(3, COMMERCE_CATALOG.length);
  const picked = [];
  for (let i = 0; i < count; i++) {
    const idx = (state.productRotationCursor + i) % COMMERCE_CATALOG.length;
    picked.push(COMMERCE_CATALOG[idx]);
  }
  state.productRotationCursor = (state.productRotationCursor + count) % COMMERCE_CATALOG.length;

  const dateSlug = new Date().toISOString().slice(0, 10).replace(/-/g, '');
  const code = `CAMP-${dateSlug}-${crypto.randomBytes(2).toString('hex').toUpperCase()}`;
  const { googleBudgetCents, metaBudgetCents } = computeBudgetSplit(budgetCents, state.policy.channelSplit);

  return {
    id: `camp_${crypto.randomUUID()}`,
    campaignCode: code,
    createdAtIso: new Date().toISOString(),
    status: 'Queued for Founder Approval',
    budgetCents,
    googleBudgetCents,
    metaBudgetCents,
    channelSplit: state.policy.channelSplit,
    triggerThresholdCents: state.policy.autoCampaignThresholdCents,
    sourceEntryIds: [...sourceEntryIds],
    sourceStreamBreakdownCents: { ...sourceStreamBreakdownCents },
    featuredProductIds: picked.map((p) => p.id),
    featuredProductTitles: picked.map((p) => p.title),
    targetMarkets: [...TARGET_MARKETS],
    landingUrl: `${origin}/?tab=marketplace&utm_source=orizen_auto_reserve&utm_medium=paid_reinvest&utm_campaign=${encodeURIComponent(code)}`,
    googleMerchantFeedUrl: `${origin}/feeds/google-merchant.xml`,
    metaCatalogCsvUrl: `${origin}/feeds/meta-catalog.csv`,
    sitemapUrl: `${origin}/feeds/sitemap-products.xml`,
    headlines: [
      `Shop ${picked[0]?.categoryLabel.replace(/^\d+\.\s*/, '') || "Orize'n Global"}`,
      "Orize'n Global Official Store",
      'Custom Dubplates & Beat Leases',
      'Jamaica VIP Passes Worldwide',
    ],
    descriptions: [
      `${picked.map((p) => p.title).slice(0, 2).join(' · ')} — direct from Orize'n Global & BEZZLE BEZZLE ENT.`,
      'Auto-funded from verified platform revenue reserves. Ready for Google Shopping, Search & Meta Ads.',
    ],
    keywords: [...DEFAULT_KEYWORDS],
  };
}

function applyEntriesToReserveState(
  state: AdReinvestmentState,
  entries: OrizenLedgerEntry[],
  origin: string,
): { newEntriesProcessed: number; newlyEarmarkedCents: number; campaignsGenerated: AdCampaignPackage[] } {
  const processedSet = new Set(state.processedEntryIds);
  const eligibleSet = new Set(state.policy.eligibleStreams);
  const pct = Math.max(0, Math.min(50, Math.round(state.policy.reinvestmentPct)));

  let newEntriesProcessed = 0;
  let newlyEarmarkedCents = 0;
  const recentSourceIds: string[] = [];
  const recentStreamBreakdown: Record<string, number> = {};

  for (const entry of entries) {
    if (!entry || !entry.id || processedSet.has(entry.id)) continue;
    // Only reserve from positive verified inflows / royalty waterfalls with positive Founder Treasury share
    if (entry.eventType === 'PAYOUT_SETTLEMENT') continue;
    if (!Number.isFinite(entry.founderTreasuryCents) || entry.founderTreasuryCents <= 0) continue;
    if (!eligibleSet.has(entry.stream)) continue;
    if (pct <= 0) continue;

    const reserveCents = Math.floor((entry.founderTreasuryCents * pct) / 100);
    processedSet.add(entry.id);
    newEntriesProcessed += 1;

    if (reserveCents > 0) {
      newlyEarmarkedCents += reserveCents;
      state.totalEarmarkedCents += reserveCents;
      state.reserveAvailableCents += reserveCents;
      state.earmarkedByStreamCents[entry.stream] =
        (state.earmarkedByStreamCents[entry.stream] || 0) + reserveCents;
      recentSourceIds.push(entry.id);
      recentStreamBreakdown[entry.stream] = (recentStreamBreakdown[entry.stream] || 0) + reserveCents;
    }
  }

  state.processedEntryIds = Array.from(processedSet).slice(-5000);
  state.lastSyncedAtIso = new Date().toISOString();

  const campaignsGenerated: AdCampaignPackage[] = [];
  const threshold = Math.max(1000, state.policy.autoCampaignThresholdCents);
  let safetyCounter = 0;
  while (
    state.policy.enabled &&
    state.reserveAvailableCents >= threshold &&
    safetyCounter < 20
  ) {
    safetyCounter += 1;
    state.reserveAvailableCents -= threshold;
    state.totalCommittedCents += threshold;
    const pkg = createCampaignPackageFromReserve(
      state,
      origin,
      threshold,
      recentSourceIds.length > 0 ? recentSourceIds : state.processedEntryIds.slice(-10),
      Object.keys(recentStreamBreakdown).length > 0 ? recentStreamBreakdown : { ...state.earmarkedByStreamCents },
    );
    state.campaigns.unshift(pkg);
    campaignsGenerated.push(pkg);
  }
  if (state.campaigns.length > 100) {
    state.campaigns = state.campaigns.slice(0, 100);
  }

  return { newEntriesProcessed, newlyEarmarkedCents, campaignsGenerated };
}

function buildPublicOriginFromReq(req: express.Request): string {
  const configured = String(process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) return configured;
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '').split(',')[0].trim();
  if (!rawHost) return 'https://bezzlepulse.tech';
  const proto = rawHost.startsWith('localhost') || rawHost.startsWith('127.0.0.1') ? 'http' : 'https';
  return `${proto}://${rawHost}`;
}

export async function syncAdReserveFromVerifiedLedger(origin?: string) {
  const snapshot = getOrizenLedgerSnapshotReadOnly();
  const targetOrigin = origin || resolveDefaultOrigin();
  return withAdReserveLock(() => {
    const state = loadReserveStateForWrite();
    const outcome = applyEntriesToReserveState(state, snapshot.entries, targetOrigin);
    if (outcome.newEntriesProcessed > 0 || outcome.campaignsGenerated.length > 0) {
      saveReserveState(state);
    }
    return {
      ...outcome,
      state,
      ledgerPersistedOnDisk: snapshot.persistedOnDisk,
      totalLedgerEntriesSeen: snapshot.entries.length,
    };
  });
}

function isSafeWebhookUrl(urlStr: string): boolean {
  if (!urlStr) return false;
  try {
    const parsed = new URL(urlStr);
    if (parsed.protocol !== 'https:') return false;
    const host = parsed.hostname.toLowerCase();
    if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.local') || host.startsWith('10.') || host.startsWith('192.168.')) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function registerAdReinvestmentRoutes(app: express.Express): void {
  // Automatically reserve ad budget whenever a real verified inflow lands in the ledger
  setOrizenInflowListener(async (entry) => {
    await withAdReserveLock(() => {
      const state = loadReserveStateForWrite();
      if (!state.policy.enabled) return;
      const outcome = applyEntriesToReserveState(state, [entry], resolveDefaultOrigin());
      if (outcome.newEntriesProcessed > 0 || outcome.campaignsGenerated.length > 0) {
        saveReserveState(state);
      }
    });
  });

  const requireFounder: express.RequestHandler = async (req, res, next) => {
    const verified = await verifyFounderRequest(req);
    if (!verified) {
      res.status(401).json({ ok: false, error: 'Founder authentication required.' });
      return;
    }
    next();
  };

  // Public non-sensitive policy summary (no PII, no exact balances)
  app.get('/api/orizen/ad-reinvestment/public-summary', (req, res) => {
    const { state } = readReserveStateReadOnly();
    const origin = buildPublicOriginFromReq(req);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      enabled: state.policy.enabled,
      reinvestmentPct: state.policy.reinvestmentPct,
      thresholdUsd: Number((state.policy.autoCampaignThresholdCents / 100).toFixed(2)),
      channelSplit: state.policy.channelSplit,
      queuedCampaignsCount: state.campaigns.filter((c) => c.status === 'Queued for Founder Approval').length,
      approvedCampaignsCount: state.campaigns.filter(
        (c) => c.status === 'Approved · Ready for Ad Account' || c.status === 'Dispatched via Webhook',
      ).length,
      feeds: {
        googleMerchantXml: `${origin}/feeds/google-merchant.xml`,
        metaCatalogCsv: `${origin}/feeds/meta-catalog.csv`,
        sitemapXml: `${origin}/feeds/sitemap-products.xml`,
      },
    });
  });

  // Founder-only: strictly READ-ONLY status & campaign queue
  app.get('/api/orizen/ad-reinvestment/status', requireFounder, (_req, res) => {
    const { state, persistedOnDisk } = readReserveStateReadOnly();
    const ledger = getOrizenLedgerSnapshotReadOnly();
    const webhookConfigured = isSafeWebhookUrl(String(process.env.AD_CAMPAIGN_WEBHOOK_URL || '').trim());
    const progressPct = state.policy.autoCampaignThresholdCents > 0
      ? Math.min(100, Math.round((state.reserveAvailableCents / state.policy.autoCampaignThresholdCents) * 100))
      : 0;

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      persistedOnDisk,
      webhookConfigured,
      externalAdSpendNote:
        'All generated campaigns require Founder approval and your linked Google Ads / Meta Ads account credentials to spend real money externally.',
      progressPct,
      ledgerTotalFounderTreasuryCents: ledger.totalFounderTreasuryCents,
      ledgerTotalGrossInflowCents: ledger.totalGrossInflowCents,
      ledgerEntriesCount: ledger.entries.length,
      state,
    });
  });

  // Founder-only: configure reinvestment percentage, trigger threshold, eligible streams & split
  app.post('/api/orizen/ad-reinvestment/policy', requireFounder, async (req, res) => {
    const body = (req.body || {}) as {
      enabled?: boolean;
      reinvestmentPct?: number;
      autoCampaignThresholdUsd?: number;
      channelSplit?: CampaignChannelSplit;
      eligibleStreams?: OrizenRevenueStream[];
    };

    const pctRaw = body.reinvestmentPct;
    const pct =
      pctRaw !== undefined && Number.isFinite(Number(pctRaw))
        ? Math.min(50, Math.max(0, Math.round(Number(pctRaw))))
        : undefined;

    const threshRaw = body.autoCampaignThresholdUsd;
    const thresholdCents =
      threshRaw !== undefined && Number.isFinite(Number(threshRaw))
        ? Math.min(500_000, Math.max(1000, Math.round(Number(threshRaw) * 100)))
        : undefined;

    const validSplits: CampaignChannelSplit[] = ['combined_google_meta', 'google_only', 'meta_only'];
    const split =
      body.channelSplit && validSplits.includes(body.channelSplit) ? body.channelSplit : undefined;

    const eligibleStreams = Array.isArray(body.eligibleStreams)
      ? body.eligibleStreams.filter((s): s is OrizenRevenueStream => ALL_STREAMS.includes(s))
      : undefined;

    const updatedState = await withAdReserveLock(() => {
      const state = loadReserveStateForWrite();
      if (typeof body.enabled === 'boolean') state.policy.enabled = body.enabled;
      if (pct !== undefined) state.policy.reinvestmentPct = pct;
      if (thresholdCents !== undefined) state.policy.autoCampaignThresholdCents = thresholdCents;
      if (split) state.policy.channelSplit = split;
      if (eligibleStreams && eligibleStreams.length > 0) state.policy.eligibleStreams = eligibleStreams;
      saveReserveState(state);
      return state;
    });

    res.json({ ok: true, policy: updatedState.policy, state: updatedState });
  });

  // Founder-only: scan verified ledger inflows idempotently, allocate reserve & auto-queue campaign packages
  app.post('/api/orizen/ad-reinvestment/sync', requireFounder, async (req, res) => {
    const origin = buildPublicOriginFromReq(req);
    const outcome = await syncAdReserveFromVerifiedLedger(origin);
    res.json({
      ok: true,
      newEntriesProcessed: outcome.newEntriesProcessed,
      newlyEarmarkedCents: outcome.newlyEarmarkedCents,
      campaignsGeneratedCount: outcome.campaignsGenerated.length,
      campaignsGenerated: outcome.campaignsGenerated,
      state: outcome.state,
    });
  });

  // Founder-only: approve (ready for ad account / optional webhook) or cancel (refunds reserve atomically)
  app.post('/api/orizen/ad-reinvestment/campaigns/:id/action', requireFounder, async (req, res) => {
    const campaignId = String(req.params.id || '').trim();
    const action = String(req.body?.action || '').trim();
    if (action !== 'approve' && action !== 'cancel') {
      res.status(400).json({ ok: false, error: 'Action must be "approve" or "cancel".' });
      return;
    }

    const phase = await withAdReserveLock(() => {
      const state = loadReserveStateForWrite();
      const target = state.campaigns.find((c) => c.id === campaignId);
      if (!target) return { status: 404 as const, error: 'Campaign package not found.' };

      if (action === 'cancel') {
        if (target.status === 'Cancelled · Budget Refunded') {
          return { status: 409 as const, error: 'Campaign is already cancelled and refunded.' };
        }
        target.status = 'Cancelled · Budget Refunded';
        target.cancelledAtIso = new Date().toISOString();
        state.reserveAvailableCents += target.budgetCents;
        state.totalCommittedCents = Math.max(0, state.totalCommittedCents - target.budgetCents);
        state.totalRefundedCents += target.budgetCents;
        saveReserveState(state);
        return { status: 200 as const, campaign: target, state };
      }

      if (target.status === 'Cancelled · Budget Refunded') {
        return { status: 409 as const, error: 'Cancelled campaigns cannot be approved.' };
      }
      if (target.status === 'Approved · Ready for Ad Account' || target.status === 'Dispatched via Webhook') {
        return { status: 200 as const, campaign: target, state, alreadyApproved: true as const };
      }
      target.status = 'Approved · Ready for Ad Account';
      target.approvedAtIso = new Date().toISOString();
      saveReserveState(state);
      return { status: 200 as const, campaign: target, state, alreadyApproved: false as const };
    });

    if (phase.status !== 200) {
      res.status(phase.status).json({ ok: false, error: phase.error });
      return;
    }

    let webhookResult: string | undefined;
    const webhookUrl = String(process.env.AD_CAMPAIGN_WEBHOOK_URL || '').trim();
    if (action === 'approve' && !phase.alreadyApproved && isSafeWebhookUrl(webhookUrl)) {
      try {
        const resp = await fetch(webhookUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            event: 'orizen_ad_campaign_approved',
            campaign: phase.campaign,
          }),
          signal: AbortSignal.timeout(8000),
        });
        webhookResult = resp.ok ? `Webhook delivered (HTTP ${resp.status})` : `Webhook returned HTTP ${resp.status}`;
        await withAdReserveLock(() => {
          const state = loadReserveStateForWrite();
          const target = state.campaigns.find((c) => c.id === campaignId);
          if (target) {
            target.webhookDispatchStatus = webhookResult;
            if (resp.ok) target.status = 'Dispatched via Webhook';
            saveReserveState(state);
          }
        });
      } catch (err) {
        webhookResult = err instanceof Error ? `Webhook error: ${err.message}` : 'Webhook dispatch failed';
      }
    }

    const refreshed = readReserveStateReadOnly().state;
    const latestCampaign = refreshed.campaigns.find((c) => c.id === campaignId) || phase.campaign;
    res.json({
      ok: true,
      campaign: latestCampaign,
      webhookResult,
      state: refreshed,
    });
  });
}
