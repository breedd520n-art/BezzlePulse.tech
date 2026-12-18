export type TvCategory =
  | 'all'
  | 'music_video'
  | 'movies'
  | 'cartoons'
  | 'live_parties'
  | 'documentaries'
  | 'sports_travel'
  | 'uploads';

export interface TvCategoryMeta {
  id: TvCategory;
  label: string;
}

export const TV_CATEGORIES: TvCategoryMeta[] = [
  { id: 'all', label: 'All' },
  { id: 'music_video', label: 'Music Videos' },
  { id: 'movies', label: 'Movies & Cinema' },
  { id: 'cartoons', label: 'Cartoons & Animation' },
  { id: 'live_parties', label: 'Live & Parties' },
  { id: 'documentaries', label: 'Documentaries' },
  { id: 'sports_travel', label: 'Sports & Island' },
  { id: 'uploads', label: 'Your Uploads' },
];

export interface TvVideoItem {
  id: string;
  title: string;
  channelId: string;
  channelName: string;
  channelInitials: string;
  channelAccent: string;
  verified: boolean;
  baseSubscribers: number;
  category: Exclude<TvCategory, 'all'>;
  description: string;
  tags: string[];
  videoUrl: string;
  posterUrl: string;
  durationLabel: string;
  viewsCount: number;
  viewsLabel: string;
  publishedLabel: string;
  baseLikes: number;
  baseShares: number;
  rewardXp: number;
  rewardUsd: number;
  externalUrl?: string;
  isFullFeature?: boolean;
  isUserUpload?: boolean;
}

/**
 * Broad-scope YouTube-style video catalog featuring Music Videos, Full Public-Domain
 * Movies, Full Classic & 3D Cartoons, Live Parties, Documentaries, and Sports.
 * Every videoUrl below was verified HTTP 200 (video/mp4).
 */
export const TV_CATALOG: TvVideoItem[] = [
  // MUSIC VIDEOS
  {
    id: 'tv-mv-bishmeezy-live',
    title: 'Bishmeezy — Roll Out (Live Sound Deck Session · HD)',
    channelId: 'ch-bishmeezy',
    channelName: 'Bishmeezy Official',
    channelInitials: 'BM',
    channelAccent: 'from-[#D97706] to-[#B45309]',
    verified: true,
    baseSubscribers: 48200,
    category: 'music_video',
    description:
      'High-energy studio & club deck session celebrating Roll Out (2026 VIP Dubplate Master). Stream, react, and tip the creator directly in USDC with zero middlemen.',
    tags: ['Dancehall', 'Bishmeezy', 'Music Video', 'Kingston', 'Web3 Music'],
    videoUrl:
      'https://videos.pexels.com/video-files/2022395/2022395-hd_1280_720_30fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_miami_rooftop_event_1797165000305.jpg',
    durationLabel: '3:18',
    viewsCount: 124500,
    viewsLabel: '124K',
    publishedLabel: '2 days ago',
    baseLikes: 8420,
    baseShares: 1290,
    rewardXp: 15,
    rewardUsd: 0.1,
    externalUrl:
      'https://www.youtube.com/results?search_query=Bishmeezy+Roll+Out+Official+Video',
  },
  {
    id: 'tv-mv-dancehall-neon',
    title: 'Money Pallet × Short Ghad — Island Nightlife Visuals',
    channelId: 'ch-money-pallet',
    channelName: 'BezzlePulse Music TV',
    channelInitials: 'MP',
    channelAccent: 'from-[#0F766E] to-[#0B2523]',
    verified: true,
    baseSubscribers: 62400,
    category: 'music_video',
    description:
      'Official visual highlight reel showcasing neon choreography, Kingston street vibes, and global diaspora dancefloors synced to trending 2026 Dancehall riddims.',
    tags: ['Money Pallet', 'Short Ghad', 'Choreography', 'Nightlife', 'Jamaica'],
    videoUrl:
      'https://videos.pexels.com/video-files/2795749/2795749-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_tulum_beach_festival_1797164999321.jpg',
    durationLabel: '2:54',
    viewsCount: 93800,
    viewsLabel: '93.8K',
    publishedLabel: '5 days ago',
    baseLikes: 6190,
    baseShares: 940,
    rewardXp: 15,
    rewardUsd: 0.1,
    externalUrl:
      'https://www.youtube.com/results?search_query=Money+Pallet+Street+Safety+Music+Video',
  },
  {
    id: 'tv-mv-roots-acoustic',
    title: 'Acoustic Reggae Sunset Session — Live Guitar & Vocals',
    channelId: 'ch-yard-roots',
    channelName: 'Yard Roots Acoustic',
    channelInitials: 'YR',
    channelAccent: 'from-[#059669] to-[#064E3B]',
    verified: true,
    baseSubscribers: 31900,
    category: 'music_video',
    description:
      'Warm one-drop guitar grooves and soulful island storytelling filmed live at golden hour. Watch to earn USDC and support independent Caribbean musicians.',
    tags: ['Reggae', 'Acoustic', 'Live Session', 'One Drop'],
    videoUrl:
      'https://videos.pexels.com/video-files/854100/854100-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_negril_sunset_party_1797164999043.jpg',
    durationLabel: '4:06',
    viewsCount: 54200,
    viewsLabel: '54.2K',
    publishedLabel: '1 week ago',
    baseLikes: 4120,
    baseShares: 615,
    rewardXp: 15,
    rewardUsd: 0.1,
    externalUrl:
      'https://www.youtube.com/results?search_query=Reggae+Acoustic+Live+Session+Jamaica',
  },
  // FULL MOVIES & CINEMA
  {
    id: 'tv-movie-house-haunted-hill',
    title: 'House on Haunted Hill — Full Classic Movie (Public Domain)',
    channelId: 'ch-bezzle-cinema',
    channelName: 'BezzlePulse Cinema',
    channelInitials: 'BC',
    channelAccent: 'from-[#7C2D12] to-[#0B2523]',
    verified: true,
    baseSubscribers: 118000,
    category: 'movies',
    description:
      'Stream the full classic thriller movie starring Vincent Price! An eccentric millionaire invites guests to stay overnight in a haunted mansion for a $10,000 prize. Full-feature watch reward enabled.',
    tags: ['Full Movie', 'Classic Cinema', 'Thriller', 'Free Movie'],
    videoUrl:
      'https://archive.org/download/house_on_haunted_hill_ipod/house_on_haunted_hill_512kb.mp4',
    posterUrl:
      '/src/assets/images/hero_tropical_paradise_1797516003389.jpg',
    durationLabel: '1:15:00',
    viewsCount: 289000,
    viewsLabel: '289K',
    publishedLabel: 'Full Feature',
    baseLikes: 19400,
    baseShares: 3120,
    rewardXp: 40,
    rewardUsd: 0.25,
    isFullFeature: true,
  },
  {
    id: 'tv-movie-nosferatu',
    title: 'Nosferatu (1922) — Full Restored Classic Film',
    channelId: 'ch-bezzle-cinema',
    channelName: 'BezzlePulse Cinema',
    channelInitials: 'BC',
    channelAccent: 'from-[#7C2D12] to-[#0B2523]',
    verified: true,
    baseSubscribers: 118000,
    category: 'movies',
    description:
      'One of cinema history’s most iconic full-length horror masterpieces, available free to stream with community comments, reactions, and Web3 watch rewards.',
    tags: ['Full Movie', 'Horror Classic', 'Cinema History', 'Free Stream'],
    videoUrl:
      'https://archive.org/download/nosferatu_1922/nosferatu_1922_512kb.mp4',
    posterUrl:
      '/src/assets/images/scene_urban_lisbon_tram_1797163504243.jpg',
    durationLabel: '1:34:00',
    viewsCount: 164000,
    viewsLabel: '164K',
    publishedLabel: 'Full Feature',
    baseLikes: 11200,
    baseShares: 1840,
    rewardXp: 40,
    rewardUsd: 0.25,
    isFullFeature: true,
  },
  {
    id: 'tv-movie-elephants-dream',
    title: 'Elephants Dream — Open-Source 3D Sci-Fi Short Film',
    channelId: 'ch-open-cinema',
    channelName: 'Open Cinema Studio',
    channelInitials: 'OC',
    channelAccent: 'from-[#0284C7] to-[#0B2523]',
    verified: true,
    baseSubscribers: 74500,
    category: 'movies',
    description:
      'A surreal 3D animated sci-fi film exploring two travelers inside a colossal mechanical world. Produced as an open-source cinema milestone.',
    tags: ['Sci-Fi', 'Short Film', '3D Animation', 'Open Movie'],
    videoUrl:
      'https://archive.org/download/ElephantsDream/ed_1024_512kb.mp4',
    posterUrl:
      '/src/assets/images/scene_urban_tokyo_alley_1797163503344.jpg',
    durationLabel: '10:53',
    viewsCount: 211000,
    viewsLabel: '211K',
    publishedLabel: 'Featured Film',
    baseLikes: 15800,
    baseShares: 2430,
    rewardXp: 30,
    rewardUsd: 0.2,
    isFullFeature: true,
  },
  // CARTOONS & ANIMATION
  {
    id: 'tv-cartoon-superman',
    title: 'Superman: The Mechanical Monsters — Full Classic Cartoon',
    channelId: 'ch-bezzle-toons',
    channelName: 'BezzlePulse Toons & Kids',
    channelInitials: 'BT',
    channelAccent: 'from-[#2563EB] to-[#1E3A8A]',
    verified: true,
    baseSubscribers: 142000,
    category: 'cartoons',
    description:
      'Watch the full remastered Fleischer Studios Superman animated classic! Action-packed vintage animation for fans of all ages.',
    tags: ['Cartoon', 'Superman', 'Animation', 'Retro', 'Full Episode'],
    videoUrl:
      'https://archive.org/download/superman_the_mechanical_monsters/superman_the_mechanical_monsters_512kb.mp4',
    posterUrl:
      '/src/assets/images/game_aviator_crash_1797160303119.jpg',
    durationLabel: '10:25',
    viewsCount: 312000,
    viewsLabel: '312K',
    publishedLabel: 'Full Episode',
    baseLikes: 24100,
    baseShares: 4290,
    rewardXp: 25,
    rewardUsd: 0.15,
    isFullFeature: true,
  },
  {
    id: 'tv-cartoon-popeye',
    title: 'Popeye for President — Full Classic Cartoon Episode',
    channelId: 'ch-bezzle-toons',
    channelName: 'BezzlePulse Toons & Kids',
    channelInitials: 'BT',
    channelAccent: 'from-[#2563EB] to-[#1E3A8A]',
    verified: true,
    baseSubscribers: 142000,
    category: 'cartoons',
    description:
      'Popeye and Bluto go head-to-head in a hilarious animated campaign for Olive Oyl’s vote! Family-friendly classic cartoon streaming free.',
    tags: ['Cartoon', 'Popeye', 'Comedy', 'Classic Animation'],
    videoUrl:
      'https://archive.org/download/Popeye_forPresident/Popeye_forPresident_512kb.mp4',
    posterUrl:
      '/src/assets/images/game_super_slots_1797160301366.jpg',
    durationLabel: '6:12',
    viewsCount: 198000,
    viewsLabel: '198K',
    publishedLabel: 'Full Episode',
    baseLikes: 14800,
    baseShares: 2150,
    rewardXp: 20,
    rewardUsd: 0.12,
  },
  {
    id: 'tv-cartoon-betty-boop',
    title: 'Betty Boop: Poor Cinderella — Full Color Cartoon',
    channelId: 'ch-bezzle-toons',
    channelName: 'BezzlePulse Toons & Kids',
    channelInitials: 'BT',
    channelAccent: 'from-[#2563EB] to-[#1E3A8A]',
    verified: true,
    baseSubscribers: 142000,
    category: 'cartoons',
    description:
      'Classic hand-drawn musical animation in vibrant Cinecolor! A timeless fairy-tale cartoon packed with vintage jazz rhythms.',
    tags: ['Cartoon', 'Betty Boop', 'Musical', 'Family'],
    videoUrl:
      'https://archive.org/download/bb_poor_cinderella/bb_poor_cinderella_512kb.mp4',
    posterUrl:
      '/src/assets/images/game_ocean_fishing_1797160302675.jpg',
    durationLabel: '10:38',
    viewsCount: 156000,
    viewsLabel: '156K',
    publishedLabel: 'Full Episode',
    baseLikes: 10900,
    baseShares: 1620,
    rewardXp: 20,
    rewardUsd: 0.12,
  },
  {
    id: 'tv-cartoon-sintel-3d',
    title: 'Sintel — Epic 3D Fantasy Animated Trailer (HD 720p)',
    channelId: 'ch-open-cinema',
    channelName: 'Open Cinema Studio',
    channelInitials: 'OC',
    channelAccent: 'from-[#0284C7] to-[#0B2523]',
    verified: true,
    baseSubscribers: 74500,
    category: 'cartoons',
    description:
      'A stunning 3D animated fantasy adventure created by Blender Foundation, featuring dragons, breathtaking landscapes, and cinematic orchestral scoring.',
    tags: ['3D Animation', 'Fantasy', 'Cartoon', 'HD 720p'],
    videoUrl:
      'https://download.blender.org/durian/trailer/sintel_trailer-720p.mp4',
    posterUrl:
      '/src/assets/images/scene_rural_alpine_meadow_1797163503525.jpg',
    durationLabel: '0:52',
    viewsCount: 245000,
    viewsLabel: '245K',
    publishedLabel: 'HD Preview',
    baseLikes: 18700,
    baseShares: 3100,
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  // LIVE & PARTIES
  {
    id: 'tv-live-diaspora-crowd',
    title: 'Montego Bay Diaspora Festival — Main Stage Crowd Live',
    channelId: 'ch-bezzle-live',
    channelName: 'BezzlePulse Live Events',
    channelInitials: 'BL',
    channelAccent: 'from-[#D97706] to-[#9A3412]',
    verified: true,
    baseSubscribers: 95600,
    category: 'live_parties',
    description:
      'Feel the raw energy of thousands of hands raised on the Caribbean coastline as headline DJs drop back-to-back Dancehall and Afrobeats anthems.',
    tags: ['Live Event', 'Festival', 'Montego Bay', 'Party'],
    videoUrl:
      'https://videos.pexels.com/video-files/853789/853789-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_tulum_beach_festival_1797164999321.jpg',
    durationLabel: 'LIVE CLIP',
    viewsCount: 81400,
    viewsLabel: '81.4K',
    publishedLabel: 'Streaming now',
    baseLikes: 7230,
    baseShares: 1180,
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'tv-live-pool-party',
    title: 'St. Ann Cliffside Villa — Poolside Day Party Replay',
    channelId: 'ch-bezzle-live',
    channelName: 'BezzlePulse Live Events',
    channelInitials: 'BL',
    channelAccent: 'from-[#D97706] to-[#9A3412]',
    verified: true,
    baseSubscribers: 95600,
    category: 'live_parties',
    description:
      'Infinity pool views, live cocktail bar, and sunlit riddims overlooking Jamaica’s north coast. Reserve upcoming passes in the VIP Passes tab.',
    tags: ['Pool Party', 'Ocho Rios', 'Villa', 'Replay'],
    videoUrl:
      'https://videos.pexels.com/video-files/856973/856973-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_bali_cliff_vacation_1797164999724.jpg',
    durationLabel: '0:26',
    viewsCount: 44800,
    viewsLabel: '44.8K',
    publishedLabel: '3 days ago',
    baseLikes: 3890,
    baseShares: 520,
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  // DOCUMENTARIES
  {
    id: 'tv-doc-aerial-reef',
    title: 'Caribbean Reefs From Above — Mini Nature Documentary',
    channelId: 'ch-island-docs',
    channelName: 'Island Earth Docs',
    channelInitials: 'IE',
    channelAccent: 'from-[#0F766E] to-[#134E4A]',
    verified: true,
    baseSubscribers: 67300,
    category: 'documentaries',
    description:
      'Soar over turquoise lagoons, coral ecosystems, and pristine tropical coastlines in this relaxing aerial nature documentary.',
    tags: ['Documentary', 'Nature', 'Aerial', 'Caribbean', '4K Vibe'],
    videoUrl:
      'https://videos.pexels.com/video-files/1918465/1918465-hd_1280_720_24fps.mp4',
    posterUrl:
      '/src/assets/images/jamaica_overhead_beach_attraction_1797516418996.jpg',
    durationLabel: '0:28',
    viewsCount: 73500,
    viewsLabel: '73.5K',
    publishedLabel: '6 days ago',
    baseLikes: 5640,
    baseShares: 890,
    rewardXp: 20,
    rewardUsd: 0.12,
  },
  {
    id: 'tv-doc-portland-shore',
    title: 'Morning Along Portland Coast — Island Travel Film',
    channelId: 'ch-island-docs',
    channelName: 'Island Earth Docs',
    channelInitials: 'IE',
    channelAccent: 'from-[#0F766E] to-[#134E4A]',
    verified: true,
    baseSubscribers: 67300,
    category: 'documentaries',
    description:
      'Discover Jamaica’s quiet eastern parish of Portland at sunrise—gentle rolling surf, emerald cliffs, and untouched coastal beauty.',
    tags: ['Travel', 'Documentary', 'Portland', 'Jamaica'],
    videoUrl:
      'https://videos.pexels.com/video-files/1409899/1409899-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/jamaica_dunns_river_overhead_1797516419941.jpg',
    durationLabel: '0:20',
    viewsCount: 38900,
    viewsLabel: '38.9K',
    publishedLabel: '1 week ago',
    baseLikes: 2940,
    baseShares: 410,
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  // SPORTS & ISLAND
  {
    id: 'tv-sports-surfing',
    title: 'Caribbean Ocean Surf Action — Extreme Waves HD',
    channelId: 'ch-island-sports',
    channelName: 'Caribbean Action Sports',
    channelInitials: 'CS',
    channelAccent: 'from-[#0369A1] to-[#0B2523]',
    verified: true,
    baseSubscribers: 53100,
    category: 'sports_travel',
    description:
      'Riders carving heavy turquoise swells across open island waters. Drop a Fire reaction and bookmark for your next beach trip.',
    tags: ['Sports', 'Surfing', 'Ocean', 'Adventure', 'Island Life'],
    videoUrl:
      'https://videos.pexels.com/video-files/1542008/1542008-hd_1280_720_30fps.mp4',
    posterUrl:
      '/src/assets/images/game_cricket_sports_1797160302740.jpg',
    durationLabel: '0:34',
    viewsCount: 61200,
    viewsLabel: '61.2K',
    publishedLabel: '4 days ago',
    baseLikes: 4580,
    baseShares: 730,
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'tv-travel-yacht-sail',
    title: 'Sunset Catamaran Island Tour — Montego Bay to Negril',
    channelId: 'ch-island-sports',
    channelName: 'Caribbean Action Sports',
    channelInitials: 'CS',
    channelAccent: 'from-[#0369A1] to-[#0B2523]',
    verified: true,
    baseSubscribers: 53100,
    category: 'sports_travel',
    description:
      'Glide across calm golden water at dusk on a luxury island catamaran excursion—book shuttles and coastal transfers straight from BezzlePulse.',
    tags: ['Yacht', 'Travel', 'Montego Bay', 'Sunset'],
    videoUrl:
      'https://videos.pexels.com/video-files/1536315/1536315-hd_1280_720_30fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_stlucia_yacht_vacation_1797165000551.jpg',
    durationLabel: '0:22',
    viewsCount: 49600,
    viewsLabel: '49.6K',
    publishedLabel: '5 days ago',
    baseLikes: 3720,
    baseShares: 580,
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'tv-travel-sunset-surf',
    title: 'Seven Mile Beach Twilight Waves — Relaxing Live Loop',
    channelId: 'ch-island-docs',
    channelName: 'Island Earth Docs',
    channelInitials: 'IE',
    channelAccent: 'from-[#0F766E] to-[#134E4A]',
    verified: true,
    baseSubscribers: 67300,
    category: 'sports_travel',
    description:
      'Unwind with calm amber waves rolling ashore under a Caribbean sunset. Ideal background visuals for studying, relaxing, or listening to Reggae.',
    tags: ['Relax', 'Sunset', 'Negril', 'Waves'],
    videoUrl:
      'https://videos.pexels.com/video-files/1093662/1093662-hd_1280_720_30fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_oahu_luau_event_1797165000689.jpg',
    durationLabel: '0:24',
    viewsCount: 88300,
    viewsLabel: '88.3K',
    publishedLabel: '2 days ago',
    baseLikes: 6910,
    baseShares: 1020,
    rewardXp: 15,
    rewardUsd: 0.1,
  },
];
