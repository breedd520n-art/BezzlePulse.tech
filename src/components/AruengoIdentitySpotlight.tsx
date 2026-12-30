import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Flame,
  Globe,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Tv,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';
import { ORIZEN_OFFICIAL_LOGO_SRC, OrizenGlobalLogo } from './OrizenGlobalLogo';

export const ARUENGO_REVEAL_VIDEO_SRC = '/assets/aistudio/VID-20261222-WA0024_9ff4e784.mp4';
export const ARUENGO_777_VIDEO_SRC = '/assets/aistudio/VID-20261230-WA0021_1__79a0c453.mp4';

interface AruengoIdentitySpotlightProps {
  onToast?: (msg: string) => void;
  onOpenAruengoTv?: () => void;
  onOpenViralHub?: () => void;
  onOpenOrizonPage?: () => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

const IDENTITY_MILESTONES = [
  {
    id: 'beginning',
    dateLabel: 'July 2026 · Dec 18, 2026',
    title: 'Neura · Caribbean Unity',
    quote: '“From the Caribbean, we carried a dream into the world.”',
    detail:
      'Every idea, every lesson, and every opportunity created under Neura AI formed the foundation of BezzlePulse’s digital movement.',
  },
  {
    id: 'handoff',
    dateLabel: 'December 21, 2026 · The Evolution',
    title: 'Passing the Torch Forward',
    quote: '“I give you everything we have built. Carry it forward.”',
    detail:
      'Neura steps through the portal five years forward in the story — uniting Caribbean roots with global entrepreneurship.',
  },
  {
    id: 'aruengo',
    dateLabel: 'ARU · The Face of ARUENGO',
    title: 'We Create Opportunity',
    quote: '“Neura was the beginning. ARUENGO is the evolution.”',
    detail:
      'Helping creators, entrepreneurs, and businesses bring their ideas to life across branding, marketing, technology, and opportunity.',
  },
  {
    id: 'dark777',
    dateLabel: 'Dec 30, 2026 · ARUENGO 777 & DARK',
    title: 'ARUENGO 777 & DARK: Bloodline 777',
    quote: '“Same blood, same purpose. 777. Jamaica to the world.”',
    detail:
      'AI-powered management for Trapaneur built on Accountability, Transparency, Respect, Protection & Growth — plus ARUENGO Originals’ action-adventure game DARK: Bloodline 777 (EFF & Ugly Head / Bishmeezy).',
  },
];

export function AruengoIdentitySpotlight({
  onToast,
  onOpenAruengoTv,
  onOpenViralHub,
  onOpenOrizonPage,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: AruengoIdentitySpotlightProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [activeMilestoneId, setActiveMilestoneId] = useState<string>('dark777');
  const [activeFilm, setActiveFilm] = useState<'reveal' | 'aruengo777'>('aruengo777');

  const activeVideoSrc =
    activeFilm === 'aruengo777' ? ARUENGO_777_VIDEO_SRC : ARUENGO_REVEAL_VIDEO_SRC;

  const activeMilestone =
    IDENTITY_MILESTONES.find((m) => m.id === activeMilestoneId) || IDENTITY_MILESTONES[3];

  const handleToggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => {
        vid.muted = true;
        void vid.play().catch(() => undefined);
      });
      onTrackAnalytics?.(
        'play_aruengo_identity_reveal',
        'Played ARU / ARUENGO Identity Reveal (The Neura Legacy)',
        1,
      );
    } else {
      vid.pause();
    }
  };

  const handleBlowUpWorldwide = () => {
    onTrackAnalytics?.(
      'blowup_aruengo_identity',
      'Blow Up ARU / ARUENGO — Neura Evolution Worldwide',
      1,
    );
    onToast?.(
      '✨ Broadcasting ARU · The Face of ARUENGO (The Neura Legacy × BezzlePulse) worldwide!',
    );
    onTriggerGlobalBlast?.();
  };

  const shareTitle = 'ARU — THE FACE OF ARUENGO (The Neura Legacy × BezzlePulse)';
  const shareText =
    'Neura was the beginning. ARUENGO is the evolution. Meet ARU — BezzlePulse · We Create Opportunity (orizenglobal.com).';
  const copyPostText = `✨ MEET ARU — THE FACE OF ARUENGO ✨
The Neura Legacy × BezzlePulse

"From the Caribbean, we carried a dream into the world. Neura was the beginning. ARUENGO is the evolution. BezzlePulse — We Create Opportunity."

Watch the official reveal now 👉 https://bezzlepulse.tech/?ref=BezzlePulse&item=aruengo-neura-legacy
Visit 👉 https://orizenglobal.com`;

  const handleCopyPost = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(copyPostText);
      }
      setCopiedPost(true);
      onToast?.('Copied ARU / ARUENGO global launch post & link!');
      onTrackAnalytics?.('copy_aruengo_post', 'Copied ARU / ARUENGO Identity Post', 1);
      window.setTimeout(() => setCopiedPost(false), 2600);
    } catch {
      onToast?.('https://bezzlepulse.tech/?ref=BezzlePulse&item=aruengo-neura-legacy');
    }
  };

  return (
    <div id="aruengo-neura-legacy" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-labelledby="aruengo-identity-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border border-amber-300/45 bg-gradient-to-br from-[#041427] via-[#07213B] to-[#0B1F1E] text-white p-5 sm:p-8 lg:p-10 shadow-[0_30px_80px_-24px_rgba(7,33,59,0.92)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-amber-400/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-sky-400/15 blur-3xl"
        />

        <div className="relative z-10 space-y-7">
          {/* Joint BezzlePulse Header */}
          <header className="border-b border-white/12 pb-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
            <div className="space-y-2.5 min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <OrizenGlobalLogo size="md" jointLabel="Joint Identity Launch" />
                <span className="text-xs font-medium tracking-[0.16em] uppercase text-amber-300">
                  The Neura Legacy · World Premiere
                </span>
              </div>

              <h2
                id="aruengo-identity-heading"
                className="font-display text-2xl sm:text-4xl lg:text-[2.6rem] font-extrabold text-white tracking-tight leading-[1.1] [text-wrap:balance]"
              >
                ARU — The Face of ARUENGO
              </h2>

              <p className="text-sm sm:text-base text-sky-100/85 max-w-2xl leading-relaxed">
                &ldquo;Neura was the beginning. ARUENGO is the evolution.&rdquo; Helping creators,
                entrepreneurs, and businesses bring their ideas to life from branding and marketing
                to technology and opportunity — <strong className="text-amber-300">BezzlePulse</strong>.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenAruengoTv && (
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.('open_aruengo_tv', 'Opened ARU / ARUENGO in BezzlePulse TV', 1);
                    onOpenAruengoTv();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#071D49] hover:bg-amber-100 font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Tv className="w-4 h-4 text-[#071D49]" />
                  Watch on BezzlePulse TV
                </button>
              )}

              <button
                type="button"
                onClick={handleBlowUpWorldwide}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-amber-500 text-[#071D49] font-extrabold text-xs sm:text-sm hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shadow-[0_0_24px_rgba(251,191,36,0.4)]"
              >
                <Zap className="w-4 h-4 fill-current shrink-0" />
                Blow Up ARU Worldwide
              </button>
            </div>
          </header>

          {/* Main Feature Grid: Official Reveal Video + Evolution Story & Joint Ecosystem Actions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left: Official ARU / ARUENGO Reveal Video */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilm('aruengo777');
                    setVideoError(false);
                    setIsPlaying(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    activeFilm === 'aruengo777'
                      ? 'bg-amber-400 text-[#071D49]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  ARUENGO 777 · Management Film
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveFilm('reveal');
                    setVideoError(false);
                    setIsPlaying(false);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
                    activeFilm === 'reveal'
                      ? 'bg-amber-400 text-[#071D49]'
                      : 'bg-white/10 text-white/80 hover:bg-white/20'
                  }`}
                >
                  ARU · Neura Legacy Reveal
                </button>
              </div>
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-amber-300/40 bg-black shadow-2xl">
                {!videoError ? (
                  <video
                    key={activeVideoSrc}
                    ref={videoRef}
                    src={`${activeVideoSrc}#t=0.001`}
                    poster={ORIZEN_OFFICIAL_LOGO_SRC}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => setVideoError(true)}
                    aria-label={
                      activeFilm === 'aruengo777'
                        ? 'ARUENGO 777 — AI-Powered Management for Trapaneur Official Film'
                        : 'ARU — The Face of ARUENGO Official Reveal Video'
                    }
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3 bg-[#051222]">
                    <OrizenGlobalLogo size="lg" />
                    <p className="text-sm font-semibold text-white">
                      ARU · The Face of ARUENGO Reveal Film
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => setVideoError(false)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 text-[#071D49] text-xs font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Retry Video
                      </button>
                      <a
                        href={activeVideoSrc}
                        download={
                          activeFilm === 'aruengo777'
                            ? 'ARUENGO-777-Management-Trapaneur-Orizen-Global.mp4'
                            : 'ARUENGO-The-Neura-Legacy-Orizen-Global.mp4'
                        }
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download MP4
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 px-1">
                <div className="text-xs text-sky-100/80 flex flex-wrap items-center gap-2">
                  <span className="font-semibold text-amber-300">Official Identity Reveal</span>
                  <span aria-hidden="true">·</span>
                  <span>BezzlePulse</span>
                  <span aria-hidden="true">·</span>
                  <span className="font-mono text-white/75">orizenglobal.com</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleToggleVideo}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071D49] text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-current" />}
                    {isPlaying ? 'Pause Film' : 'Play Reveal Film'}
                  </button>
                  <a
                    href={activeVideoSrc}
                    download={
                      activeFilm === 'aruengo777'
                        ? 'ARUENGO-777-Management-Trapaneur-Orizen-Global.mp4'
                        : 'ARUENGO-The-Neura-Legacy-Orizen-Global.mp4'
                    }
                    onClick={() =>
                      onToast?.('Downloading ARU / ARUENGO Official Reveal Video (MP4)...')
                    }
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-300" />
                    Save Reveal MP4
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Evolution Timeline Tabs + Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-black/35 p-5 sm:p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
                    <Sparkles className="w-4 h-4 shrink-0" />
                    <span>Evolution Timeline</span>
                  </div>
                  <span className="text-[11px] font-mono text-sky-200/80">2026 → 2031 Story</span>
                </div>

                {/* Segmented Chapter Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1 p-1 rounded-xl bg-white/8 border border-white/10">
                  {IDENTITY_MILESTONES.map((m, idx) => {
                    const active = m.id === activeMilestone.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setActiveMilestoneId(m.id)}
                        className={`px-2 py-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-amber-400 text-[#071D49] font-bold shadow-sm'
                            : 'text-white/75 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {idx === 0
                          ? '01. Neura'
                          : idx === 1
                            ? '02. Portal'
                            : idx === 2
                              ? '03. ARUENGO'
                              : '04. DARK 777'}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-amber-300">
                    {activeMilestone.dateLabel}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {activeMilestone.title}
                  </h3>
                  <p className="text-sm font-semibold text-sky-200 italic">
                    {activeMilestone.quote}
                  </p>
                  <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                    {activeMilestone.detail}
                  </p>
                </div>

                <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="text-white/60">New Identity</span>
                    <span className="font-semibold text-white text-right">
                      ARU · The Face of ARUENGO
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="text-white/60">Parent Brand</span>
                    <span className="font-semibold text-amber-300 text-right">
                      BezzlePulse · We Create Opportunity
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="text-white/60">Focus Pillars</span>
                    <span className="font-semibold text-sky-200 text-right">
                      Branding · Marketing · Tech · Opportunity
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="https://orizenglobal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071D49] text-xs font-extrabold whitespace-nowrap transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    orizenglobal.com
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>

                  {onOpenViralHub && (
                    <button
                      type="button"
                      onClick={onOpenViralHub}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/18 text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <Flame className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                      Open Viral Hub
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {onOpenOrizonPage && (
                    <button
                      type="button"
                      onClick={onOpenOrizonPage}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/40 text-sky-100 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                      BezzlePulse Hub
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => void handleCopyPost()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/18 text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    {copiedPost ? (
                      <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    )}
                    {copiedPost ? 'Copied Announcement' : 'Copy Launch Post'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Aruengo Original Concept Art & OG Circle .Space Showcase Strip */}
          <div className="rounded-2xl border border-amber-300/25 bg-black/30 p-4 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-extrabold uppercase tracking-wider text-amber-300">
                Aruengo Original Concept Art · Yard Kings × OG Circle .Space
              </p>
              <button
                type="button"
                onClick={handleBlowUpWorldwide}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071D49] text-xs font-black cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-3.5 h-3.5 fill-[#071D49]" />
                Blast Series Worldwide
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <a
                href="#yard-kings-og-circle"
                className="group rounded-xl overflow-hidden border border-white/15 bg-black/60 hover:border-sky-400/60 transition-colors"
              >
                <div className="aspect-video overflow-hidden bg-black">
                  <img
                    src="/assets/aistudio/IMG-20261223-WA0024_880c6f72.jpg"
                    alt="OG Circle .Space Original Series"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="px-3 py-2 text-xs font-bold text-white truncate">
                  OG Circle .Space · Original Series
                </p>
              </a>
              <a
                href="#yard-kings-og-circle"
                className="group rounded-xl overflow-hidden border border-white/15 bg-black/60 hover:border-amber-400/60 transition-colors"
              >
                <div className="aspect-video overflow-hidden bg-black">
                  <img
                    src="/assets/aistudio/IMG-20261223-WA0023_e7d73ba4.jpg"
                    alt="Yard Kings: The Monster Years Concept Art"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="px-3 py-2 text-xs font-bold text-white truncate">
                  Yard Kings: Ringo Kid · Trapaneur · Fatted
                </p>
              </a>
              <a
                href="#yard-kings-og-circle"
                className="group rounded-xl overflow-hidden border border-white/15 bg-black/60 hover:border-emerald-400/60 transition-colors"
              >
                <div className="aspect-video overflow-hidden bg-black">
                  <img
                    src="/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg"
                    alt="Yard Kings: DJ Fresh Air Cartoon Persona"
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="px-3 py-2 text-xs font-bold text-white truncate">
                  Yard Kings: DJ Fresh Air Cartoon Persona
                </p>
              </a>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <UniversalShareBar
              title={shareTitle}
              text={shareText}
              imageUrl={`https://bezzlepulse.tech${ORIZEN_OFFICIAL_LOGO_SRC}`}
              targetId="aruengo-neura-legacy"
              variant="dark"
              label="Share ARU · ARUENGO Worldwide"
              showPulseLogoBtn
              onToast={onToast}
              onShare={(platform) =>
                onTrackAnalytics?.('share_aruengo_identity', `Shared ARUENGO on ${platform}`, 1)
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
