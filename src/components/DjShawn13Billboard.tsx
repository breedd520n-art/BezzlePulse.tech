import { useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Facebook,
  Flame,
  Instagram,
  Pause,
  Play,
  Radio,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import type { SoundtrackItem } from '../types';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface ShawnVideoClip {
  videoId: string;
  title: string;
  channelName: string;
  tag: string;
}

const DJ_SHAWN_13_VIDEOS: ShawnVideoClip[] = [
  {
    videoId: 'osX__MIgP14',
    title: 'DJ SHAWN 13 — Rags 2 Riches (Live Selection)',
    channelName: 'The Original Dancehall Channel',
    tag: 'Signature Set',
  },
  {
    videoId: 'zCuzz6OJgLA',
    title: 'Boasy Tuesdays — DJ Shawn 13 & Boom Boom Live',
    channelName: 'The Original Dancehall Channel',
    tag: 'Boasy Tuesdays',
  },
  {
    videoId: '2dZKO_kNUz8',
    title: 'Boasy Tuesday & DJ Shawn 13 Boom Boom',
    channelName: 'Scrap1 Original Dancehall Channel',
    tag: 'Kingston Street',
  },
  {
    videoId: 'aAZ7ZOEQ1A0',
    title: 'Boasy Tuesday & DJ Shawn 13 Spotlight',
    channelName: 'Scrap1 Original Dancehall Channel',
    tag: 'Live Juggling',
  },
  {
    videoId: 'agvjyLz2ipI',
    title: 'DJ Shawn 13 — Reggae Segment Selection @ Boasey Tuesdays',
    channelName: 'Nighthawk Social Media Tv.',
    tag: 'Reggae Segment',
  },
  {
    videoId: 'JpEFt8cKojk',
    title: 'Bounty Killer, DJ Skeng & DJ Shawn 13 @ Feel Good Early Thursdays',
    channelName: 'Nighthawk Social Media Tv.',
    tag: 'Heavyweight Lineup',
  },
];

interface DjShawn13BillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack: (track: SoundtrackItem) => void;
  onTriggerGlobalBlast?: () => void;
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function DjShawn13Billboard({
  onToast,
  onPlayTrack,
  onTriggerGlobalBlast,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: DjShawn13BillboardProps) {
  const [playingClip, setPlayingClip] = useState<ShawnVideoClip | null>(null);

  const shawnTrack =
    tracks.find((t) => t.id === 'mixtape-dj-shawn-13-boasy') ||
    tracks.find((t) => t.artist.toLowerCase().includes('shawn')) ||
    tracks[0];

  const isPlayingShawn =
    Boolean(shawnTrack) && activeTrackId === shawnTrack?.id && isTrackPlaying;

  return (
    <div id="dj-shawn-13-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="DJ Shawn 13 Viral Spotlight Billboard"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-amber-400/65 bg-gradient-to-br from-[#120A02] via-[#1B1204] to-[#051411] text-white p-6 sm:p-10 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.45)] space-y-7"
      >
        {/* Ambient Gold Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-24 w-80 h-80 rounded-full bg-amber-500/20 blur-3xl"
        />

        {/* Header Row */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
              <span>Kingston Street Selector · Boasy Tuesdays</span>
              <span aria-hidden="true">·</span>
              <span>Global Mixtape &amp; Sound System Surge</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
              DJ Shawn 13 · Crown Selector Spotlight
            </h2>
            <p className="text-sm text-amber-100/85 leading-relaxed">
              Jamaican dancehall &amp; reggae selector <strong className="text-white">DJ Shawn 13</strong> commanding Boasy Tuesdays alongside Boom Boom, Feel Good Early Thursdays with Bounty Killer, and <em>Rags 2 Riches</em> juggling sets worldwide.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onTrackAnalytics?.('blowup_dj_shawn_13', 'Blow Up DJ Shawn 13 Worldwide', 1);
              onToast?.('👑 Blasting DJ Shawn 13 across global feeds, mixtapes & playlists!');
              onTriggerGlobalBlast?.();
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-500 text-[#1A0D02] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(245,158,11,0.55)] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <Zap className="w-4 h-4 fill-current shrink-0" />
            Blow Up DJ Shawn 13 Worldwide
          </button>
        </div>

        {/* Main Showcase Grid: Custom Graphic + Verified Sets */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Featured Portrait Poster */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl overflow-hidden border border-amber-400/50 bg-black shadow-2xl">
            <div className="relative aspect-square bg-black overflow-hidden">
              <img
                src="/assets/aistudio/IMG-20261221-WA0000_28ad3dff.jpg"
                alt="DJ Shawn 13 official gold crown artwork with turntables and equalizer"
                className="w-full h-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                    Boasy Tuesdays · Rags 2 Riches
                  </p>
                  <p className="font-display text-lg font-black text-white">
                    DJ Shawn 13 Official
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayingClip(DJ_SHAWN_13_VIDEOS[0])}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-black text-xs font-black shadow-lg cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Play className="w-3.5 h-3.5 fill-black" />
                  Watch Live
                </button>
              </div>
            </div>

            <div className="p-4 bg-black/75 border-t border-white/10 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                {shawnTrack && (
                  <button
                    type="button"
                    onClick={() => {
                      onPlayTrack(shawnTrack);
                      onTrackAnalytics?.('dj_shawn_13_play_audio', 'Played DJ Shawn 13 Sound', 1);
                    }}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isPlayingShawn ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Disc3 className="w-3.5 h-3.5" />
                    )}
                    {isPlayingShawn ? 'Pause DJ Shawn 13' : 'Spin DJ Shawn 13 Sound'}
                  </button>
                )}

                <a
                  href="https://www.youtube.com/results?search_query=DJ+Shawn+13+Jamaica+Boasey+Tuesdays"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                  YouTube
                </a>

                <a
                  href="https://www.instagram.com/explore/tags/djshawn13/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-amber-500 hover:brightness-110 text-xs font-bold text-white whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5" />
                  IG
                </a>

                <a
                  href="https://www.facebook.com/search/top?q=DJ%20Shawn%2013%20Boasy%20Tuesdays"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white whitespace-nowrap"
                >
                  <Facebook className="w-3.5 h-3.5" />
                  FB
                </a>
              </div>

              <UniversalShareBar
                title="DJ Shawn 13 — Boasy Tuesdays & Rags 2 Riches Selector Spotlight"
                url="https://www.youtube.com/watch?v=osX__MIgP14"
                text="Stream DJ Shawn 13 live Boasy Tuesdays and Kingston street sets on BezzlePulse!"
                imageUrl="https://i.ytimg.com/vi/osX__MIgP14/hqdefault.jpg"
                targetId="dj-shawn-13-billboard"
                variant="compact-dark"
                showPulseLogoBtn
                onToast={onToast}
              />
            </div>
          </div>

          {/* Right Live Sessions & Verified Video Sets Grid */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-black/45 border border-white/12 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-300">
                <Radio className="w-4 h-4 text-amber-400 animate-pulse" />
                Verified Live Sets &amp; Boasy Tuesdays Sessions
              </div>
              <span className="text-xs font-mono text-white/60">
                {DJ_SHAWN_13_VIDEOS.length} HD Clips
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {DJ_SHAWN_13_VIDEOS.map((clip) => (
                <button
                  key={clip.videoId}
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.(`shawn13_clip_${clip.videoId}`, clip.title, 1);
                    setPlayingClip(clip);
                  }}
                  className="group rounded-2xl overflow-hidden bg-white/[0.04] hover:bg-white/[0.1] border border-white/10 hover:border-amber-400/60 transition-all text-left cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-video bg-black overflow-hidden">
                    <HighResYtImage
                      src={`https://i.ytimg.com/vi/${clip.videoId}/maxresdefault.jpg`}
                      alt={clip.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-md bg-amber-400 text-black text-[10px] font-black">
                      {clip.tag}
                    </span>
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-amber-400 text-black flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 ml-0.5 fill-black" />
                      </span>
                    </span>
                  </div>
                  <div className="p-3 space-y-0.5">
                    <p className="text-xs font-bold text-white line-clamp-2 group-hover:text-amber-300">
                      {clip.title}
                    </p>
                    <p className="text-[11px] text-white/60 truncate">{clip.channelName}</p>
                  </div>
                </button>
              ))}
            </div>

            <div className="rounded-xl bg-amber-400/10 border border-amber-400/30 p-3 flex flex-wrap items-center justify-between gap-2 text-xs text-amber-200">
              <span className="flex items-center gap-1.5 font-semibold">
                <Flame className="w-4 h-4 text-amber-400 shrink-0" />
                Live Rotation: Boasy Tuesdays · Feel Good Early Thursdays · Kingston Sound Circuit
              </span>
              <span className="flex items-center gap-1 text-[11px] text-emerald-300 font-bold">
                <Sparkles className="w-3.5 h-3.5" />
                Synced with Viral Radar
              </span>
            </div>
          </div>
        </div>

        {/* Inline Video Lightbox */}
        {playingClip && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={playingClip.title}
            onClick={() => setPlayingClip(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#110B03] border border-amber-400/50 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{playingClip.title}</p>
                  <p className="text-xs text-amber-300 truncate">{playingClip.channelName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayingClip(null)}
                  aria-label="Close video player"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${playingClip.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                  title={playingClip.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
              <div className="px-4 py-3 bg-black/60 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <UniversalShareBar
                  title={playingClip.title}
                  url={`https://www.youtube.com/watch?v=${playingClip.videoId}`}
                  imageUrl={`https://i.ytimg.com/vi/${playingClip.videoId}/hqdefault.jpg`}
                  targetId={`shawn13-modal-${playingClip.videoId}`}
                  variant="compact-dark"
                  onToast={onToast}
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
