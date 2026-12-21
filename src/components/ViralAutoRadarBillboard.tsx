import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ExternalLink,
  Flame,
  Pause,
  Play,
  Radar,
  RefreshCw,
  Sparkles,
  TrendingUp,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface RadarFeedQuery {
  id: string;
  label: string;
  query: string;
  mode: string;
}

const VIRAL_RADAR_STREAMS: RadarFeedQuery[] = [
  {
    id: 'jamaica-trending-shorts',
    label: 'Jamaica Viral Shorts & Comedy',
    query: 'Jamaica viral trending dancehall comedy #shorts 2026',
    mode: 'shorts',
  },
  {
    id: 'dancehall-music-drops',
    label: 'Hot Dancehall 2026 Drops',
    query: 'Vybz Kartel Squash Chronic Law Masicka Valiant official video 2026',
    mode: 'dancehall',
  },
  {
    id: 'selectors-parties',
    label: 'DJ Shawn 13 & Kingston Parties',
    query: 'DJ Shawn 13 Boasey Tuesdays Boom Boom Kingston party dancehall',
    mode: 'live',
  },
  {
    id: 'skankaz-crews',
    label: 'Skankaz, Colo Colo & Crews',
    query: 'Overload Skankaz Clinical Team Xqlusiv Colo Colo dancehall Jamaica',
    mode: 'dancehall',
  },
  {
    id: 'caribbean-carnival',
    label: 'Caribbean Carnival & Music Shorts',
    query: 'Caribbean dancehall soca viral carnival performance #shorts',
    mode: 'shorts',
  },
  {
    id: 'global-afro-dancehall',
    label: 'Global Dancehall & Afrobeats',
    query: 'viral afrobeats dancehall challenge music video 2026',
    mode: 'all',
  },
];

export interface DiscoveredViralClip {
  videoId: string;
  title: string;
  channelName: string;
  durationLabel: string;
  viewsLabel: string;
  publishedLabel: string;
  posterUrl: string;
  isShort: boolean;
  radarStreamLabel: string;
  discoveredAtMs: number;
  isFreshDrop?: boolean;
}

const SEED_EXCITING_VIRALS: DiscoveredViralClip[] = [
  {
    videoId: 'osX__MIgP14',
    title: 'DJ SHAWN 13 — Rags 2 Riches (Live Selection)',
    channelName: 'The Original Dancehall Channel',
    durationLabel: 'HD',
    viewsLabel: 'Trending Live',
    publishedLabel: 'Auto-Radar Seed',
    posterUrl: 'https://i.ytimg.com/vi/osX__MIgP14/maxresdefault.jpg',
    isShort: false,
    radarStreamLabel: 'DJ Shawn 13 & Kingston Parties',
    discoveredAtMs: Date.now() - 60000,
  },
  {
    videoId: 'ZpCegSZwM7s',
    title: 'Squash — Shame On You (FDO) | Official Music Video',
    channelName: 'Squash (6ixx Boss)',
    durationLabel: '3:44',
    viewsLabel: '2.5M+ Views',
    publishedLabel: 'Trending #1',
    posterUrl: 'https://i.ytimg.com/vi/ZpCegSZwM7s/maxresdefault.jpg',
    isShort: false,
    radarStreamLabel: 'Hot Dancehall 2026 Drops',
    discoveredAtMs: Date.now() - 120000,
  },
  {
    videoId: 'S_dN48MbRc0',
    title: 'Colo Colo still have it enuh | Bogle & Dancehall Party',
    channelName: 'Dancehall Ketch Up',
    durationLabel: 'SHORT',
    viewsLabel: 'Viral Street Clip',
    publishedLabel: 'Dancehall Ketch Up',
    posterUrl: 'https://i.ytimg.com/vi/S_dN48MbRc0/maxresdefault.jpg',
    isShort: true,
    radarStreamLabel: 'Skankaz, Colo Colo & Crews',
    discoveredAtMs: Date.now() - 180000,
  },
  {
    videoId: 'llyL60rMDNk',
    title: 'Chronic Law, DJ Mac — Badness Upgrade 2.0 (WYFL Riddim)',
    channelName: 'Chronic Law 1LawOfficial',
    durationLabel: '2:19',
    viewsLabel: '20M+ Views',
    publishedLabel: 'Viral Smash',
    posterUrl: 'https://i.ytimg.com/vi/llyL60rMDNk/maxresdefault.jpg',
    isShort: false,
    radarStreamLabel: 'Hot Dancehall 2026 Drops',
    discoveredAtMs: Date.now() - 240000,
  },
];

interface ViralAutoRadarBillboardProps {
  onToast?: (msg: string) => void;
  onTriggerGlobalBlast?: () => void;
  onOpenViralHubTab?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function ViralAutoRadarBillboard({
  onToast,
  onTriggerGlobalBlast,
  onOpenViralHubTab,
  onTrackAnalytics,
}: ViralAutoRadarBillboardProps) {
  const [virals, setVirals] = useState<DiscoveredViralClip[]>(SEED_EXCITING_VIRALS);
  const [isAutoEnabled, setIsAutoEnabled] = useState<boolean>(true);
  const [intervalSec, setIntervalSec] = useState<number>(45);
  const [secondsLeft, setSecondsLeft] = useState<number>(45);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scansCompleted, setScansCompleted] = useState<number>(0);
  const [activeStreamLabel, setActiveStreamLabel] = useState<string>(
    VIRAL_RADAR_STREAMS[0].label,
  );
  const [selectedStreamFilter, setSelectedStreamFilter] = useState<string>('all');
  const [playingVideo, setPlayingVideo] = useState<DiscoveredViralClip | null>(null);

  const nextStreamIdxRef = useRef<number>(0);

  const runDiscoveryScan = useCallback(
    async (manual = false) => {
      const stream =
        VIRAL_RADAR_STREAMS[nextStreamIdxRef.current % VIRAL_RADAR_STREAMS.length];
      nextStreamIdxRef.current += 1;

      setIsScanning(true);
      setActiveStreamLabel(stream.label);

      try {
        const res = await fetch(
          `/api/video/search?q=${encodeURIComponent(stream.query)}&mode=${encodeURIComponent(stream.mode)}`,
        );
        if (!res.ok) throw new Error('Radar feed unavailable');
        const data = await res.json();
        const incoming: Array<{
          videoId?: string;
          title?: string;
          channelName?: string;
          durationLabel?: string;
          viewsLabel?: string;
          publishedLabel?: string;
          posterUrl?: string;
          isShort?: boolean;
        }> = Array.isArray(data?.items) ? data.items : [];

        const now = Date.now();
        let addedCount = 0;

        setVirals((prev) => {
          const seenIds = new Set(prev.map((item) => item.videoId));
          const freshItems: DiscoveredViralClip[] = [];

          for (const raw of incoming.slice(0, 6)) {
            if (!raw.videoId || seenIds.has(raw.videoId)) continue;
            seenIds.add(raw.videoId);
            freshItems.push({
              videoId: raw.videoId,
              title: raw.title || 'Trending Exciting Viral Video',
              channelName: raw.channelName || 'YouTube Trending',
              durationLabel: raw.durationLabel || 'HD',
              viewsLabel: raw.viewsLabel || 'Trending Now',
              publishedLabel: raw.publishedLabel || 'Live Radar',
              posterUrl:
                raw.posterUrl ||
                `https://i.ytimg.com/vi/${raw.videoId}/hqdefault.jpg`,
              isShort: Boolean(raw.isShort),
              radarStreamLabel: stream.label,
              discoveredAtMs: now,
              isFreshDrop: true,
            });
          }

          addedCount = freshItems.length;
          if (freshItems.length === 0) return prev;
          const agedPrev = prev.map((item) => ({ ...item, isFreshDrop: false }));
          return [...freshItems, ...agedPrev].slice(0, 30);
        });

        setScansCompleted((n) => n + 1);
        setSecondsLeft(intervalSec);

        if (addedCount > 0 && manual) {
          onToast?.(
            `📡 Loaded ${addedCount} fresh exciting virals from "${stream.label}"!`,
          );
          onTrackAnalytics?.('viral_radar_scan', stream.label, addedCount);
        } else if (addedCount > 0) {
          onTrackAnalytics?.('viral_radar_auto_drop', stream.label, addedCount);
        }
      } catch {
        setSecondsLeft(intervalSec);
        if (manual) {
          onToast?.(`Radar checked "${stream.label}" — retrying next cycle.`);
        }
      } finally {
        setIsScanning(false);
      }
    },
    [intervalSec, onToast, onTrackAnalytics],
  );

  // Initial automatic scan shortly after mount
  useEffect(() => {
    void runDiscoveryScan(false);
  }, []);

  // Periodic automatic viral discovery countdown + loader
  useEffect(() => {
    if (!isAutoEnabled) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          void runDiscoveryScan(false);
          return intervalSec;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isAutoEnabled, intervalSec, runDiscoveryScan]);

  const displayedVirals =
    selectedStreamFilter === 'all'
      ? virals
      : virals.filter((v) => v.radarStreamLabel === selectedStreamFilter);

  return (
    <div id="viral-auto-radar-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Automated Live Viral Discovery Engine"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-rose-400/55 bg-gradient-to-br from-[#120408] via-[#210912] to-[#061816] text-white p-6 sm:p-10 shadow-[0_28px_80px_-20px_rgba(244,63,94,0.38)] space-y-6"
      >
        {/* Header Row */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-rose-300">
              <span className="inline-flex items-center gap-1.5">
                <Radar
                  className={`w-3.5 h-3.5 text-emerald-400 ${
                    isAutoEnabled ? 'animate-spin' : ''
                  }`}
                />
                Automated Viral Discovery Engine
              </span>
              <span aria-hidden="true">·</span>
              <span className="font-mono text-amber-300">
                {virals.length} Exciting Virals Loaded · {scansCompleted} Scans Run
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight text-balance">
              Live Auto-Loading Exciting Virals Radar
            </h2>
            <p className="text-sm text-rose-100/85 leading-relaxed">
              Automatically scans YouTube &amp; Jamaican trending feeds for the hottest shorts, dancehall hits, street crews, DJ sets, and comedy clips — loading fresh exciting virals periodically without refreshing the page.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                setIsAutoEnabled((v) => !v);
                onToast?.(
                  isAutoEnabled
                    ? 'Paused periodic viral auto-loading.'
                    : 'Resumed automatic periodic viral discovery!',
                );
              }}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                isAutoEnabled
                  ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-200 hover:bg-emerald-500/30'
                  : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20'
              }`}
            >
              {isAutoEnabled ? (
                <Pause className="w-3.5 h-3.5" />
              ) : (
                <Play className="w-3.5 h-3.5" />
              )}
              {isAutoEnabled ? `Auto On (${secondsLeft}s)` : 'Auto Paused'}
            </button>

            <button
              type="button"
              onClick={() => void runDiscoveryScan(true)}
              disabled={isScanning}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 disabled:opacity-60 text-[#1A0D02] text-xs font-black transition-colors cursor-pointer whitespace-nowrap"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 ${isScanning ? 'animate-spin' : ''}`}
              />
              {isScanning ? 'Scanning Live...' : 'Find & Load Virals Now'}
            </button>

            {onOpenViralHubTab && (
              <button
                type="button"
                onClick={onOpenViralHubTab}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                <TrendingUp className="w-3.5 h-3.5 text-rose-300" />
                Full Viral Hub
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onTrackAnalytics?.('viral_radar_blowup', 'Blast All Discovered Virals', 1);
                onToast?.(`🔥 Blasting all ${virals.length} discovered virals worldwide!`);
                onTriggerGlobalBlast?.();
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-500 via-red-500 to-amber-500 text-white font-black text-xs shadow-[0_0_20px_rgba(244,63,94,0.5)] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              Blow Up Virals
            </button>
          </div>
        </div>

        {/* Cadence Controls & Stream Filters */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setSelectedStreamFilter('all')}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedStreamFilter === 'all'
                  ? 'bg-rose-500 text-white'
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              All Discovered ({virals.length})
            </button>
            {VIRAL_RADAR_STREAMS.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setSelectedStreamFilter(s.label)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  selectedStreamFilter === s.label
                    ? 'bg-amber-400 text-black'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {s.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs shrink-0">
            <span className="text-white/60">Auto-load every:</span>
            {[30, 45, 90].map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => {
                  setIntervalSec(sec);
                  setSecondsLeft(sec);
                  onToast?.(`Viral auto-radar cadence set to every ${sec} seconds.`);
                }}
                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold cursor-pointer transition-colors ${
                  intervalSec === sec
                    ? 'bg-emerald-400 text-black'
                    : 'bg-white/10 text-white/75 hover:bg-white/20'
                }`}
              >
                {sec}s
              </button>
            ))}
          </div>
        </div>

        {/* Status Note */}
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-white/70 bg-black/35 border border-white/10 rounded-xl px-4 py-2.5">
          <span className="flex items-center gap-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span>
              Current Radar Source: <strong className="text-white">{activeStreamLabel}</strong>
            </span>
          </span>
          <span className="font-mono text-emerald-300">
            {isAutoEnabled
              ? `Next automatic viral drop in ${secondsLeft}s`
              : 'Auto-load paused · Click Find & Load Virals Now anytime'}
          </span>
        </div>

        {/* Discovered Exciting Virals Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {displayedVirals.slice(0, 12).map((item) => (
            <article
              key={item.videoId}
              className="rounded-2xl overflow-hidden border border-white/12 hover:border-rose-400/55 bg-black/45 flex flex-col justify-between transition-all shadow-lg"
            >
              <div>
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.(`radar_play_${item.videoId}`, item.title, 1);
                    setPlayingVideo(item);
                  }}
                  className="group relative aspect-video w-full bg-black overflow-hidden text-left cursor-pointer"
                >
                  <HighResYtImage
                    src={item.posterUrl}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                  <span
                    className={`absolute top-2 left-2 px-2 py-0.5 rounded-md text-[10px] font-black ${
                      item.isFreshDrop
                        ? 'bg-emerald-400 text-black'
                        : item.isShort
                          ? 'bg-rose-500 text-white'
                          : 'bg-amber-400 text-black'
                    }`}
                  >
                    {item.isFreshDrop
                      ? 'NEW DROP'
                      : item.isShort
                        ? 'VIRAL SHORT'
                        : item.durationLabel}
                  </span>
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-11 h-11 rounded-full bg-rose-500/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 ml-0.5 fill-white" />
                    </span>
                  </span>
                </button>

                <div className="p-3.5 space-y-1.5">
                  <p className="text-[11px] font-semibold text-amber-300 truncate">
                    {item.radarStreamLabel}
                  </p>
                  <h3 className="font-display text-sm font-bold text-white line-clamp-2 leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-white/60 truncate">
                    {item.channelName} · {item.viewsLabel}
                  </p>
                </div>
              </div>

              <div className="p-3.5 pt-0">
                <UniversalShareBar
                  title={item.title}
                  url={`https://www.youtube.com/watch?v=${item.videoId}`}
                  imageUrl={item.posterUrl}
                  targetId={`radar-${item.videoId}`}
                  variant="compact-dark"
                  onToast={onToast}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Collective Share Footer */}
        <div className="rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-rose-300">
            <Flame className="w-4 h-4 shrink-0" />
            <span>Share the Automated Exciting Virals Radar Worldwide</span>
          </div>
          <UniversalShareBar
            title="Live Exciting Virals Auto-Radar — BezzlePulse & Orize'n Global"
            text="Watch automatically discovered trending dancehall, shorts, comedy, DJ sets, and street culture virals live!"
            targetId="viral-auto-radar-billboard"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>

        {/* Inline Video Lightbox */}
        {playingVideo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={playingVideo.title}
            onClick={() => setPlayingVideo(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#11050A] border border-rose-400/45 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{playingVideo.title}</p>
                  <p className="text-xs text-rose-300 truncate">
                    {playingVideo.channelName} · {playingVideo.radarStreamLabel}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayingVideo(null)}
                  aria-label="Close video player"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${playingVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                  title={playingVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-4 py-3 bg-black/60 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <UniversalShareBar
                  title={playingVideo.title}
                  url={`https://www.youtube.com/watch?v=${playingVideo.videoId}`}
                  imageUrl={playingVideo.posterUrl}
                  targetId={`radar-modal-${playingVideo.videoId}`}
                  variant="compact-dark"
                  onToast={onToast}
                />
                <a
                  href={`https://www.youtube.com/watch?v=${playingVideo.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-rose-500 hover:bg-rose-400 text-white text-xs font-bold transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  Open on YouTube
                </a>
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
