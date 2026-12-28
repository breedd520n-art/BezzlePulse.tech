import { useCallback, useEffect, useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Globe,
  Megaphone,
  RefreshCw,
  Rss,
  Search,
  Send,
  ShoppingCart,
} from 'lucide-react';
import { auth } from '../firebase';

interface FeedEntry {
  id: string;
  label: string;
  url: string;
  status: string;
  note: string;
}

interface ConnectionEntry {
  id: string;
  label: string;
  configured: boolean;
  action: string;
}

interface GrowthStatus {
  origin: string;
  feeds: FeedEntry[];
  externalConnections: ConnectionEntry[];
  activeCatalogCount: number;
  publishedWorksCount: number;
}

interface CampaignKit {
  targetMarkets: string[];
  landingUrl: string;
  keywords: string[];
  googleAdsHeadlines: string[];
  googleAdsDescriptions: string[];
  broadcastTemplates: Array<{
    channel: string;
    url: string;
    message: string;
  }>;
  categoryLinks: Array<{
    id: string;
    label: string;
    url: string;
  }>;
}

interface GlobalGrowthEnginePanelProps {
  onToast?: (msg: string) => void;
}

export function GlobalGrowthEnginePanel({ onToast }: GlobalGrowthEnginePanelProps) {
  const [status, setStatus] = useState<GrowthStatus | null>(null);
  const [seoHtml, setSeoHtml] = useState('');
  const [campaignKit, setCampaignKit] = useState<CampaignKit | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [showSeoCode, setShowSeoCode] = useState(true);
  const [isPingingIndexNow, setIsPingingIndexNow] = useState(false);
  const [indexNowMsg, setIndexNowMsg] = useState<string | null>(null);

  const loadGrowthData = useCallback(async () => {
    setIsLoading(true);
    try {
      const [statusRes, seoRes] = await Promise.all([
        fetch('/api/growth/status', { cache: 'no-store' }),
        fetch('/api/growth/seo-pack', { cache: 'no-store' }),
      ]);
      if (statusRes.ok) {
        const sJson = (await statusRes.json()) as GrowthStatus & { ok?: boolean };
        if (sJson.ok) setStatus(sJson);
      }
      if (seoRes.ok) {
        const pJson = (await seoRes.json()) as {
          ok?: boolean;
          seoHtml?: string;
          campaignKit?: CampaignKit;
        };
        if (pJson.ok) {
          setSeoHtml(pJson.seoHtml || '');
          setCampaignKit(pJson.campaignKit || null);
        }
      }
    } catch {
      // keep existing UI state gracefully
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGrowthData();
  }, [loadGrowthData]);

  const copyText = async (key: string, value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      onToast?.(`Copied ${label}.`);
      setTimeout(() => setCopiedKey((curr) => (curr === key ? null : curr)), 2000);
    } catch {
      onToast?.('Could not copy automatically — select the text manually.');
    }
  };

  const handlePingIndexNow = async () => {
    setIsPingingIndexNow(true);
    setIndexNowMsg(null);
    try {
      const token = await auth.currentUser?.getIdToken();
      if (!token) {
        setIndexNowMsg('Sign in with your verified founder account to send a search engine ping.');
        return;
      }
      const res = await fetch('/api/growth/indexnow', {
        method: 'POST',
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = (await res.json()) as { ok?: boolean; message?: string; error?: string };
      const msg = data.message || data.error || 'Search engine ping completed.';
      setIndexNowMsg(msg);
      onToast?.(msg);
    } catch (err) {
      setIndexNowMsg(err instanceof Error ? err.message : 'Unable to send ping.');
    } finally {
      setIsPingingIndexNow(false);
    }
  };

  const liveFeedCount = status?.feeds.length || 0;
  const connectedCount = status?.externalConnections.filter((c) => c.configured).length || 0;
  const totalConnections = status?.externalConnections.length || 0;

  return (
    <div className="bg-white border-2 border-[#D97706]/30 rounded-3xl p-6 sm:p-8 shadow-[0_6px_28px_-8px_rgba(217,119,6,0.16)] space-y-6">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E3DAC9] pb-5">
        <div className="flex items-start gap-3.5">
          <div className="w-12 h-12 rounded-2xl bg-[#0B2220] text-[#F5C542] flex items-center justify-center shadow-md shrink-0">
            <Megaphone className="w-6 h-6" />
          </div>
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#B45309]">
              Orize&apos;n Global &amp; BezzlePulse · BEZZLE BEZZLE ENT.
            </p>
            <h3 className="text-xl sm:text-2xl font-bold text-[#0F2421]">
              Buyer Broadcast, Google SEO &amp; Product Feeds Engine
            </h3>
            <p className="text-xs sm:text-sm text-[#4A5D59] mt-1 max-w-2xl">
              Live product feeds for Google Merchant Center, Google Shopping, Meta, Instagram &amp; TikTok, plus complete SEO code and UTM buyer-blast links straight to checkout.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handlePingIndexNow}
            disabled={isPingingIndexNow}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0B5F58] text-white text-xs font-bold cursor-pointer disabled:opacity-60"
          >
            <Send className="w-3.5 h-3.5" />
            {isPingingIndexNow ? 'Pinging...' : 'Ping Search Engines'}
          </button>
          <button
            type="button"
            onClick={() => void loadGrowthData()}
            disabled={isLoading}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F4F1EA] hover:bg-[#E9E2D5] text-[#0F2421] text-xs font-semibold cursor-pointer disabled:opacity-60"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      {indexNowMsg && (
        <div className="rounded-xl bg-[#ECFDF5] border border-[#10B981]/30 px-4 py-3 text-xs font-medium text-[#065F46]">
          {indexNowMsg}
        </div>
      )}

      {/* Honest Snapshot Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">Live Product Offers</p>
          <p className="text-2xl font-bold text-[#0F2421] mt-1">{status?.activeCatalogCount ?? '—'}</p>
          <p className="text-[11px] text-[#4A5D59] mt-0.5">Synced to Shopping &amp; Meta feeds</p>
        </div>
        <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">Published Releases</p>
          <p className="text-2xl font-bold text-[#0F2421] mt-1">{status?.publishedWorksCount ?? '—'}</p>
          <p className="text-[11px] text-[#4A5D59] mt-0.5">Included in dynamic XML sitemap</p>
        </div>
        <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">Live Syndication Feeds</p>
          <p className="text-2xl font-bold text-[#0F766E] mt-1">{liveFeedCount}</p>
          <p className="text-[11px] text-[#4A5D59] mt-0.5">XML, CSV, sitemap &amp; ads.txt</p>
        </div>
        <div className="rounded-2xl bg-[#F8F5EE] border border-[#E3DAC9] p-4">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-[#62736F]">External Ad/Pay Keys</p>
          <p className="text-2xl font-bold text-[#B45309] mt-1">
            {connectedCount}/{totalConnections || '—'}
          </p>
          <p className="text-[11px] text-[#4A5D59] mt-0.5">Honest server secret readiness</p>
        </div>
      </div>

      {/* Live Feeds */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0F2421]">
          <Rss className="w-4 h-4 text-[#0F766E]" />
          Live Product &amp; Google Indexing Feeds (Ready to Paste Into Google &amp; Meta)
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {(status?.feeds || []).map((feed) => (
            <div
              key={feed.id}
              className="rounded-2xl border border-[#E3DAC9] bg-[#FCFBF7] p-4 flex flex-col justify-between gap-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <p className="text-xs font-bold text-[#0F2421]">{feed.label}</p>
                  <span className="text-[10px] font-bold uppercase px-2 py-0.5 rounded-full bg-[#DCFCE7] text-[#166534]">
                    {feed.status}
                  </span>
                </div>
                <p className="text-[11px] text-[#526561] mt-1">{feed.note}</p>
                <p className="text-[11px] font-mono text-[#0F766E] break-all mt-2">{feed.url}</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => void copyText(feed.id, feed.url, feed.label)}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F2421] text-white text-[11px] font-semibold hover:bg-[#1B3A35] cursor-pointer"
                >
                  {copiedKey === feed.id ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  {copiedKey === feed.id ? 'Copied' : 'Copy URL'}
                </button>
                <a
                  href={feed.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-[#D4CBB9] text-[#0F2421] text-[11px] font-semibold hover:bg-[#F3EFE6]"
                >
                  <ExternalLink className="w-3 h-3" />
                  Open Feed
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* External Ad & Payment Connection Checklist */}
      <div className="space-y-3">
        <div className="flex items-center gap-2 text-sm font-bold text-[#0F2421]">
          <ShoppingCart className="w-4 h-4 text-[#B45309]" />
          Card Checkout &amp; Google Ads Connection Checklist
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          {(status?.externalConnections || []).map((item) => (
            <div
              key={item.id}
              className={`rounded-xl border px-3.5 py-3 ${
                item.configured
                  ? 'border-[#10B981]/30 bg-[#ECFDF5]'
                  : 'border-[#E3DAC9] bg-[#FAF8F3]'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-bold text-[#0F2421]">{item.label}</p>
                <span
                  className={`text-[10px] font-bold uppercase px-2 py-0.5 rounded-full ${
                    item.configured
                      ? 'bg-[#DCFCE7] text-[#166534]'
                      : 'bg-[#FEF3C7] text-[#92400E]'
                  }`}
                >
                  {item.configured ? 'Connected' : 'Setup Needed'}
                </span>
              </div>
              <p className="text-[11px] text-[#4A5D59] mt-1 leading-relaxed">{item.action}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Google Ads & Buyer Blast Kit */}
      {campaignKit && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <div className="rounded-2xl border border-[#E3DAC9] bg-[#FCFBF7] p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-sm font-bold text-[#0F2421]">
                <Search className="w-4 h-4 text-[#0F766E]" />
                Google Search &amp; Shopping Ad Copy Kit
              </div>
              <button
                type="button"
                onClick={() =>
                  void copyText(
                    'google-ads-kit',
                    [
                      `Landing URL: ${campaignKit.landingUrl}`,
                      `Target Markets: ${campaignKit.targetMarkets.join(', ')}`,
                      `Headlines:\n- ${campaignKit.googleAdsHeadlines.join('\n- ')}`,
                      `Descriptions:\n- ${campaignKit.googleAdsDescriptions.join('\n- ')}`,
                      `Keywords:\n- ${campaignKit.keywords.join('\n- ')}`,
                    ].join('\n\n'),
                    'Google Ads campaign kit',
                  )
                }
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0F766E] text-white text-[11px] font-semibold cursor-pointer"
              >
                {copiedKey === 'google-ads-kit' ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                Copy Kit
              </button>
            </div>
            <div className="text-[11px] text-[#4A5D59]">
              <strong className="text-[#0F2421]">Target Buyers:</strong> {campaignKit.targetMarkets.join(' · ')}
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-[#0F2421]">High-Intent Keywords</p>
              <p className="text-[11px] font-mono text-[#0F766E] leading-relaxed">
                {campaignKit.keywords.join(' · ')}
              </p>
            </div>
            <div className="space-y-1">
              <p className="text-[11px] font-bold text-[#0F2421]">Ad Headlines</p>
              <ul className="text-[11px] text-[#374B47] grid grid-cols-1 sm:grid-cols-2 gap-1">
                {campaignKit.googleAdsHeadlines.map((h) => (
                  <li key={h} className="truncate">• {h}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E3DAC9] bg-[#FCFBF7] p-4 space-y-3">
            <div className="flex items-center gap-2 text-sm font-bold text-[#0F2421]">
              <Globe className="w-4 h-4 text-[#B45309]" />
              One-Click Buyer Blast Messages (Tracked UTM Links)
            </div>
            <div className="space-y-2.5">
              {campaignKit.broadcastTemplates.map((tpl) => (
                <div
                  key={tpl.channel}
                  className="rounded-xl border border-[#E6DFD2] bg-white p-3 space-y-2"
                >
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-[#0F2421]">{tpl.channel}</p>
                    <button
                      type="button"
                      onClick={() => void copyText(tpl.channel, tpl.message, `${tpl.channel} post`)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-[11px] font-semibold cursor-pointer"
                    >
                      {copiedKey === tpl.channel ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      Copy Post
                    </button>
                  </div>
                  <p className="text-[11px] text-[#4A5D59] leading-relaxed">{tpl.message}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Copy-Paste Google SEO HTML & JSON-LD Block */}
      <div className="rounded-2xl bg-[#0B2220] border border-[#0F766E]/40 p-5 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#F5C542]">
              Already Installed on Your Landing Page &amp; Ready to Reuse
            </p>
            <h4 className="text-base font-bold text-white mt-0.5">
              Google SEO HTML Head &amp; Rich Product JSON-LD Code
            </h4>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void copyText('seo-html', seoHtml, 'Google SEO & JSON-LD code')}
              disabled={!seoHtml}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold cursor-pointer disabled:opacity-50"
            >
              {copiedKey === 'seo-html' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedKey === 'seo-html' ? 'Copied SEO Code!' : 'Copy SEO Code'}
            </button>
            <button
              type="button"
              onClick={() => setShowSeoCode((prev) => !prev)}
              className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#CDE3DF] text-xs font-semibold cursor-pointer"
            >
              {showSeoCode ? 'Hide Code' : 'Show Code'}
            </button>
          </div>
        </div>
        {showSeoCode && (
          <pre className="w-full max-h-[340px] overflow-auto rounded-xl bg-[#04100E] border border-white/10 p-4 text-[11px] leading-relaxed font-mono text-emerald-200">
            <code>{seoHtml || 'Generating Google SEO & Product JSON-LD markup...'}</code>
          </pre>
        )}
      </div>
    </div>
  );
}
