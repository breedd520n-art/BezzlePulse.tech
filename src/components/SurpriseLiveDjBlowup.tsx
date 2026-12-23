import { useRef, useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Flame,
  Gift,
  Headphones,
  Play,
  Radio,
  Share2,
  Sparkles,
  Tv,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const SURPRISE_DJ_VIDEO = '/assets/aistudio/VID-20261223-WA0036_f73e16bc.mp4';
const SURPRISE_DJ_POSTER = '/assets/aistudio/surprise_dj_poster.jpg';
const SURPRISE_DJ_DECKS = '/assets/aistudio/surprise_dj_decks.jpg';
const EDGE_105_LIVE_URL = 'https://edge105.com/';

interface SurpriseLiveDjBlowupProps {
  onOpenViralHub: () => void;
  onOpenAdPopup: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimSurpriseBonus: () => void;
  onToast: (msg: string) => void;
}

export function SurpriseLiveDjBlowup({
  onOpenViralHub,
  onOpenAdPopup,
  onTriggerGlobalBlast,
  onClaimSurpriseBonus,
  onToast,
}: SurpriseLiveDjBlowupProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);
  const [activePoster, setActivePoster] = useState<string>(SURPRISE_DJ_POSTER);

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {
        onToast('Tap play inside the video player to start the live studio clip.');
      });
    } else {
      el.pause();
    }
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=surprise-live-dj-edge105`;
    const result = await sharePulsingLogoLink(
      url,
      'SURPRISE SUPERSTAR TAKEOVER! Catch this live studio session straight from The Edge 105 FM studio (Kingston, Jamaica) now featured worldwide on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared the Surprise Live DJ Superstar Takeover!'
        : 'Surprise Live DJ spotlight link copied!',
    );
  };

  return (
    <div
      id="surprise-live-dj-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Surprise Live DJ Superstar Takeover from The Edge 105 FM Studio"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#3b0a12] via-[#130a18] to-[#061f16] text-white shadow-[0_24px_70px_-20px_rgba(245,197,66,0.45)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Top Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Radio className="w-4 h-4 text-rose-400" />
                Surprise Live Studio Takeover
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-rose-300">The Edge 105 FM Studio · Kingston, JA</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Give Him His Flowers —{' '}
              <span className="text-[#f5c542]">Superstar Live Blow-Up!</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              Spotted live behind the Pioneer decks in The Edge 105 FM studio — pure smiles, red-room energy, and smooth dancehall/R&amp;B blends. Now blown up across our front page, Holiday Pop-Up, breaking news ticker, and Viral Videos Hub.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimSurpriseBonus();
                } else {
                  onOpenAdPopup();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Surprise Bonus Claimed!' : 'Claim +30 BP Surprise Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Him Worldwide
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Vertical-Friendly HD Stage Player */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 rounded-2xl bg-black/60 border border-[#f5c542]/45 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                <Disc3 className="w-4 h-4 text-rose-400" />
                Live Studio Reel · 1:13 HD
              </span>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white cursor-pointer"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-rose-300" />
                      Muted
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-emerald-300" />
                      Sound On
                    </>
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer hover:brightness-105"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share
                </button>
              </div>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black border border-white/15 flex items-center justify-center max-h-[540px]">
              <video
                ref={videoRef}
                src={SURPRISE_DJ_VIDEO}
                poster={activePoster}
                controls
                preload="metadata"
                loop
                muted={isMuted}
                playsInline
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                className="w-full max-h-[540px] object-contain bg-black"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="text-amber-100/90 font-semibold">
                {isPlaying ? 'Now Playing · Live Studio Session' : 'Tap Play for Full Live Audio & Video'}
              </span>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-[11px] font-black cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                {isPlaying ? 'Pause Reel' : 'Play Studio Reel'}
              </button>
            </div>
          </div>

          {/* Right Column: Studio Frames + Edge 105 FM Live Info + Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            {/* Dual Studio Photo Snapshots */}
            <div className="grid grid-cols-2 gap-3">
              {[
                {
                  src: SURPRISE_DJ_POSTER,
                  label: 'Celebration Moment',
                  sub: 'Red Room · Edge 105 Rack',
                },
                {
                  src: SURPRISE_DJ_DECKS,
                  label: 'On The Decks',
                  sub: 'Pioneer DJ Controller Set',
                },
              ].map((shot) => {
                const isSelected = activePoster === shot.src;
                return (
                  <button
                    key={shot.src}
                    type="button"
                    onClick={() => setActivePoster(shot.src)}
                    className={`group text-left rounded-2xl overflow-hidden border transition-colors cursor-pointer flex flex-col ${
                      isSelected
                        ? 'border-[#f5c542] bg-[#2a0f18]'
                        : 'border-white/15 bg-black/45 hover:border-white/35'
                    }`}
                  >
                    <div className="relative aspect-[4/5] bg-black overflow-hidden">
                      <img
                        src={shot.src}
                        alt={shot.label}
                        className="w-full h-full object-cover object-top"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded bg-[#f5c542] text-[#071c14] text-[10px] font-black">
                        {shot.label}
                      </span>
                    </div>
                    <div className="p-2.5">
                      <p className="text-[11px] font-bold text-amber-100/90 truncate">
                        {shot.sub}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Station & Blow-Up Details Card */}
            <div className="rounded-2xl bg-[#10181d] border border-[#f5c542]/45 p-5 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase tracking-wider text-[#f5c542] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Live Studio Match Confirmed
                  </p>
                  <h3 className="text-lg font-black text-white">
                    The Edge 105 FM — Kingston, Jamaica
                  </h3>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    Filmed inside the iconic red broadcast room with the <strong className="text-white">EDGE</strong> equipment rack visible behind the decks. Featured across BezzlePulse as our surprise Superstar DJ spotlight.
                  </p>
                </div>
                <Headphones className="w-6 h-6 text-rose-400 shrink-0" />
              </div>

              <div className="grid grid-cols-3 gap-2 text-center border-y border-white/10 py-3">
                <div>
                  <p className="text-xs font-black text-[#f5c542]">105.1 / 105.3</p>
                  <p className="text-[10px] text-slate-300">FM Jamaica</p>
                </div>
                <div>
                  <p className="text-xs font-black text-emerald-300">4 Places</p>
                  <p className="text-[10px] text-slate-300">Site Takeover</p>
                </div>
                <div>
                  <p className="text-xs font-black text-rose-300">+30 BP</p>
                  <p className="text-[10px] text-slate-300">Fan Bonus</p>
                </div>
              </div>

              <a
                href={EDGE_105_LIVE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-[#e11d48] via-[#be123c] to-[#f59e0b] hover:brightness-110 text-white text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Radio className="w-4 h-4 shrink-0" />
                <span>Listen Live on The Edge 105 FM (edge105.com)</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={onOpenViralHub}
                  className="py-2.5 px-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Tv className="w-3.5 h-3.5 shrink-0" />
                  Viral Videos
                </button>
                <button
                  type="button"
                  onClick={onOpenAdPopup}
                  className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-[11px] font-black cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Gift className="w-3.5 h-3.5 shrink-0" />
                  Pop-Up +25
                </button>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="col-span-2 sm:col-span-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-bold cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  Send Surprise
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
