import { useState } from 'react';
import {
  ArrowUpRight,
  Disc3,
  Flame,
  Pause,
  Play,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import type { ArtistPlatformId } from '../data/artistPlatforms';
import type { SoundtrackItem } from '../types';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface BigFourArtistEntry {
  id: ArtistPlatformId;
  name: string;
  moniker: string;
  origin: string;
  trackId: string;
  leadVideoId: string;
  leadVideoTitle: string;
  channelName: string;
  summary: string;
  extraVideos: Array<{ videoId: string; title: string; channelName: string }>;
  accentBorder: string;
  accentText: string;
  ctaBg: string;
}

const BIG_FOUR_ARTISTS: BigFourArtistEntry[] = [
  {
    id: 'bishmeezy',
    name: 'Bishmeezy',
    moniker: 'BishmeezyVEVO · Bezzle Bezzle Ent.',
    origin: 'Kingston & St. Thomas, Jamaica',
    trackId: 'bishmeezy-lights-on',
    leadVideoId: 'phea8V55l4c',
    leadVideoTitle: 'Bish Meezy — Lights On (Official Release)',
    channelName: 'BishmeezyVEVO',
    summary:
      'Flagship Bezzle Bezzle Ent. vocalist powering "Lights On", "Roll Out (2026 VIP Dubplate)", "Silhouette", and "i 95" with Money Pallet.',
    extraVideos: [
      { videoId: '1oB-zkqcHTo', title: 'Bish Meezy — Roll Out', channelName: 'Bish Meezy - Topic' },
      { videoId: '9hrugGblpz0', title: 'Bish Meezy — Silhouette', channelName: 'Bish Meezy - Topic' },
      { videoId: 'DuNOC-NO2d0', title: 'Bishmeezy — 21st', channelName: 'MARSHANZ RECORDS' },
    ],
    accentBorder: 'border-emerald-400/55',
    accentText: 'text-emerald-300',
    ctaBg: 'bg-emerald-400 hover:bg-emerald-300 text-[#021C16]',
  },
  {
    id: 'orizon-global',
    name: 'Trapaneur',
    moniker: 'Orize’n Global · @TrapaneurSkcor',
    origin: 'Kingston & Worldwide',
    trackId: 'trapaneur-god-save-mi-soul',
    leadVideoId: '9C1zTyhceyQ',
    leadVideoTitle: 'Trapaneur — Your Grace (Official Music Video)',
    channelName: 'Orize’n Global',
    summary:
      'Founder & flagship force behind Orize’n Global, "God Save Mi Soul", "Your Grace", "Flip Mi Chip", and Right Time Riddim with Sizzla.',
    extraVideos: [
      { videoId: 'bc1PNb5wdzE', title: 'Flip Mi Chip — Trapaneur', channelName: 'Orize’n Global' },
      { videoId: 'XlVpuqh2IBU', title: 'Trapaneur Hustling Promo', channelName: 'Orize’n Global' },
      { videoId: 'rVxqVmj3WAU', title: 'Trapaneur — Watch Ova Me', channelName: 'H.I.M Liveth' },
    ],
    accentBorder: 'border-teal-400/55',
    accentText: 'text-teal-300',
    ctaBg: 'bg-teal-400 hover:bg-teal-300 text-[#03141F]',
  },
  {
    id: 'short-ghad',
    name: 'Short Ghad',
    moniker: 'ShortGhadVEVO · Team Short Ghad',
    origin: 'St. Elizabeth & St. Thomas, Jamaica',
    trackId: 'short-ghad-reason',
    leadVideoId: '73cc7FA7ghc',
    leadVideoTitle: 'Short Ghad — Reason (Official Music Video)',
    channelName: 'ShortGhadVEVO',
    summary:
      'Team Short Ghad leader delivering island storytelling classics "Reason", "Never Say Sorry", "Headtop", "Love Party", and "Feel Nice".',
    extraVideos: [
      { videoId: 'FCP7wG3CnCc', title: 'Short Ghad — Never Say Sorry', channelName: 'ShortGhadVEVO' },
      { videoId: 'ForaqonGPF0', title: 'Short Ghad — Love Party', channelName: 'ShortGhadVEVO' },
      { videoId: 'gY7d7378HTw', title: 'Short Ghad, Money Pallet & Dizzle JA Live', channelName: 'Short Ghad' },
    ],
    accentBorder: 'border-sky-400/55',
    accentText: 'text-sky-300',
    ctaBg: 'bg-sky-400 hover:bg-sky-300 text-[#041626]',
  },
  {
    id: 'money-pallet',
    name: 'Money Pallet',
    moniker: 'MoneyPalletVEVO · Richest Boss',
    origin: 'Kingston & Portmore, Jamaica',
    trackId: 'money-pallet-street-safety',
    leadVideoId: '3VCh_R_9vqc',
    leadVideoTitle: 'Money Pallet — Street Safety (Official Music Video)',
    channelName: 'MoneyPalletVEVO',
    summary:
      'Kingston & Portmore dancefloor heavyweight driving "Street Safety", "That We Live Fah", "Bedroom Dancehall", and "Braff & Bounce".',
    extraVideos: [
      { videoId: 'M7x_OCWOrnw', title: 'Money Pallet — That We Live Fah', channelName: 'MoneyPalletVEVO' },
      { videoId: 'TLZ3m6PDnCI', title: 'Money Pallet — Bedroom Dancehall', channelName: 'MoneyPalletVEVO' },
      { videoId: '7wr2uhr1zi8', title: 'Money Pallet — Braff & Bounce', channelName: 'MoneyPalletVEVO' },
    ],
    accentBorder: 'border-amber-400/55',
    accentText: 'text-amber-300',
    ctaBg: 'bg-amber-400 hover:bg-amber-300 text-[#1A0D02]',
  },
];

interface BigFourViralBillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack: (track: SoundtrackItem) => void;
  onOpenArtistPlatform: (artistId: ArtistPlatformId) => void;
  onTriggerGlobalBlast?: () => void;
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function BigFourViralBillboard({
  onToast,
  onPlayTrack,
  onOpenArtistPlatform,
  onTriggerGlobalBlast,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: BigFourViralBillboardProps) {
  const [playingVideo, setPlayingVideo] = useState<{
    videoId: string;
    title: string;
    channelName: string;
  } | null>(null);

  const findArtistTrack = (entry: BigFourArtistEntry): SoundtrackItem | undefined => {
    const exact = tracks.find((t) => t.id === entry.trackId);
    if (exact) return exact;
    const key = entry.name.toLowerCase();
    return tracks.find((t) => `${t.artist} ${t.title}`.toLowerCase().includes(key));
  };

  return (
    <div id="big-four-viral-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Viral Spotlight: Bishmeezy, Trapaneur, Short Ghad & Money Pallet"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-emerald-400/55 bg-gradient-to-br from-[#041A16] via-[#092822] to-[#1A1004] text-white p-6 sm:p-10 shadow-[0_28px_80px_-20px_rgba(16,185,129,0.4)] space-y-7"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="space-y-2.5 max-w-2xl">
            <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-emerald-300">
              <OrizenGlobalLogo size="xs" jointLabel="BezzlePulse Alliance" />
              <span>Viral Surge · Kingston, St. Thomas &amp; Diaspora</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
              Bishmeezy, Trapaneur, Short Ghad &amp; Money Pallet
            </h2>
            <p className="text-sm text-emerald-100/85 leading-relaxed">
              Four cornerstone Jamaican &amp; Orize’n Global voices surging together — watch their official VEVO music videos, spin their soundtracks live, open their dedicated pages, and blast the whole alliance worldwide.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onTrackAnalytics?.('blowup_big_four_alliance', 'Blow Up Bishmeezy Trapaneur Short Ghad Money Pallet', 1);
              onToast?.('🚀 Blasting Bishmeezy, Trapaneur, Short Ghad & Money Pallet worldwide!');
              onTriggerGlobalBlast?.();
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-400 text-[#031410] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(52,211,153,0.5)] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <Zap className="w-4 h-4 fill-current shrink-0" />
            Blow Up All 4 Worldwide
          </button>
        </div>

        {/* All 4 Artists Side-by-Side Viral Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {BIG_FOUR_ARTISTS.map((artist) => {
            const pairedTrack = findArtistTrack(artist);
            const isPlayingThis =
              Boolean(pairedTrack) && activeTrackId === pairedTrack?.id && isTrackPlaying;

            return (
              <article
                key={artist.id}
                className={`rounded-2xl overflow-hidden border ${artist.accentBorder} bg-black/45 flex flex-col justify-between shadow-xl`}
              >
                <div>
                  {/* Hero VEVO Thumbnail */}
                  <button
                    type="button"
                    onClick={() =>
                      setPlayingVideo({
                        videoId: artist.leadVideoId,
                        title: artist.leadVideoTitle,
                        channelName: artist.channelName,
                      })
                    }
                    className="group relative aspect-video w-full bg-black overflow-hidden text-left cursor-pointer"
                  >
                    <HighResYtImage
                      src={`https://i.ytimg.com/vi/${artist.leadVideoId}/maxresdefault.jpg`}
                      alt={artist.leadVideoTitle}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span
                        className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform ${artist.ctaBg}`}
                      >
                        <Play className="w-5 h-5 ml-0.5 fill-current" />
                      </span>
                    </span>
                    <div className="absolute bottom-2.5 left-3.5 right-3.5 space-y-0.5">
                      <p className={`text-[11px] font-medium truncate ${artist.accentText}`}>
                        {artist.moniker}
                      </p>
                      <h3 className="font-display text-xl font-bold text-white leading-tight truncate">
                        {artist.name}
                      </h3>
                    </div>
                  </button>

                  {/* Copy + Quick Extra Video Buttons */}
                  <div className="p-4 space-y-3">
                    <p className="text-[11px] font-medium text-white/65">{artist.origin}</p>
                    <p className="text-xs text-white/85 leading-relaxed line-clamp-3">
                      {artist.summary}
                    </p>

                    <div className="space-y-1.5 pt-2 border-t border-white/10">
                      <p className="text-[11px] font-semibold text-white/70 flex items-center gap-1">
                        <Flame className="w-3 h-3 text-amber-400" />
                        Watch Official Visuals
                      </p>
                      <div className="space-y-1">
                        {artist.extraVideos.map((v) => (
                          <button
                            key={v.videoId}
                            type="button"
                            onClick={() => setPlayingVideo(v)}
                            className="w-full text-left px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/15 border border-white/10 text-[11px] font-medium text-white/90 hover:text-amber-300 flex items-center justify-between gap-2 transition-colors cursor-pointer"
                          >
                            <span className="truncate">{v.title}</span>
                            <Play className="w-3 h-3 shrink-0 text-amber-300 fill-amber-300" />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Actions & Share */}
                <div className="p-4 pt-0 space-y-3">
                  <div className="flex flex-wrap items-center gap-2">
                    {pairedTrack && (
                      <button
                        type="button"
                        onClick={() => {
                          onPlayTrack(pairedTrack);
                          onTrackAnalytics?.('big4_play_track', `Played ${artist.name}`, 1);
                        }}
                        className={`flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${artist.ctaBg}`}
                      >
                        {isPlayingThis ? (
                          <Pause className="w-3.5 h-3.5 shrink-0" />
                        ) : (
                          <Disc3 className="w-3.5 h-3.5 shrink-0" />
                        )}
                        {isPlayingThis ? 'Pause' : `Play ${pairedTrack.title}`}
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => onOpenArtistPlatform(artist.id)}
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Artist Page
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  <UniversalShareBar
                    title={`${artist.name} — ${artist.leadVideoTitle}`}
                    url={`https://bezzlepulse.tech/?artist=${artist.id}&ref=BezzlePulse`}
                    text={artist.summary}
                    imageUrl={`https://i.ytimg.com/vi/${artist.leadVideoId}/hqdefault.jpg`}
                    targetId={`big4-${artist.id}`}
                    variant="compact-dark"
                    onToast={onToast}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Collective Share Bar */}
        <div className="rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>Share the Bishmeezy · Trapaneur · Short Ghad · Money Pallet Surge Everywhere</span>
          </div>
          <UniversalShareBar
            title="Bishmeezy, Trapaneur, Short Ghad & Money Pallet — Live on BezzlePulse"
            text="Stream VEVO music videos and Sound System tracks from Bishmeezy, Trapaneur, Short Ghad, and Money Pallet!"
            targetId="big-four-viral-billboard"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>

        {/* Inline Video Modal */}
        {playingVideo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={playingVideo.title}
            onClick={() => setPlayingVideo(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#061513] border border-emerald-400/40 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{playingVideo.title}</p>
                  <p className="text-xs text-emerald-300 truncate">{playingVideo.channelName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayingVideo(null)}
                  aria-label="Close video player"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${playingVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                  title={playingVideo.title}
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
