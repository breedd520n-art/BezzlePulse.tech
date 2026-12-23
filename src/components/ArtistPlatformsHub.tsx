import { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Check,
  Copy,
  Disc3,
  ExternalLink,
  Globe,
  Headphones,
  Instagram,
  Loader2,
  Mic2,
  Pause,
  Play,
  RefreshCw,
  Share2,
  X,
} from 'lucide-react';
import {
  ARTIST_PLATFORMS,
  isArtistPlatformId,
  type ArtistPlatformId,
  type ArtistPlatformProfile,
  type ArtistVideo,
} from '../data/artistPlatforms';
import type { SoundtrackItem } from '../types';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { UniversalShareBar } from './UniversalShareBar';

export { ARTIST_PLATFORMS, isArtistPlatformId };
export type { ArtistPlatformId, ArtistPlatformProfile, ArtistVideo };

interface ArtistSpotlightsStripProps {
  onOpenPlatform: (artistId: ArtistPlatformId) => void;
}

/**
 * Gallery showcase mounted on the front page featuring dedicated pages for
 * Bishmeezy, Money Pallet, Short Ghad, Prap King, Vybrant, Howie D, Bosey D,
 * Dizzle JA, Kemikal, Squash, Chronic Law, King Swagah, Trapaneur · Orize'n Global, and Triple D Lava Don.
 */
export function ArtistSpotlightsStrip({ onOpenPlatform }: ArtistSpotlightsStripProps) {
  const rosterLead = ARTIST_PLATFORMS.filter(
    (a) => a.id !== 'orizon-global' && a.id !== 'triple-d-lava-don',
  );
  const labelPlatforms = ARTIST_PLATFORMS.filter(
    (a) => a.id === 'orizon-global' || a.id === 'triple-d-lava-don',
  );

  return (
    <section
      id="artist-spotlights-strip"
      aria-label="Dedicated Artist Platforms and Spotlights"
      className="panel-watermark relative overflow-hidden bg-gradient-to-br from-[#061513] via-[#0B2220] to-[#081311] border border-emerald-500/30 rounded-3xl p-5 sm:p-8 text-white shadow-[0_24px_60px_-24px_rgba(3,18,16,0.65)] space-y-6"
    >
      {/* Editorial Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-amber-300">
            <Mic2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>Dedicated Artist Pages · Verified Catalogs &amp; Audio</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight text-balance">
            Official Artist Directory
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
            Explore individual artist platforms for Mutabaruka, Young Muta (Yungg Muta), King Swagah, Squash, Chronic Law, Bishmeezy, Money Pallet, Short Ghad, Prap King, Vybrant, Howie D, Bosey D, Dizzle JA, and Kemikal — each with bios, playable tracks, and HD music videos.
          </p>
        </div>

        <div className="flex items-center gap-3 text-xs text-emerald-200/80 font-mono tabular-nums shrink-0">
          <span>{ARTIST_PLATFORMS.length} Dedicated Pages</span>
          <span aria-hidden="true">·</span>
          <button
            type="button"
            onClick={() => onOpenPlatform(ARTIST_PLATFORMS[0].id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-sans font-bold text-xs whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Enter Artist Hub
            <ArrowUpRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Primary 9-Artist Roster Grid (3 balanced rows of 3) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {rosterLead.map((artist) => (
          <button
            key={artist.id}
            type="button"
            onClick={() => onOpenPlatform(artist.id)}
            className={`group text-left rounded-2xl overflow-hidden border ${artist.accentBorder} bg-gradient-to-br ${artist.accentBg} hover:-translate-y-1 transition-all duration-300 ${artist.glowColor} flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300`}
          >
            <div className="relative aspect-[16/10] bg-black overflow-hidden">
              <HighResYtImage
                src={artist.heroImage}
                alt={artist.heroAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-black/10" />
              {artist.id === 'kemikal' && (
                <div className="absolute top-2.5 left-2.5 right-2.5 flex items-center justify-between gap-2 pointer-events-none">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-lime-400 text-[#071403] text-[10px] font-black uppercase tracking-wider shadow-[0_0_16px_rgba(163,230,53,0.65)]">
                    ★ GTA Online OST · “A Wah!”
                  </span>
                </div>
              )}
              <div className="absolute bottom-3 left-3.5 right-3.5 space-y-0.5">
                <p className={`text-[11px] font-medium truncate ${artist.accentText}`}>
                  {artist.origin} · <span className="font-mono tabular-nums">{artist.verifiedVideos.length}</span> HD clips
                </p>
                <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-tight truncate">
                  {artist.name}
                </h3>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                {artist.tagline}
              </p>
              <div className="flex items-center justify-between gap-2 pt-2.5 border-t border-white/10">
                <span className="text-[11px] text-white/60 truncate">{artist.badgeText}</span>
                <span className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0 ${artist.accentText} group-hover:translate-x-0.5 transition-transform`}>
                  Open Page
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Featured Label & Ecosystem Platforms Row */}
      <div className="pt-2 border-t border-white/10 space-y-3">
        <p className="text-xs font-medium text-emerald-200/75">
          Featured Label &amp; Ecosystem Platforms
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {labelPlatforms.map((artist) => (
            <button
              key={artist.id}
              type="button"
              onClick={() => onOpenPlatform(artist.id)}
              className={`group text-left rounded-2xl overflow-hidden border ${artist.accentBorder} bg-gradient-to-br ${artist.accentBg} hover:-translate-y-0.5 transition-all duration-300 shadow-xl grid grid-cols-1 sm:grid-cols-12 items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300`}
            >
              <div className="sm:col-span-5 relative aspect-[16/10] sm:aspect-auto sm:min-h-[156px] bg-black overflow-hidden">
                <HighResYtImage
                  src={artist.heroImage}
                  alt={artist.heroAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                {artist.id === 'orizon-global' && (
                  <>
                    <div className="absolute top-2.5 left-2.5 pointer-events-none">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-teal-400 text-[#03141F] text-[10px] font-black uppercase tracking-wider shadow-[0_0_16px_rgba(45,212,191,0.5)]">
                        ★ Neura → ARU · ARUENGO
                      </span>
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 pointer-events-none">
                      <OrizenGlobalLogo size="xs" href="" />
                    </div>
                  </>
                )}
              </div>

              <div className="sm:col-span-7 p-4 flex flex-col justify-between gap-2.5">
                <div className="space-y-1">
                  <p className={`text-[11px] font-semibold truncate ${artist.accentText}`}>
                    {artist.badgeText} · {artist.origin}
                  </p>
                  <h3 className="font-display text-lg font-bold text-white leading-tight truncate">
                    {artist.name}
                  </h3>
                  <p className="text-xs text-white/75 line-clamp-2 leading-relaxed">
                    {artist.tagline}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                  <span className="text-[11px] text-white/60 font-mono tabular-nums">
                    {artist.verifiedVideos.length} HD clips
                  </span>
                  <span className={`inline-flex items-center gap-1 text-xs font-bold whitespace-nowrap shrink-0 ${artist.accentText}`}>
                    Open Page
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

interface ArtistPlatformsHubProps {
  selectedArtistId: ArtistPlatformId;
  onSelectArtist: (artistId: ArtistPlatformId) => void;
  onBackToHome: () => void;
  onToast?: (msg: string) => void;
  tracks?: SoundtrackItem[];
  activeTrackId?: string | null;
  isTrackPlaying?: boolean;
  isTrackLoading?: boolean;
  onToggleTrack?: (track: SoundtrackItem) => void;
}

/**
 * Full standalone dedicated artist platform view with bespoke editorial themes,
 * paired playable Sound System audio catalog, verified HD video gallery, live search refresh,
 * and shareable deep links (?artist=<id>).
 */
export function ArtistPlatformsHub({
  selectedArtistId,
  onSelectArtist,
  onBackToHome,
  onToast,
  tracks = [],
  activeTrackId = null,
  isTrackPlaying = false,
  isTrackLoading = false,
  onToggleTrack,
}: ArtistPlatformsHubProps) {
  const [videosByArtist, setVideosByArtist] = useState<Record<ArtistPlatformId, ArtistVideo[]>>(() =>
    Object.fromEntries(ARTIST_PLATFORMS.map((a) => [a.id, a.verifiedVideos])) as Record<
      ArtistPlatformId,
      ArtistVideo[]
    >,
  );
  const [loadingId, setLoadingId] = useState<ArtistPlatformId | null>(null);
  const [playingVideo, setPlayingVideo] = useState<ArtistVideo | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const artist =
    ARTIST_PLATFORMS.find((a) => a.id === selectedArtistId) || ARTIST_PLATFORMS[0];
  const activeVideos = videosByArtist[artist.id] || artist.verifiedVideos;

  const artistAudioTracks = useMemo(() => {
    if (!tracks.length) return [];
    const tokens = artist.trackMatchTokens.map((t) => t.toLowerCase());
    return tracks.filter((t) => {
      const hay = `${t.artist} ${t.title}`.toLowerCase();
      return tokens.some((tok) => hay.includes(tok));
    });
  }, [tracks, artist.trackMatchTokens]);

  const directArtistUrl = `https://bezzlepulse.tech/?artist=${encodeURIComponent(artist.id)}&ref=BezzlePulse`;

  const refreshArtistVideos = async (profile: ArtistPlatformProfile, notify = false) => {
    setLoadingId(profile.id);
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(profile.searchQuery)}&mode=music`,
      );
      if (!res.ok) throw new Error('Search unavailable');
      const data = await res.json();
      const fetched: ArtistVideo[] = Array.isArray(data?.items)
        ? data.items.slice(0, 6)
        : [];
      if (fetched.length > 0) {
        const seen = new Set(profile.verifiedVideos.map((v) => v.videoId));
        const merged = [
          ...profile.verifiedVideos,
          ...fetched.filter((v) => !seen.has(v.videoId)),
        ].slice(0, 12);
        setVideosByArtist((prev) => ({ ...prev, [profile.id]: merged }));
        if (notify) {
          onToast?.(`Loaded ${merged.length} HD releases for ${profile.name}.`);
        }
      } else if (notify) {
        onToast?.(`Showing verified releases for ${profile.name}.`);
      }
    } catch {
      if (notify) {
        onToast?.(`Showing verified releases for ${profile.name}.`);
      }
    } finally {
      setLoadingId((curr) => (curr === profile.id ? null : curr));
    }
  };

  useEffect(() => {
    void refreshArtistVideos(artist, false);
  }, [artist.id]);

  useEffect(() => {
    if (!playingVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPlayingVideo(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [playingVideo]);

  const handleCopyArtistLink = async () => {
    try {
      await navigator.clipboard?.writeText(directArtistUrl);
      setCopiedId(artist.id);
      onToast?.(`Copied dedicated link for ${artist.name}.`);
      setTimeout(() => setCopiedId((prev) => (prev === artist.id ? null : prev)), 2200);
    } catch {
      onToast?.(directArtistUrl);
    }
  };

  const handleShareArtist = async () => {
    const result = await sharePulsingLogoLink(
      directArtistUrl,
      `${artist.name} — Official Dedicated Page on BezzlePulse`,
    );
    if (result === 'shared') {
      onToast?.(`Shared ${artist.name}'s dedicated page!`);
    } else if (result === 'downloaded') {
      onToast?.(`Copied ${artist.name}'s link & saved pulsing logo video — upload it on Facebook or WhatsApp with your link!`);
    } else {
      onToast?.(`Copied ${artist.name}'s dedicated link!`);
    }
  };

  return (
    <div className="space-y-7">
      {/* Artist Directory Top Switcher Bar */}
      <div className="panel-watermark flex flex-col gap-3 bg-white border border-[#E3DAC9] rounded-2xl p-3.5 sm:p-4 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to Live Feeds
          </button>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopyArtistLink()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE7D6] border border-[#E3DAC9] text-[#0B2523] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              {copiedId === artist.id ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                  Link Copied
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-[#526562]" />
                  Copy Artist URL
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => void handleShareArtist()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Page
            </button>
          </div>
        </div>

        <div className="pt-2 border-t border-[#E3DAC9]/70">
          <UniversalShareBar
            title={`${artist.name} — Updates, Pictures & Music Videos on BezzlePulse`}
            url={directArtistUrl}
            imageUrl={artist.heroImage}
            targetId={artist.id}
            variant="compact-light"
            label="Share Artist:"
            onToast={onToast}
          />
        </div>

        <nav
          aria-label="Dedicated Artist Switcher"
          className="flex items-center gap-2 overflow-x-auto pb-1 border-t border-[#E3DAC9]/70 pt-3"
        >
          {ARTIST_PLATFORMS.map((p) => {
            const active = p.id === artist.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onSelectArtist(p.id);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                  active
                    ? `${p.ctaClass} border-transparent font-bold shadow-sm`
                    : 'bg-[#FAF7F0] hover:bg-[#EFE7D6] text-[#0B2523] border-[#E3DAC9]'
                }`}
              >
                <Disc3 className={`w-3.5 h-3.5 shrink-0 ${active ? 'animate-spin' : 'opacity-65'}`} />
                {p.name}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Dedicated Split-Screen Editorial Hero Spotlight */}
      <section
        aria-label={`${artist.name} Official Dedicated Artist Page`}
        className={`panel-watermark relative overflow-hidden rounded-3xl border ${artist.accentBorder} bg-gradient-to-br ${artist.accentBg} text-white ${artist.glowColor}`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 p-6 sm:p-8 lg:p-10 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-between gap-5">
            <div className="space-y-4">
              {/* Unboxed Editorial Metadata Row */}
              {artist.id === 'orizon-global' && (
                <div className="flex flex-wrap items-center gap-2.5">
                  <OrizenGlobalLogo size="sm" jointLabel="Official Partner · ARUENGO" />
                </div>
              )}
              <div className="flex flex-wrap items-center gap-2 text-xs text-white/75">
                <span className={`font-semibold ${artist.accentText}`}>{artist.badgeText}</span>
                <span aria-hidden="true">·</span>
                <span>{artist.roleLabel}</span>
                <span aria-hidden="true">·</span>
                <span>{artist.origin}</span>
              </div>

              <div className="space-y-1.5">
                <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white text-balance">
                  {artist.name}
                </h1>
                <p className={`text-sm font-semibold ${artist.accentText}`}>
                  {artist.akaLabel}
                </p>
              </div>

              <p className="text-sm sm:text-[15px] text-white/85 leading-relaxed max-w-xl">
                {artist.bio}
              </p>

              {/* Key Releases Typography Index */}
              <div className="pt-2 border-t border-white/10 space-y-2">
                <p className="text-xs font-medium text-white/60">Notable Releases &amp; Sessions</p>
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs text-white/90">
                  {artist.highlights.map((h, idx) => (
                    <span key={h} className="inline-flex items-center gap-3">
                      <span>{h}</span>
                      {idx < artist.highlights.length - 1 && (
                        <span aria-hidden="true" className="text-white/35">
                          ·
                        </span>
                      )}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => activeVideos[0] && setPlayingVideo(activeVideos[0])}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-lg transition-transform hover:scale-[1.02] cursor-pointer whitespace-nowrap shrink-0 ${artist.ctaClass}`}
                >
                  <Play className="w-4 h-4 fill-current" />
                  Play Featured Video
                </button>

                <button
                  type="button"
                  onClick={() => void refreshArtistVideos(artist, true)}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold cursor-pointer transition-colors whitespace-nowrap shrink-0"
                >
                  <RefreshCw className={`w-3.5 h-3.5 ${loadingId === artist.id ? 'animate-spin' : ''}`} />
                  Refresh Releases
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {artist.socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/45 hover:bg-black/75 border border-white/15 text-xs font-medium text-white/90 transition-colors whitespace-nowrap shrink-0"
                  >
                    {link.kind === 'web' && <Globe className="w-3.5 h-3.5 text-sky-300" />}
                    {link.kind === 'instagram' && <Instagram className="w-3.5 h-3.5 text-rose-300" />}
                    {(link.kind === 'youtube' || link.kind === 'tiktok') && (
                      <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                    )}
                    {link.label}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <button
              type="button"
              onClick={() => activeVideos[0] && setPlayingVideo(activeVideos[0])}
              className={`group relative w-full lg:h-full min-h-[240px] rounded-2xl overflow-hidden border ${artist.accentBorder} bg-black shadow-2xl cursor-pointer block text-left`}
            >
              <HighResYtImage
                src={artist.heroImage}
                alt={artist.heroAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform ${artist.ctaClass}`}>
                  <Play className="w-7 h-7 ml-0.5 fill-current" />
                </span>
              </span>
              {activeVideos[0] && (
                <div className="pointer-events-none absolute bottom-4 left-4 right-4 space-y-0.5">
                  <p className={`text-[11px] font-medium ${artist.accentText}`}>
                    Featured Visual · {activeVideos[0].channelName}
                  </p>
                  <p className="text-sm font-bold text-white line-clamp-1">
                    {activeVideos[0].title}
                  </p>
                </div>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* Paired Sound System Audio Catalog (Directly Playable on Artist Page) */}
      {artistAudioTracks.length > 0 && (
        <section
          aria-label={`${artist.name} Playable Sound System Tracks`}
          className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-5 sm:p-7 shadow-sm space-y-4"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E3DAC9] pb-4">
            <div className="space-y-0.5">
              <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
                <Headphones className="w-4 h-4 text-[#0F766E]" />
                Sound System Audio Catalog
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2523]">
                Play {artist.name} Tracks
              </h2>
            </div>
            <span className="text-xs font-mono tabular-nums text-[#526562]">
              {artistAudioTracks.length} {artistAudioTracks.length === 1 ? 'track' : 'tracks'} ready
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
            {artistAudioTracks.map((track) => {
              const playing = activeTrackId === track.id && isTrackPlaying;
              const loading = activeTrackId === track.id && isTrackLoading;
              return (
                <div
                  key={track.id}
                  className={`rounded-2xl border p-4 transition-all flex flex-col justify-between gap-3 ${
                    playing
                      ? 'bg-[#072521] border-emerald-500 text-white shadow-md'
                      : 'bg-[#FAF7F0] border-[#E3DAC9] text-[#0B2523] hover:border-[#0F766E]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 space-y-1">
                      <p className="text-sm font-bold leading-snug truncate">
                        {track.title}
                      </p>
                      <p className={`text-xs truncate ${playing ? 'text-emerald-300' : 'text-[#526562]'}`}>
                        {track.artist}
                      </p>
                      <p className={`text-[11px] font-mono tabular-nums truncate ${playing ? 'text-white/70' : 'text-[#526562]/85'}`}>
                        {track.genre} · {track.bpm} BPM
                      </p>
                    </div>

                    {onToggleTrack && (
                      <button
                        type="button"
                        onClick={() => onToggleTrack(track)}
                        aria-label={playing ? `Pause ${track.title}` : `Play ${track.title}`}
                        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 transition-transform hover:scale-105 cursor-pointer ${
                          playing
                            ? 'bg-emerald-400 text-[#041D18]'
                            : 'bg-[#0B2523] hover:bg-[#0F766E] text-white'
                        }`}
                      >
                        {loading ? (
                          <Loader2 className="w-4 h-4 animate-spin" />
                        ) : playing ? (
                          <Pause className="w-4 h-4 fill-current" />
                        ) : (
                          <Play className="w-4 h-4 ml-0.5 fill-current" />
                        )}
                      </button>
                    )}
                  </div>

                  <p className={`text-xs line-clamp-2 leading-relaxed ${playing ? 'text-white/80' : 'text-[#526562]'}`}>
                    {track.vibeNote}
                  </p>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Full Verified HD Video Catalog */}
      <section className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E3DAC9] pb-4">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#D97706]">
              Official Visuals &amp; Live Sessions
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2523]">
              {artist.name} Video Gallery
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#526562]">
            {loadingId === artist.id ? 'Refreshing catalog...' : `${activeVideos.length} verified clips`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {activeVideos.map((vid) => (
            <button
              key={vid.videoId}
              type="button"
              onClick={() => setPlayingVideo(vid)}
              className="group text-left rounded-2xl overflow-hidden bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] shadow-xs transition-all cursor-pointer flex flex-col focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
            >
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                <HighResYtImage
                  src={vid.posterUrl}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors">
                  <span className="w-11 h-11 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                    <Play className="w-4 h-4 ml-0.5 fill-white" />
                  </span>
                </span>
              </div>
              <div className="p-3.5 space-y-1 flex-1">
                <p className="text-xs sm:text-[13px] font-semibold text-[#0B2523] line-clamp-2 leading-snug group-hover:text-[#0F766E]">
                  {vid.title}
                </p>
                <p className="text-[11px] text-[#526562] truncate">
                  {vid.channelName}
                  {vid.viewsLabel ? ` · ${vid.viewsLabel}` : ''}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Pictures & Visual Stills Gallery */}
      <section className="panel-watermark bg-[#FAF7F0] border border-[#E3DAC9] rounded-3xl p-5 sm:p-7 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E3DAC9] pb-3.5">
          <div className="space-y-0.5">
            <p className="text-xs font-semibold text-[#0F766E]">
              Verified Pictures &amp; Video Stills
            </p>
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2523]">
              {artist.name} Picture Gallery
            </h2>
          </div>
          <span className="text-xs font-mono tabular-nums text-[#526562]">
            {Math.min(6, activeVideos.length)} HD stills
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {activeVideos.slice(0, 6).map((vid) => (
            <button
              key={`pic-${vid.videoId}`}
              type="button"
              onClick={() => setPlayingVideo(vid)}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-black border border-[#E3DAC9] hover:border-[#0F766E] shadow-xs cursor-pointer"
              title={`View & play ${vid.title}`}
            >
              <HighResYtImage
                src={vid.posterUrl}
                alt={vid.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <p className="pointer-events-none absolute bottom-1.5 left-2 right-2 text-[10px] font-semibold text-white line-clamp-1">
                {vid.title}
              </p>
            </button>
          ))}
        </div>
      </section>

      {/* Explore All Dedicated Artist Pages Footer Directory */}
      <section
        aria-label="Explore All Artist Pages"
        className="panel-watermark bg-[#FAF7F0] border border-[#E3DAC9] rounded-3xl p-5 sm:p-6 space-y-4"
      >
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-display text-lg font-bold text-[#0B2523]">
            More Dedicated Artist Pages
          </h3>
          <span className="text-xs text-[#526562] font-mono tabular-nums">
            {ARTIST_PLATFORMS.length} artists
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {ARTIST_PLATFORMS.filter((p) => p.id !== artist.id).map((other) => (
            <button
              key={other.id}
              type="button"
              onClick={() => {
                onSelectArtist(other.id);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="group text-left rounded-xl overflow-hidden bg-white border border-[#E3DAC9] hover:border-[#0F766E] transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                <HighResYtImage
                  src={other.heroImage}
                  alt={other.heroAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              </div>
              <div className="p-2.5">
                <p className="text-xs font-bold text-[#0B2523] group-hover:text-[#0F766E] truncate">
                  {other.name}
                </p>
                <p className="text-[11px] text-[#526562] truncate">{other.origin}</p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Inline Full-HD Lightbox Player Modal */}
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
            className="w-full max-w-3xl bg-[#071A18] border border-white/20 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {playingVideo.title}
                </p>
                <p className="text-xs text-emerald-300 truncate">
                  {artist.name} · {playingVideo.channelName}
                </p>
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
            <div className="aspect-[16/9] max-h-[76dvh] bg-black">
              {playingVideo.videoUrl ? (
                <video
                  key={playingVideo.videoUrl}
                  src={playingVideo.videoUrl}
                  poster={playingVideo.posterUrl}
                  controls
                  autoPlay
                  playsInline
                  preload="metadata"
                  onError={() => {
                    onToast?.('Video stream could not load on this device.');
                    setPlayingVideo(null);
                  }}
                  className="w-full h-full object-contain bg-black"
                />
              ) : (
                <iframe
                  src={`https://www.youtube.com/embed/${playingVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                  title={playingVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
