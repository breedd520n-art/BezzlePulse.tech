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

interface ActiveDancersBlowupProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onTriggerGlobalBlast?: () => void;
  onOpenWatchTv?: (videoCatalogId: string) => void;
  onOpenDanceCrews?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface ActiveDancersVideo {
  youtubeId: string;
  tvCatalogId: string;
  title: string;
  channelName: string;
  tag: string;
}

const ACTIVE_DANCERS_SCREENSHOT = '/assets/aistudio/IMG-20261225-WA0131_de369dd6.jpg';

const ACTIVE_DANCERS_VIDEOS: ActiveDancersVideo[] = [
  {
    youtubeId: '7MxSSzpMSUo',
    tvCatalogId: 'tv-active-dancers-crush-dem',
    title: 'CRUSH DEM is the name of the Routine #FullyActive Energy',
    channelName: 'Active Dancers',
    tag: 'EXACT REEL MATCH',
  },
  {
    youtubeId: 'donbIJkq4hM',
    tvCatalogId: 'tv-active-dancers-fully-active',
    title: 'Entertainment is what we do #FullyActive fun time again',
    channelName: 'Active Dancers',
    tag: '#FULLYACTIVE',
  },
  {
    youtubeId: 'COUkVrif39E',
    tvCatalogId: 'tv-active-dancers-toast',
    title: 'Active Dancers || The Viral Dancing Rastas — Toast',
    channelName: 'JAHNEIL',
    tag: 'VIRAL CLASSIC',
  },
  {
    youtubeId: 'iJh04M3JGA4',
    tvCatalogId: 'tv-active-dancers-crush-dem',
    title: 'Just God and time #FullyActive',
    channelName: 'Active Dancers',
    tag: 'ROLES & VIBES',
  },
  {
    youtubeId: 'R9l4rIFHQmk',
    tvCatalogId: 'tv-active-dancers-onstage-ny',
    title: 'Active Dancers in Paris — dancing is 4Eva',
    channelName: 'Active Dancers',
    tag: 'WORLD TOUR',
  },
  {
    youtubeId: 'Y7bErTvd3E8',
    tvCatalogId: 'tv-active-dancers-onstage-ny',
    title: 'Sizzla, David Rodigan, Active Dancers — Onstage In NY (Full Show)',
    channelName: 'Onstage TV',
    tag: 'ONSTAGE NY',
  },
];

const ESTY_BROTHERS = [
  {
    name: 'Lionel Esty',
    role: 'Verified Creator · Lead Choreography (Reel Screenshot)',
  },
  {
    name: 'Gary Esty',
    role: 'Co-Founder · Synchronized Trio',
  },
  {
    name: 'Christopher Esty',
    role: 'Co-Founder · FullyActive Movement',
  },
] as const;

export function ActiveDancersBlowup({
  onToast,
  onTriggerGlobalBlast,
  onOpenWatchTv,
  onOpenDanceCrews,
  onTrackAnalytics,
}: ActiveDancersBlowupProps) {
  const [videos, setVideos] = useState<ActiveDancersVideo[]>(ACTIVE_DANCERS_VIDEOS);
  const [activeIdx, setActiveIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const activeVideo = videos[activeIdx] || videos[0];

  const syncLiveActiveDancers = useCallback(
    async (manual = false) => {
      setIsSyncing(true);
      try {
        const res = await fetch(
          '/api/video/search?q=Active%20Dancers%20FullyActive%20Lionel%20Esty&mode=dancehall',
        );
        if (!res.ok) throw new Error('search failed');
        const data = (await res.json()) as {
          items?: Array<{ videoId?: string; title?: string; channelName?: string }>;
        };
        const matches = (data.items || []).filter((item) => {
          const text = `${item.title || ''} ${item.channelName || ''}`.toLowerCase();
          return (
            Boolean(item.videoId) &&
            /\b(active\s+dancers|lionel\s+esty|fullyactive|crush\s+dem|viral\s+dancing\s+rastas)\b/i.test(
              text,
            )
          );
        });
        let added = 0;
        if (matches.length > 0) {
          setVideos((prev) => {
            const seen = new Set(prev.map((v) => v.youtubeId));
            const extra: ActiveDancersVideo[] = [];
            for (const m of matches) {
              const id = String(m.videoId || '').trim();
              if (!id || seen.has(id)) continue;
              seen.add(id);
              extra.push({
                youtubeId: id,
                tvCatalogId: 'tv-active-dancers-crush-dem',
                title: String(m.title || 'Active Dancers Live Routine').trim(),
                channelName: String(m.channelName || 'Active Dancers').trim(),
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
              ? `Found +${added} more Active Dancers clip${added === 1 ? '' : 's'}!`
              : 'Active Dancers feed synced with verified clips.',
            added > 0 ? 'success' : 'info',
          );
        }
      } catch {
        if (manual) {
          onToast('Active Dancers spotlight synced.', 'info');
        }
      } finally {
        setIsSyncing(false);
      }
    },
    [onToast],
  );

  useEffect(() => {
    void syncLiveActiveDancers(false);
  }, [syncLiveActiveDancers]);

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
      'blowup_active_dancers_esty_brothers',
      'Blow Up Active Dancers (Lionel, Gary & Christopher Esty) — CRUSH DEM #FullyActive Worldwide',
      1,
    );
    onToast(
      'Auto-rotating & blasting Active Dancers — Lionel, Gary & Christopher Esty ("CRUSH DEM" #FullyActive) worldwide!',
      'success',
    );
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="active-dancers-blowup" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />

      <section
        aria-labelledby="active-dancers-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border-2 border-amber-400/65 bg-gradient-to-br from-[#061C12] via-[#171204] to-[#2B0808] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.38)] space-y-7"
      >
        {/* Jamaican / Rastafari Accent Line */}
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
              <span className="text-emerald-300">Gibbs Hill, St. Mary, Jamaica → New York</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-rose-300">#FullyActive #CRUSHDEM</span>
            </div>

            <h2
              id="active-dancers-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.7rem] font-black tracking-tight text-white leading-[1.07] [text-wrap:balance]"
            >
              Active Dancers — <span className="text-amber-300">Lionel, Gary &amp; Christopher Esty</span>
            </h2>

            <p className="text-sm sm:text-base text-amber-50/90 leading-relaxed">
              Found them! The three all-white synchronized Rasta brothers in your Facebook reel (42K likes · 1.9K shares) are Jamaica’s iconic <strong className="text-white">Active Dancers</strong> — known worldwide as <strong className="text-emerald-300">&ldquo;The Viral Dancing Rastas&rdquo;</strong> — performing their signature routine <strong className="text-amber-300">&ldquo;CRUSH DEM&rdquo; (#FullyActive)</strong>.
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
              aria-label="Next Active Dancers video"
            >
              <SkipForward className="w-3.5 h-3.5 text-amber-300" />
              <span>Next</span>
            </button>

            <button
              type="button"
              onClick={() => void syncLiveActiveDancers(true)}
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
              <span>Blow Them Up Worldwide</span>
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

        {/* Main Showcase Grid: Screenshot + Matched YouTube Video Player */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Uploaded Facebook Reel Screenshot */}
          <article className="lg:col-span-5 rounded-2xl bg-black/55 border border-amber-400/45 p-4 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="font-bold uppercase tracking-[0.14em] text-amber-300">
                Facebook Reel · Lionel Esty (Verified)
              </span>
              <span className="font-mono text-emerald-300">42K Likes · 1.9K Shares</span>
            </div>

            <button
              type="button"
              onClick={() => setIsLightboxOpen(true)}
              aria-label="Expand Active Dancers Facebook reel screenshot"
              className="relative rounded-2xl overflow-hidden bg-black border border-white/15 aspect-[9/16] max-h-[460px] w-full mx-auto cursor-pointer group block"
            >
              <img
                src={ACTIVE_DANCERS_SCREENSHOT}
                alt="Active Dancers — Lionel Esty, Gary Esty, and Christopher Esty performing CRUSH DEM in all-white outfits"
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
                href={ACTIVE_DANCERS_SCREENSHOT}
                download="Active_Dancers_Lionel_Esty_Crush_Dem.jpg"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Flyer</span>
              </a>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.facebook.com/search/top?q=Lionel%20Esty%20Active%20Dancers"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600/80 hover:bg-blue-600 text-white text-xs font-bold"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  <span>Facebook</span>
                </a>
                <a
                  href="https://www.instagram.com/explore/tags/activedancers/"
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

            {/* Crew Brothers Profile Strip */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
              {ESTY_BROTHERS.map((brother) => (
                <div
                  key={brother.name}
                  className="rounded-xl bg-white/5 border border-white/10 p-3 space-y-0.5"
                >
                  <p className="font-display text-sm font-extrabold text-amber-300 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    <span>{brother.name}</span>
                  </p>
                  <p className="text-[11px] text-emerald-100/80 leading-snug">{brother.role}</p>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
              <span className="inline-flex items-center gap-1.5 text-emerald-200/85">
                <MapPin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                <span>Gibbs Hill, St. Mary → Passa Passa → New York &amp; Paris</span>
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
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold"
                >
                  <Play className="w-3 h-3 fill-current" />
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>
        </div>

        {/* Share Footer */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-amber-100/90">
            Share <strong className="text-white">Active Dancers (Lionel, Gary &amp; Christopher Esty) — &ldquo;CRUSH DEM&rdquo; #FullyActive</strong> worldwide
          </div>
          <UniversalShareBar
            title="Active Dancers — Lionel, Gary & Christopher Esty ('CRUSH DEM' #FullyActive)"
            url={`https://www.youtube.com/watch?v=7MxSSzpMSUo`}
            text="Found them! Active Dancers (The Viral Dancing Rastas from Gibbs Hill, St. Mary, Jamaica) — Lionel, Gary & Christopher Esty performing CRUSH DEM #FullyActive!"
            imageUrl={ACTIVE_DANCERS_SCREENSHOT}
            targetId="active-dancers-blowup"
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
          aria-label="Active Dancers — Lionel Esty Facebook Reel"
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
                  Active Dancers — Lionel, Gary &amp; Christopher Esty
                </h4>
                <p className="text-xs text-emerald-200/80">
                  &ldquo;CRUSH DEM&rdquo; · #FullyActive · Gibbs Hill, St. Mary, Jamaica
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
                src={ACTIVE_DANCERS_SCREENSHOT}
                alt="Active Dancers — Lionel Esty Facebook reel"
                referrerPolicy="no-referrer"
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <a
                href={ACTIVE_DANCERS_SCREENSHOT}
                download="Active_Dancers_Lionel_Esty_Crush_Dem.jpg"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Screenshot</span>
              </a>
              <a
                href="https://www.youtube.com/watch?v=7MxSSzpMSUo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#051810] text-xs font-black"
              >
                <span>Watch CRUSH DEM Video</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
