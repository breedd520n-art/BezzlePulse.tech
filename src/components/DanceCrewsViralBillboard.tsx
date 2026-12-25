import { useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Facebook,
  Flame,
  Instagram,
  Pause,
  Play,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import type { SoundtrackItem } from '../types';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface CrewVideoClip {
  videoId: string;
  title: string;
  channelName: string;
  mp4Url?: string;
}

interface DanceCrewBillboardCard {
  id: string;
  name: string;
  akaLabel: string;
  origin: string;
  leadVideoId: string;
  leadVideoTitle: string;
  channelName: string;
  summary: string;
  instagramUrl: string;
  facebookUrl: string;
  extraVideos: CrewVideoClip[];
  accentBorder: string;
  accentText: string;
  ctaBg: string;
}

const DANCE_CREW_BILLBOARD_CARDS: DanceCrewBillboardCard[] = [
  {
    id: 'active-dancers-esty',
    name: 'Active Dancers — Lionel, Gary & Christopher Esty',
    akaLabel: '"The Viral Dancing Rastas" · #FullyActive · #CRUSHDEM',
    origin: 'Gibbs Hill, St. Mary, Jamaica → New York & Paris',
    leadVideoId: '7MxSSzpMSUo',
    leadVideoTitle: 'CRUSH DEM is the name of the Routine #FullyActive Energy',
    channelName: 'Active Dancers',
    summary:
      'Found & blown up! The three Esty brothers — Lionel Esty, Gary Esty & Christopher Esty — rocking crisp all-white synchronized Rasta routines from Passa Passa to New York, Paris & viral reels worldwide.',
    instagramUrl: 'https://www.instagram.com/explore/tags/activedancers/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Lionel%20Esty%20Active%20Dancers',
    extraVideos: [
      {
        videoId: 'donbIJkq4hM',
        title: 'Entertainment is what we do #FullyActive fun time again',
        channelName: 'Active Dancers',
      },
      {
        videoId: 'COUkVrif39E',
        title: 'Active Dancers || The Viral Dancing Rastas — Toast',
        channelName: 'JAHNEIL',
      },
      {
        videoId: 'Y7bErTvd3E8',
        title: 'Sizzla, David Rodigan, Active Dancers — Onstage In NY',
        channelName: 'Onstage TV',
      },
    ],
    accentBorder: 'border-amber-400/65',
    accentText: 'text-amber-300',
    ctaBg: 'bg-amber-400 hover:bg-amber-300 text-[#1A0E02]',
  },
  {
    id: 'skully-skankaz',
    name: 'Skully · Donn Skankaz Workshop Tour',
    akaLabel: '@skully_donnskankaz · Granada, Spain (Dec 19) · Europe Tour',
    origin: 'Kingston, Jamaica → Granada, Spain & Europe 🌍',
    leadVideoId: 'CNJpsgRn4Tc',
    leadVideoTitle: 'Chin Overload Skankaz (Jamaica) ft. White Lions',
    channelName: 'WLIONS TV',
    summary:
      'DANCEHALL IS NOW: Foundational Skankaz pioneer @skully_donnskankaz leading the Donn Skankaz Workshop Tour in Granada, Spain (Dec 19), across Europe & worldwide.',
    instagramUrl: 'https://www.instagram.com/skully_donnskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Skull%20Donn%20Skankaz',
    extraVideos: [
      {
        videoId: 'skully-granada-dec19',
        title: 'LIVE: @skully_donnskankaz — Granada, Spain Workshop (Dec 19)',
        channelName: 'Donn Skankaz Workshop Tour · Europe',
        mp4Url: '/assets/aistudio/VID-20261221-WA0020_724d61c4.mp4',
      },
      {
        videoId: 'Z2i2EeWpcsI',
        title: 'Dancehall Moves by Overload Skankaz (Smooth Vibes)',
        channelName: 'BronxDS',
      },
      {
        videoId: 'wpPzPGexLJY',
        title: 'Oshane Overload Skankaz | Jamaican Dancehall Moves',
        channelName: 'Dancehall Ketch Up',
      },
    ],
    accentBorder: 'border-amber-400/55',
    accentText: 'text-amber-300',
    ctaBg: 'bg-amber-400 hover:bg-amber-300 text-[#1A0E02]',
  },
  {
    id: 'skankaz-collective',
    name: 'Skankaz Movement Worldwide',
    akaLabel: 'Overload · Cleanstep · Smashing · Venom · Fresh King',
    origin: 'Spanish Town, Portmore & Downtown Kingston',
    leadVideoId: 'DomeRQetANw',
    leadVideoTitle: 'Overload Skankaz — #Forever (Official Dance Move)',
    channelName: 'OVERLOAD SKANKAZ',
    summary:
      'The powerhouse Jamaican Skankaz movement unifying Overload Skankaz, Cleanstep Skankaz ("Wull 1"), Smashing Skankaz, Venom Skankaz, Nuh Laugh & Fresh King.',
    instagramUrl: 'https://www.instagram.com/explore/tags/overloadskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Overload%20Skankaz%20Jamaica',
    extraVideos: [
      {
        videoId: 'OEjLvDCT6d4',
        title: 'Cleanstep Skankaz — New Dancehall Hot Move "Wull 1"',
        channelName: 'Cleanstep Skankaz',
      },
      {
        videoId: 'c0inF6li4GU',
        title: 'Londy Smashing Skankaz ft. Vybz Kartel — Mad Dawg Settings',
        channelName: 'Oshane Gilzene',
      },
      {
        videoId: 'WA0_9mJquEw',
        title: 'Mavado — Movie Star ft. Venom Skankaz & Drastik Starz',
        channelName: 'Choviz Kloset',
      },
    ],
    accentBorder: 'border-emerald-400/55',
    accentText: 'text-emerald-300',
    ctaBg: 'bg-emerald-400 hover:bg-emerald-300 text-[#021C16]',
  },
  {
    id: 'colo-colo-legend',
    name: 'Colo Colo',
    akaLabel: 'Mr. RumRam · Bogle Era Street Legend',
    origin: 'Kingston Street Sessions, Jamaica',
    leadVideoId: 'S_dN48MbRc0',
    leadVideoTitle: 'Colo Colo still have it enuh | Bogle & Dancehall Party Jamaica',
    channelName: 'Dancehall Ketch Up',
    summary:
      'Untouchable Jamaican street dance pioneer Colo Colo famous for "RumRam", Bogle-era party energy, and timeless dancefloor command across every session.',
    instagramUrl: 'https://www.instagram.com/explore/tags/colocolodancer/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Colo%20Colo%20dancehall%20Jamaica',
    extraVideos: [
      {
        videoId: 'RAOSWUyMoxw',
        title: 'Legendary ColoColo — RumRam ("Move Around" by KoolKyd)',
        channelName: 'Dancehall Ketch Up',
      },
      {
        videoId: 'p10edA3xX3Q',
        title: 'Colo Colo at Work — Dancehall Nice a When',
        channelName: 'GABBIDON MUSIC',
      },
      {
        videoId: 'QoBu-sC6VEQ',
        title: 'The Legendary Colo Colo at It! (Fiesta Riddim)',
        channelName: 'Dancehall Ketch Up',
      },
    ],
    accentBorder: 'border-orange-400/55',
    accentText: 'text-orange-300',
    ctaBg: 'bg-orange-400 hover:bg-orange-300 text-[#1F0B02]',
  },
  {
    id: 'clinical-conical-team',
    name: 'Clinical Team (Conical Team)',
    akaLabel: 'Tevin Clinical · Toolsie Lethal Skanka · Official Crew',
    origin: 'Kingston & Portmore, Jamaica',
    leadVideoId: 'uz9dCPWjWMg',
    leadVideoTitle: 'Jah Vinci — Basic (Clinical · Xqlusiv · Donn)',
    channelName: 'Clinical_Team_ Newpage',
    summary:
      'Iconic Jamaican dance squad Clinical Team (often searched as Conical Team) linking with Xqlusiv, Donn, Jah Vinci, Vybz Kartel, Masicka, and Stefflon Don.',
    instagramUrl: 'https://www.instagram.com/explore/tags/clinicalteam/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Clinical%20Team%20Dancers%20Jamaica',
    extraVideos: [
      {
        videoId: 'BZFpdOwVYy4',
        title: 'Clinical Team ft. Stefflon Don — Cigarette Choreography',
        channelName: 'TOOLSIE LETHAL SKANKA',
      },
      {
        videoId: 'JNRurViRUYI',
        title: 'Masicka — Knock It (Tevin Clinical Team)',
        channelName: 'Tevin Clinical Team',
      },
      {
        videoId: 'mGJSz9kcCVQ',
        title: 'Vybz Kartel — Clinical Team Page',
        channelName: 'Clinical_Team_ Newpage',
      },
    ],
    accentBorder: 'border-rose-400/55',
    accentText: 'text-rose-300',
    ctaBg: 'bg-rose-400 hover:bg-rose-300 text-[#1F050B]',
  },
  {
    id: 'xclusiv-xqlusiv',
    name: 'Xclusiv / Xqlusiv Skankaz',
    akaLabel: 'Xqlusiv Dance Crew · Ceejay · Pops · Jaychin',
    origin: 'Kingston & International Stages',
    leadVideoId: 'EXmlgcpc1L0',
    leadVideoTitle: 'Xqlusiv Dancers — Top Jamaican Dancehall Group',
    channelName: 'Xqlusiv Dance Crew',
    summary:
      'Top-flight Jamaican choreography collective Xclusiv Skankaz (Xqlusiv Dancers) behind Dancehall Movements Rebirth, "Scorched Earth", and global workshops.',
    instagramUrl: 'https://www.instagram.com/explore/tags/xclusivskankaz/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Xclusiv%20Skankaz%20Xqlusiv%20Dancers',
    extraVideos: [
      {
        videoId: 'PYQrJY2UJFA',
        title: 'Vybz Kartel (Scorched Earth) — Top Jamaican Dancers',
        channelName: 'Xqlusiv Dance Crew',
      },
      {
        videoId: 'oLmN67yUhxM',
        title: 'Ceejay Xqlusiv — We A Run E Grung (Remix) Dance Class',
        channelName: 'Sir5 Productions',
      },
      {
        videoId: 'lOhl6KrxldM',
        title: 'Xqlusiv Dancers / Smashing Skankazz Link Up',
        channelName: 'Xqlusiv Dance Crew',
      },
    ],
    accentBorder: 'border-cyan-400/55',
    accentText: 'text-cyan-300',
    ctaBg: 'bg-cyan-400 hover:bg-cyan-300 text-[#021922]',
  },
  {
    id: 'ghetto-legacy',
    name: 'Ghetto Legacy Dancers',
    akaLabel: 'Rudey Legacy · Cool & Deadly · Iron Bird · Bucky Bounce',
    origin: 'St. Thomas & Kingston, Jamaica',
    leadVideoId: 'JjRv1ssbTRE',
    leadVideoTitle: 'Ghetto Legacy Live @ DanceJa Awards',
    channelName: "Bubblin' Crew",
    summary:
      'Foundational Jamaican crew Ghetto Legacy ("Cool & Deadly", "Dream", "Iron Bird", "Bucky Bounce") commanding DanceJa Awards, JCDC stages, and global cyphers.',
    instagramUrl: 'https://www.instagram.com/explore/tags/ghettolegacy/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Ghetto%20Legacy%20Dancers%20Jamaica',
    extraVideos: [
      {
        videoId: 'LkrrEPTgb6E',
        title: 'Ghetto Legacy — "Cool & Deadly" Greatest Routine',
        channelName: 'GhettoLegacyDancers1',
      },
      {
        videoId: 'uBZsMVWkKt0',
        title: 'Ghetto Legacy — Legacy All Out (HD)',
        channelName: 'Legacy Ent',
      },
      {
        videoId: 'jpkc0oYi-I0',
        title: 'Rudey Legacy — Authentic Dancehall Freestyle',
        channelName: 'danceja',
      },
    ],
    accentBorder: 'border-yellow-400/55',
    accentText: 'text-yellow-300',
    ctaBg: 'bg-yellow-400 hover:bg-yellow-300 text-[#1A1302]',
  },
  {
    id: 'rifical-dft-ravers-others',
    name: 'Rifical Team, DFT Skankers & Legacy Crews',
    akaLabel: 'Rifical Team · DFT · Ravers Clavers · Elite Team · Black Eagles',
    origin: 'Uptown Mondays & Island-Wide, Jamaica',
    leadVideoId: 'hdVHQRhKWvo',
    leadVideoTitle: 'RIFICAL TEAM — "So Rifical" Official Video',
    channelName: 'DanceJaSkool',
    summary:
      'Allies across the Jamaican dancehall movement — Rifical Team ("Killing Machine Step"), DFT Skankers, Ding Dong’s Ravers Clavers, Elite Team & Black Eagles.',
    instagramUrl: 'https://www.instagram.com/explore/tags/rificalteam/',
    facebookUrl: 'https://www.facebook.com/search/top?q=Rifical%20Team%20Dancehall%20Jamaica',
    extraVideos: [
      {
        videoId: 'tap4BIuLsl8',
        title: 'Rifical Team Class at Rifical HQ in Kingston, Jamaica',
        channelName: 'U Rachel',
      },
      {
        videoId: 'TZcXuoKVHcw',
        title: 'Rifical Team — Killing Machine Step (DanceJA Workshop)',
        channelName: 'danceja',
      },
      {
        videoId: 'xzNI4jSyQYo',
        title: 'Ding Dong — Bogle Rock ft. Rebel / DFT Dancers',
        channelName: 'JOEL IMMORTALVEVO',
      },
      {
        videoId: 'eAtAuqGJgkU',
        title: 'BBC Radio 1Xtra in Jamaica — Ding Dong & Ravers Clavers',
        channelName: 'BBC Radio 1Xtra',
      },
      {
        videoId: 'H7tss3LY9Gg',
        title: 'Black Eagles ft. Elite Team — Dancehall Best Crew',
        channelName: 'BlackEaglesProduction',
      },
    ],
    accentBorder: 'border-fuchsia-400/55',
    accentText: 'text-fuchsia-300',
    ctaBg: 'bg-fuchsia-400 hover:bg-fuchsia-300 text-[#1D0419]',
  },
];

interface DanceCrewsViralBillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack: (track: SoundtrackItem) => void;
  onTriggerGlobalBlast?: () => void;
  onJumpToFullHub?: () => void;
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function DanceCrewsViralBillboard({
  onToast,
  onPlayTrack,
  onTriggerGlobalBlast,
  onJumpToFullHub,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: DanceCrewsViralBillboardProps) {
  const [selectedCrewFilter, setSelectedCrewFilter] = useState<string>('all');
  const [playingVideo, setPlayingVideo] = useState<{
    videoId: string;
    title: string;
    channelName: string;
    mp4Url?: string;
  } | null>(null);

  const dancehallTrack =
    tracks.find((t) => t.id === 'prap-king-spin-time') ||
    tracks.find((t) => t.id === 'short-ghad-love-party') ||
    tracks.find((t) => t.id === 'sean-paul-temperature') ||
    tracks.find((t) => t.musicCategory === 'dancehall');

  const isCrewTrackPlaying =
    Boolean(dancehallTrack) && activeTrackId === dancehallTrack?.id && isTrackPlaying;

  const visibleCards =
    selectedCrewFilter === 'all'
      ? DANCE_CREW_BILLBOARD_CARDS
      : DANCE_CREW_BILLBOARD_CARDS.filter((c) => c.id === selectedCrewFilter);

  return (
    <div id="dance-crews-viral-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Viral Billboard: Skully, Skankaz, Colo Colo, Clinical Team, Xclusiv & Ghetto Legacy"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-amber-400/55 bg-gradient-to-br from-[#0B1211] via-[#131D1A] to-[#1D0F04] text-white p-6 sm:p-10 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.38)] space-y-7"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
              <span>Jamaican Dancehall Royalty · Worldwide Viral Push</span>
              <span aria-hidden="true">·</span>
              <span>Street Originators &amp; Choreography Crews</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
              Skully · Skankaz · Colo Colo · Clinical Team · Xclusiv · Ghetto Legacy
            </h2>
            <p className="text-sm text-amber-100/85 leading-relaxed">
              Every foundational Jamaican street dance crew &amp; skanka movement live in one spotlight — including <strong className="text-white">Skully Donn Skankaz</strong>, <strong className="text-white">Overload / Cleanstep / Smashing / Venom Skankaz</strong>, <strong className="text-white">Colo Colo</strong>, <strong className="text-white">Clinical Team (Conical Team)</strong>, <strong className="text-white">Xclusiv / Xqlusiv</strong>, <strong className="text-white">Ghetto Legacy</strong>, <strong className="text-white">Rifical Team</strong>, <strong className="text-white">DFT Skankers</strong> &amp; <strong className="text-white">Ravers Clavers</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {dancehallTrack && (
              <button
                type="button"
                onClick={() => {
                  onPlayTrack(dancehallTrack);
                  onTrackAnalytics?.('dance_crews_audio_spin', `Spinning ${dancehallTrack.title} for Dance Crews`, 1);
                }}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors cursor-pointer whitespace-nowrap"
              >
                {isCrewTrackPlaying ? (
                  <Pause className="w-4 h-4 text-amber-300" />
                ) : (
                  <Disc3 className="w-4 h-4 text-amber-300" />
                )}
                {isCrewTrackPlaying ? 'Pause Riddim' : `Spin ${dancehallTrack.title}`}
              </button>
            )}

            {onJumpToFullHub && (
              <button
                type="button"
                onClick={onJumpToFullHub}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 border border-amber-400/55 text-xs font-bold text-amber-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Users className="w-4 h-4" />
                Full Directory (15 Crews)
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                onTrackAnalytics?.(
                  'blowup_dance_crews_worldwide',
                  'Blow Up Skully Skankaz Colo Colo Clinical Team Xclusiv Ghetto Legacy',
                  1,
                );
                onToast?.(
                  '🔥 Blasting Skully, Skankaz, Colo Colo, Clinical Team, Xclusiv, Ghetto Legacy & Rifical Team worldwide!',
                );
                onTriggerGlobalBlast?.();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 text-[#1A0D02] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(245,158,11,0.5)] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shrink-0"
            >
              <Zap className="w-4 h-4 fill-current shrink-0" />
              Blow Up All Crews Worldwide
            </button>
          </div>
        </div>

        {/* Interactive Crew Filter Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          <button
            type="button"
            onClick={() => setSelectedCrewFilter('all')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
              selectedCrewFilter === 'all'
                ? 'bg-amber-400 text-[#1A0E02]'
                : 'bg-white/10 text-white/80 hover:bg-white/20'
            }`}
          >
            All Featured Crews ({DANCE_CREW_BILLBOARD_CARDS.length})
          </button>
          {DANCE_CREW_BILLBOARD_CARDS.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCrewFilter(c.id)}
              className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                selectedCrewFilter === c.id
                  ? c.ctaBg
                  : 'bg-white/10 text-white/80 hover:bg-white/20'
              }`}
            >
              {c.name}
            </button>
          ))}
        </div>

        {/* Featured Dance Crew Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {visibleCards.map((crew) => (
            <article
              key={crew.id}
              className={`rounded-2xl overflow-hidden border ${crew.accentBorder} bg-black/45 flex flex-col justify-between shadow-xl`}
            >
              <div>
                {/* Hero Footage Trigger */}
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.(`crew_play_${crew.id}`, `Watched ${crew.name}`, 1);
                    setPlayingVideo({
                      videoId: crew.leadVideoId,
                      title: crew.leadVideoTitle,
                      channelName: crew.channelName,
                    });
                  }}
                  className="group relative aspect-video w-full bg-black overflow-hidden text-left cursor-pointer"
                >
                  <HighResYtImage
                    src={`https://i.ytimg.com/vi/${crew.leadVideoId}/maxresdefault.jpg`}
                    alt={crew.leadVideoTitle}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span
                      className={`w-12 h-12 rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform ${crew.ctaBg}`}
                    >
                      <Play className="w-5 h-5 ml-0.5 fill-current" />
                    </span>
                  </span>
                  <div className="absolute bottom-2.5 left-3.5 right-3.5 space-y-0.5">
                    <p className={`text-[11px] font-medium truncate ${crew.accentText}`}>
                      {crew.akaLabel}
                    </p>
                    <h3 className="font-display text-xl font-bold text-white leading-tight truncate">
                      {crew.name}
                    </h3>
                  </div>
                </button>

                {/* Crew Copy & Verified Footage Buttons */}
                <div className="p-4 space-y-3">
                  <p className="text-[11px] font-medium text-white/65">{crew.origin}</p>
                  <p className="text-xs text-white/85 leading-relaxed line-clamp-3">
                    {crew.summary}
                  </p>

                  <div className="space-y-1.5 pt-2 border-t border-white/10">
                    <p className="text-[11px] font-semibold text-white/70 flex items-center gap-1">
                      <Flame className="w-3 h-3 text-amber-400" />
                      Watch Street Footage &amp; Routines
                    </p>
                    <div className="space-y-1">
                      {crew.extraVideos.map((v) => (
                        <button
                          key={v.videoId}
                          type="button"
                          onClick={() => {
                            onTrackAnalytics?.(`crew_clip_${v.videoId}`, v.title, 1);
                            setPlayingVideo(v);
                          }}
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

              {/* Actions & Universal Share */}
              <div className="p-4 pt-0 space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={crew.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-fuchsia-600 to-amber-500 hover:brightness-110 text-xs font-bold text-white transition-all whitespace-nowrap"
                  >
                    <Instagram className="w-3.5 h-3.5 shrink-0" />
                    Instagram
                  </a>
                  <a
                    href={crew.facebookUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-bold text-white transition-colors whitespace-nowrap"
                  >
                    <Facebook className="w-3.5 h-3.5 shrink-0" />
                    Facebook
                  </a>
                  <a
                    href={`https://www.youtube.com/watch?v=${crew.leadVideoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${crew.name} on YouTube`}
                    className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>

                <UniversalShareBar
                  title={`${crew.name} — ${crew.leadVideoTitle}`}
                  url={`https://www.youtube.com/watch?v=${crew.leadVideoId}`}
                  text={crew.summary}
                  imageUrl={`https://i.ytimg.com/vi/${crew.leadVideoId}/hqdefault.jpg`}
                  targetId={`crew-billboard-${crew.id}`}
                  variant="compact-dark"
                  onToast={onToast}
                />
              </div>
            </article>
          ))}
        </div>

        {/* Collective Share Bar */}
        <div className="rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-amber-300">
            <Sparkles className="w-4 h-4 shrink-0" />
            <span>
              Share Skully · Skankaz · Colo Colo · Clinical Team · Xclusiv · Ghetto Legacy Everywhere
            </span>
          </div>
          <UniversalShareBar
            title="Skully, Skankaz, Colo Colo, Clinical Team, Xclusiv & Ghetto Legacy — Jamaican Dance Crews Billboard"
            text="Watch live HD footage from Skully Donn Skankaz, Overload & Cleanstep Skankaz, Colo Colo, Clinical Team, Xclusiv, Ghetto Legacy, and Rifical Team on BezzlePulse!"
            targetId="dance-crews-viral-billboard"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>

        {/* Inline HD Video Player Lightbox */}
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
              className={`w-full ${
                playingVideo.mp4Url ? 'max-w-md' : 'max-w-4xl'
              } bg-[#0B1412] border border-amber-400/45 rounded-2xl overflow-hidden shadow-2xl`}
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{playingVideo.title}</p>
                  <p className="text-xs text-amber-300 truncate">{playingVideo.channelName}</p>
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
              <div
                className={
                  playingVideo.mp4Url
                    ? 'aspect-[9/16] max-h-[75dvh] mx-auto bg-black'
                    : 'aspect-[16/9] max-h-[75dvh] bg-black'
                }
              >
                {playingVideo.mp4Url ? (
                  <video
                    src={playingVideo.mp4Url}
                    controls
                    autoPlay
                    playsInline
                    preload="metadata"
                    onError={() => {
                      onToast?.('Dance crew stream unavailable right now.');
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
              <div className="px-4 py-3 bg-black/50 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                <UniversalShareBar
                  title={playingVideo.title}
                  url={
                    playingVideo.mp4Url
                      ? undefined
                      : `https://www.youtube.com/watch?v=${playingVideo.videoId}`
                  }
                  imageUrl={
                    playingVideo.mp4Url
                      ? undefined
                      : `https://i.ytimg.com/vi/${playingVideo.videoId}/hqdefault.jpg`
                  }
                  targetId={`crew-modal-${playingVideo.videoId}`}
                  variant="compact-dark"
                  onToast={onToast}
                />
                {playingVideo.mp4Url ? (
                  <a
                    href={playingVideo.mp4Url}
                    download="Skully-DonnSkankaz-Granada-Spain-Workshop.mp4"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Save Workshop Clip
                  </a>
                ) : (
                  <a
                    href={`https://www.youtube.com/watch?v=${playingVideo.videoId}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-black text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Watch on YouTube
                  </a>
                )}
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
