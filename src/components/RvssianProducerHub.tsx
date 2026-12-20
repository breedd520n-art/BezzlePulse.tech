import { useEffect, useState } from 'react';
import {
  Award,
  Disc3,
  ExternalLink,
  Music2,
  Play,
  RefreshCw,
  Sliders,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import type { SoundtrackItem } from '../types';

interface RvssianProducerHubProps {
  onPlayTrack: (track: SoundtrackItem) => void;
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onToast: (msg: string) => void;
}

interface LiveVideoItem {
  videoId: string;
  title: string;
  channelName: string;
  durationLabel?: string;
  viewsLabel?: string;
  publishedLabel?: string;
  posterUrl: string;
}

type EntityId = 'bragga' | 'marshanz' | 'rvssian';

interface EntityProfile {
  id: EntityId;
  name: string;
  subtitle: string;
  roleLabel: string;
  labelName: string;
  location: string;
  accentBg: string;
  accentText: string;
  accentBorder: string;
  badgeClass: string;
  heroImage: string;
  heroAlt: string;
  bio: string;
  highlights: string[];
  collaborators: string[];
  searchQuery: string;
  youtubeUrl: string;
  verifiedSeedVideos: LiveVideoItem[];
  tracks: SoundtrackItem[];
}

const ytThumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const PRODUCER_FEATURED_TRACKS: SoundtrackItem[] = [
  {
    id: 'producer-bragga-deep-side',
    artist: 'Bragga Phelps',
    title: 'Deep Side Riddim',
    parishOrCity: 'Kingston, Jamaica',
    genre: 'Modern Dancehall Riddim · Bragga Phelps Records',
    musicCategory: 'dancehall',
    bpm: 100,
    riddimStyle: 'trap_yard',
    featuredSpot: true,
    pairedEnvironment: 'urban',
    vibeNote:
      'Signature modern Dancehall riddim production from Leon "Bragga Phelps" Henriques & Bragga Phelps Records (Bragga Phelps TV).',
    listenUrl: 'https://www.youtube.com/results?search_query=Bragga+Phelps+Deep+Side+Riddim',
  },
  {
    id: 'producer-marshanz-rise',
    artist: 'Marshanz ft. Bishmeezy, I Gizmo, Jamaica Income Guy, Crazy Vybz & Ssky blu',
    title: 'Rise (Marshanz Records)',
    parishOrCity: 'Jamaica · Independent Collective',
    genre: 'Dancehall / Artist & Producer Release',
    musicCategory: 'dancehall',
    bpm: 98,
    riddimStyle: 'dancehall_bounce',
    featuredSpot: true,
    pairedEnvironment: 'both',
    vibeNote:
      'Independent YouTube release from Marshanz Records bringing together Bishmeezy, I Gizmo, Jamaica Income Guy, Crazy Vybz & Ssky blu.',
    listenUrl: 'https://www.youtube.com/watch?v=HksAoiGKdcU',
  },
  {
    id: 'rvssian-cya-defeat-we',
    artist: 'Vybz Kartel',
    title: 'Cya Defeat We',
    parishOrCity: 'Kingston · Head Concussion (Prod. Rvssian)',
    genre: 'Dancehall Producer Release · Head Concussion',
    musicCategory: 'dancehall',
    bpm: 102,
    riddimStyle: 'dancehall_bounce',
    featuredSpot: true,
    pairedEnvironment: 'both',
    vibeNote:
      'Official Head Concussion Records release produced by Rvssian.',
    listenUrl: 'https://www.youtube.com/watch?v=_Uodu1mlzCE',
  },
  {
    id: 'rvssian-one-phone-call',
    artist: 'Vybz Kartel',
    title: 'One Phone Call',
    parishOrCity: 'Kingston · Crown Love Riddim (Prod. Rvssian)',
    genre: 'Dancehall Anthem · Head Concussion',
    musicCategory: 'dancehall',
    bpm: 104,
    riddimStyle: 'bashment_pulse',
    featuredSpot: true,
    pairedEnvironment: 'urban',
    vibeNote:
      'Crown Love Riddim release under Head Concussion Records by Rvssian.',
    listenUrl: 'https://www.youtube.com/watch?v=xCsleHRtOJs',
  },
];

const ENTITIES: EntityProfile[] = [
  {
    id: 'bragga',
    name: 'Bragga Phelps',
    subtitle: 'Leon "Bragga Phelps" Henriques',
    roleLabel: 'Producer · Beatmaker · Label Executive',
    labelName: 'Bragga Phelps Records / Bragga Phelps TV',
    location: 'Kingston, Jamaica',
    accentBg: 'from-emerald-950/90 via-[#072521] to-black',
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400/50',
    badgeClass: 'bg-emerald-400 text-[#031411]',
    heroImage: ytThumb('PTHHfQj69Es'),
    heroAlt: 'Real studio vibes footage from Bragga Phelps Records official YouTube channel',
    bio: 'Jamaican music producer and label executive behind Bragga Phelps Records and the Bragga Phelps TV YouTube channel. Known for hard-hitting modern dancehall riddims, instrumental volumes, and artist development.',
    highlights: ['Deep Side Riddim', 'March Wid It Riddim', 'Rich Badness Riddim'],
    collaborators: ['Ranico 197', 'Chriso', 'Penny Don', 'Alex Mobsta', 'Yung Milli'],
    searchQuery: 'Bragga Phelps Records',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Bragga+Phelps+Records',
    verifiedSeedVideos: [
      {
        videoId: 'PTHHfQj69Es',
        title: 'Studio Vibes / Bragga Phelps Records (#dripgad #braggaphelps)',
        channelName: 'Bragga Phelps Records',
        posterUrl: ytThumb('PTHHfQj69Es'),
      },
      {
        videoId: 'qsTaGkcMKYw',
        title: 'Deep Side Riddim Instrumental | Dancehall Riddim',
        channelName: 'Bragga Phelps Records',
        posterUrl: ytThumb('qsTaGkcMKYw'),
      },
      {
        videoId: '36fJv2L1xe4',
        title: 'March Wid It Riddim Instrumental | Dancehall Riddim',
        channelName: 'Bragga Phelps Records',
        posterUrl: ytThumb('36fJv2L1xe4'),
      },
    ],
    tracks: [PRODUCER_FEATURED_TRACKS[0]],
  },
  {
    id: 'marshanz',
    name: 'Marshanz',
    subtitle: 'MARSHANZ RECORDS (Mrshanz Records)',
    roleLabel: 'Independent Artist & Producer Entity',
    labelName: 'MARSHANZ RECORDS',
    location: 'Jamaica & Diaspora',
    accentBg: 'from-[#231704] via-[#1C1306] to-black',
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/55',
    badgeClass: 'bg-amber-400 text-[#1A1002]',
    heroImage: ytThumb('HksAoiGKdcU'),
    heroAlt: 'Official artwork frame from MARSHANZ RECORDS Rise release',
    bio: 'Standalone independent Jamaican artist and producer collective operating under MARSHANZ RECORDS. Driving collaborative releases like "Rise" alongside Jealay, I Gizmo, Jamaica Income Guy, Crazy Vybz, Ssky blu, and Bishmeezy.',
    highlights: ['"Rise" (Official Audio)', 'JEALAY - Hope', 'JEALAY - 45 Mi A Bring'],
    collaborators: ['JEALAY', 'I Gizmo', 'Jamaica Income Guy', 'Crazy Vybz', 'Ssky blu', 'Bishmeezy'],
    searchQuery: 'MARSHANZ RECORDS',
    youtubeUrl: 'https://www.youtube.com/results?search_query=MARSHANZ+RECORDS',
    verifiedSeedVideos: [
      {
        videoId: 'HksAoiGKdcU',
        title: 'Rise - ft. I Gizmo, Jamaica Income Guy, Crazy Vybz, Ssky blu & Bishmeezy (Official Audio)',
        channelName: 'MARSHANZ RECORDS',
        posterUrl: ytThumb('HksAoiGKdcU'),
      },
      {
        videoId: 'YQLPMBTFNbs',
        title: 'JEALAY — Hope (Marshanz)',
        channelName: 'MARSHANZ RECORDS',
        posterUrl: ytThumb('YQLPMBTFNbs'),
      },
      {
        videoId: 'uF9vcRLlbvU',
        title: 'JEALAY — 45 Mi A Bring (Official Audio)',
        channelName: 'MARSHANZ RECORDS',
        posterUrl: ytThumb('uF9vcRLlbvU'),
      },
    ],
    tracks: [PRODUCER_FEATURED_TRACKS[1]],
  },
  {
    id: 'rvssian',
    name: 'Rvssian',
    subtitle: 'Tarik Johnston',
    roleLabel: 'Super-Producer · Engineer',
    labelName: 'Head Concussion Records',
    location: 'Kingston · Miami',
    accentBg: 'from-[#081A24] via-[#0B2523] to-black',
    accentText: 'text-sky-300',
    accentBorder: 'border-sky-400/45',
    badgeClass: 'bg-sky-400 text-[#04141D]',
    heroImage: ytThumb('_Uodu1mlzCE'),
    heroAlt: 'Official Head Concussion Records release frame from Rvssian YouTube channel',
    bio: 'Founder of Head Concussion Records, renowned for shaping Dancehall’s global crossover era and engineering generational chart-toppers from Kingston to international arenas.',
    highlights: ['Cya Defeat We', 'Crown Love Riddim', 'One Phone Call'],
    collaborators: ['Vybz Kartel', 'Popcaan', 'Shenseea', 'J Balvin'],
    searchQuery: 'Rvssian Head Concussion Vybz Kartel',
    youtubeUrl: 'https://www.youtube.com/results?search_query=Rvssian+Head+Concussion',
    verifiedSeedVideos: [
      {
        videoId: '_Uodu1mlzCE',
        title: 'Vybz Kartel — Cya Defeat We | Head Concussion Records (Prod by Rvssian)',
        channelName: 'Rvssian',
        posterUrl: ytThumb('_Uodu1mlzCE'),
      },
      {
        videoId: 'xCsleHRtOJs',
        title: 'Vybz Kartel — One Phone Call | Crown Love Riddim | Head Concussion Records',
        channelName: 'Rvssian',
        posterUrl: ytThumb('xCsleHRtOJs'),
      },
    ],
    tracks: [PRODUCER_FEATURED_TRACKS[2], PRODUCER_FEATURED_TRACKS[3]],
  },
];

export function RvssianProducerHub({
  onPlayTrack,
  activeTrackId,
  isTrackPlaying,
  onToast,
}: RvssianProducerHubProps) {
  const [activeEntityId, setActiveEntityId] = useState<EntityId>('bragga');
  const [liveVideos, setLiveVideos] = useState<Record<EntityId, LiveVideoItem[]>>({
    bragga: ENTITIES[0].verifiedSeedVideos,
    marshanz: ENTITIES[1].verifiedSeedVideos,
    rvssian: ENTITIES[2].verifiedSeedVideos,
  });
  const [loadingMap, setLoadingMap] = useState<Record<EntityId, boolean>>({
    bragga: false,
    marshanz: false,
    rvssian: false,
  });
  const [modalVideo, setModalVideo] = useState<LiveVideoItem | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const fetchEntityVideos = async (entity: EntityProfile, forceToast = false) => {
    setLoadingMap((prev) => ({ ...prev, [entity.id]: true }));
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(entity.searchQuery)}&mode=music`,
      );
      if (!res.ok) throw new Error('Search unavailable');
      const data = await res.json();
      const fetched: LiveVideoItem[] = Array.isArray(data?.items)
        ? data.items.slice(0, 6)
        : [];
      if (fetched.length > 0) {
        const seen = new Set(entity.verifiedSeedVideos.map((v) => v.videoId));
        const merged = [
          ...entity.verifiedSeedVideos,
          ...fetched.filter((v) => !seen.has(v.videoId)),
        ].slice(0, 6);
        setLiveVideos((prev) => ({ ...prev, [entity.id]: merged }));
        if (forceToast) {
          onToast(`Loaded ${merged.length} verified videos for ${entity.name}.`);
        }
      } else if (forceToast) {
        onToast(`Showing verified channel releases for ${entity.name}.`);
      }
    } catch {
      if (forceToast) {
        onToast(`Showing verified channel releases for ${entity.name}.`);
      }
    } finally {
      setLoadingMap((prev) => ({ ...prev, [entity.id]: false }));
    }
  };

  useEffect(() => {
    ENTITIES.forEach((entity) => {
      void fetchEntityVideos(entity);
    });
  }, []);

  const activeEntity =
    ENTITIES.find((e) => e.id === activeEntityId) || ENTITIES[0];
  const entityVideos = liveVideos[activeEntity.id] || activeEntity.verifiedSeedVideos;
  const isLoadingActive = loadingMap[activeEntity.id];

  return (
    <section
      id="producers-artists-hub"
      aria-label="Independent Producers and Artist Entities"
      className="panel-watermark bg-gradient-to-br from-[#061816] via-[#0A2622] to-[#051210] border border-emerald-500/30 rounded-3xl p-5 sm:p-8 text-white shadow-2xl space-y-6"
    >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <p className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Separate Music Entities · Verified Channel Footage
            </p>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Bragga Phelps · Marshanz · Rvssian
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
            Every label stands separately with its own real YouTube channel releases, official audio artwork, and live searchable catalog.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {ENTITIES.map((entity) => {
            const isSelected = entity.id === activeEntityId;
            return (
              <button
                key={entity.id}
                type="button"
                onClick={() => setActiveEntityId(entity.id)}
                className={`min-h-[42px] px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer whitespace-nowrap ${
                  isSelected
                    ? `${entity.badgeClass} border-transparent shadow-lg`
                    : 'bg-white/8 hover:bg-white/16 text-white border-white/15'
                }`}
              >
                {entity.name}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3 Separate Real Identity Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {ENTITIES.map((entity) => {
          const isSelected = entity.id === activeEntityId;
          const vidCount = liveVideos[entity.id]?.length || 0;
          return (
            <button
              key={entity.id}
              type="button"
              onClick={() => setActiveEntityId(entity.id)}
              className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col bg-gradient-to-br ${entity.accentBg} ${
                isSelected
                  ? `${entity.accentBorder} ring-2 ring-white/20 shadow-xl scale-[1.01]`
                  : 'border-white/12 hover:border-white/30'
              }`}
            >
              <div className="relative h-44 overflow-hidden bg-black">
                {!failedImages[entity.id] ? (
                  <HighResYtImage
                    src={entity.heroImage}
                    alt={entity.heroAlt}
                    onError={() =>
                      setFailedImages((prev) => ({ ...prev, [entity.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F766E] to-[#071A18]" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-0.5 rounded-full text-[10px] font-bold ${entity.badgeClass}`}
                >
                  {entity.roleLabel.split(' · ')[0]}
                </span>
                <span className="absolute top-3 right-3 px-2 py-0.5 rounded-full text-[10px] font-mono-num bg-black/70 text-white border border-white/15">
                  {vidCount} verified
                </span>
                <div className="absolute bottom-3 left-3 right-3">
                  <h3 className="font-display text-lg font-bold text-white leading-tight">
                    {entity.name}
                  </h3>
                  <p className={`text-[11px] font-medium ${entity.accentText}`}>
                    {entity.labelName}
                  </p>
                </div>
              </div>
              <div className="p-3.5 flex items-center justify-between gap-2 text-xs">
                <span className="text-white/75 truncate">{entity.highlights[0]}</span>
                <span className={`font-semibold shrink-0 ${entity.accentText}`}>
                  {isSelected ? 'Viewing ●' : 'Open →'}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Entity Deep Spotlight + Real Verified YouTube Results */}
      <div
        className={`rounded-2xl border ${activeEntity.accentBorder} bg-gradient-to-br ${activeEntity.accentBg} p-5 sm:p-6 space-y-6`}
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-5 space-y-4">
            <div className="space-y-1.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${activeEntity.badgeClass}`}>
                  {activeEntity.roleLabel}
                </span>
                <span className="text-[11px] text-white/70">{activeEntity.location}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white">
                {activeEntity.name}
              </h3>
              <p className={`text-xs font-semibold ${activeEntity.accentText}`}>
                {activeEntity.subtitle} · {activeEntity.labelName}
              </p>
            </div>

            <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
              {activeEntity.bio}
            </p>

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
                <Sliders className="w-3.5 h-3.5" />
                Notable Releases &amp; Riddims
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeEntity.highlights.map((item) => (
                  <span
                    key={item}
                    className="px-2.5 py-1 rounded-lg bg-white/10 border border-white/15 text-xs text-white"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-[11px] font-bold uppercase tracking-wider text-white/60 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Collaborators &amp; Roster
              </p>
              <div className="flex flex-wrap gap-1.5">
                {activeEntity.collaborators.map((name) => (
                  <span
                    key={name}
                    className="px-2.5 py-1 rounded-lg bg-black/40 border border-white/10 text-[11px] text-white/85"
                  >
                    {name}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-2 pt-1">
              {activeEntity.tracks.map((track) => {
                const playing = activeTrackId === track.id && isTrackPlaying;
                return (
                  <div
                    key={track.id}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-black/50 border border-white/15"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <Disc3 className={`w-4 h-4 shrink-0 ${activeEntity.accentText} ${playing ? 'animate-spin' : ''}`} />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-white truncate">
                          {track.title}
                        </p>
                        <p className="text-[10px] text-white/65 truncate">
                          {track.bpm} BPM · +$0.05 USDC / stream
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        onPlayTrack(track);
                        onToast(`Playing ${activeEntity.name}: ${track.title}`);
                      }}
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer shrink-0 ${
                        playing ? 'bg-amber-500 text-black' : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                      }`}
                    >
                      <Play className={`w-3.5 h-3.5 ${playing ? 'fill-black' : 'fill-white'}`} />
                      {playing ? 'Playing' : 'Play'}
                    </button>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <a
                href={activeEntity.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/15 transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open {activeEntity.name} on YouTube
              </a>
              <button
                type="button"
                onClick={() => void fetchEntityVideos(activeEntity, true)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-black/50 hover:bg-black/70 text-xs font-semibold text-white border border-white/15 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingActive ? 'animate-spin' : ''}`} />
                Refresh Releases
              </button>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <div className="flex items-center justify-between gap-2">
              <p className="text-xs font-bold uppercase tracking-wider text-white/80 flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                Verified Channel Releases · {activeEntity.name}
              </p>
              <span className="text-[11px] font-mono-num text-white/60">
                {isLoadingActive ? 'Updating...' : `${entityVideos.length} verified videos`}
              </span>
            </div>

            {entityVideos.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {entityVideos.map((vid) => (
                  <button
                    key={vid.videoId}
                    type="button"
                    onClick={() => setModalVideo(vid)}
                    className="group text-left rounded-2xl overflow-hidden bg-black/50 border border-white/12 hover:border-amber-400/70 transition-all cursor-pointer flex flex-col"
                  >
                    <div className="relative aspect-[16/9] bg-black overflow-hidden">
                      <HighResYtImage
                        src={vid.posterUrl}
                        alt={vid.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                      <span className="absolute inset-0 flex items-center justify-center opacity-85 group-hover:opacity-100">
                        <span className="w-11 h-11 rounded-full bg-amber-500/95 text-black flex items-center justify-center shadow-lg">
                          <Play className="w-5 h-5 ml-0.5 fill-black" />
                        </span>
                      </span>
                      {vid.durationLabel && (
                        <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono-num text-white">
                          {vid.durationLabel}
                        </span>
                      )}
                    </div>
                    <div className="p-3 space-y-1 flex-1">
                      <p className="text-xs font-semibold text-white line-clamp-2 leading-snug group-hover:text-amber-300 transition-colors">
                        {vid.title}
                      </p>
                      <p className="text-[11px] text-white/65 truncate">
                        {vid.channelName}
                        {vid.viewsLabel ? ` · ${vid.viewsLabel}` : ''}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-white/20 bg-black/30 p-6 text-center space-y-3">
                <Music2 className="w-8 h-8 text-amber-300 mx-auto" />
                <a
                  href={activeEntity.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-amber-500 text-black text-xs font-bold"
                >
                  Open YouTube Search
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {modalVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={modalVideo.title}
          onClick={() => setModalVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#071A18] border border-white/20 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {modalVideo.title}
                </p>
                <p className="text-xs text-emerald-300 truncate">
                  {modalVideo.channelName}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setModalVideo(null)}
                aria-label="Close video player"
                className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="aspect-[16/9] bg-black">
              <iframe
                src={`https://www.youtube.com/embed/${modalVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                title={modalVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
