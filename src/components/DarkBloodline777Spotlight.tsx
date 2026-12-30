import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Gamepad2,
  Globe,
  Mail,
  Maximize2,
  Pause,
  Play,
  Radio,
  RotateCcw,
  Tv,
  X,
  Zap,
} from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

export const DARK_BLOODLINE_SCREENSHOT_SRC = '/assets/aistudio/IMG-20261230-WA0020_c8a5fa32.jpg';
export const ARUENGO_777_MANAGEMENT_VIDEO_SRC =
  '/assets/aistudio/VID-20261230-WA0021_1__79a0c453.mp4';

const FULL_PRESS_RELEASE_TEXT = `FOR IMMEDIATE RELEASE

Jamaican-led ARUENGO Originals unveils first look at DARK: Bloodline 777

Orize’n Global introduces an original action-adventure game in development, featuring Jamaican-inspired characters, dialogue and storytelling.

KINGSTON, JAMAICA — December 30, 2026 — Orize’n Global, through its ARUENGO Originals creative division, has revealed a first look at DARK — From Darkness Comes Light, an original interactive game in development led by Jamaican recording artist and entrepreneur Rockcliffe Pinnock, professionally known as Trapaneur.

The newly shared development-build screenshot introduces Bloodline 777, a story mission in which EFF encounters his brother, Ugly Head, a character associated with Bishmeezy.

The scene captures the game’s signature message:

“Same blood, same purpose. 777.”

DARK brings Jamaican-inspired storytelling, original characters and interactive mission-based action into a browser-based experience. Its development roadmap includes vehicle exploration, an in-game radio experience and expanded missions.

The project marks an expansion of Orize’n Global into interactive entertainment, bringing together original intellectual property, visual storytelling and digital technology.

International promotion and media outreach are being coordinated through OGSMM, Orize’n Global’s social media and digital marketing division.

Media outlets, gaming communities, cultural commentators and prospective playtesters are invited to follow the project’s development and contact the team for interview and preview opportunities.

DARK is currently undergoing development and private testing. Commercial release details will be announced separately.

Media enquiries:
OGSMM | Orize’n Global
aru@orizenglobal.com
https://orizenglobal.com
https://trapaneur.com

ARUENGO ORIGINALS
Orize’n Global — We Create Opportunity.
Powered by Trapaneur — The Opportunity Architect.

#DARK777 #Bloodline777 #ARUENGO #OGSMM #Trapaneur #Bishmeezy #JamaicanGaming`;

type DetailTab = 'mission' | 'management' | 'release';

interface DarkBloodline777SpotlightProps {
  onToast?: (msg: string) => void;
  onOpenArcade?: () => void;
  onOpenTv?: () => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function DarkBloodline777Spotlight({
  onToast,
  onOpenArcade,
  onOpenTv,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: DarkBloodline777SpotlightProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [activeTab, setActiveTab] = useState<DetailTab>('mission');
  const [copiedRelease, setCopiedRelease] = useState(false);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleToggleVideo = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      void vid.play().catch(() => {
        vid.muted = true;
        void vid.play().catch(() => undefined);
      });
      onTrackAnalytics?.(
        'play_aruengo_777_management',
        'Played ARUENGO 777 Management Address Video',
        1,
      );
    } else {
      vid.pause();
    }
  };

  const handleCopyRelease = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(FULL_PRESS_RELEASE_TEXT);
      }
      setCopiedRelease(true);
      onToast?.('Official DARK: Bloodline 777 press release copied!');
      onTrackAnalytics?.('copy_dark_bloodline_777_release', 'Copied DARK: Bloodline 777 Press Release', 1);
      window.setTimeout(() => setCopiedRelease(false), 2600);
    } catch {
      onToast?.('https://orizenglobal.com · https://trapaneur.com');
    }
  };

  const handleBlowUpWorldwide = () => {
    onTrackAnalytics?.(
      'blowup_dark_bloodline_777',
      'Blast DARK: Bloodline 777 & ARUENGO 777 Worldwide',
      1,
    );
    onToast?.('Broadcasting DARK: Bloodline 777 & ARUENGO 777 Official Release worldwide!');
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="dark-bloodline-777" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-labelledby="dark-bloodline-heading"
        className="relative overflow-hidden rounded-3xl border border-amber-400/40 bg-gradient-to-br from-[#070B12] via-[#0B1726] to-[#081A18] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_72px_-24px_rgba(0,0,0,0.92)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-amber-500/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-sky-500/10 blur-3xl"
        />

        <div className="relative z-10 space-y-7">
          {/* Editorial Header */}
          <header className="border-b border-white/12 pb-6 flex flex-col lg:flex-row lg:items-start lg:justify-between gap-5">
            <div className="space-y-3 min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <OrizenGlobalLogo size="sm" jointLabel="ARUENGO Originals" />
                <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-medium">
                  <span>FOR IMMEDIATE RELEASE</span>
                  <span aria-hidden="true">·</span>
                  <span>Kingston, Jamaica</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">December 30, 2026</span>
                </div>
              </div>

              <h2
                id="dark-bloodline-heading"
                className="font-display text-2xl sm:text-4xl font-extrabold text-white tracking-tight leading-[1.12] [text-wrap:balance]"
              >
                DARK: Bloodline 777 &amp; ARUENGO 777 World Premiere
              </h2>

              <p className="text-sm sm:text-base text-slate-200 max-w-3xl leading-relaxed">
                Jamaican-led <strong className="text-white">ARUENGO Originals</strong> and{' '}
                <strong className="text-amber-300">Orize’n Global</strong> unveil the first look at{' '}
                <em>DARK — From Darkness Comes Light</em>, led by Rockcliffe Pinnock (
                <strong className="text-white">Trapaneur</strong>), introducing story mission{' '}
                <strong className="text-amber-300">Bloodline 777</strong> where{' '}
                <strong className="text-white">EFF</strong> meets his brother{' '}
                <strong className="text-white">Ugly Head</strong> (Bishmeezy) alongside the official{' '}
                <strong className="text-sky-200">ARUENGO 777</strong> executive address.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenArcade && (
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.('open_arcade_from_dark_777', 'Opened Games Arcade from DARK 777', 1);
                    onOpenArcade();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#071426] hover:bg-amber-100 font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Gamepad2 className="w-4 h-4 shrink-0" />
                  Games Arcade
                </button>
              )}

              {onOpenTv && (
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.('open_tv_aruengo_777', 'Opened ARUENGO 777 in BezzlePulse TV', 1);
                    onOpenTv();
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-semibold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Tv className="w-4 h-4 text-amber-300 shrink-0" />
                  Watch on TV
                </button>
              )}

              <button
                type="button"
                onClick={handleBlowUpWorldwide}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0A1320] font-extrabold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Zap className="w-4 h-4 fill-current shrink-0" />
                Blast Release Worldwide
              </button>
            </div>
          </header>

          {/* Main 2-Column Showcase: First-Look Game Screenshot + ARUENGO 777 Vertical Film + Editorial Story Tabs */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left Media Stage (7 cols): Side-by-side ARUENGO 777 Portrait Video & DARK Mission 03 Screenshot */}
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 items-stretch">
              {/* Card 1: Official ARUENGO 777 Management Video */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/12 bg-black/45 p-3.5">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-amber-300 font-semibold">
                    <span>ARUENGO 777 · Official Film</span>
                    <span className="font-mono text-white/60 tabular-nums">1:11</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    AI-Powered Management for Trapaneur · Powered by Orize’n Global
                  </p>
                </div>

                <div className="relative aspect-[9/16] max-h-[430px] w-full mx-auto rounded-xl overflow-hidden border border-amber-300/35 bg-black">
                  {!videoError ? (
                    <video
                      ref={videoRef}
                      src={`${ARUENGO_777_MANAGEMENT_VIDEO_SRC}#t=0.001`}
                      controls
                      playsInline
                      preload="metadata"
                      onPlay={() => setIsPlaying(true)}
                      onPause={() => setIsPlaying(false)}
                      onEnded={() => setIsPlaying(false)}
                      onError={() => setVideoError(true)}
                      aria-label="ARUENGO 777 — AI-Powered Management for Trapaneur Official Film"
                      className="w-full h-full object-contain bg-black"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-5 text-center gap-3 bg-[#06101E]">
                      <OrizenGlobalLogo size="md" />
                      <p className="text-xs font-semibold text-white">
                        ARUENGO 777 · Management for Trapaneur
                      </p>
                      <button
                        type="button"
                        onClick={() => setVideoError(false)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 text-[#071426] text-xs font-bold cursor-pointer whitespace-nowrap"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                        Retry Film
                      </button>
                    </div>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={handleToggleVideo}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071426] text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    {isPlaying ? (
                      <Pause className="w-3.5 h-3.5 shrink-0" />
                    ) : (
                      <Play className="w-3.5 h-3.5 fill-current shrink-0" />
                    )}
                    {isPlaying ? 'Pause' : 'Play Address'}
                  </button>
                  <a
                    href={ARUENGO_777_MANAGEMENT_VIDEO_SRC}
                    download="ARUENGO-777-Management-Trapaneur-Orizen-Global.mp4"
                    onClick={() => onToast?.('Downloading ARUENGO 777 Official Film (MP4)...')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Save MP4
                  </a>
                </div>
              </div>

              {/* Card 2: DARK: Bloodline 777 Development-Build Screenshot */}
              <div className="flex flex-col justify-between gap-3 rounded-2xl border border-white/12 bg-black/45 p-3.5">
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-xs text-sky-300 font-semibold">
                    <span>DARK · Mission 03 Build</span>
                    <span className="font-mono text-white/60">Bloodline 777</span>
                  </div>
                  <p className="text-xs text-slate-300">
                    EFF encounters brother Ugly Head (Bishmeezy) in Fictional District
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  className="group relative aspect-[9/16] max-h-[430px] w-full mx-auto rounded-xl overflow-hidden border border-sky-400/35 bg-[#060C16] cursor-pointer text-left"
                  aria-label="Enlarge DARK Bloodline 777 development build screenshot"
                >
                  <img
                    src={DARK_BLOODLINE_SCREENSHOT_SRC}
                    alt="DARK: Bloodline 777 development build screenshot showing EFF meeting brother Ugly Head"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-contain bg-[#060C16] transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/85 via-black/45 to-transparent" />
                  <div className="absolute bottom-2.5 inset-x-2.5 flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">
                      “Same blood, same purpose. 777.”
                    </span>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-black/75 border border-white/20 text-[11px] font-semibold text-amber-300 shrink-0">
                      <Maximize2 className="w-3 h-3" />
                      Zoom
                    </span>
                  </div>
                </button>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <button
                    type="button"
                    onClick={() => setLightboxOpen(true)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/40 text-sky-100 text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <Maximize2 className="w-3.5 h-3.5 shrink-0" />
                    Inspect First Look
                  </button>
                  <a
                    href={DARK_BLOODLINE_SCREENSHOT_SRC}
                    download="DARK-Bloodline-777-First-Look-Screenshot.jpg"
                    onClick={() => onToast?.('Saving DARK: Bloodline 777 First Look screenshot...')}
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white whitespace-nowrap transition-colors"
                  >
                    <Download className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    Save JPG
                  </a>
                </div>
              </div>
            </div>

            {/* Right Story & Press Column (5 cols) */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-black/40 p-5 sm:p-6">
              <div className="space-y-4">
                {/* Segmented Content Tabs */}
                <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-white/8 border border-white/10">
                  <button
                    type="button"
                    onClick={() => setActiveTab('mission')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'mission'
                        ? 'bg-amber-400 text-[#071426] font-bold'
                        : 'text-white/75 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    01. Bloodline 777
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('management')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'management'
                        ? 'bg-amber-400 text-[#071426] font-bold'
                        : 'text-white/75 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    02. ARUENGO 777
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('release')}
                    className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                      activeTab === 'release'
                        ? 'bg-amber-400 text-[#071426] font-bold'
                        : 'text-white/75 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    03. Full Release
                  </button>
                </div>

                {activeTab === 'mission' && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-amber-300">
                        DARK — From Darkness Comes Light · Story Mission 03
                      </p>
                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        “EFF? A you dat? Same blood, same purpose. 777.”
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        In Mission 03 (<em>Bloodline 777</em>), protagonist{' '}
                        <strong className="text-white">EFF</strong> walks up to his brother{' '}
                        <strong className="text-amber-300">Ugly Head</strong> (associated with{' '}
                        <strong className="text-white">Bishmeezy</strong>) along Relay Avenue in a
                        browser-based action-adventure led by{' '}
                        <strong className="text-white">Rockcliffe Pinnock (Trapaneur)</strong>.
                      </p>
                    </div>

                    <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                      <div className="py-2.5 flex items-center justify-between gap-3">
                        <span className="text-white/60">Creative Studio</span>
                        <span className="font-semibold text-white text-right">
                          ARUENGO Originals · Orize’n Global
                        </span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between gap-3">
                        <span className="text-white/60">Lead Architect</span>
                        <span className="font-semibold text-amber-300 text-right">
                          Trapaneur (The Opportunity Architect)
                        </span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between gap-3">
                        <span className="text-white/60">Development Roadmap</span>
                        <span className="font-semibold text-sky-200 text-right">
                          Vehicles · In-Game Radio · Expanded Missions
                        </span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between gap-3">
                        <span className="text-white/60">Global PR &amp; Outreach</span>
                        <span className="font-semibold text-white text-right">
                          OGSMM (Orize’n Global Digital Media)
                        </span>
                      </div>
                      <div className="py-2.5 flex items-center justify-between gap-3">
                        <span className="text-white/60">Build Status</span>
                        <span className="font-semibold text-emerald-300 text-right">
                          In Development &amp; Private Testing
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'management' && (
                  <div className="space-y-4">
                    <div className="space-y-1.5">
                      <p className="text-xs font-semibold text-amber-300">
                        Orize’n Global · Jamaica to the World
                      </p>
                      <h3 className="font-display text-xl font-bold text-white leading-snug">
                        AI-Powered Management for Trapaneur
                      </h3>
                      <p className="text-sm text-slate-200 leading-relaxed">
                        &ldquo;We are not simply managing an artist’s career. We are building
                        platforms, creating opportunities, developing future managers and educating
                        artists about what professional management should represent. No unnecessary
                        talking. Just results.&rdquo;
                      </p>
                    </div>

                    <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                      {[
                        ['01. Accountability', 'Clear standards and measurable execution'],
                        ['02. Transparency', 'Open business, splits, and reporting'],
                        ['03. Respect', 'Protecting artist voice, vision, and dignity'],
                        ['04. Protection', 'Educating creators on rights and IP value'],
                        ['05. Growth', 'Building platforms and future managers together'],
                      ].map(([pillar, desc]) => (
                        <div key={pillar} className="py-2.5 flex items-center justify-between gap-3">
                          <span className="font-semibold text-amber-300 whitespace-nowrap">{pillar}</span>
                          <span className="text-slate-200 text-right">{desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'release' && (
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2 text-xs text-amber-300 font-semibold">
                      <span>Official Press Release · Dec 30, 2026</span>
                      <span className="font-mono text-white/60">OGSMM Wire</span>
                    </div>
                    <div className="max-h-[300px] overflow-y-auto rounded-xl border border-white/10 bg-black/55 p-4 text-xs text-slate-200 leading-relaxed whitespace-pre-line">
                      {FULL_PRESS_RELEASE_TEXT}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="space-y-2.5 pt-1">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="https://orizenglobal.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071426] text-xs font-extrabold whitespace-nowrap transition-colors"
                  >
                    <Globe className="w-3.5 h-3.5 shrink-0" />
                    orizenglobal.com
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                  <a
                    href="https://trapaneur.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/18 text-white text-xs font-semibold whitespace-nowrap transition-colors"
                  >
                    <Radio className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    trapaneur.com
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </a>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <a
                    href="mailto:aru@orizenglobal.com?subject=DARK%3A%20Bloodline%20777%20Media%20%26%20Playtest%20Enquiry"
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/40 text-sky-100 text-xs font-semibold whitespace-nowrap transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                    aru@orizenglobal.com
                  </a>
                  <button
                    type="button"
                    onClick={() => void handleCopyRelease()}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/18 text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    {copiedRelease ? (
                      <Check className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                    ) : (
                      <Copy className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    )}
                    {copiedRelease ? 'Copied Release' : 'Copy Press Release'}
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <UniversalShareBar
              title="DARK: Bloodline 777 & ARUENGO 777 — Jamaican-led Action-Adventure First Look"
              text="Jamaican-led ARUENGO Originals unveils DARK: Bloodline 777 (EFF & Ugly Head / Bishmeezy) led by Trapaneur & Orize'n Global. Same blood, same purpose. 777."
              imageUrl={`https://bezzlepulse.tech${DARK_BLOODLINE_SCREENSHOT_SRC}`}
              targetId="dark-bloodline-777"
              variant="dark"
              label="Share DARK: Bloodline 777 Worldwide"
              showPulseLogoBtn
              onToast={onToast}
              onShare={(platform) =>
                onTrackAnalytics?.('share_dark_bloodline_777', `Shared DARK: Bloodline 777 on ${platform}`, 1)
              }
            />
          </div>
        </div>
      </section>

      {/* First-Look Screenshot Lightbox Modal */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="DARK: Bloodline 777 Development Build Screenshot"
          onClick={() => setLightboxOpen(false)}
        >
          <div
            className="relative max-w-md w-full rounded-2xl overflow-hidden border border-white/20 bg-[#060C16] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10 bg-[#0B1726]">
              <div className="min-w-0">
                <p className="text-xs font-bold text-amber-300 truncate">
                  DARK: Bloodline 777 · Mission 03
                </p>
                <p className="text-[11px] text-slate-300 truncate">
                  EFF &amp; Ugly Head (Bishmeezy) · “Same blood, same purpose. 777.”
                </p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-2 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
                aria-label="Close screenshot preview"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 bg-black flex justify-center">
              <img
                src={DARK_BLOODLINE_SCREENSHOT_SRC}
                alt="DARK: Bloodline 777 first look screenshot full resolution"
                referrerPolicy="no-referrer"
                className="max-h-[78vh] w-auto object-contain rounded-lg"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
