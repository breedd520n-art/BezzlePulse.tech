import { useState } from 'react';
import {
  Check,
  ExternalLink,
  Flame,
  Play,
  Share2,
  Sparkles,
  Youtube,
  X,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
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

const OFFICIAL_VIDEO_ID = 'bX8A-bEwQLk';
const OFFICIAL_YOUTUBE_URL = 'https://youtube.com/shorts/bX8A-bEwQLk?si=MthsIjg77YFR4kBQ';
const OFFICIAL_MP3_URL = 'https://orizenglobal.com/assets/audio/niarbym-god-save-my-soul.mp3';

export function GodSaveMiSoulBillboard({
  onToast,
  onPlayTrack,
  onOpenOrizonPage,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: GodSaveMiSoulBillboardProps) {
  const [sharedCopied, setSharedCopied] = useState<boolean>(false);
  const [showVideoPlayer, setShowVideoPlayer] = useState<boolean>(false);

  const matched =
    tracks.find((t) => t.id === 'og-radio-niarbym-god-save-my-soul') ||
    tracks.find((t) => t.id === 'trapaneur-god-save-mi-soul');

  const track: SoundtrackItem = matched || {
    id: 'trapaneur-god-save-mi-soul',
    artist: 'Niarbym · BezzlePulse OG Music',
    title: 'God Save My Soul (Full Song)',
    parishOrCity: 'Kingston, Jamaica · BezzlePulse / OG Music',
    genre: 'Conscious Reggae & Inspirational · Won’t Let Go Riddim',
    musicCategory: 'reggae',
    bpm: 92,
    riddimStyle: 'one_drop_roots',
    featuredSpot: true,
    pairedEnvironment: 'both',
    vibeNote:
      'Official BezzlePulse OG Music full song "God Save My Soul" by Niarbym on the Won’t Let Go Riddim — featured on Smile Jamaica, OG Radio, and the Pulse Billboard!',
    listenUrl: OFFICIAL_YOUTUBE_URL,
    artworkUrl: `https://i.ytimg.com/vi/${OFFICIAL_VIDEO_ID}/hqdefault.jpg`,
    customAudioUrl: OFFICIAL_MP3_URL,
    previewUrl: OFFICIAL_MP3_URL,
  };

  const isPlaying =
    (activeTrackId === track.id ||
      activeTrackId === 'og-radio-niarbym-god-save-my-soul' ||
      activeTrackId === 'trapaneur-god-save-mi-soul') &&
    isTrackPlaying;

  const handleShareBillboard = async () => {
    const result = await sharePulsingLogoLink(
      OFFICIAL_YOUTUBE_URL,
      'Niarbym – "God Save My Soul" (Full Song) · BezzlePulse OG Music Billboard',
    );
    setSharedCopied(true);
    setTimeout(() => setSharedCopied(false), 2400);
    onToast?.(
      result === 'shared'
        ? 'Shared Niarbym – "God Save My Soul" viral billboard successfully.'
        : 'Copied Niarbym – "God Save My Soul" official link.',
    );
    onTrackAnalytics?.('billboard_share_god_save', 'God Save My Soul Billboard Share', 1);
  };

  return (
    <div id="god-save-mi-soul-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="BezzlePulse OG Music Niarbym God Save My Soul Pulse Billboard Spotlight"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-teal-400/70 bg-gradient-to-br from-[#041916] via-[#092B27] to-[#03100E] text-white p-6 sm:p-10 lg:p-12 shadow-[0_0_90px_rgba(45,212,191,0.45)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -left-32 w-96 h-96 rounded-full bg-teal-400/20 blur-3xl animate-pulse"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -right-32 w-96 h-96 rounded-full bg-amber-400/20 blur-3xl animate-pulse"
        />

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Official Artwork / Toggleable YouTube Video & Play */}
          <div className="lg:col-span-5 flex flex-col items-center justify-center">
            <div className="group relative w-full aspect-[4/3] rounded-3xl overflow-hidden border-2 border-teal-400/60 bg-black shadow-2xl">
              {showVideoPlayer ? (
                <>
                  <iframe
                    src={`https://www.youtube.com/embed/${OFFICIAL_VIDEO_ID}?autoplay=1&rel=0`}
                    title='Niarbym – "God Save My Soul" (Full Song)'
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                  <button
                    type="button"
                    onClick={() => setShowVideoPlayer(false)}
                    aria-label="Close video player"
                    className="absolute top-3 right-3 z-20 p-1.5 rounded-full bg-black/80 text-white hover:bg-black cursor-pointer border border-white/20"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <>
                  <img
                    src={`https://i.ytimg.com/vi/${OFFICIAL_VIDEO_ID}/hqdefault.jpg`}
                    alt='Niarbym – "God Save My Soul" (Full Song)'
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                    onError={(e) => {
                      e.currentTarget.src =
                        'https://orizenglobal.com/assets/images/niarbym/god-save-my-soul-promo.jpg';
                    }}
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />

                  <span className="absolute top-4 left-4">
                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-teal-400 text-[#03141F] text-xs font-black uppercase tracking-wider shadow-lg">
                      <Sparkles className="w-3.5 h-3.5 fill-current" />
                      Pulse Billboard Spotlight
                    </span>
                  </span>

                  <div className="absolute inset-0 flex items-center justify-center gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onPlayTrack(track);
                        onTrackAnalytics?.(
                          'billboard_play_god_save',
                          'Played Niarbym - God Save My Soul',
                          1,
                        );
                      }}
                      aria-label={isPlaying ? 'Pause God Save My Soul' : 'Play God Save My Soul'}
                      className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-teal-400 hover:bg-teal-300 text-[#03141F] flex items-center justify-center shadow-[0_0_40px_rgba(45,212,191,0.7)] transition-transform hover:scale-110 cursor-pointer"
                    >
                      <Play
                        className={`w-8 h-8 ml-1 fill-current ${isPlaying ? 'animate-pulse' : ''}`}
                      />
                    </button>
                  </div>

                  <div className="pointer-events-none absolute bottom-4 left-4 right-4 space-y-0.5">
                    <p className="text-xs font-bold text-teal-300">
                      {track.parishOrCity}
                    </p>
                    <p className="text-sm font-extrabold text-white line-clamp-1">
                      Niarbym · BezzlePulse OG Music (@OGMusickids)
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Right Column: Official Billboard Copy & Actions */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-3">
                <OrizenGlobalLogo size="sm" jointLabel="BezzlePulse OG Music" />
                <div className="inline-flex flex-wrap items-center gap-2 text-xs font-bold text-amber-300 bg-amber-500/20 px-3.5 py-1.5 rounded-xl border border-amber-400/40">
                  <Flame className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
                  <span>WON’T LET GO RIDDIM</span>
                  <span aria-hidden="true">·</span>
                  <span>Smile Jamaica &amp; OG Radio</span>
                </div>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight text-balance leading-none">
                God Save My Soul
              </h2>

              <p className="font-display text-xl sm:text-2xl font-bold text-teal-300">
                Niarbym · BezzlePulse OG Music (Full Song)
              </p>

              <p className="text-sm sm:text-base text-white/85 leading-relaxed max-w-xl">
                Official BezzlePulse / OG Music inspirational Reggae anthem by young recording
                star <strong className="text-amber-300">Niarbym</strong> on the Won’t Let Go
                Riddim. Stream live here to earn <strong className="text-emerald-300">+$0.05 USDC</strong> royalties or watch the full official release video directly!
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
              <div className="p-3.5 rounded-2xl bg-black/40 border border-teal-500/30 text-center font-mono">
                <span className="text-[10px] text-teal-300 uppercase block">Label Channel</span>
                <span className="text-sm sm:text-base font-bold text-white">@OGMusickids</span>
              </div>
              <div className="p-3.5 rounded-2xl bg-black/40 border border-teal-500/30 text-center font-mono">
                <span className="text-[10px] text-teal-300 uppercase block">Stream Royalty</span>
                <span className="text-sm sm:text-base font-bold text-amber-300">+$0.05 USDC</span>
              </div>
              <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-black/40 border border-teal-500/30 text-center font-mono">
                <span className="text-[10px] text-teal-300 uppercase block">OG Radio</span>
                <span className="text-sm sm:text-base font-bold text-emerald-400">Clean Rotation</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => {
                  onPlayTrack(track);
                  onTrackAnalytics?.(
                    'billboard_play_god_save',
                    'Played Niarbym - God Save My Soul',
                    1,
                  );
                  onToast?.(
                    '🎶 Streaming Niarbym – "God Save My Soul" live & earning royalties!',
                  );
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-teal-400 hover:bg-teal-300 text-[#03141F] font-black text-sm shadow-[0_0_28px_rgba(45,212,191,0.55)] transition-transform hover:scale-105 cursor-pointer whitespace-nowrap"
              >
                <Play className="w-4 h-4 fill-current shrink-0" />
                {isPlaying ? 'Pause Song' : 'Play Full Song'}
              </button>

              <button
                type="button"
                onClick={() => {
                  setShowVideoPlayer((v) => !v);
                  onTrackAnalytics?.(
                    'billboard_video_god_save',
                    'Watched Niarbym God Save My Soul Video',
                    1,
                  );
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-red-600 hover:bg-red-500 text-white text-xs sm:text-sm font-black transition-colors cursor-pointer whitespace-nowrap shadow-md"
              >
                <Youtube className="w-4 h-4 shrink-0" />
                {showVideoPlayer ? 'Show Cover' : 'Watch Official Video'}
              </button>

              <a
                href={OFFICIAL_YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-bold text-white transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-4 h-4 text-amber-300" />
                YouTube
              </a>

              <button
                type="button"
                onClick={() => void handleShareBillboard()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {sharedCopied ? (
                  <Check className="w-4 h-4 text-emerald-400" />
                ) : (
                  <Share2 className="w-4 h-4 text-amber-300" />
                )}
                {sharedCopied ? 'Shared' : 'Share Song'}
              </button>

              <button
                type="button"
                onClick={onOpenOrizonPage}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs sm:text-sm font-black transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 shrink-0" />
                BezzlePulse Hub
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
