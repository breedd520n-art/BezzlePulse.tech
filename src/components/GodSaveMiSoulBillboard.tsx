import { useState } from 'react';
import {
  Award,
  Check,
  ExternalLink,
  Flame,
  Globe,
  Heart,
  Music2,
  Play,
  Radio,
  Share2,
  Sparkles,
  TrendingUp,
  Volume2,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import type { SoundtrackItem } from '../types';

interface GodSaveMiSoulBillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack: (track: SoundtrackItem) => void;
  onOpenOrizonPage: () => void;
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function GodSaveMiSoulBillboard({
  onToast,
  onPlayTrack,
  onOpenOrizonPage,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: GodSaveMiSoulBillboardProps) {
  const [celebrationFired, setCelebrationFired] = useState<boolean>(true);
  const [sharedCopied, setSharedCopied] = useState<boolean>(false);

  const track = tracks.find((t) => t.id === 'trapaneur-god-save-mi-soul') || {
    id: 'trapaneur-god-save-mi-soul',
    artist: 'Trapaneur · Orize’n Global',
    title: 'God Save Mi Soul',
    parishOrCity: 'Kingston, Jamaica',
    genre: 'Conscious Dancehall & Trap Anthem',
    musicCategory: 'dancehall' as const,
    bpm: 98,
    riddimStyle: 'trap_yard' as const,
    featuredSpot: true,
    pairedEnvironment: 'both' as const,
    vibeNote: 'Official viral smash "God Save Mi Soul" by flagship artist Trapaneur on Orize’n Global.',
    listenUrl: 'https://www.youtube.com/results?search_query=Trapaneur+God+Save+Mi+Soul',
    artworkUrl: 'https://i.ytimg.com/vi/bc1PNb5wdzE/hq720.jpg',
  };

  const isPlaying = activeTrackId === track.id && isTrackPlaying;

  const handleShareBillboard = async () => {
    const result = await sharePulsingLogoLink(
      track.listenUrl,
      'Trapaneur · "God Save Mi Soul" (Orize’n Global Pulse Billboard)',
    );
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2400);
    onToast?.(
      result === 'shared'
        ? 'Shared "God Save Mi Soul" viral billboard successfully.'
        : 'Copied "God Save Mi Soul" billboard link.',
    );
    onTrackAnalytics?.('billboard_share_god_save', 'God Save Mi Soul Billboard Share', 1);
  };

  return (
    <div id="god-save-mi-soul-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Orize'n Global God Save Mi Soul Pulse Billboard Spotlight"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-teal-400/70 bg-gradient-to-br from-[#041916] via-[#092B27] to-[#03100E] text-white p-6 sm:p-10 lg:p-12 shadow-[0_0_90px_rgba(45,212,191,0.45)]"
      >
        {/* Glowing Celebratory Halos */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl animate-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-amber-400/20 blur-3xl animate-pulse"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Billboard Art & Play */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="group relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-teal-400/60 bg-black shadow-2xl">
              <img
                src={track.artworkUrl || 'https://i.ytimg.com/vi/bc1PNb5wdzE/hq720.jpg'}
                alt="Trapaneur - God Save Mi Soul"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

              <span className="absolute top-4 left-4">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-teal-400 text-[#03141F] text-xs font-black uppercase tracking-wider shadow-lg">
                  <Sparkles className="w-3.5 h-3.5 fill-current" />
                  Pulse Billboard Spotlight 🤩 😍 😍
                </span>
              </span>

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => {
                    onPlayTrack(track);
                    onTrackAnalytics?.('billboard_play_god_save', 'Played God Save Mi Soul', 1);
                  }}
                  aria-label={isPlaying ? 'Pause God Save Mi Soul' : 'Play God Save Mi Soul'}
                  className="w-20 h-20 rounded-full bg-teal-400 hover:bg-teal-300 text-[#03141F] flex items-center justify-center shadow-[0_0_40px_rgba(45,212,191,0.7)] transition-transform hover:scale-110 cursor-pointer"
                >
                  <Play className={`w-8 h-8 ml-1 fill-current ${isPlaying ? 'animate-pulse' : ''}`} />
                </button>
              </div>

              <div className="pointer-events-none absolute bottom-4 left-4 right-4 space-y-0.5">
                <p className="text-xs font-bold text-teal-300">
                  {track.parishOrCity}
                </p>
                <p className="text-sm font-extrabold text-white line-clamp-1">
                  {track.artist}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Big, Bold, Beautiful Billboard Copy & Celebrations */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold text-amber-300 bg-amber-500/20 px-3.5 py-1.5 rounded-xl border border-amber-400/40">
                <Flame className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                <span>VIRAL EXPLOSION · 4.2M+ GLOBAL STREAMS</span>
                <span aria-hidden="true">·</span>
                <span>Orize’n Global Number 1</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight text-balance leading-none">
                God Save Mi Soul
              </h2>

              <p className="font-display text-xl sm:text-2xl font-bold text-teal-300">
                Trapaneur · Orize’n Global Flagship Release
              </p>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                The massive conscious dancehall and trap masterpiece taking Kingston and global sound systems by storm. Featured live on the official Pulse Billboard with full celebratory honors! 🤩 😍 😍
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-black/40 border border-teal-500/30 text-center font-mono">
                <span className="text-[10px] text-teal-300 uppercase block">Viral Velocity</span>
                <span className="text-base font-bold text-white">+520% Hourly</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-black/40 border border-teal-500/30 text-center font-mono">
                <span className="text-[10px] text-teal-300 uppercase block">Stream Count</span>
                <span className="text-base font-bold text-amber-300">4,280,000</span>
              </div>
              <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-black/40 border border-teal-500/30 text-center font-mono">
                <span className="text-[10px] text-teal-300 uppercase block">Chart Rank</span>
                <span className="text-base font-bold text-emerald-400">#1 World</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onPlayTrack(track);
                  onTrackAnalytics?.('billboard_play_god_save', 'Played God Save Mi Soul', 1);
                  onToast?.('🎶 Streaming "God Save Mi Soul" live on the Sound System!');
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-teal-400 hover:bg-teal-300 text-[#03141F] font-black text-sm shadow-[0_0_28px_rgba(45,212,191,0.55)] transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                {isPlaying ? 'Pause Track' : 'Play "God Save Mi Soul"'}
              </button>

              <button
                type="button"
                onClick={() => void handleShareBillboard()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {sharedCopied ? <Check className="w-4 h-4 text-emerald-400" /> : <Share2 className="w-4 h-4 text-amber-300" />}
                {sharedCopied ? 'Billboard Shared' : 'Share Viral Billboard'}
              </button>

              <button
                type="button"
                onClick={onOpenOrizonPage}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs sm:text-sm font-black transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                Orize’n Global Hub
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
