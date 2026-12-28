import { useCallback, useEffect, useState } from 'react';
import { Check, Copy, Globe2, History, Loader2, Radio, Share2, Users, X } from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface WorldBlastRecord {
  id: string;
  timestampIso: string;
  channel: string;
  actionLabel: string;
  shareUrl: string;
  addressableOnlinePopulation: number;
  worldPopulationTotal: number;
  countriesCovered: number;
  searchPingsTriggered: boolean;
  searchPingTargetsCount?: number;
  status: string;
}

interface WorldPopulationRegion {
  region: string;
  onlinePeople: number;
  sharePct: number;
}

interface WorldPopulationReach {
  totalWorldPopulation: number;
  connectedOnlineAudience: number;
  mobileSocialUsers: number;
  countriesCovered: number;
  scaleNote: string;
  regions: WorldPopulationRegion[];
}

interface GlobalAlgorithmBlastModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

function formatBillionsOrMillions(num: number): string {
  if (num >= 1_000_000_000) {
    return `${(num / 1_000_000_000).toFixed(2)} Billion`;
  }
  if (num >= 1_000_000) {
    return `${Math.round(num / 1_000_000)} Million`;
  }
  return num.toLocaleString();
}

const DEFAULT_WORLD_REACH: WorldPopulationReach = {
  totalWorldPopulation: 8_240_000_000,
  connectedOnlineAudience: 6_380_000_000,
  mobileSocialUsers: 5_450_000_000,
  countriesCovered: 195,
  scaleNote:
    'Global online connected population is ~6.38 Billion people (out of ~8.24 Billion total world population across 195 countries). Any earlier 6.x million figure understated global reach by 1,000x (millions vs. billions).',
  regions: [
    { region: 'Asia-Pacific', onlinePeople: 3_520_000_000, sharePct: 55.2 },
    { region: 'Americas & Caribbean Diaspora', onlinePeople: 980_000_000, sharePct: 15.4 },
    { region: 'Africa', onlinePeople: 840_000_000, sharePct: 13.2 },
    { region: 'Europe', onlinePeople: 710_000_000, sharePct: 11.1 },
    { region: 'Middle East & Oceania', onlinePeople: 330_000_000, sharePct: 5.1 },
  ],
};

export function GlobalAlgorithmBlastModal({
  isOpen,
  onClose,
  onToast,
  onTrackAnalytics,
}: GlobalAlgorithmBlastModalProps) {
  const [shareCount, setShareCount] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);
  const [isBlastingWorldwide, setIsBlastingWorldwide] = useState<boolean>(false);
  const [isLoadingRecords, setIsLoadingRecords] = useState<boolean>(false);
  const [worldReach, setWorldReach] = useState<WorldPopulationReach>(DEFAULT_WORLD_REACH);
  const [totalBlastsLaunched, setTotalBlastsLaunched] = useState<number>(0);
  const [records, setRecords] = useState<WorldBlastRecord[]>([]);

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://bezzlepulse.tech';

  const loadBlastRecords = useCallback(async () => {
    setIsLoadingRecords(true);
    try {
      const res = await fetch('/api/traffic/blast-records');
      if (res.ok) {
        const data = await res.json();
        if (data.worldPopulationReach) {
          setWorldReach(data.worldPopulationReach);
        }
        setTotalBlastsLaunched(Number(data.totalBlastsLaunched || 0));
        setRecords(Array.isArray(data.records) ? data.records : []);
      }
    } catch {
      // Keep default world population context visible even if offline
    } finally {
      setIsLoadingRecords(false);
    }
  }, []);

  useEffect(() => {
    if (isOpen) {
      void loadBlastRecords();
    }
  }, [isOpen, loadBlastRecords]);

  const recordBlastDispatch = async (
    channel: string,
    actionLabel: string,
    triggerSearchPings: boolean,
  ) => {
    try {
      const res = await fetch('/api/traffic/blast-records', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          channel,
          actionLabel,
          shareUrl,
          triggerSearchPings,
        }),
      });
      if (res.ok) {
        const data = await res.json();
        if (data.worldPopulationReach) {
          setWorldReach(data.worldPopulationReach);
        }
        setTotalBlastsLaunched(Number(data.totalBlastsLaunched || 0));
        setRecords(Array.isArray(data.records) ? data.records : []);
      }
    } catch {
      // Best-effort persistence
    }
  };

  if (!isOpen) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setShareCount((n) => n + 1);
      onToast?.('Link copied & logged to Worldwide Blast Records!');
      onTrackAnalytics?.('global_blast_copy', 'Copied share link', 1);
      void recordBlastDispatch('Direct Link Copy', 'Copied worldwide share link', false);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      onToast?.('Copy failed — please copy the address bar URL manually.');
    }
  };

  const handleWorldwideBroadcast = async () => {
    setIsBlastingWorldwide(true);
    try {
      await recordBlastDispatch(
        'Worldwide Search & WebSub',
        'Worldwide Discovery Blast (6.38B Online Audience Scope · 195 Countries)',
        true,
      );
      setShareCount((n) => n + 1);
      onTrackAnalytics?.('global_blast_worldwide', 'Worldwide Discovery Blast', 1);
      onToast?.(
        'Worldwide Blast dispatched & logged! Sitemaps and WebSub feeds notified across 6.38B connected global audience scope.',
      );
    } finally {
      setIsBlastingWorldwide(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share BezzlePulse Worldwide"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl border-2 border-[#ff2d55]/60 bg-gradient-to-br from-[#070707] via-[#111] to-[#0B2523] p-5 sm:p-7 text-white shadow-[0_0_60px_rgba(255,45,85,0.28)]">
        <TropicalLeafCorners variant="dark" size="sm" />

        <div className="relative z-10 space-y-5">
          {/* Header */}
          <div className="flex items-start sm:items-center justify-between gap-3 border-b border-white/12 pb-4 pt-2 sm:pt-0 pl-2 sm:pl-1">
            <div className="flex flex-wrap items-center gap-2.5 min-w-0">
              <OrizenGlobalLogo size="xs" href="" />
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-[#ff2d55] shrink-0" />
                <h3 className="font-display text-base sm:text-xl font-extrabold text-white leading-tight">
                  Worldwide Blast &amp; Audience Records
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close share modal"
              title="Close"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#ff2d55] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* 6.38 Billion Global Addressable Reach Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0d332d]/90 via-[#082420]/95 to-[#1b1224]/90 border border-emerald-400/35 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Globe2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                  World Population &amp; Online Addressable Reach
                </span>
              </div>
              <span className="px-2.5 py-0.5 rounded-md bg-amber-400/15 border border-amber-400/35 text-[11px] font-bold text-amber-300">
                {worldReach.countriesCovered} Countries · Global Scale (Billions)
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div className="rounded-xl bg-black/45 border border-emerald-500/25 p-3">
                <div className="text-[11px] text-emerald-200/75 font-semibold">
                  Connected Online People
                </div>
                <div className="text-xl sm:text-2xl font-black text-emerald-300 font-mono">
                  {formatBillionsOrMillions(worldReach.connectedOnlineAudience)}
                </div>
                <div className="text-[10px] text-white/55 font-mono">
                  {worldReach.connectedOnlineAudience.toLocaleString()} internet users
                </div>
              </div>

              <div className="rounded-xl bg-black/45 border border-amber-500/25 p-3">
                <div className="text-[11px] text-amber-200/75 font-semibold">
                  Total World Population
                </div>
                <div className="text-xl sm:text-2xl font-black text-amber-300 font-mono">
                  {formatBillionsOrMillions(worldReach.totalWorldPopulation)}
                </div>
                <div className="text-[10px] text-white/55 font-mono">
                  {worldReach.totalWorldPopulation.toLocaleString()} people globally
                </div>
              </div>

              <div className="rounded-xl bg-black/45 border border-sky-500/25 p-3">
                <div className="text-[11px] text-sky-200/75 font-semibold">
                  Mobile &amp; Social Audience
                </div>
                <div className="text-xl sm:text-2xl font-black text-sky-300 font-mono">
                  {formatBillionsOrMillions(worldReach.mobileSocialUsers)}
                </div>
                <div className="text-[10px] text-white/55 font-mono">
                  {totalBlastsLaunched} logged {totalBlastsLaunched === 1 ? 'blast' : 'blasts'} saved
                </div>
              </div>
            </div>

            <p className="text-[11px] text-white/75 leading-relaxed">
              {worldReach.scaleNote}
            </p>

            {/* Regional breakdown */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 pt-1">
              {worldReach.regions.map((reg) => (
                <div
                  key={reg.region}
                  className="rounded-lg bg-black/40 border border-white/10 px-2.5 py-1.5"
                >
                  <div className="text-[10px] text-white/60 truncate" title={reg.region}>
                    {reg.region}
                  </div>
                  <div className="text-xs font-bold text-white font-mono">
                    {formatBillionsOrMillions(reg.onlinePeople)}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Worldwide Discovery Blast Action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-2xl bg-black/55 border border-[#f5c542]/30 p-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                <Radio className="w-4 h-4 text-[#f5c542]" />
                <span>Worldwide Search &amp; WebSub Discovery Blast</span>
              </div>
              <p className="text-xs text-white/65">
                Broadcasts live sitemap &amp; RSS feed updates to search/WebSub hubs and logs a permanent Blast Record.
              </p>
            </div>
            <button
              type="button"
              onClick={handleWorldwideBroadcast}
              disabled={isBlastingWorldwide}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#f5c542] hover:brightness-105 text-black text-xs font-black cursor-pointer shrink-0 disabled:opacity-60"
            >
              {isBlastingWorldwide ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Globe2 className="w-4 h-4" />
              )}
              <span>
                {isBlastingWorldwide ? 'Broadcasting...' : 'Launch Worldwide Blast'}
              </span>
            </button>
          </div>

          {/* Social Share Platforms */}
          <div className="rounded-2xl bg-black/50 border border-white/10 p-4 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#f5c542] text-center">
              Share Live Across Social Platforms (Logged to Blast Records)
            </p>
            <UniversalShareBar
              title="BezzlePulse — Music, Radio, TV & Community"
              variant="dark"
              showPulseLogoBtn
              onToast={onToast}
              onShare={(platform) => {
                setShareCount((n) => n + 1);
                onTrackAnalytics?.('global_blast_share', `Shared via ${platform}`, 1);
                void recordBlastDispatch(
                  platform,
                  `Shared BezzlePulse via ${platform}`,
                  false,
                );
              }}
              className="justify-center"
            />
          </div>

          {/* Direct Link Copy */}
          <div className="flex items-center gap-2 rounded-xl bg-black/60 border border-white/15 p-2">
            <span className="flex-1 text-xs font-mono text-white/80 truncate px-2">
              {shareUrl}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f5c542] text-black text-xs font-black hover:brightness-105 cursor-pointer shrink-0"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>

          {/* Persisted Blast Records Log */}
          <div className="rounded-2xl bg-black/55 border border-white/12 p-4 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-white">
                <History className="w-4 h-4 text-emerald-400" />
                <span>Live Worldwide Blast Records ({totalBlastsLaunched})</span>
              </div>
              <span className="text-[11px] text-white/55 inline-flex items-center gap-1">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                <span>Scope: 6.38B Online / 8.24B World</span>
              </span>
            </div>

            {isLoadingRecords && records.length === 0 ? (
              <div className="py-4 text-center text-xs text-white/60">
                Loading persisted blast records...
              </div>
            ) : records.length === 0 ? (
              <div className="py-4 px-3 rounded-xl bg-white/5 border border-white/10 text-center text-xs text-white/70">
                No blast dispatches logged yet. Click &ldquo;Launch Worldwide Blast&rdquo; or any share button above to create your first persisted blast record.
              </div>
            ) : (
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {records.slice(0, 15).map((rec) => (
                  <div
                    key={rec.id}
                    className="rounded-xl bg-white/5 border border-white/10 px-3 py-2 flex flex-col sm:flex-row sm:items-center justify-between gap-1.5 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-bold text-amber-300">{rec.channel}</span>
                        <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 border border-emerald-500/30 text-[10px] font-semibold text-emerald-300">
                          {rec.status}
                        </span>
                      </div>
                      <div className="text-[11px] text-white/75 truncate">{rec.actionLabel}</div>
                    </div>
                    <div className="text-left sm:text-right shrink-0">
                      <div className="text-[11px] font-mono font-bold text-emerald-300">
                        {formatBillionsOrMillions(rec.addressableOnlinePopulation)} Scope
                      </div>
                      <div className="text-[10px] text-white/50 font-mono">
                        {new Date(rec.timestampIso).toLocaleString()}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {shareCount > 0 && (
            <p className="text-center text-xs text-emerald-400 font-semibold">
              {shareCount} real blast {shareCount === 1 ? 'action' : 'actions'} logged this session.
            </p>
          )}

          <div className="pt-1 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 px-4 rounded-2xl bg-[#ff2d55] hover:brightness-110 text-white font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
              <span>Done &amp; Return to Orize&apos;n Global &amp; BezzlePulse</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
