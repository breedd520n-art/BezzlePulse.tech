import type { SoundtrackItem } from '../types';
import type { VideoReelItem } from '../data/videoReels';

export type FeedPostKind = 'video' | 'song' | 'checkin' | 'announcement';

export interface LiveFeedComment {
  id: string;
  author: string;
  text: string;
  createdAtMs: number;
}

export interface LiveFeedPost {
  id: string;
  kind: FeedPostKind;
  author: string;
  handle: string;
  verified: boolean;
  location: string;
  avatarInitials: string;
  avatarAccent: string;
  message: string;
  createdAtMs: number;
  likes: number;
  shares: number;
  video?: VideoReelItem;
  track?: SoundtrackItem;
  imageUrl?: string;
  comments: LiveFeedComment[];
}

const CHECKIN_TEMPLATES: Omit<LiveFeedPost, 'id' | 'createdAtMs' | 'likes' | 'shares' | 'comments'>[] = [
  {
    kind: 'checkin',
    author: 'Negril Cliffside Live',
    handle: '@negril.live',
    verified: true,
    location: 'Negril, Jamaica',
    avatarInitials: 'NC',
    avatarAccent: 'from-[#0F766E] to-[#0B2523]',
    message:
      'Golden hour just hit Seven Mile Beach—warm breeze, crystal water, and soundcheck is officially rolling for tonight.',
    imageUrl: '/src/assets/images/tropical_negril_sunset_party_1797164999043.jpg',
  },
  {
    kind: 'announcement',
    author: 'BEZZLE BEZZLE ENT.',
    handle: '@bezzlepulse',
    verified: true,
    location: 'Kingston · Diaspora',
    avatarInitials: 'BP',
    avatarAccent: 'from-[#D97706] to-[#B45309]',
    message:
      'New trending Dancehall, Reggae, and Afro-Caribbean drops just synced to the Sound System—stream any track to earn +$0.05 USDC.',
    imageUrl: '/src/assets/images/jamaica_overhead_beach_attraction_1797516418996.jpg',
  },
  {
    kind: 'checkin',
    author: 'Miami Diaspora Hub',
    handle: '@miami.yardie',
    verified: true,
    location: 'Wynwood, Miami',
    avatarInitials: 'MD',
    avatarAccent: 'from-[#0D9488] to-[#115E59]',
    message:
      'Rooftop link-up gates open early this evening! Live Jamaica video feeds streaming simultaneously on the main deck.',
    imageUrl: '/src/assets/images/tropical_miami_rooftop_event_1797165000305.jpg',
  },
  {
    kind: 'checkin',
    author: 'Ocho Rios Reef Crew',
    handle: '@ochorios.reef',
    verified: true,
    location: 'St. Ann, Jamaica',
    avatarInitials: 'OR',
    avatarAccent: 'from-[#0284C7] to-[#0B2523]',
    message:
      'North coast sea conditions are glassy and calm right now. Catamaran sunset charter departs right on schedule!',
    imageUrl: '/src/assets/images/tropical_stlucia_yacht_vacation_1797165000551.jpg',
  },
  {
    kind: 'checkin',
    author: 'Portland Beach Bonfire',
    handle: '@portland.east',
    verified: true,
    location: 'Portland, Jamaica',
    avatarInitials: 'PB',
    avatarAccent: 'from-[#B45309] to-[#78350F]',
    message:
      'East coast vibes checking in—acoustic percussion and bonfire glow setting up right along the shoreline.',
    imageUrl: '/src/assets/images/jamaica_dunns_river_overhead_1797516419941.jpg',
  },
];

const ACCENTS = [
  'from-[#0F766E] to-[#0B2523]',
  'from-[#D97706] to-[#B45309]',
  'from-[#0284C7] to-[#0B2523]',
  'from-[#059669] to-[#064E3B]',
];

export function formatPostAge(createdAtMs: number, nowMs = Date.now()): string {
  const diffSec = Math.max(0, Math.floor((nowMs - createdAtMs) / 1000));
  if (diffSec < 12) return 'Just now';
  if (diffSec < 60) return `${diffSec}s ago`;
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  return `${hrs}h ago`;
}

export function buildInitialLiveFeed(
  tracks: SoundtrackItem[],
  reels: VideoReelItem[],
  nowMs = Date.now(),
): LiveFeedPost[] {
  const initial: LiveFeedPost[] = [];

  if (reels[0]) {
    initial.push({
      id: `init-video-${reels[0].id}`,
      kind: 'video',
      author: reels[0].creator,
      handle: '@bezzlepulse.watch',
      verified: true,
      location: reels[0].location,
      avatarInitials: 'BP',
      avatarAccent: ACCENTS[0],
      message: reels[0].caption,
      createdAtMs: nowMs - 45_000,
      likes: reels[0].likes,
      shares: 84,
      video: reels[0],
      comments: [
        {
          id: 'c-init-1',
          author: 'Devon · Kingston',
          text: 'Vibes looking crazy right now 🔥',
          createdAtMs: nowMs - 30_000,
        },
      ],
    });
  }

  if (tracks[0]) {
    initial.push({
      id: `init-song-${tracks[0].id}`,
      kind: 'song',
      author: 'BezzlePulse Sound System',
      handle: '@sound.system',
      verified: true,
      location: tracks[0].parishOrCity,
      avatarInitials: 'SS',
      avatarAccent: ACCENTS[1],
      message: `Trending now on the deck: ${tracks[0].artist} — "${tracks[0].title}". Tap Play to listen & earn +$0.05 USDC.`,
      createdAtMs: nowMs - 140_000,
      likes: 612,
      shares: 129,
      track: tracks[0],
      comments: [],
    });
  }

  initial.push({
    ...CHECKIN_TEMPLATES[0],
    id: `init-checkin-0`,
    createdAtMs: nowMs - 280_000,
    likes: 348,
    shares: 42,
    comments: [],
  });

  if (reels[1]) {
    initial.push({
      id: `init-video-${reels[1].id}`,
      kind: 'video',
      author: reels[1].creator,
      handle: '@live.decks',
      verified: true,
      location: reels[1].location,
      avatarInitials: 'DJ',
      avatarAccent: ACCENTS[2],
      message: reels[1].caption,
      createdAtMs: nowMs - 420_000,
      likes: reels[1].likes,
      shares: 215,
      video: reels[1],
      comments: [],
    });
  }

  if (tracks[1]) {
    initial.push({
      id: `init-song-${tracks[1].id}`,
      kind: 'song',
      author: 'BezzlePulse Trending Charts',
      handle: '@trending.ja',
      verified: true,
      location: tracks[1].parishOrCity,
      avatarInitials: 'TC',
      avatarAccent: ACCENTS[3],
      message: `Heavy rotation alert: ${tracks[1].artist} — "${tracks[1].title}" (${tracks[1].bpm} BPM · ${tracks[1].genre}).`,
      createdAtMs: nowMs - 600_000,
      likes: 489,
      shares: 76,
      track: tracks[1],
      comments: [],
    });
  }

  return initial;
}

export function generateNextLivePost(
  seedIndex: number,
  tracks: SoundtrackItem[],
  reels: VideoReelItem[],
  nowMs = Date.now(),
): LiveFeedPost {
  const mode = seedIndex % 3;

  if (mode === 0 && tracks.length > 0) {
    const track = tracks[(seedIndex * 3 + 2) % tracks.length];
    return {
      id: `live-song-${seedIndex}-${nowMs}`,
      kind: 'song',
      author: 'BezzlePulse Sound System',
      handle: '@sound.system',
      verified: true,
      location: track.parishOrCity,
      avatarInitials: 'SS',
      avatarAccent: ACCENTS[seedIndex % ACCENTS.length],
      message: `Just trending up across Jamaica & the Diaspora: ${track.artist} — "${track.title}". Hit Play right here in the feed!`,
      createdAtMs: nowMs,
      likes: 120 + ((seedIndex * 37) % 340),
      shares: 18 + ((seedIndex * 11) % 64),
      track,
      comments: [],
    };
  }

  if (mode === 1 && reels.length > 0) {
    const reel = reels[(seedIndex + 1) % reels.length];
    return {
      id: `live-video-${seedIndex}-${nowMs}`,
      kind: 'video',
      author: reel.creator,
      handle: '@bezzlepulse.watch',
      verified: true,
      location: reel.location,
      avatarInitials: 'BP',
      avatarAccent: ACCENTS[(seedIndex + 1) % ACCENTS.length],
      message: `Fresh clip live now from ${reel.location}: ${reel.title}. ${reel.caption}`,
      createdAtMs: nowMs,
      likes: reel.likes + ((seedIndex * 19) % 90),
      shares: 25 + ((seedIndex * 7) % 55),
      video: reel,
      comments: [],
    };
  }

  const tpl = CHECKIN_TEMPLATES[seedIndex % CHECKIN_TEMPLATES.length];
  return {
    ...tpl,
    id: `live-checkin-${seedIndex}-${nowMs}`,
    createdAtMs: nowMs,
    likes: 190 + ((seedIndex * 29) % 280),
    shares: 14 + ((seedIndex * 5) % 40),
    comments: [],
  };
}
