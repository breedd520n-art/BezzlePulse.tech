import { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  Bell,
  BellRing,
  Check,
  Disc3,
  Flame,
  Gift,
  Globe,
  Headphones,
  Music2,
  Play,
  Radio,
  RefreshCw,
  Share2,
  Sparkles,
  Volume2,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import type { SoundtrackItem } from '../types';

interface OgChristmasHorizonHubProps {
  onToast?: (msg: string) => void;
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onToggleTrack: (track: SoundtrackItem) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
  onTriggerGlobalBlast?: () => void;
  onClaimHolidayScrollBp?: () => void;
  onOpenAdPopup?: () => void;
  onOpenNotifications?: () => void;
}

const ORIZEN_CHRISTMAS_TRACKS = [
  {
    id: 'orizen-og-christmas-2026-mix',
    artist: 'Orize’n Global & OG Radio Sound System',
    title: 'OG Christmas 2026 (Global Caribbean Holiday Anthem)',
    parishOrCity: 'Kingston, Jamaica · Orize’n Global',
    genre: 'Festive Reggae & Dancehall Christmas · OG Radio',
    musicCategory: 'reggae' as const,
    bpm: 96,
    riddimStyle: 'one_drop_roots' as const,
    featuredSpot: true,
    pairedEnvironment: 'both' as const,
    vibeNote: 'Official OG Christmas 2026 holiday special broadcasted live from Orize’n Global & OG Radio worldwide.',
    listenUrl: 'https://www.youtube.com/results?search_query=Reggae+Christmas+Dancehall+Mix+2026',
  },
  {
    id: 'orizen-neura-caribbean-snow',
    artist: 'Neura AI x Trapaneur (Orize’n Global)',
    title: 'Christmas in Kingston (Neura AI & Orize’n Global Dub)',
    parishOrCity: 'Kingston, Jamaica',
    genre: 'Orize’n Global AI Holiday Remix',
    musicCategory: 'dancehall' as const,
    bpm: 102,
    riddimStyle: 'bashment_pulse' as const,
    featuredSpot: true,
    pairedEnvironment: 'both' as const,
    vibeNote: 'Produced by Orize’n Global and narrated by Neura AI for the global holiday season.',
    listenUrl: 'https://www.youtube.com/watch?v=6ejSatN-X1I',
  },
  {
    id: 'orizen-silent-night-bashment',
    artist: 'DJ Fresh Air x Orize’n Global Sounds',
    title: 'Silent Night (Orize’n Global Bashment Sound System Dub)',
    parishOrCity: 'Kingston Sound Clash Arena',
    genre: 'Festive Sound Clash Dubplate · Orize’n Global',
    musicCategory: 'dancehall' as const,
    bpm: 105,
    riddimStyle: 'bashment_pulse' as const,
    featuredSpot: true,
    pairedEnvironment: 'urban' as const,
    vibeNote: 'Heavy 808 bass dubplate of Silent Night tailored for Kingston holiday street dances.',
    listenUrl: 'https://www.youtube.com/results?search_query=Silent+Night+Dancehall+Dubplate',
  },
];

export function OgChristmasHorizonHub({
  onToast,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onToggleTrack,
  onTrackAnalytics,
  onTriggerGlobalBlast,
  onClaimHolidayScrollBp,
  onOpenAdPopup,
  onOpenNotifications,
}: OgChristmasHorizonHubProps) {
  const [isBlastingAlgorithm, setIsBlastingAlgorithm] = useState<boolean>(false);
  const [blastProgress, setBlastProgress] = useState<number>(0);
  const [blastStats, setBlastStats] = useState<{
    regions: number;
    impressions: number;
    velocity: string;
  } | null>(null);

  const holidayTracks = tracks.filter(
    (t) =>
      t.id.includes('orizen') ||
      t.title.toLowerCase().includes('christmas') ||
      t.genre.toLowerCase().includes('festive') ||
      t.genre.toLowerCase().includes('holiday'),
  );

  const displayTracks = holidayTracks.length > 0 ? holidayTracks : ORIZEN_CHRISTMAS_TRACKS;

  const handleGlobalAlgorithmBlast = () => {
    if (onTriggerGlobalBlast) {
      onTriggerGlobalBlast();
      return;
    }
    if (isBlastingAlgorithm) return;
    setIsBlastingAlgorithm(true);
    setBlastProgress(12);
    setBlastStats(null);
    onToast?.('🚀 Initializing Global Algorithm Blast across Orize’n Global & BezzlePulse...');

    let current = 12;
    const interval = setInterval(() => {
      current += Math.floor(Math.random() * 22) + 15;
      if (current >= 100) {
        current = 100;
        clearInterval(interval);
        setIsBlastingAlgorithm(false);
        setBlastStats({
          regions: 194,
          impressions: 4850000,
          velocity: '99.98% Viral Resonance',
        });
        onToast?.('🌟 SUCCESS! Global Algorithm Blast successfully reached 4.85M screens worldwide!');
        onTrackAnalytics?.('global_algorithm_blast', 'Global Algorithm Blast · Orize’n Global', 4850000);
      }
      setBlastProgress(current);
    }, 380);
  };

  return (
    <div id="og-christmas-horizon-hub" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Orize'n Global & OG Christmas 2026 Vibration Hub"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-red-500/40 bg-gradient-to-br from-[#061816] via-[#102422] to-[#040D12] text-white shadow-[0_32px_80px_-24px_rgba(239,68,68,0.35)]"
      >
        {/* Festive Holiday & Tropical Glows */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-red-500/15 blur-3xl animate-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative z-10 p-6 sm:p-9 lg:p-11 space-y-8">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/12 pb-6">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-3 text-xs font-semibold text-emerald-300">
                <OrizenGlobalLogo size="sm" jointLabel="OG Christmas 2026" />
                <span className="inline-flex items-center gap-2">
                  <Radio className="w-4 h-4 text-red-400 shrink-0 animate-bounce" />
                  <span className="text-red-400 uppercase tracking-widest font-extrabold">
                    Orize’n Global · The Christmas Vibration
                  </span>
                </span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight text-balance">
                OG Radio &amp; Holiday Sound Station
              </h2>

              <p className="text-sm sm:text-base text-emerald-100/85 max-w-2xl leading-relaxed">
                Experience the full Christmas vibration from the Orize’n Global interface. OG Christmas 2026 Anthems, festive dubplates, and round-the-clock Caribbean holiday sound system streams.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onClaimHolidayScrollBp && (
                <button
                  type="button"
                  onClick={onClaimHolidayScrollBp}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-[#1db954] hover:brightness-110 text-white font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-4 h-4 fill-white" />
                  Holiday 2X +20 BP
                </button>
              )}
              {onOpenAdPopup && (
                <button
                  type="button"
                  onClick={onOpenAdPopup}
                  className="inline-flex items-center gap-1.5 px-4 py-3 rounded-2xl bg-[#f5c542] hover:brightness-105 text-[#071c14] font-black text-xs sm:text-sm shadow-md transition-all cursor-pointer whitespace-nowrap"
                >
                  <Gift className="w-4 h-4" />
                  Holiday Pop-Up
                </button>
              )}
              {onOpenNotifications && (
                <button
                  type="button"
                  onClick={onOpenNotifications}
                  className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold text-xs sm:text-sm transition-all cursor-pointer whitespace-nowrap"
                >
                  <Bell className="w-4 h-4 text-[#f5c542]" />
                  Alerts
                </button>
              )}
              <button
                type="button"
                onClick={handleGlobalAlgorithmBlast}
                disabled={isBlastingAlgorithm}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 hover:brightness-110 text-white font-black text-xs sm:text-sm shadow-[0_0_28px_rgba(239,68,68,0.55)] transition-all cursor-pointer whitespace-nowrap disabled:opacity-70"
              >
                <Zap className={`w-4 h-4 text-amber-200 ${isBlastingAlgorithm ? 'animate-spin' : ''}`} />
                {isBlastingAlgorithm ? `Blasting Algorithm (${blastProgress}%)...` : 'Blast Global Algorithm'}
              </button>
            </div>
          </div>

          {/* Algorithm Blast Progress & Stats Banner */}
          {isBlastingAlgorithm && (
            <div className="p-4 sm:p-5 rounded-2xl bg-red-950/70 border border-red-500/60 space-y-3">
              <div className="flex items-center justify-between text-xs text-red-200 font-bold">
                <span className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-red-400 animate-pulse" />
                  Broadcasting Orize’n Global across worldwide algorithms...
                </span>
                <span className="font-mono">{blastProgress}%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-black/50 overflow-hidden border border-red-400/40">
                <div
                  className="h-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 transition-all duration-300"
                  style={{ width: `${blastProgress}%` }}
                />
              </div>
            </div>
          )}

          {blastStats && !isBlastingAlgorithm && (
            <div className="p-4 sm:p-6 rounded-2xl bg-gradient-to-r from-emerald-950/80 via-teal-950/80 to-[#072521] border border-emerald-400/50 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-300 uppercase tracking-wide">
                  <Globe className="w-4 h-4 text-emerald-400" />
                  Global Algorithm Blast Successful!
                </div>
                <p className="text-sm sm:text-base font-bold text-white">
                  Orize’n Global is now trending live on screens across {blastStats.regions} countries worldwide.
                </p>
              </div>
              <div className="flex items-center gap-4 text-xs font-mono tabular-nums bg-black/40 px-4 py-3 rounded-xl border border-emerald-500/30">
                <div>
                  <span className="text-white/60 block">Impressions</span>
                  <span className="text-emerald-400 font-bold text-sm">
                    {(blastStats.impressions / 1000000).toFixed(2)}M
                  </span>
                </div>
                <span className="text-white/20">|</span>
                <div>
                  <span className="text-white/60 block">Velocity</span>
                  <span className="text-amber-300 font-bold text-sm">
                    {blastStats.velocity}
                  </span>
                </div>
              </div>
            </div>
          )}

          {/* Orize'n Global Christmas Track Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-xl sm:text-2xl font-bold text-white flex items-center gap-2">
                <Headphones className="w-5 h-5 text-red-400" />
                OG Christmas 2026 &amp; Orize’n Global Radio Playlist
              </h3>
              <span className="text-xs font-mono text-emerald-300/80">
                {displayTracks.length} Holiday Tracks Streaming
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {displayTracks.map((track) => {
                const playing = activeTrackId === track.id && isTrackPlaying;
                return (
                  <div
                    key={track.id}
                    className={`rounded-2xl border p-5 transition-all flex flex-col justify-between gap-4 ${
                      playing
                        ? 'bg-gradient-to-br from-red-950/80 via-[#0C2420] to-[#041412] border-red-500 text-white shadow-xl scale-[1.01]'
                        : 'bg-black/40 hover:bg-black/60 border-white/12 text-white/90'
                    }`}
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-500/20 border border-red-500/40 text-[10px] font-black uppercase tracking-wider text-red-300">
                          🎄 OG Christmas 2026
                        </span>
                        <span className="text-xs font-mono text-emerald-300">
                          {track.bpm} BPM
                        </span>
                      </div>

                      <h4 className="font-display text-lg font-bold text-white leading-snug">
                        {track.title}
                      </h4>
                      <p className="text-xs text-emerald-200/80 font-medium">
                        {track.artist}
                      </p>
                      <p className="text-xs text-white/70 line-clamp-2 leading-relaxed">
                        {track.vibeNote}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-3 border-t border-white/10">
                      <span className="text-[11px] font-mono text-white/60 truncate">
                        {track.parishOrCity}
                      </span>

                      <button
                        type="button"
                        onClick={() => onToggleTrack(track)}
                        className={`inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-extrabold transition-all cursor-pointer whitespace-nowrap shadow-md ${
                          playing
                            ? 'bg-red-500 hover:bg-red-400 text-white animate-pulse'
                            : 'bg-emerald-400 hover:bg-emerald-300 text-[#041916]'
                        }`}
                      >
                        <Play className={`w-3.5 h-3.5 ${playing ? 'fill-white' : 'fill-current'}`} />
                        {playing ? 'Playing Holiday' : 'Play Track'}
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
