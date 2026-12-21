import { useMemo, useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Instagram,
  Music2,
  Pause,
  Play,
  X,
} from 'lucide-react';
import type { SoundtrackItem } from '../types';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface JamaicaLegendsShowcaseProps {
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onPlayTrack: (track: SoundtrackItem) => void;
}

interface HighlightVideo {
  videoId: string;
  title: string;
  subtitle: string;
}

interface SelectorPhotoCard {
  id: string;
  name: string;
  handle: string;
  role: string;
  photoUrl: string;
  photoAlt: string;
  summary: string;
  primaryUrl: string;
  primaryLabel: string;
  secondaryUrl?: string;
  secondaryLabel?: string;
  videos: HighlightVideo[];
}

interface LegendSpotlight {
  id: string;
  name: string;
  moniker: string;
  era: string;
  photoUrl: string;
  photoAlt: string;
  bio: string;
  antiquityNote: string;
  trackId: string;
  videos: HighlightVideo[];
}

const ytPoster = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const FRESH_PHOTO_SPOTLIGHTS: SelectorPhotoCard[] = [
  {
    id: 'photo-dj-rella',
    name: 'DJ Rella (Demar Harrison)',
    handle: '@realdjrella · Waspness Music',
    role: 'Selector, Producer & Jamaican TV Host',
    photoUrl: '/src/assets/images/dj_rella_real_portrait.jpg',
    photoAlt: 'Real photo of Demar DJ Rella Harrison with sunglasses and chain in Kingston Jamaica',
    summary:
      'Official portrait of Demar "DJ Rella" Harrison — powering Touch of Red, Waspness Fashions, Tun Tun Wasp, Street Action Mixtapes with Bishmeezy, and live TV appearances on TVJ WiFi Choice & CVM TV.',
    primaryUrl: 'https://www.instagram.com/realdjrella/',
    primaryLabel: 'Instagram @realdjrella',
    secondaryUrl: 'https://www.youtube.com/@djrella7365',
    secondaryLabel: 'DJ Rella Channel',
    videos: [
      {
        videoId: '1slgBbL-StY',
        title: 'DJ Rella, Bishmeezy & La-Fam — Street Action Mixtape',
        subtitle: 'Official Street Session',
      },
      {
        videoId: 'HwFd3kcxlFo',
        title: 'TOUCH OF RED (DJ Rella Official)',
        subtitle: 'DJ RELLA Official Channel',
      },
      {
        videoId: 'wBh8J6lOUyw',
        title: 'DJ Rella Ft. on WiFi Choice TVJ',
        subtitle: 'Live Jamaican TV Appearance',
      },
      {
        videoId: 'dziFePqFbrk',
        title: 'I-Octane Representing for DJ Rella',
        subtitle: 'DJ RELLA Official Channel',
      },
    ],
  },
  {
    id: 'photo-dj-energy-buggylaw',
    name: 'DJ Energy & BUGGYLAW',
    handle: '@314energy · Law Vybz Team',
    role: 'Selectors, Promoters & Street Sound Curators',
    photoUrl: '/assets/aistudio/dj_energy_live_club.jpg?v=2',
    photoAlt: 'DJ Energy and BUGGYLAW with crew live at the club party — real photo alongside the Law Vybz Team',
    summary:
      'Verified DJ Energy & BUGGYLAW Instagram post & real console sessions — co-headlining Law Vybz Thursdays, Run Road, Clean N Fresh Fridayz, and live juggling alongside Boom Boom and DJ Rella.',
    primaryUrl: 'https://www.instagram.com/p/BlDv-5MDiqf/?evlk=MTZ0MWEwMnd1OXdvcA==',
    primaryLabel: 'DJ Energy & BUGGYLAW IG Post',
    secondaryUrl: 'https://www.instagram.com/314energy/',
    secondaryLabel: 'IG @314energy',
    videos: [
      {
        videoId: 'IscRfEvQVTI',
        title: 'Boom Boom & Law Vybz Thursday — Live Console & Dancing',
        subtitle: 'Law Vybz Thursday · Sounds of Jamaica',
      },
      {
        videoId: 'AHnyEBs1pjg',
        title: 'Law Vybz Thursday in Kingston Jamaica — Every Thursday Night Party',
        subtitle: 'Kingston Live Party Session',
      },
      {
        videoId: '3XZjjxtOdIo',
        title: 'Run Road — BUGGYLAW & Energy',
        subtitle: '300Records VEVO',
      },
      {
        videoId: 'athJV1ljjIs',
        title: 'BUGGYLAW & Energy After Pool Party',
        subtitle: 'Team Short Ghad Music',
      },
      {
        videoId: 'O8ubqL0acXY',
        title: 'DJ Rella & BUGGYLAW Rep Clean N Fresh Fridayz',
        subtitle: 'Street Dance Visual',
      },
    ],
  },
  {
    id: 'photo-mr-jamaica',
    name: 'Mr. Jamaica · Island Heritage',
    handle: 'Cultural Ambassadors & Classic Icons',
    role: 'Jamaican Excellence · Music, Style & Roots',
    photoUrl: '/src/assets/images/mr_jamaica_heritage_photo_1797725271271.jpg',
    photoAlt: 'Editorial portrait celebrating Mr. Jamaica overlooking emerald mountains and turquoise Caribbean waters',
    summary:
      'Honoring Jamaica’s global ambassadors of style and sound — from Studio One pioneer Alton Ellis ("Mr. Soul of Jamaica") to Mr. Vegas and national cultural icons.',
    primaryUrl: 'https://www.youtube.com/results?search_query=Mr+Jamaica+Reggae+Dancehall+Icons',
    primaryLabel: 'Explore Mr. Jamaica',
    videos: [
      {
        videoId: 'tMPP1F45ptM',
        title: 'Mr. Vegas — Heads High (Official Music Video)',
        subtitle: 'VP Records · Dancehall Royalty',
      },
      {
        videoId: '0OZMP72anfc',
        title: 'Alton Ellis — Jamaica (Official Studio One)',
        subtitle: 'Mr. Soul of Jamaica',
      },
      {
        videoId: 'N6-e2wY4jok',
        title: 'Buju Banton — Not An Easy Road',
        subtitle: 'Reggae & Dancehall Icon',
      },
    ],
  },
];

const JAMAICA_LEGENDS: LegendSpotlight[] = [
  {
    id: 'bob-marley',
    name: 'Bob Marley',
    moniker: 'Superstar & Global King of Reggae',
    era: 'Kingston · Tuff Gong · One Love',
    photoUrl: '/src/assets/images/bob_marley_jr_gong_stage_1797725272658.jpg',
    photoAlt: 'Bob Marley tribute roots reggae concert stage in red, gold, and green lights',
    bio: 'From Trench Town to every corner of the globe, Bob Marley & The Wailers carried Jamaica’s heartbeat, freedom songs, and One Love message into immortality.',
    antiquityNote: 'One Love · Is This Love · Three Little Birds · No Woman, No Cry',
    trackId: 'bob-marley-one-love',
    videos: [
      {
        videoId: 'IN0KkGeEURw',
        title: 'Bob Marley & The Wailers — One Love / People Get Ready',
        subtitle: 'Official Music Video',
      },
      {
        videoId: '69RdQFDuYPI',
        title: 'Bob Marley — Is This Love',
        subtitle: 'Official Music Video',
      },
      {
        videoId: 'HNBCVM4KbUM',
        title: 'Bob Marley & The Wailers — Three Little Birds',
        subtitle: 'Official Music Video',
      },
    ],
  },
  {
    id: 'damian-jr-gong',
    name: 'Damian "Jr. Gong" Marley',
    moniker: '4× Grammy Icon · One Loaf of Bread & Jamrock',
    era: 'Ghetto Youths International · Kingston',
    photoUrl: '/src/assets/images/bob_marley_jr_gong_stage_1797725272658.jpg',
    photoAlt: 'Reggae festival stage spotlighting Damian Jr. Gong Marley roots heritage',
    bio: 'Carrying the Marley crown into modern Reggae and Dancehall with "One Loaf of Bread", "1 Psalm" alongside Masicka, "Welcome to Jamrock", and "Patience".',
    antiquityNote: 'One Loaf of Bread · 1 Psalm · Welcome to Jamrock · Patience',
    trackId: 'damian-marley-one-loaf-of-bread',
    videos: [
      {
        videoId: '9oMpbuJqE3s',
        title: 'Damian "Jr. Gong" Marley — One Loaf of Bread',
        subtitle: 'Official Music Video',
      },
      {
        videoId: '_zZaC5hcHRo',
        title: 'Masicka & Damian "Jr. Gong" Marley — 1 Psalm',
        subtitle: 'Official Visual',
      },
      {
        videoId: '_GZlJGERbvE',
        title: 'Damian Marley — Welcome To Jamrock',
        subtitle: 'Official Music Video',
      },
      {
        videoId: 'c9VQye6P8k0',
        title: 'Nas & Damian "Jr. Gong" Marley — Patience',
        subtitle: 'Official Music Video',
      },
    ],
  },
  {
    id: 'bounty-killer',
    name: 'Bounty Killer',
    moniker: 'The Warlord · Five Star General',
    era: 'Alliance · Sting & Sumfest Legend',
    photoUrl: '/src/assets/images/bounty_beenie_clash_stage_1797725272519.jpg',
    photoAlt: 'Kingston dancehall soundclash main stage with towering speaker stacks and microphones',
    bio: 'Rodney Basil Price — the unmatched Poor People’s Governor and mentor behind Jamaica’s Alliance era, commanding every clash and festival stage worldwide.',
    antiquityNote: 'Look Into My Eyes · Fed Up · Can’t Believe Mi Eyes',
    trackId: 'bounty-killer-look',
    videos: [
      {
        videoId: '3-XxzRIyI_U',
        title: 'Bounty Killer — Look Into My Eyes',
        subtitle: 'Dancehall Classic',
      },
      {
        videoId: 'Ezwt3EBu3n0',
        title: 'Bounty Killer — Fed Up',
        subtitle: 'Original Version',
      },
      {
        videoId: 'XcxxqljV-X0',
        title: 'Bounty Killer — Can’t Believe Mi Eyes',
        subtitle: 'Official Release',
      },
    ],
  },
  {
    id: 'beenie-man',
    name: 'Beenie Man',
    moniker: 'King of the Dancehall · Grammy Legend',
    era: 'Waterhouse · Shocking Vibes · Global Icon',
    photoUrl: '/src/assets/images/bounty_beenie_clash_stage_1797725272519.jpg',
    photoAlt: 'Beenie Man King of the Dancehall live sound system stage arena',
    bio: 'Anthony Moses Davis — electrifying stages from age five to global Grammy glory with "Who Am I (Sim Simma)", "King of the Dancehall", and "Girls Dem Sugar".',
    antiquityNote: 'Who Am I (Sim Simma) · King of the Dancehall · Girls Dem Sugar',
    trackId: 'beenie-man-who-am-i',
    videos: [
      {
        videoId: 'WI-xQ7IksUc',
        title: 'Beenie Man — Who Am I (Sim Simma)',
        subtitle: 'Official Music Video · VP Records',
      },
      {
        videoId: 'D_rkOdie5KY',
        title: 'Beenie Man — King Of The Dancehall',
        subtitle: 'Official Music Video',
      },
      {
        videoId: 'sW_ePQRvrKI',
        title: 'Beenie Man ft. Mya — Girls Dem Sugar',
        subtitle: 'Official Music Video',
      },
    ],
  },
  {
    id: 'sizzla-kalonji',
    name: 'Sizzla Kalonji',
    moniker: 'Judgement Yard · Conscious Roots King',
    era: 'August Town · Bobo Ashanti · Da Real Thing',
    photoUrl: '/src/assets/images/sizzla_capleton_roots_blaze_1797725273471.jpg',
    photoAlt: 'Jamaican roots festival stage glowing with Nyahbinghi drums and firelight',
    bio: 'Miguel Orlando Collins — powerhouse of Judgement Yard delivering soul-stirring classics including "Just One of Those Days (Dry Cry)", "Solid As A Rock", and "Thank You Mama".',
    antiquityNote: 'Just One of Those Days (Dry Cry) · Solid As A Rock · Thank You Mama',
    trackId: 'sizzla-just-one-of-those-days',
    videos: [
      {
        videoId: 'VcDbKCyd-aY',
        title: 'Sizzla Kalonji — Just One of Those Days (Dry Cry)',
        subtitle: 'Da Real Thing Classic · HD',
      },
      {
        videoId: '32ZI1yWUdNc',
        title: 'Sizzla — Thank You Mama',
        subtitle: 'Official Music Video · VP Records',
      },
      {
        videoId: 'XPLYvi4mh_w',
        title: 'Sizzla Kalonji — Solid As A Rock',
        subtitle: 'Official Audio',
      },
    ],
  },
  {
    id: 'capleton',
    name: 'Capleton',
    moniker: 'The Prophet · King Shango Fireman',
    era: 'St. Mary · A St. Mary Mi Come From',
    photoUrl: '/src/assets/images/sizzla_capleton_roots_blaze_1797725273471.jpg',
    photoAlt: 'Capleton Fireman live concert lighting with Jamaican flags and cheering festival audience',
    bio: 'Clifton George Bailey III — unmatched stage fire bringing anthems "Some Day", "Jah Jah City", and "Tour" from St. Mary straight to international stadium crowds.',
    antiquityNote: 'Some Day · Jah Jah City · Tour',
    trackId: 'capleton-some-day',
    videos: [
      {
        videoId: 'kd4K_9WwbsI',
        title: 'Capleton — Some Day',
        subtitle: 'Official Music Video · VP Records',
      },
      {
        videoId: '_xknsHOCyfg',
        title: 'Capleton — Jah Jah City',
        subtitle: 'VP Records Classic',
      },
      {
        videoId: 'jIMXxFdv4as',
        title: 'Capleton — Tour',
        subtitle: 'Official Release',
      },
    ],
  },
  {
    id: 'squash-6ixx',
    name: 'Squash (6ixx)',
    moniker: '6ixx Boss · 800M+ Views · Montego Bay',
    era: 'Returned Home · F.A.M.E. · Barbados 2027 Headliner',
    photoUrl: 'https://i.ytimg.com/vi/ZpCegSZwM7s/hq720.jpg',
    photoAlt: 'Squash Shame On You FDO official music video still',
    bio: 'Back in Jamaica after his U.S. immigration release, Squash surpassed 800M+ YouTube views, linked up in the studio with Masicka, Malie Donn & Jada Kingdom, earned a Barbados Reggae Weekend 2027 headline slot, and dropped "Shame On You (FDO)".',
    antiquityNote: 'Shame On You (FDO) · Official · Real 6ix · One Family',
    trackId: 'squash-shame-on-you-fdo',
    videos: [
      {
        videoId: 'ZpCegSZwM7s',
        title: 'Squash — Shame On You (FDO) | Official Music Video',
        subtitle: '2.5M+ Views · Latest Comeback Release',
      },
      {
        videoId: 'JdS-ASGjNRc',
        title: 'Squash — Official (Official Music Video)',
        subtitle: '3.4M+ Views · F.A.M.E. Era',
      },
      {
        videoId: 'dXT7g66rhsk',
        title: 'Squash — Real 6ix (Official Music Video)',
        subtitle: 'Squash6ixBossVEVO · 1.5M+ Views',
      },
    ],
  },
  {
    id: 'chronic-law-1law',
    name: 'Chronic Law',
    moniker: 'Lawboss · 1Law · IRAWMA Nominee',
    era: 'St. Thomas · I.C.E EP · 61M+ "Empty"',
    photoUrl: 'https://i.ytimg.com/vi/tqYf-sWa82U/hq720.jpg',
    photoAlt: 'Chronic Law Fi the Streets official music video still',
    bio: 'Representing St. Thomas worldwide, Chronic Law earns IRAWMA & Caribbean Music Awards nominations while surging on YouTube with "Fi the Streets" (6.5M+ views), "Badness Upgrade 2.0" (20M+ views), "Like Samson", and the I.C.E EP.',
    antiquityNote: 'Fi the Streets · Badness Upgrade 2.0 · Like Samson · Empty',
    trackId: 'chronic-law-fi-the-streets',
    videos: [
      {
        videoId: 'tqYf-sWa82U',
        title: 'Chronic Law — Fi the Streets (Official Music Video)',
        subtitle: 'NotNice Records · 6.5M+ Views',
      },
      {
        videoId: 'llyL60rMDNk',
        title: 'Chronic Law, DJ Mac — Badness Upgrade 2.0 (Official Music Video)',
        subtitle: 'WYFL Riddim · 20M+ Views',
      },
      {
        videoId: 'j5qHyqLMbnM',
        title: 'Chronic Law — Like Samson (Official Video)',
        subtitle: '1LawOfficial · 5.2M+ Views',
      },
    ],
  },
  {
    id: 'king-swagah',
    name: 'King Swagah',
    moniker: 'Elvis Paisley · @KingSwagahVEVO · St. Mary',
    era: 'Conscious Reggae & Dancehall · kingswagahmusic.com',
    photoUrl:
      'https://static.wixstatic.com/media/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg/v1/fit/w_2500,h_1330,al_c/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg',
    photoAlt: 'King Swagah (Elvis Paisley) official wide press portrait',
    bio: 'Born in St. Mary and raised in Ocho Rios around his father’s sound system and Jack Ruby’s musical legacy, King Swagah delivers conscious, uplifting Reggae and Dancehall anthems including "Harder", "Journey", "Not Giving Up!", and "Ghetto Stars".',
    antiquityNote: 'Harder · Journey · Not Giving Up! · Ghetto Stars',
    trackId: 'king-swagah-harder',
    videos: [
      {
        videoId: 'e0yY51RzudU',
        title: 'King Swagah — Harder (Official Music Video)',
        subtitle: 'KingSwagahVEVO · Viral Billboard Hit',
      },
      {
        videoId: 'DvDTDyMs7No',
        title: 'King Swagah — Journey (Official Music Video)',
        subtitle: 'KingSwagahVEVO · St. Mary Roots',
      },
      {
        videoId: 'ROu_bK7b4x8',
        title: 'King Swagah — Not Giving Up [Official HD]',
        subtitle: 'Akam Entertainment · Inspirational Anthem',
      },
    ],
  },
];

export function JamaicaLegendsShowcase({
  tracks,
  activeTrackId,
  isTrackPlaying,
  onPlayTrack,
}: JamaicaLegendsShowcaseProps) {
  const [selectedLegendId, setSelectedLegendId] = useState<string>(JAMAICA_LEGENDS[0].id);
  const [playingVideo, setPlayingVideo] = useState<HighlightVideo | null>(null);
  const [failedPhotos, setFailedPhotos] = useState<Record<string, boolean>>({});

  const activeLegend = useMemo(
    () => JAMAICA_LEGENDS.find((item) => item.id === selectedLegendId) || JAMAICA_LEGENDS[0],
    [selectedLegendId],
  );

  const activeLegendTrack = useMemo(
    () =>
      tracks.find((t) => t.id === activeLegend.trackId) ||
      tracks.find((t) =>
        t.artist.toLowerCase().includes(activeLegend.name.split(' ')[0].toLowerCase()),
      ) ||
      null,
    [tracks, activeLegend],
  );

  const isLegendTrackActive =
    Boolean(activeLegendTrack) && activeTrackId === activeLegendTrack?.id && isTrackPlaying;

  return (
    <section
      id="jamaica-legends-gallery"
      aria-label="Fresh Selector Photos and Jamaica Legends Gallery"
      className="space-y-8"
    >
      {/* Part 1: Original Photos — DJ Rella, DJ Energy & BUGGYLAW, Mr. Jamaica */}
      <div className="relative">
        <TropicalLeafCorners variant="light" size="md" edges />
        <div className="modern-light-shell relative p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-900/[0.07] pb-5">
          <div className="space-y-1.5">
            <p className="text-xs font-semibold text-[#0F766E]">
              Original Photography · Verified Live Footage · Official Social Links
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523] tracking-tight text-balance">
              DJ Rella, DJ Energy &amp; BUGGYLAW, &amp; Mr. Jamaica
            </h2>
            <p className="text-sm text-[#526562] max-w-2xl leading-relaxed">
              Original photos around the console and stage alongside verified live reels and Instagram hubs for{' '}
              <strong className="text-[#0B2523]">@realdjrella</strong>,{' '}
              <strong className="text-[#0B2523]">@314energy &amp; BUGGYLAW</strong>, and{' '}
              <strong className="text-[#0B2523]">Mr. Jamaica</strong>.
            </p>
          </div>
          <a
            href="#selectors-showcase"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0"
          >
            Full Selectors Directory
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {FRESH_PHOTO_SPOTLIGHTS.map((card) => (
            <article
              key={card.id}
              className="modern-light-card overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[4/3] bg-[#071A18] overflow-hidden">
                  {!failedPhotos[card.id] ? (
                    <img
                      src={card.photoUrl}
                      alt={card.photoAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedPhotos((prev) => ({ ...prev, [card.id]: true }))
                      }
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0F766E] via-[#0B2523] to-[#D97706]" />
                  )}
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 text-white space-y-0.5">
                    <p className="text-xs font-medium text-[#FDE68A] truncate">
                      {card.handle}
                    </p>
                    <h3 className="font-display text-xl font-bold leading-tight text-white">
                      {card.name}
                    </h3>
                  </div>
                </div>

                <div className="p-4 sm:p-5 space-y-3">
                  <div className="text-xs text-[#0F766E] font-medium">
                    {card.role}
                  </div>
                  <p className="text-xs sm:text-sm text-[#435653] leading-relaxed">
                    {card.summary}
                  </p>

                  {/* Clickable Live Video Thumbnail Strip */}
                  <div className="pt-2 border-t border-slate-900/[0.07] space-y-2">
                    <p className="text-xs font-semibold text-[#0B2523]">
                      Featured Video Highlights
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {card.videos.slice(0, 2).map((vid) => (
                        <button
                          key={vid.videoId}
                          type="button"
                          onClick={() => setPlayingVideo(vid)}
                          className="group text-left rounded-xl overflow-hidden ring-1 ring-slate-900/[0.08] bg-white hover:ring-[#0F766E]/45 transition-all cursor-pointer"
                        >
                          <div className="relative aspect-[16/9] bg-[#071A18] overflow-hidden">
                            <HighResYtImage
                              src={ytPoster(vid.videoId)}
                              alt={vid.title}
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <span className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/40 transition-colors">
                              <span className="w-8 h-8 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow">
                                <Play className="w-3.5 h-3.5 ml-0.5 fill-white" />
                              </span>
                            </span>
                          </div>
                          <p className="p-2 text-[11px] font-semibold text-[#0B2523] line-clamp-1">
                            {vid.title}
                          </p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="px-4 pb-4 sm:px-5 sm:pb-5 space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <a
                    href={card.primaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors whitespace-nowrap"
                  >
                    <Instagram className="w-3.5 h-3.5 shrink-0" />
                    {card.primaryLabel}
                  </a>
                  {card.secondaryUrl && card.secondaryLabel && (
                    <a
                      href={card.secondaryUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 px-3 py-2 rounded-xl bg-white ring-1 ring-slate-900/[0.09] hover:ring-slate-900/25 text-[#0B2523] text-xs font-semibold transition-all whitespace-nowrap"
                    >
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                      {card.secondaryLabel}
                    </a>
                  )}
                </div>
                <UniversalShareBar
                  title={`${card.name} (${card.handle})`}
                  url={card.primaryUrl}
                  text={card.role}
                  imageUrl={card.photoUrl}
                  targetId={card.id}
                  variant="compact-light"
                />
              </div>
            </article>
          ))}
        </div>
        </div>
      </div>

      {/* Part 2: Jamaica Legends Hall of Fame — Broad Previews & Big Highlights */}
      <div className="relative">
        <TropicalLeafCorners variant="dark" size="lg" edges />
        <div className="modern-shell relative overflow-hidden bg-[#061513] text-white p-5 sm:p-8 space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#FDE68A] font-medium">
              <span>Jamaica Icons &amp; Legends Hall of Fame</span>
              <span aria-hidden="true">·</span>
              <span>Broad Previews &amp; Official Visuals</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white tracking-tight text-balance">
              Bob Marley, Jr. Gong, King Swagah, Squash, Chronic Law, Bounty Killer &amp; Beenie Man
            </h2>
            <p className="text-sm text-[#CBE3DE] max-w-3xl leading-relaxed">
              Celebrate the superstars and soundclash generals who built Reggae and Dancehall — watch broad high-definition previews from Damian &ldquo;Jr. Gong&rdquo; Marley (&ldquo;One Loaf of Bread&rdquo;, &ldquo;1 Psalm&rdquo;, &ldquo;Welcome to Jamrock&rdquo;), Sizzla Kalonji (&ldquo;Just One of Those Days&rdquo;), Capleton (&ldquo;Some Day&rdquo;, &ldquo;Jah Jah City&rdquo;), Bounty Killer, Beenie Man, and Bob Marley.
            </p>
          </div>
        </div>

        {/* Interactive Legend Selector Tabs */}
        <div
          role="tablist"
          aria-label="Select Jamaican Icon"
          className="flex flex-wrap items-center gap-2"
        >
          {JAMAICA_LEGENDS.map((legend) => {
            const active = legend.id === activeLegend.id;
            return (
              <button
                key={legend.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedLegendId(legend.id)}
                className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer whitespace-nowrap shrink-0 border ${
                  active
                    ? 'bg-[#D97706] text-white border-[#D97706] shadow-lg'
                    : 'bg-white/[0.05] text-[#D8ECE8] border-white/[0.08] hover:bg-white/[0.1]'
                }`}
              >
                {legend.name}
              </button>
            );
          })}
        </div>

        {/* Broad Highlight Feature Split (Matching Height Photography + Official Previews) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left Broad 16:9 Stage Highlight */}
          <div className="lg:col-span-6 relative rounded-2xl overflow-hidden ring-1 ring-white/[0.1] bg-black min-h-[280px] sm:min-h-[340px]">
            {!failedPhotos[activeLegend.id] ? (
              <img
                src={activeLegend.photoUrl}
                alt={activeLegend.photoAlt}
                referrerPolicy="no-referrer"
                onError={() =>
                  setFailedPhotos((prev) => ({ ...prev, [activeLegend.id]: true }))
                }
                className="w-full h-full lg:h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0F766E] via-[#061513] to-[#D97706]" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />
            <div className="absolute bottom-5 left-5 right-5 space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs text-[#FDE68A] font-medium">
                <span>{activeLegend.moniker}</span>
                <span aria-hidden="true">·</span>
                <span>{activeLegend.era}</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                {activeLegend.name}
              </h3>
              <p className="text-xs sm:text-sm text-[#E4F2EF] leading-relaxed">
                {activeLegend.bio}
              </p>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setPlayingVideo(activeLegend.videos[0])}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Play className="w-3.5 h-3.5 fill-white" />
                  Watch {activeLegend.name} Highlight
                </button>
                {activeLegendTrack && (
                  <button
                    type="button"
                    onClick={() => onPlayTrack(activeLegendTrack)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 border border-white/20 text-white text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                  >
                    {isLegendTrackActive ? (
                      <Pause className="w-3.5 h-3.5" />
                    ) : (
                      <Disc3 className="w-3.5 h-3.5 text-[#FDE68A]" />
                    )}
                    {isLegendTrackActive
                      ? `Pause: ${activeLegendTrack.title}`
                      : `Play Audio: ${activeLegendTrack.title}`}
                  </button>
                )}
              </div>
              <div className="pt-2">
                <UniversalShareBar
                  title={`${activeLegend.name} (${activeLegend.moniker})`}
                  url={`https://www.youtube.com/watch?v=${activeLegend.videos[0].videoId}`}
                  text={activeLegend.antiquityNote}
                  imageUrl={activeLegend.photoUrl}
                  targetId={`legend-${activeLegend.id}`}
                  variant="compact-dark"
                />
              </div>
            </div>
          </div>

          {/* Right Broad Official Video Previews for Active Legend */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 rounded-2xl ring-1 ring-white/[0.08] bg-white/[0.035] backdrop-blur-xl p-4 sm:p-5">
            <div className="space-y-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#FDE68A] flex items-center gap-1.5">
                  <Music2 className="w-3.5 h-3.5" />
                  Broad Previews · {activeLegend.name}
                </p>
                <span className="text-xs text-[#9DC2BC] font-mono-num">
                  {activeLegend.videos.length} verified visuals
                </span>
              </div>
              <p className="text-xs text-[#CBE3DE]">
                Anthems: {activeLegend.antiquityNote}
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
              {activeLegend.videos.map((vid) => (
                <button
                  key={vid.videoId}
                  type="button"
                  onClick={() => setPlayingVideo(vid)}
                  className="group text-left rounded-xl overflow-hidden bg-white/[0.04] ring-1 ring-white/[0.08] hover:ring-[#F59E0B]/60 transition-all cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[16/9] bg-black overflow-hidden">
                    <HighResYtImage
                      src={ytPoster(vid.videoId)}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-10 h-10 rounded-full bg-[#D97706]/95 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                        <Play className="w-4 h-4 ml-0.5 fill-white" />
                      </span>
                    </span>
                  </div>
                  <div className="p-3 space-y-0.5">
                    <p className="text-xs font-semibold text-white line-clamp-1 group-hover:text-[#FDE68A]">
                      {vid.title}
                    </p>
                    <p className="text-[11px] text-[#9DC2BC] truncate">
                      {vid.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* All 6 Icons Broad Photo Preview Cards Visible Simultaneously */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 pt-2">
          {JAMAICA_LEGENDS.map((legend) => {
            const leadVid = legend.videos[0];
            const selected = legend.id === activeLegend.id;
            return (
              <div
                key={legend.id}
                className={`rounded-2xl overflow-hidden border transition-all bg-[#0B221F]/90 flex flex-col ${
                  selected
                    ? 'border-[#F59E0B]/80 shadow-lg'
                    : 'border-white/[0.08] hover:border-white/25'
                }`}
              >
                <button
                  type="button"
                  onClick={() => {
                    setSelectedLegendId(legend.id);
                    setPlayingVideo(leadVid);
                  }}
                  className="group relative aspect-[16/9] w-full overflow-hidden bg-black text-left cursor-pointer"
                >
                  <HighResYtImage
                    src={ytPoster(leadVid.videoId)}
                    alt={`${legend.name} — ${leadVid.title}`}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                  <span className="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/75 border border-white/25 text-white flex items-center justify-center group-hover:bg-[#D97706] transition-colors">
                    <Play className="w-4 h-4 ml-0.5 fill-white" />
                  </span>
                  <div className="absolute bottom-3 left-3.5 right-3.5">
                    <p className="text-[11px] font-medium text-[#FDE68A] truncate">
                      {legend.moniker}
                    </p>
                    <p className="font-display text-lg font-bold text-white leading-snug">
                      {legend.name}
                    </p>
                  </div>
                </button>

                <div className="p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-xs text-[#CBE3DE] truncate">
                      {legend.antiquityNote}
                    </p>
                    <button
                      type="button"
                      onClick={() => setSelectedLegendId(legend.id)}
                      className="text-xs font-semibold text-[#FDE68A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Preview All →
                    </button>
                  </div>
                  <UniversalShareBar
                    title={`${legend.name} — ${legend.moniker}`}
                    url={`https://www.youtube.com/watch?v=${leadVid.videoId}`}
                    text={legend.antiquityNote}
                    imageUrl={ytPoster(leadVid.videoId)}
                    targetId={`legend-card-${legend.id}`}
                    variant="compact-dark"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Inline Lightbox Video Modal */}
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
            className="w-full max-w-4xl bg-[#061513] border border-white/20 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {playingVideo.title}
                </p>
                <p className="text-xs text-[#FDE68A] truncate">
                  {playingVideo.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPlayingVideo(null)}
                aria-label="Close video preview"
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
      </div>
    </section>
  );
}
