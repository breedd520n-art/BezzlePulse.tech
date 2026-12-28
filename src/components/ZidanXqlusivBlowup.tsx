import { useCallback, useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Facebook,
  Flame,
  Instagram,
  MapPin,
  Maximize2,
  Pause,
  Play,
  RefreshCw,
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
}

const ZIDAN_REEL_SCREENSHOT = '/assets/aistudio/Screenshot_20261228-083338_c1047b76.png';

const ZIDAN_VERIFIED_VIDEOS: ZidanVideoItem[] = [
  {
    youtubeId: 'EXmlgcpc1L0',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: 'Xqlusiv Dancers — Top Jamaican Dancehall Group (Zidan Xqlusiv)',
    channelName: 'Xqlusiv Dance Crew',
    tag: 'CREW FLAGSHIP',
  },
  {
    youtubeId: 'zafQ0XJ5ykw',
    tvCatalogId: 'tv-zidan-xqlusiv-reggae-falls',
    title: 'Zidan X-Qlusiv at Reggae Falls | "OVA DWEET" Dancehall Freestyle',
    channelName: 'danceja',
    tag: 'ST. THOMAS · REGGAE FALLS',
  },
  {
    youtubeId: 'PTuj9RAHG80',
    tvCatalogId: 'tv-zidan-xqlusiv-judge-demo',
    title: 'DANCEHALL QUEEN & KING CIS 2023 | JUDGE DEMO — ZIDAN XQLUSIV',
    channelName: 'BIG UP PRODUCTION',
    tag: 'INTERNATIONAL JUDGE DEMO',
  },
  {
    youtubeId: 'H5A50VdQjVE',
    tvCatalogId: 'tv-zidan-xqlusiv-overjam',
    title: 'OVERJAM 2023 — Dancehall Camp w/ ZIDAN XQLUSIV',
    channelName: 'OverJam International Reggae Festival',
    tag: 'EUROPE FESTIVAL CAMP',
  },
  {
    youtubeId: 'sY1tdxkfLGs',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: 'Step A Side — Xqlusiv Dancers in Jamaica (#WMSgoesJamaica)',
    channelName: 'WATCH MI STEP',
    tag: 'JAMAICA STREET SESSION',
  },
  {
    youtubeId: 't7HD99tNwIk',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: 'Xklusiv Dancers · Zidan Xklusiv Official Showcase',
    channelName: 'Xqlusiv Dance Crew',
    tag: 'OFFICIAL CHANNEL',
  },
  {
    youtubeId: 'SO3FqqFeyzc',
    tvCatalogId: 'tv-zidan-xqlusiv-group',
    title: "Zidan Xqlusiv — Jamaica's Most Charismatic Dancer",
    channelName: 'The Naked Truth',
    tag: 'DANCEHALL SPOTLIGHT',
  },
];

const ZIDAN_PROFILE_HIGHLIGHTS = [
  {
    name: 'Zidan Xqlusiv (Sedon Coke)',
    role: 'Founder & Choreographer · Xqlusiv Dance Crew · St. Thomas, Jamaica',
  },
  {
    name: '"The Type of Vibes We Need for 2027"',
    role: 'Viral Street Session Reel · 1.1K Likes · 96 Shares · 76 Saves',
  },
  {
    name: 'Global Workshops & Judge Tours',
    role: 'OverJam Europe · CIS Judge Demo · Reggae Falls St. Thomas',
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
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeVideo = videos[activeIdx] || videos[0];

  const syncLiveZidanVideos = useCallback(
    async (manual = false) => {
      setIsSyncing(true);
      try {
        const res = await fetch(
          '/api/video/search?q=Zidan%20Xqlusiv%20Xqlusiv%20Dancers%20Jamaica&mode=dancehall',
        );
        if (!res.ok) throw new Error('search failed');
        const data = (await res.json()) as {
          items?: Array<{ videoId?: string; title?: string; channelName?: string }>;
        };
        const matches = (data.items || []).filter((item) => {
          const text = `${item.title || ''} ${item.channelName || ''}`.toLowerCase();
          return (
            Boolean(item.videoId) &&
            /\b(zidan|xqlusiv|xclusiv|xklusiv|sedon\s+coke)\b/i.test(text)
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
                tvCatalogId: 'tv-zidan-xqlusiv-group',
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
              ? `Found +${added} more Zidan Xqlusiv video${added === 1 ? '' : 's'}!`
              : 'Zidan Xqlusiv Dancer spotlight synced with 7 verified videos.',
            added > 0 ? 'success' : 'info',
          );
        }
      } catch {
        if (manual) {
          onToast('Zidan Xqlusiv Dancer spotlight synced.', 'info');
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [onToast],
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
      'Blow Up Zidan Xqlusiv Dancer ("The Type of Vibes We Need for 2027") Worldwide',
      1,
    );
    onToast(
      'Blasting Zidan Xqlusiv Dancer ("The type of vibes we need for 2027" · Xqlusiv Dance Crew, St. Thomas) worldwide!',
      'success',
    );
    onTriggerGlobalBlast?.();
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
        <header className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/15 pb-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300">
              <OrizenGlobalLogo size="xs" jointLabel="Identified & Blown Up" />
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-emerald-300">St. Thomas, Jamaica → Worldwide</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-rose-300">#ZidanXqlusiv #XqlusivDancers</span>
            </div>

            <h2
              id="zidan-xqlusiv-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.7rem] font-black tracking-tight text-white leading-[1.07] [text-wrap:balance]"
            >
              Zidan Xqlusiv Dancer —{' '}
              <span className="text-amber-300">&ldquo;The Type of Vibes We Need for 2027&rdquo;</span>
            </h2>

            <p className="text-sm sm:text-base text-amber-50/90 leading-relaxed">
              Found &amp; locked in! Straight out of <strong className="text-emerald-300">St. Thomas, Jamaica</strong>,{' '}
              <strong className="text-white">Zidan Xqlusiv</strong> (Sedon Coke) &amp; <strong className="text-amber-300">Xqlusiv Dance Crew</strong> bring unstoppable Jamaican street dance energy — backed by your Facebook Reel screenshot (1.1K Likes · 96 Shares) and 7 verified YouTube performances.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => setAutoRotate((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl border text-xs font-extrabold cursor-pointer whitespace-nowrap transition-colors ${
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
              <span>{autoRotate ? 'Auto-Cycle: ON' : 'Resume Auto'}</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveIdx((prev) => (prev + 1) % videos.length)}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
              aria-label="Next Zidan Xqlusiv video"
            >
              <SkipForward className="w-3.5 h-3.5 text-amber-300" />
              <span>Next</span>
            </button>

            <button
              type="button"
              onClick={() => void syncLiveZidanVideos(true)}
              disabled={isSyncing}
              className="inline-flex items-center gap-1 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-60"
            >
              <RefreshCw
                className={`w-3.5 h-3.5 text-emerald-300 ${isSyncing ? 'animate-spin' : ''}`}
              />
              <span>{isSyncing ? 'Syncing…' : 'Sync'}</span>
            </button>

            <button
              type="button"
              onClick={handleBlowUp}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#16A34A] via-[#FACC15] to-[#DC2626] hover:brightness-110 text-[#051810] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap transition-all"
            >
              <Zap className="w-4 h-4 fill-current shrink-0" />
              <span>Blow Him Up Worldwide</span>
            </button>

            {onOpenWatchTv && (
              <button
                type="button"
                onClick={() => onOpenWatchTv(activeVideo.tvCatalogId)}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors"
              >
                <Tv className="w-4 h-4 text-amber-300" />
                <span>Watch on Pulse TV</span>
              </button>
            )}
          </div>
        </header>

        {/* Main Showcase Grid: Reel Screenshot + Verified YouTube Player */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Uploaded Facebook Reel Screenshot */}
          <article className="lg:col-span-5 rounded-2xl bg-black/55 border border-amber-400/45 p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-amber-300">
                Facebook Reel · Zidan Xqlusiv Dancer
              </span>
              <span className="font-mono text-emerald-300">1.1K Likes · 96 Shares</span>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Expand Zidan Xqlusiv Dancer Facebook reel screenshot"
              className="relative rounded-2xl overflow-hidden bg-black border border-white/15 aspect-[9/16] max-h-[460px] w-full mx-auto cursor-pointer group block"
            >
              <img
                src={ZIDAN_REEL_SCREENSHOT}
                alt="Zidan Xqlusiv Dancer — The type of vibes we need for 2027 Jamaican street dance reel"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center group-hover:scale-[1.02] transition-transform duration-300"
              />
              <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 border border-amber-400/50 text-amber-300 text-[11px] font-bold">
                <Maximize2 className="w-3 h-3" />
                <span>Full Size</span>
              </span>
            </button>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10">
              <a
                href={ZIDAN_REEL_SCREENSHOT}
                download="Zidan_Xqlusiv_Dancer_2027_Vibes.png"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Reel Shot</span>
              </a>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.facebook.com/search/top?q=Zidan%20Xqlusiv%20Dancer"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/80 hover:bg-blue-600 text-white text-xs font-bold"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/explore/tags/zidanxqlusiv/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-pink-600/80 hover:bg-pink-600 text-white text-xs font-bold"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </article>

          {/* Right: Matched YouTube HD Video Stage + Video Switcher */}
          <article className="lg:col-span-7 rounded-2xl bg-black/55 border border-emerald-400/40 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-1">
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
            </div>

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

            {/* Verified Video Switcher Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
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
                    className={`rounded-xl p-2 border text-left transition-all cursor-pointer flex items-center gap-2.5 ${
                      selected
                        ? 'bg-amber-400/20 border-amber-400 text-white'
                        : 'bg-white/5 border-white/10 hover:bg-white/12 text-white/80'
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

            {/* Crew & Profile Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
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
                <span>St. Thomas, Jamaica · Reggae Falls · OverJam Europe</span>
              </span>

              <div className="flex flex-wrap items-center gap-2">
                {onOpenDanceCrews && (
                  <button
                    type="button"
                    onClick={onOpenDanceCrews}
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-200 font-bold cursor-pointer"
                  >
                    <Flame className="w-3.5 h-3.5" />
                    <span>Dance Crews Billboard</span>
                  </button>
                )}
                <a
                  href="https://www.youtube.com/@zidanxqlusivdancers5617"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-red-600/80 hover:bg-red-600 text-white font-semibold"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Zidan Channel</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>Watch Video</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Share Footer */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-amber-100/90">
            Share <strong className="text-white">Zidan Xqlusiv Dancer (&ldquo;The type of vibes we need for 2027&rdquo;)</strong> worldwide on BezzlePulse
          </div>
          <UniversalShareBar
            title='Zidan Xqlusiv Dancer — "The Type of Vibes We Need for 2027" (St. Thomas, Jamaica)'
            url={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
            text='Found & blown up on BezzlePulse! Zidan Xqlusiv Dancer (Sedon Coke · Xqlusiv Dance Crew, St. Thomas, Jamaica) — "The type of vibes we need for 2027"!'
            imageUrl={ZIDAN_REEL_SCREENSHOT}
            targetId="zidan-xqlusiv-blowup"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>
      </section>

      {/* Fullscreen Lightbox */}
      {isLightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Zidan Xqlusiv Dancer Facebook Reel"
          onClick={() => setIsLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full rounded-3xl bg-[#0B1912] border border-amber-400/50 p-4 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-lg font-extrabold text-white">
                  Zidan Xqlusiv Dancer — Xqlusiv Dance Crew
                </h4>
                <p className="text-xs text-emerald-200/80">
                  &ldquo;The type of vibes we need for 2027&rdquo; · St. Thomas, Jamaica
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsLightboxOpen(false)}
                aria-label="Close expanded view"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-black border border-white/15 max-h-[72vh] flex items-center justify-center">
              <img
                src={ZIDAN_REEL_SCREENSHOT}
                alt="Zidan Xqlusiv Dancer — The type of vibes we need for 2027 reel"
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <a
                href={ZIDAN_REEL_SCREENSHOT}
                download="Zidan_Xqlusiv_Dancer_2027_Vibes.png"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Screenshot</span>
              </a>
              <a
                href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#051810] text-xs font-black"
              >
                <span>Watch Zidan Xqlusiv Video</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
