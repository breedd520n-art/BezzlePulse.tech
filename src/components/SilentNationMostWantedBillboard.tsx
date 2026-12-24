import { useState } from 'react';
import {
  ArrowUpRight,
  Disc3,
  ExternalLink,
  Flame,
  Globe,
  Headphones,
  Music2,
  Pause,
  Play,
  Radio,
  Share2,
  Sparkles,
  Tv,
  Volume2,
  Zap,
} from 'lucide-react';
import type { SoundtrackItem } from '../types';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface SilentNationMostWantedBillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack?: (track: SoundtrackItem) => void;
  onTriggerGlobalBlast?: () => void;
  onOpenTv?: (category?: any, videoId?: string) => void;
  tracks?: SoundtrackItem[];
  activeTrackId?: string | null;
  isTrackPlaying?: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val: number) => void;
}

const VIDEO_ID = 'S2j24mPvULc';
const YOUTUBE_URL = 'https://youtu.be/S2j24mPvULc';
const STORAGE_KEY_BLASTS = 'bezzlepulse_blast_silent_nation_count';

const FEATURED_ARTISTS = [
  { name: 'Kiprich', role: 'Dancehall Legend & Hitmaker', badge: '👑 Icon' },
  { name: 'QQ', role: 'Global Party & Energy Hitmaker', badge: '⚡ High Energy' },
  { name: 'Razor B', role: 'International Wine & Dance Specialist', badge: '🔥 Party Anthem' },
  { name: 'Delomar', role: 'RDX Flagship Heavyweight', badge: '🔊 Sound Force' },
  { name: 'Technical', role: 'Silent Nation Raw Lyricist', badge: '🎤 Lyricist' },
  { name: 'Dream-Sound Media', role: 'Worldwide Distribution Network', badge: '🌐 Publisher' },
];

export function SilentNationMostWantedBillboard({
  onToast,
  onPlayTrack,
  onTriggerGlobalBlast,
  onOpenTv,
  tracks = [],
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: SilentNationMostWantedBillboardProps) {
  const [isPlayingInline, setIsPlayingInline] = useState(false);
  const [blastsCount, setBlastsCount] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY_BLASTS);
      return saved ? Number(saved) : 58420;
    } catch {
      return 58420;
    }
  });

  const matchingTrack = tracks.find(
    (t) => t.id === 'silent-nation-most-wanted' || t.listenUrl?.includes(VIDEO_ID)
  ) || {
    id: 'silent-nation-most-wanted',
    artist: 'Technical, Kiprich, QQ, Razor B, Delomar & More',
    title: 'Silent Nation JA - Most Wanted',
    parishOrCity: 'Kingston, Jamaica · Silent Nation JA / Dream-Sound Media',
    genre: 'Hardcore Dancehall & Sound System Energy',
    musicCategory: 'dancehall' as const,
    bpm: 105,
    riddimStyle: 'dancehall_bounce' as const,
    featuredSpot: true,
    pairedEnvironment: 'both' as const,
    vibeNote:
      'Official Silent Nation JA "Most Wanted" dancehall showcase featuring Kiprich, QQ, Razor B, Delomar, Technical & dancehall heavyweight line-up premiering with Dream-Sound Media — blowing up globally!',
    listenUrl: YOUTUBE_URL,
    artworkUrl: `https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`,
  };

  const isAudioPlaying = activeTrackId === matchingTrack.id && isTrackPlaying;

  const handleBlowUpWorldwide = () => {
    const nextCount = blastsCount + 1;
    setBlastsCount(nextCount);
    try {
      localStorage.setItem(STORAGE_KEY_BLASTS, String(nextCount));
    } catch {
      // ignore
    }

    onTrackAnalytics?.('blowup_silent_nation_most_wanted', 'Blow Up Silent Nation JA Most Wanted Worldwide', 1);
    onToast?.(
      '🚀 BLOWN UP WORLDWIDE! "Silent Nation JA - Most Wanted" blasted across BezzlePulse, OG Radio, TV & Global Billboard network!'
    );
    onTriggerGlobalBlast?.();
  };

  const handleToggleAudio = () => {
    if (onPlayTrack) {
      onPlayTrack(matchingTrack);
    }
    onTrackAnalytics?.('play_audio_silent_nation', 'Play Audio Silent Nation Most Wanted', 1);
  };

  const handleOpenInTv = () => {
    if (onOpenTv) {
      onOpenTv('music_video', VIDEO_ID);
    } else {
      window.open(YOUTUBE_URL, '_blank', 'noopener,noreferrer');
    }
    onTrackAnalytics?.('open_tv_silent_nation', 'Open TV Silent Nation Most Wanted', 1);
  };

  return (
    <div id="silent-nation-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Silent Nation JA Most Wanted Viral Billboard"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-amber-400 bg-gradient-to-br from-[#1c0800] via-[#2c0e00] to-[#0a0f0d] text-white p-6 sm:p-10 shadow-[0_24px_90px_-20px_rgba(245,158,11,0.6)]"
      >
        {/* Glow ambient effects */}
        <div className="pointer-events-none absolute -top-24 -left-24 w-96 h-96 rounded-full bg-amber-500/25 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-red-600/20 blur-3xl" />

        <div className="relative z-10 space-y-6">
          {/* Top Header & Badges */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-amber-400/20 pb-4">
            <div className="flex items-center gap-2">
              <span className="flex h-3 w-3 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
              </span>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 text-xs font-black uppercase tracking-wider">
                WORLD PREMIERE · VIRAL BILLBOARD SPOTLIGHT
              </span>
              <span className="px-2.5 py-1 rounded-full bg-red-500/20 border border-red-500/30 text-red-300 text-[11px] font-bold">
                🔥 DREAM-SOUND MEDIA
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-mono text-amber-200/80">
              <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
              <span>Global Blasts: </span>
              <strong className="text-white text-sm font-black">
                {blastsCount.toLocaleString()}
              </strong>
            </div>
          </div>

          {/* Main Showcase Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Column: Video Embed & HD Player */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border-2 border-amber-400/60 bg-black shadow-2xl">
                {isPlayingInline ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${VIDEO_ID}?autoplay=1&enablejsapi=1&rel=0&playsinline=1`}
                    title="Silent Nation JA - Most Wanted Official Video"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <div className="group relative w-full h-full cursor-pointer" onClick={() => setIsPlayingInline(true)}>
                    <HighResYtImage
                      src={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                      alt="Silent Nation JA - Most Wanted"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />

                    {/* Centered Play Pulse Button */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <button
                        type="button"
                        aria-label="Play Silent Nation JA Most Wanted video"
                        className="relative flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-amber-500 to-red-500 text-black shadow-[0_0_50px_rgba(245,158,11,0.8)] group-hover:scale-110 transition-transform cursor-pointer"
                      >
                        <Play className="w-9 h-9 fill-current ml-1 text-black" />
                      </button>
                    </div>

                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-xs text-white/90">
                      <span className="font-bold flex items-center gap-1.5 bg-black/60 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
                        <Flame className="w-3.5 h-3.5 text-amber-400" /> Click to Play HD Video
                      </span>
                      <span className="font-mono text-white/70 bg-black/60 px-2.5 py-1 rounded-full">
                        1080p HD · Most Wanted Riddim
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Media Controls Bar */}
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={handleToggleAudio}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs transition-all cursor-pointer ${
                    isAudioPlaying
                      ? 'bg-amber-400 text-black shadow-lg shadow-amber-400/30'
                      : 'bg-white/10 hover:bg-white/15 text-white border border-white/20'
                  }`}
                >
                  {isAudioPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-current" />
                      <span>Pause Audio Track</span>
                    </>
                  ) : (
                    <>
                      <Headphones className="w-4 h-4 text-amber-400" />
                      <span>Play in Persistent Audio Player</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleOpenInTv}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white border border-white/20 font-bold text-xs transition-all cursor-pointer"
                >
                  <Tv className="w-4 h-4 text-emerald-400" />
                  <span>Launch in TV Mode</span>
                </button>

                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-red-600/20 hover:bg-red-600/30 text-red-300 border border-red-500/30 font-bold text-xs transition-all"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Watch on YouTube</span>
                </a>
              </div>
            </div>

            {/* Right Column: Title, Artists & Massive BLOW UP Button */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-6">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-400">
                  <Flame className="w-4 h-4" />
                  <span>DANCEHALL ALL-STAR ANTHEM</span>
                </div>

                <h3 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
                  Silent Nation JA — Most Wanted 🔥
                </h3>

                <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
                  The explosive <strong>Most Wanted</strong> jugglin’ project produced by{' '}
                  <span className="text-amber-300 font-bold">Silent Nation JA</span> and premiered globally by{' '}
                  <span className="text-red-400 font-bold">Dream-Sound Media</span>. Featuring hardcore lyrical heavyweights uniting Jamaica's premier dancehall titans.
                </p>
              </div>

              {/* Artist Roster Cards */}
              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-white/60">
                  All-Star Lineup Featured in Video:
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {FEATURED_ARTISTS.map((artist) => (
                    <div
                      key={artist.name}
                      className="rounded-xl bg-white/5 border border-white/10 p-2.5 hover:border-amber-400/40 transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="font-black text-xs text-white">{artist.name}</span>
                        <span className="text-[10px] text-amber-300 font-bold">{artist.badge}</span>
                      </div>
                      <p className="text-[10px] text-white/60 mt-0.5 truncate">{artist.role}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* MASSIVE "BLOW UP" VIRAL BLAST BUTTON */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleBlowUpWorldwide}
                  className="w-full relative group overflow-hidden rounded-2xl p-4 bg-gradient-to-r from-amber-400 via-amber-300 to-red-500 hover:from-amber-300 hover:to-red-400 text-black font-black shadow-[0_0_40px_rgba(245,158,11,0.6)] hover:shadow-[0_0_60px_rgba(245,158,11,0.9)] transition-all transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  <div className="relative z-10 flex items-center justify-center gap-3">
                    <Flame className="w-6 h-6 fill-current text-red-950 animate-bounce" />
                    <span className="text-base sm:text-lg tracking-wider uppercase font-black">
                      💥 BLOW UP WORLDWIDE
                    </span>
                    <Sparkles className="w-6 h-6 fill-current text-amber-900 animate-pulse" />
                  </div>
                  <div className="text-center text-[10px] font-bold text-black/80 mt-1 uppercase tracking-widest">
                    Blast to BezzlePulse Network · OG Radio · TV & Socials
                  </div>
                </button>
              </div>

              {/* Universal Share Bar for S2j24mPvULc */}
              <div className="pt-2 border-t border-white/10">
                <p className="text-[11px] font-bold text-white/60 mb-2">Share Video &amp; Earn Data Rewards:</p>
                <UniversalShareBar
                  title="Silent Nation JA - Most Wanted 🔥 Technical, Kiprich, QQ, Razor B, Delomar n More"
                  url={YOUTUBE_URL}
                  text="Watch Silent Nation JA - Most Wanted featuring Kiprich, QQ, Razor B, Delomar, Technical on BezzlePulse!"
                  imageUrl={`https://i.ytimg.com/vi/${VIDEO_ID}/maxresdefault.jpg`}
                  targetId="silent-nation-most-wanted"
                  variant="dark"
                  onToast={onToast}
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
