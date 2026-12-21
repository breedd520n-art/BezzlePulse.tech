import { useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Flame,
  Instagram,
  Pause,
  Play,
  Radio,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';
import type { SoundtrackItem } from '../types';

export interface MixtapeIconVideo {
  videoId: string;
  title: string;
  channelName: string;
}

export interface MixtapeIconProfile {
  id: string;
  name: string;
  aka: string;
  origin: string;
  signature: string;
  bio: string;
  heroVideoId: string;
  youtubeUrl: string;
  instagramUrl: string;
  mixes: MixtapeIconVideo[];
  trackId: string;
}

export const FIRE_MIXTAPE_ICONS: MixtapeIconProfile[] = [
  {
    id: 'cd-banging',
    name: 'CD Banging',
    aka: 'CD BANGING · Mr. Banging',
    origin: 'Kingston, Jamaica · Global Sound Circuit',
    signature: 'Money Man · Murder Dem · Spin U Roll · Island Vibes',
    bio: 'Jamaican dancehall selector and mixtape producer CD Banging (AKA Mr. Banging) known for continuous hardcore juggling tapes, original releases with Simply Divine & Jjaingotti, and nonstop party sets on YouTube, Audiomack, and Mixcloud.',
    heroVideoId: '_ffhw65z7hs',
    youtubeUrl: 'https://www.youtube.com/results?search_query=CD+Banging+Dancehall+Mix',
    instagramUrl: 'https://www.instagram.com/explore/tags/cdbanging/',
    trackId: 'mixtape-cd-banging-money-man',
    mixes: [
      {
        videoId: '_ffhw65z7hs',
        title: 'CD BANGING — Money Man Dancehall Mix',
        channelName: 'CD BANGING',
      },
      {
        videoId: 'BIJxh-S7Vug',
        title: 'CD BANGING — Murder Dem Dancehall Mix',
        channelName: 'CD BANGING',
      },
      {
        videoId: 'nQR15Aw5UIA',
        title: 'CD BANGING (Mr. Banging) & Jjaingotti — Spin U Roll',
        channelName: 'CD BANGING',
      },
      {
        videoId: '3eGKuaBQpuM',
        title: 'Simply Divine feat. CD Banging — Island Vibes',
        channelName: 'Jahdoniai Records',
      },
    ],
  },
  {
    id: 'dj-kenny',
    name: 'DJ Kenny',
    aka: 'Bad Bad Kenny · @realdjkenny',
    origin: 'Jamaica · Mixtape King',
    signature: 'MixFix 2026 · Money Walk · Businessman · No Question',
    bio: 'Widely hailed as one of Jamaica’s premier street mixtape DJs, DJ Kenny drives island-wide taxi, street dance, and diaspora speakers with his signature MixFix 2026 series featuring Vybz Kartel, Masicka, Skillibeng, Chronic Law, and Valiant.',
    heroVideoId: '6ll7JZOXHgk',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Kenny+MixFix+2026',
    instagramUrl: 'https://www.instagram.com/realdjkenny/',
    trackId: 'mixtape-dj-kenny-money-walk',
    mixes: [
      {
        videoId: '6ll7JZOXHgk',
        title: 'DJ Kenny — Money Walk (MixFix 2026)',
        channelName: 'Bad Bad Kenny',
      },
      {
        videoId: '--OJwz_hWfc',
        title: 'DJ Kenny — Businessman (MixFix 2026)',
        channelName: 'Bad Bad Kenny',
      },
      {
        videoId: 'tSsmTcfwD3c',
        title: 'DJ Kenny — No Question (MixFix 2026)',
        channelName: 'Bad Bad Kenny',
      },
      {
        videoId: 'pI1201P-WwE',
        title: 'DJ Kenny — Every Case (Dancehall MixFix 2026)',
        channelName: 'Bad Bad Kenny',
      },
    ],
  },
  {
    id: 'dj-don',
    name: 'DJ Don Kingston',
    aka: 'DJ Don · @djdonkingston_cdmix',
    origin: 'Kingston, Jamaica',
    signature: 'Dons Anthem 2026 · What a Hell 2026 · Claim It · Vol. 185',
    bio: 'Kingston selector DJ Don (DJ Don Kingston) delivers high-velocity street juggling and full-length CD mixes packed with Vybz Kartel, Masicka, Chronic Law, Alkaline, and Valiant anthems.',
    heroVideoId: 'vLXv7LUMHH8',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Don+Kingston+Dancehall+Mix+2026',
    instagramUrl: 'https://www.instagram.com/djdonkingston_cdmix/',
    trackId: 'mixtape-dj-don-dons-anthem',
    mixes: [
      {
        videoId: 'vLXv7LUMHH8',
        title: 'DJ Don Kingston — Dons Anthem Dancehall Mix 2026',
        channelName: 'Dj Don Kingston',
      },
      {
        videoId: 'ZZvHB08ow1Y',
        title: 'DJ Don Kingston — What a Hell Dancehall Mix 2026',
        channelName: 'Dj Don Kingston',
      },
      {
        videoId: 'xawSq1DqYC4',
        title: 'DJ Don Kingston — Claim It Dancehall Mix',
        channelName: 'Dj Don Kingston',
      },
      {
        videoId: 'r90jLihC4oc',
        title: 'DJ Don Kingston — Dancehall Mix Vol. 185 (Raw)',
        channelName: 'Dj Don Kingston',
      },
    ],
  },
  {
    id: 'dj-fire-chief',
    name: 'DJ Fire Chief',
    aka: 'Fire Chief · Downtown Kingston Selector',
    origin: 'Downtown Kingston, Jamaica',
    signature: 'Downtown Kingston Takeover · Run Bout Yah · Fire Remix',
    bio: 'Fire-spitting Jamaican dancehall selector DJ Fire Chief known for explosive live sound sessions like "Downtown Kingston Takeover" with DJ CD King, classic mixtapes like "Run Bout Yah", and high-heat club remixes.',
    heroVideoId: 'yv7lDENenuw',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Fire+Chief+Dancehall',
    instagramUrl: 'https://www.instagram.com/explore/tags/djfirechief/',
    trackId: 'mixtape-dj-fire-chief-takeover',
    mixes: [
      {
        videoId: 'yv7lDENenuw',
        title: 'Downtown Kingston Takeover — DJ CD King & DJ Fire Chief',
        channelName: 'DJ CD KING',
      },
      {
        videoId: 'WZp5Ma94sSE',
        title: 'DJ Fire Chief — Run Bout Yah Dancehall Mix',
        channelName: 'DANCEHALL STARS 876',
      },
      {
        videoId: 'EXpEbRNKJYE',
        title: 'DJ Fire Chief — Getting Started Live Set',
        channelName: 'Dj fire chief',
      },
      {
        videoId: 'eBibRTxi2PU',
        title: 'DJ Fire Chief — Club Remix Session',
        channelName: 'Dj fire chief',
      },
    ],
  },
  {
    id: 'dj-shawn-13',
    name: 'DJ Shawn 13',
    aka: 'Boasy Tuesdays · Rags 2 Riches Crown Selector',
    origin: 'Kingston, Jamaica · Global Circuit',
    signature: 'Boasy Tuesdays · Rags 2 Riches · Feel Good Early Thursdays',
    bio: 'Kingston selector icon DJ Shawn 13 turning up Boasy Tuesdays alongside Boom Boom and Feel Good Early Thursdays with Bounty Killer & DJ Skeng, dropping Reggae Segments and nonstop party juggling.',
    heroVideoId: 'osX__MIgP14',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Shawn+13+Jamaica+Boasey+Tuesdays',
    instagramUrl: 'https://www.instagram.com/explore/tags/djshawn13/',
    trackId: 'mixtape-dj-shawn-13-boasy',
    mixes: [
      {
        videoId: 'osX__MIgP14',
        title: 'DJ SHAWN 13 — Rags 2 Riches (Live Selection)',
        channelName: 'The Original Dancehall Channel',
      },
      {
        videoId: 'zCuzz6OJgLA',
        title: 'Boasy Tuesdays — DJ Shawn 13 & Boom Boom',
        channelName: 'The Original Dancehall Channel',
      },
      {
        videoId: 'agvjyLz2ipI',
        title: 'DJ Shawn 13 — Reggae Segment @ Boasey Tuesdays',
        channelName: 'Nighthawk Social Media Tv.',
      },
      {
        videoId: 'JpEFt8cKojk',
        title: 'Bounty Killer, DJ Skeng & DJ Shawn 13 @ Feel Good Early Thursdays',
        channelName: 'Nighthawk Social Media Tv.',
      },
    ],
  },
  {
    id: 'dj-treasure',
    name: 'DJ Treasure',
    aka: 'The Mixtape Emperor · Money Pallet & Triple D',
    origin: 'Jamaica · Global Digital Powerhouse',
    signature: 'Dancehall Mix 2026 Vol. 3 · Just Drop Fridays',
    bio: 'Digital dancehall powerhouse DJ Treasure ("The Mixtape Emperor") connects Kingston street culture with millions of global listeners through 2026 mixtape drops and artist collaborations.',
    heroVideoId: '1Ru9lS1U0lM',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Treasure+Dancehall+Mix+2026',
    instagramUrl: 'https://www.instagram.com/explore/tags/djtreasure/',
    trackId: 'money-pallet-dj-treasure-live',
    mixes: [
      {
        videoId: '1Ru9lS1U0lM',
        title: 'DJ Treasure — Dancehall Mix 2026 Vol. 3',
        channelName: 'DJ Treasure',
      },
      {
        videoId: 'iv9h63FmkdM',
        title: 'DJ Treasure — Best of Dancehall Songs',
        channelName: 'DJ Treasure',
      },
    ],
  },
  {
    id: 'dj-karim',
    name: 'DJ Karim',
    aka: 'Stainless Records · R.O.T.M',
    origin: 'Kingston, Jamaica',
    signature: 'Return Of The Mixtape 2026 · CNTRL Live Mix',
    bio: 'Hit-making producer and selector DJ Karim (Stainless Records) bridges classic Reggae Gold eras with his high-powered 2026 "Return Of The Mixtape" (R.O.T.M) and CNTRL live mixes.',
    heroVideoId: 'OnUFkkFnrjY',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Karim+Stainless+Mix+2026',
    instagramUrl: 'https://www.instagram.com/explore/tags/djkarim/',
    trackId: 'mixtape-dj-karim-rotm',
    mixes: [
      {
        videoId: 'OnUFkkFnrjY',
        title: 'DJ Karim Stainless — R.O.T.M (Return Of The Mixtape) 2026',
        channelName: 'DJ KARIM',
      },
      {
        videoId: 'wtjy7SxyV8Q',
        title: 'DJ Karim Stainless — CNTRL 2026 Live Mix',
        channelName: 'DJ KARIM',
      },
    ],
  },
  {
    id: 'dj-frass',
    name: 'DJ Frass',
    aka: 'DJ Frass Records · Hit Producer & Mixtape Don',
    origin: 'Kingston, Jamaica',
    signature: 'Dancehall Night Riddim · Gwaan Bad Riddim',
    bio: 'Powerhouse producer and selector DJ Frass brings together Vybz Kartel, Mavado, Popcaan, and I-Octane catalog hits into nonstop riddim mixtapes.',
    heroVideoId: '16TS-XgHp1s',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Frass+Records+Mix',
    instagramUrl: 'https://www.instagram.com/explore/tags/djfrass/',
    trackId: 'mixtape-dj-frass-riddim',
    mixes: [
      {
        videoId: '16TS-XgHp1s',
        title: 'DJ Frass Records — Dancehall Night Riddim Mix',
        channelName: 'Drop Di Riddim Mixes',
      },
      {
        videoId: 'kUfJYLylxrg',
        title: 'DJ Frass Records — Gwaan Bad Riddim Mix',
        channelName: 'Maticalise Music Master',
      },
    ],
  },
  {
    id: 'zj-liquid',
    name: 'ZJ Liquid',
    aka: 'H2O · Zip 103 FM & ZJ Liquid Music',
    origin: 'Kingston, Jamaica',
    signature: 'New Dancehall Mix 2026 Vol. 20 · Vol. 5',
    bio: 'Radio and mixtape titan ZJ Liquid keeps Kingston’s airwaves and YouTube playlists blazing with continuous 2026 Dancehall mixtape volumes.',
    heroVideoId: 'ErzqoW2dIQU',
    youtubeUrl: 'https://www.youtube.com/results?search_query=ZJ+Liquid+New+Dancehall+Mix+2026',
    instagramUrl: 'https://www.instagram.com/explore/tags/zjliquid/',
    trackId: 'mixtape-zj-liquid-2026',
    mixes: [
      {
        videoId: 'ErzqoW2dIQU',
        title: 'ZJ Liquid — New Dancehall Mix 2026 Vol. 20.0',
        channelName: 'ZJ Liquid Music',
      },
      {
        videoId: 'OEmzIfEyVGc',
        title: 'ZJ Liquid — New Dancehall Mix 2026 Vol. 5',
        channelName: 'ZJ Liquid Music',
      },
    ],
  },
  {
    id: 'dj-smoke',
    name: 'DJ Smoke & DJ Fire Links',
    aka: 'Renaissance Sound & Hot Mondays Legends',
    origin: 'Kingston, Jamaica · Global Clash Circuit',
    signature: 'Renaissance Dubplate Mix · Fire Links vs Mighty Crown',
    bio: 'Sound-system royalty DJ Smoke (Renaissance Sound) and Fire Links bring razor-sharp dubplate juggling, 90s Dancehall nostalgia, and clash energy.',
    heroVideoId: 'DWMu8DcvQLk',
    youtubeUrl: 'https://www.youtube.com/results?search_query=DJ+Smoke+Renaissance+Fire+Links+Mix',
    instagramUrl: 'https://www.instagram.com/explore/tags/renaissancesound/',
    trackId: 'mixtape-dj-smoke-renaissance',
    mixes: [
      {
        videoId: 'DWMu8DcvQLk',
        title: 'DJ Smoke — Renaissance Sound 90s Dancehall Dubplate Mix',
        channelName: 'Wah Gwaan Ent',
      },
      {
        videoId: '173fS36z6H4',
        title: 'DJ Fire Links Juggling vs Mighty Crown (Sound Clash)',
        channelName: 'LB DA BOSS VIDEOS',
      },
    ],
  },
];

interface MixtapeIconsBillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack: (track: SoundtrackItem) => void;
  onTriggerGlobalBlast?: () => void;
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function MixtapeIconsBillboard({
  onToast,
  onPlayTrack,
  onTriggerGlobalBlast,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: MixtapeIconsBillboardProps) {
  const [selectedDjId, setSelectedDjId] = useState<string>(FIRE_MIXTAPE_ICONS[0].id);
  const [playingMix, setPlayingMix] = useState<MixtapeIconVideo | null>(null);

  const activeDj =
    FIRE_MIXTAPE_ICONS.find((dj) => dj.id === selectedDjId) || FIRE_MIXTAPE_ICONS[0];

  const pairedTrack =
    tracks.find((t) => t.id === activeDj.trackId) ||
    tracks.find((t) => t.artist.toLowerCase().includes(activeDj.name.split(' ')[0].toLowerCase())) ||
    tracks[0];

  const isPlayingPaired =
    Boolean(pairedTrack) && activeTrackId === pairedTrack?.id && isTrackPlaying;

  const headlinerFour = FIRE_MIXTAPE_ICONS.slice(0, 4);

  return (
    <div id="mixtape-icons-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Fire Mixtape Icons Billboard: CD Banging, DJ Kenny, DJ Don, DJ Fire Chief & Legends"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-orange-400/60 bg-gradient-to-br from-[#190804] via-[#280D05] to-[#081512] text-white p-6 sm:p-10 shadow-[0_28px_80px_-20px_rgba(249,115,22,0.45)] space-y-7"
      >
        {/* Header Row */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
              <span>Fire Mixtape Icons · Jamaican Juggling Legends</span>
              <span aria-hidden="true">·</span>
              <span>Nonstop Dancehall &amp; Reggae Mixes</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
              CD Banging, DJ Kenny, DJ Don, DJ Fire Chief, DJ Shawn 13 &amp; Mixtape Kings
            </h2>
            <p className="text-sm text-orange-100/85 leading-relaxed">
              Verified Jamaican mixtape icons blowing up worldwide — spin mixes from{' '}
              <strong className="text-white">CD Banging</strong>,{' '}
              <strong className="text-white">DJ Kenny</strong>,{' '}
              <strong className="text-white">DJ Don Kingston</strong>,{' '}
              <strong className="text-white">DJ Fire Chief</strong>,{' '}
              <strong className="text-white">DJ Shawn 13</strong>,{' '}
              <strong className="text-white">DJ Treasure</strong>,{' '}
              <strong className="text-white">DJ Karim</strong>,{' '}
              <strong className="text-white">DJ Frass</strong>,{' '}
              <strong className="text-white">ZJ Liquid</strong>,{' '}
              <strong className="text-white">DJ Smoke</strong> &amp;{' '}
              <strong className="text-white">Fire Links</strong>.
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              onTrackAnalytics?.('blowup_mixtape_icons', 'Blow Up Mixtape Icons Globally', 1);
              onToast?.('🔥 Blasting CD Banging, DJ Kenny, DJ Don & DJ Fire Chief worldwide!');
              onTriggerGlobalBlast?.();
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-500 to-rose-500 text-[#1A0D02] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(249,115,22,0.55)] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <Zap className="w-4 h-4 fill-current shrink-0" />
            Blow Up All Mixtape Icons
          </button>
        </div>

        {/* Interactive DJ Switcher Tabs */}
        <div
          role="tablist"
          aria-label="Select Mixtape DJ Icon"
          className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
        >
          {FIRE_MIXTAPE_ICONS.map((dj) => {
            const active = dj.id === activeDj.id;
            return (
              <button
                key={dj.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedDjId(dj.id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer border ${
                  active
                    ? 'bg-orange-500 text-white border-amber-300 shadow-lg'
                    : 'bg-black/45 text-orange-100/85 border-white/15 hover:bg-black/75'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                {dj.name}
              </button>
            );
          })}
        </div>

        {/* Main Active DJ Spotlight Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Hero Mix Video Card */}
          <div className="lg:col-span-5 flex flex-col">
            <button
              type="button"
              onClick={() => setPlayingMix(activeDj.mixes[0])}
              className="group relative flex-1 min-h-[260px] rounded-2xl overflow-hidden border border-orange-400/50 bg-black text-left shadow-2xl cursor-pointer"
            >
              <HighResYtImage
                src={`https://i.ytimg.com/vi/${activeDj.heroVideoId}/maxresdefault.jpg`}
                alt={activeDj.mixes[0].title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent" />
              <span className="absolute inset-0 flex items-center justify-center">
                <span className="w-16 h-16 rounded-full bg-orange-500 hover:bg-amber-400 text-white flex items-center justify-center shadow-[0_0_32px_rgba(249,115,22,0.75)] group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 ml-0.5 fill-white" />
                </span>
              </span>
              <div className="pointer-events-none absolute bottom-4 left-4 right-4 space-y-1">
                <p className="text-xs font-medium text-amber-300 truncate">{activeDj.aka}</p>
                <p className="font-display text-2xl font-black text-white leading-tight">
                  {activeDj.name}
                </p>
                <p className="text-xs text-white/80 line-clamp-1">{activeDj.mixes[0].title}</p>
              </div>
            </button>
          </div>

          {/* Right Bio, Mixes Grid, Audio Player & Share */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-black/45 border border-white/12 p-5">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-medium">
                <span>{activeDj.origin}</span>
                <span aria-hidden="true">·</span>
                <span>{activeDj.signature}</span>
              </div>
              <p className="text-sm text-white/85 leading-relaxed">{activeDj.bio}</p>
            </div>

            {/* Verified Mixtape Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {activeDj.mixes.map((mix) => (
                <button
                  key={mix.videoId}
                  type="button"
                  onClick={() => setPlayingMix(mix)}
                  className="group flex items-center gap-3 p-2.5 rounded-xl bg-white/5 hover:bg-white/12 border border-white/10 hover:border-amber-400/60 transition-all text-left cursor-pointer"
                >
                  <div className="relative w-24 aspect-video rounded-lg overflow-hidden bg-black shrink-0">
                    <HighResYtImage
                      src={`https://i.ytimg.com/vi/${mix.videoId}/maxresdefault.jpg`}
                      alt={mix.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                      <Play className="w-4 h-4 text-white fill-white" />
                    </span>
                  </div>
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-xs font-bold text-white line-clamp-2 group-hover:text-amber-300">
                      {mix.title}
                    </p>
                    <p className="text-[11px] text-white/60 truncate">{mix.channelName}</p>
                  </div>
                </button>
              ))}
            </div>

            {/* Action Buttons + Share Bar */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2.5">
                {pairedTrack && (
                  <button
                    type="button"
                    onClick={() => {
                      onPlayTrack(pairedTrack);
                      onTrackAnalytics?.('mixtape_audio_play', `Played ${activeDj.name}`, 1);
                    }}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-black transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isPlayingPaired ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Disc3 className="w-3.5 h-3.5" />
                    )}
                    {isPlayingPaired ? `Pause ${activeDj.name}` : `Play ${activeDj.name} Sound`}
                  </button>
                )}

                <a
                  href={activeDj.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-amber-300" />
                  More {activeDj.name} Mixes
                </a>

                <a
                  href={activeDj.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-semibold text-white whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5 text-rose-300" />
                  Instagram
                </a>
              </div>

              <UniversalShareBar
                title={`${activeDj.name} — Fire Jamaican Mixtape Icon (${activeDj.signature})`}
                url={`https://www.youtube.com/watch?v=${activeDj.heroVideoId}`}
                text={`Stream ${activeDj.name} (${activeDj.aka}) mixtapes on BezzlePulse!`}
                imageUrl={`https://i.ytimg.com/vi/${activeDj.heroVideoId}/hqdefault.jpg`}
                targetId={`mixtape-icon-${activeDj.id}`}
                variant="compact-dark"
                showPulseLogoBtn
                label={`Share ${activeDj.name}`}
                onToast={onToast}
              />
            </div>
          </div>
        </div>

        {/* Always-Visible Headliner Four Strip: CD Banging · DJ Kenny · DJ Don · DJ Fire Chief */}
        <div className="space-y-3 pt-2 border-t border-white/10">
          <div className="flex items-center justify-between gap-2 text-xs text-amber-300 font-semibold">
            <span className="flex items-center gap-1.5">
              <Radio className="w-3.5 h-3.5" />
              Headliner Mixtape Icons · Instant Play
            </span>
            <span className="text-white/60 font-mono">{FIRE_MIXTAPE_ICONS.length} Mixtape DJs Live</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {headlinerFour.map((dj) => (
              <div
                key={`head-${dj.id}`}
                className="rounded-2xl overflow-hidden bg-black/55 border border-white/12 hover:border-amber-400/60 transition-all flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedDjId(dj.id);
                    setPlayingMix(dj.mixes[0]);
                  }}
                  className="group relative aspect-video w-full bg-black overflow-hidden text-left cursor-pointer"
                >
                  <HighResYtImage
                    src={`https://i.ytimg.com/vi/${dj.heroVideoId}/maxresdefault.jpg`}
                    alt={dj.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="w-10 h-10 rounded-full bg-orange-500 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                      <Play className="w-4 h-4 ml-0.5 fill-white" />
                    </span>
                  </span>
                  <div className="absolute bottom-2.5 left-3 right-3">
                    <p className="font-display text-base font-bold text-white truncate">
                      {dj.name}
                    </p>
                    <p className="text-[11px] text-amber-300 truncate">{dj.aka}</p>
                  </div>
                </button>
                <div className="p-3 space-y-2">
                  <p className="text-[11px] text-white/75 line-clamp-1">{dj.signature}</p>
                  <div className="flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedDjId(dj.id)}
                      className="text-xs font-bold text-amber-300 hover:underline cursor-pointer whitespace-nowrap"
                    >
                      Open All Mixes →
                    </button>
                    <Sparkles className="w-3.5 h-3.5 text-orange-400 shrink-0" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Inline Mixtape Player Modal */}
        {playingMix && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={playingMix.title}
            onClick={() => setPlayingMix(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#110804] border border-orange-400/40 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{playingMix.title}</p>
                  <p className="text-xs text-amber-300 truncate">{playingMix.channelName}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPlayingMix(null)}
                  aria-label="Close mixtape player"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${playingMix.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                  title={playingMix.title}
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
