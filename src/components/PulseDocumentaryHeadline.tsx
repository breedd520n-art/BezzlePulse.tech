import { useEffect, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  Film,
  Flame,
  HeartHandshake,
  Image as ImageIcon,
  Maximize2,
  Newspaper,
  Pause,
  Play,
  RefreshCw,
  Tv,
  X,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

export const SPVZO_DOCUMENTARY_VIDEO =
  '/assets/aistudio/VID-20261222-WA0000_38a83ccf.mp4';
export const SPVZO_DOCUMENTARY_POSTER =
  '/assets/aistudio/IMG-20261222-WA0012_4b26bd8c.jpg';
export const BEZZLE_NEON_PULSE_LOGO_VIDEO =
  '/assets/aistudio/logo_neon_pulse_be1c2833.mp4';

interface PulseDocumentaryHeadlineProps {
  onToast?: (msg: string) => void;
  onOpenDocumentaryTv?: () => void;
  onOpenNewsHub?: () => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

const DOCUMENTARY_FACTS: Array<{ label: string; value: string }> = [
  { label: 'Headline', value: '14 Shots and Back!!!' },
  { label: 'Subject & Artist', value: 'Spvzo / Spazzo · Franklyn Town, Kingston' },
  { label: 'Film Title', value: 'Beyond the Bullet Holes · Field Documentary' },
  { label: 'Soundtrack', value: 'Spvzo × Trapaneur — "Wicked and Bad" (Prod. DJ Fresh Air)' },
  { label: 'Broadcast Partners', value: "Orize'n Global × BezzlePulse TV · Produced with ARU CORE" },
  { label: 'Core Message', value: 'Survival · Faith · Music Over Revenge · Support Recovery' },
];

export function PulseDocumentaryHeadline({
  onToast,
  onOpenDocumentaryTv,
  onOpenNewsHub,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: PulseDocumentaryHeadlineProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isTheaterOpen, setIsTheaterOpen] = useState(false);
  const [isPosterOpen, setIsPosterOpen] = useState(false);
  const [copiedPost, setCopiedPost] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [docVideoError, setDocVideoError] = useState(false);
  const [theaterVideoError, setTheaterVideoError] = useState(false);

  useEffect(() => {
    if (!isTheaterOpen && !isPosterOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsTheaterOpen(false);
        setIsPosterOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isTheaterOpen, isPosterOpen]);

  const handleTogglePlayback = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      vid.muted = false;
      void vid.play().catch(() => {
        vid.muted = true;
        void vid.play().catch(() => undefined);
      });
      onTrackAnalytics?.(
        'play_spvzo_14_shots_doc',
        'Played 14 Shots and Back!!! (Spvzo / Spazzo Documentary)',
        1,
      );
    } else {
      vid.pause();
    }
  };

  const handleBlowUpDocumentary = () => {
    onTrackAnalytics?.(
      'blowup_spvzo_14_shots_doc',
      'Blow Up 14 Shots and Back!!! — Spvzo / Spazzo Documentary Worldwide',
      1,
    );
    onToast?.(
      'Broadcasting "14 Shots and Back!!!" — Spvzo / Spazzo (Franklyn Town, Kingston) across Viral News TV & worldwide feeds!',
    );
    onTriggerGlobalBlast?.();
  };

  const shareTitle =
    '14 SHOTS AND BACK!!! — SPVZO / SPAZZO: BEYOND THE BULLET HOLES';
  const shareText =
    "From Franklyn Town to the world. He survived 14 shots and chose FAITH & MUSIC. Watch it now on Orize'n Global × BezzlePulse TV!";
  const copyPostText = `14 Shots and Back!!! — Spvzo / Spazzo: Beyond the Bullet Holes
From Franklyn Town to the world. He survived 14 shots and chose FAITH & MUSIC. 🙏🏾🎤
Watch it now on Orize'n Global × BezzlePulse TV
https://bezzlepulse.tech/?ref=BezzlePulse&item=pulse-documentary-14-shots`;

  const handleCopyWorldwidePost = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(copyPostText);
      }
      setCopiedPost(true);
      onToast?.('Copied official "14 Shots and Back!!!" post + link — paste everywhere worldwide!');
      onTrackAnalytics?.(
        'copy_spvzo_worldwide_post',
        'Copied 14 Shots and Back!!! Official Worldwide Post',
        1,
      );
      window.setTimeout(() => setCopiedPost(false), 2600);
    } catch {
      onToast?.('Share link: https://bezzlepulse.tech/?ref=BezzlePulse&item=pulse-documentary-14-shots');
    }
  };

  return (
    <div id="pulse-documentary-14-shots" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-labelledby="pulse-doc-14-shots-heading"
        className="modern-shell relative overflow-hidden bg-gradient-to-br from-[#080E10] via-[#0A1F1D] to-[#171108] text-[#FAF7F0] p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(0,0,0,0.85)]"
      >
        <div className="relative z-10 space-y-8">
          {/* Masthead */}
          <header className="border-b border-amber-300/20 pb-6 flex flex-col lg:flex-row lg:items-end lg:justify-between gap-5">
            <div className="flex items-start sm:items-center gap-4 min-w-0">
              <div className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full overflow-hidden border-2 border-amber-300/75 bg-black shadow-[0_0_26px_rgba(251,191,36,0.4)] shrink-0">
                {!logoError ? (
                  <video
                    src={BEZZLE_NEON_PULSE_LOGO_VIDEO}
                    autoPlay
                    loop
                    muted
                    playsInline
                    onError={() => setLogoError(true)}
                    aria-label="BezzlePulse TV live neon emblem"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <img
                    src="/assets/aistudio/logo_neon_pulse.gif"
                    alt="BezzlePulse TV"
                    className="w-full h-full object-cover"
                  />
                )}
              </div>

              <div className="space-y-1.5 min-w-0">
                <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium tracking-[0.18em] uppercase text-amber-300">
                  <span>Pulse Documentary Headline</span>
                  <span aria-hidden="true" className="text-amber-400/45">·</span>
                  <span>Viral News TV</span>
                  <span aria-hidden="true" className="text-amber-400/45">·</span>
                  <span>Orize’n Global × BezzlePulse TV</span>
                </div>
                <h2
                  id="pulse-doc-14-shots-heading"
                  className="text-2xl sm:text-4xl lg:text-[2.85rem] font-bold tracking-tight text-white leading-[1.08] [text-wrap:balance]"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  14 Shots and Back!!! — Spvzo / Spazzo: The Jamaican Survival Story
                </h2>
                <p className="text-sm sm:text-base text-teal-100/85">
                  A story that touches our hearts — like 50 Cent, but our very own Jamaican artist rising beyond the bullet holes in Franklyn Town, Kingston.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenDocumentaryTv && (
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.(
                      'open_14_shots_in_bezzle_tv',
                      'Opened 14 Shots and Back!!! in BezzlePulse TV',
                      1,
                    );
                    onOpenDocumentaryTv();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#091815] font-bold text-xs sm:text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Tv className="w-4 h-4" />
                  Watch on BezzlePulse TV
                </button>
              )}

              <button
                type="button"
                onClick={handleBlowUpDocumentary}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-rose-500 text-white font-bold text-xs sm:text-sm hover:brightness-110 transition-all whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current shrink-0" />
                Spread Story Worldwide
              </button>
            </div>
          </header>

          {/* 2-Column Documentary Broadcast & Editorial Feature */}
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(280px,360px)_1fr] gap-8 lg:gap-12 items-start">
            {/* Left Column: Real Field Documentary Video (9:16 Vertical Film) */}
            <figure className="space-y-3">
              <div className="relative w-full max-w-[360px] mx-auto aspect-[9/16] rounded-2xl overflow-hidden border border-amber-300/35 bg-black shadow-[0_24px_60px_-18px_rgba(0,0,0,0.92)]">
                {!docVideoError ? (
                  <video
                    ref={videoRef}
                    src={`${SPVZO_DOCUMENTARY_VIDEO}#t=0.001`}
                    poster={SPVZO_DOCUMENTARY_POSTER}
                    controls
                    playsInline
                    preload="metadata"
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={() => setIsPlaying(false)}
                    onError={() => setDocVideoError(true)}
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center bg-gradient-to-b from-[#0E1E1B] to-[#060D0C] gap-3">
                    <img
                      src={SPVZO_DOCUMENTARY_POSTER}
                      alt="14 Shots and Back!!! — Spvzo / Spazzo: Beyond the Bullet Holes"
                      className="w-36 h-44 object-contain rounded-xl border border-amber-300/60 bg-black"
                    />
                    <div className="space-y-1">
                      <p className="text-sm font-bold text-white">
                        14 Shots and Back!!! · Spvzo / Spazzo
                      </p>
                      <p className="text-xs text-teal-100/75">
                        Documentary stream paused or unavailable in this preview.
                      </p>
                    </div>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setDocVideoError(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B18] text-xs font-bold cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Retry Film
                      </button>
                      <a
                        href={SPVZO_DOCUMENTARY_VIDEO}
                        download="BezzlePulse-Documentary-14-Shots-And-Back-Spvzo.mp4"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Save MP4
                      </a>
                    </div>
                  </div>
                )}

                {/* Top-Left BezzlePulse TV Broadcast Bug */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-3 left-3 flex items-center gap-2"
                >
                  <div className="w-9 h-9 rounded-full overflow-hidden border border-amber-300/75 bg-black shadow-lg">
                    {!logoError ? (
                      <video
                        src={BEZZLE_NEON_PULSE_LOGO_VIDEO}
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
                  <span className="bg-black/75 backdrop-blur-sm border border-white/15 px-2.5 py-1 rounded-lg text-[10px] font-semibold tracking-wider uppercase text-amber-200">
                    Viral News TV
                  </span>
                </div>

                {/* Top-Right Theater Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    setTheaterVideoError(false);
                    setIsTheaterOpen(true);
                  }}
                  aria-label="Open documentary in full theater view"
                  className="absolute top-3 right-3 w-9 h-9 rounded-lg bg-black/70 hover:bg-amber-400 text-white hover:text-[#071B18] border border-white/20 flex items-center justify-center transition-colors cursor-pointer"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>

              <div className="max-w-[360px] mx-auto flex flex-wrap items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={handleTogglePlayback}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B18] text-xs font-bold transition-colors whitespace-nowrap cursor-pointer"
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-3.5 h-3.5" />
                      Pause Documentary
                    </>
                  ) : (
                    <>
                      <Play className="w-3.5 h-3.5 fill-current" />
                      Play Documentary HD
                    </>
                  )}
                </button>

                <a
                  href={SPVZO_DOCUMENTARY_VIDEO}
                  download="BezzlePulse-Documentary-14-Shots-And-Back-Spvzo.mp4"
                  onClick={() =>
                    onToast?.('Downloading "14 Shots and Back!!!" documentary.')
                  }
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold transition-colors whitespace-nowrap"
                >
                  <Download className="w-3.5 h-3.5" />
                  Save Film
                </a>
              </div>

              {/* Official Headline Poster Card (Expandable & Saveable) */}
              <div className="max-w-[360px] mx-auto pt-2">
                <button
                  type="button"
                  onClick={() => setIsPosterOpen(true)}
                  className="group w-full flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.09] border border-amber-300/30 transition-colors text-left cursor-pointer"
                >
                  <img
                    src={SPVZO_DOCUMENTARY_POSTER}
                    alt="14 Shots and Back!!! Official Cover Artwork"
                    className="w-16 h-20 object-contain rounded-xl bg-black border border-amber-300/40 shrink-0"
                  />
                  <div className="min-w-0 flex-1 space-y-1">
                    <p className="text-[11px] uppercase tracking-wider font-bold text-amber-300">
                      Official Headline Cover
                    </p>
                    <p className="text-xs font-semibold text-white truncate">
                      14 Shots and Back!!! · Spvzo / Spazzo
                    </p>
                    <p className="text-[11px] text-teal-100/75 flex items-center gap-1">
                      <ImageIcon className="w-3 h-3 text-amber-300 shrink-0" />
                      Tap to view full cover &amp; save poster
                    </p>
                  </div>
                </button>
              </div>
            </figure>

            {/* Right Column: Heartfelt Editorial Feature & Viral News Dispatch */}
            <div className="space-y-7 min-w-0">
              <article className="space-y-4 max-w-[68ch]">
                <div className="flex items-center gap-2 text-xs tracking-[0.18em] uppercase text-amber-300 font-medium">
                  <Film className="w-3.5 h-3.5" />
                  <span>Field Documentary · December 2026 · Filmed on Location</span>
                </div>

                <h3
                  className="text-2xl sm:text-3xl font-semibold text-white leading-tight [text-wrap:balance]"
                  style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                >
                  “Fourteen gunshots — and he chose faith, music, and community over revenge.”
                </h3>

                <p className="text-[15px] sm:text-base text-teal-50/90 leading-[1.8] first-letter:text-5xl first-letter:font-semibold first-letter:text-amber-300 first-letter:float-left first-letter:mr-3 first-letter:leading-[0.9] first-letter:mt-1">
                  The world knows 50 Cent’s survival story — now meet Jamaica’s own testament
                  of grit and grace. Filmed raw on the streets of{' '}
                  <strong className="text-white font-semibold">Franklyn Town, Kingston</strong>{' '}
                  with zero reconstruction, this Orize’n Global and BezzlePulse TV field
                  documentary follows recording artist{' '}
                  <strong className="text-amber-200 font-semibold">Spvzo (Spazzo)</strong>{' '}
                  past the bullet scars still etched into concrete walls as he shares what it
                  took to survive fourteen gunshots and walk back into purpose.
                </p>

                <p className="text-[15px] sm:text-base text-teal-50/84 leading-[1.8]">
                  Instead of letting bitterness write his next verse, Spvzo put revenge aside
                  and poured everything into studio discipline — linking up with{' '}
                  <span className="text-amber-200 font-medium">Trapaneur</span> on{' '}
                  <strong className="text-white font-semibold">“Wicked and Bad”</strong>{' '}
                  (produced by <span className="text-amber-200 font-medium">DJ Fresh Air</span>),
                  while community voice <strong className="text-white">Jahiem</strong> calls for
                  real eyes and ears on the youth of Franklyn Town. Alongside{' '}
                  <strong className="text-white">ARU CORE (“We Create Opportunity”)</strong>,
                  the film also shines a light on ongoing support toward medical assessment and
                  care for Spvzo’s foot recovery.
                </p>

                <blockquote className="my-5 py-5 border-y border-amber-300/25">
                  <p
                    className="text-xl sm:text-2xl italic text-amber-100 leading-snug"
                    style={{ fontFamily: "'Fraunces', Georgia, serif" }}
                  >
                    “Music is life. Just don’t give up — keep putting in the work.”
                  </p>
                  <footer className="mt-2.5 text-xs tracking-[0.16em] uppercase text-teal-200/75">
                    Spvzo / Spazzo · Beyond the Bullet Holes · Franklyn Town, Kingston
                  </footer>
                </blockquote>
              </article>

              {/* Clean Hairline Production Dossier */}
              <dl className="divide-y divide-white/10 border-y border-white/10">
                {DOCUMENTARY_FACTS.map((item) => (
                  <div
                    key={item.label}
                    className="py-2.5 flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 text-sm"
                  >
                    <dt className="text-xs uppercase tracking-[0.14em] text-teal-200/65 shrink-0">
                      {item.label}
                    </dt>
                    <dd className="text-white/95 font-medium sm:text-right">{item.value}</dd>
                  </div>
                ))}
              </dl>

              {/* Viral News TV Actions */}
              <div className="flex flex-wrap items-center gap-2.5">
                {onOpenNewsHub && (
                  <button
                    type="button"
                    onClick={onOpenNewsHub}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Newspaper className="w-3.5 h-3.5 text-amber-300" />
                    Read in Viral News Hub
                  </button>
                )}

                {onOpenDocumentaryTv && (
                  <button
                    type="button"
                    onClick={onOpenDocumentaryTv}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-teal-500/20 hover:bg-teal-500/35 border border-teal-400/40 text-xs font-semibold text-teal-100 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Tv className="w-3.5 h-3.5 text-teal-300" />
                    Open in TV Documentaries
                  </button>
                )}

                <span className="inline-flex items-center gap-1.5 text-xs text-amber-200/90 px-2 py-1">
                  <HeartHandshake className="w-4 h-4 text-amber-300 shrink-0" />
                  ARU CORE Recovery &amp; Community Uplift
                </span>
              </div>

              {/* Copy Official Post & Universal Share Bar */}
              <div className="pt-4 border-t border-white/12 flex flex-col gap-3">
                <div className="rounded-2xl bg-black/40 border border-amber-300/25 p-4 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-amber-300 flex items-center gap-1.5">
                      <Flame className="w-3.5 h-3.5" />
                      Copy This Post — Blow Spvzo / Spazzo Up Worldwide
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={handleCopyWorldwidePost}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#091815] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {copiedPost ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            Copied Post
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            Copy Worldwide Post
                          </>
                        )}
                      </button>
                      <a
                        href={SPVZO_DOCUMENTARY_POSTER}
                        download="14-Shots-And-Back-Spvzo-Official-Poster.jpg"
                        onClick={() =>
                          onToast?.('Downloading official "14 Shots and Back!!!" poster!')
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-semibold transition-colors whitespace-nowrap"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Save Poster
                      </a>
                    </div>
                  </div>
                  <p className="text-xs text-teal-50/85 leading-relaxed whitespace-pre-line font-medium">
                    {copyPostText}
                  </p>
                </div>

                <UniversalShareBar
                  title={shareTitle}
                  text={shareText}
                  imageUrl={`https://bezzlepulse.tech${SPVZO_DOCUMENTARY_POSTER}`}
                  targetId="pulse-documentary-14-shots"
                  variant="dark"
                  showPulseLogoBtn
                  onToast={onToast}
                  onShare={(platform) =>
                    onTrackAnalytics?.(
                      `share_spvzo_doc_${platform}`,
                      `Shared 14 Shots and Back!!! via ${platform}`,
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
            aria-label="14 Shots and Back!!! — Spvzo / Spazzo Documentary"
            onClick={() => setIsTheaterOpen(false)}
            className="fixed inset-0 z-[120] bg-black/92 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[94vh] w-full max-w-md bg-[#081312] border border-amber-300/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src="/assets/aistudio/logo_neon_pulse.gif"
                    alt="BezzlePulse TV"
                    onError={(e) => {
                      e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
                    }}
                    className="w-8 h-8 rounded-full object-cover border border-amber-300 shrink-0"
                  />
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-white truncate">
                      14 Shots and Back!!! · Spvzo / Spazzo
                    </p>
                    <p className="text-[11px] text-amber-300 truncate">
                      Beyond the Bullet Holes · Franklyn Town, Kingston
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsTheaterOpen(false)}
                  aria-label="Close documentary modal"
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[9/16] max-h-[76vh] bg-black">
                {!theaterVideoError ? (
                  <video
                    src={SPVZO_DOCUMENTARY_VIDEO}
                    controls
                    autoPlay
                    playsInline
                    onError={() => setTheaterVideoError(true)}
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#0E1E1B] to-[#060D0C] gap-4">
                    <p className="text-sm font-bold text-white">
                      Unable to load "14 Shots and Back!!!" documentary stream
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => setTheaterVideoError(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071B18] text-xs font-bold cursor-pointer"
                      >
                        <RefreshCw className="w-3.5 h-3.5" />
                        Retry Film
                      </button>
                      <a
                        href={SPVZO_DOCUMENTARY_VIDEO}
                        download="BezzlePulse-Documentary-14-Shots-And-Back-Spvzo.mp4"
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold border border-white/20"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Save MP4
                      </a>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Full-Resolution Cover Artwork Lightbox */}
        {isPosterOpen && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="14 Shots and Back!!! Official Cover Artwork"
            onClick={() => setIsPosterOpen(false)}
            className="fixed inset-0 z-[120] bg-black/92 backdrop-blur-md p-4 sm:p-6 flex items-center justify-center"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[94vh] max-w-[94vw] flex flex-col items-center gap-3"
            >
              <div className="w-full flex items-center justify-between gap-4 text-xs text-amber-200">
                <span className="font-mono tracking-wider uppercase truncate">
                  14 SHOTS AND BACK!!! · SPVZO / SPAZZO: BEYOND THE BULLET HOLES
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={SPVZO_DOCUMENTARY_POSTER}
                    download="14-Shots-And-Back-Spvzo-Official-Poster.jpg"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 text-[#071B18] font-semibold hover:bg-amber-300 transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Save Poster
                  </a>
                  <button
                    type="button"
                    onClick={() => setIsPosterOpen(false)}
                    aria-label="Close cover poster"
                    className="inline-flex items-center justify-center w-8 h-8 rounded-lg bg-white/15 hover:bg-white/25 text-white transition-colors cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>
              <img
                src={SPVZO_DOCUMENTARY_POSTER}
                alt="14 Shots and Back!!! — Spvzo / Spazzo: Beyond the Bullet Holes official documentary poster"
                className="max-h-[84vh] w-auto object-contain rounded-xl border border-amber-300/35 shadow-2xl"
              />
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
