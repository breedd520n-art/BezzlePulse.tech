import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Disc3,
  ExternalLink,
  Globe,
  Instagram,
  Mic2,
  Play,
  RefreshCw,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';

export type ArtistPlatformId = 'chapanore' | 'orizon-global' | 'triple-d-lava-don';

interface ArtistVideo {
  videoId: string;
  title: string;
  channelName: string;
  durationLabel?: string;
  viewsLabel?: string;
  posterUrl: string;
}

interface SocialLink {
  label: string;
  url: string;
  kind: 'youtube' | 'instagram' | 'web' | 'tiktok';
}

export interface ArtistPlatformProfile {
  id: ArtistPlatformId;
  name: string;
  akaLabel: string;
  roleLabel: string;
  labelName: string;
  origin: string;
  badgeText: string;
  heroImage: string;
  heroAlt: string;
  tagline: string;
  bio: string;
  highlights: string[];
  accentText: string;
  accentBorder: string;
  accentBg: string;
  ctaClass: string;
  pillClass: string;
  searchQuery: string;
  socialLinks: SocialLink[];
  verifiedVideos: ArtistVideo[];
}

const ytHd = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const ARTIST_PLATFORMS: ArtistPlatformProfile[] = [
  {
    id: 'chapanore',
    name: 'Chapanore',
    akaLabel: 'Chappa Nor · Chapanore Entertainment Corporation',
    roleLabel: 'Recording Artist · Official Spotlight',
    labelName: 'Chapanore Entertainment Corporation',
    origin: 'Jamaica',
    badgeText: 'Artist Platform',
    heroImage: ytHd('h-rXkz8hD9c'),
    heroAlt: 'Chapanore — Life (Official Music Video) HD frame',
    tagline: 'Official videos, riddim visuals & streaming catalog from Chapanore.',
    bio: 'Jamaican dancehall artist Chapanore (Chappa Nor), releasing official music videos, street anthems, and riddim visuals under Chapanore Entertainment Corporation — including "Life", "Surgery", "Wire Dem", "Bus A Laugh", "Pop Smoke", and "Pay Mi".',
    highlights: ['Life (Official Video)', 'Surgery', 'Wire Dem ft. King B', 'Bus A Laugh', 'Pop Smoke', 'Pay Mi'],
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400/50',
    accentBg: 'from-[#041F17] via-[#072B22] to-[#03110D]',
    ctaClass: 'bg-emerald-400 hover:bg-emerald-300 text-[#03150E]',
    pillClass: 'bg-emerald-400/20 text-emerald-200 border-emerald-400/40',
    searchQuery: 'Chapanore official music video Jamaica',
    socialLinks: [
      {
        label: 'YouTube Channel',
        url: 'https://www.youtube.com/results?search_query=Chapanore+Entertainment+Corporation',
        kind: 'youtube',
      },
      {
        label: 'Instagram Search',
        url: 'https://www.instagram.com/explore/tags/chapanore/',
        kind: 'instagram',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'h-rXkz8hD9c',
        title: 'Chapanore — Life (Official Music Video)',
        channelName: 'Chapanore Entertainment Corporation',
        posterUrl: ytHd('h-rXkz8hD9c'),
      },
      {
        videoId: 'tdxbq1qjxhE',
        title: 'Chapanore — Surgery (Official Video)',
        channelName: 'Chapanore Entertainment Corporation',
        posterUrl: ytHd('tdxbq1qjxhE'),
      },
      {
        videoId: 'rcwZsl1ndT0',
        title: 'Chapanore x King B — Wire Dem (Official Video)',
        channelName: 'Chapanore Entertainment Corporation',
        posterUrl: ytHd('rcwZsl1ndT0'),
      },
      {
        videoId: 'nrUPSWtaLTU',
        title: 'Chapanore — Bus A Laugh (Farrout Riddim Official Video)',
        channelName: 'Chapanore Entertainment Corporation',
        posterUrl: ytHd('nrUPSWtaLTU'),
      },
      {
        videoId: 'tKlwHP1wzlo',
        title: 'Chapanore — Pop Smoke (Official Audio)',
        channelName: 'Chapanore Entertainment Corporation',
        posterUrl: ytHd('tKlwHP1wzlo'),
      },
      {
        videoId: 'kojLVTbbfvg',
        title: 'Chapanore — Pay Mi',
        channelName: 'CHAPANORE - Topic',
        posterUrl: ytHd('kojLVTbbfvg'),
      },
      {
        videoId: 'tnUzXLCHDaY',
        title: 'Chapanore — Natty Morgan Badness',
        channelName: 'CHAPANORE - Topic',
        posterUrl: ytHd('tnUzXLCHDaY'),
      },
      {
        videoId: 'szJKGEfoE-A',
        title: 'Chapanore — You Are The One',
        channelName: 'CHAPANORE - Topic',
        posterUrl: ytHd('szJKGEfoE-A'),
      },
    ],
  },
  {
    id: 'orizon-global',
    name: "Trapaneur · Orize'n Global",
    akaLabel: 'Rockcliffe Garth Pinnock · Kingston Label & Music Ecosystem',
    roleLabel: 'Artist & Record Label · Official Spotlight',
    labelName: "Orize'n Global",
    origin: 'Kingston, Jamaica',
    badgeText: 'Artist & Label',
    heroImage: ytHd('bc1PNb5wdzE'),
    heroAlt: "Trapaneur — Flip Mi Chip on Orize'n Global",
    tagline:
      "Flagship artist Trapaneur and the Orize'n Global ecosystem — featuring Vybz Kartel, Sizzla, Di Genius, Golden Rama, Sustane & OG Radio.",
    bio: "Trapaneur (Rockcliffe Garth Pinnock) is a Jamaican recording artist, songwriter, and entrepreneur leading the Orize'n Global entertainment ecosystem. Home to flagship releases including \"More Money\" ft. Vybz Kartel, the 7-track Dark EP, \"Disco Light\" (prod. DJ Fresh Air), \"World Peace\" ft. Sustane, \"SKCOR Pon Table\" (Hill & Gully Riddim, prod. Stephen \"Di Genius\" McGregor), Right Time Riddim, Sizzla studio sessions, and OG Radio.",
    highlights: [
      'More Money ft. Vybz Kartel',
      'Dark EP (7 Tracks)',
      'Disco Light (Prod. DJ Fresh Air)',
      'World Peace ft. Sustane',
      'SKCOR Pon Table (Di Genius)',
      'Right Time Riddim · Sizzla',
      'My Queen EP & MAY Gospel',
    ],
    accentText: 'text-sky-300',
    accentBorder: 'border-sky-400/50',
    accentBg: 'from-[#061826] via-[#0A2538] to-[#040D14]',
    ctaClass: 'bg-sky-400 hover:bg-sky-300 text-[#03141F]',
    pillClass: 'bg-sky-400/20 text-sky-200 border-sky-400/40',
    searchQuery: "Trapaneur Orize'n Global official video",
    socialLinks: [
      {
        label: 'orizenglobal.com & OG Radio',
        url: 'https://orizenglobal.com',
        kind: 'web',
      },
      {
        label: 'YouTube @TrapaneurSkcor',
        url: 'https://www.youtube.com/@TrapaneurSkcor',
        kind: 'youtube',
      },
      {
        label: 'YouTube @OrizenGlobal',
        url: 'https://www.youtube.com/@OrizenGlobal',
        kind: 'youtube',
      },
      {
        label: 'Instagram @orizenglobalinc',
        url: 'https://www.instagram.com/orizenglobalinc/',
        kind: 'instagram',
      },
      {
        label: 'TikTok @orizenglobal',
        url: 'https://www.tiktok.com/@orizenglobal',
        kind: 'tiktok',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'bc1PNb5wdzE',
        title: "Flip Mi Chip — Trapaneur (Orize'n Global)",
        channelName: "Orize'n Global",
        posterUrl: ytHd('bc1PNb5wdzE'),
      },
      {
        videoId: '9zBaY7S3Tak',
        title: 'Trapaneur — Right Time (Official Audio)',
        channelName: "Orize'n Global",
        posterUrl: ytHd('9zBaY7S3Tak'),
      },
      {
        videoId: 'Av1uNsjEFKg',
        title: 'SJ WeedSeed Endorses Right Time Riddim Live on Suncity Radio',
        channelName: "Orize'n Global",
        posterUrl: ytHd('Av1uNsjEFKg'),
      },
      {
        videoId: 'YIA9sAxA5so',
        title: 'Sizzla Recording This Dawning (Right Time Riddim)',
        channelName: "Orize'n Global",
        posterUrl: ytHd('YIA9sAxA5so'),
      },
      {
        videoId: 'K14H1HE0c4w',
        title: 'Trapaneur Live | Allan "Skill" Cole Memorial Tribute',
        channelName: 'TRAPANEUR',
        posterUrl: ytHd('K14H1HE0c4w'),
      },
      {
        videoId: 'k_jj6NNjl7g',
        title: 'Trapaneur — No Murder',
        channelName: 'YOUNG GEE MUZIK',
        posterUrl: ytHd('k_jj6NNjl7g'),
      },
      {
        videoId: 'rVxqVmj3WAU',
        title: 'Trapaneur — Watch Ova Me (Official Music Video)',
        channelName: 'H.I.M Liveth',
        posterUrl: ytHd('rVxqVmj3WAU'),
      },
    ],
  },
  {
    id: 'triple-d-lava-don',
    name: 'Triple D Lava Don',
    akaLabel: 'Also credited as Triple D Lava Dan',
    roleLabel: 'Reggae & Dancehall Artist · Official Spotlight',
    labelName: 'Triple D Lava Don Official',
    origin: 'Jamaica',
    badgeText: 'Artist Platform',
    heroImage: ytHd('qNKBRtqvOgM'),
    heroAlt: 'Triple D Lava Don live performance EP Believe in Yourself',
    tagline: 'Conscious dancehall, live EP performances & sound system anthems from Triple D Lava Don.',
    bio: 'Jamaican reggae and dancehall artist Triple D Lava Don (also released as Triple D Lava Dan), delivering motivational records and sound system energy including the "Believe in Yourself" EP with DJ Treasure, "From Di Gully", "Liquor in Cup", "Rainy Day", "Fada Please", and "Don’t Stop Reggae Music" with Gaby Red.',
    highlights: ['Believe in Yourself EP', 'From Di Gully', 'Liquor in Cup', 'Rainy Day', 'Fada Please', 'Mi Amor'],
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/50',
    accentBg: 'from-[#241205] via-[#311708] to-[#110803]',
    ctaClass: 'bg-amber-400 hover:bg-amber-300 text-[#1A0D02]',
    pillClass: 'bg-amber-400/20 text-amber-200 border-amber-400/40',
    searchQuery: 'Triple D Lava Dan Don official Jamaica',
    socialLinks: [
      {
        label: 'YouTube Channel',
        url: 'https://www.youtube.com/results?search_query=Triple+D+Lava+Dan+official',
        kind: 'youtube',
      },
      {
        label: 'Instagram Search',
        url: 'https://www.instagram.com/explore/tags/tripledlavadon/',
        kind: 'instagram',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'qNKBRtqvOgM',
        title: 'Triple D Lava Don — Live Performance EP "Believe in Yourself"',
        channelName: 'Triple D lava dan',
        posterUrl: ytHd('qNKBRtqvOgM'),
      },
      {
        videoId: 'fctxhrK72uU',
        title: 'Believe in Yourself — Triple D Lava Don x DJ Treasure',
        channelName: 'Dj Treasure - Topic',
        posterUrl: ytHd('fctxhrK72uU'),
      },
      {
        videoId: 'ltBrlyFxF7Y',
        title: 'Triple D Lava Don x DJ Treasure — Liquor in Cup',
        channelName: 'Triple D lava dan',
        posterUrl: ytHd('ltBrlyFxF7Y'),
      },
      {
        videoId: 'vEN5zPwkw6Q',
        title: 'Triple D Lava Don x DJ Treasure — Rainy Day',
        channelName: 'Triple D lava dan',
        posterUrl: ytHd('vEN5zPwkw6Q'),
      },
      {
        videoId: 'WjPKvol_vzM',
        title: 'Gaby Red ft. Triple D Lava Don — Don’t Stop Reggae Music',
        channelName: 'Gaby Red',
        posterUrl: ytHd('WjPKvol_vzM'),
      },
      {
        videoId: 'KyoQ9zI54oI',
        title: 'Triple D — Kush (New Single)',
        channelName: 'Triple D lava dan',
        posterUrl: ytHd('KyoQ9zI54oI'),
      },
      {
        videoId: 'UF3RzGHSwXM',
        title: 'Triple D Lava Don — Fada Please',
        channelName: 'Triple D Lava Dan - Topic',
        posterUrl: ytHd('UF3RzGHSwXM'),
      },
      {
        videoId: 'ynuvkLcjCZs',
        title: 'Triple D Lava Don — Mi Amor',
        channelName: 'Triple D Lava Dan - Topic',
        posterUrl: ytHd('ynuvkLcjCZs'),
      },
    ],
  },
];

interface ArtistSpotlightsStripProps {
  onOpenPlatform: (artistId: ArtistPlatformId) => void;
}

/**
 * Compact 3-card spotlight showcase mounted on the front page.
 * Clicking any artist opens their own dedicated standalone platform page.
 */
export function ArtistSpotlightsStrip({ onOpenPlatform }: ArtistSpotlightsStripProps) {
  return (
    <section
      id="artist-spotlights-strip"
      aria-label="Dedicated Artist Platforms and Spotlights"
      className="bg-gradient-to-br from-[#071614] via-[#0B2220] to-[#081210] border border-emerald-500/30 rounded-3xl p-5 sm:p-7 text-white shadow-2xl space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-white/10 pb-4">
        <div className="space-y-1">
          <p className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
            <Mic2 className="w-3.5 h-3.5 text-amber-400" />
            Dedicated Artist &amp; Label Platforms
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Chapanore · Trapaneur (Orize&apos;n Global) · Triple D Lava Don
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl">
            Every artist and label has their own separate spotlight page with verified HD music videos, official channels, and social links.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ARTIST_PLATFORMS.map((artist) => (
          <button
            key={artist.id}
            type="button"
            onClick={() => onOpenPlatform(artist.id)}
            className={`group text-left rounded-2xl overflow-hidden border ${artist.accentBorder} bg-gradient-to-br ${artist.accentBg} hover:-translate-y-0.5 transition-all shadow-xl flex flex-col cursor-pointer`}
          >
            <div className="relative aspect-[16/10] bg-black overflow-hidden">
              <HighResYtImage
                src={artist.heroImage}
                alt={artist.heroAlt}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
              <span
                className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${artist.pillClass}`}
              >
                {artist.badgeText}
              </span>
              <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono-num bg-black/75 text-white border border-white/15">
                {artist.verifiedVideos.length} HD clips
              </span>
              <div className="absolute bottom-3 left-3 right-3">
                <h3 className="font-display text-xl font-bold text-white leading-tight">
                  {artist.name}
                </h3>
                <p className={`text-[11px] font-semibold truncate ${artist.accentText}`}>
                  {artist.akaLabel}
                </p>
              </div>
            </div>

            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">
                {artist.tagline}
              </p>
              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/10">
                <span className="text-[11px] text-white/60 truncate">{artist.origin}</span>
                <span className={`text-xs font-bold shrink-0 ${artist.accentText}`}>
                  Open Dedicated Page →
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}

interface ArtistPlatformsHubProps {
  selectedArtistId: ArtistPlatformId;
  onSelectArtist: (artistId: ArtistPlatformId) => void;
  onBackToHome: () => void;
  onToast?: (msg: string) => void;
}

/**
 * Full standalone page view giving Chapanore, Orizon Global, and Triple D Lava Don
 * each their own separate platform, hero spotlight, verified HD catalog, and social links.
 */
export function ArtistPlatformsHub({
  selectedArtistId,
  onSelectArtist,
  onBackToHome,
  onToast,
}: ArtistPlatformsHubProps) {
  const [videosByArtist, setVideosByArtist] = useState<Record<ArtistPlatformId, ArtistVideo[]>>(() =>
    Object.fromEntries(ARTIST_PLATFORMS.map((a) => [a.id, a.verifiedVideos])) as Record<
      ArtistPlatformId,
      ArtistVideo[]
    >,
  );
  const [loadingId, setLoadingId] = useState<ArtistPlatformId | null>(null);
  const [playingVideo, setPlayingVideo] = useState<ArtistVideo | null>(null);

  const artist =
    ARTIST_PLATFORMS.find((a) => a.id === selectedArtistId) || ARTIST_PLATFORMS[0];
  const activeVideos = videosByArtist[artist.id] || artist.verifiedVideos;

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

  return (
    <div className="space-y-6">
      {/* Navigation & Separate Platform Switcher */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white border border-[#E3DAC9] rounded-2xl p-3 sm:p-4 shadow-sm">
        <button
          type="button"
          onClick={onBackToHome}
          className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0 self-start"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          Back to Live Feeds
        </button>

        <div className="flex items-center gap-2 overflow-x-auto pb-0.5 sm:pb-0">
          {ARTIST_PLATFORMS.map((p) => {
            const active = p.id === artist.id;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => onSelectArtist(p.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 border transition-all cursor-pointer ${
                  active
                    ? `${p.ctaClass} border-transparent shadow-md`
                    : 'bg-[#FAF7F0] hover:bg-[#EFE7D6] text-[#0B2523] border-[#E3DAC9]'
                }`}
              >
                <Disc3 className={`w-3.5 h-3.5 ${active ? 'animate-spin' : ''}`} />
                {p.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Standalone Artist Hero Spotlight */}
      <section
        aria-label={`${artist.name} Official Spotlight Platform`}
        className={`relative overflow-hidden rounded-3xl border ${artist.accentBorder} bg-gradient-to-br ${artist.accentBg} text-white shadow-2xl`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 p-6 sm:p-8 lg:p-10 items-center">
          <div className="lg:col-span-6 space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold border ${artist.pillClass}`}>
                <Sparkles className="w-3 h-3" />
                {artist.roleLabel}
              </span>
              <span className="text-xs text-white/70">{artist.origin}</span>
            </div>

            <div className="space-y-1">
              <h1 className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-white">
                {artist.name}
              </h1>
              <p className={`text-sm font-semibold ${artist.accentText}`}>
                {artist.akaLabel}
              </p>
            </div>

            <p className="text-sm text-white/85 leading-relaxed max-w-xl">
              {artist.bio}
            </p>

            <div className="flex flex-wrap gap-1.5">
              {artist.highlights.map((h) => (
                <span
                  key={h}
                  className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-xs text-white"
                >
                  {h}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => activeVideos[0] && setPlayingVideo(activeVideos[0])}
                className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-extrabold shadow-lg transition-transform hover:scale-[1.02] cursor-pointer ${artist.ctaClass}`}
              >
                <Play className="w-4 h-4 fill-current" />
                Play Featured Video
              </button>

              <button
                type="button"
                onClick={() => void refreshArtistVideos(artist, true)}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${loadingId === artist.id ? 'animate-spin' : ''}`} />
                Refresh Releases
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {artist.socialLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/45 hover:bg-black/75 border border-white/15 text-xs font-semibold text-white/90 transition-colors"
                >
                  {link.kind === 'web' && <Globe className="w-3.5 h-3.5 text-sky-300" />}
                  {link.kind === 'instagram' && <Instagram className="w-3.5 h-3.5 text-fuchsia-300" />}
                  {(link.kind === 'youtube' || link.kind === 'tiktok') && (
                    <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <button
              type="button"
              onClick={() => activeVideos[0] && setPlayingVideo(activeVideos[0])}
              className={`group relative w-full rounded-2xl overflow-hidden border ${artist.accentBorder} bg-black shadow-2xl cursor-pointer block`}
            >
              <div className="relative aspect-[16/9] overflow-hidden">
                <HighResYtImage
                  src={artist.heroImage}
                  alt={artist.heroAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute inset-0 flex items-center justify-center">
                  <span className={`w-16 h-16 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-110 transition-transform ${artist.ctaClass}`}>
                    <Play className="w-7 h-7 ml-0.5 fill-current" />
                  </span>
                </span>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Full Verified HD Video Catalog */}
      <section className="bg-white border border-[#E3DAC9] rounded-3xl p-5 sm:p-7 shadow-sm space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[#E3DAC9] pb-4">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0B2523] flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-[#D97706]" />
            Verified HD Music Videos &amp; Releases · {artist.name}
          </p>
          <span className="text-xs font-mono-num text-[#526562]">
            {loadingId === artist.id ? 'Refreshing...' : `${activeVideos.length} verified clips`}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {activeVideos.map((vid) => (
            <button
              key={vid.videoId}
              type="button"
              onClick={() => setPlayingVideo(vid)}
              className="group text-left rounded-2xl overflow-hidden bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] shadow-xs transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                <HighResYtImage
                  src={vid.posterUrl}
                  alt={vid.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/35 transition-colors">
                  <span className="w-10 h-10 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-lg">
                    <Play className="w-4 h-4 ml-0.5 fill-white" />
                  </span>
                </span>
              </div>
              <div className="p-3 space-y-1 flex-1">
                <p className="text-xs font-semibold text-[#0B2523] line-clamp-2 leading-snug group-hover:text-[#0F766E]">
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

      {/* Inline Full-HD Player Modal */}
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
            <div className="aspect-[16/9] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${playingVideo.videoId}?autoplay=1&rel=0`}
                title={playingVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
