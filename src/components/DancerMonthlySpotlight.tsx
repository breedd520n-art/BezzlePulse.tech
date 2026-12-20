import { useState } from 'react';
import {
  ChevronRight,
  ExternalLink,
  Maximize2,
  Play,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';
import { CelebrationFireworks } from './CelebrationFireworks';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import dancersSpotlightStage from '../assets/images/dancers_spotlight_stage_1797780819413.jpg';

interface DancerMonthlySpotlightProps {
  onToast?: (msg: string) => void;
  onJumpToDanceCrews?: () => void;
}

interface SpotlightVideoItem {
  id: 'clinical' | 'jah-vinci-official' | 'jah-vinci-audio';
  videoId: string;
  roleLabel: string;
  title: string;
  subtitle: string;
  channelName: string;
  youtubeUrl: string;
  highlightNote: string;
}

const SPOTLIGHT_VIDEOS: SpotlightVideoItem[] = [
  {
    id: 'clinical',
    videoId: 'uz9dCPWjWMg',
    roleLabel: 'Dancers Spotlight of the Month',
    title: 'Clinical Team × Xqlusiv × Donn — Jah Vinci "Basic"',
    subtitle: 'Official Street Dance Collaboration · Kingston, Jamaica',
    channelName: 'Clinical_Team_ Newpage',
    youtubeUrl: 'https://www.youtube.com/watch?v=uz9dCPWjWMg',
    highlightNote:
      'Featuring Clinical Team, Xqlusiv (Xclusiv Skankaz), and Donn moving in lockstep to Jah Vinci’s anthem.',
  },
  {
    id: 'jah-vinci-official',
    videoId: 'sLkObB7DxlE',
    roleLabel: 'Original Official Music Video',
    title: 'Jah Vinci — "Basic" (Official Music Video)',
    subtitle: 'Produced by Notnice Records · I Am the World Singer',
    channelName: 'JahVinciOfficialVEVO',
    youtubeUrl: 'https://www.youtube.com/watch?v=sLkObB7DxlE',
    highlightNote:
      'The original official music video by Jah Vinci powering this month’s Jamaican dancer celebration.',
  },
];

const OFFICIAL_AUDIO_BONUS: SpotlightVideoItem = {
  id: 'jah-vinci-audio',
  videoId: '3A4hkIDdL_s',
  roleLabel: 'Official VEVO Audio',
  title: 'Jah Vinci — "Basic" (Official Audio)',
  subtitle: 'Full Studio Master · Notnice Records',
  channelName: 'JahVinciOfficialVEVO',
  youtubeUrl: 'https://www.youtube.com/watch?v=3A4hkIDdL_s',
  highlightNote: 'Play the full studio master track directly from JahVinciOfficialVEVO.',
};

const monthLabel = new Intl.DateTimeFormat('en-US', {
  month: 'long',
  year: 'numeric',
}).format(new Date());

const PULSE_EMBLEMS = [
  { pos: 'top-3 left-3', size: 'w-11 h-11 sm:w-14 sm:h-14', delay: '0s', opacity: 'opacity-90' },
  { pos: 'top-4 right-4', size: 'w-11 h-11 sm:w-14 sm:h-14', delay: '0.7s', opacity: 'opacity-90' },
  { pos: 'bottom-4 left-6 hidden lg:block', size: 'w-10 h-10', delay: '1.1s', opacity: 'opacity-75' },
  { pos: 'bottom-4 right-6 hidden lg:block', size: 'w-10 h-10', delay: '1.6s', opacity: 'opacity-75' },
];

export function DancerMonthlySpotlight({
  onToast,
  onJumpToDanceCrews,
}: DancerMonthlySpotlightProps) {
  const [inlinePlayingId, setInlinePlayingId] = useState<string | null>(null);
  const [theaterVideo, setTheaterVideo] = useState<SpotlightVideoItem | null>(null);
  const [backdropError, setBackdropError] = useState(false);
  const [fireworksOn, setFireworksOn] = useState(true);
  const [burstCount, setBurstCount] = useState(0);

  const handleShare = async () => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#dancer-spotlight-of-the-month`;
    const shareText = `BeZzle Pulse AI Spotlight of the Month (${monthLabel}): Clinical Team × Xqlusiv × Donn dancing to Jah Vinci — "Basic" + the Original Official Video!`;
    try {
      if (navigator.share) {
        await navigator.share({
          title: `Spotlight of the Month — Clinical Team & Jah Vinci`,
          text: shareText,
          url: shareUrl,
        });
        onToast?.('Shared Dancer Spotlight of the Month.');
        return;
      }
      await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
      onToast?.('Spotlight link copied to clipboard.');
    } catch {
      onToast?.('Share cancelled or link ready to copy.');
    }
  };

  return (
    <div className="relative">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        id="dancer-spotlight-of-the-month"
        aria-label="Spotlight of the Month celebrating Clinical Team, Xqlusiv, Donn and Jah Vinci"
        className="modern-shell relative overflow-hidden bg-[#050C0B] text-white"
      >
      {/* Full-Bleed Concert Celebration Stage Backdrop (scaled to crop clean inside sharp arena view) */}
      {!backdropError ? (
        <img
          src={dancersSpotlightStage}
          alt="Jamaican dancehall celebration stage glowing with emerald and gold spotlights"
          referrerPolicy="no-referrer"
          onError={() => setBackdropError(true)}
          className="absolute inset-0 w-full h-full object-cover object-center scale-[1.36] brightness-[0.82] contrast-[1.08] saturate-[1.12]"
        />
      ) : (
        <div className="absolute inset-0 bg-gradient-to-br from-[#06241E] via-[#0B1214] to-[#1E1304]" />
      )}

      {/* Measured Celebration Scrims & Pulsing Light Beams */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#040E0C]/88 via-[#040E0C]/68 to-[#040D0B]/95"
      />
      {/* Full-Stage Party Fireworks Layer Behind Spotlight Videos */}
      <CelebrationFireworks
        intensity="party"
        active={fireworksOn}
        burstTrigger={burstCount}
        className="absolute inset-0 w-full h-full z-10 opacity-95"
      />
      {/* Subtle Shimmering Sparks Over & Between the Clinical / Jah Vinci Videos (click-through) */}
      <CelebrationFireworks
        intensity="ambient"
        active={fireworksOn}
        burstTrigger={burstCount}
        className={`absolute inset-0 w-full h-full z-30 mix-blend-screen transition-opacity duration-300 ${
          inlinePlayingId ? 'opacity-40' : 'opacity-80'
        }`}
      />
      <div
        aria-hidden="true"
        className="pulse-celebration-sweep pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[26rem] h-[26rem] rounded-full bg-amber-400/18 blur-[120px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-1/4 w-[26rem] h-[26rem] rounded-full bg-teal-400/18 blur-[120px]"
      />

      {/* Subtle Pulsing BeZzle Pulse AI Celebration Crests Around the Arena Perimeter */}
      {PULSE_EMBLEMS.map((emblem, idx) => (
        <div
          key={idx}
          aria-hidden="true"
          style={{ animationDelay: emblem.delay }}
          className={`pulse-celebration-crest pointer-events-none absolute ${emblem.pos} ${emblem.size} ${emblem.opacity} z-10`}
        >
          <span className="bezzle-neon-ring absolute -inset-1 rounded-full blur-[6px] opacity-85" />
          <img
            src="/assets/aistudio/logo_neon_pulse.gif"
            alt=""
            className="relative w-full h-full rounded-full object-cover border border-amber-300/70 bg-black shadow-lg"
            onError={(e) => {
              e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
            }}
          />
        </div>
      ))}

      {/* Main Content Container */}
      <div className="relative z-20 px-5 sm:px-8 lg:px-10 py-6 sm:py-8 lg:py-9 space-y-6">
        {/* Centered Celebration Header with Big Pulsing BeZzle Pulse AI Logo */}
        <div className="flex flex-col items-center text-center space-y-3 max-w-4xl mx-auto">
          <div className="flex items-center justify-center gap-4">
            <div className="relative shrink-0">
              <span
                aria-hidden="true"
                className="bezzle-neon-ring absolute -inset-2 rounded-full blur-md opacity-90"
              />
              <img
                src="/assets/aistudio/logo_neon_pulse.gif"
                alt="BeZzle Pulse AI pulsing celebration logo"
                onError={(e) => {
                  e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
                }}
                className="relative w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-teal-300 bg-[#041412] shadow-[0_0_28px_rgba(0,245,212,0.65)]"
              />
            </div>

            <div className="hidden sm:block h-10 w-px bg-gradient-to-b from-transparent via-amber-300/60 to-transparent" />

            <div className="relative shrink-0 hidden sm:block">
              <img
                src="/assets/aistudio/logo_dd1cb3d5.png"
                alt="BeZzle Pulse AI official crest"
                className="h-14 sm:h-16 w-auto object-contain rounded-xl bg-white/95 px-2.5 py-1 shadow-[0_0_24px_rgba(251,191,36,0.45)]"
              />
            </div>
          </div>

          <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-amber-300">
            Spotlight of the Month · {monthLabel} · Dancers Celebration
          </p>

          <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
            Clinical Team, Xqlusiv &amp; Donn{' '}
            <span className="bg-gradient-to-r from-amber-300 via-teal-200 to-lime-300 bg-clip-text text-transparent">
              × Jah Vinci “Basic”
            </span>
          </h2>

          <p className="text-sm sm:text-[15px] text-emerald-50/90 max-w-2xl leading-relaxed">
            Celebrating Jamaica’s dancehall movement all month long under the{' '}
            <strong className="text-white">BeZzle Pulse AI</strong> spotlight — watch the viral{' '}
            <strong className="text-amber-300">Clinical · Xqlusiv · Donn</strong> routine right beside{' '}
            <strong className="text-teal-200">Jah Vinci’s original official music video</strong> in crisp HD.
          </p>
        </div>

        {/* Dual Full-HD Celebration Video Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 sm:gap-6 items-stretch">
          {SPOTLIGHT_VIDEOS.map((item, idx) => {
            const isPlaying = inlinePlayingId === item.id;
            const isDanceLead = idx === 0;
            return (
              <article
                key={item.id}
                className={`modern-media-card group relative overflow-hidden flex flex-col ${
                  isDanceLead ? 'pulse-card-glow' : 'pulse-card-glow-alt'
                }`}
              >
                {/* Media Frame: Unobstructed Crisp 16:9 HD */}
                <div className="relative aspect-[16/9] w-full bg-black overflow-hidden">
                  {isPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${item.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                      title={item.title}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setInlinePlayingId(item.id)}
                      aria-label={`Play ${item.title} in HD`}
                      className="relative w-full h-full block cursor-pointer"
                    >
                      <HighResYtImage
                        src={`https://i.ytimg.com/vi/${item.videoId}/maxresdefault.jpg`}
                        alt={item.title}
                        className="video-hd-crisp w-full h-full object-cover object-center group-hover:scale-[1.03] transition-transform duration-500"
                      />
                      {/* Gentle edge scrim so artwork stays super bright & crisp */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/30"
                      />

                      {/* Corner Pulsing BeZzle Pulse AI Logo Watermark */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 left-3 flex items-center gap-2"
                      >
                        <div className="relative w-10 h-10 sm:w-11 sm:h-11">
                          <span className="bezzle-neon-ring absolute -inset-1 rounded-full blur-[5px] opacity-90" />
                          <img
                            src="/assets/aistudio/logo_neon_pulse.gif"
                            alt=""
                            onError={(e) => {
                              e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
                            }}
                            className="relative w-full h-full rounded-full object-cover border border-white/80 bg-black shadow-xl"
                          />
                        </div>
                        <span className="text-[11px] font-semibold text-white drop-shadow-[0_1px_6px_rgba(0,0,0,0.95)] bg-black/55 backdrop-blur-sm px-2.5 py-1 rounded-lg">
                          BeZzle Pulse AI · HD
                        </span>
                      </div>

                      {/* Subtle Secondary Crest Top-Right */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3 right-3 pulse-celebration-crest"
                      >
                        <img
                          src="/assets/aistudio/logo_dd1cb3d5.png"
                          alt=""
                          className="h-9 sm:h-10 w-auto object-contain rounded-lg bg-white/95 px-1.5 py-0.5 shadow-xl"
                        />
                      </div>

                      {/* Centered Crisp Play Button */}
                      <span className="absolute inset-0 flex items-center justify-center">
                        <span
                          className={`w-16 h-16 sm:w-[70px] sm:h-[70px] rounded-full flex items-center justify-center shadow-[0_0_36px_rgba(0,0,0,0.7)] group-hover:scale-110 transition-transform ${
                            isDanceLead
                              ? 'bg-amber-400 text-[#0A0A04] ring-4 ring-white/30'
                              : 'bg-teal-300 text-[#021714] ring-4 ring-white/30'
                          }`}
                        >
                          <Play className="w-7 h-7 ml-1 fill-current" />
                        </span>
                      </span>

                      <span className="sr-only">Play {item.title}</span>
                    </button>
                  )}
                </div>

                {/* Clean Card Metadata Footer (Zero Pills, High Contrast) */}
                <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between gap-4 border-t border-white/10">
                  <div className="space-y-1.5">
                    <p
                      className={`text-xs font-semibold ${
                        isDanceLead ? 'text-amber-300' : 'text-teal-300'
                      }`}
                    >
                      {item.roleLabel} · {item.channelName}
                    </p>
                    <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-snug">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                      {item.highlightNote}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setInlinePlayingId(isPlaying ? null : item.id)}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap cursor-pointer transition-colors ${
                          isDanceLead
                            ? 'bg-amber-400 hover:bg-amber-300 text-[#0A0A04]'
                            : 'bg-teal-300 hover:bg-teal-200 text-[#021714]'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {isPlaying ? 'Show Cover' : 'Play Here'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setTheaterVideo(item)}
                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Theater
                      </button>
                    </div>

                    <a
                      href={item.youtubeUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-white/80 hover:text-amber-300 transition-colors whitespace-nowrap"
                    >
                      YouTube
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Bottom Celebration Strip: Official Audio Bonus + Quick Actions */}
        <div className="pt-4 border-t border-white/15 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src="/assets/aistudio/logo_neon_pulse.gif"
              alt="BeZzle Pulse AI logo"
              onError={(e) => {
                e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
              }}
              className="w-9 h-9 rounded-full object-cover border border-amber-300/70 shrink-0"
            />
            <div className="min-w-0 text-xs sm:text-sm text-emerald-100/85">
              <span className="font-semibold text-white">Also featured for dancers:</span>{' '}
              <button
                type="button"
                onClick={() => setTheaterVideo(OFFICIAL_AUDIO_BONUS)}
                className="text-amber-300 hover:text-amber-200 underline underline-offset-4 font-semibold cursor-pointer"
              >
                Jah Vinci — “Basic” Official Audio (VEVO)
              </button>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                setFireworksOn(true);
                setBurstCount((c) => c + 1);
                onToast?.('Celebration fireworks launched!');
              }}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0A0A04] text-xs font-bold whitespace-nowrap cursor-pointer transition-colors"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Launch Fireworks
            </button>
            <button
              type="button"
              onClick={() => setFireworksOn((v) => !v)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              {fireworksOn ? 'Pause Sparks' : 'Resume Sparks'}
            </button>
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Spotlight
            </button>
            {onJumpToDanceCrews && (
              <button
                type="button"
                onClick={onJumpToDanceCrews}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-teal-300/40 text-teal-100 text-xs font-semibold whitespace-nowrap cursor-pointer transition-colors"
              >
                All Dance Crews
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Full-HD Theater Lightbox with Pulsing BeZzle Pulse AI Frame */}
      {theaterVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={theaterVideo.title}
          onClick={() => setTheaterVideo(null)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <CelebrationFireworks
            intensity="party"
            active={fireworksOn}
            burstTrigger={burstCount}
            className="absolute inset-0 w-full h-full opacity-90"
          />
          <div
            onClick={(e) => e.stopPropagation()}
            className="modern-shell relative z-10 pulse-card-glow w-full max-w-5xl bg-[#050E0D] overflow-hidden"
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-white/10">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/assets/aistudio/logo_neon_pulse.gif"
                  alt="BeZzle Pulse AI"
                  onError={(e) => {
                    e.currentTarget.src = '/assets/aistudio/logo_dd1cb3d5.png';
                  }}
                  className="w-9 h-9 rounded-full object-cover border border-teal-300 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm sm:text-base font-bold text-white truncate">
                    {theaterVideo.title}
                  </p>
                  <p className="text-xs text-amber-300 truncate">
                    {theaterVideo.roleLabel} · {theaterVideo.channelName} · BeZzle Pulse AI Celebration
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setTheaterVideo(null)}
                aria-label="Close theater player"
                className="w-10 h-10 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="aspect-[16/9] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${theaterVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                title={theaterVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
      </section>
    </div>
  );
}
