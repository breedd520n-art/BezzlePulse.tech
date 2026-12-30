import { useState } from 'react';
import {
  Download,
  ExternalLink,
  Flame,
  Maximize2,
  Music2,
  Play,
  Sparkles,
  Tv,
  X,
  Zap,
} from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';
import { SMART_TRACKER_PINNED_URL } from '../system/smart-tracker-v8';

interface YardKingsBlowupProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onTriggerGlobalBlast?: () => void;
  onOpenTvFamilyModal?: () => void;
  onOpenWatchTv?: (videoCatalogId: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export const NORA_VS_ARU_EP002 = {
  youtubeId: 'kAwQE48WAGk',
  tvCatalogId: 'tv-nora-vs-aru-ep-002',
  title: 'Nora vs ARU Ep. 002: A Who Tief Mi Name? 😂 | Meet Meta Trap 🇯🇲 #Shorts',
  channelName: 'OG Circle Originals',
  channelHandle: '@OGCircleOriginals',
  channelUrl: 'https://www.youtube.com/@OGCircleOriginals',
  shortsUrl: 'https://www.youtube.com/shorts/kAwQE48WAGk',
  watchUrl: 'https://www.youtube.com/watch?v=kAwQE48WAGk',
  screenshotUrl: '/assets/aistudio/Screenshot_20261230-132545_5cad4e26.png',
  screenshotFilename: 'Nora-vs-ARU-Ep-002-OG-Circle-Originals.png',
} as const;

interface YardKingsReel {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  series: string;
  duration: string;
  soundtrack: string;
  highlights: string[];
  videoUrl: string;
  posterUrl: string;
  filename: string;
}

export const YARD_KINGS_REELS: YardKingsReel[] = [
  {
    id: 'yard-kings-di-kartel-chase',
    badge: 'PART 1 · DRAMATISED RECOLLECTION',
    title: 'Di Kartel Chase — Di Building Return, But Kartel Gone!',
    subtitle: 'Dedicated to Yungg Muta & Vybz Kartel',
    series: 'OG Circle Originals · ARUENGO',
    duration: '0:37',
    soundtrack: 'More Money — Trapaneur ft. Vybz Kartel',
    highlights: [
      'Elsha Beach throwback (20+ years ago)',
      'AC Hotel Kingston & DownSound Records',
      'Two passes from Skatta → National Arena',
    ],
    videoUrl: '/assets/aistudio/VID-20261226-WA0006_8e4e43fe.mp4',
    posterUrl: '/assets/yardkings/di_kartel_chase_poster.jpg',
    filename: 'Yard-Kings-Di-Kartel-Chase-Part-1.mp4',
  },
  {
    id: 'yard-kings-christmas-voice-note',
    badge: 'CHRISTMAS SPECIAL · KINGSTON',
    title: 'Christmas Voice Note — Singer J × ARU',
    subtitle: 'Real voice note turned live Yard Kings comic reel',
    series: 'OG Circle Originals · ARUENGO 777',
    duration: '0:28',
    soundtrack: "Can't Stop Me Now — Singer J",
    highlights: [
      '"Mi just a eat mi dinner!"',
      '"Aru, put him inna di cartoon NOW!"',
      'ARU hologram welcomes Singer J to Yard Kings',
    ],
    videoUrl: '/assets/aistudio/VID-20261226-WA0005_75987b6e.mp4',
    posterUrl: '/assets/yardkings/christmas_voice_note_poster.jpg',
    filename: 'Yard-Kings-Christmas-Voice-Note-Singer-J.mp4',
  },
  {
    id: 'yard-kings-dj-january-mix',
    badge: 'VOICE-NOTE PREVIEW · JAN 2027',
    title: 'DJ January Mix — Living It Up Riddim',
    subtitle: '"Vibes Buck! That me say." · Chop Chop!',
    series: 'OG Circle Originals · We Create Opportunity',
    duration: '0:35',
    soundtrack: 'Living It Up Riddim (Jan 2027 Preview)',
    highlights: [
      'Voiceover dreams brought to life',
      'Gratitude, energy & opportunity',
      'Word, Sound, Power · Eternally Conscious',
    ],
    videoUrl: '/assets/aistudio/VID-20261226-WA0004_960dd6ca.mp4',
    posterUrl: '/assets/yardkings/dj_january_mix_poster.jpg',
    filename: 'Yard-Kings-DJ-January-Mix-Preview.mp4',
  },
];

export const SMART_TV_LIVE_PHOTO = '/assets/aistudio/IMG_20261226_005150_1ddee877.jpg';

export function YardKingsBlowup({
  onToast,
  onTriggerGlobalBlast,
  onOpenTvFamilyModal,
  onOpenWatchTv,
  onTrackAnalytics,
}: YardKingsBlowupProps) {
  const [featuredId, setFeaturedId] = useState<string>(YARD_KINGS_REELS[0].id);
  const [lightboxMedia, setLightboxMedia] = useState<
    | { kind: 'video'; reel: YardKingsReel }
    | { kind: 'photo'; src: string; title: string; filename: string }
    | null
  >(null);

  const featuredReel =
    YARD_KINGS_REELS.find((r) => r.id === featuredId) || YARD_KINGS_REELS[0];

  const handleDownload = (url: string, filename: string, label: string) => {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    onTrackAnalytics?.('yard_kings_download', label, 1);
    onToast(`Downloading "${label}"...`, 'success');
  };

  return (
    <section
      id="yard-kings-originals-blowup"
      aria-label="Yard Kings Originals and Smart TV Big Screen Blow-Up"
      className="relative overflow-hidden rounded-3xl border-2 border-amber-400/60 bg-gradient-to-br from-[#071915] via-[#0c261c] to-[#1a1305] text-white shadow-[0_24px_72px_-20px_rgba(245,197,66,0.42)]"
    >
      <TropicalLeafCorners />

      <div className="relative z-10 p-4 sm:p-6 lg:p-8 space-y-6">
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-amber-400/25 pb-5">
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.14em]">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-amber-400 to-emerald-400 text-[#04140e]">
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>OG Circle Originals · Blow-Up</span>
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/10 text-amber-300 border border-amber-400/40">
                <Sparkles className="w-3 h-3 shrink-0" />
                <span>3 New Animated Reels + Smart TV Live</span>
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Yard Kings <span className="text-amber-300">× ARUENGO</span>{' '}
              <span className="text-emerald-300">Premiere Pack</span>
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 max-w-2xl">
              Now blowing up on YouTube Shorts:{' '}
              <strong>Nora vs ARU Ep. 002 (&ldquo;A Who Tief Mi Name?&rdquo;)</strong> from{' '}
              <strong>@OGCircleOriginals</strong> — plus{' '}
              <strong>Di Kartel Chase (Part 1)</strong>, Singer J&apos;s{' '}
              <strong>Christmas Voice Note</strong>, the{' '}
              <strong>DJ January Mix</strong> preview, and real{' '}
              <strong>TCL Smart TV</strong> living-room footage.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <OrizenGlobalLogo size="sm" />
            {onTriggerGlobalBlast && (
              <button
                type="button"
                onClick={() => {
                  onTrackAnalytics?.('yard_kings_blast', 'Yard Kings & Nora vs ARU Ep 002 Global Blast', 1);
                  onTriggerGlobalBlast();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer transition-transform active:scale-95"
              >
                <Zap className="w-4 h-4 fill-amber-200 text-amber-200 shrink-0" />
                <span>Blow Up Worldwide</span>
              </button>
            )}
          </div>
        </div>

        {/* FEATURED YOUTUBE SHORTS BLOW-UP: NORA vs ARU EP. 002 */}
        <article
          id="nora-vs-aru-ep-002"
          aria-label="Nora vs ARU Episode 002 YouTube Shorts Blow-Up"
          className="scroll-mt-24 rounded-2xl overflow-hidden bg-gradient-to-br from-[#0e1b14] via-[#131105] to-[#1e0a0e] border-2 border-amber-400 shadow-[0_0_36px_rgba(245,197,66,0.28)] p-4 sm:p-6"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-7 items-center">
            {/* Live 9:16 YouTube Shorts Player */}
            <div className="lg:col-span-5 flex flex-col items-center gap-2.5">
              <div className="relative w-full max-w-[310px] aspect-[9/16] rounded-2xl overflow-hidden bg-black border-2 border-amber-400/70 shadow-2xl">
                <iframe
                  src={`https://www.youtube.com/embed/${NORA_VS_ARU_EP002.youtubeId}?rel=0&modestbranding=1&playsinline=1`}
                  title={NORA_VS_ARU_EP002.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  loading="lazy"
                  className="w-full h-full border-0"
                />
              </div>
              <span className="text-[11px] font-mono text-amber-300/90">
                YouTube Shorts · {NORA_VS_ARU_EP002.channelHandle} · ID: {NORA_VS_ARU_EP002.youtubeId}
              </span>
            </div>

            {/* Editorial Spotlight Details & Screenshot */}
            <div className="lg:col-span-7 space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.14em]">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-600 text-white shadow-sm">
                  <Flame className="w-3.5 h-3.5 fill-amber-200 text-amber-200 shrink-0" />
                  <span>Out Now on YouTube Shorts</span>
                </span>
                <span className="text-amber-300">Yard Kings · Episode 002 · 777</span>
                <span aria-hidden="true" className="text-white/30">·</span>
                <span className="text-emerald-300">{NORA_VS_ARU_EP002.channelName}</span>
              </div>

              <h3 className="font-display text-2xl sm:text-3xl font-black text-white leading-tight [text-wrap:balance]">
                Nora vs ARU Ep. 002:{' '}
                <span className="text-amber-300">A Who Tief Mi Name?</span> 😂{' '}
                <span className="text-emerald-300">| Meet Meta Trap</span> 🇯🇲
              </h3>

              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                <strong className="text-amber-200">&ldquo;First mi name Nora Meta…&rdquo;</strong> —{' '}
                OG Circle Originals drops Episode 002 of the comic-book showdown in the Yard Kings 777 universe, pitting Nora against ARU (ARUENGO) over who really owns the name.
              </p>

              {/* Attached YouTube Frame Card */}
              <div className="flex items-center gap-3.5 p-3 rounded-2xl bg-black/50 border border-white/15">
                <button
                  type="button"
                  onClick={() =>
                    setLightboxMedia({
                      kind: 'photo',
                      src: NORA_VS_ARU_EP002.screenshotUrl,
                      title: NORA_VS_ARU_EP002.title,
                      filename: NORA_VS_ARU_EP002.screenshotFilename,
                    })
                  }
                  className="group relative w-16 sm:w-20 aspect-[9/16] rounded-xl overflow-hidden border border-amber-400/50 bg-black shrink-0 cursor-pointer"
                  aria-label="Expand Nora vs ARU Ep. 002 screenshot"
                >
                  <img
                    src={NORA_VS_ARU_EP002.screenshotUrl}
                    alt="Nora vs ARU Ep. 002 A Who Tief Mi Name YouTube Shorts screenshot"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute inset-0 bg-black/25 group-hover:bg-black/10 flex items-center justify-center transition-colors">
                    <Maximize2 className="w-4 h-4 text-amber-300" />
                  </span>
                </button>
                <div className="min-w-0 flex-1 space-y-1">
                  <p className="text-xs font-extrabold text-white">
                    OG Circle Originals · {NORA_VS_ARU_EP002.channelHandle}
                  </p>
                  <p className="text-[11px] text-emerald-100/80 line-clamp-2">
                    Tap the YouTube capture to inspect in full HD or save &amp; repost across WhatsApp, Instagram, TikTok, and Facebook.
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="button"
                      onClick={() =>
                        setLightboxMedia({
                          kind: 'photo',
                          src: NORA_VS_ARU_EP002.screenshotUrl,
                          title: NORA_VS_ARU_EP002.title,
                          filename: NORA_VS_ARU_EP002.screenshotFilename,
                        })
                      }
                      className="text-[11px] font-bold text-amber-300 hover:text-amber-200 underline cursor-pointer"
                    >
                      Expand Shot
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleDownload(
                          NORA_VS_ARU_EP002.screenshotUrl,
                          NORA_VS_ARU_EP002.screenshotFilename,
                          'Nora vs ARU Ep. 002 Screenshot',
                        )
                      }
                      className="text-[11px] font-bold text-emerald-300 hover:text-emerald-200 underline cursor-pointer"
                    >
                      Save Image
                    </button>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.(
                      'blowup_nora_vs_aru_ep_002',
                      'Blow Up Nora vs ARU Ep. 002 Worldwide',
                      1,
                    );
                    onToast(
                      'Blasting Nora vs ARU Ep. 002 ("A Who Tief Mi Name?") from @OGCircleOriginals worldwide!',
                      'success',
                    );
                    onTriggerGlobalBlast?.();
                  }}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#16A34A] via-[#FACC15] to-[#DC2626] hover:brightness-110 text-[#051810] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap transition-transform active:scale-95"
                >
                  <Zap className="w-4 h-4 fill-current shrink-0" />
                  <span>Blow Up Ep. 002 Worldwide</span>
                </button>

                <a
                  href={NORA_VS_ARU_EP002.shortsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    onTrackAnalytics?.('nora_vs_aru_yt_open', 'Opened Nora vs ARU Ep 002 on YouTube Shorts', 1)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-extrabold shadow-md whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-white shrink-0" />
                  <span>Watch on YouTube Shorts</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <a
                  href={NORA_VS_ARU_EP002.channelUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold whitespace-nowrap"
                >
                  <span>Subscribe @OGCircleOriginals</span>
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>

                {onOpenWatchTv && (
                  <button
                    type="button"
                    onClick={() => onOpenWatchTv(NORA_VS_ARU_EP002.tvCatalogId)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/45 text-amber-200 text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <Tv className="w-3.5 h-3.5 shrink-0" />
                    <span>Pulse TV</span>
                  </button>
                )}
              </div>

              <UniversalShareBar
                title={NORA_VS_ARU_EP002.title}
                url={NORA_VS_ARU_EP002.shortsUrl}
                text='Found on YouTube & blown up on BezzlePulse! Watch "Nora vs ARU Ep. 002: A Who Tief Mi Name? | Meet Meta Trap" by @OGCircleOriginals (Yard Kings · Episode 002 · 777)!'
                imageUrl={NORA_VS_ARU_EP002.screenshotUrl}
                targetId="nora-vs-aru-ep-002"
                variant="compact-dark"
                showPulseLogoBtn
                onToast={(msg) => onToast(msg, 'success')}
              />
            </div>
          </div>
        </article>

        {/* 3 Vertical HD Yard Kings Reels Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {YARD_KINGS_REELS.map((reel) => {
            const isSelected = reel.id === featuredReel.id;
            return (
              <article
                key={reel.id}
                className={`rounded-2xl overflow-hidden flex flex-col bg-[#061511]/95 border-2 transition-all ${
                  isSelected
                    ? 'border-amber-300 shadow-[0_0_28px_rgba(245,197,66,0.3)]'
                    : 'border-white/15 hover:border-emerald-400/60'
                }`}
              >
                {/* Video Header Badge */}
                <div className="flex items-center justify-between gap-2 px-3 py-2 bg-black/55 border-b border-white/10">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 truncate">
                    {reel.badge}
                  </span>
                  <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-emerald-400/20 text-emerald-300 shrink-0">
                    {reel.duration}
                  </span>
                </div>

                {/* Vertical HD Video Player */}
                <div className="relative bg-black aspect-[9/16] max-h-[460px] w-full">
                  <video
                    src={reel.videoUrl}
                    poster={reel.posterUrl}
                    controls
                    playsInline
                    preload="none"
                    onPlay={() => {
                      setFeaturedId(reel.id);
                      onTrackAnalytics?.('yard_kings_play', reel.title, 1);
                    }}
                    className="w-full h-full object-contain bg-black"
                  />
                  <button
                    type="button"
                    onClick={() => setLightboxMedia({ kind: 'video', reel })}
                    title="Expand fullscreen"
                    aria-label={`Expand ${reel.title}`}
                    className="absolute top-2.5 right-2.5 p-2 rounded-xl bg-black/75 hover:bg-black text-white border border-white/25 cursor-pointer transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                  </button>
                </div>

                {/* Details & Actions */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-bold text-emerald-300">
                      {reel.series}
                    </div>
                    <h3 className="text-sm sm:text-base font-black text-white leading-snug">
                      {reel.title}
                    </h3>
                    <p className="text-xs text-white/75">{reel.subtitle}</p>

                    <div className="inline-flex items-center gap-1.5 text-[11px] font-bold text-amber-200 bg-amber-400/12 border border-amber-400/30 rounded-xl px-2.5 py-1 mt-1">
                      <Music2 className="w-3 h-3 shrink-0" />
                      <span className="truncate">{reel.soundtrack}</span>
                    </div>

                    <ul className="pt-1.5 space-y-1 text-[11px] text-emerald-100/80">
                      {reel.highlights.map((line) => (
                        <li key={line} className="flex items-start gap-1.5">
                          <span className="text-amber-300 shrink-0">•</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                    <button
                      type="button"
                      onClick={() => setLightboxMedia({ kind: 'video', reel })}
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 hover:brightness-110 text-[#04140e] text-xs font-black cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-[#04140e]" />
                      <span>Watch Big</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(reel.videoUrl, reel.filename, reel.title)}
                      className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 cursor-pointer"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>HD MP4</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Real Smart TV Living-Room Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-center rounded-2xl bg-black/45 border border-emerald-400/35 p-4 sm:p-5">
          <div className="lg:col-span-7 relative rounded-2xl overflow-hidden border border-amber-400/40 bg-black group">
            <img
              src={SMART_TV_LIVE_PHOTO}
              alt="BezzlePulse and Smart Tracker V8 running live on a TCL Smart TV"
              loading="lazy"
              decoding="async"
              className="w-full h-auto max-h-[420px] object-cover group-hover:scale-[1.02] transition-transform duration-300"
            />
            <button
              type="button"
              onClick={() =>
                setLightboxMedia({
                  kind: 'photo',
                  src: SMART_TV_LIVE_PHOTO,
                  title: 'BezzlePulse × Smart Tracker V8 — Live on TCL Smart TV',
                  filename: 'BezzlePulse-Smart-Tracker-V8-TCL-TV.jpg',
                })
              }
              className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-black/80 hover:bg-black text-white text-xs font-bold border border-white/25 cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span>View Full HD</span>
            </button>
          </div>

          <div className="lg:col-span-5 space-y-3.5">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/40 text-[11px] font-black uppercase tracking-wider">
              <Tv className="w-3.5 h-3.5 shrink-0" />
              <span>Verified Big-Screen Photo</span>
            </span>

            <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
              BezzlePulse × Smart Tracker V8 Live on Smart TV
            </h3>
            <p className="text-sm text-emerald-100/85 leading-relaxed">
              Real wall-mounted TCL Smart TV shot showing the glowing emerald{' '}
              <strong>Smart Tracker V8</strong> hub, <strong>GemiPulse AI</strong>,{' '}
              <strong>Social &amp; Live Video Calls</strong>, <strong>TV Remote</strong>, and{' '}
              <strong>Blast Whole Page Worldwide</strong> running straight on the big screen.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={SMART_TRACKER_PINNED_URL}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  onTrackAnalytics?.('yard_kings_tv_tracker', 'Smart Tracker V8 From TV Spotlight', 1)
                }
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 hover:brightness-110 text-[#04140e] text-xs font-black"
              >
                <span>Open Smart Tracker V8</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>

              {onOpenTvFamilyModal && (
                <button
                  type="button"
                  onClick={onOpenTvFamilyModal}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-400/40 text-xs font-bold cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5" />
                  <span>Pin to Your TV</span>
                </button>
              )}

              <button
                type="button"
                onClick={() =>
                  handleDownload(
                    SMART_TV_LIVE_PHOTO,
                    'BezzlePulse-Smart-Tracker-V8-TCL-TV.jpg',
                    'TCL Smart TV Live Shot',
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-bold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Photo</span>
              </button>
            </div>
          </div>
        </div>

        {/* Share Bar */}
        <UniversalShareBar
          variant="dark"
          targetId="yard-kings-originals-blowup"
          showPulseLogoBtn
          title="Yard Kings × ARUENGO — Di Kartel Chase, Singer J Christmas Voice Note, DJ January Mix & Smart TV Live"
          text="Watch 3 brand new Yard Kings animated reels (Di Kartel Chase ft. Yungg Muta & Vybz Kartel, Singer J Christmas Voice Note, DJ January Mix) + BezzlePulse × Smart Tracker V8 live on TCL Smart TV!"
          onToast={(msg) => onToast(msg, 'success')}
        />
      </div>

      {/* Fullscreen Lightbox */}
      {lightboxMedia && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxMedia(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxMedia(null)}
            aria-label="Close fullscreen preview"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl flex flex-col items-center gap-4"
          >
            {lightboxMedia.kind === 'video' ? (
              <video
                src={lightboxMedia.reel.videoUrl}
                poster={lightboxMedia.reel.posterUrl}
                controls
                autoPlay
                playsInline
                className="max-h-[78vh] w-auto max-w-full rounded-2xl border border-amber-400/40 bg-black shadow-2xl"
              />
            ) : (
              <img
                src={lightboxMedia.src}
                alt={lightboxMedia.title}
                className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl border border-amber-400/40 shadow-2xl"
              />
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 bg-[#0a231f] px-4 py-2.5 rounded-2xl border border-white/15">
              <span className="text-xs sm:text-sm font-black text-white">
                {lightboxMedia.kind === 'video'
                  ? lightboxMedia.reel.title
                  : lightboxMedia.title}
              </span>
              <button
                type="button"
                onClick={() =>
                  lightboxMedia.kind === 'video'
                    ? handleDownload(
                        lightboxMedia.reel.videoUrl,
                        lightboxMedia.reel.filename,
                        lightboxMedia.reel.title,
                      )
                    : handleDownload(
                        lightboxMedia.src,
                        lightboxMedia.filename,
                        lightboxMedia.title,
                      )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:brightness-110 text-[#04140e] text-xs font-black cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>
                  {lightboxMedia.kind === 'video' ? 'Download HD MP4' : 'Download HD Photo'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
