import { useEffect, useRef, useState } from 'react';
import {
  Disc3,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Instagram,
  Maximize2,
  Pause,
  Play,
  RefreshCw,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import type { SoundtrackItem } from '../types';
import { CelebrationFireworks } from './CelebrationFireworks';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

export const SKULLY_GRANADA_WORKSHOP_VIDEO =
  '/assets/aistudio/VID-20261221-WA0020_724d61c4.mp4';
export const BEZZLE_NEON_PULSE_VIDEO =
  '/assets/aistudio/logo_neon_pulse_be1c2833.mp4';

interface SkullyEuropeTourBillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack?: (track: SoundtrackItem) => void;
  onTriggerGlobalBlast?: () => void;
  onJumpToDanceCrews?: () => void;
  tracks?: SoundtrackItem[];
  activeTrackId?: string | null;
  isTrackPlaying?: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

const TOUR_DOSSIER: Array<{ label: string; value: string }> = [
  { label: 'Instructor & Pioneer', value: 'Skully · @skully_donnskankaz' },
  { label: 'Tour Movement', value: 'Donn Skankaz Workshop Tour · Dancehall Is Now' },
  { label: 'Featured Stop', value: 'Granada, Spain · December 19' },
  { label: 'Touring Circuit', value: 'Europe & Worldwide Workshops' },
  { label: 'Movement Lineage', value: 'Kumina · Roots · Authentic Jamaican Street Dancehall' },
  { label: 'Broadcast Spotlight', value: 'BezzlePulse AI · Official Worldwide Push' },
];

export function SkullyEuropeTourBillboard({
  onToast,
  onPlayTrack,
  onTriggerGlobalBlast,
  onJumpToDanceCrews,
  tracks = [],
  activeTrackId = null,
  isTrackPlaying = false,
  onTrackAnalytics,
}: SkullyEuropeTourBillboardProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);
  const [fireworksOn, setFireworksOn] = useState(true);
  const [burstCount, setBurstCount] = useState(0);
  const [pulseVideoError, setPulseVideoError] = useState(false);
  const [workshopVideoError, setWorkshopVideoError] = useState(false);
  const [theaterVideoError, setTheaterVideoError] = useState(false);

  useEffect(() => {
    if (!isTheaterOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsTheaterOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTheaterOpen]);

  const dancehallTrack =
    tracks.find((t) => t.id === 'prap-king-spin-time') ||
    tracks.find((t) => t.id === 'short-ghad-love-party') ||
    tracks.find((t) => t.id === 'sean-paul-temperature') ||
    tracks.find((t) => t.musicCategory === 'dancehall');

  const isCrewTrackPlaying =
    Boolean(dancehallTrack) && activeTrackId === dancehallTrack?.id && isTrackPlaying;

  const handleToggleWorkshopPlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.muted = false;
      void vid.play().catch(() => {
        vid.muted = true;
        void vid.play().catch(() => undefined);
      });
      onTrackAnalytics?.(
        'play_skully_granada_workshop',
        'Played @skully_donnskankaz Granada Spain Workshop Video',
        1,
      );
    } else {
      vid.pause();
    }
  };

  const handleBlowUpTour = () => {
    setFireworksOn(true);
    setBurstCount((c) => c + 1);
    onTrackAnalytics?.(
      'blowup_skully_donnskankaz_europe_tour',
      'Blow Up @skully_donnskankaz Donn Skankaz Europe Workshop Tour (Granada Spain Dec 19)',
      1,
    );
    onToast?.(
      'Blasting @skully_donnskankaz · Donn Skankaz Workshop Tour (Granada, Spain Dec 19 & Europe) worldwide!',
    );
    onTriggerGlobalBlast?.();
  };

  const shareTitle =
    'DANCEHALL IS NOW — @skully_donnskankaz in Granada, Spain (Dec 19) · Donn Skankaz Europe & World Workshop Tour';
  const shareText =
    'Watch Skully (@skully_donnskankaz) leading the Donn Skankaz Workshop Tour live in Granada, Spain (December 19) — touring Europe and the world on BezzlePulse!';

  return (
    <div id="skully-donnskankaz-europe-tour" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-labelledby="skully-tour-heading"
        className="modern-shell relative overflow-hidden bg-gradient-to-br from-[#061815] via-[#0B231F] to-[#1A1004] text-[#FAF7F0] p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.36)]"
      >
        {/* Full-Stage Fireworks Behind Content */}
        <CelebrationFireworks
          intensity="party"
          active={fireworksOn}
          burstTrigger={burstCount}
          className="absolute inset-0 w-full h-full z-0 opacity-80 pointer-events-none"
        />

        <div className="relative z-10 space-y-8">
          {/* Top Broadcast Header */}
          <header className="border-b border-amber-300/20 pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4">
              {/* Official Looping Neon Pulse Emblem MP4 */}
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-teal-300/80 bg-black shadow-[0_0_28px_rgba(0,245,212,0.55)] shrink-0">
                {!pulseVideoError ? (
                  <video
                    src={BEZZLE_NEON_PULSE_VIDEO}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setPulseVideoError(true)}
                    aria-label="BezzlePulse AI live neon logo"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src="/assets/aistudio/logo_neon_pulse.gif"
                    alt="BezzlePulse AI"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.18em] uppercase text-amber-300">
                  <span>Dancehall Is Now</span>
                  <span aria-hidden="true" className="text-amber-400/45">·</span>
                  <span>Granada, Spain</span>
                  <span aria-hidden="true" className="text-amber-400/45">·</span>
                  <span className="font-mono tabular-nums">Dec 19</span>
                  <span aria-hidden="true" className="text-amber-400/45">·</span>
                  <span>Donn Skankaz Workshop Tour</span>
                </div>
                <h2
                  id="skully-tour-heading"
                  className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
                >
                  @skully_donnskankaz — Touring Europe &amp; the World
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleBlowUpTour}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 text-[#1A0D02] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(245,158,11,0.55)] hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current shrink-0" />
                Blow Up @skully_donnskankaz
              </button>

              <a
                href="https://www.instagram.com/skully_donnskankaz/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-fuchsia-600 to-amber-500 hover:brightness-110 text-xs font-bold text-white transition-all whitespace-nowrap shrink-0"
              >
                <Instagram className="w-3.5 h-3.5 shrink-0" />
                Follow on Instagram
              </a>
            </div>
          </header>

          {/* Two-Column Workshop Footage & Editorial Spotlight */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,360px)_1fr] gap-8 lg:gap-12 items-start">
            {/* Left Column: Authentic 9:16 Granada Dance Workshop Video */}
            <figure className="space-y-3">
              <div className="relative w-full max-w-[360px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden border border-amber-300/40 bg-black shadow-[0_24px_60px_-18px_rgba(0,0,0,0.92)]">
                {!workshopVideoError ? (
                  <video
                    ref={videoRef}
                    src={`${SKULLY_GRANADA_WORKSHOP_VIDEO}#t=0.001`}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => setWorkshopVideoError(true)}
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0C211D] to-[#061210] gap-4">
                    <img
                      src="/assets/aistudio/logo_neon_pulse.gif"
                      alt="BezzlePulse AI"
                      onError={(e) => {
                        e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
                      }}
                      className="w-16 h-16 rounded-full object-cover border border-amber-300/60"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-white">
                        @skully_donnskankaz · Granada, Spain
                      </p>
                      <p className="text-xs text-teal-100/75">
                        Workshop stream couldn&apos;t load in this player right now.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setWorkshopVideoError(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B18] text-xs font-bold cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Retry Video
                      </button>
                      <a
                        href={SKULLY_GRANADA_WORKSHOP_VIDEO}
                        download="Skully-DonnSkankaz-Granada-Spain-Dec19-Workshop.mp4"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download MP4
                      </a>
                    </div>
                  </div>
                )}

                {/* Top-Left BezzlePulse AI Live Emblem Bug */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 flex items-center gap-2"
                >
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-teal-300/80 bg-black shadow-lg">
                    {!pulseVideoError ? (
                      <video
                        src={BEZZLE_NEON_PULSE_VIDEO}
                        autoPlay
                        loop
                        muted
                        playsInline
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <img
                        src="/assets/aistudio/logo_neon_pulse.gif"
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <span className="bg-black/65 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-lg text-[11px] font-semibold text-white">
                    Granada · Dec 19
                  </span>
                </div>

                {/* Top-Right Fullscreen Theater Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setTheaterVideoError(false);
                    setIsTheaterOpen(true);
                  }}
                  aria-label="Open Granada workshop video in theater view"
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/65 hover:bg-amber-400 text-white hover:text-[#071B18] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="max-w-[360px] mx-auto flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleToggleWorkshopPlayback}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B18] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Pause Workshop
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Play Workshop HD
                    </>
                  )}
                </button>

                <a
                  href={SKULLY_GRANADA_WORKSHOP_VIDEO}
                  download="Skully-DonnSkankaz-Granada-Spain-Dec19-Workshop.mp4"
                  onClick={() =>
                    onToast?.('Downloading @skully_donnskankaz Granada workshop clip.')
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save Video
                </a>
              </div>
            </figure>

            {/* Right Column: Tour Story, Dossier & Interactive Crew Actions */}
            <div className="space-y-7 min-w-0">
              <div className="space-y-4 max-w-[68ch]">
                <div className="flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-teal-200/85 font-medium">
                  <Globe className="w-3.5 h-3.5 text-amber-300" />
                  <span>Europe &amp; World Tour Spotlight · Dance Workshop</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight [text-wrap:balance]">
                  DANCEHALL IS NOW: From Kingston to Granada, Spain — packed studios moving as one.
                </h3>
                <p className="text-sm sm:text-[15px] text-teal-50/88 leading-relaxed">
                  On December 19 in <strong className="text-white">Granada, Spain</strong>,{' '}
                  <strong className="text-amber-300">@skully_donnskankaz</strong> turned the
                  studio floor into pure Jamaican dancehall energy as part of the{' '}
                  <strong className="text-white">Donn Skankaz Workshop Tour</strong>. Footwork,
                  pocket, timing, and crowd command — every dancer in the room locked into the
                  cadence until hands went straight in the air.
                </p>
                <p className="text-sm sm:text-[15px] text-teal-50/82 leading-relaxed">
                  Carrying the Skankaz lineage across <strong className="text-white">Europe</strong> and{' '}
                  <strong className="text-white">worldwide stages</strong>, Skully represents
                  authentic Jamaican street culture taught straight from the source. Hit{' '}
                  <span className="text-amber-200 font-semibold">Blow Up @skully_donnskankaz</span>{' '}
                  or share his tour clip across WhatsApp, Instagram, and TikTok below.
                </p>
              </div>

              {/* Clean Hairline Tour Dossier */}
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {TOUR_DOSSIER.map((row) => (
                  <div
                    key={row.label}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-sm"
                  >
                    <dt className="text-xs uppercase tracking-[0.14em] text-teal-200/65 shrink-0">
                      {row.label}
                    </dt>
                    <dd className="text-white/95 font-medium sm:text-right">{row.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Action Row */}
              <div className="flex flex-wrap items-center gap-2.5">
                {dancehallTrack && onPlayTrack && (
                  <button
                    type="button"
                    onClick={() => {
                      onPlayTrack(dancehallTrack);
                      onTrackAnalytics?.(
                        'skully_tour_audio_spin',
                        `Spinning ${dancehallTrack.title} for @skully_donnskankaz`,
                        1,
                      );
                    }}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isCrewTrackPlaying ? (
                      <Pause className="w-4 h-4 text-amber-300" />
                    ) : (
                      <Disc3 className="w-4 h-4 text-amber-300" />
                    )}
                    {isCrewTrackPlaying ? 'Pause Riddim' : `Spin ${dancehallTrack.title}`}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setFireworksOn(true);
                    setBurstCount((c) => c + 1);
                    onToast?.('Fireworks launched for @skully_donnskankaz & Donn Skankaz!');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-teal-300/40 text-xs font-semibold text-teal-100 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Launch Fireworks
                </button>

                {onJumpToDanceCrews && (
                  <button
                    type="button"
                    onClick={onJumpToDanceCrews}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Users className="w-3.5 h-3.5 text-amber-300" />
                    All 15 Skankaz &amp; Dance Crews
                  </button>
                )}

                <a
                  href="https://www.instagram.com/skully_donnskankaz/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl text-xs font-semibold text-amber-300 hover:text-amber-200 transition-colors whitespace-nowrap"
                >
                  <span>@skully_donnskankaz</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>

              {/* Universal Share Bar */}
              <div className="pt-4 border-t border-white/12 flex flex-col gap-2.5">
                <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                  <Flame className="w-3.5 h-3.5" />
                  Blow Him Up Everywhere — Share Granada Workshop &amp; Europe Tour
                </p>
                <UniversalShareBar
                  title={shareTitle}
                  text={shareText}
                  targetId="skully-donnskankaz-europe-tour"
                  variant="dark"
                  showPulseLogoBtn
                  onToast={onToast}
                  onShare={(platform) =>
                    onTrackAnalytics?.(
                      `share_skully_tour_${platform}`,
                      `Shared @skully_donnskankaz Granada Spain Tour via ${platform}`,
                      1,
                    )
                  }
                />
              </div>
            </div>
          </div>
        </div>

        {/* Fullscreen Theater Lightbox */}
        {isTheaterOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="@skully_donnskankaz Granada, Spain Dancehall Workshop"
            onClick={() => setIsTheaterOpen(false)}
            className="fixed inset-0 z-[120] bg-black/92 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[94vh] w-full max-w-md bg-[#061815] border border-amber-300/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src="/assets/aistudio/logo_neon_pulse.gif"
                    alt="BezzlePulse AI"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
                    }}
                    className="w-8 h-8 rounded-full object-cover border border-teal-300 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      @skully_donnskankaz · Granada, Spain
                    </p>
                    <p className="text-[11px] text-amber-300 truncate">
                      Dec 19 · Donn Skankaz Workshop Tour
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTheaterOpen(false)}
                  aria-label="Close workshop video modal"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[9/16] max-h-[76vh] bg-black">
                {!theaterVideoError ? (
                  <video
                    src={SKULLY_GRANADA_WORKSHOP_VIDEO}
                    controls
                    autoPlay
                    playsInline
                    onError={() => setTheaterVideoError(true)}
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0C211D] to-[#061210] gap-4">
                    <p className="text-sm font-bold text-white">
                      Unable to play @skully_donnskankaz workshop video
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTheaterVideoError(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B18] text-xs font-bold cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Retry Video
                      </button>
                      <a
                        href={SKULLY_GRANADA_WORKSHOP_VIDEO}
                        download="Skully-DonnSkankaz-Granada-Spain-Dec19-Workshop.mp4"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download MP4
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
