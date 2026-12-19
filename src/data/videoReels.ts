export type VideoReelCategory = 'all' | 'party' | 'beach' | 'yacht' | 'upload';

export interface VideoReelItem {
  id: string;
  title: string;
  creator: string;
  location: string;
  category: Exclude<VideoReelCategory, 'all'>;
  videoUrl: string;
  posterUrl: string;
  durationLabel: string;
  viewsLabel: string;
  likes: number;
  caption: string;
  rewardXp: number;
  rewardUsd: number;
  isUserUpload?: boolean;
}

/**
 * Curated HD MP4 video reels (verified HTTP 200 video/mp4 streams) paired with
 * local high-resolution poster images so cards never render broken frames.
 */
export const FEATURED_VIDEO_REELS: VideoReelItem[] = [
  {
    id: 'reel-negril-sunset-waves',
    title: 'Seven Mile Sunset Surf & Reef Cam',
    creator: 'BezzlePulse Negril Cam',
    location: 'Negril, Jamaica',
    category: 'beach',
    videoUrl:
      'https://videos.pexels.com/video-files/1093662/1093662-hd_1280_720_30fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_negril_sunset_party_1797164999043.jpg',
    durationLabel: '0:24',
    viewsLabel: '18.4K',
    likes: 1240,
    caption:
      'Golden hour rolling onto Seven Mile Beach right before the cliffside sound system lights up.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'reel-kingston-dj-set',
    title: 'Kingston Sound System — Live DJ Set',
    creator: 'Kingston Sound System Decks',
    location: 'Kingston, Jamaica',
    category: 'party',
    videoUrl:
      'https://videos.pexels.com/video-files/2022395/2022395-hd_1280_720_30fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_miami_rooftop_event_1797165000305.jpg',
    durationLabel: '0:31',
    viewsLabel: '42.9K',
    likes: 3480,
    caption:
      'Sub-bass warming up for the midnight Dancehall juggle across Kingston and the Miami link-up.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'reel-island-aerial-reef',
    title: 'Aerial Turquoise Lagoon Flyover',
    creator: 'Ocho Rios Drone Crew',
    location: 'St. Ann, Jamaica',
    category: 'beach',
    videoUrl:
      'https://videos.pexels.com/video-files/1918465/1918465-hd_1280_720_24fps.mp4',
    posterUrl:
      '/src/assets/images/jamaica_overhead_beach_attraction_1797516418996.jpg',
    durationLabel: '0:28',
    viewsLabel: '29.1K',
    likes: 2150,
    caption:
      'Crystal-clear reef visibility along the north coast—perfect weather for catamarans and snorkeling.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'reel-concert-crowd-energy',
    title: 'Live Stage Crowd — Diaspora Festival',
    creator: 'BezzlePulse Stage Live',
    location: 'Montego Bay, Jamaica',
    category: 'party',
    videoUrl:
      'https://videos.pexels.com/video-files/853789/853789-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_tulum_beach_festival_1797164999321.jpg',
    durationLabel: '0:19',
    viewsLabel: '51.2K',
    likes: 4310,
    caption:
      'Hands up and lighters glowing as the headline anthem drops over the coastal stage.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'reel-yacht-golden-coast',
    title: 'Sunset Catamaran Charter Replay',
    creator: 'Montego Bay Yachts',
    location: 'Montego Bay, Jamaica',
    category: 'yacht',
    videoUrl:
      'https://videos.pexels.com/video-files/1536315/1536315-hd_1280_720_30fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_stlucia_yacht_vacation_1797165000551.jpg',
    durationLabel: '0:22',
    viewsLabel: '16.7K',
    likes: 1180,
    caption:
      'Gliding past the reefs with chilled vibes, fresh seafood, and smooth Reggae cuts on deck.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'reel-pool-party-vibe',
    title: 'Villa Poolside Day Party Highlights',
    creator: 'St. Ann Villa Collective',
    location: 'Ocho Rios, Jamaica',
    category: 'party',
    videoUrl:
      'https://videos.pexels.com/video-files/856973/856973-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_bali_cliff_vacation_1797164999724.jpg',
    durationLabel: '0:26',
    viewsLabel: '23.6K',
    likes: 1940,
    caption:
      'Afternoon splash session overlooking the cliffs—RSVP passes open now in the live directory.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'reel-tropical-shore-morning',
    title: 'Portland Cove Morning Breeze',
    creator: 'East Coast Island Cam',
    location: 'Portland, Jamaica',
    category: 'beach',
    videoUrl:
      'https://videos.pexels.com/video-files/1409899/1409899-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/jamaica_dunns_river_overhead_1797516419941.jpg',
    durationLabel: '0:20',
    viewsLabel: '14.3K',
    likes: 985,
    caption:
      'Calm morning tide rolling into eastern Jamaica before the evening beach bonfire.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
  {
    id: 'reel-sunset-ocean-horizon',
    title: 'Caribbean Horizon Twilight Loop',
    creator: 'BezzlePulse Coastline',
    location: 'South Coast, Jamaica',
    category: 'yacht',
    videoUrl:
      'https://videos.pexels.com/video-files/857195/857195-hd_1280_720_25fps.mp4',
    posterUrl:
      '/src/assets/images/tropical_oahu_luau_event_1797165000689.jpg',
    durationLabel: '0:17',
    viewsLabel: '19.8K',
    likes: 1560,
    caption:
      'Deep amber twilight over open Caribbean water—pair with Lovers Rock in the Sound System.',
    rewardXp: 15,
    rewardUsd: 0.1,
  },
];
