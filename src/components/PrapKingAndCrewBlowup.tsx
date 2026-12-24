import { useState } from 'react';
import {
  Crown,
  Disc3,
  ExternalLink,
  Flame,
  Music2,
  Play,
  Share2,
  Sparkles,
  Users,
  Youtube,
  Zap,
} from 'lucide-react';
import type { ArtistPlatformId } from './ArtistPlatformsHub';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const PRAP_KING_JACKET_PIC = '/assets/aistudio/prapking_noother_jacket.jpg';
const PRAP_KING_APPLE_PIC = '/assets/aistudio/prapking_apple_artist.png';
const PRAP_KING_YOUTUBE = 'https://www.youtube.com/@prapkingvevo5612';
const PRAP_KING_APPLE =
  'https://music.apple.com/us/artist/prap-king/1554433333?uo=4';

interface CrewArtistCard {
  id: ArtistPlatformId;
  name: string;
  role: string;
  highlightTrack: string;
  videoId: string;
  channel: string;
  badge: string;
  accent: string;
}

const CREW_LINEUP: CrewArtistCard[] = [
  {
    id: 'prap-king',
    name: 'Prap King',
    role: 'PrapKingVEVO · Drizzy Beatz & Macky XI',
    highlightTrack: 'Spin Time (ft. Money Pallet & Flash Point)',
    videoId: 'QqlSTuMzKRw',
    channel: 'PrapKingVEVO',
    badge: 'Headline',
    accent: 'border-violet-400/60 text-violet-300',
  },
  {
    id: 'howie-d',
    name: 'Howie D',
    role: 'St. Thomas & Kingston Crew Collaborator',
    highlightTrack: 'Di Endz (ft. Dizzle JA)',
    videoId: 'qzH8rwklVSI',
    channel: 'demar harrison',
    badge: 'Crew Star',
    accent: 'border-cyan-400/60 text-cyan-300',
  },
  {
    id: 'money-pallet',
    name: 'Money Pallet',
    role: 'Richest Boss · MoneyPalletVEVO',
    highlightTrack: 'Street Safety (Official Music Video)',
    videoId: '3VCh_R_9vqc',
    channel: 'MoneyPalletVEVO',
    badge: 'Bossman',
    accent: 'border-amber-400/60 text-amber-300',
  },
  {
    id: 'short-ghad',
    name: 'Short Ghad',
    role: 'Team Short Ghad Music · ShortGhadVEVO',
    highlightTrack: 'Reason (Official Music Video)',
    videoId: '73cc7FA7ghc',
    channel: 'ShortGhadVEVO',
    badge: 'Leader',
    accent: 'border-sky-400/60 text-sky-300',
  },
  {
    id: 'vybrant',
    name: 'Vybrant',
    role: 'Team Short Ghad · Holding On w/ Money Pallet',
    highlightTrack: 'Holding On (feat. Money Pallet)',
    videoId: 'eMV15iMJMeI',
    channel: 'Team Short Ghad Music',
    badge: 'Vocalist',
    accent: 'border-fuchsia-400/60 text-fuchsia-300',
  },
  {
    id: 'triple-d-lava-don',
    name: 'Triple D Lava Don',
    role: 'Triple D Lava Dan · Believe in Yourself EP',
    highlightTrack: 'Live Performance EP — Believe in Yourself',
    videoId: 'qNKBRtqvOgM',
    channel: 'Triple D lava dan',
    badge: 'Live EP',
    accent: 'border-orange-400/60 text-orange-300',
  },
];

interface PrapKingAndCrewBlowupProps {
  onOpenArtistPlatform: (id: ArtistPlatformId) => void;
  onTriggerGlobalBlast: () => void;
  onClaimCrewBonus: () => void;
  onToast: (msg: string) => void;
}

export function PrapKingAndCrewBlowup({
  onOpenArtistPlatform,
  onTriggerGlobalBlast,
  onClaimCrewBonus,
  onToast,
}: PrapKingAndCrewBlowupProps) {
  const [selectedHeroPic, setSelectedHeroPic] = useState<'jacket' | 'apple'>(
    'jacket',
  );
  const [activeArtist, setActiveArtist] = useState<CrewArtistCard>(
    CREW_LINEUP[0],
  );
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=prapking-crew-blowup`;
    const result = await sharePulsingLogoLink(
      url,
      'PRAP KING & ST. THOMAS / KINGSTON CREW BLOW-UP! Featuring Prap King, Howie D, Money Pallet, Short Ghad, Vybrant & Triple D Lava Don — watch & stream live on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared Prap King & Crew worldwide blow-up!'
        : 'Prap King & Crew spotlight link copied!',
    );
  };

  return (
    <div
      id="prapking-crew-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Prap King Headline and Howie D, Money Pallet, Short Ghad, Vybrant, and Triple D Lava Don Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-violet-400/80 bg-gradient-to-br from-[#190a29] via-[#12101a] to-[#0a1d24] text-white shadow-[0_24px_70px_-20px_rgba(167,139,250,0.4)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Crown className="w-4 h-4 text-violet-400" />
                Prap King Headline Takeover
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-violet-300">
                6-Artist Worldwide Blow-Up
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Prap King &amp;{' '}
              <span className="text-[#f5c542]">
                The Short Ghad · 300 Crew
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-violet-100/85 leading-relaxed">
              Headlined by <strong className="text-white">Prap King</strong> (`@prapkingvevo5612`) alongside{' '}
              <strong className="text-cyan-300">Howie D</strong>,{' '}
              <strong className="text-amber-300">Money Pallet</strong>,{' '}
              <strong className="text-sky-300">Short Ghad</strong>,{' '}
              <strong className="text-fuchsia-300">Vybrant</strong> &amp;{' '}
              <strong className="text-orange-300">Triple D Lava Don</strong> —
              every official channel, music video, and full artist hub page in one spot.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimCrewBonus();
                } else {
                  onOpenArtistPlatform('prap-king');
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Crew Bonus Claimed!' : 'Claim +30 BP Crew Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast All 6 Worldwide
            </button>
          </div>
        </div>

        {/* Main Grid: Prap King Portrait Headline + Active Video Player */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Prap King Portrait Headline */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="relative rounded-2xl overflow-hidden border-2 border-violet-400/60 bg-black flex-1 min-h-[340px]">
              <img
                src={
                  selectedHeroPic === 'jacket'
                    ? PRAP_KING_JACKET_PIC
                    : PRAP_KING_APPLE_PIC
                }
                alt={
                  selectedHeroPic === 'jacket'
                    ? 'Prap King in dark jacket — Macky XI Records No Other headline artwork'
                    : 'Prap King official Apple Music artist portrait'
                }
                className="w-full h-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 space-y-1">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded bg-violet-400 text-[#140424] text-[10px] font-black uppercase tracking-wider">
                  Headline Portrait · Prap King
                </span>
                <p className="text-xl font-black text-white">
                  Prap King (PrapKingVEVO)
                </p>
                <p className="text-[11px] text-violet-200/90">
                  Macky XI · Drizzy Beatz · LiveWyah Records · St. Thomas &amp; Kingston, JA
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => setSelectedHeroPic('jacket')}
                className={`py-2 px-3 rounded-xl text-[11px] font-black border cursor-pointer transition-colors ${
                  selectedHeroPic === 'jacket'
                    ? 'bg-violet-400 text-[#140424] border-violet-300'
                    : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/15'
                }`}
              >
                Dark Jacket Cover
              </button>
              <button
                type="button"
                onClick={() => setSelectedHeroPic('apple')}
                className={`py-2 px-3 rounded-xl text-[11px] font-black border cursor-pointer transition-colors ${
                  selectedHeroPic === 'apple'
                    ? 'bg-violet-400 text-[#140424] border-violet-300'
                    : 'bg-white/5 hover:bg-white/10 text-slate-200 border-white/15'
                }`}
              >
                Apple Music Photo
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <a
                href={PRAP_KING_YOUTUBE}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                YouTube
              </a>
              <a
                href={PRAP_KING_APPLE}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Music2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                Apple Music
              </a>
              <button
                type="button"
                onClick={() => void handleShare()}
                className="py-2.5 px-2 rounded-xl bg-[#f5c542] text-[#071c14] text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 shrink-0" />
                Share
              </button>
            </div>
          </div>

          {/* Right: Active Crew Video Stage */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            <div className="rounded-2xl bg-black/65 border border-[#f5c542]/45 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                  <Disc3 className="w-4 h-4 text-violet-400" />
                  {activeArtist.name} · {activeArtist.channel}
                </span>
                <button
                  type="button"
                  onClick={() => onOpenArtistPlatform(activeArtist.id)}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-bold text-white cursor-pointer"
                >
                  Open {activeArtist.name} Page
                  <ExternalLink className="w-3 h-3 text-[#f5c542]" />
                </button>
              </div>

              <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
                {isVideoPlaying ? (
                  <iframe
                    key={activeArtist.videoId}
                    src={`https://www.youtube.com/embed/${activeArtist.videoId}?autoplay=1&rel=0`}
                    title={`${activeArtist.name} — ${activeArtist.highlightTrack}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsVideoPlaying(true)}
                    className="group relative w-full h-full block cursor-pointer"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${activeArtist.videoId}/hqdefault.jpg`}
                      alt={`${activeArtist.name} — ${activeArtist.highlightTrack}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                      <span className="w-16 h-16 rounded-full bg-violet-500 text-white flex items-center justify-center shadow-xl">
                        <Play className="w-7 h-7 fill-white ml-0.5" />
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-black text-center max-w-full truncate">
                        Tap to Play · {activeArtist.name} — {activeArtist.highlightTrack}
                      </span>
                    </div>
                  </button>
                )}
              </div>
            </div>

            {/* 6-Artist Crew Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
              {CREW_LINEUP.map((artist) => {
                const isActive = artist.id === activeArtist.id;
                return (
                  <div
                    key={artist.id}
                    className={`rounded-xl border p-3 flex flex-col justify-between gap-2.5 transition-colors ${
                      isActive
                        ? 'border-[#f5c542] bg-[#211530]'
                        : 'border-white/15 bg-black/45 hover:border-white/35'
                    }`}
                  >
                    <div className="space-y-1">
                      <div className="flex items-center justify-between gap-1.5">
                        <span
                          className={`text-[9px] font-black uppercase tracking-wider px-1.5 py-0.5 rounded border ${artist.accent}`}
                        >
                          {artist.badge}
                        </span>
                        <Users className="w-3.5 h-3.5 text-white/40" />
                      </div>
                      <h3 className="text-sm font-black text-white leading-tight">
                        {artist.name}
                      </h3>
                      <p className="text-[10px] text-slate-300 line-clamp-2">
                        {artist.highlightTrack}
                      </p>
                    </div>

                    <div className="grid grid-cols-2 gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          setActiveArtist(artist);
                          setIsVideoPlaying(true);
                        }}
                        className="py-1.5 px-2 rounded-lg bg-violet-500/90 hover:bg-violet-400 text-white text-[10px] font-black flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Play className="w-2.5 h-2.5 fill-white" />
                        Watch
                      </button>
                      <button
                        type="button"
                        onClick={() => onOpenArtistPlatform(artist.id)}
                        className="py-1.5 px-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-[10px] font-bold flex items-center justify-center gap-1 cursor-pointer"
                      >
                        <Sparkles className="w-2.5 h-2.5 text-[#f5c542]" />
                        Hub
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
