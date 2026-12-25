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
  isOfficial?: boolean;
}

const CHECKIN_TEMPLATES: Omit<LiveFeedPost, 'id' | 'createdAtMs' | 'likes' | 'shares' | 'comments'>[] = [
  {
    kind: 'announcement',
    author: 'Bragga Phelps Records · Full 34-Artist Blow-Up',
    handle: '@BraggaPhelpsTv',
    verified: true,
    location: 'Kingston, JA · Worldwide',
    avatarInitials: 'BP',
    avatarAccent: 'from-[#F59E0B] to-[#DC2626]',
    message:
      'BLOWING UP ALL 34 ARTISTS ON BRAGGA PHELPS RECORDS: Bish Meezy ("Silhouette"), Prap King ("Murda Way"), Money Pallet ("Spanish Gyal"), Ashwell ("Pablo"), Chronic Law, Jahvillani, Alex Mobsta, Ranico 197, Penny Don, Eminoxx, Chriso, Shabako, Knibbz Mobsta, ShaqStar, Bully Frass & more across Rich Faze, Rich Badness, Compass & Soul Reepa riddims!',
    imageUrl: 'https://i.ytimg.com/vi/QIjx2awQcR8/hqdefault.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Active Dancers · Lionel, Gary & Christopher Esty',
    handle: '@lionelesty',
    verified: true,
    location: 'Gibbs Hill, St. Mary, JA → NY',
    avatarInitials: 'AD',
    avatarAccent: 'from-[#16A34A] via-[#FACC15] to-[#DC2626]',
    message:
      'FOUND THEM & BLOWN UP! The three all-white Rasta brothers from your reel are Jamaica’s Active Dancers (Lionel, Gary & Christopher Esty) performing "CRUSH DEM" (#FullyActive · 42K Likes · 1.9K Shares). Watch all 6 HD videos on BezzlePulse!',
    imageUrl: '/assets/aistudio/IMG-20261225-WA0131_de369dd6.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Smart Tracker V8 × Orize’n Global · Pinned Partner',
    handle: '@smarttrackerv8',
    verified: true,
    location: 'Kingston, JA · Worldwide',
    avatarInitials: 'V8',
    avatarAccent: 'from-[#F59E0B] to-[#0F766E]',
    message:
      'PINNED GLOBAL PARTNER · SMART TRACKER V8: Live market signals, funding pathways & GPS fleet protection on smarttrackerv8.com/?tab=tracker&ref=ST-PLGRPB-JOX2 — tap the pinned Smart Tracker V8 banner right at the top of BezzlePulse!',
    imageUrl: '/assets/aistudio/IMG-20261212-WA0006_1__13625853.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Live2Lead Jamaica · Maxwell Leadership',
    handle: '@live2leadjamaica',
    verified: true,
    location: 'Kingston & Resort Series, JA',
    avatarInitials: 'L2',
    avatarAccent: 'from-[#0284C7] to-[#10B981]',
    message:
      'LIVE2LEAD JAMAICA VIDEO FOUND & BLOWING UP: Watch verified Live2Lead Jamaica & John Maxwell Laws of Leadership highlights alongside the resort poolside feature right on BezzlePulse TV, Reels & Official Feed!',
    imageUrl: '/assets/aistudio/Screenshot_20261224-065147_68b4a82b.png',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Spvzo & Trapaneur · Prod. DJ Fresh Air',
    handle: '@spvzo.trapaneur',
    verified: true,
    location: 'Jamaica · Worldwide',
    avatarInitials: 'ST',
    avatarAccent: 'from-[#FF2D55] to-[#F59E0B]',
    message:
      'WICKED AND BAD (Dem Know Wi Sick) OUT NOW! Stream Spvzo & Trapaneur produced by DJ Fresh Air + grab the "L.I.V" Role Out & Fyahflamez BezzlePulse QR Passes!',
    imageUrl: '/assets/aistudio/IMG-20261225-WA0085_305e28bc.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Mutabaruka × Young Muta · Official Lineage Feed',
    handle: '@yunggmuta',
    verified: true,
    location: 'Rae Town & Stony Hill, Jamaica',
    avatarInitials: 'MY',
    avatarAccent: 'from-[#F59E0B] to-[#10B981]',
    message:
      '🎙️🔥 MUTABARUKA & GRANDSON YOUNG MUTA: From "Dis Poem" & IRIE FM The Cutting Edge to Young Muta trading St. Andrew football pitches for conscious reggae ("Omnipresent" on OG Radio, "Thank You Jah" & "Feelings"). Explore their full musical journey on BezzlePulse!',
    imageUrl: 'https://orizenglobal.com/assets/images/releases/yungg-muta-omnipresent-cover.png',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Jamaica × Pan-Africa Summit · Official Wire',
    handle: '@bezzlepulse.world',
    verified: true,
    location: 'Kingston, JA · Ouagadougou, BF',
    avatarInitials: 'JA',
    avatarAccent: 'from-[#10B981] to-[#F59E0B]',
    message:
      '🇯🇲🌍 WORLD & CULTURE SPOTLIGHT: Prime Minister Dr. Andrew Holness, Culture & Sport Minister Hon. Olivia "Babsy" Grange & Burkina Faso President Capt. Ibrahim Traoré featured live across BezzlePulse TV, Viral Hub & Newsroom!',
    imageUrl: 'https://i.ytimg.com/vi/ihEd_AaK4VA/hqdefault.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Orize’n Global × ARUENGO · Official Joint Launch',
    handle: '@orizenglobal',
    verified: true,
    location: 'Kingston, Jamaica · Worldwide',
    avatarInitials: 'OG',
    avatarAccent: 'from-[#F59E0B] to-[#071D49]',
    message:
      '✨🌍 MEET ARU — THE FACE OF ARUENGO (The Neura Legacy × Orize’n Global). "Neura was the beginning. ARUENGO is the evolution. We Create Opportunity — helping creators, entrepreneurs & businesses bring their ideas to life." Watch now 👉 https://bezzlepulse.tech/?ref=BezzlePulse&item=aruengo-neura-legacy',
    imageUrl: '/assets/aistudio/Orizen-Global-Official-Logo_bba5b238.png',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Orize’n Global × BezzlePulse TV · Official',
    handle: '@bezzlepulse.tv',
    verified: true,
    location: 'Franklyn Town, Kingston · Worldwide',
    avatarInitials: '14',
    avatarAccent: 'from-[#EF4444] to-[#B45309]',
    message:
      "❤️‍🔥🇯🇲 14 SHOTS AND BACK!!! — Spvzo / Spazzo: Beyond the Bullet Holes. From Franklyn Town to the world. He survived 14 shots and chose FAITH & MUSIC. 🙏🏾🎤 Watch it now on Orize'n Global × BezzlePulse TV: https://bezzlepulse.tech/?ref=BezzlePulse&item=pulse-documentary-14-shots",
    imageUrl: '/assets/aistudio/IMG-20261222-WA0012_4b26bd8c.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'BezzlePulse AI Magazine · Official Feed',
    handle: '@bezzlepulse.magazine',
    verified: true,
    location: 'Forever 1ne Music Festival · Jamaica',
    avatarInitials: 'BP',
    avatarAccent: 'from-[#F59E0B] to-[#D97706]',
    message:
      '⭐ OFFICIAL MAGAZINE & FEED SPOTLIGHT: Live from Forever 1ne Music Festival — bold style, festival stage chemistry, and authentic Jamaican nightlife now featured in Best of Pulse Magazine Issue 01!',
    imageUrl: '/assets/aistudio/FB_IMG_1797940328601_3d4401f5.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'KemikalVEVO × BezzlePulse TV & Viral · Official',
    handle: '@kemikalsplash',
    verified: true,
    location: 'Kingston, Jamaica · GTA Online Radio',
    avatarInitials: 'KM',
    avatarAccent: 'from-[#84CC16] to-[#15803D]',
    message:
      '🔥🇯🇲 KEMIKAL BLOW-UP ACROSS VIRAL, TV & MAGAZINE: From GTA Online Still Slipping Los Santos Radio ("A Wah!") to "Rattatat", "Dallaz" & "Not A Program" — watch Kemikal on BezzlePulse TV, Viral Hub & AI Magazine Issue 01!',
    imageUrl: 'https://orizenglobal.com/assets/images/kemikal/rattatat.png',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'KingSwagahVEVO × BezzlePulse TV & Magazine · Official',
    handle: '@kingswagah1',
    verified: true,
    location: 'St. Mary & Ocho Rios, Jamaica · Worldwide',
    avatarInitials: 'KS',
    avatarAccent: 'from-[#F59E0B] to-[#B45309]',
    message:
      '👑🔥 KING SWAGAH WORLDWIDE BLOW-UP: Dr. Elvis Paisley (@KingSwagahVEVO) taking over BezzlePulse TV, Viral Hub, Pulse Reels & AI Magazine Issue 01 with "Harder", "Journey", "Not Giving Up!" & "Ghetto Stars"!',
    imageUrl:
      'https://static.wixstatic.com/media/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg/v1/fit/w_2500,h_1330,al_c/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'BEZZLE BEZZLE ENT. · Official',
    handle: '@bezzlepulse.official',
    verified: true,
    location: 'Kingston · Global Headquarters',
    avatarInitials: 'BP',
    avatarAccent: 'from-[#F59E0B] to-[#D97706]',
    message:
      '⭐ OFFICIAL FEED: DJ Fresh Air Owna Gun Riddim 10-Artist Talent Search is live! Stream the official audition riddim on OG Radio & earn real-time streaming royalties.',
    imageUrl: '/assets/aistudio/IMG-20261221-WA0000_28ad3dff.jpg',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'Orize’n Global & Won’t Let Go Records',
    handle: '@orizen.official',
    verified: true,
    location: 'Montego Bay · Diaspora',
    avatarInitials: 'OG',
    avatarAccent: 'from-[#00F5D4] to-[#0F766E]',
    message:
      '⭐ OFFICIAL DROP: "God Save My Soul" by Niarbym spinning worldwide on OG Radio. Watch the official music video & earn listening XP!',
    imageUrl: '/assets/aistudio/logo_share_card.png',
    isOfficial: true,
  },
  {
    kind: 'announcement',
    author: 'DJ Shawn 13 · Official Mixtapes',
    handle: '@djshawn13.official',
    verified: true,
    location: 'Kingston · Worldwide Tour',
    avatarInitials: 'S13',
    avatarAccent: 'from-[#EAB308] to-[#CA8A04]',
    message:
      '⭐ OFFICIAL MIXTAPE: DJ Shawn 13 exclusive club and street session sets streaming in high-fidelity on BezzlePulse Sound System.',
    imageUrl: '/assets/aistudio/IMG-20261221-WA0000_28ad3dff.jpg',
    isOfficial: true,
  },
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
    isOfficial: true,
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
    id: `init-official-14-shots-spvzo`,
    createdAtMs: nowMs - 2_000,
    likes: 1280,
    shares: 410,
    comments: [
      {
        id: 'c-14-shots-1',
        author: 'FranklynTownStandUp · Kingston',
        text: 'This one touches the soul 🙏🏾🇯🇲 Spvzo to the world! Faith & Music over everything!',
        createdAtMs: nowMs - 1_500,
      },
    ],
  });

  initial.push({
    ...CHECKIN_TEMPLATES[1],
    id: `init-official-forever-1ne`,
    createdAtMs: nowMs - 5_000,
    likes: 965,
    shares: 248,
    comments: [
      {
        id: 'c-forever-1ne-1',
        author: 'YardVibes · Kingston',
        text: 'Forever 1ne Music Festival energy looking royal!! 🔥👑',
        createdAtMs: nowMs - 3_000,
      },
    ],
  });

  initial.push({
    ...CHECKIN_TEMPLATES[2],
    id: `init-official-0`,
    createdAtMs: nowMs - 15_000,
    likes: 842,
    shares: 194,
    comments: [],
  });

  initial.push({
    ...CHECKIN_TEMPLATES[3],
    id: `init-official-1`,
    createdAtMs: nowMs - 80_000,
    likes: 673,
    shares: 112,
    comments: [],
  });

  initial.push({
    ...CHECKIN_TEMPLATES[4],
    id: `init-official-2`,
    createdAtMs: nowMs - 190_000,
    likes: 589,
    shares: 88,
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
