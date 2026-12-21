import { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  ExternalLink,
  Instagram,
  MapPin,
  Play,
  Radio,
  RefreshCw,
  Shirt,
  Sparkles,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface SelectorsShowcaseProps {
  onToast?: (msg: string) => void;
}

interface SelectorVideo {
  videoId: string;
  title: string;
  channelName: string;
  durationLabel?: string;
  viewsLabel?: string;
  publishedLabel?: string;
  posterUrl: string;
}

interface SocialLink {
  label: string;
  url: string;
  kind: 'instagram' | 'youtube' | 'web';
}

interface SelectorCrew {
  id: string;
  name: string;
  crew: string;
  eventTitle: string;
  schedule: string;
  location: string;
  badge: string;
  imageUrl: string;
  imageAlt: string;
  description: string;
  roster: string[];
  query: string;
  youtubeSearchUrl: string;
  socialLinks?: SocialLink[];
  verifiedSeedVideos: SelectorVideo[];
}

interface UpcomingEventItem {
  id: string;
  title: string;
  dateIso: string;
  dateLabel: string;
  location: string;
  tag: string;
  videoId: string;
  posterUrl: string;
  highlightNote: string;
}

const ytHdThumb = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

const SELECTOR_CREWS: SelectorCrew[] = [
  {
    id: 'live-vibes-team',
    name: 'DJ Energy & BUGGYLAW',
    crew: 'Law Vybz Team',
    eventTitle: 'Law Vybz Thursdays & Live Console Sessions',
    schedule: 'Weekly Rotating Events & Pop-Up Sessions',
    location: 'Kingston · St. Thomas · Diaspora Circuit',
    badge: 'Law Vybz Team',
    imageUrl: '/assets/aistudio/dj_energy_live_club.jpg?v=2',
    imageAlt: 'DJ Energy and crew live at the club party — real LiveStush photo alongside BUGGYLAW and the Law Vybz Team',
    description:
      'Original console sessions, event nights, and live street dances from DJ Energy & BUGGYLAW alongside the Law Vybz Team — featuring real live appearances with DJ Rella, Boom Boom, Jahshii, and Dane Ray.',
    roster: ['DJ Energy (@314energy)', 'BUGGYLAW', 'Law Vybz Team'],
    query: 'Law Vybz Team Jamaica Energy BUGGYLAW',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=Law+Vybz+Team+Jamaica+BUGGYLAW',
    socialLinks: [
      {
        label: 'Verified IG Photo (DJ Energy & BUGGYLAW)',
        url: 'https://www.instagram.com/p/BlDv-5MDiqf/?evlk=MTZ0MWEwMnd1OXdvcA==',
        kind: 'instagram',
      },
      { label: 'IG @314energy', url: 'https://www.instagram.com/314energy/', kind: 'instagram' },
      { label: 'BUGGYLAW on IG', url: 'https://www.instagram.com/explore/tags/buggylaw/', kind: 'instagram' },
      { label: 'BUGGYLAW on FB', url: 'https://www.facebook.com/search/top?q=BUGGYLAW%20Law%20Vybz', kind: 'web' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'IscRfEvQVTI',
        title: 'Boom Boom Along Side Law Vybz Thursday — Live Console & Dancing',
        channelName: 'RichieRoyalProductions Richies&Royalty',
        posterUrl: '/assets/aistudio/energy_buggylaw_console_live.jpg',
      },
      {
        videoId: 'y83gFzKHu8U',
        title: 'PPRODUCT (Jahshii & Dane Ray) — Law Vybz Thursdays',
        channelName: 'danceja',
        posterUrl: ytHdThumb('y83gFzKHu8U'),
      },
      {
        videoId: 'AHnyEBs1pjg',
        title: 'Law Vybz Thursday in Kingston Jamaica — Every Thursday Night Party',
        channelName: 'Kingston Live Session',
        posterUrl: ytHdThumb('AHnyEBs1pjg'),
      },
      {
        videoId: '3XZjjxtOdIo',
        title: 'Run Road — BUGGYLAW & Energy',
        channelName: '300Records VEVO',
        posterUrl: '/assets/aistudio/buggylaw_energy_runroad.jpg',
      },
      {
        videoId: 'athJV1ljjIs',
        title: 'BUGGYLAW & Energy After Pool Party',
        channelName: 'Team Short Ghad Music',
        posterUrl: ytHdThumb('athJV1ljjIs'),
      },
      {
        videoId: 'O8ubqL0acXY',
        title: 'DJ Rella & BUGGYLAW Rep Clean N Fresh Fridayz',
        channelName: 'Team Short Ghad Music',
        posterUrl: ytHdThumb('O8ubqL0acXY'),
      },
      {
        videoId: 'fEoM5NF2BmY',
        title: 'Boxing Match: DJ Rella vs Energy',
        channelName: 'East House Productions',
        posterUrl: '/assets/aistudio/dj_energy_live_club.jpg',
      },
    ],
  },
  {
    id: 'dj-rella-waspness',
    name: 'DJ Rella (Demar Harrison)',
    crew: 'Waspness Music · Tun Tun Wasp · La-Fam Ent',
    eventTitle: 'DJ Rella Official Channel, TV & Live Events',
    schedule: 'Weekend Rotations & Special Fetes',
    location: 'St. Thomas · Kingston · TVJ & CVM Live',
    badge: 'Official Channel',
    imageUrl: '/src/assets/images/dj_rella_real_portrait.jpg',
    imageAlt: 'Demar DJ Rella Harrison authentic portrait with sunglasses and chain in Kingston Jamaica',
    description:
      'Official portrait and live appearances of Demar "DJ Rella" Harrison from the official DJ RELLA channel and TV broadcasts (TVJ WiFi Choice & CVM TV) — powering Waspness Music, Tun Tun Wasp, and La-Fam Ent parties alongside I-Octane, DJ Energy, and BUGGYLAW.',
    roster: ['DJ Rella (@realdjrella)', 'Waspness Fashions', 'Tun Tun Wasp', 'La-Fam Ent'],
    query: 'DJ Rella Waspness music Jamaica',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=DJ+Rella+waspnesmusic',
    socialLinks: [
      { label: 'IG @realdjrella', url: 'https://www.instagram.com/realdjrella/', kind: 'instagram' },
      { label: 'Waspness Fashions IG', url: 'https://www.instagram.com/explore/tags/waspnessfashions/', kind: 'instagram' },
      { label: 'IG #waspnesmusic', url: 'https://www.instagram.com/explore/tags/waspnesmusic/', kind: 'instagram' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'HwFd3kcxlFo',
        title: 'TOUCH OF RED (DJ Rella Official)',
        channelName: 'DJ RELLA',
        posterUrl: ytHdThumb('HwFd3kcxlFo'),
      },
      {
        videoId: 'dziFePqFbrk',
        title: 'I-Octane Representing for DJ Rella',
        channelName: 'DJ RELLA',
        posterUrl: ytHdThumb('dziFePqFbrk'),
      },
      {
        videoId: 'od5TAET_SVc',
        title: 'DJ Rella (La-Fam) Live Christmas Bling-as Ball',
        channelName: 'demar harrison',
        posterUrl: ytHdThumb('od5TAET_SVc'),
      },
      {
        videoId: 'wBh8J6lOUyw',
        title: 'DJ Rella Ft. on WiFi Choice TVJ',
        channelName: 'DJ RELLA',
        posterUrl: ytHdThumb('wBh8J6lOUyw'),
      },
      {
        videoId: 'tMAvWD53YaM',
        title: 'DJ Rella @ CVM TV Live at La Fam Pool Party',
        channelName: 'DJ RELLA',
        posterUrl: ytHdThumb('tMAvWD53YaM'),
      },
      {
        videoId: 'jaeXGTq6LaQ',
        title: '#Ultimate #Glow #Party #Waspnesmusic — DJ Rella at Work',
        channelName: 'DJ RELLA',
        posterUrl: ytHdThumb('jaeXGTq6LaQ'),
      },
      {
        videoId: 'uTuIMSPP_qs',
        title: 'DJ Rella & Fire Flames ft. Trapical — Tun Tun Wasp (Wet Up Riddim)',
        channelName: 'Team Short Ghad Music',
        posterUrl: ytHdThumb('uTuIMSPP_qs'),
      },
      {
        videoId: 'hF9j2ysD5rg',
        title: 'Dizzle JA, Money Pallet & DJ Rella @ Full Revv Cook Out',
        channelName: 'Team Short Ghad Music',
        posterUrl: ytHdThumb('hF9j2ysD5rg'),
      },
    ],
  },
  {
    id: 'boom-boom-uptown',
    name: 'Marlon "Boom Boom" Wizard',
    crew: 'World Team · Uptown Mondays',
    eventTitle: 'Uptown Mondays ("The Stadium") — 2026 Sessions',
    schedule: 'Every Monday · Midnight – 3:00 AM',
    location: 'Savannah Plaza, 35 Constant Spring Rd, Half-Way Tree, Kingston',
    badge: 'Every Monday',
    imageUrl: ytHdThumb('WXXxZGa9WJM'),
    imageAlt: 'Boom Boom Shellin Uptown Mondays in Kingston Jamaica',
    description:
      'Kingston’s flagship Monday-night street dance featuring 2026 anniversary nights, surprise guest appearances including Sean Paul & Malie Donn, and non-stop juggling by Boom Boom, Harry Hype, Milo & DJ Mental.',
    roster: ['Boom Boom', 'Harry Hype', 'Milo', 'DJ Mental'],
    query: 'Uptown Mondays 2026 Kingston Boom Boom',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=Uptown+Mondays+2026+Kingston',
    verifiedSeedVideos: [
      {
        videoId: 'WXXxZGa9WJM',
        title: 'Boom Boom Shellin Uptown Mondays',
        channelName: 'BonJamTV',
        posterUrl: ytHdThumb('WXXxZGa9WJM'),
      },
      {
        videoId: '68EbUu3tJ54',
        title: 'Uptown Mondays Big Anniversary Dance (Oct 2026) — Stone Love, Boom Boom & DJ Mental',
        channelName: 'Nighthawk Social Media Tv.',
        posterUrl: ytHdThumb('68EbUu3tJ54'),
      },
      {
        videoId: '6geozbuVGU0',
        title: 'Ding Dong, Selector Boom Boom & DFT Skankers Take Over Uptown Mondays',
        channelName: 'Dancehall Space Live Audios and Mixtapes',
        posterUrl: ytHdThumb('6geozbuVGU0'),
      },
      {
        videoId: 'eleZ8oP97As',
        title: 'PURE ENERGY! Best Dancehall Moves at Uptown Mondays 2026',
        channelName: '2GranTv Shorts',
        posterUrl: ytHdThumb('eleZ8oP97As'),
      },
      {
        videoId: '0_YvbbjKSi4',
        title: 'Sean Paul & Malie Donn Arrived @ Uptown Mondays (Sep 2026)',
        channelName: 'Nighthawk Social Media Tv.',
        posterUrl: ytHdThumb('0_YvbbjKSi4'),
      },
    ],
  },
  {
    id: 'stone-love-jungu',
    name: 'Stone Love Sound & Jungu Dungo',
    crew: 'Sound Clash & Dancehall Legends',
    eventTitle: 'Stone Love, Mighty Rock & Bass Odyssey Sessions',
    schedule: 'Rotating Island-Wide Nights',
    location: 'Kingston · Tivoli · Montego Bay Hip Strip',
    badge: 'Sound Legends',
    imageUrl: ytHdThumb('nIoxkmYKZV8'),
    imageAlt: 'Stone Love Sound System alongside Mighty Rock and Bass Odyssey in Jamaica',
    description:
      'Authentic Jamaican sound system juggling, dubplates, and pack-outs featuring Stone Love Sound alongside Mighty Rock, Bass Odyssey, Jungu Dungo, and Boom Draw.',
    roster: ['Stone Love Sound', 'Bass Odyssey', 'Jungu Dungo', 'Boom Draw'],
    query: 'Stone Love sound system Jamaica live',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=Stone+Love+sound+system+Jamaica',
    verifiedSeedVideos: [
      {
        videoId: 'nIoxkmYKZV8',
        title: 'Stone Love Sound alongside Mighty Rock & Bass Odyssey Sound',
        channelName: 'Deejay Timmy Sound Station Tv',
        posterUrl: ytHdThumb('nIoxkmYKZV8'),
      },
      {
        videoId: '4HRJ4R4HJGs',
        title: 'Stone Love Sound System Juggling Live',
        channelName: 'YOUNG GEE MUZIK',
        posterUrl: ytHdThumb('4HRJ4R4HJGs'),
      },
      {
        videoId: 'W9AGZUA0GpQ',
        title: 'Singing Melody | Stone Love Dubplate',
        channelName: 'Up 2Di Time',
        posterUrl: ytHdThumb('W9AGZUA0GpQ'),
      },
    ],
  },
  {
    id: 'kevin-genius',
    name: 'Kevin Genius',
    crew: 'Kevin Genius .TV · Hot Steppa Sound',
    eventTitle: 'Brave & Bold Riddim (2026) & St. Thomas Live Sets',
    schedule: 'Live Event Nights & Riddim Mixes',
    location: 'St. Thomas · Kingston · Diaspora',
    badge: 'Selector & DJ',
    imageUrl: ytHdThumb('OZ1LO9o9ztc'),
    imageAlt: 'Kevin Genius — Brave And Bold Riddim 2026 Mixed by East Vibration Records',
    description:
      'Jamaican selector, MC, and event personality behind Kevin Genius .TV and associated with Hot Steppa Sound System — delivering 2026 riddim mixes, Reggae Falls live sets, and classic sound clashes.',
    roster: ['Kevin Genius', 'Hot Steppa Sound', 'East Vibration Records'],
    query: 'Kevin Genius Jamaica selector riddim',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=Kevin+Genius+TV+Jamaica',
    socialLinks: [
      { label: 'hotsteppamusic.com', url: 'https://www.hotsteppamusic.com', kind: 'web' },
      { label: 'Find Kevin Genius IG', url: 'https://www.instagram.com/explore/tags/kevingenius/', kind: 'instagram' },
      { label: 'Kevin Genius .TV', url: 'https://www.youtube.com/results?search_query=Kevin+Genius+.TV', kind: 'youtube' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'OZ1LO9o9ztc',
        title: 'Kevin Genius — Brave And Bold Riddim (2026 Mixed)',
        channelName: 'East Vibration Records',
        posterUrl: ytHdThumb('OZ1LO9o9ztc'),
      },
      {
        videoId: '2Lalz1qf1cc',
        title: 'Kevin Genius — Holy Mountain Riddim Mix',
        channelName: 'East Vibration Records',
        posterUrl: ytHdThumb('2Lalz1qf1cc'),
      },
      {
        videoId: 'kpbXijzSr4Y',
        title: 'Kevin Genius — @ Who Who Badda Part 4',
        channelName: 'Kevin Genius .TV',
        posterUrl: ytHdThumb('kpbXijzSr4Y'),
      },
      {
        videoId: 'EPajrTh7N2U',
        title: 'Kevin Genius at Reggae Falls, Hillside, St. Thomas Part 2',
        channelName: 'Kevin Genius .TV',
        posterUrl: ytHdThumb('EPajrTh7N2U'),
      },
      {
        videoId: 'n0fmvWvNvE8',
        title: 'Kevin Genius, Boom Boom & Richie Stephens @ Under The Light',
        channelName: 'Kevin Genius .TV',
        posterUrl: ytHdThumb('n0fmvWvNvE8'),
      },
      {
        videoId: 'nwr4cHqjjpg',
        title: 'Kevin Genius & Avalanche Live @ Red & Black',
        channelName: 'Kevin Genius .TV',
        posterUrl: ytHdThumb('nwr4cHqjjpg'),
      },
    ],
  },
  {
    id: 'kemar-genius',
    name: 'Kemar Genius',
    crew: 'RJR 94 FM Night Stalker · Radio & Selector',
    eventTitle: 'RJR 94 FM Broadcasts & All-Genre Live Mixes',
    schedule: 'Live Radio Premieres & Nightlife Sets',
    location: 'Kingston · St. Elizabeth · RJR 94 FM',
    badge: 'Radio & DJ',
    imageUrl: ytHdThumb('rUvxMoxBFvE'),
    imageAlt: 'Kemar Genius live on RJR 94 FM Night Stalker playing Dancehall and Reggae',
    description:
      'Jamaican radio personality, DJ, and selector hosting Night Stalker sessions on RJR 94 FM (Radio Jamaica) — premiering fresh dancehall, reggae, soca, hip-hop, R&B, and island nightlife sets.',
    roster: ['Kemar Genius', 'RJR 94 FM Night Stalker'],
    query: 'Kemar Genius RJR94 Jamaica selector',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=Kemar+Genius+RJR',
    socialLinks: [
      { label: 'Find Kemar Genius IG', url: 'https://www.instagram.com/explore/tags/kemargenius/', kind: 'instagram' },
      { label: 'Kemar Genius YouTube', url: 'https://www.youtube.com/results?search_query=Kemar+Genius+RJR94', kind: 'youtube' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'rUvxMoxBFvE',
        title: 'Kemar Genius On RJR 94 FM 12am–5am (Night Stalker)',
        channelName: 'Kemar Genius',
        posterUrl: ytHdThumb('rUvxMoxBFvE'),
      },
      {
        videoId: '0uZAZsjNndE',
        title: 'Kemar Genius Premieres New Single On RJR 94 FM',
        channelName: 'Kemar Genius',
        posterUrl: ytHdThumb('0uZAZsjNndE'),
      },
      {
        videoId: 'juzSCtr_UCA',
        title: 'Kemar Genius Plays All-Genre Mix (Reggae, Dancehall, Soca)',
        channelName: 'Kemar Genius',
        posterUrl: ytHdThumb('juzSCtr_UCA'),
      },
      {
        videoId: 'a0TGDMkKK8c',
        title: "KB — Can't Satisfy (Kemar Genius RJR94 Premiere)",
        channelName: 'Kemar Genius',
        posterUrl: ytHdThumb('a0TGDMkKK8c'),
      },
      {
        videoId: 'Cj5dVvr2m5k',
        title: 'Kemar Genius Birthday Bash — All White Edition',
        channelName: 'EDMOND WHOLLERY',
        posterUrl: ytHdThumb('Cj5dVvr2m5k'),
      },
      {
        videoId: 'xRIGYN0_FZE',
        title: 'Kemar Genius Outside Wid Da G Dem & Bullseye',
        channelName: 'Kemar Genius',
        posterUrl: ytHdThumb('xRIGYN0_FZE'),
      },
    ],
  },
  {
    id: 'bazzle-champain',
    name: 'Bazzle Champain',
    crew: 'Bazzle Champain Records · Selector & Mixtapes',
    eventTitle: 'Official Dancehall Mixtapes & 1Law Tapes',
    schedule: 'New Mixtape Drops & Street Rotations',
    location: 'Jamaica · Global Streaming',
    badge: 'Mixtape DJ',
    imageUrl: ytHdThumb('o9zjrRViATU'),
    imageAlt: 'Bazzle Champain 2K25 Dancehall Mix from Bazzle Champain Records',
    description:
      'Selector and mixtape curator behind Bazzle Champain Records — delivering Chronic Law 1Law tapes, 6ixxStreet dancehall mixes, Jamal dunce mixtapes, and non-stop juggling sessions.',
    roster: ['Bazzle Champain', 'Bazzle Champain Records'],
    query: 'Bazzle Champain dancehall mixtape Jamaica',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=Bazzle+Champain+Records',
    socialLinks: [
      { label: 'Find Bazzle Champain IG', url: 'https://www.instagram.com/explore/tags/bazzlechampain/', kind: 'instagram' },
      { label: 'Bazzle Champain Records', url: 'https://www.youtube.com/results?search_query=Bazzle+Champain+Records', kind: 'youtube' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'o9zjrRViATU',
        title: 'Bazzle Champain 2K25 Dancehall Mix',
        channelName: 'Bazzle Champain Records',
        posterUrl: ytHdThumb('o9zjrRViATU'),
      },
      {
        videoId: 'RnPlikAkTUY',
        title: 'Chronic Law — Tropical Oasis [Bazzle Champain]',
        channelName: 'Bazzle Champain Records',
        posterUrl: ytHdThumb('RnPlikAkTUY'),
      },
      {
        videoId: 'jh8NYyj3zJM',
        title: 'Chronic Law — Meditation 1Law Tape ft. Bazzle Champain',
        channelName: 'Bazzle Champain Records',
        posterUrl: ytHdThumb('jh8NYyj3zJM'),
      },
      {
        videoId: '3TUY2O3Vi_E',
        title: '6ixxStreet Dancehall Mix By Bazzle Champain',
        channelName: 'Bazzle Champain Records',
        posterUrl: ytHdThumb('3TUY2O3Vi_E'),
      },
      {
        videoId: 'RcNqrOR4y9w',
        title: 'Jamal Dunce Mixtape — Bazzle Champain',
        channelName: 'Bazzle Champain Records',
        posterUrl: ytHdThumb('RcNqrOR4y9w'),
      },
      {
        videoId: 'SSN6A2adJn8',
        title: 'Geralmusik — Mixtape Bazzle Champagne',
        channelName: 'dung A yaad',
        posterUrl: ytHdThumb('SSN6A2adJn8'),
      },
    ],
  },
  {
    id: 'cd-banging-selector',
    name: 'CD Banging',
    crew: 'CD BANGING · Mr. Banging Mixtapes',
    eventTitle: 'Money Man, Murder Dem & Spin U Roll Dancehall Mixes',
    schedule: 'Nonstop Continuous Dancehall Juggling',
    location: 'Kingston, Jamaica · Mixcloud & YouTube',
    badge: 'Mixtape Icon',
    imageUrl: ytHdThumb('_ffhw65z7hs'),
    imageAlt: 'CD Banging Money Man Dancehall Mix',
    description:
      'Jamaican selector and mixtape producer CD Banging (AKA Mr. Banging) dropping continuous hardcore juggling mixes and collaborations with Simply Divine & Jjaingotti.',
    roster: ['CD Banging', 'Simply Divine', 'Jjaingotti'],
    query: 'CD Banging dancehall mixtape',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=CD+Banging+Dancehall+Mix',
    socialLinks: [
      { label: 'YouTube Mixes', url: 'https://www.youtube.com/results?search_query=CD+Banging+Dancehall+Mix', kind: 'youtube' },
      { label: 'CD Banging IG', url: 'https://www.instagram.com/explore/tags/cdbanging/', kind: 'instagram' },
    ],
    verifiedSeedVideos: [
      {
        videoId: '_ffhw65z7hs',
        title: 'CD BANGING — Money Man Dancehall Mix',
        channelName: 'CD BANGING',
        posterUrl: ytHdThumb('_ffhw65z7hs'),
      },
      {
        videoId: 'BIJxh-S7Vug',
        title: 'CD BANGING — Murder Dem Dancehall Mix',
        channelName: 'CD BANGING',
        posterUrl: ytHdThumb('BIJxh-S7Vug'),
      },
      {
        videoId: 'nQR15Aw5UIA',
        title: 'CD BANGING (Mr. Banging) & Jjaingotti — Spin U Roll',
        channelName: 'CD BANGING',
        posterUrl: ytHdThumb('nQR15Aw5UIA'),
      },
      {
        videoId: '3eGKuaBQpuM',
        title: 'Simply Divine feat. CD Banging — Island Vibes',
        channelName: 'Jahdoniai Records',
        posterUrl: ytHdThumb('3eGKuaBQpuM'),
      },
    ],
  },
  {
    id: 'dj-kenny-mixtape',
    name: 'DJ Kenny (@realdjkenny)',
    crew: 'Bad Bad Kenny · MixFix 2026',
    eventTitle: 'Money Walk, Businessman & Dancehall MixFix Series',
    schedule: 'Weekly 2026 Street Mixtape Drops',
    location: 'Kingston · Island-Wide Street Rotation',
    badge: 'Mixtape King',
    imageUrl: ytHdThumb('6ll7JZOXHgk'),
    imageAlt: 'DJ Kenny MixFix 2026 Dancehall Mixtape',
    description:
      'Jamaica’s premier street mixtape DJ behind the viral MixFix 2026 series — blasting Vybz Kartel, Masicka, Skillibeng, Chronic Law, and Valiant across buses, corners, and global speakers.',
    roster: ['DJ Kenny', 'Bad Bad Kenny', 'Reggae Vibes Promo'],
    query: 'DJ Kenny MixFix 2026 dancehall',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=DJ+Kenny+MixFix+2026',
    socialLinks: [
      { label: 'IG @realdjkenny', url: 'https://www.instagram.com/realdjkenny/', kind: 'instagram' },
      { label: 'MixFix 2026 YouTube', url: 'https://www.youtube.com/results?search_query=DJ+Kenny+MixFix+2026', kind: 'youtube' },
    ],
    verifiedSeedVideos: [
      {
        videoId: '6ll7JZOXHgk',
        title: 'DJ Kenny — Money Walk (MixFix 2026)',
        channelName: 'Bad Bad Kenny',
        posterUrl: ytHdThumb('6ll7JZOXHgk'),
      },
      {
        videoId: '--OJwz_hWfc',
        title: 'DJ Kenny — Businessman (MixFix 2026)',
        channelName: 'Bad Bad Kenny',
        posterUrl: ytHdThumb('--OJwz_hWfc'),
      },
      {
        videoId: 'tSsmTcfwD3c',
        title: 'DJ Kenny — No Question (MixFix 2026)',
        channelName: 'Bad Bad Kenny',
        posterUrl: ytHdThumb('tSsmTcfwD3c'),
      },
      {
        videoId: 'pI1201P-WwE',
        title: 'DJ Kenny — Every Case (MixFix 2026)',
        channelName: 'Bad Bad Kenny',
        posterUrl: ytHdThumb('pI1201P-WwE'),
      },
    ],
  },
  {
    id: 'dj-don-kingston',
    name: 'DJ Don Kingston',
    crew: 'DJ Don · @djdonkingston_cdmix',
    eventTitle: 'Dons Anthem 2026, What a Hell & Claim It Mixes',
    schedule: '2026 Continuous Juggling Sessions',
    location: 'Kingston, Jamaica',
    badge: 'Mixtape Icon',
    imageUrl: ytHdThumb('vLXv7LUMHH8'),
    imageAlt: 'DJ Don Kingston Dons Anthem Dancehall Mix 2026',
    description:
      'Rapid-fire Kingston street selector DJ Don (DJ Don Kingston) spinning high-octane CD mixes and 2026 dancehall anthems.',
    roster: ['DJ Don Kingston', 'Dream Sound Media'],
    query: 'DJ Don Kingston dancehall mix 2026',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=DJ+Don+Kingston+Dancehall+Mix+2026',
    socialLinks: [
      { label: 'IG @djdonkingston_cdmix', url: 'https://www.instagram.com/djdonkingston_cdmix/', kind: 'instagram' },
      { label: 'YouTube Channel', url: 'https://www.youtube.com/results?search_query=DJ+Don+Kingston', kind: 'youtube' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'vLXv7LUMHH8',
        title: 'DJ Don Kingston — Dons Anthem Dancehall Mix 2026',
        channelName: 'Dj Don Kingston',
        posterUrl: ytHdThumb('vLXv7LUMHH8'),
      },
      {
        videoId: 'ZZvHB08ow1Y',
        title: 'DJ Don Kingston — What a Hell Dancehall Mix 2026',
        channelName: 'Dj Don Kingston',
        posterUrl: ytHdThumb('ZZvHB08ow1Y'),
      },
      {
        videoId: 'xawSq1DqYC4',
        title: 'DJ Don Kingston — Claim It Dancehall Mix',
        channelName: 'Dj Don Kingston',
        posterUrl: ytHdThumb('xawSq1DqYC4'),
      },
    ],
  },
  {
    id: 'dj-fire-chief',
    name: 'DJ Fire Chief',
    crew: 'Fire Chief · Downtown Kingston Heat',
    eventTitle: 'Downtown Kingston Takeover & Run Bout Yah Mixes',
    schedule: 'Live Sound Sessions & Club Remixes',
    location: 'Downtown Kingston, Jamaica',
    badge: 'Fire Selector',
    imageUrl: ytHdThumb('yv7lDENenuw'),
    imageAlt: 'Downtown Kingston Takeover DJ CD King and DJ Fire Chief',
    description:
      'Explosive selector DJ Fire Chief bringing Downtown Kingston heat alongside DJ CD King, classic mixtape sets like "Run Bout Yah", and high-energy live club remixes.',
    roster: ['DJ Fire Chief', 'DJ CD King'],
    query: 'DJ Fire Chief dancehall mix',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=DJ+Fire+Chief+Dancehall',
    socialLinks: [
      { label: 'YouTube Mixes', url: 'https://www.youtube.com/results?search_query=DJ+Fire+Chief+Dancehall', kind: 'youtube' },
      { label: 'Find IG #djfirechief', url: 'https://www.instagram.com/explore/tags/djfirechief/', kind: 'instagram' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'yv7lDENenuw',
        title: 'Downtown Kingston Takeover — DJ CD King & DJ Fire Chief',
        channelName: 'DJ CD KING',
        posterUrl: ytHdThumb('yv7lDENenuw'),
      },
      {
        videoId: 'WZp5Ma94sSE',
        title: 'DJ Fire Chief — Run Bout Yah Dancehall Mix',
        channelName: 'DANCEHALL STARS 876',
        posterUrl: ytHdThumb('WZp5Ma94sSE'),
      },
      {
        videoId: 'EXpEbRNKJYE',
        title: 'DJ Fire Chief — Getting Started Live Set',
        channelName: 'Dj fire chief',
        posterUrl: ytHdThumb('EXpEbRNKJYE'),
      },
    ],
  },
  {
    id: 'dj-shawn-13-boasy',
    name: 'DJ Shawn 13',
    crew: 'Boasy Tuesdays · Rags 2 Riches Selector',
    eventTitle: 'Boasy Tuesdays & Feel Good Early Thursdays',
    schedule: 'Weekly Kingston Tuesdays & Global Sound Sets',
    location: 'Kingston, Jamaica · Diaspora Circuit',
    badge: 'Crown Selector',
    imageUrl: '/assets/aistudio/IMG-20261221-WA0000_28ad3dff.jpg',
    imageAlt: 'DJ Shawn 13 official gold crown promo artwork behind decks and speakers',
    description:
      'Jamaican selector icon DJ Shawn 13 lighting up Boasy Tuesdays alongside Boom Boom, Reggae Segment selections, and Feel Good Early Thursdays with Bounty Killer & DJ Skeng.',
    roster: ['DJ Shawn 13', 'Boasy Tuesdays Crew'],
    query: 'DJ Shawn 13 Boasey Tuesdays Jamaica dancehall',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=DJ+Shawn+13+Jamaica+Boasey+Tuesdays',
    socialLinks: [
      { label: 'YouTube Sets', url: 'https://www.youtube.com/results?search_query=DJ+Shawn+13+Jamaica+Boasey+Tuesdays', kind: 'youtube' },
      { label: 'IG #djshawn13', url: 'https://www.instagram.com/explore/tags/djshawn13/', kind: 'instagram' },
    ],
    verifiedSeedVideos: [
      {
        videoId: 'osX__MIgP14',
        title: 'DJ SHAWN 13 — Rags 2 Riches (Live Selection)',
        channelName: 'The Original Dancehall Channel',
        posterUrl: ytHdThumb('osX__MIgP14'),
      },
      {
        videoId: 'zCuzz6OJgLA',
        title: 'Boasy Tuesdays — DJ Shawn 13 & Boom Boom',
        channelName: 'The Original Dancehall Channel',
        posterUrl: ytHdThumb('zCuzz6OJgLA'),
      },
      {
        videoId: '2dZKO_kNUz8',
        title: 'Boasy Tuesday & DJ Shawn 13 Boom Boom',
        channelName: 'Scrap1 Original Dancehall Channel',
        posterUrl: ytHdThumb('2dZKO_kNUz8'),
      },
      {
        videoId: 'agvjyLz2ipI',
        title: 'DJ Shawn 13 — Reggae Segment @ Boasey Tuesdays',
        channelName: 'Nighthawk Social Media Tv.',
        posterUrl: ytHdThumb('agvjyLz2ipI'),
      },
      {
        videoId: 'JpEFt8cKojk',
        title: 'Bounty Killer, DJ Skeng & DJ Shawn 13 @ Feel Good Early Thursdays',
        channelName: 'Nighthawk Social Media Tv.',
        posterUrl: ytHdThumb('JpEFt8cKojk'),
      },
    ],
  },
  {
    id: 'dj-treasure-karim-frass',
    name: 'DJ Treasure, DJ Karim & ZJ Liquid',
    crew: 'The Mixtape Emperors & Stainless Records',
    eventTitle: '2026 Dancehall Vol. 3, R.O.T.M & Zip 103 Mixes',
    schedule: 'Weekly Fridays & Radio Rotations',
    location: 'Kingston, Jamaica · Global',
    badge: 'Mixtape Royalty',
    imageUrl: ytHdThumb('1Ru9lS1U0lM'),
    imageAlt: 'DJ Treasure Dancehall Mix 2026 Vol 3',
    description:
      'Powerhouse mixtape trailblazers DJ Treasure ("The Mixtape Emperor"), DJ Karim (Stainless Records), DJ Frass, ZJ Liquid (Zip 103 FM), DJ Smoke (Renaissance Sound), and Fire Links.',
    roster: ['DJ Treasure', 'DJ Karim', 'DJ Frass', 'ZJ Liquid', 'DJ Smoke'],
    query: 'DJ Treasure DJ Karim ZJ Liquid 2026 dancehall mix',
    youtubeSearchUrl:
      'https://www.youtube.com/results?search_query=DJ+Treasure+Dancehall+Mix+2026',
    socialLinks: [
      { label: 'DJ Treasure YT', url: 'https://www.youtube.com/results?search_query=DJ+Treasure+Dancehall+Mix+2026', kind: 'youtube' },
      { label: 'DJ Karim YT', url: 'https://www.youtube.com/results?search_query=DJ+Karim+Stainless+2026', kind: 'youtube' },
    ],
    verifiedSeedVideos: [
      {
        videoId: '1Ru9lS1U0lM',
        title: 'DJ Treasure — Dancehall Mix 2026 Vol. 3',
        channelName: 'DJ Treasure',
        posterUrl: ytHdThumb('1Ru9lS1U0lM'),
      },
      {
        videoId: 'OnUFkkFnrjY',
        title: 'DJ Karim Stainless — R.O.T.M (Return Of The Mixtape 2026)',
        channelName: 'DJ KARIM',
        posterUrl: ytHdThumb('OnUFkkFnrjY'),
      },
      {
        videoId: 'ErzqoW2dIQU',
        title: 'ZJ Liquid — New Dancehall Mix 2026 Vol. 20.0',
        channelName: 'ZJ Liquid Music',
        posterUrl: ytHdThumb('ErzqoW2dIQU'),
      },
      {
        videoId: '16TS-XgHp1s',
        title: 'DJ Frass Records — Dancehall Night Riddim Mix',
        channelName: 'Drop Di Riddim Mixes',
        posterUrl: ytHdThumb('16TS-XgHp1s'),
      },
    ],
  },
];

interface InstagramSpotlight {
  id: string;
  handle: string;
  title: string;
  role: string;
  note: string;
  url: string;
  fallbackSearchUrl: string;
  posterUrl: string;
  posterAlt: string;
  accent: string;
  isFashion?: boolean;
}

const INSTAGRAM_SPOTLIGHTS: InstagramSpotlight[] = [
  {
    id: 'ig-realdjrella',
    handle: '@realdjrella',
    title: 'DJ Rella (Demar Harrison)',
    role: 'Instagram Spotlight · Selector & DJ',
    note: 'Official Demar "DJ Rella" Harrison photo — Waspness Music · Tun Tun Wasp · La-Fam Ent.',
    url: 'https://www.instagram.com/realdjrella/',
    fallbackSearchUrl: 'https://www.instagram.com/explore/tags/djrella/',
    posterUrl: '/src/assets/images/dj_rella_real_portrait.jpg',
    posterAlt: 'Real photo of Demar DJ Rella Harrison in sunglasses and chain',
    accent: 'from-fuchsia-600/30 via-[#1C0F24] to-[#071A18]',
  },
  {
    id: 'ig-waspness-fashions',
    handle: 'Waspness Fashions',
    title: 'Waspness Fashions',
    role: 'Instagram Spotlight · Fashion & Lifestyle',
    note: 'Official fashion, event drip, and street style linked to Waspness Music & DJ Rella.',
    url: 'https://www.instagram.com/explore/tags/waspnessfashions/',
    fallbackSearchUrl: 'https://www.instagram.com/waspnessfashions/',
    posterUrl: ytHdThumb('jaeXGTq6LaQ'),
    posterAlt: 'Waspness Fashions and Waspness Music glow party style',
    accent: 'from-amber-500/30 via-[#241607] to-[#071A18]',
    isFashion: true,
  },
  {
    id: 'ig-314energy',
    handle: '@314energy',
    title: 'DJ Energy & BUGGYLAW',
    role: 'Instagram Spotlight · Law Vybz Team',
    note: 'Verified Instagram post & live console sessions featuring DJ Energy (@314energy) and BUGGYLAW — Law Vybz Team.',
    url: 'https://www.instagram.com/p/BlDv-5MDiqf/?evlk=MTZ0MWEwMnd1OXdvcA==',
    fallbackSearchUrl: 'https://www.instagram.com/314energy/',
    posterUrl: '/assets/aistudio/dj_energy_live_club.jpg?v=3',
    posterAlt: 'Club photo of DJ Energy and BUGGYLAW with crew live at Live Stush',
    accent: 'from-emerald-500/30 via-[#08241C] to-[#071A18]',
  },
  {
    id: 'ig-buggylaw',
    handle: 'BUGGYLAW',
    title: 'BUGGYLAW · Law Vybz & DJ Energy',
    role: 'Instagram & Facebook · Selector & Promoter',
    note: 'Live Law Vybz Thursdays & Kingston console sessions featuring BUGGYLAW alongside DJ Energy (@314energy).',
    url: 'https://www.instagram.com/p/BlDv-5MDiqf/?evlk=MTZ0MWEwMnd1OXdvcA==',
    fallbackSearchUrl: 'https://www.facebook.com/search/top?q=BUGGYLAW%20Law%20Vybz',
    posterUrl: '/assets/aistudio/energy_buggylaw_console_live.jpg',
    posterAlt: 'BUGGYLAW and DJ Energy live on the console at Law Vybz Thursday in Kingston',
    accent: 'from-sky-500/30 via-[#091F2C] to-[#071A18]',
  },
];

const UPCOMING_JAMAICA_EVENTS: UpcomingEventItem[] = [
  {
    id: 'ev-uptown-weekly',
    title: 'Uptown Mondays — Weekly Kingston Session',
    dateIso: '2026-12-21T23:30:00Z',
    dateLabel: 'Every Monday · Next: Dec 21, 2026',
    location: 'Savannah Plaza, Half-Way Tree, Kingston',
    tag: 'Weekly',
    videoId: '68EbUu3tJ54',
    posterUrl: ytHdThumb('68EbUu3tJ54'),
    highlightNote: 'Boom Boom & World Team alongside top selectors & dancers.',
  },
  {
    id: 'ev-sting-2026',
    title: 'Sting 2026 — Boxing Day Clash',
    dateIso: '2026-12-26T22:00:00Z',
    dateLabel: 'Dec 26, 2026 · Boxing Day',
    location: 'Jarrett Park, Montego Bay',
    tag: 'Major Clash',
    videoId: 'wFC3pRD2s7o',
    posterUrl: ytHdThumb('wFC3pRD2s7o'),
    highlightNote: 'Jamaica’s iconic year-end lyrical clash & stage show.',
  },
  {
    id: 'ev-beres-2026',
    title: 'Beres Hammond Live Homecoming Concert',
    dateIso: '2026-12-27T21:00:00Z',
    dateLabel: 'Dec 27, 2026',
    location: 'Kingston, Jamaica',
    tag: 'Live Concert',
    videoId: 'yhXKUjdtqAs',
    posterUrl: ytHdThumb('yhXKUjdtqAs'),
    highlightNote: 'Full live band homecoming concert closing out 2026.',
  },
  {
    id: 'ev-frenchmen-xodus',
    title: 'Frenchmen Climax & Xodus WET Music Festival',
    dateIso: '2027-01-01T18:00:00Z',
    dateLabel: 'Jan 1–2, 2027',
    location: 'Caymanas Golf Course & Kingston',
    tag: 'New Year 2027',
    videoId: 'IscRfEvQVTI',
    posterUrl: ytHdThumb('IscRfEvQVTI'),
    highlightNote: 'Ring in 2027 with Jamaica’s flagship New Year weekend.',
  },
  {
    id: 'ev-accompong-2027',
    title: 'Accompong Maroon Festival 2027',
    dateIso: '2027-01-05T14:00:00Z',
    dateLabel: 'Jan 5–6, 2027',
    location: 'Accompong, St. Elizabeth',
    tag: 'Heritage',
    videoId: 'c5UdXlmTBFs',
    posterUrl: ytHdThumb('c5UdXlmTBFs'),
    highlightNote: 'Annual drumming, culture, and freedom celebration.',
  },
  {
    id: 'ev-rebel-salute-2027',
    title: 'Rebel Salute 2027',
    dateIso: '2027-01-16T21:00:00Z',
    dateLabel: 'January 2027',
    location: 'Grizzly’s Plantation Cove, Priory, St. Ann',
    tag: 'Flagship Roots',
    videoId: 'S-w58cLJpy0',
    posterUrl: ytHdThumb('S-w58cLJpy0'),
    highlightNote: 'Strictly conscious roots-reggae festival by Tony Rebel.',
  },
  {
    id: 'ev-sumfest-2027',
    title: 'Reggae Sumfest 2027 — Festival Week',
    dateIso: '2027-07-11T22:00:00Z',
    dateLabel: 'July 11–17, 2027',
    location: 'Montego Bay, Jamaica',
    tag: 'Summer 2027',
    videoId: 'sLdTMkKAxJk',
    posterUrl: ytHdThumb('sLdTMkKAxJk'),
    highlightNote: 'Dancehall Night, International Reggae Night & beach parties.',
  },
];

function getCountdownBadge(dateIso: string): string {
  const diffMs = new Date(dateIso).getTime() - Date.now();
  const days = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
  if (days <= 0) return 'Live / Happening Now';
  if (days === 1) return 'Tomorrow';
  return `In ${days} days`;
}

export function SelectorsShowcase({ onToast }: SelectorsShowcaseProps) {
  const [selectedCrewId, setSelectedCrewId] = useState<string>(SELECTOR_CREWS[0].id);
  const [videosByCrew, setVideosByCrew] = useState<Record<string, SelectorVideo[]>>(() =>
    Object.fromEntries(SELECTOR_CREWS.map((c) => [c.id, c.verifiedSeedVideos])),
  );
  const [loadingCrewId, setLoadingCrewId] = useState<string | null>(null);
  const [playingVideo, setPlayingVideo] = useState<SelectorVideo | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});
  const [eventOffset, setEventOffset] = useState(0);

  const selectedCrew =
    SELECTOR_CREWS.find((c) => c.id === selectedCrewId) || SELECTOR_CREWS[0];

  // Filter strictly to current & upcoming events (never past)
  const upcomingEvents = useMemo(() => {
    const now = Date.now() - 1000 * 60 * 60 * 12;
    return UPCOMING_JAMAICA_EVENTS.filter(
      (ev) => new Date(ev.dateIso).getTime() >= now || ev.tag === 'Weekly',
    );
  }, []);

  // Keep upcoming events flowing smoothly every 7s
  useEffect(() => {
    if (upcomingEvents.length <= 4) return;
    const t = setInterval(() => {
      setEventOffset((prev) => (prev + 1) % upcomingEvents.length);
    }, 7000);
    return () => clearInterval(t);
  }, [upcomingEvents.length]);

  const visibleUpcoming = useMemo(() => {
    const list: UpcomingEventItem[] = [];
    for (let i = 0; i < Math.min(4, upcomingEvents.length); i++) {
      list.push(upcomingEvents[(eventOffset + i) % upcomingEvents.length]);
    }
    return list;
  }, [upcomingEvents, eventOffset]);

  const loadCrewVideos = async (crew: SelectorCrew, notify = false) => {
    setLoadingCrewId(crew.id);
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(crew.query)}&mode=dancehall`,
      );
      if (!res.ok) throw new Error('Search unavailable');
      const data = await res.json();
      const fetched: SelectorVideo[] = Array.isArray(data?.items)
        ? data.items.slice(0, 6)
        : [];
      if (fetched.length > 0) {
        const seen = new Set(crew.verifiedSeedVideos.map((v) => v.videoId));
        const merged = [
          ...crew.verifiedSeedVideos,
          ...fetched.filter((v) => !seen.has(v.videoId)),
        ].slice(0, 8);
        setVideosByCrew((prev) => ({ ...prev, [crew.id]: merged }));
        if (notify) {
          onToast?.(`Loaded ${merged.length} HD clips for ${crew.name}.`);
        }
      } else if (notify) {
        onToast?.(`Showing verified HD clips for ${crew.name}.`);
      }
    } catch {
      if (notify) {
        onToast?.(`Showing verified HD clips for ${crew.name}.`);
      }
    } finally {
      setLoadingCrewId((curr) => (curr === crew.id ? null : curr));
    }
  };

  useEffect(() => {
    void loadCrewVideos(selectedCrew, false);
  }, [selectedCrew.id]);

  const activeVideos = videosByCrew[selectedCrew.id] || selectedCrew.verifiedSeedVideos;

  return (
    <div className="relative">
      <TropicalLeafCorners variant="light" size="md" edges />
      <section
        id="selectors-showcase"
        aria-label="Selectors, Sound Crews and Upcoming Events"
        className="panel-watermark modern-light-shell relative p-5 sm:p-8 space-y-7"
      >
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-900/[0.07] pb-5">
        <div className="space-y-1.5">
          <p className="text-xs font-bold text-[#0F766E] uppercase tracking-wider flex items-center gap-1.5">
            <Radio className="w-3.5 h-3.5 text-[#D97706] animate-pulse" />
            Real Selectors · HD Verified Footage · Upcoming Events
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523] tracking-tight">
            Jamaica Selectors &amp; Party Crews
          </h2>
          <p className="text-xs sm:text-sm text-[#526562] max-w-2xl leading-relaxed">
            Live feeds and Instagram spotlights featuring <strong className="text-[#0B2523]">@realdjrella</strong>, <strong className="text-[#0B2523]">Waspness Fashions</strong>, <strong className="text-[#0B2523]">@314energy &amp; BUGGYLAW (Law Vybz Team)</strong>, <strong className="text-[#0B2523]">Kevin Genius</strong>, <strong className="text-[#0B2523]">Kemar Genius</strong>, <strong className="text-[#0B2523]">Bazzle Champain</strong>, <strong className="text-[#0B2523]">Boom Boom</strong>, and <strong className="text-[#0B2523]">Stone Love Sound</strong>.
          </p>
        </div>

        <button
          type="button"
          onClick={() => void loadCrewVideos(selectedCrew, true)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0 whitespace-nowrap"
        >
          <RefreshCw
            className={`w-3.5 h-3.5 ${loadingCrewId === selectedCrew.id ? 'animate-spin' : ''}`}
          />
          Search Fresh Live Clips
        </button>
      </div>

      {/* Featured Instagram Spotlights: @realdjrella · Waspness Fashions · @314energy · BUGGYLAW */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-bold uppercase tracking-wider text-[#0B2523] flex items-center gap-1.5">
            <Instagram className="w-4 h-4 text-fuchsia-600" />
            Instagram Spotlights · Waspness Fashions, @realdjrella, @314energy &amp; BUGGYLAW
          </p>
          <span className="text-[11px] text-[#526562]">Tap any card to open their Instagram page</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {INSTAGRAM_SPOTLIGHTS.map((ig) => (
            <div
              key={ig.id}
              className={`rounded-2xl overflow-hidden ring-1 ring-white/[0.12] bg-gradient-to-br ${ig.accent} text-white shadow-[0_14px_34px_-14px_rgba(11,37,35,0.45)] flex flex-col`}
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-black">
                <HighResYtImage
                  src={ig.posterUrl}
                  alt={ig.posterAlt}
                  className="w-full h-full object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent" />
                <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold text-amber-300 truncate flex items-center gap-1">
                      {ig.isFashion ? (
                        <Shirt className="w-3 h-3 shrink-0" />
                      ) : (
                        <Instagram className="w-3 h-3 shrink-0" />
                      )}
                      {ig.handle}
                    </p>
                    <p className="font-display text-base font-bold text-white leading-tight truncate">
                      {ig.title}
                    </p>
                  </div>
                </div>
              </div>
              <div className="p-3.5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-emerald-200">{ig.role}</p>
                  <p className="text-xs text-white/80 line-clamp-2 leading-relaxed">{ig.note}</p>
                </div>
                <div className="flex items-center gap-2">
                  <a
                    href={ig.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white text-[#0B2523] hover:bg-amber-300 text-xs font-bold transition-colors whitespace-nowrap"
                  >
                    <Instagram className="w-3.5 h-3.5" />
                    Open IG
                  </a>
                  <a
                    href={ig.fallbackSearchUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
                    title={`Search more for ${ig.title}`}
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Verified DJ Energy & BUGGYLAW Instagram Post Embed */}
        <div className="rounded-2xl overflow-hidden border border-emerald-900/15 bg-gradient-to-br from-[#061513] via-[#0B2523] to-[#071A18] text-white p-4 sm:p-5 grid grid-cols-1 lg:grid-cols-12 gap-5 items-center shadow-lg">
          <div className="lg:col-span-5 rounded-xl overflow-hidden bg-white border border-white/15 shadow-md">
            <iframe
              src="https://www.instagram.com/p/BlDv-5MDiqf/embed/captioned/"
              title="DJ Energy and BUGGYLAW Verified Instagram Post"
              className="w-full h-[430px] border-0 bg-white"
              loading="lazy"
            />
          </div>
          <div className="lg:col-span-7 space-y-3.5">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-400/15 border border-emerald-300/30 text-emerald-200 text-[11px] font-bold uppercase tracking-wider">
              <Instagram className="w-3.5 h-3.5" />
              Verified Post Correction · DJ Energy &amp; BUGGYLAW
            </div>
            <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-tight">
              DJ Energy (@314energy) &amp; BUGGYLAW — Official Instagram Spotlight
            </h3>
            <p className="text-xs sm:text-sm text-[#CBE3DE] leading-relaxed">
              Corrected credit &amp; verified photo spotlight: this feature showcases <strong className="text-white">DJ Energy</strong> and <strong className="text-white">BUGGYLAW</strong> of the Law Vybz Team directly from Instagram post <span className="text-amber-300 font-mono text-xs">/p/BlDv-5MDiqf/</span>, alongside their Kingston console and live party footage.
            </p>
            <div className="flex flex-wrap items-center gap-2.5">
              <a
                href="https://www.instagram.com/p/BlDv-5MDiqf/?evlk=MTZ0MWEwMnd1OXdvcA=="
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#061513] text-xs font-bold transition-colors whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5" />
                Open Exact IG Post
              </a>
              <a
                href="https://www.instagram.com/314energy/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                @314energy
              </a>
            </div>
            <div className="pt-2 border-t border-white/10">
              <UniversalShareBar
                title="DJ Energy & BUGGYLAW — Verified Instagram Spotlight"
                url="https://www.instagram.com/p/BlDv-5MDiqf/?evlk=MTZ0MWEwMnd1OXdvcA=="
                text="Check out DJ Energy (@314energy) & BUGGYLAW of the Law Vybz Team!"
                variant="compact-dark"
                label="Share DJ Energy & BUGGYLAW"
                onToast={onToast}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Real HD Photo Grid of All Selector & DJ Crews */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {SELECTOR_CREWS.map((crew) => {
          const isSelected = crew.id === selectedCrewId;
          return (
            <button
              key={crew.id}
              type="button"
              onClick={() => setSelectedCrewId(crew.id)}
              className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col bg-[#071A18] ${
                isSelected
                  ? 'border-[#D97706] ring-1 ring-[#D97706]/45 shadow-xl -translate-y-0.5'
                  : 'border-slate-900/[0.08] hover:border-[#0F766E]/60 shadow-[0_10px_28px_-14px_rgba(11,37,35,0.2)]'
              }`}
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-black">
                {!failedImgs[crew.id] ? (
                  <HighResYtImage
                    src={crew.imageUrl}
                    alt={crew.imageAlt}
                    onError={() =>
                      setFailedImgs((prev) => ({ ...prev, [crew.id]: true }))
                    }
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full bg-gradient-to-br from-[#0F766E] via-[#0B2523] to-[#D97706]/60" />
                )}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent" />
                <span className="absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#D97706] text-white shadow">
                  {crew.badge}
                </span>
                {isSelected && (
                  <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500 text-white">
                    ACTIVE
                  </span>
                )}
                <div className="absolute bottom-2.5 left-3 right-3 text-white">
                  <p className="font-display text-base font-bold leading-tight line-clamp-1">
                    {crew.name}
                  </p>
                  <p className="text-[11px] text-[#FDE68A] font-medium truncate">
                    {crew.crew}
                  </p>
                </div>
              </div>
              <div className="p-3 bg-white flex-1 flex flex-col justify-between gap-2">
                <div className="space-y-1">
                  <p className="text-xs font-semibold text-[#0B2523] line-clamp-1">
                    {crew.eventTitle}
                  </p>
                  <p className="text-[11px] text-[#526562] flex items-center gap-1 line-clamp-1">
                    <MapPin className="w-3 h-3 text-[#0F766E] shrink-0" />
                    {crew.location}
                  </p>
                </div>
                <div className="pt-2 border-t border-[#F0E9DA] flex items-center justify-between text-[11px] font-semibold">
                  <span className="text-[#0F766E] truncate">
                    {crew.verifiedSeedVideos.length} HD clips
                  </span>
                  <span className="text-[#D97706] shrink-0">Watch Footage →</span>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {/* Active Crew Event Spotlight + Verified HD YouTube Videos */}
      <div className="rounded-2xl overflow-hidden border border-[#E3DAC9] bg-[#FAF7F0] grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-4 flex flex-col bg-[#071A18] text-white">
          <div className="relative aspect-[16/10] bg-black overflow-hidden">
            {!failedImgs[selectedCrew.id] ? (
              <HighResYtImage
                src={selectedCrew.imageUrl}
                alt={selectedCrew.imageAlt}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-[#0F766E] to-[#071A18]" />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071A18] via-transparent to-transparent" />
          </div>

          <div className="p-5 space-y-3 flex-1">
            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300">
                {selectedCrew.crew}
              </p>
              <h3 className="font-display text-xl font-bold text-white">
                {selectedCrew.eventTitle}
              </h3>
            </div>

            <p className="text-xs text-emerald-100/85 leading-relaxed">
              {selectedCrew.description}
            </p>

            <div className="space-y-1.5 text-xs text-emerald-100/90 pt-1">
              <p className="flex items-start gap-2">
                <Calendar className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
                <span>{selectedCrew.schedule}</span>
              </p>
              <p className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                <span>{selectedCrew.location}</span>
              </p>
              <p className="flex items-start gap-2">
                <Users className="w-3.5 h-3.5 text-teal-300 shrink-0 mt-0.5" />
                <span>{selectedCrew.roster.join(' · ')}</span>
              </p>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <a
                href={selectedCrew.youtubeSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold transition-colors"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                More {selectedCrew.name.split(' ')[0]} Videos on YouTube
              </a>
              {selectedCrew.socialLinks?.map((link) => (
                <a
                  key={link.label}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-colors"
                >
                  {link.kind === 'instagram' ? (
                    <Instagram className="w-3.5 h-3.5 text-fuchsia-300" />
                  ) : (
                    <ExternalLink className="w-3.5 h-3.5 text-emerald-300" />
                  )}
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Verified Real HD Event Video Feed */}
        <div className="lg:col-span-8 p-5 space-y-4">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-bold text-[#0B2523] uppercase tracking-wider flex items-center gap-1.5">
              <Zap className="w-3.5 h-3.5 text-[#D97706]" />
              HD Performances &amp; Real Photos · {selectedCrew.crew}
            </p>
            <span className="text-[11px] font-mono-num text-[#526562]">
              {loadingCrewId === selectedCrew.id
                ? 'Refreshing...'
                : `${activeVideos.length} verified clips`}
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {activeVideos.map((vid) => (
              <button
                key={vid.videoId}
                type="button"
                onClick={() => setPlayingVideo(vid)}
                className="group text-left rounded-2xl overflow-hidden bg-white border border-[#E3DAC9] hover:border-[#0F766E] shadow-xs transition-all cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[16/9] bg-[#071A18] overflow-hidden">
                  <HighResYtImage
                    src={vid.posterUrl}
                    alt={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/15 group-hover:bg-black/35 transition-colors">
                    <span className="w-10 h-10 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-lg">
                      <Play className="w-4 h-4 ml-0.5 fill-white" />
                    </span>
                  </span>
                  {vid.durationLabel && (
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-[10px] font-mono-num text-white">
                      {vid.durationLabel}
                    </span>
                  )}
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
        </div>
      </div>

      {/* Upcoming & Flowing Jamaica Events Strip (Strictly Upcoming — Zero Past Dates) */}
      <div className="panel-watermark rounded-2xl bg-gradient-to-br from-[#06221E] via-[#0B2523] to-[#12201D] text-white p-5 space-y-4 border border-emerald-500/30">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="space-y-0.5">
            <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              What’s Next · Auto-Flowing Calendar (Dec 2026 – Jul 2027)
            </p>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              New &amp; Upcoming Jamaica Events
            </h3>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-[11px] font-mono-num text-emerald-200/80">
              {upcomingEvents.length} upcoming
            </span>
            <button
              type="button"
              onClick={() => setEventOffset((prev) => (prev + 1) % upcomingEvents.length)}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white cursor-pointer transition-colors"
            >
              Next Events →
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {visibleUpcoming.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() =>
                setPlayingVideo({
                  videoId: ev.videoId,
                  title: ev.title,
                  channelName: `${ev.dateLabel} · ${ev.location}`,
                  posterUrl: ev.posterUrl,
                })
              }
              className="group text-left rounded-xl overflow-hidden bg-black/50 border border-white/12 hover:border-amber-400/70 transition-all cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-black overflow-hidden">
                <HighResYtImage
                  src={ev.posterUrl}
                  alt={ev.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-400 text-black">
                  {getCountdownBadge(ev.dateIso)}
                </span>
                <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-[10px] font-semibold bg-black/75 text-emerald-200 border border-white/15">
                  {ev.tag}
                </span>
              </div>
              <div className="p-3 space-y-1 flex-1">
                <p className="text-xs font-bold text-white line-clamp-1 group-hover:text-amber-300">
                  {ev.title}
                </p>
                <p className="text-[11px] text-amber-200 font-medium truncate">
                  {ev.dateLabel}
                </p>
                <p className="text-[10px] text-emerald-100/75 flex items-center gap-1 truncate">
                  <MapPin className="w-3 h-3 text-emerald-400 shrink-0" />
                  {ev.location}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Inline Video Player Modal */}
      {playingVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={playingVideo.title}
          onClick={() => setPlayingVideo(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#071A18] border border-white/20 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-white truncate">
                  {playingVideo.title}
                </p>
                <p className="text-xs text-emerald-300 truncate">
                  {playingVideo.channelName}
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
