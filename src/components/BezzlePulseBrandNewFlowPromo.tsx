import { useRef, useState } from 'react';
import {
  Download,
  ExternalLink,
  Flame,
  Music2,
  Play,
  Share2,
  Sparkles,
  Tv,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const PROMO_POSTER = '/assets/aistudio/bezzlepulse_promo_poster.jpg';

interface PromoTrackItem {
  id: 'brand-new-flow' | 'money-tree';
  badge: string;
  title: string;
  artist: string;
  videoUrl: string;
  downloadName: string;
  appleMusicUrl: string;
  duration: string;
  bpm: string;
  description: string;
  accentClasses: string;
}

const PROMO_TRACKS: PromoTrackItem[] = [
  {
    id: 'brand-new-flow',
    badge: 'Track #1 · Featured Promo',
    title: 'Brand New Flow',
    artist: 'Dizzle JA ft. Bish Meezy',
    videoUrl: '/assets/aistudio/bezzlepulse_brand_new_flow_promo.mp4',
    downloadName: 'BezzlePulse-Brand-New-Flow-DizzleJA-BishMeezy.mp4',
    appleMusicUrl:
      'https://music.apple.com/us/album/brand-new-flow-feat-bish-meezy/1093870385?i=1093870507&uo=4',
    duration: '0:30 HD',
    bpm: '100 BPM',
    description:
      'Vertical 720×1280 promo video showcasing the BezzlePulse hub synced with the official 30-second "Brand New Flow" preview by Dizzle JA & Bish Meezy.',
    accentClasses: 'border-[#f5c542] bg-[#f5c542]/15 text-[#f5c542]',
  },
  {
    id: 'money-tree',
    badge: 'Track #2 · Money Tree Edition',
    title: 'Money Tree',
    artist: 'Dizzle JA & Bish Meezy',
    videoUrl: '/assets/aistudio/bezzlepulse_money_tree_promo.mp4',
    downloadName: 'BezzlePulse-Money-Tree-DizzleJA-BishMeezy.mp4',
    appleMusicUrl:
      'https://music.apple.com/us/album/money-tree/1518682893?i=1518682895&uo=4',
    duration: '0:30 HD',
    bpm: '99 BPM',
    description:
      'Vertical 720×1280 promo video showcasing the BezzlePulse Holiday 2X Scroll & Earn experience synced with the official 30-second "Money Tree" preview by Bish Meezy & Dizzle JA.',
    accentClasses: 'border-emerald-400 bg-emerald-500/15 text-emerald-300',
  },
];

interface BezzlePulseBrandNewFlowPromoProps {
  onOpenViralHub: () => void;
  onOpenArtistPage: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimPromoBonus: () => void;
  onToast: (msg: string) => void;
}

export function BezzlePulseBrandNewFlowPromo({
  onOpenViralHub,
  onOpenArtistPage,
  onTriggerGlobalBlast,
  onClaimPromoBonus,
  onToast,
}: BezzlePulseBrandNewFlowPromoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [selectedId, setSelectedId] = useState<'brand-new-flow' | 'money-tree'>(
    'brand-new-flow',
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const activeTrack =
    PROMO_TRACKS.find((t) => t.id === selectedId) ?? PROMO_TRACKS[0];

  const handleSelectTrack = (trackId: 'brand-new-flow' | 'money-tree') => {
    setSelectedId(trackId);
    setIsPlaying(false);
    const el = videoRef.current;
    if (el) {
      el.pause();
      el.currentTime = 0;
      el.load();
    }
  };

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {
        onToast('Tap play inside the video player to watch with sound.');
      });
    } else {
      el.pause();
    }
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=${activeTrack.id}-promo`;
    const result = await sharePulsingLogoLink(
      url,
      `Watch the official BezzlePulse promo video soundtracked by ${activeTrack.artist} — "${activeTrack.title}"! Dual HD reels featuring Brand New Flow & Money Tree live now.`,
    );
    onToast(
      result === 'shared'
        ? `Shared "${activeTrack.title}" BezzlePulse promo video!`
        : `"${activeTrack.title}" promo link copied!`,
    );
  };

  return (
    <div
      id="bezzlepulse-brand-new-flow-promo"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="BezzlePulse Official Promo Videos featuring Brand New Flow and Money Tree by Dizzle JA and Bish Meezy"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#071f17] via-[#0d141c] to-[#261606] text-white shadow-[0_24px_70px_-20px_rgba(245,197,66,0.4)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Music2 className="w-4 h-4 text-emerald-400" />
                Official BezzlePulse Promo Reels
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">
                Dizzle JA &amp; Bish Meezy
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Brand New Flow &amp;{' '}
              <span className="text-[#f5c542]">Money Tree</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              Dual 30-second vertical HD promo videos built directly from the BezzlePulse app screen — switch between{' '}
              <strong className="text-white">Brand New Flow</strong> and{' '}
              <strong className="text-emerald-300">Money Tree</strong> by{' '}
              <strong className="text-[#f5c542]">Dizzle JA &amp; Bish Meezy</strong>, download the MP4s to share anywhere, or open the full tracks on Apple Music.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimPromoBonus();
                } else {
                  onOpenArtistPage();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed
                ? 'Promo Bonus Claimed!'
                : 'Claim +30 BP Promo Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Worldwide
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Vertical HD Video Player */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4 rounded-2xl bg-black/65 border border-[#f5c542]/45 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                {activeTrack.title} · {activeTrack.duration}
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
                key={activeTrack.id}
                ref={videoRef}
                src={activeTrack.videoUrl}
                poster={PROMO_POSTER}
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
              <span className="text-amber-100/90 font-semibold truncate">
                {isPlaying
                  ? `Now Playing · ${activeTrack.title}`
                  : `Preview Ready · ${activeTrack.artist}`}
              </span>
              <button
                type="button"
                onClick={handleTogglePlay}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                {isPlaying ? 'Pause Promo' : 'Play Promo'}
              </button>
            </div>
          </div>

          {/* Right: Dual Soundtrack Switcher + Download & Apple Music Links */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {PROMO_TRACKS.map((track) => {
                const isActive = track.id === activeTrack.id;
                return (
                  <div
                    key={track.id}
                    className={`rounded-2xl border p-4 sm:p-5 flex flex-col justify-between gap-4 transition-colors ${
                      isActive
                        ? 'border-[#f5c542] bg-[#142019]'
                        : 'border-white/15 bg-black/45 hover:border-white/35'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded border ${track.accentClasses}`}
                        >
                          {track.badge}
                        </span>
                        <span className="text-[11px] font-bold text-slate-300">
                          {track.bpm}
                        </span>
                      </div>
                      <h3 className="text-xl font-black text-white leading-tight">
                        {track.title}
                      </h3>
                      <p className="text-xs font-bold text-amber-200">
                        {track.artist}
                      </p>
                      <p className="text-xs text-slate-300 leading-relaxed">
                        {track.description}
                      </p>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="button"
                        onClick={() => handleSelectTrack(track.id)}
                        className={`w-full py-2.5 px-3 rounded-xl text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                          isActive
                            ? 'bg-[#f5c542] text-[#071c14]'
                            : 'bg-white/10 hover:bg-white/20 text-white'
                        }`}
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        {isActive ? 'Loaded in Player' : `Watch "${track.title}"`}
                      </button>

                      <div className="grid grid-cols-2 gap-2">
                        <a
                          href={track.videoUrl}
                          download={track.downloadName}
                          onClick={() =>
                            onToast(`Downloading "${track.title}" MP4 promo...`)
                          }
                          className="py-2 px-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
                        >
                          <Download className="w-3.5 h-3.5 shrink-0" />
                          Save MP4
                        </a>
                        <a
                          href={track.appleMusicUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-2 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-bold flex items-center justify-center gap-1 whitespace-nowrap"
                        >
                          <ExternalLink className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                          Full Song
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Bottom Summary & Action Strip */}
            <div className="rounded-2xl bg-[#10181d] border border-[#f5c542]/40 p-5 space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center border-b border-white/10 pb-3">
                <div>
                  <p className="text-xs font-black text-[#f5c542]">720×1280</p>
                  <p className="text-[10px] text-slate-300">Vertical HD</p>
                </div>
                <div>
                  <p className="text-xs font-black text-emerald-300">2 Tracks</p>
                  <p className="text-[10px] text-slate-300">Official Previews</p>
                </div>
                <div>
                  <p className="text-xs font-black text-amber-300">+30 BP</p>
                  <p className="text-[10px] text-slate-300">Promo Bonus</p>
                </div>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed">
                Both reels embed the official 30-second soundtrack previews straight from Apple Music. Tap <strong className="text-white">Save MP4</strong> on either track to download and post to TikTok, Reels, WhatsApp Status, or YouTube Shorts, or tap <strong className="text-[#f5c542]">Full Song</strong> to stream the complete release.
              </p>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={onOpenArtistPage}
                  className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-[11px] font-black cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Music2 className="w-3.5 h-3.5 shrink-0" />
                  Bish Meezy Hub
                </button>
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
                  onClick={() => void handleShare()}
                  className="col-span-2 sm:col-span-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-bold cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  Share Active
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
