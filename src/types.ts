export type NavTab =
  | 'scenes'
  | 'distribution'
  | 'scrollfeed'
  | 'spvzotrapaneur'
  | 'freshair'
  | 'artists'
  | 'shorts'
  | 'tv'
  | 'social'
  | 'shuttles'
  | 'quests'
  | 'soundtrack'
  | 'arcade'
  | 'analytics'
  | 'payouts'
  | 'adsense'
  | 'creator'
  | 'fashion'
  | 'viral'
  | 'news'
  | 'certificate'
  | 'community'
  | 'bulletin'
  | 'referrals'
  | 'marketplace';

export type ShuttleCategory = 'airport' | 'party_express' | 'island_loop';

export type InDriveVehicleTier =
  | 'Economy Sedan'
  | 'Comfort SUV'
  | 'Group Minivan (6-Seat)';

export type RidePaymentMethod = 'Cash (JMD / USD)' | 'Card' | 'USDC Wallet';

export interface TouristShuttleRoute {
  id: string;
  name: string;
  corridor: string;
  category: ShuttleCategory;
  origin: string;
  destination: string;
  pairedSceneId: string;
  vehicleType: string;
  operatorName: string;
  licenseBadge: string;
  durationMinutes: number;
  frequencyLabel: string;
  departureSlots: string[];
  priceUsd: number;
  seatsAvailable: number;
  amenities: string[];
  imageUrl: string;
  notes: string;
}

export interface InDriveDriverOffer {
  id: string;
  driverName: string;
  rating: number;
  tripsCount: number;
  vehicleModel: string;
  plateTag: string;
  tier: InDriveVehicleTier;
  etaMinutes: number;
  offeredUsd: number;
  acceptsUserOffer: boolean;
  verifiedArea: string;
}

export interface TransportBooking {
  id: string;
  userId: string;
  mode: 'shuttle' | 'indrive';
  title: string;
  pickup: string;
  dropoff: string;
  scheduleLabel: string;
  passengers: number;
  fareUsd: number;
  paymentMethod: RidePaymentMethod;
  driverOrOperator: string;
  vehicleLabel: string;
  confirmationCode: string;
  status: 'Confirmed' | 'Driver En Route' | 'Completed' | 'Cancelled';
  sceneId: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type FeedCategory = 'event' | 'party' | 'vacation';

export type SceneEnvironment = 'rural' | 'urban';

export type Web3Network =
  | 'Base'
  | 'Polygon'
  | 'Ethereum'
  | 'Arbitrum'
  | 'BEP-20 (BNB Chain)'
  | 'TRC-20 (USDT)'
  | 'Solana'
  | 'Bitcoin (Lightning)'
  | 'Digicel (Jamaica Top-Up)'
  | 'Flow (Jamaica Top-Up)'
  | 'Stripe / Credit Card'
  | 'PayPal'
  | 'CashApp'
  | 'Venmo'
  | 'Wise'
  | 'Zelle'
  | 'Direct Bank'
  | 'Keep in Balance';

export type MoodTag =
  | 'Sunset Beach'
  | 'Sound System'
  | 'Island Villa'
  | 'Poolside'
  | 'Afterparty';

export type SoundProfile =
  | 'negril_surf'
  | 'tulum_bonfire'
  | 'bali_cliff'
  | 'miami_rooftop'
  | 'stlucia_lagoon'
  | 'oahu_luau';

export type AtmosphereEffect =
  | 'sunset_embers'
  | 'lantern_glow'
  | 'sun_motes'
  | 'water_shimmer'
  | 'mediterranean_glare'
  | 'tropical_breeze';

export type RiddimStyle =
  | 'dancehall_bounce'
  | 'trap_yard'
  | 'one_drop_roots'
  | 'dub_steppers'
  | 'bashment_pulse';

export interface SoundtrackItem {
  id: string;
  artist: string;
  title: string;
  parishOrCity: string;
  genre: string;
  musicCategory?: 'dancehall' | 'reggae';
  bpm: number;
  riddimStyle: RiddimStyle;
  featuredSpot?: boolean;
  pairedEnvironment: SceneEnvironment | 'both';
  vibeNote: string;
  listenUrl: string;
  customAudioUrl?: string;
  previewUrl?: string;
  artworkUrl?: string;
}

export interface SceneHotspot {
  id: string;
  label: string;
  personOrSubject: string;
  story: string;
  ambientCue: string;
  xPercent: number;
  yPercent: number;
  rewardXp: number;
  rewardUsd: number;
}

export interface LiveScene {
  id: string;
  title: string;
  location: string;
  country: string;
  category: FeedCategory;
  environment: SceneEnvironment;
  eventDateIso: string;
  scheduleSummary: string;
  hostLineup: string;
  capacityLabel: string;
  timezone: string;
  coordinates: string;
  weatherLabel: string;
  temperatureC: number;
  windKmh: number;
  cameraSpec: string;
  imageUrl: string;
  videoUrl?: string;
  isUserUpload?: boolean;
  liveStatus?: string;
  lastUpdatedIso?: string;
  summary: string;
  soundProfile: SoundProfile;
  atmosphereEffect: AtmosphereEffect;
  initialWatchers: number;
  hotspots: SceneHotspot[];
}

export interface UserProfile {
  uid: string;
  displayName: string;
  walletAddress: string;
  preferredChain: Web3Network;
  xp: number;
  rewardBalanceUsd: number;
  totalEarnedUsd: number;
  discoveredMomentIds: string[];
  adsensePublisherId: string;
  adsenseSlotId: string;
  referralCode?: string;
  referredBy?: string;
  referralCount?: number;
  referralEarningsUsd?: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ReferralRecord {
  id: string;
  referrerUid: string;
  referrerCode: string;
  referredUid: string;
  referredName: string;
  rewardUsd: number;
  status: 'Joined' | 'Explored' | 'Rewarded';
  source: 'direct' | 'whatsapp' | 'twitter' | 'link';
  createdAt?: unknown;
}

export interface FieldNote {
  id: string;
  sceneId: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  message: string;
  moodTag: MoodTag;
  visibility: 'public';
  likesCount: number;
  createdAt?: unknown;
}

export interface PayoutRequest {
  id: string;
  userId: string;
  walletAddress: string;
  network: Web3Network;
  amountUsd: number;
  source:
    | 'Explorer Rewards'
    | 'AdSense 50/50 Creator Share'
    | 'AdSense 50/50 Community Pool'
    | 'Sound System Streaming Royalties (+$0.05 USDC)';
  status: 'Queued' | 'Processing' | 'Settled';
  txHash: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface AdsenseLedgerEntry {
  id: string;
  userId: string;
  publisherId: string;
  slotId: string;
  impressions: number;
  grossRevenueUsd: number;
  ownerShareUsd: number;
  communityPoolUsd: number;
  sceneId: string;
  createdAt?: unknown;
}

export interface WalletConnection {
  address: string;
  chainIdHex: string;
  networkName: Web3Network;
  nativeBalanceEth: string;
  isDemoWallet: boolean;
  signature?: string;
}

export interface PublicProfile {
  uid: string;
  displayName: string;
  handle: string;
  bio: string;
  parishOrCity: string;
  avatarUrl: string;
  statusNote: string;
  visibility: 'public';
  isOnline: boolean;
  updatedAt?: unknown;
}

export type StoryBackdropTone = 'sunset' | 'emerald' | 'gold' | 'midnight' | 'coral';

export interface StoryItem {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl: string;
  caption: string;
  mediaUrl: string;
  backdropTone: StoryBackdropTone;
  visibility: 'public';
  viewsCount: number;
  createdAt?: unknown;
}

export interface SocialPost {
  id: string;
  authorId: string;
  authorName: string;
  authorAvatarUrl: string;
  caption: string;
  mediaUrl: string;
  mediaType: 'text' | 'photo' | 'video';
  locationLabel: string;
  visibility: 'public';
  likesCount: number;
  commentsCount: number;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface SocialComment {
  id: string;
  postId: string;
  authorId: string;
  authorName: string;
  text: string;
  createdAt?: unknown;
}

export interface Friendship {
  id: string;
  users: string[];
  requesterId: string;
  recipientId: string;
  requesterName: string;
  recipientName: string;
  status: 'pending' | 'accepted' | 'declined';
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ChatThread {
  id: string;
  kind: 'dm' | 'group' | 'channel';
  title: string;
  description: string;
  visibility: 'private' | 'public';
  createdBy: string;
  memberIds: string[];
  lastMessageText: string;
  lastSenderName: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export interface ChatMessage {
  id: string;
  threadId: string;
  senderId: string;
  senderName: string;
  text: string;
  mediaUrl: string;
  replyToText: string;
  createdAt?: unknown;
}

export interface CallSession {
  id: string;
  callerId: string;
  callerName: string;
  calleeId: string;
  calleeName: string;
  participantIds: string[];
  mode: 'audio' | 'video';
  status: 'ringing' | 'active' | 'ended' | 'declined';
  offerSdp: string;
  answerSdp: string;
  createdAt?: unknown;
  updatedAt?: unknown;
}

export type PulseRecommendationMode =
  | 'foryou'
  | 'trending'
  | 'sounds'
  | 'following'
  | 'dancehall';

export type TikTokRecommendationMode = PulseRecommendationMode;

export interface PulseReelItem {
  id: string;
  title: string;
  authorName: string;
  authorHandle: string;
  authorAvatarUrl: string;
  verified: boolean;
  videoUrl?: string;
  youtubeId?: string;
  posterUrl: string;
  caption: string;
  hashtags: string[];
  soundTrackTitle: string;
  soundTrackArtist: string;
  soundTrackId?: string;
  likesCount: number;
  commentsCount: number;
  sharesCount: number;
  viewsCount: number;
  viewsLabel: string;
  recommendationReason: string;
  pairedCategory: 'dancehall' | 'comedy' | 'street' | 'island_vibe' | 'sound_system';
  rewardUsd: number;
  rewardXp: number;
  isUserUpload?: boolean;
}

export type TikTokShortItem = PulseReelItem;

export interface PulseReelComment {
  id: string;
  shortId: string;
  authorName: string;
  authorAvatarUrl?: string;
  text: string;
  likesCount: number;
  createdAt: string;
}

export type TikTokShortComment = PulseReelComment;

export type VocalAuditionStyle =
  | 'Hardcore Dancehall'
  | 'Singjay'
  | 'Trap Dancehall'
  | 'Conscious Reggae'
  | 'Rap / Melodic';

export type AuditionStatus =
  | 'Audition Received'
  | 'Under Review'
  | 'Shortlisted'
  | 'Confirmed on Riddim';

export interface ArtistAudition {
  id: string;
  slotNumber: number;
  artistName: string;
  stageName: string;
  contactPhone: string;
  location: string;
  vocalStyle: VocalAuditionStyle;
  trackTitle: string;
  demoUrl: string;
  pitchNotes?: string;
  status: AuditionStatus;
  votesCount: number;
  submittedBy: string;
  createdAt: any;
  updatedAt: any;
}

export type PulseShareTier = 'free' | 'spark' | 'party' | 'takeover';

export type PulseShareCategory =
  | 'Party & Event'
  | 'Music Drop'
  | 'Video Clip'
  | 'Island Shoutout'
  | 'Business & Promo';

export type PulseSharePaymentMethod =
  | 'free'
  | 'coins'
  | 'card'
  | 'reward_wallet'
  | 'web3_wallet';

export interface PulseShareItem {
  id: string;
  authorId: string;
  authorName: string;
  authorHandle: string;
  category: PulseShareCategory;
  title: string;
  content: string;
  mediaUrl: string;
  mediaType: 'none' | 'photo' | 'video';
  location: string;
  tier: PulseShareTier;
  paymentMethod: PulseSharePaymentMethod;
  amountUsd: number;
  coinsSpent: number;
  receiptId: string;
  cardMasked: string;
  pulseExpiresAtIso: string;
  likesCount: number;
  sharesCount: number;
  visibility: 'public';
  createdAt?: any;
  updatedAt?: any;
}

export type FreshAirRiddimGenre =
  | 'Hardcore Dancehall'
  | 'Trap Dancehall'
  | 'Sound Clash Dubplate'
  | 'One Drop Roots'
  | 'Bashment / Soca'
  | '808 Instrumental';

export interface ProducerAccessConfig {
  producerKey: 'djfreshair';
  producerName: string;
  authorizedEmail: string;
  updatedBy: string;
  updatedAt?: any;
}

export interface FreshAirRiddimUpload {
  id: string;
  producerName: string;
  title: string;
  genre: FreshAirRiddimGenre;
  bpm: number;
  musicalKey: string;
  mediaUrl: string;
  mediaKind: 'audio' | 'video';
  coverUrl: string;
  coverPosition?: 'top' | 'center' | 'bottom';
  coverFit?: 'cover' | 'contain';
  description: string;
  playsCount: number;
  createdByUid: string;
  visibility: 'public';
  isChunked?: boolean;
  chunkCount?: number;
  mediaMimeType?: string;
  mediaFileSize?: number;
  createdAt?: any;
  updatedAt?: any;
}

export type AnalyticsEventType =
  | 'page_view'
  | 'game_play'
  | 'track_play'
  | 'artist_view'
  | 'ad_action'
  | 'share_post';

export type AnalyticsDeviceType = 'desktop' | 'mobile' | 'tablet';

export interface UserAnalyticsEvent {
  id: string;
  sessionId: string;
  userId: string;
  actorLabel: string;
  eventType: AnalyticsEventType;
  targetId: string;
  targetLabel: string;
  deviceType: AnalyticsDeviceType;
  metricValue: number;
  visibility: 'public';
  createdAtMs: number;
  createdAt?: any;
}

export type FashionBrandCategory =
  | 'Amaze Commerce'
  | 'Bezzle Bezzle Ent'
  | 'Ben Sherman'
  | 'Original Penguin'
  | 'Global Top Brand'
  | 'Local Jamaican Streetwear'
  | 'Community Creator';

export interface FashionPiece {
  id: string;
  brandName: string;
  pieceTitle: string;
  category: FashionBrandCategory;
  priceUsd: number;
  imageUrl: string;
  creatorName: string;
  creatorHandle: string;
  description: string;
  shopUrl?: string;
  isUserSubmission?: boolean;
  visibility: 'public';
  createdAtMs: number;
  createdAt?: any;
}

export interface ViralVideoItem {
  id: string;
  title: string;
  creatorName: string;
  channelName: string;
  viewsCount: number;
  sharesCount: number;
  velocityLabel: string;
  durationLabel: string;
  videoUrl?: string;
  youtubeId?: string;
  posterUrl: string;
  category: 'TikTok Fraternity' | 'Master Commercial' | 'Dancehall & Reggae' | 'Kingston Street' | 'Neura AI';
  createdAtMs: number;
}

export type NewsCategory =
  | 'Breaking'
  | 'Dancehall · Squash & Chronic Law'
  | 'Jamaica & Diaspora'
  | 'Football & Reggae Boyz'
  | 'Track & Field'
  | 'Cricket'
  | 'Orize’n Global'
  | 'World & Markets';

export interface NewsArticle {
  id: string;
  title: string;
  source: string;
  category: NewsCategory;
  summary: string;
  content: string;
  imageUrl: string;
  publishedAtLabel: string;
  likesCount: number;
  sharesCount: number;
  youtubeId?: string;
  mp4Url?: string;
  externalUrl?: string;
  isAutopilotLive?: boolean;
  createdAtMs: number;
}
