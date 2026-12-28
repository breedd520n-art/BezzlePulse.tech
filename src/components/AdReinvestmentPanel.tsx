import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  RefreshCw,
  RotateCcw,
  Save,
  TrendingUp,
  Zap,
} from 'lucide-react';
import { auth } from '../firebase';

type ChannelSplit = 'combined_google_meta' | 'google_only' | 'meta_only';

interface AdCampaignPackage {
  id: string;
  campaignCode: string;
  createdAtIso: string;
  status:
    | 'Queued for Founder Approval'
    | 'Approved · Ready for Ad Account'
    | 'Dispatched via Webhook'
    | 'Cancelled · Budget Refunded';
  budgetCents: number;
  googleBudgetCents: number;
  metaBudgetCents: number;
  channelSplit: ChannelSplit;
  sourceStreamBreakdownCents: Record<string, number>;
  featuredProductTitles: string[];
  targetMarkets: string[];
  landingUrl: string;
  headlines: string[];
  descriptions: string[];
  keywords: string[];
  webhookDispatchStatus?: string;
}

interface AdReinvestmentState {
  policy: {
    enabled: boolean;
    reinvestmentPct: number;
    autoCampaignThresholdCents: number;
    channelSplit: ChannelSplit;
    eligibleStreams: string[];
  };
  totalEarmarkedCents: number;
  reserveAvailableCents: number;
  totalCommittedCents: number;
  totalRefundedCents: number;
  earmarkedByStreamCents: Record<string, number>;
  processedEntryIds: string[];
  campaigns: AdCampaignPackage[];
  lastSyncedAtIso?: string;
}

interface AdReinvestmentPanelProps {
  onToast?: (msg: string) => void;
}

const STREAM_LABELS: Record<string, string> = {
  adsense_adx: 'AdSense / Traffic',
  youtube_content_id: 'YouTube Content ID',
  dsp_streaming: 'Streaming Royalties',
  soundexchange_nr: 'SoundExchange',
  mlc_mechanical: 'The MLC Mechanical',
  pro_performance: 'PRO Performance',
  stripe_commerce: 'Marketplace Card',
  paypal_direct: 'PayPal Direct',
  web3_usdc_bep20: 'USDT BEP-20',
  brand_sponsorship: 'Brand Sponsorship',
};

const fmtUsd = (cents: number) => `$${(Number(cents || 0) / 100).toFixed(2)}`;

export function AdReinvestmentPanel({ onToast }: AdReinvestmentPanelProps) {
  const [state, setState] = useState<AdReinvestmentState | null>(null);
  const [progressPct, setProgressPct] = useState(0);
  const [webhookConfigured, setWebhookConfigured] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSavingPolicy, setIsSavingPolicy] = useState(false);
  const [busyCampaignId, setBusyCampaignId] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [enabledDraft, setEnabledDraft] = useState(true);
  const [pctDraft, setPctDraft] = useState('15');
  const [thresholdDraft, setThresholdDraft] = useState('50');
  const [splitDraft, setSplitDraft] = useState<ChannelSplit>('combined_google_meta');

  const getToken = async () => {
    try {
      return (await auth.currentUser?.getIdToken()) || null;
    } catch {
      return null;
    }
  };

  const applyServerState = (next: AdReinvestmentState) => {
    setState(next);
    setEnabledDraft(next.policy.enabled);
    setPctDraft(String(next.policy.reinvestmentPct));
    setThresholdDraft(String(Math.round(next.policy.autoCampaignThresholdCents / 100)));
    setSplitDraft(next.policy.channelSplit);
    const pct =
      next.policy.autoCampaignThresholdCents > 0
        ? Math.min(100, Math.round((next.reserveAvailableCents / next.policy.autoCampaignThresholdCents) * 100))
        : 0;
    setProgressPct(pct);
  };

  const loadStatus = useCallback(async () => {
    setIsLoading(true);
    setAuthError(null);
    try {
      const token = await getToken();
      if (!token) {
        setAuthError('Sign in with your verified founder account to manage automated ad reserves.');
        return;
      }
      const res = await fetch('/api/orizen/ad-reinvestment/status', {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      const data = (await res.json()) as {
        ok?: boolean;
        state?: AdReinvestmentState;
        webhookConfigured?: boolean;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.state) {
        throw new Error(data.error || 'Unable to load ad reinvestment reserve status.');
      }
      setWebhookConfigured(Boolean(data.webhookConfigured));
      applyServerState(data.state);
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Unable to load reserve status.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadStatus();
  }, [loadStatus]);

  const handleSavePolicy = async () => {
    setIsSavingPolicy(true);
    try {
      const token = await getToken();
      if (!token) throw new Error('Founder sign-in required.');
      const res = await fetch('/api/orizen/ad-reinvestment/policy', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          enabled: enabledDraft,
          reinvestmentPct: Number(pctDraft),
          autoCampaignThresholdUsd: Number(thresholdDraft),
          channelSplit: splitDraft,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; state?: AdReinvestmentState; error?: string };
      if (!res.ok || !data.ok || !data.state) {
        throw new Error(data.error || 'Could not update policy.');
      }
      applyServerState(data.state);
      onToast?.('Automated ad reinvestment policy saved.');
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Policy save failed.');
    } finally {
      setIsSavingPolicy(false);
    }
  };

  const handleSyncAndTrigger = async () => {
    setIsSyncing(true);
    try {
      const token = await getToken();
      if (!token) throw new Error('Founder sign-in required.');
      const res = await fetch('/api/orizen/ad-reinvestment/sync', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as {
        ok?: boolean;
        newEntriesProcessed?: number;
        newlyEarmarkedCents?: number;
        campaignsGeneratedCount?: number;
        state?: AdReinvestmentState;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.state) {
        throw new Error(data.error || 'Sync failed.');
      }
      applyServerState(data.state);
      onToast?.(
        `Synced ${data.newEntriesProcessed || 0} inflow(s), reserved ${fmtUsd(
          data.newlyEarmarkedCents || 0,
        )}, generated ${data.campaignsGeneratedCount || 0} campaign package(s).`,
      );
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to sync verified revenue.');
    } finally {
      setIsSyncing(false);
    }
  };

  const handleCampaignAction = async (id: string, action: 'approve' | 'cancel') => {
    setBusyCampaignId(id);
    try {
      const token = await getToken();
      if (!token) throw new Error('Founder sign-in required.');
      const res = await fetch(`/api/orizen/ad-reinvestment/campaigns/${encodeURIComponent(id)}/action`, {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ action }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        state?: AdReinvestmentState;
        webhookResult?: string;
        error?: string;
      };
      if (!res.ok || !data.ok || !data.state) {
        throw new Error(data.error || 'Action failed.');
      }
      applyServerState(data.state);
      onToast?.(
        action === 'approve'
          ? data.webhookResult || 'Campaign approved & ready for your Google/Meta ad account.'
          : 'Campaign cancelled and exact budget refunded to your Ad Reserve.',
      );
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to update campaign.');
    } finally {
      setBusyCampaignId(null);
    }
  };

  const handleCopyBrief = async (c: AdCampaignPackage) => {
    const brief = [
      `Campaign: ${c.campaignCode}`,
      `Status: ${c.status}`,
      `Budget: ${fmtUsd(c.budgetCents)} (Google ${fmtUsd(c.googleBudgetCents)} / Meta ${fmtUsd(c.metaBudgetCents)})`,
      `Featured Offers: ${c.featuredProductTitles.join(' | ')}`,
      `Target Markets: ${c.targetMarkets.join(', ')}`,
      `Landing URL: ${c.landingUrl}`,
      `Headlines: ${c.headlines.join(' | ')}`,
      `Descriptions: ${c.descriptions.join(' | ')}`,
      `Keywords: ${c.keywords.join(', ')}`,
    ].join('\n');
    try {
      await navigator.clipboard.writeText(brief);
      setCopiedId(c.id);
      onToast?.(`Copied brief for ${c.campaignCode}.`);
      setTimeout(() => setCopiedId((prev) => (prev === c.id ? null : prev)), 2000);
    } catch {
      onToast?.('Could not copy automatically.');
    }
  };

  const streamEntries = Object.entries(state?.earmarkedByStreamCents || {}).filter(([, cents]) => cents > 0);

  return (
    <div className="bg-white border-2 border-[#0F766E]/30 rounded-3xl p-6 sm:p-8 shadow-[0_6px_28px_-8px_rgba(15,118,110,0.14)] space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E3DAC9] pb-5">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#0F766E] text-white flex items-center justify-center shadow-md shrink-0">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#0F766E]">
              Orize&apos;n Global &amp; BezzlePulse · Auto-Funded Growth Reserve
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F2421]">
              Automated Ad Budget &amp; Campaign Trigger System
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5D59] mt-1 max-w-2xl">
              Automatically sets aside your chosen percentage from verified Founder Treasury inflows (AdSense, Marketplace, streaming, sponsorships). When the reserve hits your threshold, a Google &amp; Meta campaign package is automatically generated and queued for your approval.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleSyncAndTrigger}
            disabled={isSyncing}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            <Zap className="w-3.5 h-3.5" />
            {isSyncing ? 'Syncing...' : 'Sync Verified Revenue'}
          </button>
          <button
            type="button"
            onClick={() => void loadStatus()}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F4F1EA] hover:bg-[#E9E2D5] text-[#0F2421] text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {authError && (
        <div className="rounded-xl bg-[#FEF3C7] border border-[#D97706]/30 px-4 py-3 text-xs font-medium text-[#92400E]">
          {authError}
        </div>
      )}

      {/* Reserve Metrics */}
      {state && (
        <>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">Available Reserve</p>
              <p className="text-2xl font-bold text-[#0F766E] mt-1">{fmtUsd(state.reserveAvailableCents)}</p>
              <p className="text-[11px] text-[#4A5D59] mt-0.5">
                Next trigger at {fmtUsd(state.policy.autoCampaignThresholdCents)}
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">Total Earmarked</p>
              <p className="text-2xl font-bold text-[#0F2421] mt-1">{fmtUsd(state.totalEarmarkedCents)}</p>
              <p className="text-[11px] text-[#4A5D59] mt-0.5">
                From {state.processedEntryIds.length} verified ledger inflow(s)
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">Committed to Ads</p>
              <p className="text-2xl font-bold text-[#B45309] mt-1">{fmtUsd(state.totalCommittedCents)}</p>
              <p className="text-[11px] text-[#4A5D59] mt-0.5">
                {state.campaigns.filter((c) => c.status !== 'Cancelled · Budget Refunded').length} active/queued package(s)
              </p>
            </div>
            <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">Refunded to Pool</p>
              <p className="text-2xl font-bold text-[#0F2421] mt-1">{fmtUsd(state.totalRefundedCents)}</p>
              <p className="text-[11px] text-[#4A5D59] mt-0.5">
                {webhookConfigured ? 'Ad webhook connected' : 'Manual approval mode'}
              </p>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-semibold text-[#0F2421]">
              <span>Progress to Next Auto-Generated Campaign Package</span>
              <span>{progressPct}%</span>
            </div>
            <div className="w-full h-3 rounded-full bg-[#ECE6DA] overflow-hidden">
              <div
                className="h-full rounded-full bg-[#0F766E] transition-all duration-300"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          {/* Policy Editor */}
          <div className="rounded-2xl bg-[#FAF8F3] border border-[#E3DAC9] p-4 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-sm font-bold text-[#0F2421]">Reinvestment Trigger Rules</h4>
                <p className="text-[11px] text-[#526561]">
                  Community Pool and Artist / Writer / Publisher payouts are never touched by this rule.
                </p>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F2421] cursor-pointer">
                <input
                  type="checkbox"
                  checked={enabledDraft}
                  onChange={(e) => setEnabledDraft(e.target.checked)}
                  className="w-4 h-4 accent-[#0F766E]"
                />
                {enabledDraft ? 'Auto-Reserve Enabled' : 'Auto-Reserve Paused'}
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <label className="block space-y-1">
                <span className="text-[11px] font-bold text-[#374B47]">% of Founder Treasury Share (0–50%)</span>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={pctDraft}
                  onChange={(e) => setPctDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#D4CBB9] bg-white px-3 py-2 text-xs font-semibold text-[#0F2421]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-bold text-[#374B47]">Campaign Trigger Threshold (USD)</span>
                <input
                  type="number"
                  min={10}
                  max={5000}
                  value={thresholdDraft}
                  onChange={(e) => setThresholdDraft(e.target.value)}
                  className="w-full rounded-xl border border-[#D4CBB9] bg-white px-3 py-2 text-xs font-semibold text-[#0F2421]"
                />
              </label>
              <label className="block space-y-1">
                <span className="text-[11px] font-bold text-[#374B47]">Default Ad Channel Split</span>
                <select
                  value={splitDraft}
                  onChange={(e) => setSplitDraft(e.target.value as ChannelSplit)}
                  className="w-full rounded-xl border border-[#D4CBB9] bg-white px-3 py-2 text-xs font-semibold text-[#0F2421]"
                >
                  <option value="combined_google_meta">60% Google / 40% Meta &amp; TikTok</option>
                  <option value="google_only">100% Google Search &amp; Shopping</option>
                  <option value="meta_only">100% Meta, Instagram &amp; TikTok</option>
                </select>
              </label>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-[11px] text-[#526561]">
                Real money is never charged externally without your approval and linked Google/Meta Ads account.
              </p>
              <button
                type="button"
                onClick={handleSavePolicy}
                disabled={isSavingPolicy}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#0F2421] hover:bg-[#1B3A35] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
              >
                <Save className="w-3.5 h-3.5" />
                {isSavingPolicy ? 'Saving...' : 'Save Rules'}
              </button>
            </div>
          </div>

          {/* Earmarked Breakdown */}
          {streamEntries.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {streamEntries.map(([stream, cents]) => (
                <span
                  key={stream}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#ECFDF5] border border-[#10B981]/30 px-2.5 py-1 text-[11px] font-semibold text-[#065F46]"
                >
                  <span>{STREAM_LABELS[stream] || stream}:</span>
                  <span className="font-bold">{fmtUsd(cents)}</span>
                </span>
              ))}
            </div>
          )}

          {/* Campaign Package Queue */}
          <div className="space-y-3">
            <h4 className="text-sm font-bold text-[#0F2421]">
              Auto-Generated Ad Campaign Queue ({state.campaigns.length})
            </h4>
            {state.campaigns.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#D4CBB9] bg-[#FCFBF7] p-6 text-center text-xs text-[#526561]">
                No campaign packages generated yet. As verified revenue lands in your ledger and your Ad Reserve reaches{' '}
                <strong className="text-[#0F2421]">{fmtUsd(state.policy.autoCampaignThresholdCents)}</strong>, a complete campaign package will appear here automatically for your approval.
              </div>
            ) : (
              <div className="space-y-3">
                {state.campaigns.map((camp) => (
                  <div
                    key={camp.id}
                    className="rounded-2xl border border-[#E3DAC9] bg-[#FCFBF7] p-4 space-y-3"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-[#0F2421] font-mono">{camp.campaignCode}</span>
                          <span
                            className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                              camp.status === 'Cancelled · Budget Refunded'
                                ? 'bg-[#FEE2E2] text-[#991B1B]'
                                : camp.status === 'Queued for Founder Approval'
                                  ? 'bg-[#FEF3C7] text-[#92400E]'
                                  : 'bg-[#DCFCE7] text-[#166534]'
                            }`}
                          >
                            {camp.status}
                          </span>
                        </div>
                        <p className="text-xs text-[#4A5D59] mt-0.5">
                          Budget: <strong className="text-[#0F2421]">{fmtUsd(camp.budgetCents)}</strong> (Google{' '}
                          {fmtUsd(camp.googleBudgetCents)} / Meta {fmtUsd(camp.metaBudgetCents)}) ·{' '}
                          {camp.featuredProductTitles.join(', ')}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <button
                          type="button"
                          onClick={() => void handleCopyBrief(camp)}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2421] text-white text-[11px] font-semibold cursor-pointer"
                        >
                          {copiedId === camp.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                          {copiedId === camp.id ? 'Copied' : 'Copy Brief'}
                        </button>
                        {camp.status === 'Queued for Founder Approval' && (
                          <>
                            <button
                              type="button"
                              disabled={busyCampaignId === camp.id}
                              onClick={() => void handleCampaignAction(camp.id, 'approve')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0B5F58] text-white text-[11px] font-bold cursor-pointer disabled:opacity-60"
                            >
                              <CheckCircle2 className="w-3 h-3" />
                              Approve Campaign
                            </button>
                            <button
                              type="button"
                              disabled={busyCampaignId === camp.id}
                              onClick={() => void handleCampaignAction(camp.id, 'cancel')}
                              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4CBB9] hover:bg-[#FEE2E2] text-[#991B1B] text-[11px] font-semibold cursor-pointer disabled:opacity-60"
                            >
                              <RotateCcw className="w-3 h-3" />
                              Cancel &amp; Refund
                            </button>
                          </>
                        )}
                      </div>
                    </div>
                    {camp.webhookDispatchStatus && (
                      <p className="text-[11px] font-mono text-[#0F766E]">{camp.webhookDispatchStatus}</p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}
    </div>
  );
}
