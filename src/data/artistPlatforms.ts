export type ArtistPlatformId =
  | 'bishmeezy'
  | 'money-pallet'
  | 'short-ghad'
  | 'prap-king'
  | 'vybrant'
  | 'howie-d'
  | 'bosey-d'
  | 'dizzle-ja'
  | 'kemikal'
  | 'squash'
  | 'chronic-law'
  | 'orizon-global'
  | 'triple-d-lava-don'
  | 'king-swagah';

export interface ArtistVideo {
  videoId: string;
  title: string;
  channelName: string;
  durationLabel?: string;
  viewsLabel?: string;
  posterUrl: string;
}

export interface SocialLink {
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
  /** Keywords used to match paired playable tracks from JAMAICAN_SOUNDTRACKS */
  trackMatchTokens: string[];
  accentText: string;
  accentBorder: string;
  accentBg: string;
  glowColor: string;
  ctaClass: string;
  searchQuery: string;
  socialLinks: SocialLink[];
  verifiedVideos: ArtistVideo[];
}

const ytHd = (id: string) => `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`;

export const ARTIST_PLATFORMS: ArtistPlatformProfile[] = [
  {
    id: 'bishmeezy',
    name: 'Bishmeezy',
    akaLabel: 'Bish Meezy · Bezzle Bezzle Ent. & Orize’n Collective',
    roleLabel: 'Recording Artist · Sound System Vocalist',
    labelName: 'Bezzle Bezzle Ent. / BishmeezyVEVO',
    origin: 'Kingston & St. Thomas, Jamaica',
    badgeText: 'Featured Artist',
    heroImage: ytHd('phea8V55l4c'),
    heroAlt: 'Bishmeezy official release Lights On visual frame',
    tagline:
      'Smooth Kingston bounce, heavy 2026 VIP dubplates, and landmark collaborations uniting St. Thomas and the global diaspora.',
    bio: 'Bishmeezy (also credited as Bish Meezy) delivers sleek late-night dancehall melodies, rooftop twilight anthems, and heavyweight riddim collaborations. From "Roll Out (2026 VIP Dubplate Master)" and "Lights On" to "Silhouette", "21st", and joint sessions alongside Money Pallet, Dizzle JA, Prap King, and MARSHANZ RECORDS, his catalog bridges raw yard culture and polished global sound systems.',
    highlights: [
      'Roll Out (2026 VIP Dubplate)',
      'Lights On (Official Release)',
      'Silhouette',
      'i 95 ft. Money Pallet',
      'Money Tree w/ Dizzle JA',
      'Rise (Marshanz Records)',
    ],
    trackMatchTokens: ['bishmeezy', 'bish meezy'],
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400/45',
    accentBg: 'from-[#041F1A] via-[#072B24] to-[#030F0D]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(16,185,129,0.45)]',
    ctaClass: 'bg-emerald-400 hover:bg-emerald-300 text-[#021C16]',
    searchQuery: 'Bishmeezy Bish Meezy official dancehall',
    socialLinks: [
      {
        label: 'YouTube @Bishmeezy',
        url: 'https://www.youtube.com/results?search_query=Bishmeezy+Bish+Meezy',
        kind: 'youtube',
      },
      {
        label: 'Instagram Search',
        url: 'https://www.instagram.com/explore/tags/bishmeezy/',
        kind: 'instagram',
      },
      {
        label: 'TikTok Sounds',
        url: 'https://www.tiktok.com/search?q=Bishmeezy',
        kind: 'tiktok',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'phea8V55l4c',
        title: 'Bish Meezy — Lights On (Official Release)',
        channelName: 'BishmeezyVEVO',
        posterUrl: ytHd('phea8V55l4c'),
      },
      {
        videoId: '1oB-zkqcHTo',
        title: 'Bish Meezy — Roll Out (Official Audio)',
        channelName: 'Bish Meezy - Topic',
        posterUrl: ytHd('1oB-zkqcHTo'),
      },
      {
        videoId: '9hrugGblpz0',
        title: 'Bish Meezy — Silhouette (Official Audio)',
        channelName: 'Bish Meezy - Topic',
        posterUrl: ytHd('9hrugGblpz0'),
      },
      {
        videoId: 'COB8PE2iwOk',
        title: 'Jay Khule Ft. Bish Meezy — Mama Say (Official HD Video)',
        channelName: 'Crisgold Goldmind',
        posterUrl: ytHd('COB8PE2iwOk'),
      },
      {
        videoId: 'DuNOC-NO2d0',
        title: 'Bishmeezy — 21st (Official Audio)',
        channelName: 'MARSHANZ RECORDS',
        posterUrl: ytHd('DuNOC-NO2d0'),
      },
      {
        videoId: 'HksAoiGKdcU',
        title: 'Marshanz — Rise ft. Bishmeezy, I Gizmo & Collective',
        channelName: 'MARSHANZ RECORDS',
        posterUrl: ytHd('HksAoiGKdcU'),
      },
      {
        videoId: 'XAYfHfmtTKc',
        title: 'Bish-Meezy — Clean Clothes Nuffi Wear Pan Dutty Skin',
        channelName: 'bishmeezy',
        posterUrl: ytHd('XAYfHfmtTKc'),
      },
      {
        videoId: '4vRg2jX3xCY',
        title: 'Bish Meezy & Prap King — Studio Vibes Session',
        channelName: 'OBADAN PRODUKTIONZ',
        posterUrl: ytHd('4vRg2jX3xCY'),
      },
    ],
  },
  {
    id: 'money-pallet',
    name: 'Money Pallet',
    akaLabel: 'Richest Boss · MoneyPalletVEVO & DJ Treasure Collaborator',
    roleLabel: 'Dancehall Artist · Bashment Hitmaker',
    labelName: 'MoneyPalletVEVO / DJ Treasure Music',
    origin: 'Kingston & Portmore, Jamaica',
    badgeText: 'Dancehall Star',
    heroImage: ytHd('3VCh_R_9vqc'),
    heroAlt: 'Money Pallet Street Safety official music video frame',
    tagline:
      'High-octane street anthems, "Street Safety" sound-system mixes, and crisp party classics lighting up Jamaica and Miami.',
    bio: 'Known across Kingston, Portmore, and diaspora sound systems as the "Richest Boss", Money Pallet commands dancefloors with razor-sharp delivery and infectious hooks. Standout projects span "Street Safety" (578K+ views), the "Bedroom Dancehall" EP, "Party Turn Up", "Tropical Breeze", "Money & Gyal" with DJ Treasure, "Spin Time" with Prap King, and "i 95" with Bishmeezy.',
    highlights: [
      'Street Safety (Official Video)',
      'Bedroom Dancehall EP',
      'Party Turn Up',
      'That We Live Fah',
      'Tropical Breeze',
      'Money & Gyal w/ DJ Treasure',
    ],
    trackMatchTokens: ['money pallet'],
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/50',
    accentBg: 'from-[#261705] via-[#341E07] to-[#120A02]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(245,158,11,0.45)]',
    ctaClass: 'bg-amber-400 hover:bg-amber-300 text-[#1D1002]',
    searchQuery: 'Money Pallet official dancehall music video',
    socialLinks: [
      {
        label: 'YouTube MoneyPalletVEVO',
        url: 'https://www.youtube.com/results?search_query=MoneyPalletVEVO',
        kind: 'youtube',
      },
      {
        label: 'Instagram #MoneyPallet',
        url: 'https://www.instagram.com/explore/tags/moneypallet/',
        kind: 'instagram',
      },
      {
        label: 'TikTok Sounds',
        url: 'https://www.tiktok.com/search?q=Money+Pallet',
        kind: 'tiktok',
      },
    ],
    verifiedVideos: [
      {
        videoId: '3VCh_R_9vqc',
        title: 'Money Pallet — Street Safety (Official Music Video)',
        channelName: 'MoneyPalletVEVO',
        posterUrl: ytHd('3VCh_R_9vqc'),
      },
      {
        videoId: 'M7x_OCWOrnw',
        title: 'Money Pallet — That We Live Fah (Official Music Video)',
        channelName: 'MoneyPalletVEVO',
        posterUrl: ytHd('M7x_OCWOrnw'),
      },
      {
        videoId: 'TLZ3m6PDnCI',
        title: 'Money Pallet — Bedroom Dancehall (Bedroom Dancehall EP)',
        channelName: 'MoneyPalletVEVO',
        posterUrl: ytHd('TLZ3m6PDnCI'),
      },
      {
        videoId: '7wr2uhr1zi8',
        title: 'Money Pallet & World Boom — Braff & Bounce (Official Video)',
        channelName: 'MoneyPalletVEVO',
        posterUrl: ytHd('7wr2uhr1zi8'),
      },
      {
        videoId: 'OlucBOPo3Ns',
        title: 'Money Pallet — Brand New Benz (Visualizer)',
        channelName: 'MoneyPalletVEVO',
        posterUrl: ytHd('OlucBOPo3Ns'),
      },
      {
        videoId: '2Ux3dPSbS-U',
        title: 'Money Pallet — Hot Walka (Dancing Song)',
        channelName: 'MoneyPalletVEVO',
        posterUrl: ytHd('2Ux3dPSbS-U'),
      },
      {
        videoId: 'fw7UgFCKsrA',
        title: 'Money Pallet — Army Style (Official Music Video)',
        channelName: 'MoneyPalletVEVO',
        posterUrl: ytHd('fw7UgFCKsrA'),
      },
      {
        videoId: 'hF9j2ysD5rg',
        title: 'Dizzle JA, Money Pallet & DJ Rella @ Full Revv Cook Out',
        channelName: 'Team Short Ghad Music',
        posterUrl: ytHd('hF9j2ysD5rg'),
      },
    ],
  },
  {
    id: 'short-ghad',
    name: 'Short Ghad',
    akaLabel: 'Team Short Ghad Music · ShortGhadVEVO',
    roleLabel: 'Recording Artist · Promoter & Producer',
    labelName: 'Short Ghad Entertainment / ShortGhadVEVO',
    origin: 'St. Elizabeth & St. Thomas, Jamaica',
    badgeText: 'Artist & Crew Leader',
    heroImage: ytHd('73cc7FA7ghc'),
    heroAlt: 'Short Ghad Reason official music video visual frame',
    tagline:
      'Authentic Jamaican storytelling, melodic lover-grooves, and powerhouse St. Thomas sound-system productions.',
    bio: 'Leading Team Short Ghad Music and ShortGhadVEVO, Short Ghad pairs sharp real-life storytelling with memorable island melodies. From breakout fan favorites like "Reason" (110K+ views), "Headtop", "Never Say Sorry", "Feel Nice", and "Right Type a Luv" to "White Car" with Dizzle JA, his platform is a cornerstone of grassroots Jamaican dancehall culture.',
    highlights: [
      'Reason (Official Video)',
      'Headtop',
      'Never Say Sorry',
      'Right Type a Luv',
      'Feel Nice',
      'White Car w/ Dizzle JA',
    ],
    trackMatchTokens: ['short ghad'],
    accentText: 'text-sky-300',
    accentBorder: 'border-sky-400/50',
    accentBg: 'from-[#061829] via-[#0B2640] to-[#030D17]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(56,189,248,0.45)]',
    ctaClass: 'bg-sky-400 hover:bg-sky-300 text-[#041626]',
    searchQuery: 'Short Ghad ShortGhadVEVO official music video',
    socialLinks: [
      {
        label: 'YouTube ShortGhadVEVO',
        url: 'https://www.youtube.com/results?search_query=ShortGhadVEVO',
        kind: 'youtube',
      },
      {
        label: 'Team Short Ghad Music',
        url: 'https://www.youtube.com/results?search_query=Team+Short+Ghad+Music',
        kind: 'youtube',
      },
      {
        label: 'Instagram #ShortGhad',
        url: 'https://www.instagram.com/explore/tags/shortghad/',
        kind: 'instagram',
      },
    ],
    verifiedVideos: [
      {
        videoId: '73cc7FA7ghc',
        title: 'Short Ghad — Reason (Official Music Video)',
        channelName: 'ShortGhadVEVO',
        posterUrl: ytHd('73cc7FA7ghc'),
      },
      {
        videoId: 'FCP7wG3CnCc',
        title: 'Short Ghad — Never Say Sorry (Official Music Video)',
        channelName: 'ShortGhadVEVO',
        posterUrl: ytHd('FCP7wG3CnCc'),
      },
      {
        videoId: 'ForaqonGPF0',
        title: 'Short Ghad — Love Party (Official Music Video)',
        channelName: 'ShortGhadVEVO',
        posterUrl: ytHd('ForaqonGPF0'),
      },
      {
        videoId: 'xtw96UjKMfk',
        title: 'Short Ghad — Feel Nice (Official Video)',
        channelName: 'Short Ghad',
        posterUrl: ytHd('xtw96UjKMfk'),
      },
      {
        videoId: 'Etfp-kQ2ls8',
        title: 'Short Ghad — Wheelie (Official Video)',
        channelName: 'ShortGhadVEVO',
        posterUrl: ytHd('Etfp-kQ2ls8'),
      },
      {
        videoId: 'm0JIni4br_U',
        title: 'Short Ghad — Money Walk (Official Video)',
        channelName: 'ShortGhadVEVO',
        posterUrl: ytHd('m0JIni4br_U'),
      },
      {
        videoId: '_8MPMEJcbuo',
        title: 'Short Ghad — Do It Easy (Official Audio)',
        channelName: 'ShortGhadVEVO',
        posterUrl: ytHd('_8MPMEJcbuo'),
      },
      {
        videoId: 'gY7d7378HTw',
        title: 'Short Ghad, Money Pallet & Dizzle JA Live in St. Thomas',
        channelName: 'Short Ghad',
        posterUrl: ytHd('gY7d7378HTw'),
      },
    ],
  },
  {
    id: 'prap-king',
    name: 'Prap King',
    akaLabel: 'PrapKingVEVO · LiveWyah Records & Drizzy Beatz',
    roleLabel: 'Dancehall Deejay & Riddim Lyricist',
    labelName: 'PrapKingVEVO / Drizzy Beatz & LiveWyah',
    origin: 'St. Thomas & Kingston, Jamaica',
    badgeText: 'Dancehall Deejay',
    heroImage: ytHd('WEEYOodYGuQ'),
    heroAlt: 'Prap King Believe In Your Self official music video frame',
    tagline:
      'Relentless Jamaican dancehall energy uniting PrapKingVEVO singles, "Spin Time" with Money Pallet, and Obadan studio sessions.',
    bio: 'Prap King delivers unapologetic Jamaican dancehall fire across riddim singles, street-dance jugglings, and crew anthems. Key releases include "Believe In Your Self", "Nuh Response" (Villa Riddim), "Summer Time Again", "Spin Time" with Money Pallet & Flash Point, "Early Morning Duppy", "Homicide", and "Kick Ova" alongside Dizzle JA.',
    highlights: [
      'Believe In Your Self',
      'Spin Time ft. Money Pallet',
      'Nuh Response (Villa Riddim)',
      'Summer Time Again',
      'Early Morning Duppy',
      'Kick Ova w/ Dizzle JA',
    ],
    trackMatchTokens: ['prap king'],
    accentText: 'text-violet-300',
    accentBorder: 'border-violet-400/50',
    accentBg: 'from-[#1B0930] via-[#260D42] to-[#0B0414]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(167,139,250,0.45)]',
    ctaClass: 'bg-violet-400 hover:bg-violet-300 text-[#140424]',
    searchQuery: 'Prap King PrapKingVEVO official dancehall',
    socialLinks: [
      {
        label: 'YouTube PrapKingVEVO',
        url: 'https://www.youtube.com/results?search_query=PrapKingVEVO',
        kind: 'youtube',
      },
      {
        label: 'Instagram #PrapKing',
        url: 'https://www.instagram.com/explore/tags/prapking/',
        kind: 'instagram',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'WEEYOodYGuQ',
        title: 'Prap King — Believe In Your Self (Official Music Video)',
        channelName: 'PrapKingVEVO',
        posterUrl: ytHd('WEEYOodYGuQ'),
      },
      {
        videoId: 'QqlSTuMzKRw',
        title: 'Prap King, Money Pallet & Flash Point — Spin Time',
        channelName: 'PrapKingVEVO',
        posterUrl: ytHd('QqlSTuMzKRw'),
      },
      {
        videoId: 'E7s2vLx_jZk',
        title: 'Prap King — Nuh Response (Official Audio)',
        channelName: 'PrapKingVEVO',
        posterUrl: ytHd('E7s2vLx_jZk'),
      },
      {
        videoId: 'CewJUBgpxSI',
        title: 'Prap King — Summer Time Again (Official Visualizer)',
        channelName: 'PrapKingVEVO',
        posterUrl: ytHd('CewJUBgpxSI'),
      },
      {
        videoId: 'CzpFioXg_c4',
        title: 'Prap King — Early Morning Duppy (Official Audio)',
        channelName: 'PrapKingVEVO',
        posterUrl: ytHd('CzpFioXg_c4'),
      },
      {
        videoId: 'zAr476HTDY8',
        title: 'Prap King — Homicide (Official Audio)',
        channelName: 'PrapKingVEVO',
        posterUrl: ytHd('zAr476HTDY8'),
      },
      {
        videoId: 'jbdR1fDOJ4I',
        title: 'Dizzle JA ft. Prap King — Kick Ova (Bence Riddim)',
        channelName: 'DJ RIZZLE Williams',
        posterUrl: ytHd('jbdR1fDOJ4I'),
      },
      {
        videoId: 'HS5p1Kwp-8g',
        title: 'Prap King — Big Black Boot (Blaze Up Riddim)',
        channelName: 'OBADAN PRODUKTIONZ',
        posterUrl: ytHd('HS5p1Kwp-8g'),
      },
    ],
  },
  {
    id: 'vybrant',
    name: 'Vybrant',
    akaLabel: 'Jamaican Dancehall Artist · D’Vybrant',
    roleLabel: 'Reggae & Dancehall Recording Artist',
    labelName: 'Daron Bailey / Reggae Earth United',
    origin: 'Kingston, Jamaica',
    badgeText: 'Dancehall Vocalist',
    heroImage: ytHd('9ile4LXk5js'),
    heroAlt: 'Vybrant Ears Hard official Jamaican dancehall music video frame',
    tagline:
      'Commanding Jamaican vocals and high-energy riddim singles — "Ears Hard", "Walk In", "On The Grind", and "Rainfall Medley" ft. Bugle.',
    bio: 'Jamaican reggae and dancehall artist Vybrant brings distinct melodic command across modern street-dance riddims and conscious collaborations. Celebrated for standout visuals and releases including "Ears Hard" (92K+ views), "Rainfall Medley" alongside Bugle, "Walk In", "Dem Strike Again" (Bitta Vine Riddim), "On The Grind", and "Let Them See".',
    highlights: [
      'Ears Hard (Official Video)',
      'Rainfall Medley w/ Bugle',
      'Walk In (Official Video)',
      'Dem Strike Again (Bitta Vine)',
      'On The Grind',
      'Let Them See',
    ],
    trackMatchTokens: ['vybrant'],
    accentText: 'text-fuchsia-300',
    accentBorder: 'border-fuchsia-400/50',
    accentBg: 'from-[#22092B] via-[#310E3E] to-[#0D0312]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(232,121,249,0.45)]',
    ctaClass: 'bg-fuchsia-400 hover:bg-fuchsia-300 text-[#1D0424]',
    searchQuery: 'Vybrant Ears Hard Walk In Jamaica dancehall',
    socialLinks: [
      {
        label: 'YouTube Vybrant',
        url: 'https://www.youtube.com/results?search_query=Vybrant+Ears+Hard+Jamaica',
        kind: 'youtube',
      },
      {
        label: 'Instagram #Vybrant',
        url: 'https://www.instagram.com/explore/tags/vybrant/',
        kind: 'instagram',
      },
    ],
    verifiedVideos: [
      {
        videoId: '9ile4LXk5js',
        title: 'Vybrant — Ears Hard (Official Music Video)',
        channelName: 'Daron Bailey',
        posterUrl: ytHd('9ile4LXk5js'),
      },
      {
        videoId: '5XhrnmgbK6Q',
        title: 'Bugle & Vybrant — Rainfall Medley (Official Video)',
        channelName: 'unpluggedmm',
        posterUrl: ytHd('5XhrnmgbK6Q'),
      },
      {
        videoId: 'TxEXw5JB5V4',
        title: 'Vybrant — Walk In (Official Video)',
        channelName: 'Daron Bailey',
        posterUrl: ytHd('TxEXw5JB5V4'),
      },
      {
        videoId: 'L7avmR3Vtn0',
        title: 'Vybrant — Dem Strike Again (Bitta Vine Riddim)',
        channelName: 'Daron Bailey',
        posterUrl: ytHd('L7avmR3Vtn0'),
      },
      {
        videoId: 'SIMW1C3DxhQ',
        title: 'Vybrant — On The Grind (Dancehall Music)',
        channelName: 'reggaeearthunited',
        posterUrl: ytHd('SIMW1C3DxhQ'),
      },
      {
        videoId: '2vctnhqvEhk',
        title: 'Vybrant — Let Them See (Official Release)',
        channelName: 'Daron Bailey',
        posterUrl: ytHd('2vctnhqvEhk'),
      },
      {
        videoId: 'wgWpE8MMub0',
        title: 'Vybrant — What You’re Fighting For',
        channelName: 'Daron Bailey',
        posterUrl: ytHd('wgWpE8MMub0'),
      },
      {
        videoId: 'AGP5iPRfwuY',
        title: 'Vybrant Interview — Creating His #1 Hit Song in Jamaica',
        channelName: "The Lion's Voice Network",
        posterUrl: ytHd('AGP5iPRfwuY'),
      },
    ],
  },
  {
    id: 'howie-d',
    name: 'Howie D',
    akaLabel: 'St. Thomas & Kingston Dancehall Collaborator',
    roleLabel: 'Recording Artist · Crew Feature Specialist',
    labelName: 'Papii Xperience TV / Team Short Ghad Circuit',
    origin: 'St. Thomas, Jamaica',
    badgeText: 'Crew Spotlight',
    heroImage: ytHd('qzH8rwklVSI'),
    heroAlt: 'Dizzle JA featuring Howie D Di Endz official video frame',
    tagline:
      'Versatile Jamaican flow uniting Dizzle JA, Money Pallet, Stuntt Papi, and Bishmeezy on street-certified remixes and cyphers.',
    bio: 'A vital voice inside the St. Thomas and Kingston music movement, Howie D pairs crisp crossover cadence with yard authenticity. Fans lock in for his standout collaboration "Di Endz" alongside Dizzle JA, Trendsetters Rebirth appearances with Money Pallet and Maffy, plus high-energy Papii Xperience & DJ Rizzle sessions alongside Stuntt and Bishmeezy.',
    highlights: [
      'Di Endz ft. Dizzle JA',
      'Kings Forever w/ Stuntt',
      'Dope Boy Fresh w/ Bishmeezy',
      'Tony Montana Conversation',
      'Trendsetters Rebirth Live',
      'Headlines DJ Rizzle Remix',
    ],
    trackMatchTokens: ['howie d'],
    accentText: 'text-cyan-300',
    accentBorder: 'border-cyan-400/50',
    accentBg: 'from-[#062127] via-[#0A2F38] to-[#031014]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(34,211,238,0.45)]',
    ctaClass: 'bg-cyan-400 hover:bg-cyan-300 text-[#02191E]',
    searchQuery: 'Howie D Dizzle JA Stuntt Papi DJ Rizzle',
    socialLinks: [
      {
        label: 'YouTube Sessions',
        url: 'https://www.youtube.com/results?search_query=Dizzle+JA+Howie+D+Di+Endz',
        kind: 'youtube',
      },
      {
        label: 'Papii Xperience Releases',
        url: 'https://www.youtube.com/results?search_query=Stuntt+Howie+D+Papii+Xperience',
        kind: 'youtube',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'qzH8rwklVSI',
        title: 'Dizzle JA ft. Howie D — Di Endz (Official Video)',
        channelName: 'demar harrison',
        posterUrl: ytHd('qzH8rwklVSI'),
      },
      {
        videoId: 'rNAFze28a3U',
        title: 'Stuntt & Howie D — Kings Forever (Official Session)',
        channelName: 'Papii Xperience TV',
        posterUrl: ytHd('rNAFze28a3U'),
      },
      {
        videoId: 'AVp4ghAp-_k',
        title: 'Stuntt ft. Howie D & Bish Weedy — Dope Boy Fresh',
        channelName: 'Papii Xperience TV',
        posterUrl: ytHd('AVp4ghAp-_k'),
      },
      {
        videoId: 'XJuB7hvmTH4',
        title: 'Stuntt Papi & Howie D — Tony Montana Conversation',
        channelName: 'Papii Xperience TV',
        posterUrl: ytHd('XJuB7hvmTH4'),
      },
      {
        videoId: 'u4lH5FsJPVQ',
        title: 'Stuntt & Howie D — Headlines (DJ Rizzle Remix)',
        channelName: 'Papii Xperience TV',
        posterUrl: ytHd('u4lH5FsJPVQ'),
      },
      {
        videoId: 'ahwMY4CjyHE',
        title: 'Money Pallet, Howie D & Maffy — Trendsetters Rebirth Live',
        channelName: 'Team Short Ghad Music',
        posterUrl: ytHd('ahwMY4CjyHE'),
      },
      {
        videoId: 'foCJ4IAzjis',
        title: 'Stuntt Papi & Howie D — From Time (Remix)',
        channelName: 'Papii Xperience TV',
        posterUrl: ytHd('foCJ4IAzjis'),
      },
      {
        videoId: 'hiVW7JCK5tg',
        title: 'Dizzle JA & Howie D — Di Endz Studio Preview',
        channelName: 'BERTONTY REYNOLDS',
        posterUrl: ytHd('hiVW7JCK5tg'),
      },
    ],
  },
  {
    id: 'bosey-d',
    name: 'Bosey D',
    akaLabel: 'Bosie D · Golden Era Dancehall & Jazzy Creations',
    roleLabel: 'Reggae & Dancehall Deejay · Vinyl Heritage',
    labelName: 'Jazzy Creations / East Links / VP Circuit',
    origin: 'Kingston, Jamaica',
    badgeText: 'Dancehall Pioneer',
    heroImage: ytHd('3MIWP-fK3PY'),
    heroAlt: 'Bosey D Dem Gal Want Me classic Jamaican dancehall visual',
    tagline:
      'Authentic 1990s Jamaican sound-clash foundation, rugged deejay phrasing, and prized Jazzy Creations collector cuts.',
    bio: 'Bosey D (also credited on vintage vinyl pressings as Bosie D) represents raw Jamaican dancehall heritage from the golden juggling era. Celebrated by sound-system selectors and vinyl collectors worldwide for foundational cuts including "Dem Gal Want Me" (East Links), "Africa Is Calling" (Jazzy Creations), "Sweet", and "Deportee".',
    highlights: [
      'Dem Gal Want Me',
      'Africa Is Calling (Jazzy Creations)',
      'Sweet (Version)',
      'Deportee (Strictly Underground)',
      'East Links Collector Riddims',
    ],
    trackMatchTokens: ['bosey d', 'bosie d'],
    accentText: 'text-orange-300',
    accentBorder: 'border-orange-400/50',
    accentBg: 'from-[#261108] via-[#36170A] to-[#120602]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(249,115,22,0.45)]',
    ctaClass: 'bg-orange-400 hover:bg-orange-300 text-[#1F0A02]',
    searchQuery: 'Bosey D Bosie D dancehall reggae',
    socialLinks: [
      {
        label: 'YouTube Archives',
        url: 'https://www.youtube.com/results?search_query=Bosey+D+dancehall',
        kind: 'youtube',
      },
      {
        label: 'Jazzy Creations Archive',
        url: 'https://www.youtube.com/results?search_query=Bosey+D+Jazzy+Creations',
        kind: 'youtube',
      },
    ],
    verifiedVideos: [
      {
        videoId: '3MIWP-fK3PY',
        title: 'Bosey D — Dem Gal Want Me (Dem Gal Want Me Riddim)',
        channelName: 'MrMassive876',
        posterUrl: ytHd('3MIWP-fK3PY'),
      },
      {
        videoId: 'PKdrspwQezY',
        title: 'Bosey "D" — Africa Is Calling (Jazzy Creations)',
        channelName: 'Reggae Nineties',
        posterUrl: ytHd('PKdrspwQezY'),
      },
      {
        videoId: 'ks9NdVbZoqw',
        title: 'Bosie D — Sweet (Classic Version)',
        channelName: 'Dutty Discotheque',
        posterUrl: ytHd('ks9NdVbZoqw'),
      },
      {
        videoId: 'LTklmG7x9IU',
        title: '90s Dancehall Throwback Best Of 1995 Riddim Mix',
        channelName: 'Djeasy Mixmaster',
        posterUrl: ytHd('LTklmG7x9IU'),
      },
      {
        videoId: '7OI5ywZCkcM',
        title: 'Golden Era 90s Jamaican Dancehall Clash & Vinyl Session',
        channelName: 'DJ Lin Music',
        posterUrl: ytHd('7OI5ywZCkcM'),
      },
    ],
  },
  {
    id: 'dizzle-ja',
    name: 'Dizzle JA',
    akaLabel: 'Dizzle ja · Born Again · @dizzleja300',
    roleLabel: 'Dancehall Artist · Resilient Storyteller',
    labelName: 'Dizzle JA Official / Vydia',
    origin: 'St. Thomas & Kingston, Jamaica',
    badgeText: 'Legacy Spotlight',
    heroImage: ytHd('vYIy3doxLg0'),
    heroAlt: 'Dizzle JA Mulla official music video visual frame',
    tagline:
      'Heart, hustle, and timeless St. Thomas sound-system anthems — "Mulla", "Expensive Style", "Money Tree", and "Born Again".',
    bio: 'Jamaican recording artist Dizzle JA carved an unforgettable voice across Kingston and St. Thomas dancehall with fearless storytelling, melodic swagger, and unwavering resilience celebrated on TVJ ePrime. His essential catalog unites "Mulla" (145K+ views), "LA Fire", "Fxck Cancer", "Expensive Style", "Wine Pon Mi", and unforgettable collaborations with Bishmeezy, Short Ghad, Prap King, Money Pallet, and Howie D.',
    highlights: [
      'Mulla (Official Video)',
      'Expensive Style',
      'Money Tree w/ Bishmeezy',
      'White Car ft. Short Ghad',
      'LA Fire & Fxck Cancer',
      'Di Endz ft. Howie D',
    ],
    trackMatchTokens: ['dizzle ja', 'dizzle'],
    accentText: 'text-yellow-300',
    accentBorder: 'border-yellow-400/50',
    accentBg: 'from-[#231B04] via-[#322607] to-[#110C01]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(250,204,21,0.45)]',
    ctaClass: 'bg-yellow-400 hover:bg-yellow-300 text-[#191302]',
    searchQuery: 'Dizzle JA official music video Jamaica',
    socialLinks: [
      {
        label: 'YouTube Dizzle JA',
        url: 'https://www.youtube.com/results?search_query=Dizzle+JA+official',
        kind: 'youtube',
      },
      {
        label: 'Instagram @dizzleja300',
        url: 'https://www.instagram.com/dizzleja300/',
        kind: 'instagram',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'vYIy3doxLg0',
        title: 'Dizzle JA — Mulla (Official Music Video)',
        channelName: 'Dizzle JA',
        posterUrl: ytHd('vYIy3doxLg0'),
      },
      {
        videoId: 'TLiL5bfkKbM',
        title: 'Dizzle JA — LA Fire (Official Music Video)',
        channelName: 'Dizzle JA',
        posterUrl: ytHd('TLiL5bfkKbM'),
      },
      {
        videoId: '9mPVeTB2yTs',
        title: 'Dizzle JA — Fxck Cancer (Official Music Video)',
        channelName: 'Dizzle JA',
        posterUrl: ytHd('9mPVeTB2yTs'),
      },
      {
        videoId: 'TX2siITSPdI',
        title: 'Dizzle JA & Bish Meezy — Money Tree (Official Audio)',
        channelName: 'Dizzle JA',
        posterUrl: ytHd('TX2siITSPdI'),
      },
      {
        videoId: '2-S8JSihqSg',
        title: 'Dizzle JA ft. Short Ghad — White Car (Official Video)',
        channelName: 'Dizzle JA',
        posterUrl: ytHd('2-S8JSihqSg'),
      },
      {
        videoId: 'GZgV_AXtQJY',
        title: 'Dizzle JA Special Feature on TVJ ePrime',
        channelName: 'Television Jamaica',
        posterUrl: ytHd('GZgV_AXtQJY'),
      },
      {
        videoId: 'Ao9DFp1f05c',
        title: 'Dizzle JA — Wine Pon Mi Song',
        channelName: 'Dizzle JA',
        posterUrl: ytHd('Ao9DFp1f05c'),
      },
      {
        videoId: 'OgrEqcMJjeM',
        title: 'Dizzle JA — Off Top (Official Release)',
        channelName: 'VydiaVEVO',
        posterUrl: ytHd('OgrEqcMJjeM'),
      },
    ],
  },
  {
    id: 'kemikal',
    name: 'Kemikal',
    akaLabel: 'Kemikalsplash · GTA Online: Still Slipping Los Santos · Equiknoxx',
    roleLabel: 'Dancehall Artist · GTA Online Soundtrack Highlight',
    labelName: 'KemikalVEVO · Still Slipping Los Santos',
    origin: 'Kingston, Jamaica',
    badgeText: 'GTA Online OST Highlight',
    heroImage: ytHd('nfl0Q1RYwzE'),
    heroAlt: 'Kemikal — A Wah! featured on Grand Theft Auto Online Still Slipping Los Santos',
    tagline:
      'Featured on Grand Theft Auto Online (Still Slipping Los Santos Radio) with “A Wah!” — plus Kingston anthems “Rattatat”, “Dallaz”, “Gwan”, and “The Link”.',
    bio: 'Jamaican dancehall recording artist Kemikal (Kemikalsplash / KemikalVEVO), globally spotlighted on Rockstar’s Grand Theft Auto Online (Still Slipping Los Santos Radio) with his breakout anthem “A Wah!”. Celebrated across Kingston sound systems and club circuits for explosive records including “Rattatat”, “Dallaz”, “Vaccine”, “Not A Program”, “Gwan”, “Fire Pon Fire”, and his Equiknoxx Music collaboration “The Link” alongside Alozade and Chico.',
    highlights: [
      'A Wah! · GTA Online (Still Slipping Los Santos)',
      'Rattatat (Official Video)',
      'Dallaz',
      'Not A Program',
      'Vaccine',
      'The Link (Equiknoxx x Alozade)',
    ],
    trackMatchTokens: ['kemikal'],
    accentText: 'text-lime-300',
    accentBorder: 'border-lime-400/70',
    accentBg: 'from-[#0E2608] via-[#173A0F] to-[#061105]',
    glowColor: 'shadow-[0_24px_64px_-16px_rgba(132,204,22,0.52)]',
    ctaClass: 'bg-lime-400 hover:bg-lime-300 text-[#091804]',
    searchQuery: 'Kemikal A Wah GTA Jamaica dancehall',
    socialLinks: [
      {
        label: 'A Wah! · GTA V Radio OST',
        url: 'https://www.youtube.com/watch?v=nfl0Q1RYwzE',
        kind: 'youtube',
      },
      {
        label: 'YouTube · KemikalVEVO',
        url: 'https://www.youtube.com/results?search_query=Kemikal+Rattatat+official+video',
        kind: 'youtube',
      },
      {
        label: 'YouTube · Kemikalsplash',
        url: 'https://www.youtube.com/results?search_query=Kemikalsplash+Kemikal+Dallaz',
        kind: 'youtube',
      },
      {
        label: 'Instagram Search',
        url: 'https://www.instagram.com/explore/tags/kemikal/',
        kind: 'instagram',
      },
      {
        label: 'TikTok Sounds',
        url: 'https://www.tiktok.com/search?q=Kemikal%20Jamaica',
        kind: 'tiktok',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'nfl0Q1RYwzE',
        title: 'Kemikal — A Wah! (GTA Online: Still Slipping Los Santos Radio)',
        channelName: 'GTA V Radio FM',
        posterUrl: ytHd('nfl0Q1RYwzE'),
      },
      {
        videoId: 'JGkfgnv8fH4',
        title: 'Kemikal — A Wah! (Official Audio)',
        channelName: 'kemikal',
        posterUrl: ytHd('JGkfgnv8fH4'),
      },
      {
        videoId: 'j5m7yCM958o',
        title: 'Kemikal — Rattatat (Official Video)',
        channelName: 'KemikalVEVO',
        posterUrl: ytHd('j5m7yCM958o'),
      },
      {
        videoId: 'W8NOJ2u5dr8',
        title: 'Kemikal — Rattatat (Official Audio)',
        channelName: 'KemikalVEVO',
        posterUrl: ytHd('W8NOJ2u5dr8'),
      },
      {
        videoId: 'b3UmNtmWr0M',
        title: 'Kemikal — Dallaz (Official Video)',
        channelName: 'Kemikalsplash',
        posterUrl: ytHd('b3UmNtmWr0M'),
      },
      {
        videoId: 'aeymLC5EaGk',
        title: 'Kemikal — Dallaz (Official Dancehall Audio)',
        channelName: 'Kingston Signals Official',
        posterUrl: ytHd('aeymLC5EaGk'),
      },
      {
        videoId: 'on5chAHemKw',
        title: 'Kemikal — Not A Program (Official Audio)',
        channelName: 'Kemikalsplash',
        posterUrl: ytHd('on5chAHemKw'),
      },
      {
        videoId: 'bmuF1imshcY',
        title: 'Kemikal — Vaccine',
        channelName: 'Dream-Sound Media',
        posterUrl: ytHd('bmuF1imshcY'),
      },
    ],
  },
  {
    id: 'squash',
    name: 'Squash (6ixx Boss)',
    akaLabel: 'Andrae Whittaker · 6ixx Camp · F.A.M.E. & 800M+ Views',
    roleLabel: 'Dancehall Superstar · Updates, Pictures & Music Videos',
    labelName: 'Squash6ixBossVEVO / 6ixx Camp',
    origin: 'Montego Bay, St. James, Jamaica',
    badgeText: '6ixx Updates · 800M+ Views',
    heroImage: 'https://i.ytimg.com/vi/ZpCegSZwM7s/hq720.jpg',
    heroAlt: 'Squash Shame On You FDO official music video frame',
    tagline:
      'Latest updates: Returned home to Jamaica, surpassed 800M+ official YouTube views, booked for Barbados Reggae Weekend 2027, and dropped “Shame On You (FDO)”.',
    bio: 'Back on home ground in Jamaica following his release from U.S. immigration custody, Montego Bay superstar Squash (The 6ixx Boss) has ignited the dancehall landscape again—passing 800M+ official YouTube views, linking up in the studio with Masicka, Malie Donn, and Jada Kingdom, earning a headline slot at Barbados Reggae Weekend 2027, and dropping explosive new visuals like “Shame On You (FDO)” after his F.A.M.E. (Faith Always Moves Everything) album.',
    highlights: [
      'Update: Returned to Jamaica & Locked In Studio',
      '800M+ Official YouTube Channel Views',
      'Barbados Reggae Weekend 2027 Headliner',
      'Shame On You (FDO) — Latest Music Video',
      'No Big Ball Game w/ Masicka Buzz',
      'F.A.M.E. (Faith Always Moves Everything) Album',
      'Parliamentary Nod for “Laws a di Laws”',
    ],
    trackMatchTokens: ['squash'],
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/60',
    accentBg: 'from-[#241305] via-[#341A08] to-[#120902]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(245,158,11,0.5)]',
    ctaClass: 'bg-amber-400 hover:bg-amber-300 text-[#1D0F02]',
    searchQuery: 'Squash 6ixx official music video dancehall',
    socialLinks: [
      {
        label: 'YouTube @Squash6ixxBoss',
        url: 'https://www.youtube.com/results?search_query=Squash+6ixx+official+music+video',
        kind: 'youtube',
      },
      {
        label: 'Instagram @6ixxboss',
        url: 'https://www.instagram.com/explore/tags/squash6ixx/',
        kind: 'instagram',
      },
      {
        label: 'TikTok #Squash6ixx',
        url: 'https://www.tiktok.com/search?q=Squash%206ixx',
        kind: 'tiktok',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'ZpCegSZwM7s',
        title: 'Squash - Shame On You (FDO) | Official Music Video',
        channelName: 'Squash',
        viewsLabel: '2.5M views · Latest',
        durationLabel: '3:44',
        posterUrl: 'https://i.ytimg.com/vi/ZpCegSZwM7s/hq720.jpg',
      },
      {
        videoId: 'JdS-ASGjNRc',
        title: 'Squash - Official (Official Music Video)',
        channelName: 'Squash',
        viewsLabel: '3.4M views',
        durationLabel: '2:39',
        posterUrl: ytHd('JdS-ASGjNRc'),
      },
      {
        videoId: 'dXT7g66rhsk',
        title: 'Squash - Real 6ix (Official Music Video)',
        channelName: 'Squash6ixBossVEVO',
        viewsLabel: '1.5M views',
        durationLabel: '2:23',
        posterUrl: ytHd('dXT7g66rhsk'),
      },
      {
        videoId: 'ezvFU3bIsmA',
        title: 'Squash - Cyaa War We (Official Video)',
        channelName: 'Squash',
        viewsLabel: '1.7M views',
        durationLabel: '2:25',
        posterUrl: ytHd('ezvFU3bIsmA'),
      },
      {
        videoId: 'vqzDo-VGcbI',
        title: 'Squash - 6ix Rack (Official Video)',
        channelName: 'Squash',
        viewsLabel: '4.3M views',
        durationLabel: '3:16',
        posterUrl: ytHd('vqzDo-VGcbI'),
      },
      {
        videoId: '2JR9Qlxbd7E',
        title: 'Squash - Tequila (Official Music Video)',
        channelName: 'Squash',
        viewsLabel: '2.7M views',
        durationLabel: '3:04',
        posterUrl: ytHd('2JR9Qlxbd7E'),
      },
      {
        videoId: 'aXpZCkyFlDo',
        title: 'Squash - Times Like These (Official Music Video) ft. Bobby 6ix',
        channelName: 'Squash',
        viewsLabel: '4.4M views',
        durationLabel: '3:02',
        posterUrl: ytHd('aXpZCkyFlDo'),
      },
      {
        videoId: 'tCcLgoiNT8U',
        title: 'Chronic Law, Squash - One Family (Official Video)',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '9.5M views',
        durationLabel: '3:25',
        posterUrl: ytHd('tCcLgoiNT8U'),
      },
    ],
  },
  {
    id: 'chronic-law',
    name: 'Chronic Law (1Law)',
    akaLabel: 'Akeem Campbell · Lawboss · 6ixx / 1LawOfficial',
    roleLabel: 'Dancehall Heavyweight · Updates, Pictures & Music Videos',
    labelName: '1LawOfficial / NotNice / DJ Mac',
    origin: 'St. Thomas, Jamaica',
    badgeText: '1Law Updates · Award Nominee',
    heroImage: 'https://i.ytimg.com/vi/tqYf-sWa82U/hq720.jpg',
    heroAlt: 'Chronic Law Fi the Streets official music video frame',
    tagline:
      'Latest updates: IRAWMA & Caribbean Music Awards Male Artist nominations, I.C.E (Inside Cold & Empty) EP, “Fi the Streets” & 20M-view “Badness Upgrade 2.0”.',
    bio: 'St. Thomas heavyweight Chronic Law (Lawboss / 1Law) continues dominating international reggae/dancehall streaming charts and award shortlists including IRAWMA and the Caribbean Music Awards. Following his deeply reflective I.C.E (Inside Cold & Empty) EP and overseas legal news updates tracked worldwide, anthems like “Fi the Streets” (NotNice), “Badness Upgrade 2.0” (20M+ views with DJ Mac), “Like Samson” (5.2M+ views), and “Empty” (61M+ views) keep 1Law at the forefront.',
    highlights: [
      'Update: IRAWMA & Caribbean Music Awards Nods',
      'Fi the Streets (Prod. NotNice) — 6.5M+ Views',
      'Badness Upgrade 2.0 w/ DJ Mac — 20M+ Views',
      'I.C.E (Inside Cold & Empty) EP',
      'Like Samson (Official Video) — 5.2M+ Views',
      'Empty (Visualizer) — 61M+ Views',
      'One Family Classic w/ Squash — 9.5M+ Views',
    ],
    trackMatchTokens: ['chronic law'],
    accentText: 'text-emerald-300',
    accentBorder: 'border-emerald-400/60',
    accentBg: 'from-[#041D1A] via-[#082C26] to-[#020E0C]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(16,185,129,0.5)]',
    ctaClass: 'bg-emerald-400 hover:bg-emerald-300 text-[#021C16]',
    searchQuery: 'Chronic Law 1Law official music video dancehall',
    socialLinks: [
      {
        label: 'YouTube 1LawOfficial',
        url: 'https://www.youtube.com/results?search_query=Chronic+Law+1LawOfficial',
        kind: 'youtube',
      },
      {
        label: 'Instagram #ChronicLaw',
        url: 'https://www.instagram.com/explore/tags/chroniclaw/',
        kind: 'instagram',
      },
      {
        label: 'TikTok #1Law',
        url: 'https://www.tiktok.com/search?q=Chronic%20Law%201Law',
        kind: 'tiktok',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'tqYf-sWa82U',
        title: 'Chronic Law - Fi the Streets (Official Music Video)',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '6.5M views · Latest',
        durationLabel: '2:40',
        posterUrl: 'https://i.ytimg.com/vi/tqYf-sWa82U/hq720.jpg',
      },
      {
        videoId: 'llyL60rMDNk',
        title: 'Chronic Law, Dj Mac - Badness Upgrade 2.0 (Official Music Video) | WYFLRIDDIM',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '20M views',
        durationLabel: '2:19',
        posterUrl: ytHd('llyL60rMDNk'),
      },
      {
        videoId: 'j5qHyqLMbnM',
        title: 'Chronic Law - Like Samson (Official Video)',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '5.2M views',
        durationLabel: '3:37',
        posterUrl: ytHd('j5qHyqLMbnM'),
      },
      {
        videoId: 'AOME31tgxnk',
        title: 'Chronic Law - Empty (Official Visualizer)',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '61M views',
        durationLabel: '3:27',
        posterUrl: ytHd('AOME31tgxnk'),
      },
      {
        videoId: 'J12yWTwoFd4',
        title: 'Chronic Law - One Life (Official Music Video)',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '5.6M views',
        durationLabel: '3:09',
        posterUrl: ytHd('J12yWTwoFd4'),
      },
      {
        videoId: 'PVj0sImeGBU',
        title: 'CHRONIC LAW - DEVIL PAN LAND | OFFICIAL MUSIC VIDEO',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '3.8M views',
        durationLabel: '2:52',
        posterUrl: ytHd('PVj0sImeGBU'),
      },
      {
        videoId: 'r20pzOZpx4E',
        title: 'Chronic Law - 1 Law (Official Video)',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '2.7M views',
        durationLabel: '2:23',
        posterUrl: ytHd('r20pzOZpx4E'),
      },
      {
        videoId: 'tCcLgoiNT8U',
        title: 'Chronic Law, Squash - One Family (Official Video)',
        channelName: 'Chronic Law 1LawOfficial',
        viewsLabel: '9.5M views',
        durationLabel: '3:25',
        posterUrl: ytHd('tCcLgoiNT8U'),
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
      "Flagship artist Trapaneur, AI ambassador Neura AI, and the Orize'n Global ecosystem — featuring Vybz Kartel, Sizzla, Di Genius, Sustane & OG Radio.",
    bio: "Trapaneur (Rockcliffe Garth Pinnock) is a Jamaican recording artist, songwriter, and entrepreneur leading the Orize'n Global entertainment ecosystem alongside AI digital brand ambassador Neura AI and Kairo. Home to the viral Caribbean Unity YouTube campaign and flagship releases including \"More Money\" ft. Vybz Kartel, \"Your Grace\", the Dark EP, \"Disco Light\" (prod. DJ Fresh Air), \"World Peace\" ft. Sustane, \"SKCOR Pon Table\" (prod. Stephen \"Di Genius\" McGregor), Right Time Riddim, and OG Radio.",
    highlights: [
      'Neura AI · Caribbean Unity Ad',
      'More Money ft. Vybz Kartel',
      'Your Grace (Official Video)',
      'Dark EP (7 Tracks)',
      'Disco Light (Prod. DJ Fresh Air)',
      'SKCOR Pon Table (Di Genius)',
      'Right Time Riddim · Sizzla',
    ],
    trackMatchTokens: ['trapaneur', 'orize', 'neura'],
    accentText: 'text-teal-300',
    accentBorder: 'border-teal-400/50',
    accentBg: 'from-[#061826] via-[#0A2538] to-[#040D14]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(45,212,191,0.4)]',
    ctaClass: 'bg-teal-400 hover:bg-teal-300 text-[#03141F]',
    searchQuery: "Trapaneur Orize'n Global Neura AI official video",
    socialLinks: [
      {
        label: 'orizenglobal.com & OG Radio',
        url: 'https://orizenglobal.com',
        kind: 'web',
      },
      {
        label: 'Orize’n College · Classroom 002',
        url: 'https://orizen-global-app.skcorock.chatgpt.site/college/classroom-002?utm_source=chatgpt.com',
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
        videoId: '6ejSatN-X1I',
        title: "Neura AI | Caribbean Unity – Born from Caribbean Creativity, Built for the World (Official Ad)",
        channelName: "TRAPANEUR · Orize'n Global",
        posterUrl: ytHd('6ejSatN-X1I'),
      },
      {
        videoId: 'XlVpuqh2IBU',
        title: "Trapaneur Hustling Promo (Orize'n Global)",
        channelName: "Orize'n Global",
        posterUrl: ytHd('XlVpuqh2IBU'),
      },
      {
        videoId: '9C1zTyhceyQ',
        title: "Trapaneur – Your Grace (Official Music Video)",
        channelName: "Orize'n Global",
        posterUrl: ytHd('9C1zTyhceyQ'),
      },
      {
        videoId: 'bX8A-bEwQLk',
        title: 'Niarbym – “God Save My Soul” (Full Song)',
        channelName: 'Orize’n OG Music',
        posterUrl: ytHd('bX8A-bEwQLk'),
      },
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
    tagline:
      'Conscious dancehall, live EP performances & sound system anthems from Triple D Lava Don.',
    bio: 'Jamaican reggae and dancehall artist Triple D Lava Don (also released as Triple D Lava Dan), delivering motivational records and sound system energy including the "Believe in Yourself" EP with DJ Treasure, "From Di Gully", "Liquor in Cup", "Rainy Day", "Fada Please", and "Don’t Stop Reggae Music" with Gaby Red.',
    highlights: [
      'Believe in Yourself EP',
      'From Di Gully',
      'Liquor in Cup',
      'Rainy Day',
      'Fada Please',
      'Mi Amor',
    ],
    trackMatchTokens: ['triple d lava'],
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/50',
    accentBg: 'from-[#241205] via-[#311708] to-[#110803]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(217,119,6,0.4)]',
    ctaClass: 'bg-amber-400 hover:bg-amber-300 text-[#1A0D02]',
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
  {
    id: 'king-swagah',
    name: 'King Swagah',
    akaLabel: 'Elvis Paisley · King Swagah Music · @KingSwagahVEVO',
    roleLabel: 'Reggae & Conscious Dancehall Artist · Viral Billboard Spotlight',
    labelName: 'King Swagah Entertainment / Akam Entertainment',
    origin: 'St. Mary & Ocho Rios, Jamaica · South Florida',
    badgeText: 'Viral Billboard Spotlight',
    heroImage:
      'https://static.wixstatic.com/media/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg/v1/fit/w_2500,h_1330,al_c/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg',
    heroAlt: 'King Swagah (Elvis Paisley) official wide press portrait',
    tagline:
      'Uplifting, conscious Reggae & Dancehall anthems from St. Mary’s Elvis Paisley — "Harder", "Journey", "Not Giving Up!", and "Ghetto Stars".',
    bio: 'Born Elvis George Paisley in St. Mary and raised in Ocho Rios immersed in his father’s sound system and the musical circle of legendary producer Jack Ruby, King Swagah crafts uplifting, resilient Reggae and Dancehall with signature tailored style. With official VEVO visuals like "Harder", "Journey", "Heaven", "Ghetto Superstar", and Akam Entertainment release "Not Giving Up!", plus official merch and streaming across Spotify & Apple Music, King Swagah is surging worldwide on BezzlePulse.',
    highlights: [
      'Harder (KingSwagahVEVO)',
      'Journey (Official Video)',
      'Not Giving Up! (Akam Ent / VEVO)',
      'Ghetto Stars (Prod. J Sharp)',
      'Heaven (Official Video)',
      'Ghetto Superstar ft. Hood Diezel',
      'Ladies All Over',
      'Gasoline & Top Dog',
    ],
    trackMatchTokens: ['king swagah', 'kingswagah'],
    accentText: 'text-amber-300',
    accentBorder: 'border-amber-400/60',
    accentBg: 'from-[#2A1704] via-[#1B1206] to-[#080B0A]',
    glowColor: 'shadow-[0_24px_64px_-20px_rgba(245,158,11,0.48)]',
    ctaClass: 'bg-amber-400 hover:bg-amber-300 text-[#1A0D02]',
    searchQuery: 'King Swagah official music video KingSwagahVEVO',
    socialLinks: [
      {
        label: 'kingswagahmusic.com',
        url: 'https://www.kingswagahmusic.com/',
        kind: 'web',
      },
      {
        label: 'Orize’n College · Classroom 002',
        url: 'https://orizen-global-app.skcorock.chatgpt.site/college/classroom-002?utm_source=chatgpt.com',
        kind: 'web',
      },
      {
        label: 'Official Merch (kingswagah.com)',
        url: 'https://www.kingswagah.com/category/all-products',
        kind: 'web',
      },
      {
        label: 'YouTube @KingSwagahVEVO',
        url: 'https://www.youtube.com/@KingSwagahVEVO',
        kind: 'youtube',
      },
      {
        label: 'Instagram @kingswagah1',
        url: 'https://www.instagram.com/kingswagah1/',
        kind: 'instagram',
      },
      {
        label: 'TikTok @kingswagah1',
        url: 'https://www.tiktok.com/@kingswagah1',
        kind: 'tiktok',
      },
      {
        label: 'Spotify Artist Profile',
        url: 'https://open.spotify.com/artist/2SQOhyZDKeUmVJyKroisEj',
        kind: 'web',
      },
      {
        label: 'Apple Music Artist',
        url: 'https://music.apple.com/us/artist/king-swagah/312464334',
        kind: 'web',
      },
    ],
    verifiedVideos: [
      {
        videoId: 'e0yY51RzudU',
        title: 'King Swagah — Harder (Official Music Video)',
        channelName: 'KingSwagahVEVO',
        posterUrl: ytHd('e0yY51RzudU'),
      },
      {
        videoId: 'DvDTDyMs7No',
        title: 'King Swagah — Journey (Official Music Video)',
        channelName: 'KingSwagahVEVO',
        posterUrl: ytHd('DvDTDyMs7No'),
      },
      {
        videoId: 'ROu_bK7b4x8',
        title: 'King Swagah — Not Giving Up [Official Music Video HD]',
        channelName: 'Akam Entertainment',
        posterUrl: ytHd('ROu_bK7b4x8'),
      },
      {
        videoId: 'uvM3hw4R9mY',
        title: 'King Swagah — Not Giving Up! (KingSwagahVEVO)',
        channelName: 'KingSwagahVEVO',
        posterUrl: ytHd('uvM3hw4R9mY'),
      },
      {
        videoId: 'rvme9A8t-yw',
        title: 'King Swagah — Heaven (Official Music Video)',
        channelName: 'KingSwagahVEVO',
        posterUrl: ytHd('rvme9A8t-yw'),
      },
      {
        videoId: 'nDm3gxPgHps',
        title: 'King Swagah — Ghetto Superstar ft. Hood Diezel, Tranea Luxe',
        channelName: 'KingSwagahVEVO',
        posterUrl: ytHd('nDm3gxPgHps'),
      },
      {
        videoId: 'JSmFE6hdghI',
        title: 'Ladies All Over — King Swagah, Hood Diezel, AniceJay, Treana Luxe, J Sharp',
        channelName: 'KingSwagahVEVO',
        posterUrl: ytHd('JSmFE6hdghI'),
      },
      {
        videoId: '5PQDY5pa57s',
        title: 'King Swagah — Ghetto Stars (Official Visual)',
        channelName: 'KING SWAGAH',
        posterUrl: ytHd('5PQDY5pa57s'),
      },
    ],
  },
];

export function isArtistPlatformId(value: string | null | undefined): value is ArtistPlatformId {
  return Boolean(value && ARTIST_PLATFORMS.some((a) => a.id === value));
}
