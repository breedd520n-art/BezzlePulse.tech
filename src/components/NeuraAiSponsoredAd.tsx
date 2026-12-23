import { useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ExternalLink,
  Globe,
  Megaphone,
  Play,
  RefreshCw,
  RotateCcw,
  Share2,
  Sparkles,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { ORIZEN_OFFICIAL_LOGO_SRC, OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';

interface NeuraAdSpot {
  id: string;
  videoId: string;
  mp4Url?: string;
  title: string;
  channelName: string;
  durationLabel: string;
  campaignTag: string;
  caption: string;
  posterUrl: string;
}

interface NeuraAiSponsoredAdProps {
  onToast?: (msg: string) => void;
  onOpenOrizonPage: () => void;
  onTrackAdInteraction?: (targetId: string, targetLabel: string, metricValue?: number) => void;
}

const SPONSORED_YOUTUBE_SPOTS: NeuraAdSpot[] = [
  {
    id: 'aru-aruengo-evolution',
    videoId: '6ejSatN-X1I',
    mp4Url: '/assets/aistudio/VID-20261222-WA0024_9ff4e784.mp4',
    title: 'ARU — The Face of ARUENGO · The Neura Legacy Reveal Film',
    channelName: 'Orize’n Global · ARUENGO',
    durationLabel: 'Official MP4',
    campaignTag: 'NEW IDENTITY · ARUENGO',
    caption:
      '“Neura was the beginning. ARUENGO is the evolution.” Meet ARU, the new identity carrying forward everything Neura built — helping creators, entrepreneurs, and businesses bring ideas to life.',
    posterUrl: ORIZEN_OFFICIAL_LOGO_SRC,
  },
  {
    id: 'neura-caribbean-unity',
    videoId: '6ejSatN-X1I',
    title: 'Neura AI | Caribbean Unity – Born from Caribbean Creativity, Built for the World',
    channelName: 'TRAPANEUR · Orize’n Global',
    durationLabel: '0:19',
    campaignTag: 'Lead YouTube Commercial',
    caption:
      'Classic Neura AI carries the Caribbean Unity Flag as Orize’n Global’s digital brand ambassador, welcoming viewers to orizenglobal.com.',
    posterUrl: 'https://i.ytimg.com/vi/6ejSatN-X1I/hq720.jpg',
  },
  {
    id: 'orizen-hustling-promo',
    videoId: 'XlVpuqh2IBU',
    title: 'Trapaneur Hustling Promo · Official Orize’n Global Spot',
    channelName: 'Orize’n Global',
    durationLabel: '1:03',
    campaignTag: 'Ecosystem Promo',
    caption:
      'Official YouTube promotional cut spotlighting Trapaneur and the Orize’n Global creative movement from Kingston to the world.',
    posterUrl: 'https://i.ytimg.com/vi/XlVpuqh2IBU/hq720.jpg',
  },
  {
    id: 'orizen-your-grace',
    videoId: '9C1zTyhceyQ',
    title: 'Trapaneur – Your Grace (Official Music Video)',
    channelName: 'Orize’n Global',
    durationLabel: '2:49',
    campaignTag: 'Flagship Showcase',
    caption:
      'Latest flagship Orize’n Global visual streaming alongside OG Radio and artist ventures on orizenglobal.com.',
    posterUrl: 'https://i.ytimg.com/vi/9C1zTyhceyQ/hq720.jpg',
  },
  {
    id: 'orizen-flip-mi-chip',
    videoId: 'bc1PNb5wdzE',
    title: 'Flip Mi Chip — Trapaneur (Orize’n Global)',
    channelName: 'Orize’n Global',
    durationLabel: 'HD Visual',
    campaignTag: 'Label Spotlight',
    caption:
      'High-energy visual release from the Orize’n Global catalog featured in the ecosystem storefront.',
    posterUrl: 'https://i.ytimg.com/vi/bc1PNb5wdzE/hq720.jpg',
  },
];

function isRelevantOrizonNeuraResult(title: string, channelName: string): boolean {
  const hay = `${title} ${channelName}`.toLowerCase();
  if (hay.includes('robotics') || hay.includes('4ne1') || hay.includes('neuron ai')) {
    return false;
  }
  return (
    hay.includes('orize') ||
    hay.includes('trapaneur') ||
    hay.includes('caribbean unity') ||
    hay.includes('orizenglobal')
  );
}

export function NeuraAiSponsoredAd({
  onToast,
  onOpenOrizonPage,
  onTrackAdInteraction,
}: NeuraAiSponsoredAdProps) {
  const [spots, setSpots] = useState<NeuraAdSpot[]>(SPONSORED_YOUTUBE_SPOTS);
  const [activeSpotId, setActiveSpotId] = useState<string>(SPONSORED_YOUTUBE_SPOTS[0].id);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [sharedCopied, setSharedCopied] = useState(false);

  const activeSpot = spots.find((s) => s.id === activeSpotId) || spots[0];

  const handlePlayAd = (spot: NeuraAdSpot = activeSpot) => {
    setActiveSpotId(spot.id);
    setIsPlayingEmbed(true);
    onTrackAdInteraction?.(`ad_play_${spot.videoId}`, `Neura AI Ad · ${spot.title}`, 1);
  };

  const handleSelectSpot = (spot: NeuraAdSpot) => {
    setActiveSpotId(spot.id);
    setIsPlayingEmbed(true);
    onTrackAdInteraction?.(`ad_switch_${spot.videoId}`, `Orize'n Global Spot · ${spot.title}`, 1);
  };

  const handleRefreshYouTubeSpots = async () => {
    if (isRefreshing) return;
    setIsRefreshing(true);
    try {
      const queries = [
        'Neura AI Caribbean Unity Trapaneur',
        'orizenglobal Trapaneur promo',
      ];
      const fetched: NeuraAdSpot[] = [];

      for (const q of queries) {
        const res = await fetch(`/api/video/search?q=${encodeURIComponent(q)}`);
        if (!res.ok) continue;
        const json = await res.json();
        const items = Array.isArray(json) ? json : Array.isArray(json?.items) ? json.items : [];
        for (const item of items) {
          if (!item?.videoId || !item?.title) continue;
          if (!isRelevantOrizonNeuraResult(item.title, item.channelName || '')) continue;
          fetched.push({
            id: `live-${item.videoId}`,
            videoId: item.videoId,
            title: item.title,
            channelName: item.channelName || 'Orize’n Global',
            durationLabel: item.durationLabel || 'YouTube',
            campaignTag: 'Live YouTube Match',
            caption: `Verified live YouTube stream from ${item.channelName || 'Orize’n Global'}.`,
            posterUrl: item.posterUrl || `https://i.ytimg.com/vi/${item.videoId}/hq720.jpg`,
          });
        }
      }

      const merged = new Map<string, NeuraAdSpot>();
      for (const s of SPONSORED_YOUTUBE_SPOTS) {
        merged.set(s.videoId, s);
      }
      for (const s of fetched) {
        if (!merged.has(s.videoId)) {
          merged.set(s.videoId, s);
        }
      }

      const nextList = Array.from(merged.values()).slice(0, 6);
      setSpots(nextList);
      onToast?.(
        `Synced ${nextList.length} verified Neura AI & Orize'n Global YouTube ads.`,
      );
      onTrackAdInteraction?.('neura_ai_refresh', 'Refreshed Neura AI YouTube Spots', nextList.length);
    } catch {
      onToast?.('YouTube feed temporarily busy — playing pinned Neura AI campaign.');
    } finally {
      setIsRefreshing(false);
    }
  };

  const handleShareAd = async () => {
    const shareUrl = activeSpot.mp4Url
      ? 'https://bezzlepulse.tech/?ref=BezzlePulse&item=aruengo-neura-legacy'
      : `https://www.youtube.com/watch?v=${activeSpot.videoId}`;
    const result = await sharePulsingLogoLink(
      shareUrl,
      `ARU · ARUENGO × Orize’n Global — ${activeSpot.title}`,
    );
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2400);
    onTrackAdInteraction?.(`ad_share_${activeSpot.id}`, `Shared Neura / ARUENGO Ad`, 1);
    onToast?.(
      result === 'shared'
        ? 'Shared ARUENGO × Orize’n Global campaign.'
        : 'Copied ARUENGO × Orize’n Global campaign link.',
    );
  };

  return (
    <div id="neura-ai-sponsored-feature" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="md" />
      <section
        aria-label="Sponsored Feature and Advertisement: Neura AI for Orize'n Global"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-[#2DD4BF]/40 bg-gradient-to-br from-[#041418] via-[#09242E] to-[#051014] text-white shadow-[0_24px_64px_-24px_rgba(4,20,24,0.85)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full bg-[#2DD4BF]/12 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full bg-[#F59E0B]/10 blur-3xl"
        />

        <div className="relative z-10 p-5 sm:p-8 lg:p-9 space-y-6">
          {/* Editorial Sponsored Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5 text-xs font-medium text-teal-200/90">
                <OrizenGlobalLogo size="sm" jointLabel="Official Ambassador" />
                <Megaphone className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span className="font-bold text-amber-300 uppercase tracking-wider">
                  Sponsored Feature
                </span>
                <span aria-hidden="true" className="text-white/35">·</span>
                <span>Neura AI → ARU · ARUENGO</span>
              </div>

              <h2 className="font-display text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-white tracking-tight text-balance">
                Neura AI → ARU (The Face of ARUENGO)
              </h2>

              <p className="text-xs sm:text-sm text-teal-100/85 max-w-2xl leading-relaxed">
                Born from Caribbean creativity, built for the world — watch Neura’s official evolution into <strong className="text-amber-300">ARU, the face of ARUENGO</strong> for Orize’n Global, OG Radio, and entrepreneurs worldwide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={() => void handleRefreshYouTubeSpots()}
                disabled={isRefreshing}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
              >
                <RefreshCw className={`w-3.5 h-3.5 text-teal-300 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Syncing YouTube...' : 'Sync YouTube Ads'}
              </button>

              <button
                type="button"
                onClick={() => void handleShareAd()}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {sharedCopied ? (
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                ) : (
                  <Share2 className="w-3.5 h-3.5 text-amber-300" />
                )}
                {sharedCopied ? 'Link Copied' : 'Share Ad'}
              </button>
            </div>
          </div>

          {/* Main Split Spotlight: YouTube Cinema Frame + Editorial Sponsor Deck */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
            {/* Left: Interactive YouTube Commercial Player + Spot Switcher */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-teal-400/35 bg-black shadow-2xl">
                {isPlayingEmbed ? (
                  <div className="relative w-full h-full">
                    {activeSpot.mp4Url ? (
                      <video
                        key={activeSpot.mp4Url}
                        src={`${activeSpot.mp4Url}#t=0.001`}
                        poster={activeSpot.posterUrl}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        onError={() => setIsPlayingEmbed(false)}
                        className="w-full h-full object-contain bg-black"
                      />
                    ) : (
                      <iframe
                        key={activeSpot.videoId}
                        src={`https://www.youtube.com/embed/${activeSpot.videoId}?autoplay=1&rel=0`}
                        title={activeSpot.title}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    )}
                    <button
                      type="button"
                      onClick={() => setIsPlayingEmbed(false)}
                      className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 hover:bg-black border border-white/20 text-[11px] font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <RotateCcw className="w-3 h-3 text-teal-300" />
                      Show Ad Poster
                    </button>
                  </div>
                ) : (
                  <button
                    type="button"
                    onClick={() => handlePlayAd(activeSpot)}
                    aria-label={`Play sponsored ad: ${activeSpot.title}`}
                    className="group relative w-full h-full block text-left cursor-pointer"
                  >
                    {activeSpot.mp4Url ? (
                      <img
                        src={activeSpot.posterUrl}
                        alt={activeSpot.title}
                        className="w-full h-full object-contain bg-white p-8 sm:p-12 group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    ) : (
                      <HighResYtImage
                        src={activeSpot.posterUrl}
                        alt={activeSpot.title}
                        className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                      />
                    )}
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/15" />

                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-teal-400 group-hover:bg-teal-300 text-[#03141F] flex items-center justify-center shadow-[0_0_32px_rgba(45,212,191,0.55)] group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                      </span>
                    </span>

                    <div className="pointer-events-none absolute bottom-4 left-4 right-4 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-medium text-teal-200">
                        <span className="text-amber-300 font-bold">{activeSpot.campaignTag}</span>
                        <span aria-hidden="true">·</span>
                        <span>{activeSpot.channelName}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono tabular-nums">{activeSpot.durationLabel}</span>
                      </div>
                      <p className="font-display text-base sm:text-xl font-bold text-white leading-snug line-clamp-2">
                        {activeSpot.title}
                      </p>
                    </div>
                  </button>
                )}
              </div>

              {/* Multi-Spot Campaign Switcher Strip */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-teal-100/70">
                  <span className="font-medium">Campaign Reels &amp; Orize’n Global Features</span>
                  <span className="font-mono tabular-nums">{spots.length} YouTube Spots</span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {spots.slice(0, 6).map((spot) => {
                    const isSelected = spot.id === activeSpot.id;
                    return (
                      <button
                        key={spot.id}
                        type="button"
                        onClick={() => handleSelectSpot(spot)}
                        className={`group flex items-center gap-3 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-teal-400/15 border-teal-400/60 shadow-sm'
                            : 'bg-black/35 hover:bg-black/55 border-white/10'
                        }`}
                      >
                        <div className="relative w-20 h-12 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                          {spot.mp4Url ? (
                            <img
                              src={spot.posterUrl}
                              alt={spot.title}
                              className="w-full h-full object-contain bg-white p-1 group-hover:scale-105 transition-transform duration-300"
                            />
                          ) : (
                            <HighResYtImage
                              src={spot.posterUrl}
                              alt={spot.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                          )}
                          <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                            <Play className="w-3.5 h-3.5 text-white fill-white" />
                          </span>
                        </div>
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-[11px] font-semibold text-teal-300 truncate">
                            {spot.campaignTag} · <span className="font-mono">{spot.durationLabel}</span>
                          </p>
                          <p className="text-xs font-semibold text-white line-clamp-1">
                            {spot.title}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right: Orize'n Global Sponsor Card & Direct Ecosystem Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-black/35 p-5 sm:p-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2 text-xs font-semibold text-teal-300">
                    <Sparkles className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>Digital Brand Identity · ARU (The Face of ARUENGO)</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight text-balance">
                    “Neura Was the Beginning. ARUENGO Is the Evolution.”
                  </h3>
                </div>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  {activeSpot.caption}
                </p>

                <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-white/60">New Identity</span>
                    <span className="font-semibold text-white text-right">
                      ARU · The Face of ARUENGO (ex-Neura AI)
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-white/60">Brand Sponsor</span>
                    <span className="font-semibold text-teal-300 text-right">
                      Orize’n Global · We Create Opportunity
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-white/60">Flagship Artist</span>
                    <span className="font-semibold text-white text-right">
                      Trapaneur · OG Radio
                    </span>
                  </div>
                  <div className="py-2.5 flex items-center justify-between gap-3">
                    <span className="text-white/60">Official Portal</span>
                    <span className="font-mono text-amber-300 text-right">
                      orizenglobal.com
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-3 pt-1">
                <a
                  href="https://orizenglobal.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    onTrackAdInteraction?.(
                      'orizenglobal_site_click',
                      'Visited orizenglobal.com via Neura AI Ad',
                      1,
                    );
                    onToast?.('Opening Orize’n Global official portal.');
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-teal-400 hover:bg-teal-300 text-[#03141F] text-sm font-extrabold shadow-[0_10px_28px_-6px_rgba(45,212,191,0.55)] transition-transform hover:scale-[1.01] whitespace-nowrap"
                >
                  <Globe className="w-4 h-4 shrink-0" />
                  Visit Orize’n Global
                  <ArrowUpRight className="w-4 h-4 shrink-0" />
                </a>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={() => handlePlayAd(activeSpot)}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                    {isPlayingEmbed ? 'Playing YouTube Ad' : 'Watch YouTube Ad'}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      onTrackAdInteraction?.(
                        'orizenglobal_artist_page',
                        'Opened Trapaneur · Orize’n Global Page',
                        1,
                      );
                      onOpenOrizonPage();
                    }}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/18 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                    Orize’n Global Hub
                  </button>
                </div>

                <a
                  href={`https://www.youtube.com/watch?v=${activeSpot.videoId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    onTrackAdInteraction?.(
                      `youtube_ext_${activeSpot.videoId}`,
                      `Opened YouTube · ${activeSpot.title}`,
                      1,
                    )
                  }
                  className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-black/40 hover:bg-black/65 border border-white/10 text-[11px] font-medium text-white/75 hover:text-white transition-colors whitespace-nowrap"
                >
                  <ExternalLink className="w-3 h-3 text-teal-300 shrink-0" />
                  Watch on YouTube ({activeSpot.videoId})
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
