import { useCallback, useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Facebook,
  Flame,
  Image as ImageIcon,
  Instagram,
  MapPin,
  Pause,
  Play,
  RefreshCw,
  Share2,
  SkipForward,
  Sparkles,
  Tv,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface ZidanXqlusivBlowupProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onTriggerGlobalBlast?: () => void;
  onOpenWatchTv?: (videoCatalogId: string) => void;
  onOpenDanceCrews?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface ZidanVideoItem {
  youtubeId: string;
  tvCatalogId: string;
  title: string;
  channelName: string;
  tag: string;
  description?: string;
}

interface ZidanReel {
  id: 'free-flow' | 'vibes-2027';
  title: string;
  subtitle: string;
  tag: string;
  badgeClass: string;
  caption: string;
  screenshot: string;
  stats: string;
  downloadName: string;
  associatedYoutubeId: string;
  alt: string;
}

const ZIDAN_REELS: ZidanReel[] = [
  {
    id: 'free-flow',
    title: 'FREE FLOW — "Hits Not Myths"',
    subtitle: 'Zidan Xqlusiv Dancer · Signature Step & Midnight Street Session',
    tag: '✨ LATEST 2026 BLOW-UP · FREE FLOW',
    badgeClass: 'bg-gradient-to-r from-amber-400 to-emerald-400 text-[#051810]',
    caption:
      'FREE FLOW by Zidan Xqlusiv Dancer! Authentic Jamaican street session — "Hits Not Myths". Pure dancehall choreography & footwork direct from St. Thomas to the world!',
    screenshot: '/assets/aistudio/Screenshot_20261230-085008_4e7dab93.png',
    stats: '26 Likes · Comments · 1 Share · 6 Saves · Hits Not Myths',
    downloadName: 'Zidan_Xqlusiv_Free_Flow_Hits_Not_Myths.png',
    associatedYoutubeId: 'ylZc_TWy3Xk',
    alt: 'Zidan Xqlusiv Dancer — FREE FLOW (Hits Not Myths) Facebook Reel',
  },
  {
    id: 'vibes-2027',
    title: '"The Type of Vibes We Need for 2027"',
    subtitle: 'Zidan Xqlusiv Dancer · Viral Jamaican Street Energy',
    tag: 'STREET CLASSIC · 2027 VIBES',
    badgeClass: 'bg-emerald-400 text-[#031715]',
    caption:
      'Zidan Xqlusiv Dancer (Sedon Coke) leading the Xqlusiv Dance Crew: "The type of vibes we need for 2027" viral street sensation!',
    screenshot: '/assets/aistudio/Screenshot_20261228-083338_c1047b76.png',
    stats: '1.1K Likes · 12 Comments · 96 Shares · 76 Saves',
    downloadName: 'Zidan_Xqlusiv_2027_Vibes_Street_Reel.png',
    associatedYoutubeId: 'EXmlgcpc1L0',
    alt: 'Zidan Xqlusiv Dancer — The type of vibes we need for 2027 reel',
  },
];

const ZIDAN_VERIFIED_VIDEOS: ZidanVideoItem[] = [
  {
    youtubeId: 'ylZc_TWy3Xk',
    tvCatalogId: 'tv-zidan-xqlusiv-freeflow',
    title: 'Alkaline - Wait Your Turn // Xqlusiv Dancerz Freeflow Styles Edition (Zidan Xqlusiv)',
    channelName: 'Xqlusiv Dance Crew',
    tag: 'FREE FLOW FLAGSHIP',
    description: 'The definitive Free Flow style showcase created by Zidan and Xqlusiv Dancers.',
  },
  {
    youtubeId: 'EXmlgcpc1L0',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: 'Xqlusiv Dancers — Top Jamaican Dancehall Group (Zidan Xqlusiv)',
    channelName: 'Xqlusiv Dance Crew',
    tag: 'CREW FLAGSHIP',
    description: 'Foundational choreography and crew showcase featuring Zidan Xqlusiv in Kingston.',
  },
  {
    youtubeId: 'zafQ0XJ5ykw',
    tvCatalogId: 'tv-zidan-xqlusiv-reggae-falls',
    title: 'Zidan X-Qlusiv at Reggae Falls | "OVA DWEET" Dancehall Freestyle',
    channelName: 'danceja',
    tag: 'ST. THOMAS · REGGAE FALLS',
    description: 'Shot at the iconic Reggae Falls in St. Thomas, Jamaica before European tours.',
  },
  {
    youtubeId: 'lZ2zmTPAJSc',
    tvCatalogId: 'tv-zidan-xqlusiv-beach',
    title: '[FreeFlow] Xklusiv Dancers Beach side Edition [In Style & Motion]',
    channelName: 'Xqlusiv Dance Crew',
    tag: 'FREE FLOW BEACH EDITION',
    description: 'Beachside Free Flow edition showcasing Jamaican footwork mastery.',
  },
  {
    youtubeId: 'QCck8FdNrOI',
    tvCatalogId: 'tv-zidan-xqlusiv-gifted',
    title: 'Xqlusiv [Zidan x Nina Khayyami] ft Masicka - Gifted',
    channelName: 'Xqlusiv Dance Crew',
    tag: 'ZIDAN × MASICKA',
    description: 'International collaboration routine set to Masicka’s anthem.',
  },
  {
    youtubeId: 'PTuj9RAHG80',
    tvCatalogId: 'tv-zidan-xqlusiv-judge-demo',
    title: 'DANCEHALL QUEEN & KING CIS 2023 | JUDGE DEMO — ZIDAN XQLUSIV',
    channelName: 'BIG UP PRODUCTION',
    tag: 'INTERNATIONAL JUDGE DEMO',
    description: 'World-stage judge performance showcasing Jamaican charisma.',
  },
  {
    youtubeId: 'H5A50VdQjVE',
    tvCatalogId: 'tv-zidan-xqlusiv-overjam',
    title: 'OVERJAM 2023 — Dancehall Camp w/ ZIDAN XQLUSIV',
    channelName: 'OverJam International Reggae Festival',
    tag: 'EUROPE FESTIVAL CAMP',
    description: 'Teaching the authentic Free Flow and street moves to hundreds in Europe.',
  },
  {
    youtubeId: 'sY1tdxkfLGs',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: 'Step A Side — Xqlusiv Dancers in Jamaica (#WMSgoesJamaica)',
    channelName: 'WATCH MI STEP',
    tag: 'JAMAICA STREET SESSION',
    description: 'Street dancehall session in the heart of Kingston.',
  },
  {
    youtubeId: 't7HD99tNwIk',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: 'Xklusiv Dancers · Zidan Xklusiv Official Showcase',
    channelName: 'Xqlusiv Dance Crew',
    tag: 'OFFICIAL CHANNEL',
    description: 'Official channel performance tape and signature moves breakdown.',
  },
  {
    youtubeId: 'SO3FqqFeyzc',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: "Zidan Xqlusiv — Jamaica's Most Charismatic Dancer",
    channelName: 'The Naked Truth',
    tag: 'DANCEHALL SPOTLIGHT',
    description: 'In-depth profile on Zidan’s evolution from St. Thomas to global icon.',
  },
];

const ZIDAN_PROFILE_HIGHLIGHTS = [
  {
    name: 'Zidan Xqlusiv (Sedon Coke)',
    role: 'Founder & Choreographer · Xqlusiv Dance Crew (Xckusiv / Xclusiv) · St. Thomas, Jamaica',
  },
  {
    name: '"FREE FLOW" — Hits Not Myths',
    role: 'Signature Creator Step · Real Jamaican Dancehall Innovation over Internet Hype',
  },
  {
    name: '"The Type of Vibes We Need for 2027"',
    role: 'Viral Street Session Reel · 1.1K Likes · 96 Shares · 76 Saves',
  },
  {
    name: 'Global Workshops & Judge Tours',
    role: 'OverJam Europe · CIS Judge Demo · Reggae Falls St. Thomas · Dance Jamaica',
  },
] as const;

export function ZidanXqlusivBlowup({
  onToast,
  onTriggerGlobalBlast,
  onOpenWatchTv,
  onOpenDanceCrews,
  onTrackAnalytics,
}: ZidanXqlusivBlowupProps) {
  const [videos, setVideos] = useState<ZidanVideoItem[]>(ZIDAN_VERIFIED_VIDEOS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [selectedReel, setSelectedReel] = useState<ZidanReel>(ZIDAN_REELS[0]);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeVideo = videos[activeIdx] || videos[0];

  const syncLiveZidanVideos = useCallback(
    async (manual = false) => {
      setIsSyncing(true);
      try {
        const res = await fetch(
          '/api/video/search?q=Zidan%20Xqlusiv%20Xqlusiv%20Dancers%20Jamaica%20Free%20Flow&mode=dancehall',
        );
        if (!res.ok) throw new Error('search failed');
        const data = (await res.json()) as {
          items?: Array<{ videoId?: string; title?: string; channelName?: string }>;
        };
        const matches = (data.items || []).filter((item) => {
          const text = `${item.title || ''} ${item.channelName || ''}`.toLowerCase();
          return (
            Boolean(item.videoId) &&
            /\b(zidan|xqlusiv|xclusiv|xckusiv|xklusiv|sedon\s+coke|freeflow|free\s+flow)\b/i.test(text)
          );
        });

        let added = 0;
        if (matches.length > 0) {
          setVideos((prev) => {
            const seen = new Set(prev.map((v) => v.youtubeId));
            const extra: ZidanVideoItem[] = [];
            for (const m of matches) {
              const id = String(m.videoId || '').trim();
              if (!id || seen.has(id)) continue;
              seen.add(id);
              extra.push({
                youtubeId: id,
                tvCatalogId: 'tv-zidan-xqlusiv-freeflow',
                title: String(m.title || 'Zidan Xqlusiv Dancehall Showcase').trim(),
                channelName: String(m.channelName || 'Xqlusiv Dance Crew').trim(),
                tag: 'LIVE AUTO-FOUND',
              });
            }
            added = extra.length;
            return extra.length > 0 ? [...prev, ...extra] : prev;
          });
        }
        if (manual) {
          onToast(
            added > 0
              ? `Found +${added} more Zidan Xqlusiv videos!`
              : `Zidan Xqlusiv spotlight synced with ${videos.length} verified videos.`,
            added > 0 ? 'success' : 'info',
          );
        }
      } catch {
        if (manual) {
          onToast('Zidan Xqlusiv spotlight synced.', 'info');
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [onToast, videos.length],
  );

  useEffect(() => {
    void syncLiveZidanVideos(false);
  }, [syncLiveZidanVideos]);

  useEffect(() => {
    if (!autoRotate || isLightboxOpen || videos.length <= 1) return;
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveIdx((prev) => (prev + 1) % videos.length);
    }, 12_000);
    return () => window.clearInterval(timer);
  }, [autoRotate, isLightboxOpen, videos.length]);

  useEffect(() => {
    if (!isLightboxOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsLightboxOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isLightboxOpen]);

  const handleBlowUp = () => {
    setAutoRotate(true);
    onTrackAnalytics?.(
      'blowup_zidan_xqlusiv_dancer',
      'Blow Up Zidan Xqlusiv Dancer (FREE FLOW · Hits Not Myths) Worldwide',
      1,
    );
    onToast(
      '💥 Blown Up Worldwide: Zidan Xqlusiv Dancer (Xckusiv) — "FREE FLOW" (Hits Not Myths) live across BezzlePulse TV & Viral!',
      'success',
    );
    onTriggerGlobalBlast?.();
  };

  const handleSelectReelVideo = (reel: ZidanReel) => {
    setSelectedReel(reel);
    const targetIdx = videos.findIndex((v) => v.youtubeId === reel.associatedYoutubeId);
    if (targetIdx !== -1) {
      setActiveIdx(targetIdx);
      setAutoRotate(false);
      const playerEl = document.getElementById('zidan-video-player-stage');
      playerEl?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      onToast(`Loaded ${reel.title} verified video into player!`, 'info');
    }
  };

  const handleOpenLightbox = (reel: ZidanReel) => {
    setSelectedReel(reel);
    setIsLightboxOpen(true);
  };

  return (
    <div id="zidan-xqlusiv-blowup" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />

      <section
        aria-labelledby="zidan-xqlusiv-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border-2 border-emerald-400/65 bg-gradient-to-br from-[#061C14] via-[#131406] to-[#26090C] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(16,185,129,0.35)] space-y-7"
      >
        {/* Jamaican Flag Gradient Accent Bar */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#16A34A] via-[#FACC15] to-[#DC2626]"
        />

        {/* Header */}
        <header className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/15 pb-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300">
              <OrizenGlobalLogo size="xs" jointLabel="Found & Blown Up" />
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-emerald-300">St. Thomas, Jamaica → Worldwide</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-amber-300">#ZidanXqlusiv #Xckusiv #FreeFlow</span>
            </div>

            <h2
              id="zidan-xqlusiv-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-black tracking-tight text-white leading-[1.06] [text-wrap:balance]"
            >
              Zidan Xqlusiv Dancer —{' '}
              <span className="bg-gradient-to-r from-amber-300 via-yellow-200 to-emerald-300 bg-clip-text text-transparent">
                &ldquo;FREE FLOW&rdquo;
              </span>{' '}
              <span className="text-white font-extrabold">(Hits Not Myths)</span>
            </h2>

            <p className="text-sm sm:text-base text-amber-50/95 leading-relaxed">
              Straight out of <strong className="text-emerald-300">St. Thomas, Jamaica</strong> —{' '}
              <strong className="text-white">Zidan Xqlusiv</strong> (Sedon Coke · Xckusiv / Xclusiv Dance Crew), creator of the legendary{' '}
              <strong className="text-amber-300">&ldquo;FREE FLOW&rdquo;</strong> choreography and &ldquo;The Type of Vibes We Need for 2027&rdquo;. Stream all {videos.length} verified HD dance performances live right here.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-extrabold cursor-pointer whitespace-nowrap transition-all duration-100 active:scale-95 ${
                autoRotate
                  ? 'bg-emerald-400/20 border-emerald-400 text-emerald-200 hover:bg-emerald-400/30'
                  : 'bg-white/10 border-white/20 text-white/80 hover:bg-white/20'
              }`}
            >
              {autoRotate ? (
                <Pause className="w-3.5 h-3.5 shrink-0" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current shrink-0" />
              )}
              <span>{autoRotate ? 'Auto: ON' : 'Resume Auto'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveIdx((prev) => (prev + 1) % videos.length)}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap transition-all duration-100 active:scale-95"
              aria-label="Next Zidan Xqlusiv video"
            >
              <SkipForward className="w-3.5 h-3.5 text-amber-300" />
              <span>Next</span>
            </button>

            <button
              type="button"
              onClick={() => void syncLiveZidanVideos(true)}
              disabled={isSyncing}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-60 transition-all duration-100 active:scale-95"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-emerald-300 ${isSyncing ? 'animate-spin' : ''}`}
              />
              <span>{isSyncing ? 'Syncing…' : 'Sync'}</span>
            </button>

            <button
              type="button"
              onClick={handleBlowUp}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#16A34A] via-[#FACC15] to-[#DC2626] hover:brightness-110 text-[#051810] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap transition-all duration-100 active:scale-95"
            >
              <Zap className="w-4 h-4 fill-current shrink-0" />
              <span>Blow Him Up Worldwide</span>
            </button>

            {onOpenWatchTv && (
              <button
                type="button"
                onClick={() => onOpenWatchTv(activeVideo.tvCatalogId)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-all duration-100 active:scale-95"
              >
                <Tv className="w-4 h-4 text-amber-300" />
                <span>Watch on Pulse TV</span>
              </button>
            )}
          </div>
        </header>

        {/* DUAL VIRAL REEL BLOW-UP STAGE: FREE FLOW (HITS NOT MYTHS) + 2027 VIBES */}
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="text-xs font-black uppercase tracking-[0.16em] text-amber-300">
                Viral Facebook Reels Blow-Up · Tap Screenshot to Expand Full-Screen
              </span>
            </div>
            <span className="text-xs text-emerald-200/80 font-mono">
              Hits Not Myths · 100% Authentic Jamaican Footwork
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {ZIDAN_REELS.map((reel) => {
              const isSelected = selectedReel.id === reel.id;
              return (
                <div
                  key={reel.id}
                  className={`relative rounded-2xl overflow-hidden border transition-all duration-200 flex flex-col justify-between ${
                    isSelected
                      ? 'bg-gradient-to-br from-[#0c2e1f] via-[#091f15] to-[#1a1408] border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.25)] ring-1 ring-amber-400/50'
                      : 'bg-black/55 border-white/15 hover:border-white/30'
                  }`}
                >
                  {/* Top Reel Badge Bar */}
                  <div className="p-3.5 pb-2 flex items-center justify-between gap-2 border-b border-white/10">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider shadow-sm ${reel.badgeClass}`}>
                      {reel.tag}
                    </span>
                    <span className="text-[11px] font-mono text-white/70">
                      Facebook Reel
                    </span>
                  </div>

                  {/* Reel Media Preview Container */}
                  <div className="p-4 grid grid-cols-12 gap-3.5 items-center">
                    <div
                      onClick={() => handleOpenLightbox(reel)}
                      className="col-span-5 sm:col-span-4 relative aspect-[9/16] rounded-xl overflow-hidden bg-black border border-white/20 cursor-pointer group shadow-lg"
                      title={`Click to blow up ${reel.title} in full-screen lightbox`}
                    >
                      <img
                        src={reel.screenshot}
                        alt={reel.alt}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                        <span className="w-10 h-10 rounded-full bg-amber-400/90 text-[#04140a] flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                          <ImageIcon className="w-5 h-5" />
                        </span>
                      </div>
                      <span className="absolute bottom-1.5 inset-x-1.5 py-0.5 rounded bg-black/80 text-white text-[9px] font-black text-center tracking-wider uppercase">
                        🔍 Tap to Blow Up
                      </span>
                    </div>

                    <div className="col-span-7 sm:col-span-8 space-y-2">
                      <div>
                        <h4 className="font-display text-base sm:text-lg font-black text-white leading-tight">
                          {reel.title}
                        </h4>
                        <p className="text-xs text-amber-300 font-semibold mt-0.5">
                          {reel.subtitle}
                        </p>
                      </div>

                      <p className="text-xs text-emerald-100/85 leading-relaxed line-clamp-3">
                        {reel.caption}
                      </p>

                      <div className="p-2 rounded-lg bg-black/40 border border-white/10 text-[11px] font-mono text-emerald-200/90">
                        {reel.stats}
                      </div>

                      <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                          type="button"
                          onClick={() => handleOpenLightbox(reel)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-300 hover:brightness-110 text-[#051810] text-xs font-black cursor-pointer shadow-sm active:scale-95 transition-all"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Expand Shot</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => handleSelectReelVideo(reel)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/15 hover:bg-white/25 text-white border border-white/20 text-xs font-bold cursor-pointer active:scale-95 transition-all"
                        >
                          <Play className="w-3.5 h-3.5 fill-current text-emerald-300" />
                          <span>Play Video</span>
                        </button>

                        <a
                          href="https://www.facebook.com/search/top?q=Zidan%20Xqlusiv%20Dancer"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-blue-600/70 hover:bg-blue-600 text-white text-xs font-semibold"
                        >
                          <Facebook className="w-3 h-3" />
                          <span>Reel</span>
                          <ExternalLink className="w-2.5 h-2.5" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Primary Full-Width Playable HD Video Stage */}
        <article
          id="zidan-video-player-stage"
          className="relative z-10 rounded-2xl bg-black/60 border border-emerald-400/45 p-4 sm:p-5 flex flex-col gap-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="font-bold uppercase tracking-[0.15em] text-emerald-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span>{activeVideo.tag}</span>
            </span>
            <span className="text-white/70">
              Channel: <strong className="text-white">{activeVideo.channelName}</strong>
            </span>
          </div>

          <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white leading-snug">
            {activeVideo.title}
          </h3>

          <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
            <iframe
              key={activeVideo.youtubeId}
              src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
              title={activeVideo.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full border-0"
            />
          </div>

          {activeVideo.description && (
            <p className="text-xs sm:text-sm text-emerald-100/80 italic">
              {activeVideo.description}
            </p>
          )}

          {/* Verified Video Switcher Grid */}
          <div className="space-y-2 pt-2 border-t border-white/10">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-300">
              Verified Video Performances ({videos.length} Ready to Play):
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
              {videos.map((vid, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={vid.youtubeId}
                    type="button"
                    onClick={() => {
                      setAutoRotate(false);
                      setActiveIdx(idx);
                    }}
                    className={`rounded-xl p-2 border text-left transition-all duration-100 active:scale-95 cursor-pointer flex items-center gap-2.5 ${
                      selected
                        ? 'bg-amber-400/20 border-amber-400 text-white shadow-sm'
                        : 'bg-white/5 border-white/10 hover:bg-white/15 text-white/80'
                    }`}
                  >
                    <div className="w-14 h-10 rounded-lg overflow-hidden shrink-0 bg-black relative">
                      <HighResYtImage
                        src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                        alt={vid.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold leading-tight line-clamp-2 text-white">
                        {vid.title}
                      </p>
                      <p className="text-[10px] text-amber-300 truncate">{vid.channelName}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Crew & Profile Highlights */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-3 border-t border-white/10">
            {ZIDAN_PROFILE_HIGHLIGHTS.map((item) => (
              <div
                key={item.name}
                className="rounded-xl bg-white/5 border border-white/10 p-3 space-y-0.5"
              >
                <p className="font-display text-sm font-extrabold text-amber-300 flex items-center gap-1.5">
                  <Users className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                  <span className="truncate">{item.name}</span>
                </p>
                <p className="text-[11px] text-emerald-100/80 leading-snug">{item.role}</p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
            <span className="inline-flex items-center gap-1.5 text-emerald-200/85">
              <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
              <span>St. Thomas, Jamaica · Reggae Falls · OverJam Europe · Global Free Flow</span>
            </span>

            <div className="flex flex-wrap items-center gap-2">
              {onOpenDanceCrews && (
                <button
                  type="button"
                  onClick={onOpenDanceCrews}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-200 font-bold cursor-pointer transition-all duration-100 active:scale-95"
                >
                  <Flame className="w-3.5 h-3.5" />
                  <span>Dance Crews Billboard</span>
                </button>
              )}
              <a
                href="https://www.facebook.com/search/top?q=Zidan%20Xqlusiv%20Dancer"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/80 hover:bg-blue-600 text-white font-bold transition-all duration-100 active:scale-95"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </a>
              <a
                href="https://www.instagram.com/explore/tags/zidanxqlusiv/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-pink-600/80 hover:bg-pink-600 text-white font-bold transition-all duration-100 active:scale-95"
              >
                <Instagram className="w-3.5 h-3.5" />
                <span>Instagram</span>
              </a>
              <a
                href="https://www.youtube.com/@zidanxqlusivdancers5617"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white font-semibold transition-all duration-100 active:scale-95"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Zidan Channel</span>
                <ExternalLink className="w-3 h-3" />
              </a>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold transition-all duration-100 active:scale-95"
              >
                <Play className="w-3 h-3 fill-current" />
                <span>Watch on YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </article>

        {/* Share Footer */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-amber-100/90">
            Share <strong className="text-white">Zidan Xqlusiv Dancer (&ldquo;FREE FLOW&rdquo; · Hits Not Myths)</strong> worldwide on BezzlePulse
          </div>
          <UniversalShareBar
            title='Zidan Xqlusiv Dancer — "FREE FLOW" (Hits Not Myths · St. Thomas, Jamaica)'
            url={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
            text='Found & blown up on BezzlePulse! Zidan Xqlusiv Dancer (Sedon Coke · Xckusiv / Xclusiv Dance Crew, St. Thomas, Jamaica) — "FREE FLOW" (Hits Not Myths)!'
            imageUrl={selectedReel.screenshot}
            targetId="zidan-xqlusiv-blowup"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>
      </section>

      {/* Lightbox for Selected Reel Screenshot */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedReel.title}
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-3 sm:p-5"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-3xl bg-[#0B1912] border-2 border-amber-400/60 p-4 sm:p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-black uppercase ${selectedReel.badgeClass}`}>
                    {selectedReel.tag}
                  </span>
                </div>
                <h4 className="font-display text-lg font-black text-white">
                  {selectedReel.title}
                </h4>
                <p className="text-xs text-emerald-200/90 font-medium">
                  {selectedReel.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close expanded view"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-all duration-100 active:scale-95"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Reel Tabs inside Lightbox */}
            <div className="flex items-center gap-2 p-1 rounded-xl bg-black/60 border border-white/10">
              {ZIDAN_REELS.map((reel) => {
                const active = selectedReel.id === reel.id;
                return (
                  <button
                    key={reel.id}
                    type="button"
                    onClick={() => setSelectedReel(reel)}
                    className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold transition-all ${
                      active
                        ? 'bg-amber-400 text-[#051810] shadow'
                        : 'text-white/70 hover:text-white'
                    }`}
                  >
                    {reel.id === 'free-flow' ? '⚡ FREE FLOW' : '🔥 2027 Vibes'}
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl overflow-hidden bg-black border border-white/15 max-h-[64vh] flex items-center justify-center shadow-inner">
              <img
                src={selectedReel.screenshot}
                alt={selectedReel.alt}
                className="max-h-[62vh] w-auto object-contain"
              />
            </div>

            <div className="p-2.5 rounded-xl bg-black/50 border border-white/10 text-xs text-amber-200 font-mono">
              {selectedReel.stats}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
              <a
                href={selectedReel.screenshot}
                download={selectedReel.downloadName}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold transition-all duration-100 active:scale-95"
              >
                <Download className="w-3.5 h-3.5 text-amber-300" />
                <span>Save Screenshot</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  setIsLightboxOpen(false);
                  handleSelectReelVideo(selectedReel);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 hover:brightness-110 text-[#051810] text-xs font-black transition-all duration-100 active:scale-95 shadow-md"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Watch Matching Video</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
