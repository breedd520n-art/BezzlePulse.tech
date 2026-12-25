import { useEffect, useState } from 'react';
import {
  Download,
  ExternalLink,
  Film,
  Flame,
  Maximize2,
  Pause,
  Play,
  QrCode,
  SkipForward,
  Sparkles,
  Tv,
  X,
  Zap,
} from 'lucide-react';
import type { NavTab } from '../types';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface Live2LeadAndFlyersBlowupProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onNavigateTab: (tab: NavTab) => void;
  onTriggerGlobalBlast?: () => void;
  onOpenWatchLive2LeadTv?: (youtubeId: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface Live2LeadVideoOption {
  youtubeId: string;
  title: string;
  channelName: string;
  durationLabel: string;
}

interface PromoFlyerItem {
  id: string;
  title: string;
  subtitle: string;
  tag: string;
  src: string;
  caption: string;
  qrUrl: string;
  actionLabel: string;
}

const LIVE2LEAD_SCREENSHOT = '/assets/aistudio/Screenshot_20261224-065147_68b4a82b.png';
const SPVZO_WICKED_VIDEO_NEW = '/assets/aistudio/VID-20261225-WA0119_1__9097abfb.mp4';
const SPVZO_WICKED_VIDEO_ALT = '/assets/aistudio/VID-20261225-WA0113_2fdd09be.mp4';
const FLYER_LIV_ROLE_OUT = '/assets/aistudio/IMG-20261225-WA0085_305e28bc.jpg';
const FLYER_FYAHFLAMEZ_QR = '/assets/aistudio/IMG-20261224-WA0108_b343a47c.jpg';

const LIVE2LEAD_VIDEOS: Live2LeadVideoOption[] = [
  {
    youtubeId: '-yumDfmNf-Q',
    title: 'Live2Lead Jamaica — Official Event Reel',
    channelName: 'Live2LeadJamaica 🇯🇲',
    durationLabel: 'Jamaica Feature',
  },
  {
    youtubeId: 'wyKMCnHyyWY',
    title: 'Laws of Leadership · Live2Lead John Maxwell Inspiring Leaders',
    channelName: 'The TrailBlazers with Tamara McKayle TV',
    durationLabel: 'Leadership Highlight',
  },
  {
    youtubeId: 'eXN20DLUkCA',
    title: 'Why Most Leaders Fail (And How to Avoid It) · Dr. Stephen Crawford & Erica McKenzie',
    channelName: 'Live2Lead TV',
    durationLabel: 'Full Keynote',
  },
];

const PROMO_FLYERS: PromoFlyerItem[] = [
  {
    id: 'liv-role-out',
    title: '"L.I.V" Role Out...!!!! L.I.V',
    subtitle: 'Sound On · BezzlePulse QR Pass (Jamaica & Diaspora Hub)',
    tag: 'WORLDWIDE FLYER DROP',
    src: FLYER_LIV_ROLE_OUT,
    caption:
      'Yuh a Pulse? If na Pulse Yuh — scan or tap to jump straight into Orizon Global × BezzlePulse.',
    qrUrl: 'https://bezzlepulse.tech/?artist=orizon-global',
    actionLabel: 'Open L.I.V Artist Portal',
  },
  {
    id: 'fyahflamez-qr',
    title: 'FYAHFLAMEZ — Bezzle Bezzle ENT.',
    subtitle: 'Official BezzlePulse QR Pass · Jamaica & Diaspora Hub',
    tag: 'BEZZLE BEZZLE ENT.',
    src: FLYER_FYAHFLAMEZ_QR,
    caption:
      'Fyahflamez official QR pass spotlighting Bezzle Bezzle Entertainment & Yard Kings across the globe.',
    qrUrl: 'https://bezzlepulse.tech/?artist=orizon-global',
    actionLabel: 'Open Fyahflamez Pass',
  },
];

export function Live2LeadAndFlyersBlowup({
  onToast,
  onNavigateTab,
  onTriggerGlobalBlast,
  onOpenWatchLive2LeadTv,
  onTrackAnalytics,
}: Live2LeadAndFlyersBlowupProps) {
  const [live2LeadVideos, setLive2LeadVideos] =
    useState<Live2LeadVideoOption[]>(LIVE2LEAD_VIDEOS);
  const [live2LeadMode, setLive2LeadMode] = useState<'video' | 'screenshot'>('video');
  const [activeL2LIdx, setActiveL2LIdx] = useState(0);
  const [autoRotate, setAutoRotate] = useState(true);
  const [spvzoTrackIdx, setSpvzoTrackIdx] = useState<0 | 1>(0);
  const [lightboxMedia, setLightboxMedia] = useState<{
    src: string;
    title: string;
    subtitle: string;
    qrUrl?: string;
  } | null>(null);

  const activeL2LVideo = live2LeadVideos[activeL2LIdx] || live2LeadVideos[0];
  const activeSpvzoSrc = spvzoTrackIdx === 0 ? SPVZO_WICKED_VIDEO_NEW : SPVZO_WICKED_VIDEO_ALT;

  useEffect(() => {
    let active = true;
    fetch('/api/video/search?q=Live2Lead%20Jamaica&mode=all')
      .then((res) => (res.ok ? res.json() : null))
      .then(
        (
          data: {
            items?: Array<{
              videoId?: string;
              title?: string;
              channelName?: string;
              durationLabel?: string;
            }>;
          } | null,
        ) => {
          if (!active || !Array.isArray(data?.items)) return;
          const matches = data.items.filter((item) => {
            const text = `${item.title || ''} ${item.channelName || ''}`.toLowerCase();
            return (
              Boolean(item.videoId) &&
              /\b(live2lead|john\s+maxwell|maxwell\s+leadership)\b/i.test(text)
            );
          });
          if (matches.length === 0) return;
          setLive2LeadVideos((prev) => {
            const seen = new Set(prev.map((v) => v.youtubeId));
            const fresh: Live2LeadVideoOption[] = [];
            for (const m of matches) {
              const id = String(m.videoId || '').trim();
              if (!id || seen.has(id)) continue;
              seen.add(id);
              fresh.push({
                youtubeId: id,
                title: String(m.title || 'Live2Lead Highlight').trim(),
                channelName: String(m.channelName || 'Live2Lead').trim(),
                durationLabel: m.durationLabel || 'Live Sync',
              });
            }
            return fresh.length > 0 ? [...prev, ...fresh.slice(0, 3)] : prev;
          });
        },
      )
      .catch(() => {
        // offline fallback
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!autoRotate || live2LeadMode !== 'video' || lightboxMedia || live2LeadVideos.length <= 1) {
      return;
    }
    const timer = window.setInterval(() => {
      if (document.hidden) return;
      setActiveL2LIdx((prev) => (prev + 1) % live2LeadVideos.length);
    }, 14_000);
    return () => window.clearInterval(timer);
  }, [autoRotate, live2LeadMode, lightboxMedia, live2LeadVideos.length]);

  useEffect(() => {
    if (!lightboxMedia) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxMedia(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [lightboxMedia]);

  const handleBlowUpAll = () => {
    setAutoRotate(true);
    onTrackAnalytics?.(
      'blowup_live2lead_spvzo_flyers',
      'Blow Up Live2Lead Jamaica, Spvzo Wicked And Bad & BezzlePulse Flyers Worldwide',
      1,
    );
    onToast(
      'Auto-rotating & blasting Live2Lead Jamaica, Spvzo x Trapaneur "Wicked And Bad", L.I.V & Fyahflamez flyers worldwide!',
      'success',
    );
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="live2lead-flyers-blowup" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />

      <section
        aria-labelledby="live2lead-flyers-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border border-amber-400/50 bg-gradient-to-br from-[#061816] via-[#0B221F] to-[#1D0B0E] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.32)] space-y-7"
      >
        {/* Top Header */}
        <header className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/15 pb-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-bold uppercase tracking-[0.16em] text-amber-300">
              <OrizenGlobalLogo size="xs" jointLabel="Fresh Global Drops" />
              <span aria-hidden="true" className="text-white/35">·</span>
              <span>Live2Lead Jamaica</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-emerald-300">Spvzo &amp; Trapaneur</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-rose-300">L.I.V &amp; Fyahflamez QR Flyers</span>
            </div>

            <h2
              id="live2lead-flyers-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-black tracking-tight text-white leading-[1.08] [text-wrap:balance]"
            >
              Live2Lead Jamaica Video, &ldquo;Wicked And Bad&rdquo; &amp; Official QR Flyers
            </h2>

            <p className="text-sm sm:text-base text-emerald-50/85 leading-relaxed">
              Watch the verified <strong className="text-white">Live2Lead Jamaica</strong> leadership video alongside your uploaded resort screenshot, stream <strong className="text-amber-300">Spvzo &amp; Trapaneur — &ldquo;Wicked And Bad&rdquo; (Dem Know Wi Sick)</strong> produced by DJ Fresh Air, and tap to expand the <strong className="text-white">&ldquo;L.I.V&rdquo; Role Out</strong> and <strong className="text-white">Fyahflamez</strong> QR passes.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleBlowUpAll}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-emerald-400 to-rose-400 hover:brightness-110 text-[#051814] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap transition-all"
            >
              <Zap className="w-4 h-4 fill-current shrink-0" />
              <span>Blow Up All Drops Worldwide</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigateTab('spvzotrapaneur')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors"
            >
              <Flame className="w-4 h-4 text-[#ff2d55]" />
              <span>Spvzo × Trapaneur Stage</span>
            </button>
          </div>
        </header>

        {/* Stage Row 1: Live2Lead Jamaica (Video + Screenshot) + Spvzo Wicked And Bad Video */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Live2Lead Jamaica Video Discovery + Screenshot */}
          <article className="lg:col-span-7 rounded-2xl bg-black/50 border border-emerald-400/35 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                  Matched Video From Your Screenshot · Live2Lead Jamaica
                </p>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                  {activeL2LVideo.title}
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => setAutoRotate((v) => !v)}
                  className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border text-xs font-bold cursor-pointer whitespace-nowrap ${
                    autoRotate
                      ? 'bg-emerald-400/20 border-emerald-400 text-emerald-200'
                      : 'bg-white/10 border-white/15 text-white/75'
                  }`}
                >
                  {autoRotate ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                  <span>{autoRotate ? 'Auto: ON' : 'Paused'}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setLive2LeadMode('video');
                    setActiveL2LIdx((prev) => (prev + 1) % live2LeadVideos.length);
                  }}
                  aria-label="Next Live2Lead video"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-bold cursor-pointer"
                >
                  <SkipForward className="w-3 h-3 text-amber-300" />
                </button>

                <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#071B18] border border-white/15">
                  <button
                    type="button"
                    onClick={() => setLive2LeadMode('video')}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                      live2LeadMode === 'video'
                        ? 'bg-emerald-400 text-[#041814]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Play className="w-3.5 h-3.5 fill-current" />
                    <span>Play Video</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setAutoRotate(false);
                      setLive2LeadMode('screenshot');
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                      live2LeadMode === 'screenshot'
                        ? 'bg-amber-400 text-[#041814]'
                        : 'text-white/75 hover:text-white'
                    }`}
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>Screenshot</span>
                  </button>
                </div>
              </div>
            </div>

            {live2LeadMode === 'video' ? (
              <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
                <iframe
                  key={activeL2LVideo.youtubeId}
                  src={`https://www.youtube.com/embed/${activeL2LVideo.youtubeId}?rel=0&modestbranding=1`}
                  title={activeL2LVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            ) : (
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden bg-[#041311] border border-amber-400/40 flex items-center justify-center">
                <img
                  src={LIVE2LEAD_SCREENSHOT}
                  alt="Live2Lead Jamaica resort poolside promo screenshot"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain bg-black"
                />
                <button
                  type="button"
                  onClick={() =>
                    setLightboxMedia({
                      src: LIVE2LEAD_SCREENSHOT,
                      title: 'LIVE2LEAD JAMAICA',
                      subtitle: 'Matched with Live2LeadJamaica YouTube Channel (-yumDfmNf-Q)',
                    })
                  }
                  className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/80 hover:bg-black text-amber-300 border border-amber-400/50 text-xs font-bold cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Blow Up Fullscreen</span>
                </button>
              </div>
            )}

            {/* 3 Verified Live2Lead Videos Selector */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              {live2LeadVideos.map((vid, idx) => {
                const isSelected = idx === activeL2LIdx && live2LeadMode === 'video';
                return (
                  <button
                    key={vid.youtubeId}
                    type="button"
                    onClick={() => {
                      setAutoRotate(false);
                      setActiveL2LIdx(idx);
                      setLive2LeadMode('video');
                    }}
                    className={`group rounded-xl p-2 text-left border transition-all cursor-pointer flex items-center gap-2.5 ${
                      isSelected
                        ? 'bg-emerald-500/20 border-emerald-400 text-white'
                        : 'bg-white/5 border-white/10 hover:bg-white/10 text-white/80'
                    }`}
                  >
                    <div className="w-16 h-10 rounded-lg overflow-hidden shrink-0 bg-black relative">
                      <HighResYtImage
                        src={`https://i.ytimg.com/vi/${vid.youtubeId}/hqdefault.jpg`}
                        alt={vid.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold leading-snug line-clamp-2 text-white">
                        {vid.title}
                      </p>
                      <p className="text-[10px] text-emerald-300 truncate">{vid.channelName}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1 border-t border-white/10">
              <span className="text-emerald-200/80">
                Channel: <strong className="text-white">{activeL2LVideo.channelName}</strong>
              </span>
              <div className="flex flex-wrap items-center gap-2">
                {onOpenWatchLive2LeadTv && (
                  <button
                    type="button"
                    onClick={() => onOpenWatchLive2LeadTv(activeL2LVideo.youtubeId)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-emerald-200 font-bold cursor-pointer"
                  >
                    <Tv className="w-3.5 h-3.5" />
                    <span>Watch in BezzlePulse TV</span>
                  </button>
                )}
                <a
                  href={`https://www.youtube.com/watch?v=${activeL2LVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-semibold"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          </article>

          {/* Right: Spvzo & Trapaneur — Wicked And Bad (Dem Know Wi Sick) */}
          <article className="lg:col-span-5 rounded-2xl bg-black/55 border border-[#ff2d55]/50 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div className="space-y-0.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#ff5c7c]">
                  Official Audio Visual · Prod. By DJ Fresh Air
                </p>
                <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                  Spvzo &amp; Trapaneur — &ldquo;Wicked And Bad&rdquo;
                </h3>
              </div>

              <div className="inline-flex items-center gap-1 p-1 rounded-xl bg-[#19070B] border border-white/15">
                <button
                  type="button"
                  onClick={() => setSpvzoTrackIdx(0)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer whitespace-nowrap ${
                    spvzoTrackIdx === 0 ? 'bg-[#ff2d55] text-white' : 'text-white/75 hover:text-white'
                  }`}
                >
                  Dem Know Wi Sick
                </button>
                <button
                  type="button"
                  onClick={() => setSpvzoTrackIdx(1)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer whitespace-nowrap ${
                    spvzoTrackIdx === 1 ? 'bg-amber-400 text-[#120407]' : 'text-white/75 hover:text-white'
                  }`}
                >
                  Christmas Drop
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black border border-[#ff2d55]/45 aspect-[9/16] max-h-[430px] w-full mx-auto flex items-center justify-center">
              <video
                key={activeSpvzoSrc}
                src={activeSpvzoSrc}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-contain bg-black"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-1 border-t border-white/10">
              <a
                href={activeSpvzoSrc}
                download={
                  spvzoTrackIdx === 0
                    ? 'Spvzo_Trapaneur_Wicked_And_Bad_AudioVisual.mp4'
                    : 'Spvzo_Trapaneur_Wicked_And_Bad_Drop.mp4'
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#ff2d55] hover:bg-[#e12448] text-white text-xs font-bold whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download MP4</span>
              </a>

              <button
                type="button"
                onClick={() => onNavigateTab('distribution')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 border border-amber-400/45 text-amber-200 text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <Film className="w-3.5 h-3.5" />
                <span>85/15 Distro Split</span>
              </button>
            </div>
          </article>
        </div>

        {/* Stage Row 2: Two High-Impact QR Pass Flyers ("L.I.V" Role Out & FYAHFLAMEZ) + Live2Lead Screenshot */}
        <div className="relative z-10 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white flex items-center gap-2">
                <QrCode className="w-5 h-5 text-amber-300 shrink-0" />
                <span>Official BezzlePulse QR Pass Flyers &amp; Visual Blow-Up</span>
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/75">
                Tap any flyer or screenshot to blow it up full-screen, scan the QR code, or blast worldwide.
              </p>
            </div>
            <span className="text-xs font-mono text-amber-300">
              bezzlepulse.tech/?artist=orizon-global
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {PROMO_FLYERS.map((flyer) => (
              <article
                key={flyer.id}
                className="rounded-2xl bg-black/50 border border-amber-400/40 overflow-hidden flex flex-col justify-between shadow-xl group"
              >
                <button
                  type="button"
                  onClick={() =>
                    setLightboxMedia({
                      src: flyer.src,
                      title: flyer.title,
                      subtitle: flyer.subtitle,
                      qrUrl: flyer.qrUrl,
                    })
                  }
                  className="relative aspect-[3/4] w-full bg-black overflow-hidden cursor-pointer block"
                  aria-label={`Blow up ${flyer.title} fullscreen`}
                >
                  <img
                    src={flyer.src}
                    alt={flyer.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 text-amber-300 border border-amber-400/50 text-[11px] font-bold">
                    <Maximize2 className="w-3 h-3" />
                    <span>Blow Up</span>
                  </span>
                </button>

                <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                  <div className="space-y-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-amber-300">
                      {flyer.tag}
                    </p>
                    <h4 className="font-display text-base sm:text-lg font-extrabold text-white">
                      {flyer.title}
                    </h4>
                    <p className="text-xs text-emerald-100/80 leading-relaxed">{flyer.caption}</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                    <a
                      href={flyer.qrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-[#041814] text-xs font-black whitespace-nowrap"
                    >
                      <span>{flyer.actionLabel}</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxMedia({
                          src: flyer.src,
                          title: flyer.title,
                          subtitle: flyer.subtitle,
                          qrUrl: flyer.qrUrl,
                        })
                      }
                      className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                    >
                      <Maximize2 className="w-3 h-3" />
                      <span>Full View</span>
                    </button>
                  </div>
                </div>
              </article>
            ))}

            {/* 3rd Card: Live2Lead Jamaica Screenshot Blow-Up */}
            <article className="rounded-2xl bg-black/50 border border-emerald-400/40 overflow-hidden flex flex-col justify-between shadow-xl group">
              <button
                type="button"
                onClick={() =>
                  setLightboxMedia({
                    src: LIVE2LEAD_SCREENSHOT,
                    title: 'LIVE2LEAD JAMAICA — Resort Poolside Drop',
                    subtitle: 'Matched Video: Live2LeadJamaica YouTube (-yumDfmNf-Q)',
                  })
                }
                className="relative aspect-[3/4] w-full bg-black overflow-hidden cursor-pointer block"
                aria-label="Blow up Live2Lead Jamaica screenshot fullscreen"
              >
                <img
                  src={LIVE2LEAD_SCREENSHOT}
                  alt="Live2Lead Jamaica resort poolside screenshot"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/80 text-emerald-300 border border-emerald-400/50 text-[11px] font-bold">
                  <Sparkles className="w-3 h-3" />
                  <span>Video Found</span>
                </span>
              </button>

              <div className="p-4 space-y-3 flex-1 flex flex-col justify-between">
                <div className="space-y-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-300">
                    SCREENSHOT MATCHED TO LIVE2LEAD VIDEO
                  </p>
                  <h4 className="font-display text-base sm:text-lg font-extrabold text-white">
                    LIVE2LEAD JAMAICA
                  </h4>
                  <p className="text-xs text-emerald-100/80 leading-relaxed">
                    Official Live2Lead Jamaica resort feature matched to verified John Maxwell leadership videos above and on BezzlePulse TV &amp; Reels.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveL2LIdx(0);
                      setLive2LeadMode('video');
                      document
                        .getElementById('live2lead-flyers-blowup')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#051814] text-xs font-black cursor-pointer whitespace-nowrap"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    <span>Watch Live2Lead Video</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setLightboxMedia({
                        src: LIVE2LEAD_SCREENSHOT,
                        title: 'LIVE2LEAD JAMAICA',
                        subtitle: 'Matched Video: Live2LeadJamaica (-yumDfmNf-Q)',
                      })
                    }
                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold cursor-pointer"
                  >
                    <Maximize2 className="w-3 h-3" />
                    <span>Full View</span>
                  </button>
                </div>
              </div>
            </article>
          </div>
        </div>

        {/* Share Footer */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-emerald-100/85">
            Share <strong className="text-white">Live2Lead Jamaica, Spvzo &amp; Trapaneur &amp; Official Flyers</strong> worldwide
          </div>
          <UniversalShareBar
            title="Live2Lead Jamaica, Spvzo x Trapaneur 'Wicked And Bad' & BezzlePulse Official QR Flyers"
            text="Watch Live2Lead Jamaica leadership videos, stream Spvzo & Trapaneur 'Wicked And Bad' (Prod. DJ Fresh Air), and grab L.I.V & Fyahflamez BezzlePulse QR Passes!"
            imageUrl={FLYER_LIV_ROLE_OUT}
            targetId="live2lead-flyers-blowup"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>
      </section>

      {/* Fullscreen Lightbox Modal */}
      {lightboxMedia && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxMedia.title}
          onClick={() => setLightboxMedia(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full rounded-3xl bg-[#071917] border border-amber-400/50 p-4 sm:p-5 space-y-4 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h4 className="font-display text-lg sm:text-xl font-extrabold text-white">
                  {lightboxMedia.title}
                </h4>
                <p className="text-xs text-emerald-200/80">{lightboxMedia.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxMedia(null)}
                aria-label="Close expanded view"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="rounded-2xl overflow-hidden bg-black border border-white/15 max-h-[70vh] flex items-center justify-center">
              <img
                src={lightboxMedia.src}
                alt={lightboxMedia.title}
                referrerPolicy="no-referrer"
                className="max-h-[68vh] w-auto object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2">
              <a
                href={lightboxMedia.src}
                download
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Image</span>
              </a>

              {lightboxMedia.qrUrl && (
                <a
                  href={lightboxMedia.qrUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#051814] text-xs font-black"
                >
                  <span>Open BezzlePulse QR Link</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
