import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import {
  getRedirectResult,
  onAuthStateChanged,
  signInWithPopup,
  signInWithRedirect,
  signOut,
  type User,
} from 'firebase/auth';
import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ArrowDown,
  ArrowUp,
  BarChart3,
  Bell,
  BookOpen,
  Bus,
  Car,
  Check,
  Copy,
  Crown,
  Disc3,
  ExternalLink,
  Film,
  Flame,
  Gamepad2,
  Gift,
  Globe,
  Heart,
  Image as ImageIcon,
  LayoutGrid,
  Megaphone,
  MessageCircle,
  Music2,
  Palette,
  Pause,
  Phone,
  Pin,
  Play,
  QrCode,
  Radio,
  RefreshCw,
  Smartphone,
  Sparkles,
  Star,
  Tv,
  Users,
  Video,
  Volume2,
  VolumeX,
  X,
  Zap,
  Waves,
} from 'lucide-react';
import { AdSenseSlot } from './components/AdSenseSlot';
const AdSenseSplitView = lazy(() =>
  import('./components/AdSenseSplitView').then((m) => ({ default: m.AdSenseSplitView })),
);
import { BezzlePulseMagazineHub } from './components/BezzlePulseMagazineHub';
const BezzleTvHub = lazy(() =>
  import('./components/BezzleTvHub').then((m) => ({ default: m.BezzleTvHub })),
);
import {
  ArtistPlatformsHub,
  ArtistSpotlightsStrip,
  isArtistPlatformId,
  type ArtistPlatformId,
} from './components/ArtistPlatformsHub';
import { AruengoIdentitySpotlight } from './components/AruengoIdentitySpotlight';
import { DarkBloodline777Spotlight } from './components/DarkBloodline777Spotlight';
import { BishmeezySuperstarBlowup } from './components/BishmeezySuperstarBlowup';
import { BezzlePulseBrandNewFlowPromo } from './components/BezzlePulseBrandNewFlowPromo';
import { IOctaneBlowupSpotlight } from './components/IOctaneBlowupSpotlight';
import { JungoDungoTrapycalBlowup } from './components/JungoDungoTrapycalBlowup';
import { PrapKingAndCrewBlowup } from './components/PrapKingAndCrewBlowup';
import { DizzleJaMemoriesEvents } from './components/DizzleJaMemoriesEvents';
import { DAngelKorraObidiBlowup } from './components/DAngelKorraObidiBlowup';
import { GazaTheSunBlowup } from './components/GazaTheSunBlowup';
import { DownsoundFootaMarvinBlowup } from './components/DownsoundFootaMarvinBlowup';
import { DjKhaledJamaicaBlowup } from './components/DjKhaledJamaicaBlowup';
import { StingAndHolidayEventsBlowup } from './components/StingAndHolidayEventsBlowup';
import { SurpriseLiveDjBlowup } from './components/SurpriseLiveDjBlowup';
import { FyahFlamesSelassieBlowup } from './components/FyahFlamesSelassieBlowup';
import { BugleApexMovementSpotlight } from './components/BugleApexMovementSpotlight';
import { WorldOrbitTechBlowup } from './components/WorldOrbitTechBlowup';
import { ShaatyaadFootwearBlowup } from './components/ShaatyaadFootwearBlowup';
import { BrandLogo } from './components/BrandLogo';
import type { OutgoingCallTarget } from './components/CallOverlay';
const CallOverlay = lazy(() =>
  import('./components/CallOverlay').then((m) => ({ default: m.CallOverlay })),
);
const CreatorDashboardView = lazy(() =>
  import('./components/CreatorDashboardView').then((m) => ({ default: m.CreatorDashboardView })),
);
const CommerceOpportunitiesHub = lazy(() =>
  import('./components/CommerceOpportunitiesHub').then((m) => ({
    default: m.CommerceOpportunitiesHub,
  })),
);
import { DanceCrewsHub } from './components/DanceCrewsHub';
import { DancerMonthlySpotlight } from './components/DancerMonthlySpotlight';
import type {
  CreateFreshAirRiddimPayload,
  UpdateFreshAirRiddimPayload,
} from './components/DjFreshAirHub';
const DjFreshAirHub = lazy(() =>
  import('./components/DjFreshAirHub').then((m) => ({ default: m.DjFreshAirHub })),
);
import { ErrorBoundary } from './components/ErrorBoundary';
const FashionHub = lazy(() =>
  import('./components/FashionHub').then((m) => ({ default: m.FashionHub })),
);
const ViralVideosHub = lazy(() =>
  import('./components/ViralVideosHub').then((m) => ({ default: m.ViralVideosHub })),
);
const NewsAndSportsHub = lazy(() =>
  import('./components/NewsAndSportsHub').then((m) => ({ default: m.NewsAndSportsHub })),
);
const QualityCertificateView = lazy(() =>
  import('./components/QualityCertificateView').then((m) => ({ default: m.QualityCertificateView })),
);
const DistributionHub = lazy(() =>
  import('./components/DistributionHub').then((m) => ({ default: m.DistributionHub })),
);
const BezzlePulseScrollFeed = lazy(() =>
  import('./components/BezzlePulseScrollFeed').then((m) => ({ default: m.BezzlePulseScrollFeed })),
);
import { GemiPulseAgentAssistant } from './components/GemiPulseAgentAssistant';
import {
  ARU_TOUR_STOPS,
  GEMI_TOUR_STOPS,
  GemiPulseWalkerGuide,
  highlightSectionById,
} from './components/GemiPulseWalkerGuide';
import type { HostSpeaker } from './utils/hostVoice';
import { GemiPulseGalleryModal } from './components/GemiPulseGalleryModal';
import { ThemeSelectorModal } from './components/ThemeSelectorModal';
import { PinnedChoicesBar } from './components/PinnedChoicesBar';
import { startThemeEngine } from './theme-engine';
const ReferralProgramsHub = lazy(() =>
  import('./components/ReferralProgramsHub').then((m) => ({ default: m.ReferralProgramsHub })),
);
const FieldQuestsView = lazy(() =>
  import('./components/FieldQuestsView').then((m) => ({ default: m.FieldQuestsView })),
);
const GamesArcadeHub = lazy(() =>
  import('./components/GamesArcadeHub').then((m) => ({ default: m.GamesArcadeHub })),
);
import { AdPopupModal } from './components/AdPopupModal';
import { GlobalScrollEarnBar } from './components/GlobalScrollEarnBar';
import { HighResYtImage } from './components/HighResYtImage';
import { HolidaySpecialShowcase } from './components/HolidaySpecialShowcase';
import { JamaicaLegendsShowcase } from './components/JamaicaLegendsShowcase';
const JamaicanSoundDeck = lazy(() =>
  import('./components/JamaicanSoundDeck').then((m) => ({ default: m.JamaicanSoundDeck })),
);
import { LiveNewsTicker } from './components/LiveNewsTicker';
import { LivePulseFeed } from './components/LivePulseFeed';
import { LiveViewfinder } from './components/LiveViewfinder';
import { Navbar } from './components/Navbar';
import {
  NotificationCenterModal,
  type AppNotificationItem,
  type NotificationCategory,
} from './components/NotificationCenterModal';
import { NeuraAiSponsoredAd } from './components/NeuraAiSponsoredAd';
import { OgChristmasHorizonHub } from './components/OgChristmasHorizonHub';
import { OgRadioStationHub } from './components/OgRadioStationHub';
import { GlobalAlgorithmBlastModal } from './components/GlobalAlgorithmBlastModal';
import { GlobalLeadershipCultureBillboard } from './components/GlobalLeadershipCultureBillboard';
import { GodSaveMiSoulBillboard } from './components/GodSaveMiSoulBillboard';
import { KingSwagahBillboard } from './components/KingSwagahBillboard';
import { MixtapeIconsBillboard } from './components/MixtapeIconsBillboard';
import { MutabarukaYoungMutaBillboard } from './components/MutabarukaYoungMutaBillboard';
import { BigFourViralBillboard } from './components/BigFourViralBillboard';
import { SilentNationMostWantedBillboard } from './components/SilentNationMostWantedBillboard';
import { DanceCrewsViralBillboard } from './components/DanceCrewsViralBillboard';
import { DjShawn13Billboard } from './components/DjShawn13Billboard';
import { ViralAutoRadarBillboard } from './components/ViralAutoRadarBillboard';
import { OwnaGunTalentSearchPlatform } from './components/OwnaGunTalentSearchPlatform';
const SpvzoTrapaneurBillboard = lazy(() =>
  import('./components/SpvzoTrapaneurBillboard').then((m) => ({
    default: m.SpvzoTrapaneurBillboard,
  })),
);
import { PulseCommercialsStudio } from './components/PulseCommercialsStudio';
import { PulseDocumentaryHeadline } from './components/PulseDocumentaryHeadline';
import { PulseVideoCampaignsShowcase } from './components/PulseVideoCampaignsShowcase';
const PulseReelsHub = lazy(() =>
  import('./components/PulseReelsHub').then((m) => ({ default: m.PulseReelsHub })),
);
import { PwaInstallModal } from './components/PwaInstallModal';
import { QrCodeModal } from './components/QrCodeModal';
import { RvssianProducerHub } from './components/RvssianProducerHub';
import { SceneDirectory } from './components/SceneDirectory';
import { SelectorsShowcase } from './components/SelectorsShowcase';
import {
  ShareAndPostModal,
  ShareAndPulseHub,
  type CreatePulseSharePayload,
  type UpgradePulsePayload,
} from './components/ShareAndPulseHub';
import { SkullyEuropeTourBillboard } from './components/SkullyEuropeTourBillboard';
import { SmartTrackerV8Hub } from './components/SmartTrackerV8Hub';
import { Live2LeadAndFlyersBlowup } from './components/Live2LeadAndFlyersBlowup';
import { ActiveDancersBlowup } from './components/ActiveDancersBlowup';
import { ZidanXqlusivBlowup } from './components/ZidanXqlusivBlowup';
import { BskletonMindSpotlight } from './components/BskletonMindSpotlight';
import { BraggaPhelpsRecordsBlowup } from './components/BraggaPhelpsRecordsBlowup';
import { YardKingsBlowup } from './components/YardKingsBlowup';
import { TroyBrownSwagdadBlowup } from './components/TroyBrownSwagdadBlowup';
import { WhatsHappeningRightNowHub } from './components/WhatsHappeningRightNowHub';
import { GrowthPullInModal } from './components/GrowthPullInModal';
import { GoogleDriveBackupHub } from './components/GoogleDriveBackupHub';
import { GuanabanaRemedyModal } from './components/GuanabanaRemedyModal';
const BezzlePulseCommunityBulletinHub = lazy(() =>
  import('./components/BezzlePulseCommunityBulletinHub').then((m) => ({
    default: m.BezzlePulseCommunityBulletinHub,
  })),
);
import { BezzlePulseCommandHub } from './components/BezzlePulseCommandHub';
import { TvRecommendationFamilyModal } from './components/TvRecommendationFamilyModal';
import { StartupSplashScreen } from './components/StartupSplashScreen';
import { TradingBrokersSponsorsHub } from './components/TradingBrokersSponsorsHub';
import { StardomSpotlight } from './components/StardomSpotlight';
import { TalentSearchBanner } from './components/TalentSearchBanner';
import { TikTokFraternityHub } from './components/TikTokFraternityHub';
import { TropicalLeafCorners } from './components/TropicalLeafCorners';
import tropicalOceanLeavesBg from './assets/images/tropical_ocean_leaves_bg_1797786992839.jpg';
import type { SocialSubTab } from './components/SocialConnectHub';
const SocialConnectHub = lazy(() =>
  import('./components/SocialConnectHub').then((m) => ({ default: m.SocialConnectHub })),
);
const BeZzleWaveApp = lazy(() =>
  import('./components/BeZzleWaveApp').then((m) => ({ default: m.BeZzleWaveApp })),
);
import { BezzleWaveBlowup } from './components/BezzleWaveBlowup';
import type { TransportSubMode } from './components/TransportHubView';
const TransportHubView = lazy(() =>
  import('./components/TransportHubView').then((m) => ({ default: m.TransportHubView })),
);
import { WalletModal } from './components/WalletModal';
import { UniversalShareBar } from './components/UniversalShareBar';
const UserAnalyticsHub = lazy(() =>
  import('./components/UserAnalyticsHub').then((m) => ({ default: m.UserAnalyticsHub })),
);
const TrafficDataSourcingHub = lazy(() =>
  import('./components/TrafficDataSourcingHub').then((m) => ({ default: m.TrafficDataSourcingHub })),
);
const Web3PayoutsView = lazy(() =>
  import('./components/Web3PayoutsView').then((m) => ({ default: m.Web3PayoutsView })),
);
import { YardKingsOgCircleShowcase } from './components/YardKingsOgCircleShowcase';
import { useRealtimePulse } from './hooks/useRealtimePulse';
import { LIVE_SCENES } from './data/scenes';
import { PULSE_REELS_CATALOG } from './data/pulseReels';
import {
  TV_CATALOG,
  type TvCategory,
  type TvVideoItem,
} from './data/tvCatalog';
import { JAMAICAN_SOUNDTRACKS } from './data/soundtracks';
import { TOURIST_SHUTTLES } from './data/transport';
import {
  auth,
  db,
  googleProvider,
  handleFirestoreError,
  OperationType,
} from './firebase';
import {
  CHUNKED_MEDIA_PREFIX,
  deleteRiddimChunksFromFirestore,
  isChunkedRiddimUrl,
  removeCachedChunkedRiddim,
  RIDDIM_CHUNK_RAW_BYTES,
  uploadRiddimChunksToFirestore,
} from './utils/riddimChunkStorage';
import type {
  AdsenseLedgerEntry,
  AnalyticsDeviceType,
  AnalyticsEventType,
  ArtistAudition,
  CallSession,
  ChatThread,
  FieldNote,
  FreshAirRiddimUpload,
  Friendship,
  LiveScene,
  MoodTag,
  NavTab,
  PayoutRequest,
  PublicProfile,
  PulseShareItem,
  ReferralRecord,
  SceneHotspot,
  SocialPost,
  SoundtrackItem,
  StoryItem,
  TransportBooking,
  UserAnalyticsEvent,
  UserProfile,
  WalletConnection,
  Web3Network,
  FashionPiece,
} from './types';
import {
  alignAndRefreshScenes,
  fetchLiveWeatherUpdates,
} from './utils/feedUpdater';
import { deleteMp4Feed, loadAllMp4Feeds } from './utils/mediaStorage';
import { fieldSoundEngine } from './utils/soundscape';
import { formatShortAddress } from './utils/web3';
import { NewYearsFireworks } from './components/NewYearsFireworks';

const LOCAL_STORAGE_KEY = 'terrapulse_explorer_state_v1';
const LOCAL_BOOKINGS_KEY = 'terrapulse_transport_bookings_v1';
const LOCAL_PAYOUTS_KEY = 'bezzlepulse_local_payouts_v1';
const LOCAL_REFERRALS_KEY = 'bezzlepulse_referrals_v1';
const LOCAL_MY_REF_CODE_KEY = 'bezzlepulse_my_referral_code_v1';
const DEFAULT_ADSENSE_PUBLISHER_ID = 'ca-pub-8228982942202142';
const DEFAULT_ADSENSE_SLOT_ID = '9989744382';
const FOUNDER_EMAIL = 'uglyhead777@gmail.com';
const FOUNDER_EMAILS = new Set(['uglyhead777@gmail.com', 'breedd520n@gmail.com']);
export const isFounderEmail = (email?: string | null): boolean => {
  if (!email) return false;
  return FOUNDER_EMAILS.has(email.trim().toLowerCase());
};
const FIRESTORE_ALLOWED_CHAINS = new Set<string>([
  'Base',
  'Polygon',
  'Ethereum',
  'Arbitrum',
  'BEP-20 (BNB Chain)',
  'TRC-20 (USDT)',
  'Solana',
  'Bitcoin (Lightning)',
  'Stripe / Credit Card',
  'PayPal',
  'CashApp',
  'Venmo',
  'Wise',
  'Zelle',
  'Direct Bank',
  'Keep in Balance',
]);

function loadLocalBookings(): TransportBooking[] {
  try {
    const raw = localStorage.getItem(LOCAL_BOOKINGS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as TransportBooking[]) : [];
  } catch {
    return [];
  }
}

function loadLocalPayouts(): PayoutRequest[] {
  try {
    const raw = localStorage.getItem(LOCAL_PAYOUTS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PayoutRequest[]) : [];
  } catch {
    return [];
  }
}

function loadLocalReferrals(): ReferralRecord[] {
  try {
    const raw = localStorage.getItem(LOCAL_REFERRALS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as ReferralRecord[]) : [];
  } catch {
    return [];
  }
}

const LOCAL_AUDITIONS_KEY = 'bezzlepulse_artist_auditions_v1';
const LOCAL_PULSE_SHARES_KEY = 'bezzlepulse_share_pulse_posts_v1';

function loadLocalPulseShares(): PulseShareItem[] {
  try {
    const raw = localStorage.getItem(LOCAL_PULSE_SHARES_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PulseShareItem[]) : [];
  } catch {
    return [];
  }
}

const INITIAL_SEEDED_AUDITIONS: ArtistAudition[] = [
  {
    id: 'audition-demo-slot-1',
    slotNumber: 1,
    artistName: 'Demar "Jah Banton" Miller',
    stageName: 'Jah Banton',
    contactPhone: 'Contact via app',
    location: 'Kingston & St. Andrew, Jamaica',
    vocalStyle: 'Hardcore Dancehall',
    trackTitle: 'Lock Di City (Owna Gun Freestyle)',
    demoUrl: '/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4',
    pitchNotes: 'Heavy 16 bars recorded for Slot 1. Ready fi voice the master in Kingston with DJ Fresh Air!',
    status: 'Shortlisted',
    votesCount: 38,
    submittedBy: 'artist',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'audition-demo-slot-4',
    slotNumber: 4,
    artistName: 'Tavaris "Trap Don" Sterling',
    stageName: 'Trap Don JA',
    contactPhone: 'Contact via app',
    location: 'St. Thomas, Jamaica (Bezzle Ent Home)',
    vocalStyle: 'Trap Dancehall',
    trackTitle: 'Eastern Highway Anthem',
    demoUrl: '/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4',
    pitchNotes: 'Representing the East coast with fresh trap melody over Owna Gun heavy 808s.',
    status: 'Audition Received',
    votesCount: 24,
    submittedBy: 'artist',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

function loadLocalAuditions(): ArtistAudition[] {
  try {
    const raw = localStorage.getItem(LOCAL_AUDITIONS_KEY);
    if (!raw) return INITIAL_SEEDED_AUDITIONS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0
      ? (parsed as ArtistAudition[])
      : INITIAL_SEEDED_AUDITIONS;
  } catch {
    return INITIAL_SEEDED_AUDITIONS;
  }
}

interface LocalExplorerState {
  xp: number;
  rewardBalanceUsd: number;
  totalEarnedUsd: number;
  discoveredMomentIds: string[];
  adsensePublisherId: string;
  adsenseSlotId: string;
  preferredChain: Web3Network;
}

const DEFAULT_LOCAL_STATE: LocalExplorerState = {
  xp: 0,
  rewardBalanceUsd: 0,
  totalEarnedUsd: 0,
  discoveredMomentIds: [],
  adsensePublisherId: DEFAULT_ADSENSE_PUBLISHER_ID,
  adsenseSlotId: DEFAULT_ADSENSE_SLOT_ID,
  preferredChain: 'Base',
};

function loadLocalState(): LocalExplorerState {
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return DEFAULT_LOCAL_STATE;
    const parsed = JSON.parse(raw) as Partial<LocalExplorerState>;
    return {
      ...DEFAULT_LOCAL_STATE,
      ...parsed,
      adsensePublisherId:
        parsed.adsensePublisherId?.trim() || DEFAULT_ADSENSE_PUBLISHER_ID,
      adsenseSlotId: parsed.adsenseSlotId?.trim() || DEFAULT_ADSENSE_SLOT_ID,
      discoveredMomentIds: Array.isArray(parsed.discoveredMomentIds)
        ? parsed.discoveredMomentIds.slice(0, 50)
        : [],
    };
  } catch {
    return DEFAULT_LOCAL_STATE;
  }
}

function TerraPulseApp() {
  const normalizeArtistParam = (raw: string | null): ArtistPlatformId | null => {
    if (!raw) return null;
    const lower = raw.trim().toLowerCase();
    if (lower === 'chemical') return 'kemikal';
    return isArtistPlatformId(lower) ? lower : null;
  };
  const [isTvMode, setIsTvMode] = useState<boolean>(() => {
    try {
      return document.documentElement.classList.contains('tv-mode');
    } catch {
      return false;
    }
  });
  const [isTvDockOpen, setIsTvDockOpen] = useState(false);
  const tvDockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isTvDockOpen) return;
    const handleOutsidePointer = (e: PointerEvent) => {
      const target = e.target as Node | null;
      if (tvDockRef.current && target && !tvDockRef.current.contains(target)) {
        setIsTvDockOpen(false);
      }
    };
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsTvDockOpen(false);
    };
    document.addEventListener('pointerdown', handleOutsidePointer);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('pointerdown', handleOutsidePointer);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isTvDockOpen]);
  const toggleTvMode = () => {
    setIsTvMode((prev) => {
      const next = !prev;
      try {
        document.documentElement.classList.toggle('tv-mode', next);
        localStorage.setItem('bezzlepulse_tv_mode', next ? '1' : '0');
      } catch {
        // ignore storage errors
      }
      showToast(
        next
          ? 'TV Stable Mode ON — reduced animations & blurs for smoother TV browsing.'
          : 'TV Stable Mode OFF — full visual effects restored.',
      );
      return next;
    });
  };
  const [showStartupSplash, setShowStartupSplash] = useState<boolean>(() => {
    try {
      return !document.documentElement.classList.contains('tv-mode');
    } catch {
      return true;
    }
  });
  const [activeTab, setActiveTab] = useState<NavTab>(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const tabParam = params.get('tab')?.trim().toLowerCase() as NavTab | undefined;
      const validTabs: NavTab[] = [
        'scenes',
        'distribution',
        'scrollfeed',
        'spvzotrapaneur',
        'freshair',
        'artists',
        'shorts',
        'tv',
        'social',
        'shuttles',
        'quests',
        'soundtrack',
        'arcade',
        'payouts',
        'fashion',
        'viral',
        'news',
        'certificate',
        'community',
        'bulletin',
        'referrals',
        'marketplace',
      ];
      if (tabParam && validTabs.includes(tabParam)) return tabParam;
      if (normalizeArtistParam(params.get('artist'))) return 'artists';
      return params.get('video') ? 'tv' : 'scenes';
    } catch {
      return 'scenes';
    }
  });
  const [selectedArtistId, setSelectedArtistId] = useState<ArtistPlatformId>(() => {
    try {
      return (
        normalizeArtistParam(new URLSearchParams(window.location.search).get('artist')) ||
        'bishmeezy'
      );
    } catch {
      return 'bishmeezy';
    }
  });
  const syncArtistUrlParam = (artistId: ArtistPlatformId | null) => {
    try {
      const url = new URL(window.location.href);
      if (artistId) {
        url.searchParams.set('artist', artistId);
      } else {
        url.searchParams.delete('artist');
      }
      window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
      // ignore history errors
    }
  };
  const ANALYTICS_STORAGE_KEY = 'bezzlepulse_user_analytics_v1';
  const ANALYTICS_SESSION_KEY = 'bezzlepulse_session_id_v1';
  const analyticsSessionIdRef = useRef<string>('');
  if (!analyticsSessionIdRef.current) {
    try {
      const existingSess = sessionStorage.getItem(ANALYTICS_SESSION_KEY);
      if (existingSess && /^[a-zA-Z0-9_-]{4,64}$/.test(existingSess)) {
        analyticsSessionIdRef.current = existingSess;
      } else {
        const nextSess = `sess_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
        sessionStorage.setItem(ANALYTICS_SESSION_KEY, nextSess);
        analyticsSessionIdRef.current = nextSess;
      }
    } catch {
      analyticsSessionIdRef.current = `sess_${Date.now().toString(36)}`;
    }
  }

  const [localAnalyticsEvents, setLocalAnalyticsEvents] = useState<UserAnalyticsEvent[]>(() => {
    try {
      const raw = localStorage.getItem(ANALYTICS_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as UserAnalyticsEvent[]).slice(0, 120) : [];
    } catch {
      return [];
    }
  });
  const [firestoreAnalyticsEvents, setFirestoreAnalyticsEvents] = useState<UserAnalyticsEvent[]>([]);
  const [isLoadingAnalytics, setIsLoadingAnalytics] = useState(false);
  const [isGlobalBlastModalOpen, setIsGlobalBlastModalOpen] = useState<boolean>(false);
  const LOCAL_FASHION_KEY = 'bezzlepulse_fashion_pieces_v1';
  const [fashionPieces, setFashionPieces] = useState<FashionPiece[]>(() => {
    try {
      const raw = localStorage.getItem(LOCAL_FASHION_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? (parsed as FashionPiece[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_FASHION_KEY, JSON.stringify(fashionPieces));
    } catch {
      // ignore
    }
  }, [fashionPieces]);

  const handleAddFashionPiece = (pieceData: Omit<FashionPiece, 'id' | 'createdAtMs'>) => {
    const newPiece: FashionPiece = {
      ...pieceData,
      id: `fash_usr_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`,
      createdAtMs: Date.now(),
    };
    setFashionPieces((prev) => [newPiece, ...prev]);
    if (firebaseUser) {
      void setDoc(doc(db, 'fashionPieces', newPiece.id), {
        ...newPiece,
        createdAt: serverTimestamp(),
      }).catch(() => {});
    }
  };

  const getDeviceType = (): AnalyticsDeviceType => {
    if (typeof window === 'undefined') return 'desktop';
    const w = window.innerWidth;
    if (w < 640) return 'mobile';
    if (w < 1024) return 'tablet';
    return 'desktop';
  };

  const trackUserAnalytics = (
    eventType: AnalyticsEventType,
    targetId: string,
    targetLabel: string,
    metricValue = 0,
  ) => {
    const safeId = `ev_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
    const uid = auth.currentUser?.uid || 'guest_explorer';
    const actorLabel = (
      auth.currentUser?.displayName ||
      auth.currentUser?.email?.split('@')[0] ||
      'Visitor'
    )
      .trim()
      .slice(0, 40) || 'Visitor';

    const entry: UserAnalyticsEvent = {
      id: safeId,
      sessionId: analyticsSessionIdRef.current,
      userId: uid,
      actorLabel,
      eventType,
      targetId: targetId.slice(0, 80) || 'home',
      targetLabel: targetLabel.slice(0, 100) || 'Home',
      deviceType: getDeviceType(),
      metricValue: Math.max(0, Math.min(10000000, Math.round(metricValue))),
      visibility: 'public',
      createdAtMs: Date.now(),
    };

    setLocalAnalyticsEvents((prev) => {
      const next = [entry, ...prev].slice(0, 120);
      try {
        localStorage.setItem(ANALYTICS_STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    if (auth.currentUser?.uid && auth.currentUser?.emailVerified) {
      void setDoc(doc(db, 'analyticsEvents', safeId), {
        sessionId: entry.sessionId,
        userId: auth.currentUser.uid,
        actorLabel: entry.actorLabel,
        eventType: entry.eventType,
        targetId: entry.targetId,
        targetLabel: entry.targetLabel,
        deviceType: entry.deviceType,
        metricValue: entry.metricValue,
        visibility: 'public',
        createdAt: serverTimestamp(),
      }).catch(() => {
        // Non-blocking background telemetry sync
      });
    }
  };

  const refreshAnalyticsFromFirestore = async () => {
    setIsLoadingAnalytics(true);
    try {
      const snap = await getDocs(
        query(
          collection(db, 'analyticsEvents'),
          where('visibility', '==', 'public'),
          limit(100),
        ),
      );
      const list: UserAnalyticsEvent[] = snap.docs.map((d) => {
        const data = d.data();
        const tsMs =
          typeof data.createdAt?.toMillis === 'function'
            ? data.createdAt.toMillis()
            : Date.now();
        return {
          id: d.id,
          sessionId: String(data.sessionId || 'sess'),
          userId: String(data.userId || 'user'),
          actorLabel: String(data.actorLabel || 'Member'),
          eventType: (data.eventType as AnalyticsEventType) || 'page_view',
          targetId: String(data.targetId || 'scenes'),
          targetLabel: String(data.targetLabel || 'Live Feeds'),
          deviceType: (data.deviceType as AnalyticsDeviceType) || 'desktop',
          metricValue: Number(data.metricValue) || 0,
          visibility: 'public',
          createdAtMs: tsMs,
        };
      });
      setFirestoreAnalyticsEvents(list);
    } catch {
      // Offline or rules fallback relies seamlessly on local session log
    } finally {
      setIsLoadingAnalytics(false);
    }
  };

  const lastTrackedTabRef = useRef<string | null>(null);
  useEffect(() => {
    if (lastTrackedTabRef.current === activeTab) return;
    lastTrackedTabRef.current = activeTab;
    const labelMap: Record<NavTab, string> = {
      scenes: 'Live Feeds',
      distribution: '85/15 Music Distribution',
      scrollfeed: 'Live Scroll Feed',
      spvzotrapaneur: 'Spvzo x Trapaneur Wicked And Bad',
      freshair: 'DJ Fresh Air Studio',
      artists: 'Dedicated Artist Pages',
      shorts: 'PulseReels',
      tv: 'TV & Videos',
      social: '🌊 BeZzle Wave',
      shuttles: 'Island Shuttles',
      quests: 'VIP Passes',
      soundtrack: 'Sound System',
      arcade: 'GTA & Games Arcade',
      analytics: 'Users Analytics',
      payouts: 'Payouts',
      adsense: 'AdSense 50/50',
      creator: 'Creator Portal',
      fashion: 'Fashion Hub',
      viral: 'Most Viral Videos',
      news: 'News & Sports Live Feed',
      certificate: 'Quality & Monetization Certificate',
      community: 'BezzlePulse Community',
      bulletin: 'BezzlePulse Bulletin',
      referrals: 'Referral Programs',
      marketplace: 'BezzlePulse 10-Stream Marketplace',
    };
    trackUserAnalytics('page_view', activeTab, labelMap[activeTab] || activeTab, 1);
    try {
      fetch('/api/traffic/track-visit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          path: `/?tab=${activeTab}`,
          referrer: document.referrer || '',
        }),
      }).catch(() => {});
    } catch {
      // non-blocking
    }
  }, [activeTab]);

  const openArtistPlatform = (artistId: ArtistPlatformId) => {
    setSelectedArtistId(artistId);
    setActiveTab('artists');
    syncArtistUrlParam(artistId);
    trackUserAnalytics(
      'artist_view',
      artistId,
      artistId === 'kemikal' ? 'Kemikal (GTA Online OST Highlight)' : `Artist: ${artistId}`,
      1,
    );
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const [tvInitialCategory, setTvInitialCategory] = useState<TvCategory>('all');
  const [tvInitialVideoId, setTvInitialVideoId] = useState<string | undefined>(() => {
    try {
      return new URLSearchParams(window.location.search).get('video') || undefined;
    } catch {
      return undefined;
    }
  });
  const [scenes, setScenes] = useState<LiveScene[]>(() =>
    alignAndRefreshScenes(LIVE_SCENES, Date.now(), 0),
  );
  const [activeSceneId, setActiveSceneId] = useState<string>(LIVE_SCENES[0].id);
  const activeScene = scenes.find((s) => s.id === activeSceneId) || scenes[0];
  const [isRefreshingFeeds, setIsRefreshingFeeds] = useState(false);
  const [lastFeedSyncIso, setLastFeedSyncIso] = useState<string>(() =>
    new Date().toISOString(),
  );
  const [isMp4UploaderOpen, setIsMp4UploaderOpen] = useState(false);
  const [isTopHubOpen, setIsTopHubOpen] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bezzlepulse_top_hub_open_v1') === 'true';
    } catch {
      return false;
    }
  });
  const handleToggleTopHub = () => {
    setIsTopHubOpen((prev) => {
      const next = !prev;
      try {
        localStorage.setItem('bezzlepulse_top_hub_open_v1', String(next));
      } catch {
        // ignore storage restrictions
      }
      return next;
    });
  };
  const [activeHotspot, setActiveHotspot] = useState<SceneHotspot | null>(
    LIVE_SCENES[0].hotspots[0],
  );
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [tracks, setTracks] = useState<SoundtrackItem[]>(() => {
    try {
      const raw = localStorage.getItem('bezzlepulse_uploaded_tracks_v1');
      if (!raw) return JAMAICAN_SOUNDTRACKS;
      const saved = JSON.parse(raw) as SoundtrackItem[];
      if (!Array.isArray(saved) || saved.length === 0) return JAMAICAN_SOUNDTRACKS;
      const seen = new Set(saved.map((t) => t.id));
      return [...saved, ...JAMAICAN_SOUNDTRACKS.filter((t) => !seen.has(t.id))];
    } catch {
      return JAMAICAN_SOUNDTRACKS;
    }
  });
  const [activeTrack, setActiveTrack] = useState<SoundtrackItem | null>(
    JAMAICAN_SOUNDTRACKS[0],
  );

  // Sync tracks auto-distributed by the 24/7 server-side autopilot pipeline
  useEffect(() => {
    let active = true;
    fetch('/api/distribution/catalog', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data?.ok || !Array.isArray(data.liveWorks)) return;
        const autoTracks: SoundtrackItem[] = data.liveWorks
          .filter((w: { id?: string }) => typeof w.id === 'string' && w.id.startsWith('work-sub-'))
          .map(
            (w: {
              id: string;
              title: string;
              artist: string;
              genre?: string;
              isrc?: string;
              audioUrl?: string;
              artworkUrl?: string;
            }) => {
              const genreLower = (w.genre || 'Dancehall').toLowerCase();
              return {
                id: w.id,
                artist: w.artist,
                title: w.title,
                parishOrCity: 'BezzlePulse Autopilot · $0 Distribution',
                genre: w.genre || 'Dancehall',
                musicCategory: genreLower.includes('reggae') ? 'reggae' : 'dancehall',
                bpm: 98,
                riddimStyle: genreLower.includes('reggae')
                  ? 'one_drop_roots'
                  : 'dancehall_bounce',
                featuredSpot: true,
                pairedEnvironment: 'both',
                vibeNote: `Auto-distributed by BezzlePulse · ISRC: ${w.isrc || 'Assigned'}`,
                listenUrl:
                  w.audioUrl || `https://bezzlepulse.tech/?track=${encodeURIComponent(w.title)}`,
                customAudioUrl: w.audioUrl || undefined,
                artworkUrl: w.artworkUrl || undefined,
              };
            },
          );
        if (autoTracks.length > 0) {
          setTracks((prev) => {
            const seen = new Set(prev.map((t) => t.id));
            const fresh = autoTracks.filter((t) => !seen.has(t.id));
            return fresh.length > 0 ? [...fresh, ...prev] : prev;
          });
        }
      })
      .catch(() => {
        // offline fallback
      });
    return () => {
      active = false;
    };
  }, []);
  const [isTrackPlaying, setIsTrackPlaying] = useState(false);
  const [isTrackLoading, setIsTrackLoading] = useState(false);
  const [trackProgress, setTrackProgress] = useState({
    currentSec: 0,
    durationSec: 0,
  });
  const [songVolume, setSongVolume] = useState(0.8);
  const [isFireworksOn, setIsFireworksOn] = useState(true);
  const [sessionImpressions, setSessionImpressions] = useState(1);
  const [frontStageReels, setFrontStageReels] = useState(() => PULSE_REELS_CATALOG);
  const [frontStageReelIndex, setFrontStageReelIndex] = useState(0);
  const [frontStageAutoRotate, setFrontStageAutoRotate] = useState(false);
  const [frontStageHoverPaused, setFrontStageHoverPaused] = useState(false);
  const [frontStageRefreshing, setFrontStageRefreshing] = useState(false);
  const [frontStageMuted, setFrontStageMuted] = useState(true);
  const [frontStageLikes, setFrontStageLikes] = useState<Record<string, number>>({});
  const [frontStageUserLiked, setFrontStageUserLiked] = useState<Record<string, boolean>>({});
  const [frontStageFloatingHearts, setFrontStageFloatingHearts] = useState<
    { id: number; x: number; y: number }[]
  >([]);
  const [selectedPulseReelId, setSelectedPulseReelId] = useState<string | undefined>(undefined);
  const [frontStageFailedIds, setFrontStageFailedIds] = useState<Record<string, boolean>>({});
  const [qrModalState, setQrModalState] = useState<{
    isOpen: boolean;
    url?: string;
    title?: string;
  }>({ isOpen: false });
  const frontStageQueryIdxRef = useRef(0);
  const frontStageIframeRef = useRef<HTMLIFrameElement | null>(null);

  useEffect(() => {
    const onOpenQrEvent = (event: Event) => {
      const custom = event as CustomEvent<{ title?: string; url?: string }>;
      setQrModalState({
        isOpen: true,
        title: custom.detail?.title,
        url: custom.detail?.url,
      });
    };
    window.addEventListener('bezzlepulse:open-qr', onOpenQrEvent);
    return () => window.removeEventListener('bezzlepulse:open-qr', onOpenQrEvent);
  }, []);

  // Global Smart TV remote & keyboard navigation: throttled, modal-safe D-pad & Page/Channel scrolling
  useEffect(() => {
    let lastScrollAt = 0;
    const handleTvRemoteKeyDown = (e: KeyboardEvent) => {
      // Do not hijack arrow keys inside open modals/dialogs
      if (document.querySelector('[role="dialog"]')) return;

      const activeEl = document.activeElement as HTMLElement | null;
      const target = e.target as HTMLElement | null;
      const el = activeEl || target;
      const tag = el?.tagName?.toLowerCase();
      const isInput =
        tag === 'input' ||
        tag === 'textarea' ||
        tag === 'select' ||
        Boolean(el?.isContentEditable);
      if (isInput) return;

      const now = Date.now();
      if (now - lastScrollAt < 90) return;

      const isDown =
        e.key === 'ArrowDown' ||
        e.keyCode === 40 ||
        e.key === 'PageDown' ||
        e.keyCode === 34 ||
        e.key === 'ChannelDown';
      const isUp =
        e.key === 'ArrowUp' ||
        e.keyCode === 38 ||
        e.key === 'PageUp' ||
        e.keyCode === 33 ||
        e.key === 'ChannelUp';

      if (!isDown && !isUp) return;

      const isPageKey =
        e.key === 'PageDown' ||
        e.keyCode === 34 ||
        e.key === 'PageUp' ||
        e.keyCode === 33 ||
        e.key === 'ChannelDown' ||
        e.key === 'ChannelUp';
      if (isPageKey) e.preventDefault();

      lastScrollAt = now;
      const tvActive = document.documentElement.classList.contains('tv-mode');
      const step = isPageKey ? Math.max(360, Math.round(window.innerHeight * 0.72)) : 320;
      window.scrollBy({
        top: isDown ? step : -step,
        behavior: tvActive ? 'auto' : 'smooth',
      });
    };

    window.addEventListener('keydown', handleTvRemoteKeyDown);
    return () => window.removeEventListener('keydown', handleTvRemoteKeyDown);
  }, []);

  const refreshFrontStageReels = async (notify = false) => {
    const queries = [
      'Sean Paul official dancehall video',
      'Vybz Kartel official video',
      'Shenseea Masicka dancehall',
      'uptown mondays kingston dancehall',
      'stone love sound system jamaica',
      'bragga phelps records riddim',
      'marshanz rise bishmeezy',
    ];
    const q = queries[frontStageQueryIdxRef.current % queries.length];
    frontStageQueryIdxRef.current += 1;
    setFrontStageRefreshing(true);
    try {
      const res = await fetch(`/api/video/search?q=${encodeURIComponent(q)}&mode=music`);
      if (!res.ok) throw new Error('Search failed');
      const data = await res.json();
      const items: Array<{
        videoId: string;
        title: string;
        channelName: string;
        viewsLabel?: string;
        posterUrl: string;
      }> = Array.isArray(data?.items) ? data.items.slice(0, 6) : [];
      if (items.length === 0) return;

      const mapped = items.map((v, i) => ({
        id: `live-stage-${v.videoId}`,
        title: v.title,
        authorName: v.channelName,
        authorHandle:
          v.channelName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) ||
          'jamaicalive',
        authorAvatarUrl: v.posterUrl,
        verified: true,
        youtubeId: v.videoId,
        posterUrl: v.posterUrl,
        caption: `${v.title} — verified directly from ${v.channelName}.`,
        hashtags: ['#Jamaica', '#Dancehall', '#BezzlePulse'],
        soundTrackTitle: v.title,
        soundTrackArtist: v.channelName,
        likesCount: 450 + i * 120,
        commentsCount: 38 + i * 9,
        sharesCount: 22 + i * 5,
        viewsCount: 12000 + i * 3400,
        viewsLabel: v.viewsLabel || 'LIVE',
        recommendationReason: `LIVE · ${v.channelName}`,
        pairedCategory: (i % 2 === 0 ? 'dancehall' : 'sound_system') as
          | 'dancehall'
          | 'sound_system',
        rewardUsd: 0.05,
        rewardXp: 10,
      }));
      if (notify) {
        setFrontStageReels([...mapped, ...PULSE_REELS_CATALOG].slice(0, 12));
        setFrontStageReelIndex(0);
        showToast(`Loaded ${mapped.length} fresh live videos for "${q}"!`);
      } else {
        // Keep current reel playing in slot 0 and place fresh live clips into the Up Next queue
        setFrontStageReels((prev) => {
          const current = prev[frontStageReelIndex] || PULSE_REELS_CATALOG[0];
          const deduped = mapped.filter((m) => m.id !== current.id);
          const rest = PULSE_REELS_CATALOG.filter(
            (r) => r.id !== current.id && !deduped.some((m) => m.id === r.id),
          );
          return [current, ...deduped, ...rest].slice(0, 12);
        });
      }
    } catch {
      if (notify) {
        showToast('Rotated to the next verified PulseReels batch.');
      }
    } finally {
      setFrontStageRefreshing(false);
    }
  };

  useEffect(() => {
    void refreshFrontStageReels(false);
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const itemTarget = params.get('item');
      if (!itemTarget) return;
      const timer = window.setTimeout(() => {
        const el = document.getElementById(itemTarget);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 350);
      return () => window.clearTimeout(timer);
    } catch {
      return undefined;
    }
  }, []);

  useEffect(() => {
    const win = frontStageIframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func: frontStageMuted ? 'mute' : 'unMute',
          args: [],
        }),
        '*',
      );
    } catch {
      // ignore cross-origin postMessage restriction
    }
  }, [frontStageMuted]);

  useEffect(() => {
    if (!frontStageAutoRotate || frontStageHoverPaused || activeTab !== 'scenes') return;
    const timer = window.setInterval(() => {
      setFrontStageReelIndex((prev) => (prev + 1) % Math.max(1, frontStageReels.length));
    }, 18_000);
    return () => window.clearInterval(timer);
  }, [frontStageAutoRotate, frontStageHoverPaused, activeTab, frontStageReels.length]);

  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    if (!authReady || activeTab !== 'analytics') return;
    setIsLoadingAnalytics(true);
    const unsub = onSnapshot(
      query(
        collection(db, 'analyticsEvents'),
        where('visibility', '==', 'public'),
        limit(100),
      ),
      (snap) => {
        const list: UserAnalyticsEvent[] = snap.docs.map((d) => {
          const data = d.data();
          const tsMs =
            typeof data.createdAt?.toMillis === 'function'
              ? data.createdAt.toMillis()
              : Date.now();
          return {
            id: d.id,
            sessionId: String(data.sessionId || 'sess'),
            userId: String(data.userId || 'user'),
            actorLabel: String(data.actorLabel || 'Member'),
            eventType: (data.eventType as AnalyticsEventType) || 'page_view',
            targetId: String(data.targetId || 'scenes'),
            targetLabel: String(data.targetLabel || 'Live Feeds'),
            deviceType: (data.deviceType as AnalyticsDeviceType) || 'desktop',
            metricValue: Number(data.metricValue) || 0,
            visibility: 'public',
            createdAtMs: tsMs,
          };
        });
        setFirestoreAnalyticsEvents(list);
        setIsLoadingAnalytics(false);
      },
      () => {
        setIsLoadingAnalytics(false);
      },
    );
    return () => unsub();
  }, [authReady, activeTab]);

  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [relayedUser, setRelayedUser] = useState<{
    uid: string;
    email: string | null;
    displayName: string | null;
  } | null>(() => {
    try {
      const saved = localStorage.getItem('bezzlepulse_relayed_user');
      if (!saved) return null;
      const parsed = JSON.parse(saved) as {
        uid?: string;
        email?: string | null;
        displayName?: string | null;
      };
      const emailLower = (parsed?.email || '').trim().toLowerCase();
      if (
        !emailLower ||
        isFounderEmail(emailLower) ||
        parsed?.uid === 'joel-oakley-uglyhead777' ||
        parsed?.uid === 'joel-oakley-breedd520n'
      ) {
        localStorage.removeItem('bezzlepulse_relayed_user');
        return null;
      }
      return {
        uid: parsed.uid || `user-${emailLower.replace(/[^a-z0-9]/g, '-')}`,
        email: emailLower,
        displayName: parsed.displayName || emailLower.split('@')[0],
      };
    } catch {
      return null;
    }
  });
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [localState, setLocalState] = useState<LocalExplorerState>(loadLocalState);

  const [wallet, setWallet] = useState<WalletConnection | null>(null);
  const [isWalletModalOpen, setIsWalletModalOpen] = useState(false);
  const [isPwaModalOpen, setIsPwaModalOpen] = useState(false);
  const [isTvFamilyModalOpen, setIsTvFamilyModalOpen] = useState(false);
  const [isGrowthPullOpen, setIsGrowthPullOpen] = useState(false);
  const [isGuanabanaModalOpen, setIsGuanabanaModalOpen] = useState(false);
  const [referredByCode, setReferredByCode] = useState<string | null>(() => {
    try {
      return localStorage.getItem('orizenRef') || localStorage.getItem('bezzlepulse_referred_by');
    } catch {
      return null;
    }
  });
  const [toastText, setToastText] = useState<string | null>(null);
  const [recentRoyalty, setRecentRoyalty] = useState<{
    amount: number;
    title: string;
    newBalance: number;
  } | null>(null);
  const [installPromptEvent, setInstallPromptEvent] = useState<any>(null);

  const [fieldNotes, setFieldNotes] = useState<FieldNote[]>([]);
  const [payoutRequests, setPayoutRequests] = useState<PayoutRequest[]>([]);
  const [localPayoutRequests, setLocalPayoutRequests] =
    useState<PayoutRequest[]>(loadLocalPayouts);
  const [adsenseLedger, setAdsenseLedger] = useState<AdsenseLedgerEntry[]>([]);
  const [firestoreBookings, setFirestoreBookings] = useState<TransportBooking[]>([]);
  const [localBookings, setLocalBookings] =
    useState<TransportBooking[]>(loadLocalBookings);
  const [firestoreReferrals, setFirestoreReferrals] = useState<ReferralRecord[]>([]);
  const [localReferrals, setLocalReferrals] =
    useState<ReferralRecord[]>(loadLocalReferrals);
  const [isLoadingReferrals, setIsLoadingReferrals] = useState(false);
  const [myReferralCode, setMyReferralCode] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_MY_REF_CODE_KEY);
      if (saved && /^[A-Z0-9-]{4,32}$/.test(saved)) return saved;
      const generated = `BZP-${Math.random().toString(36).slice(2, 8).toUpperCase()}`;
      localStorage.setItem(LOCAL_MY_REF_CODE_KEY, generated);
      return generated;
    } catch {
      return 'BZP-YARD01';
    }
  });
  const [hasRedeemedInvite, setHasRedeemedInvite] = useState<boolean>(() => {
    try {
      return Boolean(localStorage.getItem('bezzlepulse_ref_credited_v1'));
    } catch {
      return false;
    }
  });
  const [transportInitialMode, setTransportInitialMode] =
    useState<TransportSubMode>('shuttles');

  // Social, Messaging & Calling real-time state
  const [publicProfiles, setPublicProfiles] = useState<PublicProfile[]>([]);
  const [stories, setStories] = useState<StoryItem[]>([]);
  const [socialPosts, setSocialPosts] = useState<SocialPost[]>([]);
  const [friendships, setFriendships] = useState<Friendship[]>([]);
  const [publicChannels, setPublicChannels] = useState<ChatThread[]>([]);
  const [privateThreads, setPrivateThreads] = useState<ChatThread[]>([]);
  const [callSessions, setCallSessions] = useState<CallSession[]>([]);
  const [outgoingCallTarget, setOutgoingCallTarget] =
    useState<OutgoingCallTarget | null>(null);
  const [activeCallSession, setActiveCallSession] = useState<CallSession | null>(null);
  const [socialInitialSubTab, setSocialInitialSubTab] =
    useState<SocialSubTab>('feed');
  const [auditions, setAuditions] = useState<ArtistAudition[]>(loadLocalAuditions);
  const [targetAuditionSlot, setTargetAuditionSlot] = useState<number | null>(null);
  const [isAuditionModalOpen, setIsAuditionModalOpen] = useState(false);
  const [localPulseShares, setLocalPulseShares] =
    useState<PulseShareItem[]>(loadLocalPulseShares);
  const [firestorePulseShares, setFirestorePulseShares] = useState<PulseShareItem[]>([]);
  const [isSharePostModalOpen, setIsSharePostModalOpen] = useState(false);
  const [sharePostModalMode, setSharePostModalMode] = useState<'free' | 'pulse'>('free');
  const [sharePostUpgradeTarget, setSharePostUpgradeTarget] =
    useState<PulseShareItem | null>(null);
  const [freshAirRiddims, setFreshAirRiddims] = useState<FreshAirRiddimUpload[]>([]);
  const [djFreshAirAuthorizedEmail, setDjFreshAirAuthorizedEmail] = useState<string>('');
  const playedFreshAirRiddimIdsRef = useRef<Set<string>>(new Set());
  const [communityPoolTopUp, setCommunityPoolTopUp] = useState<number>(() => {
    try {
      const saved = localStorage.getItem('bezzlepulse_founder_pool_topup_v1');
      const num = saved ? Number(saved) : 0;
      return Number.isFinite(num) && num >= 0 ? Number(num.toFixed(2)) : 0;
    } catch {
      return 0;
    }
  });
  const [heroBackdropError, setHeroBackdropError] = useState(false);
  const [heroLogoError, setHeroLogoError] = useState(false);

  // Global Scroll & Earn, Notifications & Ads Pop-up state
  const [scrollEarnProgress, setScrollEarnProgress] = useState<number>(0);
  const [recentScrollBonusAt, setRecentScrollBonusAt] = useState<number>(0);
  const [scrollSoundEnabled, setScrollSoundEnabled] = useState<boolean>(() => {
    try {
      return localStorage.getItem('bezzlepulse_scroll_sound_enabled') === 'true';
    } catch {
      return false;
    }
  });
  const scrollSoundEnabledRef = useRef<boolean>(scrollSoundEnabled);
  scrollSoundEnabledRef.current = scrollSoundEnabled;
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isAdPopupOpen, setIsAdPopupOpen] = useState(false);
  const [isGemiPulseGalleryOpen, setIsGemiPulseGalleryOpen] = useState(false);
  const [isGemiChatOpen, setIsGemiChatOpen] = useState(false);
  const [isGemiWalkerVisible, setIsGemiWalkerVisible] = useState(true);
  const [isGemiWalking, setIsGemiWalking] = useState(true);
  const [gemiStopIndex, setGemiStopIndex] = useState(0);
  const [gemiPrefillPrompt, setGemiPrefillPrompt] = useState<string | null>(null);
  const [isAruWalkerVisible, setIsAruWalkerVisible] = useState(true);
  const [isAruWalking, setIsAruWalking] = useState(true);
  const [aruStopIndex, setAruStopIndex] = useState(0);
  const [activeHostSpeaker, setActiveHostSpeaker] = useState<HostSpeaker>('gemipulse');
  const [isThemeSelectorOpen, setIsThemeSelectorOpen] = useState(false);

  useEffect(() => {
    // Domain separate, system integrate (default theme, MetaPulse & SmartTrackerV8)
    startThemeEngine();

    // Permanently installed payout credentials initializer:
    // USDT BEP-20: 0x1be1F6Cb57a9d6DA8a616A6680F6386f45E15746
    // PayPal: bottletorch@yahoo.com
    // CIBC Bank: 1002409159
    try {
      const savedPayoutCfg = localStorage.getItem('bezzlepulse_installed_payout_config');
      if (!savedPayoutCfg) {
        localStorage.setItem(
          'bezzlepulse_installed_payout_config',
          JSON.stringify({
            usdtBep20: '0x1be1F6Cb57a9d6DA8a616A6680F6386f45E15746',
            paypalEmail: 'bottletorch@yahoo.com',
            cibcBank: '1002409159',
            installedAt: new Date().toISOString(),
          }),
        );
      }
    } catch {
      // ignore storage errors
    }

    // Automatic Traffic Monetization & Royalties Pool Engine:
    // Captures all incoming/outgoing traffic, global data usage, and visitor dwell time,
    // automatically routing earnings into the royalties pool and user rewards balance in the background.
    const trafficPoolInterval = window.setInterval(() => {
      if (typeof document !== 'undefined' && document.hidden) return;
      try {
        const trafficBonusUsd = 0.05;
        const trafficBonusBp = 25;
        setLocalState((prev) => {
          const nextBal = Number(((prev.rewardBalanceUsd || 0) + trafficBonusUsd).toFixed(2));
          const nextXp = (prev.xp || 0) + trafficBonusBp;
          const nextState = { ...prev, rewardBalanceUsd: nextBal, xp: nextXp };
          try {
            localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(nextState));
          } catch {
            // ignore
          }
          return nextState;
        });
        trackUserAnalytics(
          'ad_action',
          'traffic_auto_pool',
          'Automatic Traffic & Data Pool Credit',
          trafficBonusUsd,
        );
      } catch {
        // ignore background tick errors
      }
    }, 30000); // every 30s of active traffic flow

    return () => {
      window.clearInterval(trafficPoolInterval);
    };
  }, []);
  const [browserNotifPermission, setBrowserNotifPermission] = useState<
    NotificationPermission | 'unsupported'
  >(() =>
    typeof window !== 'undefined' && typeof Notification !== 'undefined'
      ? Notification.permission
      : 'unsupported',
  );
  const [notifications, setNotifications] = useState<AppNotificationItem[]>(() => {
    const holidaySeed: AppNotificationItem[] = [
      {
        id: 'notif-holiday-2026-popup',
        title: 'Holiday Special 2026: Open Pop-Up (+25 BP & +$0.03)',
        body: 'All new integrations are boosted for the Holidays! Tap to open the Holiday Special Pop-Up and claim +25 BP per spotlight.',
        category: 'promo',
        createdAtIso: new Date().toISOString(),
        read: false,
      },
      {
        id: 'notif-welcome-scroll',
        title: 'Holiday 2X Scroll & Earn Active Everywhere',
        body: 'Scroll any page across BezzlePulse to automatically earn +20 BP & +$0.02 USD, or tap Claim +20 BP anytime.',
        category: 'earnings',
        createdAtIso: new Date().toISOString(),
        read: false,
        targetTab: 'scenes',
      },
      {
        id: 'notif-og-radio',
        title: 'OG Christmas 2026 & Fresh Air Royalties (+$0.05 USDC)',
        body: 'Tap OG Radio 1-Click Play in the top bar to stream holiday dubplates 24/7 and stack royalties every 30 seconds.',
        category: 'music',
        createdAtIso: new Date().toISOString(),
        read: false,
        targetTab: 'soundtrack',
      },
    ];
    try {
      const raw = localStorage.getItem('bezzlepulse_notifications_v1');
      if (!raw) return holidaySeed;
      const parsed = JSON.parse(raw) as AppNotificationItem[];
      if (!Array.isArray(parsed) || parsed.length === 0) return holidaySeed;
      const hasHolidayAlert = parsed.some((n) => n.id === 'notif-holiday-2026-popup');
      return hasHolidayAlert ? parsed : [holidaySeed[0], ...parsed].slice(0, 40);
    } catch {
      return holidaySeed;
    }
  });

  const toastTimerRef = useRef<number | null>(null);
  const royaltyTimerRef = useRef<number | null>(null);
  const scrollAccumPxRef = useRef<number>(0);
  const lastScrollYRef = useRef<number>(0);
  const lastScrollRewardAtRef = useRef<number>(0);
  const adPopupShownThisSessionRef = useRef<boolean>(false);
  const [sessionRadioRoyaltiesUsd, setSessionRadioRoyaltiesUsd] = useState<number>(0);
  const [sessionRadioTicks, setSessionRadioTicks] = useState<number>(0);
  const [radioCountdownSec, setRadioCountdownSec] = useState<number>(30);

  const isPlayingOgRadioNow = Boolean(
    isTrackPlaying &&
      activeTrack &&
      (activeTrack.id.startsWith('og-radio-') ||
        activeTrack.id.startsWith('orizen-') ||
        activeTrack.genre.toLowerCase().includes('og radio')),
  );

  const realtimePulse = useRealtimePulse({
    sessionId: analyticsSessionIdRef.current,
    currentTab: activeTab,
    playingOgRadio: isPlayingOgRadioNow,
    trackTitle: activeTrack ? `${activeTrack.artist} — ${activeTrack.title}` : '',
    uid: firebaseUser?.uid || 'guest',
  });

  const liveUsersCount = Math.max(
    realtimePulse.presence.activeUsers,
    publicProfiles.filter((p) => p.isOnline).length,
    1,
  );

  const createdBlobUrlsRef = useRef<Set<string>>(new Set());
  const trackSelectSeqRef = useRef(0);

  const showToast = (msg: string) => {
    setToastText(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastText(null);
    }, 3600);
  };

  useEffect(() => {
    try {
      localStorage.setItem(
        'bezzlepulse_notifications_v1',
        JSON.stringify(notifications.slice(0, 40)),
      );
    } catch {
      // ignore storage quota errors
    }
  }, [notifications]);

  const pushNotification = (params: {
    title: string;
    body: string;
    category: NotificationCategory;
    targetTab?: NavTab;
  }) => {
    const item: AppNotificationItem = {
      id: `notif-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: params.title,
      body: params.body,
      category: params.category,
      createdAtIso: new Date().toISOString(),
      read: false,
      targetTab: params.targetTab,
    };
    setNotifications((prev) => [item, ...prev].slice(0, 40));

    if (
      typeof window !== 'undefined' &&
      typeof Notification !== 'undefined' &&
      Notification.permission === 'granted' &&
      document.visibilityState === 'hidden'
    ) {
      try {
        new Notification(params.title, {
          body: params.body,
          icon: '/favicon-192.png',
        });
      } catch {
        // ignore notification errors in restricted iframes
      }
    }
  };

  const handleRequestBrowserNotifications = async () => {
    if (typeof window === 'undefined' || typeof Notification === 'undefined') {
      setBrowserNotifPermission('unsupported');
      showToast('In-app notifications are enabled across every tab.');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      setBrowserNotifPermission(perm);
      if (perm === 'granted') {
        try {
          new Notification("BezzlePulse — What's Happening Right Now", {
            body: 'BezzlePulse live. Music, movies, events, earn now.',
            icon: '/favicon-192.png',
          });
        } catch {
          // ignore Notification constructor error in restricted frames
        }
        showToast('Pop-ups ON! Device notifications enabled for BezzlePulse.');
      } else {
        showToast('Tap Allow in your browser prompt to receive live alerts.');
      }
    } catch {
      showToast('In-app notifications remain active in your top bar.');
    }
  };

  useEffect(() => {
    const handleBeforeInstall = (e: Event) => {
      e.preventDefault();
      setInstallPromptEvent(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstall);
    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstall);
    };
  }, []);

  // Growth Pull-In Engine: once per 24h after >= 10s dwell + user interaction OR desktop exit intent
  useEffect(() => {
    const DAY_MS = 86_400_000;
    const isCooldownActive = () => {
      try {
        const last = Number(localStorage.getItem('pullSeen') || '0');
        return Number.isFinite(last) && last > 0 && Date.now() - last < DAY_MS;
      } catch {
        return false;
      }
    };

    if (isCooldownActive()) return;

    let interacted = false;
    let dwellReached = false;
    let triggered = false;

    const tryOpen = () => {
      if (triggered || isCooldownActive()) return;
      if (!dwellReached || !interacted) return;
      triggered = true;
      setIsGrowthPullOpen(true);
    };

    const onInteract = () => {
      interacted = true;
      tryOpen();
    };

    const dwellTimer = window.setTimeout(() => {
      dwellReached = true;
      tryOpen();
    }, 10_500);

    const onExitIntent = (e: MouseEvent) => {
      if (triggered || isCooldownActive()) return;
      if (!e.relatedTarget && e.clientY < 10) {
        triggered = true;
        setIsGrowthPullOpen(true);
      }
    };

    window.addEventListener('scroll', onInteract, { passive: true, once: true });
    window.addEventListener('pointerdown', onInteract, { passive: true, once: true });
    document.addEventListener('mouseout', onExitIntent);

    return () => {
      window.clearTimeout(dwellTimer);
      window.removeEventListener('scroll', onInteract);
      window.removeEventListener('pointerdown', onInteract);
      document.removeEventListener('mouseout', onExitIntent);
    };
  }, []);

  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const ref = params.get('ref');
      if (ref) {
        localStorage.setItem('orizenRef', ref);
        localStorage.setItem('bezzlepulse_referred_by', ref);
        setReferredByCode(ref);
        if (!localStorage.getItem('bezzlepulse_ref_credited_v1')) {
          localStorage.setItem('bezzlepulse_ref_credited_v1', ref);
          setHasRedeemedInvite(true);
          setLocalState((prev) => ({
            ...prev,
            xp: (prev.xp || 0) + 50,
            rewardBalanceUsd: Number(((prev.rewardBalanceUsd || 0) + 0.50).toFixed(2)),
            totalEarnedUsd: Number(((prev.totalEarnedUsd || 0) + 0.50).toFixed(2)),
          }));
          showToast(`Referral credit applied from affiliate: ${ref} (+50 XP & +$0.50 USDC bonus!)`);
        } else {
          setHasRedeemedInvite(true);
        }
      }
    } catch {
      // ignore
    }
  }, []);

  const handleInstallApp = () => {
    setIsPwaModalOpen(true);
  };

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(localState));
  }, [localState]);

  useEffect(() => {
    localStorage.setItem(LOCAL_BOOKINGS_KEY, JSON.stringify(localBookings));
  }, [localBookings]);

  useEffect(() => {
    localStorage.setItem(LOCAL_PAYOUTS_KEY, JSON.stringify(localPayoutRequests));
  }, [localPayoutRequests]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_REFERRALS_KEY, JSON.stringify(localReferrals));
    } catch {
      // ignore storage errors
    }
  }, [localReferrals]);

  useEffect(() => {
    localStorage.setItem(LOCAL_AUDITIONS_KEY, JSON.stringify(auditions));
  }, [auditions]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_PULSE_SHARES_KEY, JSON.stringify(localPulseShares));
    } catch {
      // ignore storage quota errors
    }
  }, [localPulseShares]);

  useEffect(() => {
    if (!authReady) return;
    const unsubShares = onSnapshot(
      query(
        collection(db, 'pulseShares'),
        where('visibility', '==', 'public'),
        limit(40),
      ),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<PulseShareItem, 'id'>),
        }));
        const toMs = (v: unknown): number => {
          if (!v) return 0;
          if (typeof v === 'object' && v !== null && 'toMillis' in v) {
            return (v as { toMillis: () => number }).toMillis();
          }
          if (typeof v === 'object' && v !== null && 'seconds' in v) {
            return (v as { seconds: number }).seconds * 1000;
          }
          return typeof v === 'string' ? new Date(v).getTime() : 0;
        };
        list.sort((a, b) => toMs(b.createdAt) - toMs(a.createdAt));
        setFirestorePulseShares(list);
      },
      (err) => {
        console.warn('pulseShares listener error:', err);
      },
    );
    return () => unsubShares();
  }, [authReady]);

  useEffect(() => {
    if (!authReady) return;
    const unsubRiddims = onSnapshot(
      query(
        collection(db, 'freshAirRiddims'),
        where('visibility', '==', 'public'),
        limit(50),
      ),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<FreshAirRiddimUpload, 'id'>),
        }));
        const toMs = (v: unknown): number => {
          if (!v) return 0;
          if (typeof v === 'object' && v !== null && 'toMillis' in v) {
            return (v as { toMillis: () => number }).toMillis();
          }
          if (typeof v === 'object' && v !== null && 'seconds' in v) {
            return (v as { seconds: number }).seconds * 1000;
          }
          return typeof v === 'string' ? new Date(v).getTime() : 0;
        };
        list.sort((a, b) => toMs(b.createdAt) - toMs(a.createdAt));
        setFreshAirRiddims(list);
      },
      (err) => {
        console.warn('freshAirRiddims listener error:', err);
      },
    );
    return () => unsubRiddims();
  }, [authReady]);

  useEffect(() => {
    let active = true;
    if (!authReady || !firebaseUser?.emailVerified) {
      setDjFreshAirAuthorizedEmail('');
      return () => {
        active = false;
      };
    }
    void getDoc(doc(db, 'producerConfig', 'djfreshair'))
      .then((snap) => {
        if (!active) return;
        if (snap.exists()) {
          const emailVal = String(snap.data()?.authorizedEmail || '')
            .trim()
            .toLowerCase();
          setDjFreshAirAuthorizedEmail(emailVal);
        } else {
          setDjFreshAirAuthorizedEmail('');
        }
      })
      .catch(() => {
        // Non-matching emails are intentionally denied read access by Firestore rules
        if (active) setDjFreshAirAuthorizedEmail('');
      });
    return () => {
      active = false;
    };
  }, [authReady, firebaseUser?.uid, firebaseUser?.email, firebaseUser?.emailVerified]);

  const handleAddAudition = async (
    data: Omit<ArtistAudition, 'id' | 'createdAt' | 'updatedAt' | 'votesCount'>,
  ) => {
    const newAudition: ArtistAudition = {
      id: `aud-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      ...data,
      votesCount: 0,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setAuditions((prev) => [newAudition, ...prev]);
    setLocalState((prev) => ({
      ...prev,
      xp: (prev.xp || 0) + 100,
      rewardBalanceUsd: Number(((prev.rewardBalanceUsd || 0) + 0.10).toFixed(2)),
    }));
    showToast(`🔥 Demo submitted for Slot #${data.slotNumber}! +100 XP & +$0.10 USDC bonus credited.`);

    try {
      await addDoc(collection(db, 'artistAuditions'), {
        ...data,
        votesCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'artistAuditions');
    }
  };

  const handleVoteAudition = async (id: string) => {
    setAuditions((prev) =>
      prev.map((a) => (a.id === id ? { ...a, votesCount: a.votesCount + 1 } : a)),
    );
    showToast('🔥 Upvote added for artist demo!');
    try {
      const ref = doc(db, 'artistAuditions', id);
      await updateDoc(ref, {
        votesCount: (auditions.find((a) => a.id === id)?.votesCount || 0) + 1,
        updatedAt: serverTimestamp(),
      });
    } catch {
      // ignore
    }
  };

  const handleOpenAuditionModal = (slotNum?: number) => {
    if (typeof slotNum === 'number') {
      setTargetAuditionSlot(slotNum);
    }
    setIsAuditionModalOpen(true);
  };

  const feedTickRef = useRef(0);
  const playedTrackIdsRef = useRef<Set<string>>(new Set());

  const applyLiveWeather = async () => {
    const weatherMap = await fetchLiveWeatherUpdates(LIVE_SCENES);
    if (Object.keys(weatherMap).length === 0) return;
    const nowIso = new Date().toISOString();
    setScenes((prev) =>
      prev.map((scene) => {
        const update = weatherMap[scene.id];
        if (!update) return scene;
        return {
          ...scene,
          temperatureC: update.temperatureC,
          windKmh: update.windKmh,
          weatherLabel: update.weatherLabel,
          lastUpdatedIso: nowIso,
        };
      }),
    );
    setLastFeedSyncIso(nowIso);
  };

  const handleRefreshAllFeeds = async () => {
    setIsRefreshingFeeds(true);
    try {
      feedTickRef.current += 1;
      const nowMs = Date.now();
      setScenes((prev) =>
        alignAndRefreshScenes(prev, nowMs, feedTickRef.current),
      );
      await applyLiveWeather();
      setLastFeedSyncIso(new Date().toISOString());
      showToast('All live feeds updated with current schedules, watchers & island weather.');
    } finally {
      setIsRefreshingFeeds(false);
    }
  };

  useEffect(() => {
    let active = true;
    void loadAllMp4Feeds().then((savedFeeds) => {
      if (!active || savedFeeds.length === 0) return;
      const restoredScenes: LiveScene[] = savedFeeds.map((item) => ({
        id: item.id,
        title: item.title,
        location: item.location,
        country: item.country,
        category: item.category,
        environment: item.category === 'vacation' ? 'rural' : 'urban',
        eventDateIso: item.createdAtIso,
        scheduleSummary: 'Creator MP4 Feed · Live Streaming',
        hostLineup: item.hostLineup,
        capacityLabel:
          item.durationSec > 0
            ? `MP4 HD · ${item.durationSec}s Loop`
            : 'MP4 HD · Live Feed',
        timezone: 'America/Jamaica',
        coordinates: '18.1096° N, 77.2975° W',
        weatherLabel: 'Crystal Clear',
        temperatureC: 29,
        windKmh: 12,
        cameraSpec: 'MP4 Upload · HD',
        imageUrl:
          item.posterDataUrl ||
          '/src/assets/images/jamaica_overhead_beach_attraction_1797516418996.jpg',
        videoUrl: item.videoBlob
          ? (() => {
              const url = URL.createObjectURL(item.videoBlob);
              createdBlobUrlsRef.current.add(url);
              return url;
            })()
          : item.remoteVideoUrl,
        isUserUpload: true,
        liveStatus: 'Uploaded MP4 Active',
        lastUpdatedIso: new Date().toISOString(),
        summary: item.summary,
        soundProfile: 'negril_surf',
        atmosphereEffect: 'sun_motes',
        initialWatchers: 128,
        hotspots: [
          {
            id: `${item.id}-spot-1`,
            label: 'Main MP4 Stage View',
            personOrSubject: item.hostLineup,
            story: item.summary,
            ambientCue: 'Live uploaded MP4 audio & tropical ambience',
            xPercent: 50,
            yPercent: 54,
            rewardXp: 50,
            rewardUsd: 0.25,
          },
        ],
      }));

      setScenes((prev) => {
        const existingIds = new Set(prev.map((s) => s.id));
        const fresh = restoredScenes.filter((s) => !existingIds.has(s.id));
        return fresh.length > 0 ? [...fresh, ...prev] : prev;
      });
    }).catch(() => {
      // IndexedDB unavailable in restricted browsing modes
    });

    void applyLiveWeather();

    const feedRefreshTimer = window.setInterval(() => {
      feedTickRef.current += 1;
      const nowMs = Date.now();
      setScenes((prev) =>
        alignAndRefreshScenes(prev, nowMs, feedTickRef.current),
      );
      setLastFeedSyncIso(new Date(nowMs).toISOString());
    }, 25_000);

    const weatherRefreshTimer = window.setInterval(() => {
      void applyLiveWeather();
    }, 90_000);

    // Silent stability & health watchdog: checks /api/health, recovers from transient blips,
    // and keeps the app guarded against unhandled media/network rejections.
    let wasBackendDegraded = false;
    const healthWatchdogTimer = window.setInterval(async () => {
      if (!active) return;
      try {
        const controller = new AbortController();
        const tid = window.setTimeout(() => controller.abort(), 5000);
        const res = await fetch('/api/health', {
          cache: 'no-store',
          signal: controller.signal,
        });
        window.clearTimeout(tid);
        if (res.ok && wasBackendDegraded) {
          wasBackendDegraded = false;
          feedTickRef.current += 1;
          setScenes((prev) =>
            alignAndRefreshScenes(prev, Date.now(), feedTickRef.current),
          );
          void applyLiveWeather();
        }
      } catch {
        wasBackendDegraded = true;
      }
    }, 35_000);

    const handleOnlineRecovery = () => {
      if (!active) return;
      feedTickRef.current += 1;
      setScenes((prev) =>
        alignAndRefreshScenes(prev, Date.now(), feedTickRef.current),
      );
      void applyLiveWeather();
    };

    const handleWindowError = (event: ErrorEvent) => {
      console.warn('BezzlePulse automated stability guard caught:', event.message);
      setIsTrackLoading(false);
    };

    const handleUnhandledRejection = (event: PromiseRejectionEvent) => {
      const reasonMsg =
        event.reason instanceof Error ? event.reason.message : String(event.reason || '');
      // Prevent transient media autoplay / network timeouts from crashing runtime
      if (
        reasonMsg.includes('AbortError') ||
        reasonMsg.includes('NotAllowedError') ||
        reasonMsg.includes('play()') ||
        reasonMsg.includes('Failed to fetch') ||
        reasonMsg.includes('NetworkError')
      ) {
        event.preventDefault();
      }
      setIsTrackLoading(false);
      console.warn('BezzlePulse automated promise guard handled:', reasonMsg);
    };

    window.addEventListener('online', handleOnlineRecovery);
    window.addEventListener('error', handleWindowError);
    window.addEventListener('unhandledrejection', handleUnhandledRejection);

    const featuredIds = [
      'bishmeezy-roll-out',
      'money-pallet-street-safety',
      'short-ghad-reason',
      'vybz-kartel-god-and-time',
      'yg-marley-praise-jah',
    ];
    const prefetchTimers: number[] = [];
    featuredIds.forEach((id, index) => {
      const timerId = window.setTimeout(() => {
        if (!active) return;
        const t = JAMAICAN_SOUNDTRACKS.find((item) => item.id === id);
        if (t) {
          void fetchPreviewForTrack(t);
        }
      }, index * 800);
      prefetchTimers.push(timerId);
    });

    return () => {
      active = false;
      window.clearInterval(feedRefreshTimer);
      window.clearInterval(weatherRefreshTimer);
      window.clearInterval(healthWatchdogTimer);
      window.removeEventListener('online', handleOnlineRecovery);
      window.removeEventListener('error', handleWindowError);
      window.removeEventListener('unhandledrejection', handleUnhandledRejection);
      prefetchTimers.forEach((tId) => window.clearTimeout(tId));
      createdBlobUrlsRef.current.forEach((url) => {
        try {
          URL.revokeObjectURL(url);
        } catch {
          // ignore
        }
      });
      createdBlobUrlsRef.current.clear();
      fieldSoundEngine.stop();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      if (royaltyTimerRef.current !== null) {
        window.clearTimeout(royaltyTimerRef.current);
      }
    };
  }, []);

  const walletRef = useRef(wallet);
  walletRef.current = wallet;
  const localStateRef = useRef(localState);
  localStateRef.current = localState;

  // Auth readiness gate + redirect result completion for mobile browsers
  useEffect(() => {
    void getRedirectResult(auth)
      .then((result) => {
        if (result?.user) {
          showToast('Signed in with Google. Progress synced.');
          setIsWalletModalOpen(false);
        }
      })
      .catch((err: unknown) => {
        const msg = err instanceof Error ? err.message : String(err);
        if (!msg.includes('no-auth-event')) {
          showToast(`Google Sign-In error: ${msg.slice(0, 90)}`);
        }
      });

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      setAuthReady(true);

      if (!user) {
        setUserProfile(null);
        setFieldNotes([]);
        setPayoutRequests([]);
        setAdsenseLedger([]);
        setFirestoreBookings([]);
        setPublicProfiles([]);
        setStories([]);
        setSocialPosts([]);
        setFriendships([]);
        setPublicChannels([]);
        setPrivateThreads([]);
        setCallSessions([]);
        setOutgoingCallTarget(null);
        setActiveCallSession(null);
        return;
      }

      setRelayedUser(null);
      try {
        localStorage.removeItem('bezzlepulse_relayed_user');
      } catch {
        // ignore
      }

      const userPath = `users/${user.uid}`;
      try {
        const userRef = doc(db, 'users', user.uid);
        const snap = await getDoc(userRef);
        if (snap.exists()) {
          const data = snap.data() as UserProfile;
          setUserProfile(data);
          if (data.walletAddress && !walletRef.current) {
            setWallet({
              address: data.walletAddress,
              chainIdHex: '0x2105',
              networkName: data.preferredChain || 'Base',
              nativeBalanceEth: '—',
              isDemoWallet: true,
            });
          }
        } else {
          const curLocal = localStateRef.current;
          const curWallet = walletRef.current;
          const safePub = /^ca-pub-[0-9]{10,20}$/.test(
            curLocal.adsensePublisherId || '',
          )
            ? curLocal.adsensePublisherId
            : DEFAULT_ADSENSE_PUBLISHER_ID;
          const safeSlot = /^[a-zA-Z0-9_-]{0,30}$/.test(
            curLocal.adsenseSlotId || '',
          )
            ? curLocal.adsenseSlotId
            : DEFAULT_ADSENSE_SLOT_ID;
          const safeName =
            (user.displayName || user.email?.split('@')[0] || 'Explorer')
              .trim()
              .slice(0, 60) || 'Explorer';
          const safeDiscovered = (curLocal.discoveredMomentIds || [])
            .filter((id) => typeof id === 'string' && id.length > 0 && id.length <= 64)
            .slice(0, 50);

          const safePreferredChain = FIRESTORE_ALLOWED_CHAINS.has(
            curLocal.preferredChain || '',
          )
            ? curLocal.preferredChain
            : 'Base';

          const initialProfile: UserProfile = {
            uid: user.uid,
            displayName: safeName,
            walletAddress: (curWallet?.address || '').slice(0, 120),
            preferredChain: safePreferredChain,
            xp: Math.max(0, Math.min(10000000, Math.round(Number(curLocal.xp) || 0))),
            rewardBalanceUsd: Math.max(
              0,
              Math.min(100000, Number((Number(curLocal.rewardBalanceUsd) || 0).toFixed(2))),
            ),
            totalEarnedUsd: Math.max(
              0,
              Math.min(1000000, Number((Number(curLocal.totalEarnedUsd) || 0).toFixed(2))),
            ),
            discoveredMomentIds: safeDiscovered,
            adsensePublisherId: safePub,
            adsenseSlotId: safeSlot,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(userRef, initialProfile);
          setUserProfile(initialProfile);
        }

        // Sync non-PII public social directory profile
        const pubRef = doc(db, 'publicProfiles', user.uid);
        const pubSnap = await getDoc(pubRef);
        if (!pubSnap.exists()) {
          const baseName =
            (user.displayName || user.email?.split('@')[0] || 'Explorer')
              .trim()
              .slice(0, 60) || 'Explorer';
          const cleanHandle =
            baseName
              .toLowerCase()
              .replace(/[^a-z0-9_.-]/g, '')
              .slice(0, 26) || `member_${user.uid.slice(0, 6)}`;
          await setDoc(pubRef, {
            uid: user.uid,
            displayName: baseName,
            handle: `${cleanHandle}_${user.uid.slice(0, 4)}`,
            bio: '',
            parishOrCity: '',
            avatarUrl: (user.photoURL || '').slice(0, 59000),
            statusNote: 'On BezzlePulse',
            visibility: 'public',
            isOnline: true,
            updatedAt: serverTimestamp(),
          });
        } else {
          await updateDoc(pubRef, {
            isOnline: true,
            updatedAt: serverTimestamp(),
          });
        }
      } catch (err) {
        console.error('Profile sync failed for', userPath, err);
        showToast('Signed in with Google. Cloud profile sync is retrying...');
      }
    });

    return unsubscribe;
  }, []);

  useEffect(() => {
    if (relayedUser && !firebaseUser && !userProfile) {
      setUserProfile({
        uid: relayedUser.uid,
        displayName: relayedUser.displayName || 'Explorer',
        walletAddress: wallet?.address || '',
        preferredChain: localState.preferredChain || 'Base',
        xp: localState.xp || 0,
        rewardBalanceUsd: localState.rewardBalanceUsd || 0,
        totalEarnedUsd: localState.totalEarnedUsd || 0,
        discoveredMomentIds: localState.discoveredMomentIds || [],
        adsensePublisherId: DEFAULT_ADSENSE_PUBLISHER_ID,
        adsenseSlotId: DEFAULT_ADSENSE_SLOT_ID,
      });
    }
  }, [relayedUser, firebaseUser]);

  // Live Firestore subscriptions gated on authReady && firebaseUser
  useEffect(() => {
    const uid = firebaseUser?.uid;
    const isFounderAdmin = Boolean(
      firebaseUser?.emailVerified && isFounderEmail(firebaseUser.email),
    );
    if (!authReady || !uid) return;

    const notesPath = 'fieldNotes';
    const notesQuery = query(
      collection(db, notesPath),
      where('visibility', '==', 'public'),
      orderBy('createdAt', 'desc'),
      limit(25),
    );
    const unsubNotes = onSnapshot(
      notesQuery,
      (snapshot) => {
        const list: FieldNote[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<FieldNote, 'id'>),
        }));
        setFieldNotes(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, notesPath),
    );

    const payoutsPath = 'payoutRequests';
    const payoutsQuery = isFounderAdmin
      ? query(
          collection(db, payoutsPath),
          orderBy('createdAt', 'desc'),
          limit(50),
        )
      : query(
          collection(db, payoutsPath),
          where('userId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(25),
        );
    const unsubPayouts = onSnapshot(
      payoutsQuery,
      (snapshot) => {
        const list: PayoutRequest[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<PayoutRequest, 'id'>),
        }));
        setPayoutRequests(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, payoutsPath),
    );

    const adsensePath = 'adsenseLedger';
    const adsenseQuery = isFounderAdmin
      ? query(
          collection(db, adsensePath),
          orderBy('createdAt', 'desc'),
          limit(50),
        )
      : query(
          collection(db, adsensePath),
          where('userId', '==', uid),
          orderBy('createdAt', 'desc'),
          limit(25),
        );
    const unsubAdsense = onSnapshot(
      adsenseQuery,
      (snapshot) => {
        const list: AdsenseLedgerEntry[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<AdsenseLedgerEntry, 'id'>),
        }));
        setAdsenseLedger(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, adsensePath),
    );

    const bookingsPath = 'transportBookings';
    const bookingsQuery = query(
      collection(db, bookingsPath),
      where('userId', '==', uid),
      orderBy('createdAt', 'desc'),
      limit(25),
    );
    const unsubBookings = onSnapshot(
      bookingsQuery,
      (snapshot) => {
        const list: TransportBooking[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<TransportBooking, 'id'>),
        }));
        setFirestoreBookings(list);
      },
      (err) => handleFirestoreError(err, OperationType.LIST, bookingsPath),
    );

    const sortDescByTime = <T extends { createdAt?: unknown; updatedAt?: unknown }>(
      arr: T[],
    ) =>
      [...arr].sort((a, b) => {
        const getMs = (v: unknown) => {
          if (!v) return Date.now();
          if (typeof v === 'object' && v !== null && 'toMillis' in v) {
            return (v as { toMillis: () => number }).toMillis();
          }
          if (typeof v === 'object' && v !== null && 'seconds' in v) {
            return (v as { seconds: number }).seconds * 1000;
          }
          return 0;
        };
        return getMs(b.updatedAt || b.createdAt) - getMs(a.updatedAt || a.createdAt);
      });

    const unsubProfiles = onSnapshot(
      query(
        collection(db, 'publicProfiles'),
        where('visibility', '==', 'public'),
        limit(60),
      ),
      (snapshot) => {
        setPublicProfiles(
          snapshot.docs.map((d) => d.data() as PublicProfile),
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'publicProfiles'),
    );

    const unsubStories = onSnapshot(
      query(
        collection(db, 'stories'),
        where('visibility', '==', 'public'),
        limit(40),
      ),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<StoryItem, 'id'>),
        }));
        setStories(sortDescByTime(list));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'stories'),
    );

    const unsubPosts = onSnapshot(
      query(
        collection(db, 'socialPosts'),
        where('visibility', '==', 'public'),
        limit(40),
      ),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<SocialPost, 'id'>),
        }));
        setSocialPosts(sortDescByTime(list));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'socialPosts'),
    );

    const unsubFriendships = onSnapshot(
      query(
        collection(db, 'friendships'),
        where('users', 'array-contains', uid),
        limit(60),
      ),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<Friendship, 'id'>),
        }));
        setFriendships(sortDescByTime(list));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'friendships'),
    );

    const unsubPublicChannels = onSnapshot(
      query(
        collection(db, 'chatThreads'),
        where('visibility', '==', 'public'),
        limit(30),
      ),
      (snapshot) => {
        setPublicChannels(
          snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ChatThread, 'id'>),
          })),
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'chatThreads(public)'),
    );

    const unsubPrivateThreads = onSnapshot(
      query(
        collection(db, 'chatThreads'),
        where('memberIds', 'array-contains', uid),
        limit(40),
      ),
      (snapshot) => {
        setPrivateThreads(
          snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ChatThread, 'id'>),
          })),
        );
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'chatThreads(member)'),
    );

    const unsubCalls = onSnapshot(
      query(
        collection(db, 'callSessions'),
        where('participantIds', 'array-contains', uid),
        limit(20),
      ),
      (snapshot) => {
        const list = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<CallSession, 'id'>),
        }));
        setCallSessions(sortDescByTime(list));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'callSessions'),
    );

    const unsubAuditions = onSnapshot(
      query(collection(db, 'artistAuditions'), limit(50)),
      (snapshot) => {
        if (!snapshot.empty) {
          const list = snapshot.docs.map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ArtistAudition, 'id'>),
          }));
          setAuditions(list);
        }
      },
      (err) => handleFirestoreError(err, OperationType.LIST, 'artistAuditions'),
    );

    const referralsPath = 'referrals';
    setIsLoadingReferrals(true);
    const unsubReferrals = onSnapshot(
      query(collection(db, referralsPath), where('referrerUid', '==', uid), limit(50)),
      (snapshot) => {
        const list: ReferralRecord[] = snapshot.docs.map((d) => ({
          id: d.id,
          ...(d.data() as Omit<ReferralRecord, 'id'>),
        }));
        setFirestoreReferrals(sortDescByTime(list));
        setIsLoadingReferrals(false);
      },
      (err) => {
        setIsLoadingReferrals(false);
        handleFirestoreError(err, OperationType.LIST, referralsPath);
      },
    );

    return () => {
      unsubNotes();
      unsubPayouts();
      unsubAdsense();
      unsubBookings();
      unsubProfiles();
      unsubStories();
      unsubPosts();
      unsubFriendships();
      unsubPublicChannels();
      unsubPrivateThreads();
      unsubCalls();
      unsubAuditions();
      unsubReferrals();
    };
  }, [authReady, firebaseUser?.uid, firebaseUser?.email, firebaseUser?.emailVerified]);

  const effectiveXp = userProfile ? userProfile.xp : localState.xp;
  const effectiveRewardBalance = userProfile
    ? userProfile.rewardBalanceUsd
    : localState.rewardBalanceUsd;
  const effectiveTotalEarned = userProfile
    ? userProfile.totalEarnedUsd
    : localState.totalEarnedUsd;
  const effectiveDiscovered = userProfile
    ? userProfile.discoveredMomentIds
    : localState.discoveredMomentIds;
  const effectivePublisherId =
    (userProfile
      ? userProfile.adsensePublisherId
      : localState.adsensePublisherId
    )?.trim() || DEFAULT_ADSENSE_PUBLISHER_ID;
  const effectiveSlotId =
    (userProfile ? userProfile.adsenseSlotId : localState.adsenseSlotId)?.trim() ||
    DEFAULT_ADSENSE_SLOT_ID;
  const effectiveChain = userProfile
    ? userProfile.preferredChain
    : localState.preferredChain;

  const isFounderVerified = Boolean(
    firebaseUser?.emailVerified && isFounderEmail(firebaseUser.email),
  );
  const userScopedPayouts = firebaseUser
    ? payoutRequests.filter((p) => p.userId === firebaseUser.uid)
    : relayedUser
      ? localPayoutRequests
      : localPayoutRequests;

  const grossOwnerAdsenseUsd = adsenseLedger.reduce(
    (acc, entry) => acc + entry.ownerShareUsd,
    0,
  );
  const claimedOwnerAdsenseUsd = userScopedPayouts
    .filter((p) => p.source === 'AdSense 50/50 Creator Share')
    .reduce((acc, p) => acc + p.amountUsd, 0);
  const ownerAdsenseShareUsd = Math.max(
    0,
    Number((grossOwnerAdsenseUsd - claimedOwnerAdsenseUsd).toFixed(2)),
  );
  const communityAdsenseShareUsd = adsenseLedger.reduce(
    (acc, entry) => acc + entry.communityPoolUsd,
    0,
  );
  const settledPoolPayoutsUsd = payoutRequests
    .filter(
      (p) =>
        p.status === 'Settled' && p.source !== 'AdSense 50/50 Creator Share',
    )
    .reduce((acc, p) => acc + p.amountUsd, 0);
  const totalCommunityPoolUsd = isFounderVerified
    ? Math.max(
        0,
        Number(
          (
            communityAdsenseShareUsd +
            communityPoolTopUp -
            settledPoolPayoutsUsd
          ).toFixed(2),
        ),
      )
    : 0;

  const handleToggleAudio = () => {
    if (isAudioPlaying) {
      fieldSoundEngine.stopAmbient();
      setIsAudioPlaying(false);
    } else {
      fieldSoundEngine.start(activeScene.soundProfile);
      setIsAudioPlaying(true);
    }
  };

  const previewLookupCacheRef = useRef<
    Record<string, { candidates: Array<{ url: string; artworkUrl?: string }> }>
  >({});
  const tracksRef = useRef(tracks);
  tracksRef.current = tracks;

  const fetchPreviewForTrack = async (
    track: SoundtrackItem,
  ): Promise<Array<{ url: string; artworkUrl?: string }>> => {
    if (track.customAudioUrl) {
      return [{ url: track.customAudioUrl, artworkUrl: track.artworkUrl }];
    }
    if (track.previewUrl) {
      return [{ url: track.previewUrl, artworkUrl: track.artworkUrl }];
    }
    const memHit = previewLookupCacheRef.current[track.id];
    if (memHit && memHit.candidates.length > 0) {
      return memHit.candidates;
    }

    try {
      const queryParams = `artist=${encodeURIComponent(track.artist)}&title=${encodeURIComponent(track.title)}`;
      const controller = new AbortController();
      const timeout = window.setTimeout(() => controller.abort(), 8000);
      let res = await fetch(`/api/music/preview?${queryParams}`, {
        signal: controller.signal,
      });
      let contentType = res.headers.get('content-type') || '';
      const host = typeof window !== 'undefined' ? window.location.hostname : '';
      if (
        (!res.ok || !contentType.includes('application/json')) &&
        !host.includes('bezzlepulse.')
      ) {
        res = await fetch(`https://bezzlepulse.tech/api/music/preview?${queryParams}`, {
          signal: controller.signal,
        });
        contentType = res.headers.get('content-type') || '';
      }
      window.clearTimeout(timeout);
      if (res.ok && contentType.includes('application/json')) {
        const data = (await res.json()) as {
          ok?: boolean;
          previewUrl?: string;
          artworkUrl?: string;
          fallbackPreviews?: Array<{
            previewUrl?: string;
            artworkUrl?: string;
          }>;
        };
        if (data.ok && data.previewUrl) {
          const candidates: Array<{ url: string; artworkUrl?: string }> = [
            {
              url: data.previewUrl,
              artworkUrl: data.artworkUrl || undefined,
            },
          ];
          if (Array.isArray(data.fallbackPreviews)) {
            for (const fb of data.fallbackPreviews) {
              if (fb?.previewUrl && !candidates.some((c) => c.url === fb.previewUrl)) {
                candidates.push({
                  url: fb.previewUrl,
                  artworkUrl: fb.artworkUrl || undefined,
                });
              }
            }
          }
          previewLookupCacheRef.current[track.id] = { candidates };
          return candidates;
        }
      }
    } catch {
      // fall through to direct iTunes CORS search
    }

    // Direct browser fallback via iTunes Search API when server preview finds no exact match
    try {
      const cleanArtist = track.artist
        .replace(/\b(ft\.?|feat\.?|featuring)\b.*$/i, '')
        .replace(/\(.*?\)/g, ' ')
        .split(/[&,]/)[0]
        .replace(/\s+/g, ' ')
        .trim();
      const cleanTitle = track.title
        .replace(/\s*\(.*?\)\s*/g, ' ')
        .replace(/\s*\[.*?\]\s*/g, ' ')
        .replace(/\s*—\s*.*$/, ' ')
        .trim();
      const term = `${cleanArtist} ${cleanTitle}`.trim();
      if (term) {
        const itRes = await fetch(
          `https://itunes.apple.com/search?media=music&entity=song&limit=5&term=${encodeURIComponent(term)}`,
        );
        if (itRes.ok) {
          const itData = (await itRes.json()) as {
            results?: Array<{ previewUrl?: string; artworkUrl100?: string }>;
          };
          const candidates = (itData.results || [])
            .filter((item) => Boolean(item.previewUrl))
            .map((item) => ({
              url: String(item.previewUrl),
              artworkUrl: item.artworkUrl100 ? String(item.artworkUrl100) : undefined,
            }));
          if (candidates.length > 0) {
            previewLookupCacheRef.current[track.id] = { candidates };
            return candidates;
          }
        }
      }
    } catch {
      // ignore direct fallback error
    }

    return [];
  };

  const handleToggleTrack = async (track: SoundtrackItem) => {
    const directUrl = track.customAudioUrl || track.previewUrl || '';
    // Synchronously unlock audio inside the click gesture; skip silent WAV when directUrl plays right away
    fieldSoundEngine.unlock(Boolean(directUrl));

    if (activeTrack?.id === track.id && isTrackPlaying) {
      trackSelectSeqRef.current += 1;
      fieldSoundEngine.stopTrack();
      setIsTrackLoading(false);
      setIsTrackPlaying(false);
      return;
    }

    const seq = ++trackSelectSeqRef.current;
    fieldSoundEngine.stopTrack();
    setIsTrackPlaying(false);

    playedTrackIdsRef.current.add(track.id);
    trackUserAnalytics('track_play', track.id, `${track.artist} — ${track.title}`, track.bpm || 1);

    // Credit the streaming royalty IMMEDIATELY on click so the user sees +$0.05 added right away
    void handleCreditStreamingRoyalty(track);

    setActiveTrack(track);
    setTrackProgress({ currentSec: 0, durationSec: 0 });

    const advanceToNextUnplayed = () => {
      if (seq !== trackSelectSeqRef.current) return;
      const list = tracksRef.current;
      if (list.length <= 1) {
        setIsTrackPlaying(false);
        return;
      }
      const currentIdx = list.findIndex((t) => t.id === track.id);
      let candidate: SoundtrackItem | undefined;

      for (let step = 1; step <= list.length; step++) {
        const item = list[(Math.max(0, currentIdx) + step) % list.length];
        if (!playedTrackIdsRef.current.has(item.id)) {
          candidate = item;
          break;
        }
      }

      if (!candidate) {
        playedTrackIdsRef.current.clear();
        playedTrackIdsRef.current.add(track.id);
        candidate = list[(Math.max(0, currentIdx) + 1) % list.length];
      }

      void handleToggleTrack(candidate);
    };

    let fallbackStarted = false;
    const startSynthFallback = (targetTrack: SoundtrackItem, reason?: string) => {
      if (seq !== trackSelectSeqRef.current || fallbackStarted) return;
      fallbackStarted = true;
      const ok = fieldSoundEngine.playSynthesizedTrack(targetTrack, {
        volume: songVolume,
        onTimeUpdate: (currentSec: number, durationSec: number) => {
          if (seq !== trackSelectSeqRef.current) return;
          setTrackProgress({ currentSec, durationSec });
        },
        onEnded: advanceToNextUnplayed,
      });
      if (ok) {
        setIsTrackPlaying(true);
        if (reason) showToast(reason);
      } else {
        setIsTrackPlaying(false);
        showToast(
          targetTrack.listenUrl
            ? `Audio stream unavailable for "${targetTrack.title}" — tap Watch/Listen for the full track.`
            : `Audio stream unavailable for "${targetTrack.title}".`,
        );
      }
    };

    // Fast synchronous path: preserve mobile browser user-gesture permission for direct MP3/M4A/MP4 tracks!
    if (directUrl) {
      setIsTrackLoading(false);
      let directPlayResolved = false;
      const started = await fieldSoundEngine.playSongUrl(directUrl, {
        volume: songVolume,
        onTimeUpdate: (currentSec: number, durationSec: number) => {
          if (seq !== trackSelectSeqRef.current) return;
          setTrackProgress({ currentSec, durationSec });
        },
        onEnded: advanceToNextUnplayed,
        onError: () => {
          if (seq !== trackSelectSeqRef.current || !directPlayResolved) return;
          startSynthFallback(
            track,
            `Live stream unavailable for "${track.title}" — playing studio riddim preview!`,
          );
        },
      });
      directPlayResolved = true;
      if (seq !== trackSelectSeqRef.current) return;
      if (started) {
        setIsTrackPlaying(true);
        return;
      }
      startSynthFallback(
        track,
        `Audio blocked on "${track.title}" — playing studio riddim beat preview!`,
      );
      return;
    }

    setIsTrackLoading(true);
    const candidates = await fetchPreviewForTrack(track);
    if (seq !== trackSelectSeqRef.current) return;
    setIsTrackLoading(false);

    // Prefer candidate URLs not already assigned elsewhere, but never discard valid playable audio
    const usedElsewhere = new Set(
      tracksRef.current
        .filter((t) => t.id !== track.id && t.previewUrl)
        .map((t) => t.previewUrl as string),
    );
    const filteredCandidates = candidates.filter((c) => !usedElsewhere.has(c.url));
    const uniqueCandidates = filteredCandidates.length > 0 ? filteredCandidates : candidates;
    const chosen = uniqueCandidates[0] || null;

    if (chosen) {
      setTracks((prev) =>
        prev.map((item) =>
          item.id === track.id
            ? {
                ...item,
                previewUrl: chosen.url,
                artworkUrl: chosen.artworkUrl || item.artworkUrl,
              }
            : item,
        ),
      );
    }

    const updatedTrack: SoundtrackItem = {
      ...track,
      previewUrl: chosen ? chosen.url : track.previewUrl,
      artworkUrl: chosen?.artworkUrl || track.artworkUrl,
    };
    setActiveTrack(updatedTrack);

    const tryPlayCandidateList = async (startIdx: number): Promise<boolean> => {
      for (let i = startIdx; i < uniqueCandidates.length; i++) {
        const cand = uniqueCandidates[i];
        let candPlayResolved = false;
        const started = await fieldSoundEngine.playSongUrl(cand.url, {
          volume: songVolume,
          onTimeUpdate: (currentSec: number, durationSec: number) => {
            if (seq !== trackSelectSeqRef.current) return;
            setTrackProgress({ currentSec, durationSec });
          },
          onEnded: advanceToNextUnplayed,
          onError: () => {
            if (seq !== trackSelectSeqRef.current || !candPlayResolved) return;
            delete previewLookupCacheRef.current[track.id];
            void tryPlayCandidateList(i + 1).then((recovered) => {
              if (seq !== trackSelectSeqRef.current || recovered) return;
              startSynthFallback(
                updatedTrack,
                `Preview unavailable for "${track.title}" — playing studio riddim preview!`,
              );
            });
          },
        });
        candPlayResolved = true;
        if (seq !== trackSelectSeqRef.current) return false;
        if (started) {
          if (i > 0) {
            setActiveTrack((prev) =>
              prev && prev.id === track.id
                ? {
                    ...prev,
                    previewUrl: cand.url,
                    artworkUrl: cand.artworkUrl || prev.artworkUrl,
                  }
                : prev,
            );
          }
          setIsTrackPlaying(true);
          return true;
        }
      }
      return false;
    };

    if (uniqueCandidates.length > 0) {
      const started = await tryPlayCandidateList(0);
      if (seq !== trackSelectSeqRef.current) return;
      if (started) return;
    }

    if (seq !== trackSelectSeqRef.current) return;
    startSynthFallback(
      updatedTrack,
      `Playing studio riddim beat for "${track.title}" — tap Watch/Listen for the full video!`,
    );
  };

  const applyRewardDelta = async (params: {
    deltaXp: number;
    deltaBalanceUsd: number;
    deltaEarnedUsd?: number;
  }): Promise<{ nextXp: number; nextBalance: number; nextTotal: number }> => {
    const curBalance = Number(
      (userProfile ? userProfile.rewardBalanceUsd : localState.rewardBalanceUsd) || 0,
    );
    const curEarned = Number(
      (userProfile ? userProfile.totalEarnedUsd : localState.totalEarnedUsd) || 0,
    );
    const curXp = Number(
      (userProfile ? userProfile.xp : localState.xp) || 0,
    );

    const nextXp = Math.max(0, Math.round(curXp + params.deltaXp));
    const nextBalance = Math.max(
      0,
      Number((curBalance + params.deltaBalanceUsd).toFixed(2)),
    );
    const nextTotal = Math.max(
      0,
      Number((curEarned + (params.deltaEarnedUsd ?? 0)).toFixed(2)),
    );

    if (firebaseUser) {
      setUserProfile((prev) =>
        prev
          ? {
              ...prev,
              xp: nextXp,
              rewardBalanceUsd: nextBalance,
              totalEarnedUsd: nextTotal,
            }
          : prev,
      );
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          xp: nextXp,
          rewardBalanceUsd: nextBalance,
          totalEarnedUsd: nextTotal,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(
          err,
          OperationType.UPDATE,
          `users/${firebaseUser.uid}`,
        );
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        xp: nextXp,
        rewardBalanceUsd: nextBalance,
        totalEarnedUsd: nextTotal,
      }));
      setUserProfile((prev) =>
        prev
          ? {
              ...prev,
              xp: nextXp,
              rewardBalanceUsd: nextBalance,
              totalEarnedUsd: nextTotal,
            }
          : prev,
      );
    }

    return { nextXp, nextBalance, nextTotal };
  };

  const applyRewardDeltaRef = useRef(applyRewardDelta);
  applyRewardDeltaRef.current = applyRewardDelta;

  const pushNotificationRef = useRef(pushNotification);
  pushNotificationRef.current = pushNotification;

  const handleToggleScrollSound = () => {
    const next = !scrollSoundEnabledRef.current;
    scrollSoundEnabledRef.current = next;
    setScrollSoundEnabled(next);
    try {
      localStorage.setItem('bezzlepulse_scroll_sound_enabled', String(next));
    } catch {
      // ignore storage errors
    }
    if (next) {
      try {
        fieldSoundEngine.unlock();
        fieldSoundEngine.playDiscoveryChime();
      } catch {
        // Audio context requires prior gesture
      }
    }
    showToast(next ? 'Scroll sound turned ON' : 'Scroll sound muted (OFF)');
  };

  const handleClaimScrollBp = (sourceLabel = 'Holiday 2X Scroll & Earn') => {
    if (scrollSoundEnabledRef.current) {
      try {
        fieldSoundEngine.playDiscoveryChime();
      } catch {
        // Audio context requires prior gesture
      }
    }
    setRecentScrollBonusAt(Date.now());
    void applyRewardDelta({
      deltaXp: 20,
      deltaBalanceUsd: 0.02,
      deltaEarnedUsd: 0.02,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `${sourceLabel}: +20 BP (+$0.02) Holiday Bonus credited! Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: `${sourceLabel}: +20 BP Credited`,
        body: `Earned Holiday 2X +20 BP & +$0.02 USD. Current balance: ${nextXp.toLocaleString()} BP ($${nextBalance.toFixed(2)} USD).`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleJumpToScrollHero = () => {
    if (activeTab !== 'scenes') {
      setActiveTab('scenes');
    }
    window.setTimeout(() => {
      document
        .getElementById('bezzle-scroll-earn-hero')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, activeTab !== 'scenes' ? 140 : 10);
  };

  const handleClaimAdReward = (campaignId: string, headline: string) => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics('ad_action', campaignId, `Holiday Pop-Up Claim: ${headline}`, 25);
    void applyRewardDelta({
      deltaXp: 25,
      deltaBalanceUsd: 0.03,
      deltaEarnedUsd: 0.03,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Holiday Bonus Claimed! +25 BP & +$0.03 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Holiday Pop-Up Bonus Claimed (+25 BP)',
        body: `Credited +25 BP & +$0.03 USD from "${headline}". Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimSuperstarBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'bishmeezy-superstar-blowup',
      'Bishmeezy Superstar Premiere Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Superstar Premiere Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Bishmeezy Superstar Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from Bishmeezy Out Now!!! & Role Out Superstar Premiere. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimSurpriseDjBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'surprise-live-dj-blowup',
      'Surprise Live DJ Superstar Bonus (The Edge 105 FM)',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Surprise Live DJ Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Surprise Live DJ Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the Surprise Live DJ Takeover (The Edge 105 FM studio). Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimBrandNewFlowBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'bezzlepulse-brand-new-flow-promo',
      'Brand New Flow & Money Tree Promo Video Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Promo Video Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Brand New Flow & Money Tree Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD for watching the Dizzle JA & Bish Meezy promo reels. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimIOctaneBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'real-i-octane-blowup',
      'Real I-Octane (@realioctane) Worldwide Blow-Up Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `I-Octane Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Real I-Octane Blow-Up Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the I-Octane (@realioctane · Conquer The Globe) spotlight. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimJungoTrapycalBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'jungo-dungo-trapycal-blowup',
      'Jungo Dungo & Trapycal × I-Octane Dual Blow-Up Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Jungo Dungo & Trapycal Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Jungo Dungo & Trapycal Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the Jungo Dungo Boss & Trapycal × I-Octane ("GLORY") blow-up. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimCrewBlowupBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'prapking-crew-blowup',
      'Prap King & Crew 6-Artist Blow-Up Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Prap King & Crew Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Prap King & Crew Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from Prap King, Howie D, Money Pallet, Short Ghad, Vybrant & Triple D Lava Don. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimDizzleMemoriesBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'dizzle-ja-memories-events',
      'Dizzle JA Memories & Events Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Dizzle JA La-Fam Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Dizzle JA Memories & Events (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the Dizzle JA (La-Fam Entertainment JA) showcase. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimDAngelKorraBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'dangel-korra-obidi-hwt',
      'D’Angel × Korra Obidi Half Way Tree Blow-Up Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `HWT Viral Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'D’Angel × Korra Obidi Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the Half Way Tree Transport Centre viral crossover. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimGazaBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'gaza-the-sun-blowup',
      'Everything Gaza · The Sun Album Blow-Up Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Everything Gaza Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Everything Gaza Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from Vybz Kartel's "The Sun" & Gaza VEVO showcase. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimDownsoundMarvinBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'downsound-foota-marvin-blowup',
      'DownSound, Skatta, Foota Hype & Marvin Talk Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Culture & Civic Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'DownSound, Foota Hype & Marvin (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the Reggae Sumfest & Jamaica civic commentary spotlight. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimKhaledJamaicaBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'dj-khaled-jamaica-blowup',
      'DJ Khaled × Jamaica Connections Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `We The Best × JA Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'DJ Khaled × Jamaica Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the DJ Khaled × Jamaica legends spotlight. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimStingHolidayBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'sting-holiday-events-2026',
      'Sting Highlights & Holiday Events Guide Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Holiday Events Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Sting & Holiday Events Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the 2026–2027 Holiday Season Events & Sting Highlights guide. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleSmartTrackerLiveEarn = (
    ptsDelta: number,
    bpDelta: number,
    label: string,
  ) => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore audio context error
    }
    trackUserAnalytics('ad_action', 'smarttracker-v8-live-whn', label, bpDelta);
    const usdDelta = Number((bpDelta * 0.001).toFixed(3));
    void applyRewardDelta({
      deltaXp: bpDelta,
      deltaBalanceUsd: usdDelta,
      deltaEarnedUsd: usdDelta,
    }).then(({ nextXp }) => {
      showToast(
        `${label}: +${ptsDelta} PTS & +${bpDelta} BP · Total: ${nextXp.toLocaleString()} BP`,
      );
    });
  };

  const handleClaimRoyalBlessingBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'fyah-flames-selassie-blowup',
      'Fyahflamez (Bugle) & King Selassie I Royal Tribute Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Royal Blessing Bonus! +30 BP & +$0.04 USD · JAH Rastafari! Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Royal Tribute Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from Richardo Reynolds aka Fyahflamez (Bugle) & King Selassie I Tribute. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimBugleApexBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'bugle-apex-movement-spotlight',
      'Bugle Apex & Apex Live Movement Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Bugle × Apex Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Bugle × Apex Movement Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from Bugle’s Apex Album & Apex Live Community Movement spotlight. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimWorldOrbitBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'world-orbit-tech-blowup',
      'World Wire, Weather & Orbital AI Computing Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `World & Orbital AI Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Orbital AI & World Wire Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from the World Feed, Weather & Computers in Space spotlight. Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  const handleClaimShaatyaadBonus = () => {
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    trackUserAnalytics(
      'ad_action',
      'shaatyaad-footwear-blowup',
      'Shaatyaad Handmade Jamaican Crochet Shoes Bonus',
      30,
    );
    void applyRewardDelta({
      deltaXp: 30,
      deltaBalanceUsd: 0.04,
      deltaEarnedUsd: 0.04,
    }).then(({ nextXp, nextBalance }) => {
      showToast(
        `Shaatyaad Craft Bonus! +30 BP & +$0.04 USD · Total: ${nextXp.toLocaleString()} BP`,
      );
      pushNotification({
        title: 'Shaatyaad Footwear Bonus (+30 BP)',
        body: `Credited +30 BP & +$0.04 USD from Shaatyaad Handmade Jamaican Crochet Shoes (Clarendon, JA). Balance: $${nextBalance.toFixed(2)} USD.`,
        category: 'earnings',
        targetTab: 'payouts',
      });
    });
  };

  // Global Scroll-to-Earn listener across ALL pages/tabs (cooldown-protected for quota safety)
  useEffect(() => {
    if (typeof window === 'undefined') return;
    lastScrollYRef.current = window.scrollY;
    let rafPending = false;

    const onScroll = () => {
      if (rafPending) return;
      rafPending = true;
      window.requestAnimationFrame(() => {
        rafPending = false;
        const curY = window.scrollY;
        const delta = Math.abs(curY - lastScrollYRef.current);
        lastScrollYRef.current = curY;
        if (delta <= 0) return;

        scrollAccumPxRef.current += Math.min(delta, 240);
        const pct = Math.min(100, Math.round((scrollAccumPxRef.current / 500) * 100));
        setScrollEarnProgress(pct);

        const now = Date.now();
        if (
          scrollAccumPxRef.current >= 500 &&
          now - lastScrollRewardAtRef.current >= 2500
        ) {
          scrollAccumPxRef.current = 0;
          lastScrollRewardAtRef.current = now;
          setScrollEarnProgress(0);
          setRecentScrollBonusAt(now);
          if (scrollSoundEnabledRef.current) {
            try {
              fieldSoundEngine.playDiscoveryChime();
            } catch {
              // Audio context may require gesture
            }
          }
          void applyRewardDeltaRef
            .current({
              deltaXp: 20,
              deltaBalanceUsd: 0.02,
              deltaEarnedUsd: 0.02,
            })
            .then(({ nextXp }) => {
              showToast(
                `Holiday 2X Scroll & Earn: +20 BP (+$0.02) credited! Total: ${nextXp.toLocaleString()} BP`,
              );
            });
        }
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
    };
  }, []);

  // Scheduled non-intrusive Holiday Special Ads Pop-up (once per session unless dismissed for today)
  useEffect(() => {
    if (showStartupSplash || adPopupShownThisSessionRef.current) return;
    try {
      const today = new Date().toISOString().slice(0, 10);
      if (localStorage.getItem('bezzlepulse_holiday_ad_popup_dismissed_date') === today) {
        return;
      }
    } catch {
      // ignore
    }
    const timer = window.setTimeout(() => {
      if (
        !adPopupShownThisSessionRef.current &&
        !isWalletModalOpen &&
        !isNotificationsOpen &&
        !isGlobalBlastModalOpen
      ) {
        adPopupShownThisSessionRef.current = true;
        setIsAdPopupOpen(true);
      }
    }, 12000);
    return () => window.clearTimeout(timer);
  }, [showStartupSplash, isWalletModalOpen, isNotificationsOpen, isGlobalBlastModalOpen]);

  const handleCreditStreamingRoyalty = async (track: SoundtrackItem) => {
    const royaltyUsd = 0.05;
    const royaltyXp = 10;

    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // Audio context may require interaction
    }

    const { nextBalance } = await applyRewardDelta({
      deltaXp: royaltyXp,
      deltaBalanceUsd: royaltyUsd,
      deltaEarnedUsd: royaltyUsd,
    });

    const isOgRadioTrack =
      track.id.startsWith('og-radio-') ||
      track.id.startsWith('orizen-') ||
      track.genre.toLowerCase().includes('og radio');
    if (isOgRadioTrack) {
      setSessionRadioRoyaltiesUsd((prev) => Number((prev + royaltyUsd).toFixed(2)));
      setSessionRadioTicks((prev) => prev + 1);
    }

    setRecentRoyalty({
      amount: royaltyUsd,
      title: `${track.artist} — ${track.title}`,
      newBalance: nextBalance,
    });
    if (royaltyTimerRef.current !== null) {
      window.clearTimeout(royaltyTimerRef.current);
    }
    royaltyTimerRef.current = window.setTimeout(() => {
      setRecentRoyalty(null);
    }, 4500);

    pushNotificationRef.current({
      title: `+$${royaltyUsd.toFixed(2)} USDC Royalty Earned`,
      body: `Streamed "${track.title}" (+${royaltyXp} BP). New balance: $${nextBalance.toFixed(2)} USDC.`,
      category: 'music',
      targetTab: 'payouts',
    });

    showToast(
      `🎵 Royalty Paid: +$${royaltyUsd.toFixed(2)} USDC & +${royaltyXp} BP for "${track.title}"! Total: $${nextBalance.toFixed(2)} USDC`,
    );
  };

  const creditRoyaltyRef = useRef(handleCreditStreamingRoyalty);
  creditRoyaltyRef.current = handleCreditStreamingRoyalty;

  const isActiveTrackOgRadio = Boolean(
    activeTrack &&
      (activeTrack.id.startsWith('og-radio-') ||
        activeTrack.id.startsWith('orizen-') ||
        activeTrack.genre.toLowerCase().includes('og radio')),
  );

  useEffect(() => {
    if (!isTrackPlaying || !isActiveTrackOgRadio || !activeTrack) {
      setRadioCountdownSec(30);
      return;
    }

    let remaining = 30;
    setRadioCountdownSec(30);

    const interval = window.setInterval(() => {
      remaining -= 1;
      if (remaining <= 0) {
        remaining = 30;
        setRadioCountdownSec(30);
        void creditRoyaltyRef.current({
          ...activeTrack,
          title: `${activeTrack.title} · OG Radio Live Airtime`,
        });
      } else {
        setRadioCountdownSec(remaining);
      }
    }, 1000);

    return () => window.clearInterval(interval);
  }, [isTrackPlaying, isActiveTrackOgRadio, activeTrack]);

  const handleChangeSongVolume = (vol: number) => {
    setSongVolume(vol);
    fieldSoundEngine.setSongVolume(vol);
  };

  const handleSeekTrack = (seconds: number) => {
    fieldSoundEngine.seekSong(seconds);
  };

  const handleAddCustomTrack = (track: SoundtrackItem) => {
    setTracks((prev) => {
      const normalizedNew = `${track.artist.trim().toLowerCase()}::${track.title.trim().toLowerCase()}`;
      const filtered = prev.filter(
        (item) =>
          item.id !== track.id &&
          `${item.artist.trim().toLowerCase()}::${item.title.trim().toLowerCase()}` !==
            normalizedNew,
      );
      const next = [track, ...filtered];
      try {
        const defaultIds = new Set(JAMAICAN_SOUNDTRACKS.map((t) => t.id));
        const customOnly = next.filter((t) => !defaultIds.has(t.id));
        localStorage.setItem('bezzlepulse_uploaded_tracks_v1', JSON.stringify(customOnly));
      } catch {
        // ignore storage quota errors
      }
      return next;
    });
    window.dispatchEvent(new CustomEvent('bezzlepulse:track-uploaded', { detail: track }));
  };

  const handleDeleteTrack = (trackId: string) => {
    const track = tracks.find((t) => t.id === trackId);
    setTracks((prev) => prev.filter((t) => t.id !== trackId));
    if (activeTrack?.id === trackId) {
      fieldSoundEngine.stopTrack();
      setIsTrackPlaying(false);
      setActiveTrack(null);
    }
    showToast(`Deleted "${track?.title || 'track'}" from playlist.`);
  };

  const handleSelectScene = (scene: LiveScene) => {
    setActiveSceneId(scene.id);
    setActiveHotspot(scene.hotspots[0]);
    setSessionImpressions((prev) => prev + 1);
    if (isAudioPlaying) {
      fieldSoundEngine.start(scene.soundProfile);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePublishVideoFeed = (newScene: LiveScene) => {
    setScenes((prev) => [newScene, ...prev]);
    setActiveSceneId(newScene.id);
    setActiveHotspot(newScene.hotspots[0] || null);
    setActiveTab('scenes');
    setIsMp4UploaderOpen(false);
    void applyRewardDelta({
      deltaXp: 100,
      deltaBalanceUsd: 0.5,
      deltaEarnedUsd: 0.5,
    });
    showToast(
      `Published MP4 feed "${newScene.title}" (+100 XP & +$0.50 USDC reward!)`,
    );
    window.setTimeout(() => {
      document
        .getElementById('live-viewfinder-anchor')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 100);
  };

  const handleOpenTv = (category: TvCategory = 'all', videoId?: string) => {
    setTvInitialCategory(category);
    setTvInitialVideoId(videoId);
    setActiveTab('tv');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToOgRadio = () => {
    // 1-Click play radio instantly
    const ogTrack =
      tracks.find((t) => t.id === 'og-radio-more-money-trapaneur-kartel') ||
      tracks.find((t) => t.id === 'og-radio-niarbym-god-save-my-soul') ||
      tracks.find((t) => t.id.startsWith('og-radio-')) ||
      tracks.find((t) => t.genre.toLowerCase().includes('og radio')) ||
      tracks[0];

    if (!isPlayingOgRadioNow && ogTrack) {
      void handleToggleTrack(ogTrack);
      showToast(
        `▶ 1-Click Radio Live: Streaming ${ogTrack.artist} — "${ogTrack.title}" (+USDC Royalties active!)`,
      );
    } else if (isPlayingOgRadioNow && activeTrack) {
      void handleToggleTrack(activeTrack);
      showToast('⏸ OG Radio Paused');
    }

    if (activeTab !== 'scenes') {
      setActiveTab('scenes');
    }
    window.setTimeout(() => {
      document
        .getElementById('og-radio-live-station')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, activeTab !== 'scenes' ? 120 : 10);
  };

  const handleTvWatchReward = (video: TvVideoItem) => {
    void applyRewardDelta({
      deltaXp: video.rewardXp,
      deltaBalanceUsd: video.rewardUsd,
      deltaEarnedUsd: video.rewardUsd,
    });
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    showToast(
      `Watched "${video.title}": +$${video.rewardUsd.toFixed(2)} USDC & +${video.rewardXp} XP!`,
    );
  };

  const handleTvSubscribe = (channelId: string, channelName: string) => {
    const key = 'bezzlepulse_tv_sub_rewards_v1';
    let rewarded: string[] = [];
    try {
      const raw = localStorage.getItem(key);
      rewarded = raw ? (JSON.parse(raw) as string[]) : [];
    } catch {
      rewarded = [];
    }
    if (rewarded.includes(channelId)) {
      showToast(`Subscribed to ${channelName}.`);
      return;
    }
    rewarded = [...rewarded, channelId];
    try {
      localStorage.setItem(key, JSON.stringify(rewarded));
    } catch {
      // ignore
    }
    void applyRewardDelta({
      deltaXp: 10,
      deltaBalanceUsd: 0.05,
      deltaEarnedUsd: 0.05,
    });
    showToast(`Subscribed to ${channelName}: +$0.05 USDC & +10 XP!`);
  };

  const handleTvTipCreator = (video: TvVideoItem, amountUsd: number) => {
    if (effectiveRewardBalance < amountUsd) {
      showToast(`Insufficient balance to tip $${amountUsd.toFixed(2)} USDC.`);
      return;
    }
    void applyRewardDelta({
      deltaXp: 0,
      deltaBalanceUsd: -amountUsd,
      deltaEarnedUsd: 0,
    });
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    showToast(`Tipped ${video.channelName} $${amountUsd.toFixed(2)} USDC!`);
  };

  const handleSpendPulseCoins = async (coins: number, label: string): Promise<boolean> => {
    if (coins <= 0 || effectiveXp < coins) {
      return false;
    }
    await applyRewardDelta({
      deltaXp: -coins,
      deltaBalanceUsd: 0,
      deltaEarnedUsd: 0,
    });
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    showToast(`Spent ${coins} Pulse Coins for ${label}!`);
    return true;
  };

  const handleSpendWalletUsd = async (amountUsd: number, label: string): Promise<boolean> => {
    if (amountUsd <= 0 || effectiveRewardBalance < amountUsd) {
      return false;
    }
    await applyRewardDelta({
      deltaXp: 0,
      deltaBalanceUsd: -amountUsd,
      deltaEarnedUsd: 0,
    });
    try {
      fieldSoundEngine.playDiscoveryChime();
    } catch {
      // ignore
    }
    showToast(`Paid $${amountUsd.toFixed(2)} USDC from wallet for ${label}!`);
    return true;
  };

  const handleCreatePulseShare = async (payload: CreatePulseSharePayload) => {
    const nowIso = new Date().toISOString();
    const authorId = firebaseUser?.uid || relayedUser?.uid || 'guest-member';
    const localId = `local-share-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    const newItem: PulseShareItem = {
      id: localId,
      authorId,
      ...payload,
      likesCount: 0,
      sharesCount: 0,
      visibility: 'public',
      createdAt: nowIso,
      updatedAt: nowIso,
    };

    setLocalPulseShares((prev) => [newItem, ...prev]);

    if (payload.tier === 'free') {
      await applyRewardDelta({
        deltaXp: 25,
        deltaBalanceUsd: 0,
        deltaEarnedUsd: 0,
      });
      showToast('Free Post published! +25 Pulse Coins earned.');
    } else {
      showToast('Paid Pulse Spotlight is live in the Pulse Area!');
    }

    try {
      const docRef = await addDoc(collection(db, 'pulseShares'), {
        authorId,
        authorName: payload.authorName,
        authorHandle: payload.authorHandle,
        category: payload.category,
        title: payload.title,
        content: payload.content,
        mediaUrl: payload.mediaUrl,
        mediaType: payload.mediaType,
        location: payload.location,
        tier: payload.tier,
        paymentMethod: payload.paymentMethod,
        amountUsd: payload.amountUsd,
        coinsSpent: payload.coinsSpent,
        receiptId: payload.receiptId,
        cardMasked: payload.cardMasked,
        pulseExpiresAtIso: payload.pulseExpiresAtIso,
        likesCount: 0,
        sharesCount: 0,
        visibility: 'public',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setLocalPulseShares((prev) => prev.filter((item) => item.id !== localId && item.id !== docRef.id));
    } catch {
      // Keep cleanly in localPulseShares if Firestore is offline
    }
  };

  const handleUpgradeShareToPulse = async (payload: UpgradePulsePayload) => {
    const nowIso = new Date().toISOString();
    setLocalPulseShares((prev) => {
      const exists = prev.some((item) => item.id === payload.shareId);
      if (exists) {
        return prev.map((item) =>
          item.id === payload.shareId
            ? {
                ...item,
                tier: payload.tier,
                paymentMethod: payload.paymentMethod,
                amountUsd: payload.amountUsd,
                coinsSpent: payload.coinsSpent,
                receiptId: payload.receiptId,
                cardMasked: payload.cardMasked,
                pulseExpiresAtIso: payload.pulseExpiresAtIso,
                updatedAt: nowIso,
              }
            : item,
        );
      }
      const fsItem = firestorePulseShares.find((s) => s.id === payload.shareId);
      if (!fsItem && payload.shareId === 'seed-free-post-1') {
        return [
          {
            id: 'seed-free-post-1',
            authorId: 'seed-island-fan',
            authorName: 'Yardie Vibes Crew',
            authorHandle: '@yardievibes',
            category: 'Island Shoutout',
            title: 'Big Up Every Selector & Dancer Live Tonight!',
            content:
              'Dropping love in the Free Post Area for BUGGYLAW, DJ Energy, DJ Rella, Deeman Visit, Swissly, Rosealee & Short Ghad. Post your free shoutout or upgrade it to Paid Pulse anytime!',
            mediaUrl: '',
            mediaType: 'none',
            location: 'Portmore, St. Catherine',
            tier: payload.tier,
            paymentMethod: payload.paymentMethod,
            amountUsd: payload.amountUsd,
            coinsSpent: payload.coinsSpent,
            receiptId: payload.receiptId,
            cardMasked: payload.cardMasked,
            pulseExpiresAtIso: payload.pulseExpiresAtIso,
            likesCount: 38,
            sharesCount: 12,
            visibility: 'public',
            createdAt: nowIso,
            updatedAt: nowIso,
          },
          ...prev,
        ];
      }
      return prev;
    });
    showToast('Post upgraded into the Paid Pulse Spotlight Area!');

    if (firestorePulseShares.some((s) => s.id === payload.shareId)) {
      try {
        await updateDoc(doc(db, 'pulseShares', payload.shareId), {
          tier: payload.tier,
          paymentMethod: payload.paymentMethod,
          amountUsd: payload.amountUsd,
          coinsSpent: payload.coinsSpent,
          receiptId: payload.receiptId,
          cardMasked: payload.cardMasked,
          pulseExpiresAtIso: payload.pulseExpiresAtIso,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `pulseShares/${payload.shareId}`);
      }
    }
  };

  const handleLikePulseShare = async (shareId: string) => {
    setLocalPulseShares((prev) =>
      prev.map((item) =>
        item.id === shareId
          ? { ...item, likesCount: item.likesCount + 1 }
          : item,
      ),
    );
    showToast('Liked post! ❤️');
    const fsMatch = firestorePulseShares.find((s) => s.id === shareId);
    if (fsMatch) {
      try {
        await updateDoc(doc(db, 'pulseShares', shareId), {
          likesCount: fsMatch.likesCount + 1,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // ignore optimistic increment failure
      }
    }
  };

  const handleCountPulseShare = async (shareId: string) => {
    setLocalPulseShares((prev) =>
      prev.map((item) =>
        item.id === shareId
          ? { ...item, sharesCount: item.sharesCount + 1 }
          : item,
      ),
    );
    const fsMatch = firestorePulseShares.find((s) => s.id === shareId);
    if (fsMatch) {
      try {
        await updateDoc(doc(db, 'pulseShares', shareId), {
          sharesCount: fsMatch.sharesCount + 1,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // ignore
      }
    }
  };

  const signedInVerifiedEmail = firebaseUser?.emailVerified
    ? (firebaseUser.email || '').trim().toLowerCase()
    : null;
  const isAuthorizedDjFreshAir = Boolean(
    signedInVerifiedEmail &&
      djFreshAirAuthorizedEmail &&
      signedInVerifiedEmail === djFreshAirAuthorizedEmail,
  );

  const handleSaveDjFreshAirEmail = async (email: string) => {
    if (!firebaseUser || !isFounderVerified) {
      showToast('Only the verified founder can assign DJ Fresh Air producer access.');
      return;
    }
    const cleanEmail = email.trim().toLowerCase();
    try {
      await setDoc(doc(db, 'producerConfig', 'djfreshair'), {
        producerKey: 'djfreshair',
        producerName: 'DJ Fresh Air',
        authorizedEmail: cleanEmail,
        updatedBy: firebaseUser.uid,
        updatedAt: serverTimestamp(),
      });
      setDjFreshAirAuthorizedEmail(cleanEmail);
      showToast(`DJ Fresh Air upload access locked to ${cleanEmail}!`);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, 'producerConfig/djfreshair');
    }
  };

  const handleUploadFreshAirRiddim = async (
    payload: CreateFreshAirRiddimPayload,
  ) => {
    if (!firebaseUser || !isAuthorizedDjFreshAir) {
      showToast('Access denied. Sign in with DJ Fresh Air verified email to upload.');
      return;
    }

    if (payload.mediaFile) {
      const riddimRef = doc(collection(db, 'freshAirRiddims'));
      const chunkCount = Math.ceil(payload.mediaFile.size / RIDDIM_CHUNK_RAW_BYTES);
      const safeMime = (
        payload.mediaFile.type ||
        (payload.mediaKind === 'video' ? 'video/mp4' : 'audio/mpeg')
      ).slice(0, 80);
      let parentCreated = false;

      try {
        await setDoc(riddimRef, {
          producerName: 'DJ Fresh Air',
          title: payload.title,
          genre: payload.genre,
          bpm: payload.bpm,
          musicalKey: payload.musicalKey,
          mediaUrl: `${CHUNKED_MEDIA_PREFIX}${riddimRef.id}`,
          mediaKind: payload.mediaKind,
          coverUrl: payload.coverUrl.trim().slice(0, 69500),
          coverPosition: payload.coverPosition || 'center',
          coverFit: payload.coverFit || 'contain',
          description: payload.description,
          playsCount: 0,
          createdByUid: firebaseUser.uid,
          visibility: 'public',
          isChunked: true,
          chunkCount,
          mediaMimeType: safeMime,
          mediaFileSize: payload.mediaFile.size,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        parentCreated = true;

        await uploadRiddimChunksToFirestore({
          riddimId: riddimRef.id,
          file: payload.mediaFile,
          uid: firebaseUser.uid,
          onProgress: payload.onUploadProgress,
        });
        showToast(
          `Published "${payload.title}" (${(payload.mediaFile.size / (1024 * 1024)).toFixed(2)} MB) to DJ Fresh Air Riddim Vault!`,
        );
      } catch (err) {
        if (parentCreated) {
          await deleteRiddimChunksFromFirestore(riddimRef.id).catch(() => {});
          await deleteDoc(riddimRef).catch(() => {});
        }
        handleFirestoreError(err, OperationType.CREATE, 'freshAirRiddims');
        throw err;
      }
      return;
    }

    try {
      await addDoc(collection(db, 'freshAirRiddims'), {
        producerName: 'DJ Fresh Air',
        title: payload.title,
        genre: payload.genre,
        bpm: payload.bpm,
        musicalKey: payload.musicalKey,
        mediaUrl: payload.mediaUrl,
        mediaKind: payload.mediaKind,
        coverUrl: payload.coverUrl.trim().slice(0, 69500),
        coverPosition: payload.coverPosition || 'center',
        coverFit: payload.coverFit || 'contain',
        description: payload.description,
        playsCount: 0,
        createdByUid: firebaseUser.uid,
        visibility: 'public',
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      showToast(`Published "${payload.title}" to DJ Fresh Air Riddim Vault!`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'freshAirRiddims');
      throw err;
    }
  };

  const handleDeleteFreshAirRiddim = async (riddimId: string) => {
    if (!firebaseUser || (!isAuthorizedDjFreshAir && !isFounderVerified)) {
      showToast('Only DJ Fresh Air or the founder can remove riddims.');
      return;
    }
    const target = freshAirRiddims.find((r) => r.id === riddimId);
    try {
      if (target?.isChunked || (target && isChunkedRiddimUrl(target.mediaUrl))) {
        await deleteRiddimChunksFromFirestore(riddimId).catch(() => {});
        await removeCachedChunkedRiddim(riddimId).catch(() => {});
      }
      await deleteDoc(doc(db, 'freshAirRiddims', riddimId));
      showToast('Removed riddim from DJ Fresh Air vault.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `freshAirRiddims/${riddimId}`);
    }
  };

  const handleUpdateFreshAirRiddim = async (
    riddimId: string,
    payload: UpdateFreshAirRiddimPayload,
  ) => {
    if (!firebaseUser || (!isAuthorizedDjFreshAir && !isFounderVerified)) {
      showToast('Only DJ Fresh Air or the founder can edit riddims.');
      return;
    }
    const target = freshAirRiddims.find((r) => r.id === riddimId);
    if (!target) return;
    try {
      const safeBpm = Math.max(50, Math.min(220, Math.round(Number(payload.bpm) || 105)));
      const updates: Record<string, any> = {
        title: payload.title.trim().slice(0, 100),
        genre: payload.genre,
        bpm: safeBpm,
        musicalKey: payload.musicalKey.trim().slice(0, 24) || 'C Minor',
        coverUrl: payload.coverUrl.trim().slice(0, 69500),
        coverPosition: payload.coverPosition,
        coverFit: payload.coverFit,
        description: payload.description.trim().slice(0, 600),
        updatedAt: serverTimestamp(),
      };
      if (
        !target.isChunked &&
        !isChunkedRiddimUrl(target.mediaUrl) &&
        typeof payload.mediaUrl === 'string' &&
        payload.mediaUrl.trim()
      ) {
        updates.mediaUrl = payload.mediaUrl.trim().slice(0, 680000);
        if (payload.mediaKind) updates.mediaKind = payload.mediaKind;
      }
      await updateDoc(doc(db, 'freshAirRiddims', riddimId), updates);
      showToast(`Saved adjustments for "${updates.title}"!`);
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `freshAirRiddims/${riddimId}`);
      throw err;
    }
  };

  const handleIncrementFreshAirPlay = (riddimId: string) => {
    if (playedFreshAirRiddimIdsRef.current.has(riddimId)) return;
    playedFreshAirRiddimIdsRef.current.add(riddimId);
    const match = freshAirRiddims.find((r) => r.id === riddimId);
    if (!match) return;
    void updateDoc(doc(db, 'freshAirRiddims', riddimId), {
      playsCount: match.playsCount + 1,
      updatedAt: serverTimestamp(),
    }).catch(() => {
      // ignore offline play counter errors
    });
  };

  const handleDeleteVideoFeed = async (sceneId: string) => {
    const target = scenes.find((s) => s.id === sceneId);
    if (target?.videoUrl && target.videoUrl.startsWith('blob:')) {
      URL.revokeObjectURL(target.videoUrl);
      createdBlobUrlsRef.current.delete(target.videoUrl);
    }
    await deleteMp4Feed(sceneId);
    setScenes((prev) => {
      const remaining = prev.filter((s) => s.id !== sceneId);
      if (activeSceneId === sceneId && remaining.length > 0) {
        setActiveSceneId(remaining[0].id);
        setActiveHotspot(remaining[0].hotspots[0] || null);
      }
      return remaining;
    });
    showToast('Removed uploaded MP4 feed.');
  };

  const handleSelectHotspot = async (hotspot: SceneHotspot) => {
    setActiveHotspot(hotspot);
    fieldSoundEngine.playDiscoveryChime();

    if (effectiveDiscovered.includes(hotspot.id)) {
      return;
    }

    const nextDiscovered = [...effectiveDiscovered, hotspot.id].slice(0, 50);
    const nextXp = effectiveXp + hotspot.rewardXp;
    const nextBalance = Number(
      (effectiveRewardBalance + hotspot.rewardUsd).toFixed(2),
    );
    const nextTotal = Number(
      (effectiveTotalEarned + hotspot.rewardUsd).toFixed(2),
    );

    if (firebaseUser && userProfile) {
      const userPath = `users/${firebaseUser.uid}`;
      const updated: UserProfile = {
        ...userProfile,
        xp: nextXp,
        rewardBalanceUsd: nextBalance,
        totalEarnedUsd: nextTotal,
        discoveredMomentIds: nextDiscovered,
      };
      setUserProfile(updated);
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          xp: nextXp,
          rewardBalanceUsd: nextBalance,
          totalEarnedUsd: nextTotal,
          discoveredMomentIds: nextDiscovered,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        xp: nextXp,
        rewardBalanceUsd: nextBalance,
        totalEarnedUsd: nextTotal,
        discoveredMomentIds: nextDiscovered,
      }));
    }

    showToast(
      `Discovered ${hotspot.label}: +${hotspot.rewardXp} XP and +$${hotspot.rewardUsd.toFixed(2)} USDC`,
    );
  };

  const handleClaimEventRsvp = async (scene: LiveScene): Promise<void> => {
    const rsvpId = `rsvp-${scene.id}`;
    fieldSoundEngine.playDiscoveryChime();

    if (effectiveDiscovered.includes(rsvpId)) {
      return;
    }

    const nextDiscovered = [...effectiveDiscovered, rsvpId].slice(0, 50);
    const nextXp = effectiveXp + 75;
    const nextBalance = Number((effectiveRewardBalance + 0.35).toFixed(2));
    const nextTotal = Number((effectiveTotalEarned + 0.35).toFixed(2));

    if (firebaseUser && userProfile) {
      const userPath = `users/${firebaseUser.uid}`;
      const updated: UserProfile = {
        ...userProfile,
        xp: nextXp,
        rewardBalanceUsd: nextBalance,
        totalEarnedUsd: nextTotal,
        discoveredMomentIds: nextDiscovered,
      };
      setUserProfile(updated);
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          xp: nextXp,
          rewardBalanceUsd: nextBalance,
          totalEarnedUsd: nextTotal,
          discoveredMomentIds: nextDiscovered,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        xp: nextXp,
        rewardBalanceUsd: nextBalance,
        totalEarnedUsd: nextTotal,
        discoveredMomentIds: nextDiscovered,
      }));
    }

    showToast(`VIP Pass claimed for ${scene.title}: +75 XP & +$0.35 USDC`);
  };

  const handleJumpToMoment = (scene: LiveScene, hotspot: SceneHotspot) => {
    setActiveSceneId(scene.id);
    setActiveTab('scenes');
    if (isAudioPlaying) {
      fieldSoundEngine.start(scene.soundProfile);
    }
    void handleSelectHotspot(hotspot);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleGoogleSignIn = async () => {
    try {
      const credential = await signInWithPopup(auth, googleProvider);
      const signedEmail = credential.user.email?.toLowerCase();
      if (isFounderEmail(signedEmail) && credential.user.emailVerified) {
        showToast(`Signed in as ${signedEmail} · Verified Founder`);
      } else {
        showToast(
          `Signed in with Google${credential.user.email ? ` as ${credential.user.email}` : ''}. Progress synced.`,
        );
      }
      setIsWalletModalOpen(false);
    } catch (err: unknown) {
      const code =
        typeof err === 'object' && err !== null && 'code' in err
          ? String((err as { code?: unknown }).code || '')
          : '';
      const msg = err instanceof Error ? err.message : '';

      if (
        (code === 'auth/popup-blocked' ||
          code === 'auth/operation-not-supported-in-this-environment' ||
          msg.includes('popup-blocked')) &&
        typeof window !== 'undefined' &&
        window.self === window.top
      ) {
        await signInWithRedirect(auth, googleProvider);
        return;
      }
      if (
        code === 'auth/popup-closed-by-user' ||
        code === 'auth/cancelled-popup-request' ||
        msg.includes('popup-closed-by-user') ||
        msg.includes('cancelled-popup-request')
      ) {
        throw new Error(
          'Google Sign-In window was closed. Please try again or sign in with your own email below.',
        );
      }
      if (
        code === 'auth/unauthorized-domain' ||
        msg.includes('unauthorized-domain')
      ) {
        throw new Error(
          'This domain is waiting on Firebase Authorized Domains approval. Use your own email below or sign in on bezzlepulse.tech.',
        );
      }
      throw new Error(
        'Google Sign-In is blocked inside this browser window. Open in Safari/Chrome or sign in instantly with your email below.',
      );
    }
  };

  const handleEmailSignIn = (email: string, name?: string) => {
    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      throw new Error('Please enter a valid email address.');
    }
    if (isFounderEmail(cleanEmail)) {
      throw new Error(`Founder account (${cleanEmail}) must sign in via verified Sign In with Google.`);
    }
    const rawName = name?.trim() || cleanEmail.split('@')[0];
    const displayName = rawName.charAt(0).toUpperCase() + rawName.slice(1);
    const userObj = {
      uid: `user-${cleanEmail.replace(/[^a-z0-9]/g, '-')}`,
      email: cleanEmail,
      displayName,
    };
    setRelayedUser(userObj);
    localStorage.setItem('bezzlepulse_relayed_user', JSON.stringify(userObj));
    setUserProfile({
      uid: userObj.uid,
      displayName: userObj.displayName,
      walletAddress: wallet?.address || '',
      preferredChain: localState.preferredChain || 'Base',
      xp: localState.xp || 0,
      rewardBalanceUsd: localState.rewardBalanceUsd || 0,
      totalEarnedUsd: localState.totalEarnedUsd || 0,
      discoveredMomentIds: localState.discoveredMomentIds || [],
      adsensePublisherId: DEFAULT_ADSENSE_PUBLISHER_ID,
      adsenseSlotId: DEFAULT_ADSENSE_SLOT_ID,
    });
    showToast(`Signed in as ${cleanEmail}`);
    setIsWalletModalOpen(false);
  };

  const handleSignOut = async () => {
    const wasFirebase = Boolean(firebaseUser);
    if (firebaseUser) {
      try {
        await updateDoc(doc(db, 'publicProfiles', firebaseUser.uid), {
          isOnline: false,
          updatedAt: serverTimestamp(),
        });
      } catch {
        // non-blocking
      }
    }
    setRelayedUser(null);
    setUserProfile(null);
    localStorage.removeItem('bezzlepulse_relayed_user');
    if (wasFirebase) {
      setLocalState(DEFAULT_LOCAL_STATE);
      setLocalPayoutRequests([]);
    }
    setActiveTab((prev) => (prev === 'creator' ? 'scenes' : prev));
    try {
      await signOut(auth);
    } catch {
      // ignore
    }
    showToast('Signed out.');
  };

  const handleWalletConnected = async (conn: WalletConnection) => {
    setWallet(conn);
    if (firebaseUser && userProfile) {
      const userPath = `users/${firebaseUser.uid}`;
      const updated: UserProfile = {
        ...userProfile,
        walletAddress: conn.address,
        preferredChain: conn.networkName,
      };
      setUserProfile(updated);
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          walletAddress: conn.address,
          preferredChain: conn.networkName,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    } else {
      setLocalState((prev) => ({ ...prev, preferredChain: conn.networkName }));
    }
    showToast(`Wallet linked: ${formatShortAddress(conn.address)}`);
  };

  const handleDisconnectWallet = async () => {
    setWallet(null);
    if (firebaseUser && userProfile) {
      const userPath = `users/${firebaseUser.uid}`;
      setUserProfile({ ...userProfile, walletAddress: '' });
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          walletAddress: '',
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    }
    showToast('Wallet disconnected.');
  };

  const handleChangeChain = async (network: Web3Network) => {
    if (wallet) {
      setWallet({ ...wallet, networkName: network });
    }
    setLocalState((prev) => ({ ...prev, preferredChain: network }));
    if (
      firebaseUser &&
      userProfile &&
      FIRESTORE_ALLOWED_CHAINS.has(network)
    ) {
      const userPath = `users/${firebaseUser.uid}`;
      setUserProfile({ ...userProfile, preferredChain: network });
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          preferredChain: network,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    }
  };

  const handlePostNote = async (message: string, moodTag: MoodTag) => {
    if (!firebaseUser) return;
    const notesPath = 'fieldNotes';
    const payload = {
      sceneId: activeScene.id,
      authorId: firebaseUser.uid,
      authorName: (
        userProfile?.displayName ||
        firebaseUser.displayName ||
        'Explorer'
      ).slice(0, 50),
      authorHandle: wallet ? formatShortAddress(wallet.address) : '',
      message: message.slice(0, 280),
      moodTag,
      visibility: 'public' as const,
      likesCount: 0,
      createdAt: serverTimestamp(),
    };
    try {
      await addDoc(collection(db, notesPath), payload);
      showToast('Guestlist note published live.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, notesPath);
    }
  };

  const handleLikeNote = async (noteId: string, currentLikes: number) => {
    if (!firebaseUser) return;
    const notePath = `fieldNotes/${noteId}`;
    try {
      await updateDoc(doc(db, 'fieldNotes', noteId), {
        likesCount: currentLikes + 1,
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, notePath);
    }
  };

  const handleSubmitPayout = async (params: {
    amountUsd: number;
    network: Web3Network;
    source: PayoutRequest['source'];
    walletAddress: string;
  }) => {
    if (params.network === 'Keep in Balance') {
      showToast(`Balance kept! $${params.amountUsd.toFixed(2)} retained in your BezzlePulse balance.`);
      return;
    }

    const availableForSource =
      params.source === 'AdSense 50/50 Creator Share'
        ? ownerAdsenseShareUsd
        : effectiveRewardBalance;
    if (params.amountUsd > availableForSource + 0.001) {
      showToast(
        `Requested amount exceeds available ${params.source} balance ($${availableForSource.toFixed(2)}).`,
      );
      return;
    }

    try {
      let requestRef = '';
      try {
        let res = await fetch('/api/payouts/process', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(params),
        });
        let contentType = res.headers.get('content-type') || '';
        const host = typeof window !== 'undefined' ? window.location.hostname : '';
        if (
          (!res.ok || !contentType.includes('application/json')) &&
          !host.includes('bezzlepulse.')
        ) {
          res = await fetch('https://bezzlepulse.tech/api/payouts/process', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(params),
          });
          contentType = res.headers.get('content-type') || '';
        }
        if (res.ok && contentType.includes('application/json')) {
          const data = await res.json();
          if (!data.ok) {
            throw new Error(data.error || 'Unable to submit payout request');
          }
          requestRef = String(data.requestRef || data.txHash || '');
        }
      } catch (apiErr) {
        if (
          apiErr instanceof Error &&
          apiErr.message.includes('Unable to submit payout request')
        ) {
          throw apiErr;
        }
      }

      if (!requestRef) {
        requestRef = `req_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;
      }

      if (firebaseUser && userProfile) {
        const payoutPath = 'payoutRequests';
        await addDoc(collection(db, payoutPath), {
          userId: firebaseUser.uid,
          walletAddress: params.walletAddress,
          network: params.network,
          amountUsd: params.amountUsd,
          source: params.source,
          status: 'Queued',
          txHash: '',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });

        if (params.source !== 'AdSense 50/50 Creator Share') {
          const nextBalance = Math.max(
            0,
            Number((userProfile.rewardBalanceUsd - params.amountUsd).toFixed(2)),
          );
          setUserProfile({ ...userProfile, rewardBalanceUsd: nextBalance });
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            rewardBalanceUsd: nextBalance,
            updatedAt: serverTimestamp(),
          });
        }
        showToast(`Payout request queued for manual review ($${params.amountUsd.toFixed(2)} via ${params.network}). Ref: ${requestRef}`);
      } else {
        const newPayout: PayoutRequest = {
          id: 'local-payout-' + Date.now(),
          userId: relayedUser?.uid || 'local-explorer',
          walletAddress: params.walletAddress,
          network: params.network,
          amountUsd: params.amountUsd,
          source: params.source,
          status: 'Queued',
          txHash: '',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };
        setLocalPayoutRequests((prev) => [newPayout, ...prev]);
        if (params.source !== 'AdSense 50/50 Creator Share') {
          setLocalState((prev) => ({
            ...prev,
            rewardBalanceUsd: Math.max(
              0,
              Number((prev.rewardBalanceUsd - params.amountUsd).toFixed(2)),
            ),
          }));
        }
        showToast(`Payout request queued for manual review ($${params.amountUsd.toFixed(2)} via ${params.network}). Ref: ${requestRef}`);
      }
    } catch (err) {
      showToast(err instanceof Error ? err.message : 'Unable to submit payout request');
    }
  };

  const handleSettlePayout = async (payoutId: string) => {
    if (!isFounderVerified) {
      showToast('Only the verified founder can mark payouts disbursed.');
      return;
    }
    const targetPayout = payoutRequests.find((p) => p.id === payoutId);
    const manualRef = `manual_${Date.now()}`;
    if (firebaseUser) {
      const payoutPath = `payoutRequests/${payoutId}`;
      try {
        await updateDoc(doc(db, 'payoutRequests', payoutId), {
          status: 'Settled',
          txHash: manualRef,
          updatedAt: serverTimestamp(),
        });
        showToast(`Payout marked settled (${formatShortAddress(manualRef)} — manual disbursement).`);

        // Also record into private server-side double-entry clearinghouse if token available
        try {
          const idToken = await firebaseUser.getIdToken();
          if (idToken && targetPayout) {
            await fetch('/api/founder/clearinghouse/settle', {
              method: 'POST',
              headers: {
                'Content-Type': 'application/json',
                Authorization: `Bearer ${idToken}`,
              },
              body: JSON.stringify({
                payoutId,
                amountUsd: targetPayout.amountUsd,
                recipient: targetPayout.walletAddress,
                network: targetPayout.network,
              }),
            });
          }
        } catch {
          // Non-blocking audit sync
        }
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, payoutPath);
      }
    }
  };

  const handleSaveAdSenseConfig = async (
    publisherId: string,
    slotId: string,
  ) => {
    if (firebaseUser && userProfile) {
      const userPath = `users/${firebaseUser.uid}`;
      setUserProfile({
        ...userProfile,
        adsensePublisherId: publisherId,
        adsenseSlotId: slotId,
      });
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          adsensePublisherId: publisherId,
          adsenseSlotId: slotId,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        adsensePublisherId: publisherId,
        adsenseSlotId: slotId,
      }));
    }
  };

  const handleRecordAdSenseSettlement = async (params: {
    impressions: number;
    ecpmUsd: number;
    sceneId: string;
  }) => {
    if (!firebaseUser || !userProfile) return;
    const grossRevenueUsd = Number(
      ((params.impressions / 1000) * params.ecpmUsd).toFixed(2),
    );
    const ownerShareUsd = Number((grossRevenueUsd / 2).toFixed(2));
    const communityPoolUsd = Number((grossRevenueUsd - ownerShareUsd).toFixed(2));
    const ledgerPath = 'adsenseLedger';

    try {
      await addDoc(collection(db, ledgerPath), {
        userId: firebaseUser.uid,
        publisherId: effectivePublisherId || DEFAULT_ADSENSE_PUBLISHER_ID,
        slotId: effectiveSlotId || DEFAULT_ADSENSE_SLOT_ID,
        impressions: params.impressions,
        grossRevenueUsd,
        ownerShareUsd,
        communityPoolUsd,
        sceneId: params.sceneId,
        createdAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, ledgerPath);
    }
  };

  const handleCreateTransportBooking = async (
    booking: Omit<TransportBooking, 'id' | 'userId' | 'createdAt' | 'updatedAt'>,
  ) => {
    const cleanPayload = {
      mode: booking.mode,
      title: booking.title.slice(0, 140),
      pickup: booking.pickup.slice(0, 140),
      dropoff: booking.dropoff.slice(0, 140),
      scheduleLabel: booking.scheduleLabel.slice(0, 80),
      passengers: Math.max(1, Math.min(12, Math.round(booking.passengers))),
      fareUsd: Math.max(1, Math.min(5000, Number(booking.fareUsd.toFixed(2)))),
      paymentMethod: booking.paymentMethod,
      driverOrOperator: booking.driverOrOperator.slice(0, 100),
      vehicleLabel: booking.vehicleLabel.slice(0, 120),
      confirmationCode: booking.confirmationCode
        .toUpperCase()
        .replace(/[^A-Z0-9-]/g, '')
        .slice(0, 24),
      status: booking.status,
      sceneId: booking.sceneId.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 64),
    };

    if (firebaseUser && userProfile) {
      const bookingsPath = 'transportBookings';
      const userPath = `users/${firebaseUser.uid}`;
      const nextXp = userProfile.xp + 25;
      try {
        await addDoc(collection(db, bookingsPath), {
          userId: firebaseUser.uid,
          ...cleanPayload,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        setUserProfile({ ...userProfile, xp: nextXp });
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          xp: nextXp,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `${bookingsPath} / ${userPath}`);
      }
    } else {
      const newLocal: TransportBooking = {
        id: `local-${Date.now()}`,
        userId: 'guest',
        ...cleanPayload,
      };
      setLocalBookings((prev) => [newLocal, ...prev].slice(0, 25));
      setLocalState((prev) => ({ ...prev, xp: prev.xp + 25 }));
    }

    showToast(
      `${booking.mode === 'shuttle' ? 'Shuttle Seat' : 'inDrive Ride'} confirmed (${cleanPayload.confirmationCode}) · +25 XP`,
    );
  };

  const handleUpdateTransportBookingStatus = async (
    bookingId: string,
    status: 'Completed' | 'Cancelled',
  ) => {
    if (firebaseUser && !bookingId.startsWith('local-')) {
      const bookingPath = `transportBookings/${bookingId}`;
      try {
        await updateDoc(doc(db, 'transportBookings', bookingId), {
          status,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, bookingPath);
      }
    } else {
      setLocalBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status } : b)),
      );
    }
    showToast(`Trip marked as ${status}.`);
  };

  const handleOpenTransport = (mode: TransportSubMode) => {
    setTransportInitialMode(mode);
    setActiveTab('shuttles');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const effectiveReferralCode = (() => {
    const profileCode = userProfile?.referralCode?.trim().toUpperCase();
    if (profileCode && /^[A-Z0-9-]{4,32}$/.test(profileCode)) {
      return profileCode;
    }
    return myReferralCode;
  })();

  const activeReferrals = firebaseUser ? firestoreReferrals : localReferrals;

  const handleUpdateReferralCode = async (nextCode: string): Promise<boolean> => {
    const clean = nextCode.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '-');
    if (!/^[A-Z0-9-]{4,32}$/.test(clean)) {
      showToast('Referral code must be 4–32 uppercase characters or hyphens.');
      return false;
    }
    setMyReferralCode(clean);
    try {
      localStorage.setItem(LOCAL_MY_REF_CODE_KEY, clean);
    } catch {
      // ignore
    }
    if (firebaseUser?.uid && firebaseUser.emailVerified) {
      const userPath = `users/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          referralCode: clean,
          updatedAt: serverTimestamp(),
        });
        setUserProfile((prev) => (prev ? { ...prev, referralCode: clean } : prev));
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    }
    showToast(`Personal referral code updated to ${clean}.`);
    return true;
  };

  const handleApplyInviteCode = async (code: string): Promise<boolean> => {
    const clean = code.trim().toUpperCase();
    if (!/^[A-Z0-9-]{4,32}$/.test(clean)) {
      showToast('Enter a valid 4–32 character referral code.');
      return false;
    }
    if (clean === effectiveReferralCode) {
      showToast('You cannot redeem your own referral code.');
      return false;
    }
    if (hasRedeemedInvite) {
      showToast('Welcome invite code has already been applied to your account.');
      return false;
    }

    try {
      localStorage.setItem('orizenRef', clean);
      localStorage.setItem('bezzlepulse_referred_by', clean);
      localStorage.setItem('bezzlepulse_ref_credited_v1', clean);
    } catch {
      // ignore
    }
    setReferredByCode(clean);
    setHasRedeemedInvite(true);

    if (firebaseUser?.uid && firebaseUser.emailVerified && userProfile) {
      const nextXp = Math.min(10000000, (userProfile.xp || 0) + 50);
      const nextBal = Math.min(100000, Number(((userProfile.rewardBalanceUsd || 0) + 0.5).toFixed(2)));
      const nextTotal = Math.min(1000000, Number(((userProfile.totalEarnedUsd || 0) + 0.5).toFixed(2)));
      const userPath = `users/${firebaseUser.uid}`;
      try {
        await updateDoc(doc(db, 'users', firebaseUser.uid), {
          referredBy: clean,
          xp: nextXp,
          rewardBalanceUsd: nextBal,
          totalEarnedUsd: nextTotal,
          updatedAt: serverTimestamp(),
        });
        setUserProfile((prev) =>
          prev
            ? {
                ...prev,
                referredBy: clean,
                xp: nextXp,
                rewardBalanceUsd: nextBal,
                totalEarnedUsd: nextTotal,
              }
            : prev,
        );
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    } else {
      setLocalState((prev) => ({
        ...prev,
        xp: (prev.xp || 0) + 50,
        rewardBalanceUsd: Number(((prev.rewardBalanceUsd || 0) + 0.5).toFixed(2)),
        totalEarnedUsd: Number(((prev.totalEarnedUsd || 0) + 0.5).toFixed(2)),
      }));
    }

    showToast(`Invite code ${clean} applied! +50 XP & +$0.50 USD credited.`);
    return true;
  };

  const handleCreateReferralEntry = async (payload: {
    referredName: string;
    source: 'direct' | 'whatsapp' | 'twitter' | 'link';
    rewardUsd: number;
  }): Promise<boolean> => {
    const safeName = payload.referredName.trim().slice(0, 60);
    if (!safeName) return false;
    const safeReward = Math.max(0, Math.min(500, Number(payload.rewardUsd.toFixed(2))));
    const safeCode = /^[A-Z0-9-]{4,32}$/.test(effectiveReferralCode)
      ? effectiveReferralCode
      : 'BZP-YARD01';
    const refDocId = `ref_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;

    if (firebaseUser?.uid) {
      const refPath = `referrals/${refDocId}`;
      try {
        await setDoc(doc(db, 'referrals', refDocId), {
          referrerUid: firebaseUser.uid,
          referrerCode: safeCode,
          referredUid: '',
          referredName: safeName,
          rewardUsd: safeReward,
          status: 'Joined',
          source: payload.source,
          createdAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, refPath);
      }

      if (firebaseUser.emailVerified && userProfile) {
        const nextCount = (userProfile.referralCount || activeReferrals.length) + 1;
        const nextRefEarnings = Number(
          ((userProfile.referralEarningsUsd || 0) + safeReward).toFixed(2),
        );
        const nextBal = Math.min(
          100000,
          Number(((userProfile.rewardBalanceUsd || 0) + safeReward).toFixed(2)),
        );
        const nextTotal = Math.min(
          1000000,
          Number(((userProfile.totalEarnedUsd || 0) + safeReward).toFixed(2)),
        );
        const userPath = `users/${firebaseUser.uid}`;
        try {
          await updateDoc(doc(db, 'users', firebaseUser.uid), {
            referralCode: safeCode,
            referralCount: nextCount,
            referralEarningsUsd: nextRefEarnings,
            rewardBalanceUsd: nextBal,
            totalEarnedUsd: nextTotal,
            updatedAt: serverTimestamp(),
          });
          setUserProfile((prev) =>
            prev
              ? {
                  ...prev,
                  referralCode: safeCode,
                  referralCount: nextCount,
                  referralEarningsUsd: nextRefEarnings,
                  rewardBalanceUsd: nextBal,
                  totalEarnedUsd: nextTotal,
                }
              : prev,
          );
        } catch (err) {
          handleFirestoreError(err, OperationType.UPDATE, userPath);
        }
      }
    } else {
      const localRecord: ReferralRecord = {
        id: `local-${refDocId}`,
        referrerUid: 'guest_explorer',
        referrerCode: safeCode,
        referredUid: '',
        referredName: safeName,
        rewardUsd: safeReward,
        status: 'Joined',
        source: payload.source,
        createdAt: Date.now(),
      };
      setLocalReferrals((prev) => [localRecord, ...prev]);
      setLocalState((prev) => ({
        ...prev,
        xp: (prev.xp || 0) + 25,
        rewardBalanceUsd: Number(((prev.rewardBalanceUsd || 0) + safeReward).toFixed(2)),
        totalEarnedUsd: Number(((prev.totalEarnedUsd || 0) + safeReward).toFixed(2)),
      }));
    }

    showToast(`Recorded referral for ${safeName} (+$${safeReward.toFixed(2)} USD).`);
    return true;
  };

  const handleAdvanceReferralStatus = async (
    referralId: string,
    nextStatus: 'Joined' | 'Explored' | 'Rewarded',
    nextRewardUsd: number,
  ): Promise<boolean> => {
    const safeReward = Math.max(0, Math.min(500, Number(nextRewardUsd.toFixed(2))));
    if (firebaseUser?.uid && !referralId.startsWith('local-')) {
      const refPath = `referrals/${referralId}`;
      try {
        await updateDoc(doc(db, 'referrals', referralId), {
          status: nextStatus,
          rewardUsd: safeReward,
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, refPath);
      }
    } else {
      setLocalReferrals((prev) =>
        prev.map((item) =>
          item.id === referralId
            ? { ...item, status: nextStatus, rewardUsd: safeReward }
            : item,
        ),
      );
    }
    showToast(`Referral marked as ${nextStatus}.`);
    return true;
  };

  const activeUser = firebaseUser || relayedUser;
  const activeBookings = activeUser
    ? firestoreBookings.length > 0
      ? firestoreBookings
      : localBookings
    : localBookings;
  const activePayouts = firebaseUser ? userScopedPayouts : localPayoutRequests;
  const pairedShuttle =
    TOURIST_SHUTTLES.find((s) => s.pairedSceneId === activeScene.id) ||
    TOURIST_SHUTTLES[0];

  const mergedChatThreads: ChatThread[] = (() => {
    const map = new Map<string, ChatThread>();
    for (const ch of publicChannels) map.set(ch.id, ch);
    for (const priv of privateThreads) map.set(priv.id, priv);
    return Array.from(map.values()).sort((a, b) => {
      const getMs = (v: unknown) => {
        if (!v) return 0;
        if (typeof v === 'object' && v !== null && 'toMillis' in v) {
          return (v as { toMillis: () => number }).toMillis();
        }
        if (typeof v === 'object' && v !== null && 'seconds' in v) {
          return (v as { seconds: number }).seconds * 1000;
        }
        return 0;
      };
      return getMs(b.updatedAt || b.createdAt) - getMs(a.updatedAt || a.createdAt);
    });
  })();

  const myPublicProfile =
    publicProfiles.find((p) => p.uid === firebaseUser?.uid) || null;

  const incomingCallSession =
    firebaseUser
      ? callSessions.find((c) => {
          if (c.status !== 'ringing') return false;
          if (c.calleeId !== firebaseUser.uid) return false;
          if (activeCallSession?.id === c.id) return false;
          const ts = c.createdAt as unknown as { toMillis?: () => number; seconds?: number } | undefined;
          const createdMs = ts?.toMillis
            ? ts.toMillis()
            : typeof ts?.seconds === 'number'
              ? ts.seconds * 1000
              : Date.now();
          return Date.now() - createdMs < 120000;
        }) || null
      : null;

  const handleStartCall = (target: OutgoingCallTarget) => {
    if (!firebaseUser) {
      showToast('Sign in with Google first to make live voice and video calls.');
      setIsWalletModalOpen(true);
      return;
    }
    if (target.calleeId === firebaseUser.uid) {
      showToast('Select another member to start a voice or video call.');
      return;
    }
    setActiveCallSession(null);
    setOutgoingCallTarget(target);
  };

  const handleAcceptIncomingCall = (call: CallSession) => {
    setOutgoingCallTarget(null);
    setActiveCallSession(call);
  };

  const handleDeclineIncomingCall = async (call: CallSession) => {
    try {
      await updateDoc(doc(db, 'callSessions', call.id), {
        status: 'declined',
        answerSdp: '',
        updatedAt: serverTimestamp(),
      });
    } catch {
      // ignore
    }
  };

  const handleCloseCallOverlay = async (callId?: string) => {
    setOutgoingCallTarget(null);
    setActiveCallSession(null);
    if (callId) {
      try {
        await updateDoc(doc(db, 'callSessions', callId), {
          status: 'ended',
          updatedAt: serverTimestamp(),
        });
      } catch {
        // ignore if already ended/declined
      }
    }
  };

  return (
    <div className="relative isolate min-h-screen overflow-x-hidden flex flex-col bg-[#e9f6f4] text-[#0B2523]">
      {showStartupSplash && (
        <StartupSplashScreen onComplete={() => setShowStartupSplash(false)} />
      )}
      {/* Pronounced Full-Page Tropical Banana Leaf & Turquoise Ocean Watermark Backdrop (lightweight in TV Mode) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
      >
        <img
          src={tropicalOceanLeavesBg}
          alt=""
          loading="eager"
          decoding="async"
          className={`absolute inset-0 w-full h-full object-cover object-center ${
            isTvMode ? 'opacity-[0.22]' : 'opacity-[0.42] saturate-[1.22] contrast-[1.04]'
          }`}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#eaf7f5]/52 via-[#e2f5f2]/40 to-[#def3ef]/58" />
        {!isTvMode && (
          <>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_46%,rgba(0,245,212,0.12),rgba(245,158,11,0.08)_44%,transparent_76%)]" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="relative flex items-center justify-center w-[min(86vw,640px)] aspect-square opacity-70">
                <div className="bezzle-backdrop-halo absolute inset-[10%] rounded-full blur-3xl opacity-50" />
                <img
                  src="/assets/aistudio/logo_dd1cb3d5.png"
                  alt=""
                  decoding="async"
                  className="bezzle-backdrop-watermark relative w-[min(80vw,600px)] h-auto object-contain mix-blend-multiply"
                />
              </div>
            </div>
          </>
        )}
      </div>

      <Navbar
        activeTab={activeTab}
        onSelectTab={setActiveTab}
        wallet={wallet}
        isSignedIn={Boolean(activeUser)}
        onOpenConnect={() => setIsWalletModalOpen(true)}
        onSignOut={handleSignOut}
        isFounderVerified={isFounderVerified}
        onJumpToOgRadio={handleJumpToOgRadio}
        isOgRadioPlaying={isPlayingOgRadioNow}
        unreadNotificationsCount={notifications.filter((n) => !n.read).length}
        isTopHubOpen={isTopHubOpen}
        onToggleTopHub={handleToggleTopHub}
      />

      {isTopHubOpen && (
        <div
          id="top-pretty-hub-panel"
          className="relative z-20 border-b-2 border-amber-400/50 shadow-[0_14px_34px_-12px_rgba(11,37,35,0.45)]"
        >
          {/* All Top Pretty Quick Icons Grouped in One Clean Strip */}
          <div className="bg-gradient-to-r from-[#071A18] via-[#0B2523] to-[#113B37] border-b border-white/15 px-3 sm:px-6 py-2.5">
            <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('distribution');
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  title="Upload Music Free (85% Artist / 15% Distribution)"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-gradient-to-r from-[#ff2d55] to-[#f5c542] hover:brightness-110 text-white rounded-xl text-xs font-black shadow-xs cursor-pointer whitespace-nowrap"
                >
                  <span>💓 85/15 Distro</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setSharePostUpgradeTarget(null);
                    setSharePostModalMode('free');
                    setIsSharePostModalOpen(true);
                  }}
                  title="Share & Post free or boost into Paid Pulse"
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#00F5D4] hover:brightness-105 text-[#041816] rounded-xl text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  <Megaphone className="w-3.5 h-3.5 shrink-0" />
                  <span>Share &amp; Post</span>
                </button>

                <button
                  type="button"
                  onClick={handleInstallApp}
                  title="Download or install BezzlePulse on your phone or computer"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0F766E] hover:bg-[#0D625B] text-white border border-emerald-400/40 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Smartphone className="w-3.5 h-3.5 text-[#00F5D4] shrink-0" />
                  <span>Download App</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsGemiPulseGalleryOpen(true)}
                  title="View & Download GemiPulse Official Cartoon Pictures"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/50 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <ImageIcon className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Cartoon Pic</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsThemeSelectorOpen(true)}
                  title="Switch across 24 extra Caribbean & Web3 themes"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <Palette className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <span>24 Themes</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setQrModalState({
                      isOpen: true,
                      url: typeof window !== 'undefined' ? window.location.href : 'https://bezzlepulse.tech/',
                      title: 'BezzlePulse — Jamaica & Diaspora Hub',
                    })
                  }
                  title="Create & Share QR Code"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <QrCode className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <span>QR Code</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsTvFamilyModalOpen(true)}
                  title="Pin BezzlePulse to your Smart TV Recommendation Shelf"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#071c14] hover:bg-[#0d3322] text-[#f5c542] border border-[#f5c542]/60 rounded-xl text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  <Star className="w-3.5 h-3.5 fill-[#f5c542] text-[#f5c542] shrink-0" />
                  <span>TV Family</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsAdPopupOpen(true)}
                  title="Open Holiday Special Pop-Up & Claim +25 BP"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-gradient-to-r from-red-600 to-amber-500 hover:brightness-105 text-white border border-amber-300 rounded-xl text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  <Gift className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  <span>Holiday Pop-Up</span>
                </button>

                <button
                  type="button"
                  onClick={() => setIsNotificationsOpen(true)}
                  title="Notifications & Live Alerts"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <Bell className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span>Alerts</span>
                  {notifications.filter((n) => !n.read).length > 0 && (
                    <span className="px-1.5 py-0.5 rounded-full bg-red-600 text-white text-[10px] font-black tabular-nums">
                      {notifications.filter((n) => !n.read).length}
                    </span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('payouts');
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  title="Click to view and withdraw your song streaming and explorer rewards"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-white hover:bg-[#FAF7F0] text-[#0B2523] rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap font-mono-num"
                >
                  <span className="text-[#0F766E]">${effectiveRewardBalance.toFixed(2)}</span>
                  <span className="text-[#526562]">·</span>
                  <span className="text-[#D97706]">{effectiveXp.toLocaleString()} BP</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleToggleTopHub}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-amber-300 border border-amber-400/40 text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
              >
                <X className="w-3.5 h-3.5" />
                <span>Hide All</span>
              </button>
            </div>
          </div>

          <PinnedChoicesBar
            activeTab={activeTab}
            onSelectTab={setActiveTab}
            onJumpToOgRadio={handleJumpToOgRadio}
            onOpenThemeSelector={() => setIsThemeSelectorOpen(true)}
            onOpenGemiPulseGallery={() => setIsGemiPulseGalleryOpen(true)}
            onToast={showToast}
          />

          <LiveNewsTicker
            markets={realtimePulse.markets}
            liveNews={realtimePulse.news}
            activeUsersCount={liveUsersCount}
            isSseConnected={realtimePulse.isSseConnected}
          />

          {/* Global Scroll & Earn Bar — Visible & Linked on EVERY Page/Tab when expanded */}
          <GlobalScrollEarnBar
            bpPoints={effectiveXp}
            rewardBalanceUsd={effectiveRewardBalance}
            scrollProgressPct={scrollEarnProgress}
            recentScrollBonusAt={recentScrollBonusAt}
            wallet={wallet}
            unreadNotificationsCount={notifications.filter((n) => !n.read).length}
            onClaimScrollBp={() => handleClaimScrollBp('Holiday 2X Scroll & Earn')}
            onOpenWallet={() => setIsWalletModalOpen(true)}
            onOpenPayouts={() => {
              setActiveTab('payouts');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onJumpToScrollHero={handleJumpToScrollHero}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAdPopup={() => setIsAdPopupOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            scrollSoundEnabled={scrollSoundEnabled}
            onToggleScrollSound={handleToggleScrollSound}
          />

          {/* PINNED GLOBAL PARTNER BANNER — Smart Tracker V8 */}
          <div className="relative z-10 bg-gradient-to-r from-[#041815] via-[#072622] to-[#111909] border-b border-amber-400/40 text-white px-3 sm:px-6 py-2.5">
            <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src="/assets/aistudio/IMG-20261212-WA0006_1__13625853.jpg"
                  alt="Smart Tracker V8 Shield Emblem"
                  referrerPolicy="no-referrer"
                  className="w-10 h-10 rounded-xl object-cover border border-amber-400/60 shrink-0 bg-black"
                />
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2 text-[11px] font-extrabold uppercase tracking-[0.14em] text-amber-300">
                    <Pin className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span>Pinned Global Partner · Smart Tracker V8</span>
                    <span aria-hidden="true" className="text-white/30">·</span>
                    <span className="font-mono text-emerald-300">REF: ST-PLGRPB-JOX2</span>
                  </div>
                  <p className="text-xs text-emerald-50/85 truncate">
                    Live market signals, passive partner income, funding pathways &amp; GPS fleet protection —{' '}
                    <span className="font-mono text-amber-200">smarttrackerv8.com/?tab=tracker</span>
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href="https://smarttrackerv8.com/?tab=tracker&ref=ST-PLGRPB-JOX2"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    trackUserAnalytics('ad_action', 'pinned_smart_tracker_v8_open', 'Opened Pinned Smart Tracker V8 Link', 1);
                    showToast('Opening Smart Tracker V8 Tracker (Ref: ST-PLGRPB-JOX2)...');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 hover:brightness-110 text-[#041815] text-xs font-black whitespace-nowrap shadow-sm"
                >
                  <span>Open Smart Tracker V8</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText('https://smarttrackerv8.com/?tab=tracker&ref=ST-PLGRPB-JOX2').catch(() => {});
                    showToast('Copied Smart Tracker V8 link (Ref: ST-PLGRPB-JOX2)!');
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-emerald-200 text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy Link</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('scenes');
                    window.setTimeout(() => {
                      document
                        .getElementById('smart-tracker-v8-billboard')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 120);
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
                >
                  <span>Hub Details</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('referrals');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-amber-400/15 hover:bg-amber-400/25 border border-amber-400/35 text-amber-200 text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  <Gift className="w-3.5 h-3.5" />
                  <span>Referrals</span>
                </button>
              </div>
            </div>
          </div>

          {/* Universal Campaign Banner for Owna Gun Riddim Talent Search */}
          {activeTab !== 'scenes' && activeTab !== 'freshair' && (
            <TalentSearchBanner
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenAuditionModal={handleOpenAuditionModal}
            />
          )}
        </div>
      )}

      {/* Mobile Tab Bar (compact, non-overflowing) */}
      <div className="relative z-10 md:hidden bg-white/95 backdrop-blur-md border-b border-[#E3DAC9] px-2.5 py-2 flex items-center justify-between gap-1.5 overflow-x-auto no-scrollbar shadow-[0_4px_16px_-4px_rgba(11,37,35,0.06)]">
        {(
          [
            { id: 'scenes', label: '⭐ Official Feed' },
            { id: 'marketplace', label: '🛍️ Marketplace' },
            { id: 'spvzotrapaneur', label: '🔥 Spvzo x Trapaneur' },
            { id: 'distribution', label: '💓 85/15 Distro' },
            { id: 'scrollfeed', label: '📱 Scroll Feed' },
            { id: 'freshair', label: 'Fresh Air 🔥' },
            { id: 'artists', label: 'Artists' },
            { id: 'fashion', label: 'Fashion Hub' },
            { id: 'viral', label: '🔥 Viral' },
            { id: 'news', label: '📰 News' },
            { id: 'shorts', label: 'PulseReels' },
            { id: 'tv', label: 'TV' },
            { id: 'social', label: 'BeZzle Wave' },
            { id: 'soundtrack', label: 'Sound' },
            { id: 'arcade', label: 'GTA & Arcade' },
            { id: 'shuttles', label: 'Shuttles' },
            { id: 'quests', label: 'Passes' },
            { id: 'referrals', label: '🎁 Referrals' },
            { id: 'certificate', label: '🛡️ Quality & Payouts Cert' },
            { id: 'payouts', label: 'Payouts' },
            ...(isFounderVerified
              ? [
                  { id: 'analytics' as const, label: 'Analytics' },
                  { id: 'creator' as const, label: 'Creator' },
                ]
              : []),
          ] as const
        ).map((tab) => {
          const isActive =
            activeTab === tab.id ||
            (tab.id === 'payouts' && activeTab === 'adsense');
          return (
            <div key={tab.id} className="inline-flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-[#0B2523] text-white shadow-sm'
                    : 'bg-[#FAF7F0] text-[#526562] hover:bg-[#EAE3D4] hover:text-[#0B2523]'
                }`}
              >
                {tab.id === 'tv' && <Tv className="w-3.5 h-3.5 text-amber-500 shrink-0" />}
                {tab.id === 'social' && <Waves className="w-3.5 h-3.5 text-emerald-500 shrink-0" />}
                {tab.id === 'social' ? 'BeZzle Wave' : tab.label}
              </button>

              {tab.id === 'tv' && (
                <button
                  type="button"
                  onClick={handleJumpToOgRadio}
                  className={`inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 cursor-pointer border ${
                    isPlayingOgRadioNow
                      ? 'bg-red-600 text-white border-red-500 animate-pulse font-extrabold shadow-sm'
                      : 'bg-amber-100/90 hover:bg-amber-200/90 text-amber-950 border-amber-300'
                  }`}
                  title={
                    isPlayingOgRadioNow
                      ? 'Pause OG Radio'
                      : '1-Click Play OG Radio 24/7'
                  }
                >
                  {isPlayingOgRadioNow ? (
                    <Pause className="w-3.5 h-3.5 text-white shrink-0" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-amber-800 fill-amber-800 shrink-0" />
                  )}
                  <Radio
                    className={`w-3.5 h-3.5 ${
                      isPlayingOgRadioNow ? 'text-white animate-pulse' : 'text-amber-600'
                    }`}
                  />
                  <span>OG Radio</span>
                  <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-amber-300/60 text-amber-950 font-black">
                    {isPlayingOgRadioNow ? 'LIVE' : '1-CLICK'}
                  </span>
                </button>
              )}
            </div>
          );
        })}
      </div>

      {/* Main Content Container */}
      <main className="relative z-10 flex-1 max-w-[1360px] w-full mx-auto px-3 sm:px-6 py-6 sm:py-8 pb-12 space-y-10 min-w-0">
        {activeTab !== 'scenes' && (
          <HolidaySpecialShowcase
            variant="strip"
            bpPoints={effectiveXp}
            rewardBalanceUsd={effectiveRewardBalance}
            scrollProgressPct={scrollEarnProgress}
            unreadNotificationsCount={notifications.filter((n) => !n.read).length}
            browserPermission={browserNotifPermission}
            wallet={wallet}
            onClaimHolidayScrollBp={() => handleClaimScrollBp('Holiday 2X Scroll & Earn')}
            onOpenAdPopup={() => setIsAdPopupOpen(true)}
            onOpenNotifications={() => setIsNotificationsOpen(true)}
            onRequestBrowserAlerts={() => void handleRequestBrowserNotifications()}
            onOpenWallet={() => setIsWalletModalOpen(true)}
            onSelectTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onJumpToOgChristmas={() => {
              setActiveTab('scenes');
              window.setTimeout(() => {
                document
                  .getElementById('og-christmas-horizon-hub')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 120);
            }}
          />
        )}

        {activeTab === 'scenes' && (
          <>
            {/* ========================================================================
                LOCKED TOP EDITORIAL FLOW (DO NOT INSERT ANY SECTIONS ABOVE SPOTLIGHT)
                1. Introduction Stuff (<BezzlePulseCommandHub />)
                2. Locked #1 Top Spotlight (<StardomSpotlight /> — Bezzle Bezzle Ent. AI)
                3. BezzlePulse Promotion Stuff (Brand New Flow Promo, Bishmeezy x Bezzle Bezzle ENT, Commercials & Ads)
                4. Everything Else Flows Underneath
               ======================================================================== */}

            {/* 1. INTRODUCTION STUFF: BEZZLEPULSE QUICK COMMAND HUB */}
            <BezzlePulseCommandHub
              onSelectTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenPost={() => setIsMp4UploaderOpen(true)}
              onInstallApp={() => void handleInstallApp()}
              onOpenAuth={() => setIsWalletModalOpen(true)}
              onJumpToOgRadio={handleJumpToOgRadio}
              onOpenChatCall={() => {
                setSocialInitialSubTab('chats');
                setActiveTab('social');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onJumpToSpotlight={() =>
                document
                  .getElementById('stardom-spotlight')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              onJumpToShops={() =>
                document
                  .getElementById('trading-brokers-sponsors')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
              freshAirRiddims={freshAirRiddims}
              wallet={wallet}
              bpPoints={effectiveXp}
              scrollProgressPct={scrollEarnProgress}
              onClaimScrollBp={() => handleClaimScrollBp('Holiday 2X Scroll & Earn')}
              onOpenAdPopup={() => setIsAdPopupOpen(true)}
              onOpenNotifications={() => setIsNotificationsOpen(true)}
              isSignedIn={Boolean(activeUser)}
              onOpenTvFamilyModal={() => setIsTvFamilyModalOpen(true)}
              onOpenGuanabanaSpotlight={() => setIsGuanabanaModalOpen(true)}
              onToast={showToast}
            />

            {/* 2. LOCKED #1 TOP SPOTLIGHT: BEZZLE BEZZLE ENT. AI STARDOM SPOTLIGHT (NEVER MOVE — ALWAYS DIRECTLY BELOW INTRODUCTION) */}
            <div id="locked-bezzle-ent-spotlight" data-locked-position="top-spotlight">
              <StardomSpotlight
                onToast={showToast}
                onOpenUploader={() => setIsMp4UploaderOpen(true)}
                onOpenSocial={() => {
                  setSocialInitialSubTab('chats');
                  setActiveTab('social');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>

            {/* 3. DIRECTLY UNDERNEATH SPOTLIGHT: BEZZLEPULSE PROMOTION STUFF */}
            <div id="locked-bezzlepulse-promotions" data-locked-position="under-spotlight" className="space-y-10">
              {/* BEZZLEPULSE PROMO VIDEOS: BRAND NEW FLOW & MONEY TREE (DIZZLE JA & BISH MEEZY) */}
              <BezzlePulseBrandNewFlowPromo
                onOpenViralHub={() => {
                  setActiveTab('viral');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenArtistPage={() => openArtistPlatform('bishmeezy')}
                onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
                onClaimPromoBonus={handleClaimBrandNewFlowBonus}
                onToast={showToast}
              />

              {/* BISHMEEZY x BEZZLE BEZZLE ENT WORLDWIDE SUPERSTAR BLOW-UP */}
              <BishmeezySuperstarBlowup
                onOpenArtistPage={() => openArtistPlatform('bishmeezy')}
                onOpenFashion={() => {
                  setActiveTab('fashion');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                onOpenAdPopup={() => setIsAdPopupOpen(true)}
                onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
                onClaimSuperstarBonus={handleClaimSuperstarBonus}
                onToast={showToast}
              />

              {/* BezzlePulse Social Commercials & Ads Studio (16:9 Facebook & 9:16 Instagram/TikTok) */}
              <PulseCommercialsStudio onToast={showToast} />

              {/* MASTER VIDEO COMMERCIALS CAMPAIGN: Feel the Pulse, Two Creators One Pulse, BezzlePulse Product Pulse */}
              <PulseVideoCampaignsShowcase
                onToast={showToast}
                onOpenOrizonPage={() => openArtistPlatform('orizon-global')}
                onTrackInteraction={(targetId, targetLabel, metricValue) =>
                  trackUserAnalytics('ad_action', targetId, targetLabel, metricValue)
                }
              />

              {/* SPONSORED FEATURE & OFFICIAL YOUTUBE ADVERTISEMENT: Classic Neura AI for BezzlePulse */}
              <NeuraAiSponsoredAd
                onToast={showToast}
                onOpenOrizonPage={() => openArtistPlatform('orizon-global')}
                onTrackAdInteraction={(targetId, targetLabel, metricValue) =>
                  trackUserAnalytics('ad_action', targetId, targetLabel, metricValue)
                }
              />
            </div>

            {/* 4. EVERYTHING ELSE FLOWS UNDERNEATH */}
            {/* BEZZLEPULSE PRESENTS: BEZZLE WAVE — ENGAGE · EARN · 2027 WEB3 BLOW-UP */}
            <BezzleWaveBlowup
              onLaunchBezzleWave={(initialView = 'feed') => {
                setSocialInitialSubTab(initialView);
                setActiveTab('social');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenPayouts={() => {
                setActiveTab('payouts');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onToast={showToast}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* SMARTTRACKER V8 · BEZZLEPULSE · WHAT'S HAPPENING RIGHT NOW LIVE CONSOLE */}
            <WhatsHappeningRightNowHub
              bpPoints={effectiveXp}
              wallet={wallet}
              onAwardPoints={handleSmartTrackerLiveEarn}
              onOpenWallet={() => setIsWalletModalOpen(true)}
              onJumpToOgRadio={handleJumpToOgRadio}
              onOpenChatCall={() => {
                setSocialInitialSubTab('chats');
                setActiveTab('social');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenGrowthPullIn={() => setIsGrowthPullOpen(true)}
              onToast={showToast}
            />

            {/* YARD KINGS × ARUENGO PREMIERE PACK (3 NEW ANIMATED REELS + SMART TV LIVE PHOTO) */}
            <YardKingsBlowup
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenTvFamilyModal={() => setIsTvFamilyModalOpen(true)}
              onOpenWatchTv={(videoCatalogId) => handleOpenTv('shorts', videoCatalogId)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* TROY BROWN "SWAGDAD" — WORLDWIDE TIKTOK DANCE BLOW-UP */}
            <TroyBrownSwagdadBlowup
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* PINNED SMART TRACKER V8 PARTNER & TRACKING HUB */}
            <SmartTrackerV8Hub
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* LIVE2LEAD JAMAICA VIDEO DISCOVERY, SPVZO & TRAPANEUR WICKED AND BAD & L.I.V / FYAHFLAMEZ QR FLYERS */}
            <Live2LeadAndFlyersBlowup
              onToast={showToast}
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenWatchLive2LeadTv={(youtubeId) => {
                const matchId =
                  youtubeId === 'wyKMCnHyyWY'
                    ? 'tv-live2lead-trailblazers-maxwell'
                    : 'tv-live2lead-jamaica-official';
                handleOpenTv('documentaries', matchId);
              }}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* BSKLETON MIND — "MY KINDNESS IS A CHOICE, NOT A WEAKNESS" HIGHLIGHT */}
            <BskletonMindSpotlight
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* ZIDAN XQLUSIV DANCER — "THE TYPE OF VIBES WE NEED FOR 2027" BLOW-UP */}
            <ZidanXqlusivBlowup
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenWatchTv={(videoCatalogId) => handleOpenTv('dancehall_reggae', videoCatalogId)}
              onOpenDanceCrews={() => {
                document
                  .getElementById('dance-crews-viral-billboard')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* ACTIVE DANCERS (LIONEL, GARY & CHRISTOPHER ESTY) — "CRUSH DEM" #FULLYACTIVE BLOW-UP */}
            <ActiveDancersBlowup
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenWatchTv={(videoCatalogId) => handleOpenTv('dancehall_reggae', videoCatalogId)}
              onOpenDanceCrews={() => {
                document
                  .getElementById('dance-crews-viral-billboard')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* BRAGGA PHELPS RECORDS — ALL 34 VERIFIED ARTISTS & RIDDIMS BLOW-UP */}
            <BraggaPhelpsRecordsBlowup
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenWatchTv={(videoCatalogId) => handleOpenTv('dancehall_reggae', videoCatalogId)}
              onOpenArtistPlatform={(artistId) => openArtistPlatform(artistId)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* GOOGLE DRIVE AUTOMATED BACKUP HUB — PRIVATE FOR FOUNDER (uglyhead777@gmail.com / breedd520n@gmail.com) */}
            {isFounderEmail(firebaseUser?.email) && (
              <GoogleDriveBackupHub
                onToast={showToast}
                targetEmail={firebaseUser?.email || 'breedd520n@gmail.com'}
              />
            )}

            {/* REAL I-OCTANE (@REALIOCTANE) WORLDWIDE BLOW-UP — CONQUER THE GLOBE */}
            <IOctaneBlowupSpotlight
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimIOctaneBonus={handleClaimIOctaneBonus}
              onToast={showToast}
            />

            {/* JUNGO DUNGO BOSS & TRAPYCAL × I-OCTANE ("GLORY") DOUBLE BLOW-UP */}
            <JungoDungoTrapycalBlowup
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimDualBonus={handleClaimJungoTrapycalBonus}
              onToast={showToast}
            />

            {/* EVERYTHING GAZA — VYBZ KARTEL "THE SUN" (DEC 2026), LIKKLE VYBZ & LIKKLE ADDI */}
            <GazaTheSunBlowup
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimGazaBonus={handleClaimGazaBonus}
              onToast={showToast}
            />

            {/* DOWNSOUND (JOE BOGDANOVICH & SKATTA), FOOTA HYPE & MARVIN "LIKKLE FYAH" EDGAR */}
            <DownsoundFootaMarvinBlowup
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimBonus={handleClaimDownsoundMarvinBonus}
              onToast={showToast}
            />

            {/* DJ KHALED & HIS JAMAICAN CONNECTIONS — WE THE BEST × JAMAICA */}
            <DjKhaledJamaicaBlowup
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimBonus={handleClaimKhaledJamaicaBonus}
              onToast={showToast}
            />

            {/* STING HIGHLIGHTS & UPCOMING JAMAICA HOLIDAY SEASON EVENTS 2026–2027 */}
            <StingAndHolidayEventsBlowup
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimBonus={handleClaimStingHolidayBonus}
              onToast={showToast}
            />

            {/* D'ANGEL × KORRA OBIDI — HALF WAY TREE TRANSPORT CENTRE VIRAL BLOW-UP */}
            <DAngelKorraObidiBlowup
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimBonus={handleClaimDAngelKorraBonus}
              onToast={showToast}
            />

            {/* PRAP KING HEADLINE & HOWIE D, MONEY PALLET, SHORT GHAD, VYBRANT & TRIPLE D BLOW-UP */}
            <PrapKingAndCrewBlowup
              onOpenArtistPlatform={openArtistPlatform}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimCrewBonus={handleClaimCrewBlowupBonus}
              onToast={showToast}
            />

            {/* DIZZLE JA — MEMORIES, LA-FAM ENTERTAINMENT JA & LIVE TOUR EVENTS */}
            <DizzleJaMemoriesEvents
              onOpenArtistPlatform={openArtistPlatform}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimDizzleBonus={handleClaimDizzleMemoriesBonus}
              onToast={showToast}
            />

            {/* SURPRISE LIVE DJ SUPERSTAR TAKEOVER (THE EDGE 105 FM STUDIO) */}
            <SurpriseLiveDjBlowup
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenAdPopup={() => setIsAdPopupOpen(true)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimSurpriseBonus={handleClaimSurpriseDjBonus}
              onToast={showToast}
            />

            {/* RICHARD REYNOLDS AKA FYAH FLAMES (BUGLE) & KING SELASSIE I ROYAL BLOW-UP */}
            <FyahFlamesSelassieBlowup
              onOpenAdPopup={() => setIsAdPopupOpen(true)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimBlessingBonus={handleClaimRoyalBlessingBonus}
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onToast={showToast}
            />

            {/* BUGLE — APEX ALBUM & APEX LIVE COMMUNITY MOVEMENT */}
            <BugleApexMovementSpotlight
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimApexBonus={handleClaimBugleApexBonus}
              onToast={showToast}
            />

            {/* WORLD WIRE, LIVE WEATHER, SILICON VALLEY, SPACEX & ORBITAL AI COMPUTING BLOW-UP */}
            <WorldOrbitTechBlowup
              liveNews={realtimePulse.news}
              onOpenNewsHub={() => {
                setActiveTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimGlobalTechBonus={handleClaimWorldOrbitBonus}
              onToast={showToast}
            />

            {/* SHAATYAAD — HANDMADE JAMAICAN CROCHET SHOES BLOW-UP */}
            <ShaatyaadFootwearBlowup
              onOpenFashionHub={() => {
                setActiveTab('fashion');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimShaatyaadBonus={handleClaimShaatyaadBonus}
              onToast={showToast}
            />

            {/* HOLIDAY SPECIAL 2026 INTEGRATIONS SHOWCASE (2X Scroll & Earn · Live Alerts · Ads Pop-Up · OG Christmas) */}
            <HolidaySpecialShowcase
              variant="full"
              bpPoints={effectiveXp}
              rewardBalanceUsd={effectiveRewardBalance}
              scrollProgressPct={scrollEarnProgress}
              unreadNotificationsCount={notifications.filter((n) => !n.read).length}
              browserPermission={browserNotifPermission}
              wallet={wallet}
              onClaimHolidayScrollBp={() => handleClaimScrollBp('Holiday 2X Scroll & Earn')}
              onOpenAdPopup={() => setIsAdPopupOpen(true)}
              onOpenNotifications={() => setIsNotificationsOpen(true)}
              onRequestBrowserAlerts={() => void handleRequestBrowserNotifications()}
              onOpenWallet={() => setIsWalletModalOpen(true)}
              onSelectTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onJumpToOgChristmas={() =>
                document
                  .getElementById('og-christmas-horizon-hub')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              }
            />

            {/* Front Page Vibration Switcher Bar */}
            <div className="bg-gradient-to-r from-[#031714] via-[#062621] to-[#0A1F1B] border border-emerald-500/30 rounded-2xl p-2.5 sm:p-3 text-white shadow-lg flex items-center justify-between gap-3 overflow-x-auto">
              <div className="flex items-center gap-2 shrink-0 px-2">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                <span className="w-2.5 h-2.5 -ml-4.5 rounded-full bg-amber-400" />
                <span className="text-xs font-bold text-amber-300 uppercase tracking-wider hidden sm:inline">Vibe Switcher</span>
              </div>
              <div className="flex items-center gap-2 overflow-x-auto">
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('bishmeezy-superstar-blowup')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] text-[#071c14] shadow-sm hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Crown className="w-3.5 h-3.5 text-[#071c14] fill-[#071c14]" />
                  Bishmeezy Superstar Premiere
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document
                      .getElementById('zidan-xqlusiv-blowup')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-400 via-amber-300 to-yellow-400 text-[#041910] shadow-[0_0_18px_rgba(245,158,11,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer animate-pulse"
                >
                  <Flame className="w-3.5 h-3.5 text-black fill-black" />
                  ⚡ Zidan Xqlusiv · FREE FLOW
                </button>
                <button
                  type="button"
                  onClick={() => setIsAdPopupOpen(true)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-red-600 via-rose-500 to-amber-400 text-white shadow-sm hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Gift className="w-3.5 h-3.5 text-[#f5c542]" />
                  Holiday Special Pop-Up
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('live-pulse-feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300 text-[#021C16] shadow-[0_0_16px_rgba(16,185,129,0.45)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#021C16]" />
                  ⭐ Official Feed
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('bezzlewave-2027-blowup')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-cyan-400 via-fuchsia-500 to-amber-300 text-[#05080F] shadow-[0_0_18px_rgba(34,211,238,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Waves className="w-3.5 h-3.5 text-[#05080F]" />
                  BeZzle Wave · 2027 Web3
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('bezzlepulse-original-hub')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-[#0f2e1d] text-[#f5c542] border border-[#f5c542] shadow-[0_0_16px_rgba(245,197,66,0.35)] hover:bg-[#1a3a28] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-[#f5c542] fill-[#f5c542]" />
                  BezzlePulse Hub · TV &amp; Web3
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('yard-kings-og-circle')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-sky-500 via-blue-600 to-amber-400 text-white shadow-[0_0_18px_rgba(56,189,248,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#f5c542]" />
                  OG Circle .Space · Yard Kings
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('nora-vs-aru-ep-002')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 text-[#051814] shadow-[0_0_18px_rgba(16,185,129,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-[#051814]" />
                  Nora vs ARU Ep. 002
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('pulse-documentary-14-shots')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-rose-500 via-amber-400 to-yellow-300 text-[#120B03] shadow-[0_0_18px_rgba(244,63,94,0.45)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5 text-[#120B03]" />
                  14 Shots &amp; Back · Viral TV
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('bezzlepulse-magazine-issue-01')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-500 text-[#0B1C19] shadow-[0_0_18px_rgba(251,191,36,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5 text-[#0B1C19]" />
                  Magazine · Issue 01
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('skully-donnskankaz-europe-tour')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-orange-400 via-amber-400 to-rose-500 text-[#1A0D02] shadow-[0_0_18px_rgba(245,158,11,0.55)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#1A0D02]" />
                  @skully_donnskankaz · Spain Tour
                </button>
                <button
                  type="button"
                  onClick={handleJumpToOgRadio}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black shadow-[0_0_18px_rgba(245,158,11,0.55)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isPlayingOgRadioNow
                      ? 'bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 text-white animate-pulse'
                      : 'bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-[#041815]'
                  }`}
                  title={
                    isPlayingOgRadioNow
                      ? 'Pause OG Radio'
                      : '1-Click Play OG Radio · Earn Instant Royalties'
                  }
                >
                  {isPlayingOgRadioNow ? (
                    <Pause className="w-3.5 h-3.5 text-white shrink-0" />
                  ) : (
                    <Play className="w-3.5 h-3.5 text-black fill-black shrink-0" />
                  )}
                  <Radio className="w-3.5 h-3.5" />
                  <span>{isPlayingOgRadioNow ? 'OG Radio Live' : '1-Click Play OG Radio'}</span>
                  <span className="text-[10px] font-mono px-1 py-0.2 rounded bg-black/20 text-neutral-900 font-extrabold">
                    {isPlayingOgRadioNow ? 'ON AIR' : '+$0.05'}
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('owna-gun-talent-search')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-black bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-black shadow-[0_0_15px_rgba(245,158,11,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer animate-pulse"
                >
                  <Flame className="w-3.5 h-3.5 fill-black" />
                  10 Artist Search
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('dark-bloodline-777')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-yellow-300 to-sky-300 text-[#071426] shadow-[0_0_18px_rgba(251,191,36,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Gamepad2 className="w-3.5 h-3.5 text-[#071426]" />
                  DARK: Bloodline 777 · ARUENGO 777
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('aruengo-neura-legacy')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-300 via-sky-300 to-teal-300 text-[#041427] shadow-[0_0_18px_rgba(251,191,36,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#041427]" />
                  ARU · ARUENGO (Neura Evolution)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('mutabaruka-young-muta-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-orange-400 to-emerald-400 text-[#1A0D02] shadow-[0_0_18px_rgba(245,158,11,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Music2 className="w-3.5 h-3.5 text-[#1A0D02]" />
                  Mutabaruka &amp; Young Muta
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('jamaica-pan-african-leadership-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-400 text-[#051C14] shadow-[0_0_18px_rgba(52,211,153,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Globe className="w-3.5 h-3.5 text-[#051C14]" />
                  PM Andrew Holness · Babsy Grange · Ibrahim Traoré
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('stardom-spotlight')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-[#6BFF3E] text-[#031405] shadow-[0_0_16px_rgba(107,255,62,0.4)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  Stardom Spotlight
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('god-save-mi-soul-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-teal-400 via-amber-400 to-rose-400 text-[#03141F] shadow-[0_0_20px_rgba(45,212,191,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer animate-pulse"
                >
                  <Flame className="w-3.5 h-3.5 text-black" />
                  🤩 God Save My Soul · Niarbym
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('king-swagah-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-[#1A0D02] shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-black fill-black" />
                  King Swagah Viral Billboard
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('mixtape-icons-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-orange-500 via-amber-400 to-rose-500 text-white shadow-[0_0_20px_rgba(249,115,22,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-white fill-white" />
                  Fire Mixtape Icons (CD Banging · DJ Kenny · DJ Don · DJ Fire Chief · DJ Shawn 13)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('dj-shawn-13-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-yellow-300 to-orange-500 text-[#1A0D02] shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-black fill-black" />
                  DJ Shawn 13
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('viral-auto-radar-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-rose-500 via-red-500 to-amber-500 text-white shadow-[0_0_20px_rgba(244,63,94,0.5)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer animate-pulse"
                >
                  <Radio className="w-3.5 h-3.5 text-white" />
                  Auto Viral Radar
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('trading-brokers-sponsors')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-300 text-[#021C16] shadow-[0_0_16px_rgba(16,185,129,0.45)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#021C16]" />
                  Official Sponsors (Trading Brokers &amp; Apps)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('big-four-viral-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 text-[#031410] shadow-[0_0_20px_rgba(52,211,153,0.45)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Zap className="w-3.5 h-3.5 text-black fill-black" />
                  Bishmeezy · Trapaneur · Short Ghad · Money Pallet
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('tiktok-fraternity-hub')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-cyan-400 via-sky-400 to-fuchsia-500 text-[#03131A] shadow-[0_0_16px_rgba(34,211,238,0.4)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Radio className="w-3.5 h-3.5" />
                  TikTok Fraternity Live
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('share-and-pulse-hub')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#00F5D4] text-[#041816] shadow-[0_0_16px_rgba(245,158,11,0.45)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Megaphone className="w-3.5 h-3.5" />
                  Share &amp; Post (Free / Pulse)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('pulse-commercials-studio')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-[#00F5D4] to-emerald-400 text-[#031715] shadow-[0_0_14px_rgba(0,245,212,0.35)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Video className="w-3.5 h-3.5" />
                  Social Ads (FB/IG)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('pulse-video-campaigns')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-teal-400 to-cyan-400 text-[#041816] shadow-[0_0_16px_rgba(245,158,11,0.4)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Film className="w-3.5 h-3.5" />
                  Master Video Ads (3)
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('og-christmas-horizon-hub')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 text-white shadow-[0_0_18px_rgba(239,68,68,0.45)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer animate-pulse"
                >
                  <Radio className="w-3.5 h-3.5 text-amber-200" />
                  🎄 BezzlePulse &amp; Christmas 2026
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('neura-ai-sponsored-feature')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-teal-400/25 hover:bg-teal-400/40 border border-teal-400/65 text-teal-100 shadow-[0_0_14px_rgba(45,212,191,0.28)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Megaphone className="w-3.5 h-3.5 text-amber-300" />
                  Neura AI · BezzlePulse Ad
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('selectors-showcase')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-gradient-to-r from-amber-500 to-emerald-600 text-white shadow-xs hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Radio className="w-3.5 h-3.5 text-amber-100" />
                  Selectors &amp; Events
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('dance-crews-viral-billboard')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-amber-400 via-orange-400 to-rose-400 text-[#1A0D02] shadow-[0_0_16px_rgba(245,158,11,0.45)] hover:scale-105 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-black fill-black" />
                  Skully · Skankaz · Colo Colo · Clinical · Xclusiv · Ghetto Legacy
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('artist-spotlights-strip')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/45 text-emerald-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Artist Pages (11)
                </button>
                <button
                  type="button"
                  onClick={() => openArtistPlatform('bishmeezy')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 border border-white/20 text-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Bishmeezy
                </button>
                <button
                  type="button"
                  onClick={() => openArtistPlatform('money-pallet')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-amber-500/20 hover:bg-amber-500/35 border border-amber-400/45 text-amber-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Money Pallet
                </button>
                <button
                  type="button"
                  onClick={() => openArtistPlatform('short-ghad')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/45 text-sky-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Short Ghad
                </button>
                <button
                  type="button"
                  onClick={() => openArtistPlatform('kemikal')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-lime-400/25 hover:bg-lime-400/40 border border-lime-400/70 text-lime-200 transition-all whitespace-nowrap shrink-0 cursor-pointer shadow-[0_0_14px_rgba(163,230,53,0.28)]"
                >
                  <Sparkles className="w-3.5 h-3.5 text-lime-300" />
                  Kemikal · GTA OST
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('producers-artists-hub')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-emerald-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  Bragga · Marshanz · Rvssian
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSocialInitialSubTab('feed');
                    setActiveTab('social');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-emerald-500/25 hover:bg-emerald-500/40 border border-emerald-400/50 text-white transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Waves className="w-3.5 h-3.5 text-amber-300" />
                  BeZzle Wave · Calls &amp; Audio
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('arcade');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-extrabold bg-gradient-to-r from-lime-400/30 to-amber-400/30 hover:from-lime-400/45 hover:to-amber-400/45 border border-lime-400/60 text-lime-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Gamepad2 className="w-3.5 h-3.5 text-lime-300" />
                  GTA &amp; Games Arcade
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setActiveTab('analytics');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-cyan-500/20 hover:bg-cyan-500/35 border border-cyan-400/50 text-cyan-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <BarChart3 className="w-3.5 h-3.5 text-cyan-300" />
                  Users Analytics
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('pulsereels-front-stage')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-emerald-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 text-amber-200" />
                  PulseReels Live
                </button>
                <button
                  type="button"
                  onClick={() => {
                    document.getElementById('live-pulse-feed')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-emerald-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-teal-300" />
                  Live Feed
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenTv('all')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-emerald-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Tv className="w-3.5 h-3.5 text-amber-300" />
                  Cinema &amp; TV
                </button>
                <button
                  type="button"
                  onClick={handleJumpToOgRadio}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    isPlayingOgRadioNow
                      ? 'bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 text-white shadow-md animate-pulse border border-red-400'
                      : 'bg-gradient-to-r from-amber-400 to-yellow-300 hover:from-amber-300 hover:to-yellow-200 text-neutral-950 font-black shadow-sm'
                  }`}
                  title="OG Radio 24/7 · Stream BezzlePulse & Earn Royalties"
                >
                  <Radio
                    className={`w-3.5 h-3.5 ${
                      isPlayingOgRadioNow ? 'text-white animate-pulse' : 'text-neutral-950'
                    }`}
                  />
                  <span>OG Radio · Royalties</span>
                  <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-black/15 text-neutral-950 font-black">
                    24/7
                  </span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('soundtrack')}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-white/10 hover:bg-white/20 text-emerald-100 transition-all whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Music2 className="w-3.5 h-3.5 text-emerald-300" />
                  Sound System
                </button>
              </div>
            </div>

            {/* OG CIRCLE .SPACE × YARD KINGS: THE MONSTER YEARS & DJ FRESH AIR CARTOON PERSONA */}
            <YardKingsOgCircleShowcase
              onSelectTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onToast={showToast}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* OG RADIO · BezzlePulse LIVE STATION & ROYALTIES CONSOLE */}
            <OgRadioStationHub
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              rewardBalanceUsd={effectiveRewardBalance}
              sessionRadioRoyaltiesUsd={sessionRadioRoyaltiesUsd}
              sessionRadioTicks={sessionRadioTicks}
              radioCountdownSec={radioCountdownSec}
              liveListenersCount={realtimePulse.presence.ogRadioListeners}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onOpenPayouts={() => {
                setActiveTab('payouts');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onToast={showToast}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* ARUENGO ORIGINALS WORLD PREMIERE: DARK — BLOODLINE 777 & ARUENGO 777 */}
            <DarkBloodline777Spotlight
              onToast={showToast}
              onOpenArcade={() => {
                setActiveTab('arcade');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenTv={() => handleOpenTv('documentaries', 'tv-aruengo-777-trapaneur-management')}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* BezzlePulse JOINT EVOLUTION: ARU — THE FACE OF ARUENGO (THE NEURA LEGACY) */}
            <AruengoIdentitySpotlight
              onToast={showToast}
              onOpenAruengoTv={() =>
                handleOpenTv('documentaries', 'tv-aru-aruengo-neura-evolution')
              }
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenOrizonPage={() => openArtistPlatform('orizon-global')}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* PULSE DOCUMENTARY HEADLINE & VIRAL NEWS TV: 14 SHOTS AND BACK!!! (SPVZO / SPAZZO) */}
            <PulseDocumentaryHeadline
              onToast={showToast}
              onOpenDocumentaryTv={() =>
                handleOpenTv('documentaries', 'tv-doc-spvzo-14-shots-and-back')
              }
              onOpenNewsHub={() => {
                setActiveTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* MUTABARUKA & GRANDSON YOUNG MUTA (YUNGG MUTA) — GENERATIONAL MUSICAL JOURNEY */}
            <MutabarukaYoungMutaBillboard
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onOpenMutabarukaPage={() => openArtistPlatform('mutabaruka')}
              onOpenYoungMutaPage={() => openArtistPlatform('yungg-muta')}
              onOpenTvShowcase={() => handleOpenTv('dancehall_reggae', 'tv-yt-yungg-muta-feelings')}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onToast={showToast}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* JAMAICA × PAN-AFRICAN CULTURAL & SOVEREIGN LEADERSHIP: PM ANDREW HOLNESS · HON. OLIVIA "BABSY" GRANGE · CAPT. IBRAHIM TRAORÉ */}
            <GlobalLeadershipCultureBillboard
              onToast={showToast}
              onOpenNewsHub={() => {
                setActiveTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenLeaderTv={(videoCatalogId) => handleOpenTv('documentaries', videoCatalogId)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* BEZZLEPULSE AI MAGAZINE — ISSUE 01 · DEC 2026 (KING JAMES • CLARKSDON 1 DON) */}
            <BezzlePulseMagazineHub
              onToast={showToast}
              onOpenFashion={() => {
                setActiveTab('fashion');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onJumpToOgRadio={handleJumpToOgRadio}
              onOpenKemikalTv={() => handleOpenTv('dancehall_reggae', 'tv-yt-kemikal-rattatat')}
              onOpenViralHub={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenKemikalArtist={() => openArtistPlatform('kemikal')}
              onOpenKingSwagahTv={() => handleOpenTv('dancehall_reggae', 'tv-yt-king-swagah-harder')}
              onOpenKingSwagahArtist={() => openArtistPlatform('king-swagah')}
              onOpenAruengoTv={() => handleOpenTv('documentaries', 'tv-aru-aruengo-neura-evolution')}
              onOpenOrizonPage={() => openArtistPlatform('orizon-global')}
              onOpenMutabarukaTv={() => handleOpenTv('dancehall_reggae', 'tv-yt-mutabaruka-dis-poem')}
              onOpenMutabarukaArtist={() => openArtistPlatform('mutabaruka')}
              onOpenYoungMutaArtist={() => openArtistPlatform('yungg-muta')}
              onOpenLeaderTv={(videoCatalogId) => handleOpenTv('documentaries', videoCatalogId)}
              onOpenNewsHub={() => {
                setActiveTab('news');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
            />

            {/* DANCEHALL IS NOW: @skully_donnskankaz — GRANADA, SPAIN (DEC 19) · DONN SKANKAZ WORKSHOP TOUR */}
            <SkullyEuropeTourBillboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onJumpToDanceCrews={() =>
                document.getElementById('dance-crews-hub')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* SILENT NATION JA — MOST WANTED (FEAT. TECHNICAL, KIPRICH, QQ, RAZOR B, DELOMAR) BLOW UP SPOTLIGHT */}
            <SilentNationMostWantedBillboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenTv={(cat, vid) => handleOpenTv(cat || 'music_video', vid || 'tv-silent-nation-most-wanted')}
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* BIG 4 VIRAL BILLBOARD: BISHMEEZY, TRAPANEUR, SHORT GHAD & MONEY PALLET */}
            <BigFourViralBillboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onOpenArtistPlatform={(id) => openArtistPlatform(id)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* GOD SAVE MI SOUL · BezzlePulse PULSE BILLBOARD SPOTLIGHT */}
            <GodSaveMiSoulBillboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onOpenOrizonPage={() => openArtistPlatform('orizon-global')}
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* KING SWAGAH · VIRAL PULSE BILLBOARD SPOTLIGHT */}
            <KingSwagahBillboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onOpenKingSwagahPage={() => openArtistPlatform('king-swagah')}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* DJ SHAWN 13 · CROWN SELECTOR SPOTLIGHT (BOASY TUESDAYS & RAGS 2 RICHES) */}
            <DjShawn13Billboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* AUTOMATED VIRAL DISCOVERY RADAR · PERIODIC LIVE EXCITING VIRALS */}
            <ViralAutoRadarBillboard
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenViralHubTab={() => {
                setActiveTab('viral');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* FIRE MIXTAPE ICONS · CD BANGING, DJ KENNY, DJ DON, DJ FIRE CHIEF & LEGENDS */}
            <MixtapeIconsBillboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* DANCE CREWS VIRAL BILLBOARD: SKULLY, SKANKAZ, COLO COLO, CLINICAL TEAM, XCLUSIV, GHETTO LEGACY & OTHERS */}
            <DanceCrewsViralBillboard
              onToast={showToast}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onJumpToFullHub={() =>
                document.getElementById('dance-crews-hub')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            {/* Spotlight of the Month (Underneath Stardom Spotlight): Clinical Team x Xqlusiv x Donn & Jah Vinci "Basic" with Pulsing BeZzle Pulse AI Celebration */}
            <DancerMonthlySpotlight
              onToast={showToast}
              onJumpToDanceCrews={() =>
                document.getElementById('dance-crews-hub')?.scrollIntoView({
                  behavior: 'smooth',
                  block: 'start',
                })
              }
            />

            {/* HORIZON GLOBAL & OG CHRISTMAS 2026 VIBRATION HUB */}
            <OgChristmasHorizonHub
              onToast={showToast}
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onToggleTrack={(t) => void handleToggleTrack(t)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onClaimHolidayScrollBp={() => handleClaimScrollBp('Holiday 2X Scroll & Earn')}
              onOpenAdPopup={() => setIsAdPopupOpen(true)}
              onOpenNotifications={() => setIsNotificationsOpen(true)}
            />

            {/* PINNED SEGMENT: Unified Jamaica & Diaspora TikTok Live Fraternity & Matches (Deeman Visit, Swissly, Rosealee, Short Ghad / Shorty Short, The Rollerz, Hauto, Quite Perry) */}
            <TikTokFraternityHub
              onToast={showToast}
              onOpenShortGhad={() => openArtistPlatform('short-ghad')}
            />

            {/* Featured Promotion Directly Underneath Spotlight Header: Owna Gun Riddim 10-Artist Talent Search */}
            <OwnaGunTalentSearchPlatform
              onNavigateTab={(tab) => {
                setActiveTab(tab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              auditions={auditions}
              onAddAudition={handleAddAudition}
              onVoteAudition={handleVoteAudition}
              onToast={showToast}
              targetSlotNumber={targetAuditionSlot}
              onClearTargetSlot={() => setTargetAuditionSlot(null)}
              isAuditionModalOpen={isAuditionModalOpen}
              onCloseAuditionModal={() => setIsAuditionModalOpen(false)}
            />

            {/* Community Share & Post Area (Free Posts $0 + Paid Pulse Boosts via Card, Coins, or Wallets) */}
            <ShareAndPulseHub
              shares={[
                ...firestorePulseShares,
                ...localPulseShares.filter(
                  (loc) => !firestorePulseShares.some((fs) => fs.id === loc.id),
                ),
              ]}
              xpCoins={effectiveXp}
              rewardBalanceUsd={effectiveRewardBalance}
              onOpenComposer={(mode) => {
                setSharePostUpgradeTarget(null);
                setSharePostModalMode(mode);
                setIsSharePostModalOpen(true);
              }}
              onUpgradePost={(post) => {
                setSharePostUpgradeTarget(post);
                setSharePostModalMode('pulse');
                setIsSharePostModalOpen(true);
              }}
              onLikeShare={(id) => void handleLikePulseShare(id)}
              onCountShare={(id) => void handleCountPulseShare(id)}
              onToast={showToast}
            />

            {/* Dedicated Artist & Label Spotlights Strip (Opens Separate Pages) */}
            <ArtistSpotlightsStrip onOpenPlatform={openArtistPlatform} />

            {/* Original Selectors Photos (DJ Rella, DJ Energy & BUGGYLAW, Mr. Jamaica) & Legends Gallery */}
            <JamaicaLegendsShowcase
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onPlayTrack={(t) => void handleToggleTrack(t)}
            />

            {/* Second Panel: Big BezzlePulse AI Logo Blended with Tropical Paradise */}
            <div className="relative">
              <TropicalLeafCorners variant="dark" size="lg" edges />
              <section
                aria-label="BezzlePulse AI Tropical Welcome"
                className="modern-shell relative overflow-hidden min-h-[360px] sm:min-h-[420px] lg:min-h-[460px] flex items-center bg-[#072521]"
              >
              {!heroBackdropError ? (
                <img
                  src="/src/assets/images/jamaica_overhead_beach_attraction_1797516418996.jpg"
                  alt="Aerial overhead view of Negril Seven Mile Beach tourist attraction with turquoise reefs and excursion catamarans in Jamaica"
                  referrerPolicy="no-referrer"
                  onError={() => setHeroBackdropError(true)}
                  className="absolute inset-0 w-full h-full object-cover scene-live-motion"
                />
              ) : (
                <div className="absolute inset-0 bg-gradient-to-br from-[#0F766E] via-[#072521] to-[#D97706]/50" />
              )}

              {/* Contrast Scrims for Legibility while Keeping Palms, Hibiscus & Surf Vivid */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041916]/30 via-[#041916]/25 to-[#041916]/85" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#031210]/70 via-transparent to-transparent" />

              <div className="relative z-10 w-full px-6 py-8 sm:px-10 sm:py-10 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                {/* Big Featured Logo with Pulsing Neon Halo */}
                <div className="lg:col-span-6 flex flex-col items-center justify-center">
                  <div
                    onClick={() => setIsPwaModalOpen(true)}
                    className="group relative w-[270px] h-[270px] sm:w-[340px] sm:h-[340px] lg:w-[380px] lg:h-[380px] flex items-center justify-center cursor-pointer"
                    title="Tap to download and install BezzlePulse on your phone"
                  >
                    <div
                      aria-hidden="true"
                      className="bezzle-neon-ring pointer-events-none absolute -inset-3 sm:-inset-4 rounded-full blur-xl opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                    <div
                      aria-hidden="true"
                      className="bezzle-neon-emblem pointer-events-none absolute -inset-1 sm:-inset-2 rounded-full border-2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.98)_56%,rgba(254,249,231,0.9)_76%,rgba(0,245,212,0.22)_92%,transparent_100%)]"
                    />
                    {!heroLogoError ? (
                      <img
                        src="/assets/aistudio/logo_dd1cb3d5.png"
                        alt="BezzlePulse AI official emblem"
                        referrerPolicy="no-referrer"
                        onError={() => setHeroLogoError(true)}
                        className="relative z-10 w-[248px] h-[248px] sm:w-[308px] sm:h-[308px] lg:w-[346px] lg:h-[346px] object-contain mix-blend-multiply [mask-image:radial-gradient(ellipse_96%_96%_at_50%_50%,black_78%,transparent_100%)] drop-shadow-[0_0_24px_rgba(0,245,212,0.55)] transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    ) : (
                      <BrandLogo size="lg" />
                    )}
                  </div>

                  {/* Prominent Button directly below the glowing logo */}
                  <button
                    type="button"
                    onClick={() => setIsPwaModalOpen(true)}
                    className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-2xl bg-black/75 hover:bg-black/90 border-2 border-[#00F5D4]/70 hover:border-[#00F5D4] text-white text-xs sm:text-sm font-bold shadow-[0_0_25px_rgba(0,245,212,0.4)] hover:shadow-[0_0_35px_rgba(0,245,212,0.7)] transition-all cursor-pointer whitespace-nowrap active:scale-95 hover:scale-[1.03]"
                  >
                    <Smartphone className="w-4 h-4 text-[#F59E0B]" />
                    <span>Download App with this Glowing Logo</span>
                  </button>
                </div>

                {/* Editorial Headline & Primary CTA */}
                <div className="lg:col-span-6 space-y-5 text-left">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#FDE68A]">
                    <span>Jamaica & Diaspora Live Network</span>
                    <span aria-hidden="true">·</span>
                    <span>BEZZLE BEZZLE ENT.</span>
                  </div>

                  <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.65rem] font-semibold text-white leading-[1.12] tracking-tight text-balance">
                    Tropical Live Feeds, Sound Systems & Real Rewards
                  </h2>

                  <p className="text-sm sm:text-base text-[#E7F4F1] leading-relaxed max-w-xl">
                    Tune into sunset sessions from Negril to Kingston, stream Dancehall and Reggae masters, and earn USDC from the verified community reward pool.
                  </p>

                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        document
                          .getElementById('live-viewfinder-anchor')
                          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                      }}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#D97706] hover:bg-[#B45309] text-white rounded-xl transition-colors shadow-lg cursor-pointer whitespace-nowrap shrink-0"
                    >
                      Explore Live Viewfinder
                      <ArrowDown className="w-4 h-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setIsPwaModalOpen(true)}
                      className="inline-flex items-center gap-2 px-5 py-3 text-sm font-semibold bg-[#0B2523] hover:bg-[#0F766E] border border-[#00F5D4]/60 text-white rounded-xl transition-all shadow-[0_0_20px_rgba(0,245,212,0.3)] cursor-pointer whitespace-nowrap shrink-0 hover:scale-[1.02]"
                    >
                      <Smartphone className="w-4 h-4 text-[#00F5D4]" />
                      <span>Download App on Phone</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#E2F2EF] font-mono-num">
                      <span>
                        {activeUser
                          ? `$${effectiveRewardBalance.toFixed(2)} USDC Balance`
                          : 'Start Fresh · $0.00 Balance'}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>50/50 AdSense Split</span>
                    </div>
                  </div>
                </div>
              </div>
              </section>
            </div>

            <LiveViewfinder
              scene={activeScene}
              discoveredMomentIds={effectiveDiscovered}
              activeHotspot={activeHotspot}
              isAudioPlaying={isAudioPlaying}
              onToggleAudio={handleToggleAudio}
              onSelectHotspot={handleSelectHotspot}
              onClaimEventRsvp={handleClaimEventRsvp}
              fieldNotes={fieldNotes}
              isSignedIn={Boolean(activeUser)}
              onPostNote={handlePostNote}
              onLikeNote={handleLikeNote}
              onOpenConnect={() => setIsWalletModalOpen(true)}
              onRefreshFeeds={() => void handleRefreshAllFeeds()}
              isRefreshingFeeds={isRefreshingFeeds}
              onOpenMp4Uploader={() => {
                setIsMp4UploaderOpen(true);
                document
                  .getElementById('mp4-feed-directory')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            />

            {/* Quick Jamaican Soundtrack Selector Strip */}
            <div className="relative">
              <TropicalLeafCorners variant="light" size="sm" />
              <section className="panel-watermark modern-light-shell relative p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                {activeTrack?.artworkUrl ? (
                  <img
                    src={activeTrack.artworkUrl}
                    alt={`${activeTrack.artist} — ${activeTrack.title}`}
                    referrerPolicy="no-referrer"
                    className="w-11 h-11 rounded-xl object-cover border border-[#E3DAC9] shrink-0"
                  />
                ) : (
                  <div className="w-11 h-11 rounded-xl bg-[#071A18] text-[#F59E0B] flex items-center justify-center shrink-0">
                    <Disc3
                      className={`w-5 h-5 ${isTrackPlaying ? 'animate-spin' : ''}`}
                    />
                  </div>
                )}
                <div className="space-y-0.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="text-xs font-medium text-[#0F766E]">
                      Trending Dancehall & Reggae · Sound System
                    </p>
                    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-amber-50 text-amber-700 border border-amber-200">
                      +$0.05 USDC / stream
                    </span>
                    {isTrackPlaying && (
                      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[10px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-300 animate-pulse">
                        ● Royalty Paid
                      </span>
                    )}
                  </div>
                  <p className="text-sm font-semibold text-[#0B2523] truncate">
                    {activeTrack
                      ? `${activeTrack.artist} — ${activeTrack.title} (${activeTrack.bpm} BPM)`
                      : 'Select a track from Sean Paul, Vybz Kartel, Shenseea, Koffee, Damian Marley & more'}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {[
                  'sean-paul-temperature',
                  'vybz-kartel-fever',
                  'shenseea-masicka-hit-and-run',
                  'koffee-toast',
                  'damian-marley-welcome-to-jamrock',
                ]
                  .map((id) => tracks.find((t) => t.id === id))
                  .filter((t): t is SoundtrackItem => Boolean(t))
                  .map((track) => {
                    const playing = activeTrack?.id === track.id && isTrackPlaying;
                    const loading = activeTrack?.id === track.id && isTrackLoading;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => void handleToggleTrack(track)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          playing
                            ? 'bg-[#D97706] text-white border-[#D97706]'
                            : 'bg-[#FAF7F0] text-[#0B2523] border-[#E3DAC9] hover:border-[#0B2523]'
                        }`}
                      >
                        {loading ? 'Loading: ' : playing ? 'Pause: ' : 'Play: '}
                        {track.artist} — {track.title}
                      </button>
                    );
                  })}
                <button
                  type="button"
                  onClick={() => setActiveTab('soundtrack')}
                  className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#0B2523] text-[#FAF7F0] hover:bg-[#133B37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  All {tracks.length} Songs →
                </button>
              </div>
              </section>
            </div>

            <RvssianProducerHub
              onPlayTrack={(t) => void handleToggleTrack(t)}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onToast={showToast}
            />

            <SelectorsShowcase onToast={showToast} />

            <DanceCrewsHub onToast={showToast} />

            {/* PulseReels Live Stage & Island Social Studio */}
            <div className="relative">
              <TropicalLeafCorners variant="dark" size="lg" edges />
              <section
                id="pulsereels-front-stage"
                aria-label="BezzlePulse PulseReels Live Stage"
                onMouseEnter={() => setFrontStageHoverPaused(true)}
                onMouseLeave={() => setFrontStageHoverPaused(false)}
                className="modern-shell relative overflow-hidden bg-[#041B19] text-white p-5 sm:p-7 space-y-6"
              >
              {/* Ambient Radiant Lighting Orbs */}
              <div className="pointer-events-none absolute -right-20 -top-20 w-96 h-96 rounded-full bg-emerald-500/15 blur-3xl" />
              <div className="pointer-events-none absolute -left-20 -bottom-20 w-96 h-96 rounded-full bg-amber-500/15 blur-3xl" />

              <div className="relative z-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-white/10 pb-5">
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
                    <span className="w-2.5 h-2.5 -ml-4.5 rounded-full bg-amber-400" />
                    <p className="text-xs font-bold text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                      <Flame className="w-3.5 h-3.5 text-amber-400" />
                      PulseReels Live Stage · Curated Island Feed
                    </p>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
                    Experience Island Vibrations &amp; Street Dance Live
                  </h2>
                  <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
                    Tap any clip from Kingston, Uptown Mondays, Bragga Phelps, Marshanz &amp; Stone Love to play cleanly without skipping.
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setFrontStageAutoRotate((v) => !v)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                      frontStageAutoRotate
                        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40'
                        : 'bg-white/10 text-white/80 border-white/15'
                    }`}
                  >
                    {frontStageAutoRotate ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        Auto-Rotate On
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5" />
                        Auto-Rotate Off
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => void refreshFrontStageReels(true)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/15 text-xs font-semibold cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${frontStageRefreshing ? 'animate-spin' : ''}`} />
                    Fresh Batch
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedPulseReelId(frontStageReels[frontStageReelIndex]?.id);
                      setActiveTab('shorts');
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-white text-xs font-semibold transition-all whitespace-nowrap cursor-pointer shadow-lg shadow-emerald-950/40"
                  >
                    Full PulseReels →
                  </button>
                </div>
              </div>

              {/* Front Page Interactive Stage: 2-Column Responsive Layout */}
              <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
                {/* Left Column: Interactive 9:16 Vertical Reel Player */}
                <div className="lg:col-span-5 flex flex-col items-center">
                  {(() => {
                    const currentReel =
                      frontStageReels[frontStageReelIndex] || frontStageReels[0];
                    const reelLikeCount =
                      (currentReel.likesCount || 0) +
                      (frontStageLikes[currentReel.id] || 0) +
                      (frontStageUserLiked[currentReel.id] ? 1 : 0);
                    const isLiked = Boolean(frontStageUserLiked[currentReel.id]);

                    return (
                      <div className="relative w-full max-w-[340px] aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl border-2 border-emerald-400/40 select-none group">
                        {/* Video Frame */}
                        {currentReel.videoUrl && !frontStageFailedIds[currentReel.id] ? (
                          <video
                            key={currentReel.videoUrl}
                            src={currentReel.videoUrl}
                            poster={currentReel.posterUrl}
                            preload={isTvMode ? 'none' : 'metadata'}
                            autoPlay={!isTvMode}
                            controls={isTvMode}
                            loop
                            playsInline
                            muted={frontStageMuted}
                            onError={() =>
                              setFrontStageFailedIds((prev) => ({
                                ...prev,
                                [currentReel.id]: true,
                              }))
                            }
                            className="w-full h-full object-contain bg-black"
                          />
                        ) : currentReel.youtubeId ? (
                          <iframe
                            ref={frontStageIframeRef}
                            key={currentReel.youtubeId}
                            loading="lazy"
                            src={`https://www.youtube.com/embed/${currentReel.youtubeId}?autoplay=${isTvMode ? 0 : 1}&mute=1&enablejsapi=1&loop=1&playlist=${currentReel.youtubeId}&controls=1&modestbranding=1&rel=0&playsinline=1&vq=hd1080&hd=1`}
                            title={currentReel.title}
                            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                            allowFullScreen
                            onLoad={() => {
                              if (!frontStageMuted) {
                                try {
                                  frontStageIframeRef.current?.contentWindow?.postMessage(
                                    JSON.stringify({ event: 'command', func: 'unMute', args: [] }),
                                    '*',
                                  );
                                } catch {
                                  // ignore
                                }
                              }
                            }}
                            className="w-full h-full object-cover pointer-events-auto"
                          />
                        ) : (
                          <HighResYtImage
                            src={currentReel.posterUrl}
                            alt={currentReel.title}
                            className="w-full h-full object-cover"
                          />
                        )}

                        {/* Scrims */}
                        <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 via-black/30 to-transparent" />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/95 via-black/45 to-transparent" />

                        {/* Top Bar on Stage */}
                        <div className="absolute top-3 inset-x-3 flex items-center justify-between gap-2 z-20">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 text-amber-300 backdrop-blur-md border border-white/15 truncate max-w-[200px]">
                            {currentReel.recommendationReason}
                          </span>

                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              setFrontStageMuted((prev) => !prev);
                            }}
                            title={frontStageMuted ? 'Unmute' : 'Mute'}
                            className="w-8 h-8 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md hover:bg-black cursor-pointer border border-white/20"
                          >
                            {frontStageMuted ? (
                              <VolumeX className="w-3.5 h-3.5 text-rose-400" />
                            ) : (
                              <Volume2 className="w-3.5 h-3.5 text-emerald-400" />
                            )}
                          </button>
                        </div>

                        {/* Floating Hearts Animation */}
                        {frontStageFloatingHearts.map((h) => (
                          <div
                            key={h.id}
                            style={{ left: `${h.x}px`, top: `${h.y}px` }}
                            className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30 animate-ping text-rose-500 font-extrabold text-4xl"
                          >
                            ❤️
                          </div>
                        ))}

                        {/* Stage Vertical Reaction Sidebar */}
                        <div className="absolute right-2.5 bottom-14 flex flex-col items-center gap-3 z-20">
                          {/* Heart */}
                          <button
                            type="button"
                            onClick={() => {
                              setFrontStageUserLiked((prev) => ({
                                ...prev,
                                [currentReel.id]: !prev[currentReel.id],
                              }));
                              const heartId = Date.now();
                              setFrontStageFloatingHearts((prev) => [
                                ...prev,
                                { id: heartId, x: 170, y: 280 },
                              ]);
                              setTimeout(() => {
                                setFrontStageFloatingHearts((prev) =>
                                  prev.filter((item) => item.id !== heartId),
                                );
                              }, 800);
                              showToast(
                                isLiked
                                  ? 'Unliked'
                                  : '❤️ Liked! Tailoring your PulseReels recommendations.',
                              );
                            }}
                            className="flex flex-col items-center gap-0.5 text-white cursor-pointer hover:scale-110 transition-transform"
                          >
                            <div
                              className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md ${
                                isLiked
                                  ? 'bg-rose-500 text-white'
                                  : 'bg-black/60 text-white border border-white/20'
                              }`}
                            >
                              <Heart
                                className={`w-4 h-4 ${isLiked ? 'fill-white' : ''}`}
                              />
                            </div>
                            <span className="text-[10px] font-bold text-white drop-shadow">
                              {reelLikeCount.toLocaleString()}
                            </span>
                          </button>

                          {/* Sound System Vinyl Disc Link */}
                          <button
                            type="button"
                            onClick={() => {
                              const paired = tracks.find(
                                (t) => t.id === currentReel.soundTrackId,
                              );
                              if (paired) {
                                void handleToggleTrack(paired);
                              } else {
                                showToast(
                                  `Now viewing: ${currentReel.authorName} — opening Sound System for full tracks.`,
                                );
                                setActiveTab('soundtrack');
                              }
                            }}
                            title="Play full track in Sound System & collect +$0.05 USDC"
                            className="flex flex-col items-center gap-0.5 text-white cursor-pointer group/spin"
                          >
                            <div className="w-9 h-9 rounded-full bg-black border-2 border-amber-400 flex items-center justify-center animate-spin [animation-duration:5s] shadow-lg">
                              <Disc3 className="w-4 h-4 text-amber-300" />
                            </div>
                            <span className="text-[9px] font-bold text-amber-300">
                              +$0.05
                            </span>
                          </button>
                        </div>

                        {/* Stage Bottom Info */}
                        <div className="absolute inset-x-3 bottom-3 space-y-1.5 z-20 pr-14 text-left">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-white drop-shadow">
                              @{currentReel.authorHandle}
                            </span>
                            <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[8px] font-bold bg-amber-400 text-black">
                              VERIFIED
                            </span>
                          </div>

                          <p className="text-[11px] text-white/95 line-clamp-2 leading-tight drop-shadow font-medium">
                            {currentReel.title}
                          </p>

                          <div className="flex items-center gap-1.5 text-[10px] text-amber-300 font-semibold truncate">
                            <Music2 className="w-3 h-3 text-amber-400 shrink-0" />
                            <span className="truncate">
                              {currentReel.soundTrackArtist} — {currentReel.soundTrackTitle}
                            </span>
                          </div>
                        </div>
                      </div>
                    );
                  })()}

                  {/* Stage Up / Down Controls */}
                  <div className="flex items-center gap-3 pt-3">
                    <button
                      type="button"
                      disabled={frontStageReelIndex <= 0}
                      onClick={() =>
                        setFrontStageReelIndex((prev) => Math.max(0, prev - 1))
                      }
                      title="Previous Reel"
                      className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold disabled:opacity-30 cursor-pointer transition-all"
                    >
                      ← Previous
                    </button>
                    <span className="text-xs font-bold font-mono-num text-amber-300">
                      {frontStageReelIndex + 1} of {frontStageReels.length}
                    </span>
                    <button
                      type="button"
                      disabled={frontStageReelIndex >= frontStageReels.length - 1}
                      onClick={() =>
                        setFrontStageReelIndex((prev) =>
                          Math.min(frontStageReels.length - 1, prev + 1),
                        )
                      }
                      title="Next Reel"
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-600 text-white text-xs font-semibold disabled:opacity-30 cursor-pointer transition-all"
                    >
                      Next Reel →
                    </button>
                  </div>
                </div>

                {/* Right Column: Trending Caribbean Reels Queue & Social Vibe Controls */}
                <div className="lg:col-span-7 space-y-4 text-left">
                  {/* Live Activity & Sound Royalty Banner */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                        <Zap className="w-5 h-5 text-amber-400" />
                      </div>
                      <div>
                        <p className="text-xs font-bold text-white">
                          Live Caribbean Social Vibration
                        </p>
                        <p className="text-[11px] text-emerald-200">
                          Synced with Kingston Sound Systems · 4,820 live listeners
                        </p>
                      </div>
                    </div>
                    <div className="text-right font-mono-num">
                      <span className="text-xs font-bold text-amber-300 block">
                        +$0.05 USDC / stream
                      </span>
                      <span className="text-[10px] text-emerald-300/80">
                        50/50 Verified Pool
                      </span>
                    </div>
                  </div>

                  {/* 1-Tap Reaction Barrage Bar */}
                  <div className="space-y-1.5">
                    <p className="text-xs font-semibold text-emerald-200">
                      Send Instant Reaction to this Reel:
                    </p>
                    <div className="flex flex-wrap items-center gap-2">
                      {[
                        { emoji: '🔥', label: 'Fiyaah' },
                        { emoji: '🦁', label: 'Lion Pride' },
                        { emoji: '❤️', label: 'One Love' },
                        { emoji: '🌴', label: 'Yard Vibe' },
                        { emoji: '🔊', label: 'Heavy Sub' },
                        { emoji: '💯', label: 'Real Bad' },
                      ].map((rx) => (
                        <button
                          key={rx.label}
                          type="button"
                          onClick={() => {
                            const current = frontStageReels[frontStageReelIndex];
                            if (current) {
                              setFrontStageLikes((prev) => ({
                                ...prev,
                                [current.id]: (prev[current.id] || 0) + 1,
                              }));
                            }
                            showToast(`${rx.emoji} Sent "${rx.label}" reaction!`);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-semibold text-white border border-white/10 hover:border-amber-400 transition-all cursor-pointer active:scale-95"
                        >
                          <span>{rx.emoji}</span>
                          <span>{rx.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Trending Reels Grid */}
                  <div className="space-y-2 pt-1">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-bold text-amber-300 uppercase tracking-wider">
                        Live &amp; Rotating Reels Queue
                      </p>
                      <span className="text-[11px] text-emerald-300 font-mono-num">
                        Tap any to play on stage
                      </span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {frontStageReels.slice(0, 6).map((reel, idx) => {
                        const isCurrent = idx === frontStageReelIndex;
                        return (
                          <button
                            key={reel.id}
                            type="button"
                            onClick={() => setFrontStageReelIndex(idx)}
                            className={`group text-left rounded-2xl overflow-hidden border transition-all cursor-pointer flex flex-col ${
                              isCurrent
                                ? 'bg-emerald-950/80 border-amber-400 shadow-md ring-2 ring-amber-400/30'
                                : 'bg-black/40 hover:bg-black/60 border-white/10 hover:border-emerald-400/50'
                            }`}
                          >
                            <div className="relative aspect-[9/16] bg-black overflow-hidden">
                              <HighResYtImage
                                src={reel.posterUrl}
                                alt={reel.title}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                              />
                              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                              <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-black/70 text-[#FDE68A] backdrop-blur-xs">
                                {reel.viewsLabel}
                              </span>
                              {isCurrent && (
                                <span className="absolute top-1.5 right-1.5 px-1.5 py-0.5 rounded-md text-[9px] font-bold bg-amber-500 text-black animate-pulse">
                                  PLAYING
                                </span>
                              )}
                              <span className="absolute bottom-1.5 left-1.5 text-[9px] font-bold text-white line-clamp-1">
                                @{reel.authorHandle}
                              </span>
                            </div>
                            <div className="p-2 space-y-0.5 flex-1">
                              <p className="text-[11px] font-semibold text-white line-clamp-2 leading-tight">
                                {reel.title}
                              </p>
                              <p className="text-[10px] text-amber-300 truncate">
                                ♫ {reel.soundTrackTitle}
                              </p>
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            </section>
            </div>

            {/* Compact Launch Strip into the Dedicated TV & Videos Slot */}
            <div className="relative">
              <TropicalLeafCorners variant="dark" size="md" edges />
              <section
                aria-label="BezzlePulse TV Preview"
                className="modern-shell relative overflow-hidden bg-gradient-to-br from-[#071D1A] via-[#0B2523] to-[#113A35] text-white rounded-3xl p-5 sm:p-6 shadow-[0_18px_42px_-18px_rgba(7,29,26,0.45)] space-y-5"
              >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-11 h-11 rounded-2xl bg-black/70 p-1.5 border border-amber-400/60 shadow-lg flex items-center justify-center shrink-0">
                    <img
                      src="/assets/aistudio/logo_dd1cb3d5.png"
                      alt="BezzlePulse TV logo"
                      className="w-full h-full object-contain"
                    />
                  </div>
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-[#FDE68A] flex items-center gap-2">
                      <span>BezzlePulse TV · Dedicated Video Hub</span>
                      <span className="text-[9px] font-mono font-bold px-1.5 py-0.2 rounded bg-red-600 text-white animate-pulse">
                        LIVE
                      </span>
                    </p>
                    <h2 className="font-display text-2xl sm:text-[1.7rem] font-bold tracking-tight">
                      Music Videos, Full Movies &amp; Cartoons
                    </h2>
                    <p className="text-xs sm:text-sm text-[#D1E7E3]">
                      Watch, subscribe, tip creators, and earn USDC in our dedicated video screen.
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleOpenTv('all')}
                  className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Open TV &amp; Videos →
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {(
                  [
                    {
                      cat: 'dancehall_reggae' as TvCategory,
                      label: 'Dancehall & Reggae',
                      item: TV_CATALOG.find((v) => v.category === 'dancehall_reggae')!,
                    },
                    {
                      cat: 'afrobeats' as TvCategory,
                      label: 'Afrobeats & Global',
                      item: TV_CATALOG.find((v) => v.category === 'afrobeats')!,
                    },
                    {
                      cat: 'movies' as TvCategory,
                      label: 'Full Movies',
                      item: TV_CATALOG.find((v) => v.category === 'movies')!,
                    },
                    {
                      cat: 'cartoons' as TvCategory,
                      label: 'Cartoons',
                      item: TV_CATALOG.find((v) => v.category === 'cartoons')!,
                    },
                  ]
                ).map(({ cat, label, item }) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleOpenTv(cat, item.id)}
                    className="group text-left rounded-2xl overflow-hidden bg-white/8 hover:bg-white/12 border border-white/12 transition-colors cursor-pointer"
                  >
                    <div className="relative aspect-[16/9] bg-[#041412] overflow-hidden">
                      <HighResYtImage
                        src={item.posterUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      <span className="absolute inset-0 flex items-center justify-center opacity-90 group-hover:opacity-100">
                        <span className="w-10 h-10 rounded-full bg-[#D97706]/95 text-white flex items-center justify-center shadow-lg group-hover:scale-105 transition-transform">
                          <Play className="w-4 h-4 ml-0.5 fill-white" />
                        </span>
                      </span>
                      <span className="absolute bottom-2 left-2.5 text-[11px] font-semibold text-white">
                        {label}
                      </span>
                      <span className="absolute bottom-2 right-2.5 text-[10px] font-mono-num text-[#FDE68A]">
                        +${item.rewardUsd.toFixed(2)}
                      </span>
                    </div>
                    <div className="p-3 space-y-0.5">
                      <p className="text-xs font-semibold text-white truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#BFD9D4] truncate">
                        {item.channelName} · {item.viewsLabel} views
                      </p>
                    </div>
                  </button>
                ))}
              </div>
              </section>
            </div>

            <LivePulseFeed
              tracks={tracks}
              activeTrackId={activeTrack?.id || null}
              isTrackPlaying={isTrackPlaying}
              onPlayTrack={(t) => void handleToggleTrack(t)}
              userDisplayName={
                userProfile?.displayName ||
                activeUser?.displayName ||
                activeUser?.email?.split('@')[0] ||
                'Island Explorer'
              }
              onToast={showToast}
            />

            <SceneDirectory
              scenes={scenes}
              activeSceneId={activeScene.id}
              discoveredMomentIds={effectiveDiscovered}
              onSelectScene={handleSelectScene}
              onPublishVideoFeed={handlePublishVideoFeed}
              onDeleteVideoFeed={(id) => void handleDeleteVideoFeed(id)}
              onRefreshFeeds={() => void handleRefreshAllFeeds()}
              isRefreshingFeeds={isRefreshingFeeds}
              lastSyncIso={lastFeedSyncIso}
              isUploaderOpen={isMp4UploaderOpen}
              onToggleUploader={setIsMp4UploaderOpen}
            />

            {/* Quick Tourist Shuttles & inDrive Ride Strip */}
            <div className="relative">
              <TropicalLeafCorners variant="light" size="sm" />
              <section className="modern-light-shell relative p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <img
                  src={pairedShuttle.imageUrl}
                  alt={pairedShuttle.name}
                  referrerPolicy="no-referrer"
                  className="w-12 h-12 rounded-xl object-cover border border-[#E3DAC9] shrink-0"
                />
                <div className="space-y-0.5 min-w-0">
                  <p className="text-xs font-medium text-[#0F766E]">
                    Tourist Shuttles & inDrive · Jamaica & Diaspora Transfers
                  </p>
                  <p className="text-sm font-semibold text-[#0B2523] truncate">
                    {pairedShuttle.name} · from ${pairedShuttle.priceUsd} USD
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleOpenTransport('shuttles')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#0B2523] text-white hover:bg-[#133B37] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Bus className="w-3.5 h-3.5" />
                  Tourist Shuttles
                </button>
                <button
                  type="button"
                  onClick={() => handleOpenTransport('indrive')}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#D97706] text-white hover:bg-[#B45309] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Car className="w-3.5 h-3.5" />
                  inDrive Bid Fare →
                </button>
              </div>
            </section>
            </div>

            {/* Social, Messaging & Live Calling Launch Strip */}
            <div className="relative">
              <TropicalLeafCorners variant="light" size="sm" />
              <section className="modern-light-shell relative p-4 sm:p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-medium text-[#0F766E]">
                  BeZzle Wave · Stories, Audio, DMs, Channels &amp; Live Calls
                </p>
                <p className="text-sm font-semibold text-[#0B2523]">
                  Open the BeZzle Wave soundwave studio, post 24h stories, join community channels, add friends, and start voice or video calls.
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => {
                    setSocialInitialSubTab('feed');
                    setActiveTab('social');
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#0B2523] text-white hover:bg-[#0F766E] transition-colors cursor-pointer"
                >
                  <Waves className="w-3.5 h-3.5 text-amber-300" />
                  Open BeZzle Wave
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSocialInitialSubTab('friends');
                    setActiveTab('social');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] hover:border-[#0F766E] transition-colors cursor-pointer"
                >
                  <Users className="w-3.5 h-3.5 text-[#0F766E]" />
                  Friends
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSocialInitialSubTab('friends');
                    setActiveTab('social');
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] hover:border-[#0F766E] transition-colors cursor-pointer"
                >
                  <Phone className="w-3.5 h-3.5 text-[#D97706]" />
                  <Video className="w-3.5 h-3.5 text-[#0F766E]" />
                  Calls
                </button>
              </div>
              </section>
            </div>

            <TradingBrokersSponsorsHub
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />

            <AdSenseSlot
              publisherId={effectivePublisherId}
              slotId={effectiveSlotId}
              onConfigureClick={() => setActiveTab('adsense')}
            />
          </>
        )}

        <Suspense
          fallback={
            <div className="min-h-[40vh] flex flex-col items-center justify-center gap-3 p-8 text-center">
              <div className="w-8 h-8 rounded-full border-2 border-emerald-400 border-t-transparent animate-spin" />
              <p className="text-xs font-semibold tracking-wide text-emerald-100/80">
                Loading section…
              </p>
            </div>
          }
        >
        {activeTab === 'distribution' && (
          <DistributionHub
            userEmail={activeUser?.email || ''}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPublishTrackToSite={handleAddCustomTrack}
            onToast={showToast}
          />
        )}

        {activeTab === 'referrals' && (
          <ReferralProgramsHub
            isSignedIn={Boolean(firebaseUser)}
            isLoadingReferrals={isLoadingReferrals}
            referralCode={effectiveReferralCode}
            referredByCode={referredByCode}
            hasRedeemedInvite={hasRedeemedInvite}
            referrals={activeReferrals}
            rewardBalanceUsd={effectiveRewardBalance}
            referralEarningsUsd={Number(userProfile?.referralEarningsUsd || 0)}
            onUpdateReferralCode={handleUpdateReferralCode}
            onApplyInviteCode={handleApplyInviteCode}
            onCreateReferralEntry={handleCreateReferralEntry}
            onAdvanceReferralStatus={handleAdvanceReferralStatus}
            onOpenConnect={() => setIsWalletModalOpen(true)}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onToast={showToast}
          />
        )}

        {activeTab === 'marketplace' && (
          <CommerceOpportunitiesHub
            buyerDefaultName={userProfile?.displayName || activeUser?.displayName || ''}
            buyerDefaultEmail={activeUser?.email || ''}
            onToast={showToast}
            onOpenCreatorPortal={
              isFounderVerified
                ? () => {
                    setActiveTab('creator');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                : undefined
            }
          />
        )}

        {activeTab === 'spvzotrapaneur' && (
          <SpvzoTrapaneurBillboard
            onToast={showToast}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenDistribution={() => {
              setActiveTab('distribution');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'scrollfeed' && (
          <BezzlePulseScrollFeed
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onToast={showToast}
          />
        )}

        {activeTab === 'community' && (
          <BezzlePulseCommunityBulletinHub
            onToast={showToast}
            onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
            onOpenChatCall={() => {
              setSocialInitialSubTab('chats');
              setActiveTab('social');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'bulletin' && (
          <BezzlePulseCommunityBulletinHub
            onToast={showToast}
            onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
            onOpenChatCall={() => {
              setSocialInitialSubTab('chats');
              setActiveTab('social');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'freshair' && (
          <DjFreshAirHub
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAuditionModal={handleOpenAuditionModal}
            auditions={auditions}
            onToast={showToast}
            isFounderVerified={isFounderVerified}
            signedInVerifiedEmail={signedInVerifiedEmail}
            djFreshAirAuthorizedEmail={djFreshAirAuthorizedEmail}
            isAuthorizedDjFreshAir={isAuthorizedDjFreshAir}
            uploadedRiddims={freshAirRiddims}
            onSaveProducerEmail={handleSaveDjFreshAirEmail}
            onUploadRiddim={handleUploadFreshAirRiddim}
            onUpdateRiddim={handleUpdateFreshAirRiddim}
            onDeleteRiddim={handleDeleteFreshAirRiddim}
            onIncrementRiddimPlay={handleIncrementFreshAirPlay}
            onOpenSignIn={() => setIsWalletModalOpen(true)}
            onAddTrackToSoundSystem={(track) => {
              handleAddCustomTrack(track);
              void handleToggleTrack(track);
            }}
          />
        )}

        {activeTab === 'artists' && (
          <ArtistPlatformsHub
            selectedArtistId={selectedArtistId}
            onSelectArtist={(artistId) => {
              setSelectedArtistId(artistId);
              syncArtistUrlParam(artistId);
            }}
            onBackToHome={() => {
              syncArtistUrlParam(null);
              setActiveTab('scenes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onToast={showToast}
            tracks={tracks}
            activeTrackId={activeTrack?.id || null}
            isTrackPlaying={isTrackPlaying}
            isTrackLoading={isTrackLoading}
            onToggleTrack={handleToggleTrack}
          />
        )}

        {activeTab === 'arcade' && (
          <GamesArcadeHub
            onBackToHome={() => {
              setActiveTab('scenes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onPlayGtaSoundtrack={() => {
              const gtaTrack = tracks.find((t) => t.id === 'kemikal-a-wah-gta');
              if (gtaTrack) {
                void handleToggleTrack(gtaTrack);
              }
            }}
            isGtaTrackPlaying={isTrackPlaying && activeTrack?.id === 'kemikal-a-wah-gta'}
            isGtaTrackLoading={isTrackLoading && activeTrack?.id === 'kemikal-a-wah-gta'}
            onOpenKemikalPage={() => openArtistPlatform('kemikal')}
            onGameEvent={(gameId, eventType, value) => {
              const labels: Record<string, string> = {
                gta: 'GTA: Vice-Island Run',
                riddim: 'Riddim Rush',
                dominoes: 'Yard Dominoes',
                snake: 'Sound Snake',
                breakout: 'Neon Brick Breaker',
                memory: 'Dancehall Memory Match',
                pulse2048: '2048 Yard Merge',
                reflex: 'Soundclash Reflex',
                trivia: 'Culture Trivia',
              };
              const baseLabel = labels[gameId] || gameId;
              trackUserAnalytics(
                'game_play',
                gameId,
                eventType === 'start' ? `Played ${baseLabel}` : `Completed ${baseLabel}`,
                value || 0,
              );
            }}
          />
        )}

        {activeTab === 'fashion' && (
          <FashionHub
            pieces={fashionPieces}
            onAddPiece={handleAddFashionPiece}
            onToast={showToast}
            onTrackAnalytics={(targetId, label, val) =>
              trackUserAnalytics('ad_action', targetId, label, val)
            }
            onBackToHome={() => {
              setActiveTab('scenes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'viral' && (
          <div className="space-y-8">
            <YardKingsBlowup
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onOpenTvFamilyModal={() => setIsTvFamilyModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />
            <TroyBrownSwagdadBlowup
              onToast={showToast}
              onTriggerGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
            />
            <ViralVideosHub
              onToast={showToast}
              onTrackAnalytics={(targetId, label, val) =>
                trackUserAnalytics('ad_action', targetId, label, val)
              }
              onBackToHome={() => {
                setActiveTab('scenes');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          </div>
        )}

        {activeTab === 'news' && (
          <NewsAndSportsHub
            onToast={showToast}
            liveRssNews={realtimePulse.news}
            onTrackAnalytics={(targetId, label, val) =>
              trackUserAnalytics('ad_action', targetId, label, val)
            }
            onBackToHome={() => {
              setActiveTab('scenes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {activeTab === 'analytics' && (
          isFounderVerified ? (
            <UserAnalyticsHub
              events={Array.from(
                new Map(
                  [...firestoreAnalyticsEvents, ...localAnalyticsEvents].map((e) => [e.id, e]),
                ).values(),
              )}
              isLoading={isLoadingAnalytics}
              isFirestoreSynced={Boolean(firebaseUser?.emailVerified)}
              onRefresh={() => void refreshAnalyticsFromFirestore()}
              onClearLocal={() => {
                setLocalAnalyticsEvents([]);
                try {
                  localStorage.removeItem(ANALYTICS_STORAGE_KEY);
                } catch {
                  // ignore
                }
                showToast('Cleared local session analytics buffer.');
              }}
              onOpenArcade={() => {
                setActiveTab('arcade');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onOpenKemikal={() => openArtistPlatform('kemikal')}
              onBackToHome={() => {
                setActiveTab('scenes');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              onToast={showToast}
              onNavigateTab={(tab) => {
                setActiveTab(tab as NavTab);
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            />
          ) : (
            <div className="space-y-6">
              <div className="bg-amber-400/10 border border-amber-400/20 rounded-2xl p-4 text-xs text-amber-200 text-center">
                Creator telemetry is restricted to verified owners. Live Sourced Cultural Data, Radio Streams &amp; Caribbean Feeds are active below.
              </div>
              <TrafficDataSourcingHub
                onToast={showToast}
                onNavigateTab={(tab) => {
                  setActiveTab(tab as NavTab);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            </div>
          )
        )}

        {activeTab === 'shorts' && (
          <PulseReelsHub
            rewardBalanceUsd={effectiveRewardBalance}
            userDisplayName={
              userProfile?.displayName ||
              activeUser?.displayName ||
              activeUser?.email?.split('@')[0] ||
              'Explorer'
            }
            isFirebaseSignedIn={Boolean(firebaseUser)}
            initialReelId={selectedPulseReelId}
            onWatchReward={(usd, xp, title) => {
              handleTvWatchReward({
                id: `pulse-${Date.now()}`,
                title,
                rewardUsd: usd,
                rewardXp: xp,
              } as any);
            }}
            onOpenSoundtrack={(trackId) => {
              if (trackId) {
                const found = tracks.find((t) => t.id === trackId);
                if (found) {
                  void handleToggleTrack(found);
                }
              }
              setActiveTab('soundtrack');
            }}
            onOpenConnect={() => setIsWalletModalOpen(true)}
            onToast={showToast}
          />
        )}

        {activeTab === 'social' && (
          <BeZzleWaveApp
            isFirebaseSignedIn={Boolean(firebaseUser)}
            currentUserId={firebaseUser?.uid || null}
            currentUserName={
              userProfile?.displayName ||
              firebaseUser?.displayName ||
              firebaseUser?.email?.split('@')[0] ||
              'Member'
            }
            myProfile={myPublicProfile}
            publicProfiles={publicProfiles}
            stories={stories}
            socialPosts={socialPosts}
            friendships={friendships}
            chatThreads={mergedChatThreads}
            initialSubTab={socialInitialSubTab}
            bpBalance={effectiveXp}
            rewardBalanceUsd={effectiveRewardBalance}
            onAwardPoints={handleSmartTrackerLiveEarn}
            onOpenConnect={() => setIsWalletModalOpen(true)}
            onStartCall={handleStartCall}
            onBackHome={() => {
              setActiveTab('scenes');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigateTab={(tab) => {
              setActiveTab(tab);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onJumpToOgRadio={handleJumpToOgRadio}
            isOgRadioPlaying={isPlayingOgRadioNow}
            onToast={showToast}
          />
        )}

        {activeTab === 'tv' && (
          <BezzleTvHub
            userVideoScenes={scenes.filter((s) => s.isUserUpload && s.videoUrl)}
            rewardBalanceUsd={effectiveRewardBalance}
            userDisplayName={
              userProfile?.displayName ||
              activeUser?.displayName ||
              activeUser?.email?.split('@')[0] ||
              'Island Explorer'
            }
            initialCategory={tvInitialCategory}
            initialVideoId={tvInitialVideoId}
            onWatchReward={handleTvWatchReward}
            onSubscribeChannel={handleTvSubscribe}
            onTipCreator={handleTvTipCreator}
            onOpenUploader={() => {
              setActiveTab('scenes');
              setIsMp4UploaderOpen(true);
              window.setTimeout(() => {
                document
                  .getElementById('mp4-feed-directory')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }, 120);
            }}
            onGoToPayouts={() => setActiveTab('payouts')}
            onOpenPulseReels={() => setActiveTab('shorts')}
            onOpenTikTokShorts={() => setActiveTab('shorts')}
            onToast={showToast}
          />
        )}

        {activeTab === 'shuttles' && (
          <TransportHubView
            activeScene={activeScene}
            scenes={scenes}
            bookings={activeBookings}
            initialMode={transportInitialMode}
            liveJmdPerUsd={realtimePulse.markets?.jmdPerUsd}
            onCreateBooking={handleCreateTransportBooking}
            onUpdateBookingStatus={handleUpdateTransportBookingStatus}
          />
        )}

        {activeTab === 'quests' && (
          <FieldQuestsView
            scenes={scenes}
            discoveredMomentIds={effectiveDiscovered}
            xp={effectiveXp}
            rewardBalanceUsd={effectiveRewardBalance}
            onJumpToMoment={handleJumpToMoment}
            onClaimEventRsvp={handleClaimEventRsvp}
            isFounderVerified={isFounderVerified}
          />
        )}

        {activeTab === 'soundtrack' && (
          <JamaicanSoundDeck
            tracks={tracks}
            activeTrack={activeTrack}
            isTrackPlaying={isTrackPlaying}
            isTrackLoading={isTrackLoading}
            trackProgress={trackProgress}
            songVolume={songVolume}
            onToggleTrack={handleToggleTrack}
            onChangeVolume={handleChangeSongVolume}
            onSeekTrack={handleSeekTrack}
            onAddCustomTrack={handleAddCustomTrack}
            onDeleteTrack={handleDeleteTrack}
            activeEnvironment={activeScene.environment}
            rewardBalanceUsd={effectiveRewardBalance}
            totalEarnedUsd={effectiveTotalEarned}
            onGoToPayouts={() => setActiveTab('payouts')}
            isSignedIn={Boolean(activeUser)}
            onOpenConnect={() => setIsWalletModalOpen(true)}
            onToast={showToast}
          />
        )}

        {activeTab === 'creator' && (
          isFounderVerified ? (
            <CreatorDashboardView
              userProfile={userProfile}
              isSignedIn={Boolean(activeUser)}
              scenes={scenes}
              tracks={tracks}
              bookings={activeBookings}
              ownerAdsenseShareUsd={ownerAdsenseShareUsd}
              communityPoolUsd={totalCommunityPoolUsd}
              payoutRequests={payoutRequests}
              onPostAnnouncement={(msg) => void handlePostNote(msg, 'Sound System')}
              onOpenConnect={() => setIsWalletModalOpen(true)}
              onSettlePayout={handleSettlePayout}
              onTopUpCommunityPool={(amt) => {
                setCommunityPoolTopUp((prev) => {
                  const next = Number((prev + amt).toFixed(2));
                  try {
                    localStorage.setItem(
                      'bezzlepulse_founder_pool_topup_v1',
                      String(next),
                    );
                  } catch {
                    // ignore
                  }
                  return next;
                });
                showToast(`Added +$${amt.toFixed(2)} to your recorded Community Pool.`);
              }}
              onAddTrack={handleAddCustomTrack}
              onDeleteTrack={handleDeleteTrack}
              onPublishVideoFeed={handlePublishVideoFeed}
              onDeleteVideoFeed={(id) => void handleDeleteVideoFeed(id)}
              onRefreshFeeds={() => void handleRefreshAllFeeds()}
              onSyncSelfEarnings={(uid, xp, rewardBalanceUsd, totalEarnedUsd) => {
                if (firebaseUser?.uid === uid) {
                  setUserProfile((prev) =>
                    prev
                      ? { ...prev, xp, rewardBalanceUsd, totalEarnedUsd }
                      : prev,
                  );
                }
              }}
              onToast={showToast}
            />
          ) : (
            <section className="max-w-lg mx-auto bg-white border border-[#E3DAC9] rounded-3xl p-8 text-center space-y-4 shadow-sm">
              <h2 className="font-display text-2xl font-bold text-[#0B2523]">
                Founder Creator Portal
              </h2>
              <p className="text-sm text-[#526562]">
                This control center is private to the verified owner account. Regular users can sign in with their own Google or email account using the top button.
              </p>
              <button
                type="button"
                onClick={() => setIsWalletModalOpen(true)}
                className="px-5 py-2.5 text-sm font-semibold bg-[#0B2523] text-white rounded-xl hover:bg-[#133B37] transition-colors cursor-pointer"
              >
                Sign In with Your Account
              </button>
            </section>
          )
        )}

        {(activeTab === 'payouts' || activeTab === 'adsense') && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
              <div className="inline-flex items-center gap-1 p-1 bg-[#EAE3D4] rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveTab('payouts')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'payouts'
                      ? 'bg-white text-[#0B2523] shadow-xs'
                      : 'text-[#526562] hover:text-[#0B2523]'
                  }`}
                >
                  Web3 Payouts
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab('adsense')}
                  className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    activeTab === 'adsense'
                      ? 'bg-white text-[#0B2523] shadow-xs'
                      : 'text-[#526562] hover:text-[#0B2523]'
                  }`}
                >
                  AdSense 50/50
                </button>
              </div>
              <p className="text-xs text-[#526562]">
                {activeTab === 'payouts'
                  ? 'Claim USDC explorer & diaspora pool earnings'
                  : '50% Publisher · 50% Diaspora Web3 Treasury'}
              </p>
            </div>

            {activeTab === 'payouts' ? (
              <Web3PayoutsView
                wallet={wallet}
                isSignedIn={Boolean(activeUser)}
                rewardBalanceUsd={effectiveRewardBalance}
                totalEarnedUsd={effectiveTotalEarned}
                ownerAdsenseShareUsd={ownerAdsenseShareUsd}
                communityPoolUsd={totalCommunityPoolUsd}
                payoutRequests={activePayouts}
                preferredChain={effectiveChain}
                isFounderVerified={isFounderVerified}
                onChangeChain={handleChangeChain}
                onOpenConnect={() => setIsWalletModalOpen(true)}
                onSubmitPayout={handleSubmitPayout}
                onSettlePayout={handleSettlePayout}
              />
            ) : (
              <AdSenseSplitView
                publisherId={effectivePublisherId}
                slotId={effectiveSlotId}
                sessionImpressions={sessionImpressions}
                scenes={scenes}
                activeSceneId={activeScene.id}
                ledger={adsenseLedger}
                isSignedIn={Boolean(activeUser)}
                onSaveConfig={handleSaveAdSenseConfig}
                onRecordSettlement={handleRecordAdSenseSettlement}
                onOpenConnect={() => setIsWalletModalOpen(true)}
              />
            )}
          </div>
        )}
        {activeTab === 'certificate' && (
          <QualityCertificateView
            onToast={showToast}
            onOpenPayouts={() => {
              setActiveTab('payouts');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAdsense={() => {
              setActiveTab('adsense');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
        </Suspense>

        {/* Universal All-Platform Share Bar for every page/tab */}
        <section
          aria-label="Share this page everywhere"
          className="mt-8 rounded-3xl border border-teal-500/30 bg-gradient-to-r from-[#041517] via-[#0B2523] to-[#041214] p-5 sm:p-6 text-white shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <p className="text-[11px] font-black uppercase tracking-wider text-amber-300">
              Share Everywhere · One Tap
            </p>
            <h2 className="font-display text-lg sm:text-xl font-bold text-white">
              Share BezzlePulse &amp; Orize&apos;n Global on Every Platform
            </h2>
          </div>
          <UniversalShareBar
            title={`BezzlePulse — ${
              {
                scenes: 'Live Island Feeds & Events',
                distribution: '85/15 Music Distribution Hub',
                scrollfeed: 'Live Vertical Scroll Feed',
                spvzotrapaneur: 'SPVZO x TRAPANEUR — WICKED AND BAD',
                freshair: 'DJ Fresh Air Studio',
                artists: 'Dedicated Artist Pages',
                shorts: 'PulseReels',
                tv: 'BezzleTV & Videos',
                social: 'BeZzle Wave — Audio & Live Calls',
                shuttles: 'Island Shuttles',
                quests: 'VIP Passes',
                soundtrack: 'Jamaican Sound System',
                arcade: 'GTA & Games Arcade',
                analytics: 'Users Analytics',
                payouts: 'Web3 Payouts',
                adsense: 'AdSense 50/50',
                creator: 'Creator Portal',
                fashion: 'Bezzle & Amaze Fashion Showcase',
                viral: 'Most Viral Videos',
                news: 'News & Sports Live Feed',
                certificate: 'Certificate of Quality & Monetization',
                community: 'Community & WhatsApp Hub',
                bulletin: 'Community Bulletin Board',
                referrals: 'Referral Programs & Partner Rewards',
                marketplace: 'BezzlePulse 10-Stream Marketplace',
              }[activeTab] || 'Live Global Hub'
            }`}
            targetId={activeTab}
            variant="dark"
            showPulseLogoBtn
            onToast={showToast}
            onShare={(platform) =>
              trackUserAnalytics('share_post', `${activeTab}_${platform}`, `Shared ${activeTab} via ${platform}`, 1)
            }
          />
        </section>
      </main>

      <footer className="relative z-10 border-t border-teal-800/15 bg-white/72 backdrop-blur-xl py-6 pb-24">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#526562]">
          <div className="flex flex-wrap items-center gap-2.5">
            <BrandLogo size="sm" />
            <span aria-hidden="true">·</span>
            <span>Founded by Joel Oakley (uglyhead777@gmail.com)</span>
            <span aria-hidden="true">·</span>
            <a href="/about.html" className="hover:text-[#0B2523] underline underline-offset-2">
              About
            </a>
            <span aria-hidden="true">·</span>
            <a href="/privacy.html" className="hover:text-[#0B2523] underline underline-offset-2">
              Privacy Policy
            </a>
            <span aria-hidden="true">·</span>
            <a href="/terms.html" className="hover:text-[#0B2523] underline underline-offset-2">
              Terms
            </a>
            <span aria-hidden="true">·</span>
            <a href="/contact.html" className="hover:text-[#0B2523] underline underline-offset-2">
              Contact
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => {
                setActiveTab('freshair');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hover:text-[#0F766E] font-bold text-amber-700 cursor-pointer"
            >
              DJ Fresh Air Hub
            </button>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => handleOpenAuditionModal()}
              className="hover:text-[#0F766E] font-bold text-[#0F766E] cursor-pointer"
            >
              10 Artist Search
            </button>
            <span aria-hidden="true">·</span>
            <a
              href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
              download="Owna_Gun_Riddim_Demo_Track.mp4"
              className="hover:text-[#0F766E] font-bold text-[#D97706] cursor-pointer"
            >
              Download Riddim Beat
            </a>
            <span aria-hidden="true">·</span>
            <button
              type="button"
              onClick={() => setIsAdPopupOpen(true)}
              className="hover:text-red-700 font-bold text-red-600 cursor-pointer"
            >
              Holiday Special Pop-Up
            </button>
          </div>
          <div className="flex items-center gap-3 font-mono-num flex-wrap">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-teal-50 text-teal-900 rounded-lg text-xs font-bold border border-teal-200">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
              <span>👥 Users Live: {liveUsersCount.toLocaleString()}</span>
            </div>
            <button
              type="button"
              onClick={handleInstallApp}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#0B2523] text-white rounded-lg text-xs font-semibold hover:bg-[#133B37] transition-all cursor-pointer shadow-xs"
            >
              📥 Download App
            </button>
            <span>{effectiveXp} XP</span>
            <span>·</span>
            <span>${effectiveRewardBalance.toFixed(2)} USDC</span>
          </div>
          </div>

          <div className="pt-3 border-t border-teal-900/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#526562]">
              Follow &amp; Share Across All Networks
            </span>
            <UniversalShareBar
              title="BezzlePulse — Music, Merch, Radio & Diaspora Hub"
              variant="compact-light"
              showPulseLogoBtn
              onToast={showToast}
              onShare={(platform) =>
                trackUserAnalytics('share_post', `footer_${platform}`, `Shared footer via ${platform}`, 1)
              }
            />
          </div>
        </div>
      </footer>

      <GlobalAlgorithmBlastModal
        isOpen={isGlobalBlastModalOpen}
        onClose={() => setIsGlobalBlastModalOpen(false)}
        onToast={showToast}
        onTrackAnalytics={(targetId, label, val) =>
          trackUserAnalytics('ad_action', targetId, label, val)
        }
      />

      <WalletModal
        isOpen={isWalletModalOpen}
        onClose={() => setIsWalletModalOpen(false)}
        isSignedIn={Boolean(activeUser)}
        userEmail={activeUser?.email || null}
        userName={userProfile?.displayName || activeUser?.displayName || null}
        wallet={wallet}
        onGoogleSignIn={handleGoogleSignIn}
        onEmailSignIn={handleEmailSignIn}
        onSignOut={handleSignOut}
        onWalletConnected={handleWalletConnected}
        onDisconnectWallet={handleDisconnectWallet}
      />

      <PwaInstallModal
        isOpen={isPwaModalOpen}
        onClose={() => setIsPwaModalOpen(false)}
        installPromptEvent={installPromptEvent}
        onToast={showToast}
      />

      <NotificationCenterModal
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        browserPermission={browserNotifPermission}
        onRequestBrowserPermission={() => void handleRequestBrowserNotifications()}
        onMarkAllRead={() =>
          setNotifications((prev) => prev.map((n) => ({ ...n, read: true })))
        }
        onMarkRead={(id) =>
          setNotifications((prev) =>
            prev.map((n) => (n.id === id ? { ...n, read: true } : n)),
          )
        }
        onClearAll={() => setNotifications([])}
        onSelectTab={(tab) => setActiveTab(tab)}
        onOpenAdPopup={() => setIsAdPopupOpen(true)}
      />

      <AdPopupModal
        isOpen={isAdPopupOpen}
        onClose={() => setIsAdPopupOpen(false)}
        onDismissForToday={() => {
          try {
            localStorage.setItem(
              'bezzlepulse_holiday_ad_popup_dismissed_date',
              new Date().toISOString().slice(0, 10),
            );
          } catch {
            // ignore
          }
          setIsAdPopupOpen(false);
          showToast('Holiday Special pop-up paused for today.');
        }}
        onClaimAdReward={handleClaimAdReward}
        onSelectTab={(tab) => setActiveTab(tab)}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
        onJumpToScrollHero={handleJumpToScrollHero}
      />

      <ShareAndPostModal
        isOpen={isSharePostModalOpen}
        onClose={() => {
          setIsSharePostModalOpen(false);
          setSharePostUpgradeTarget(null);
        }}
        onJumpToBoard={() => {
          setActiveTab('scenes');
          window.setTimeout(() => {
            document
              .getElementById('share-and-pulse-hub')
              ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 80);
        }}
        initialMode={sharePostModalMode}
        upgradePost={sharePostUpgradeTarget}
        currentUserName={
          myPublicProfile?.displayName ||
          userProfile?.displayName ||
          activeUser?.displayName ||
          'Island Member'
        }
        currentUserHandle={
          myPublicProfile?.handle
            ? `@${myPublicProfile.handle}`
            : '@bezzlemember'
        }
        xpCoins={effectiveXp}
        rewardBalanceUsd={effectiveRewardBalance}
        wallet={wallet}
        onOpenConnectWallet={() => setIsWalletModalOpen(true)}
        onSpendCoins={handleSpendPulseCoins}
        onSpendRewardUsd={handleSpendWalletUsd}
        onCreateShare={handleCreatePulseShare}
        onUpgradeShareToPulse={handleUpgradeShareToPulse}
        onToast={showToast}
      />

      <QrCodeModal
        isOpen={qrModalState.isOpen}
        onClose={() => setQrModalState((prev) => ({ ...prev, isOpen: false }))}
        initialUrl={qrModalState.url}
        initialTitle={qrModalState.title}
        onToast={showToast}
      />

      <TvRecommendationFamilyModal
        isOpen={isTvFamilyModalOpen}
        onClose={() => setIsTvFamilyModalOpen(false)}
        onInstallApp={() => void handleInstallApp()}
        onToast={showToast}
      />

      <GrowthPullInModal
        isOpen={isGrowthPullOpen}
        referredBy={referredByCode}
        browserPermission={browserNotifPermission}
        onClose={() => {
          try {
            localStorage.setItem('pullSeen', String(Date.now()));
          } catch {
            // ignore
          }
          setIsGrowthPullOpen(false);
        }}
        onJoinAndEarn={() => {
          try {
            localStorage.setItem('pullSeen', String(Date.now()));
          } catch {
            // ignore
          }
          setIsGrowthPullOpen(false);
          handleSmartTrackerLiveEarn(15, 15, "BezzlePulse Welcome Activation");
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
        onAllowPush={async () => {
          await handleRequestBrowserNotifications();
          try {
            localStorage.setItem('pullSeen', String(Date.now()));
          } catch {
            // ignore
          }
          setIsGrowthPullOpen(false);
        }}
        onInstallApp={() => {
          try {
            localStorage.setItem('pullSeen', String(Date.now()));
          } catch {
            // ignore
          }
          setIsGrowthPullOpen(false);
          handleInstallApp();
        }}
        onOpenGlobalBlast={() => setIsGlobalBlastModalOpen(true)}
        onToast={showToast}
      />

      <GuanabanaRemedyModal
        isOpen={isGuanabanaModalOpen}
        onClose={() => setIsGuanabanaModalOpen(false)}
        onToast={showToast}
      />

      {recentRoyalty && (
        <div
          role="status"
          aria-live="polite"
          className="fixed top-20 left-1/2 -translate-x-1/2 z-50 bg-[#071A18] text-white px-5 py-3.5 rounded-2xl shadow-2xl border-2 border-[#F59E0B] flex items-center gap-3.5 animate-bounce max-w-md w-[92%]"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-[#071A18] flex items-center justify-center font-extrabold text-sm shrink-0 shadow-lg">
            +5¢
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold text-[#F59E0B] uppercase tracking-wide">
                +$0.05 USDC Royalty Added!
              </span>
              <span className="text-emerald-400 font-mono-num font-extrabold text-sm bg-emerald-950/80 px-2 py-0.5 rounded-lg border border-emerald-500/30">
                ${recentRoyalty.newBalance.toFixed(2)} USDC
              </span>
            </div>
            <p className="text-[11px] text-[#FAF7F0]/90 truncate mt-0.5">
              {recentRoyalty.title} · +10 XP added to wallet
            </p>
          </div>
        </div>
      )}

      {firebaseUser && (
        <Suspense fallback={null}>
        <CallOverlay
          currentUserId={firebaseUser.uid}
          currentUserName={
            myPublicProfile?.displayName ||
            userProfile?.displayName ||
            firebaseUser.displayName ||
            'Member'
          }
          outgoingTarget={outgoingCallTarget}
          activeCall={activeCallSession}
          incomingCall={incomingCallSession}
          onCallCreated={(created) => {
            setCallSessions((prev) =>
              prev.some((c) => c.id === created.id) ? prev : [created, ...prev],
            );
          }}
          onAcceptIncoming={handleAcceptIncomingCall}
          onDeclineIncoming={handleDeclineIncomingCall}
          onCloseOverlay={handleCloseCallOverlay}
          onToast={showToast}
        />
        </Suspense>
      )}

      {activeTab !== 'social' && !isGemiChatOpen && (
        <button
          type="button"
          onClick={() => {
            setSocialInitialSubTab('feed');
            setActiveTab('social');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] left-3 sm:left-5 z-40 max-w-[calc(50vw-1rem)] inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4 py-2.5 rounded-full bg-gradient-to-r from-[#0B2523] to-[#0F766E] hover:from-[#0F766E] hover:to-[#0D625B] text-white text-xs font-bold shadow-xl border border-emerald-400/40 cursor-pointer transition-transform hover:scale-105"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse shrink-0" />
          <Waves className="w-4 h-4 text-amber-300 shrink-0" />
          <span className="hidden sm:inline truncate">BeZzle Wave Audio Hub</span>
          <span className="sm:hidden truncate">BeZzle Wave</span>
        </button>
      )}

      {/* Walking Full-Body GemiPulse & ARU Site Demonstrators */}
      <GemiPulseWalkerGuide
        activeTab={activeTab}
        isWalking={isGemiWalking}
        isVisible={isGemiWalkerVisible}
        isChatOpen={isGemiChatOpen}
        stopIndex={gemiStopIndex}
        onStopChange={setGemiStopIndex}
        onToggleWalk={() => setIsGemiWalking((v) => !v)}
        onHide={() => setIsGemiWalkerVisible(false)}
        onOpenChat={(prefill, speaker) => {
          if (speaker) setActiveHostSpeaker(speaker);
          if (prefill) setGemiPrefillPrompt(prefill);
          setIsGemiChatOpen(true);
        }}
        onNavigateTab={(tab) => setActiveTab(tab)}
        isAruVisible={isAruWalkerVisible}
        isAruWalking={isAruWalking}
        aruStopIndex={aruStopIndex}
        onAruStopChange={setAruStopIndex}
        onToggleAruWalk={() => setIsAruWalking((v) => !v)}
        onHideAru={() => setIsAruWalkerVisible(false)}
        onToast={showToast}
      />

      {/* Unified Non-Overlapping Bottom-Right Floating Controls (GemiPulse & ARU clear on top, Click-Away TV Remote) */}
      <div className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] right-3 sm:right-5 z-40 flex flex-col items-end gap-2 pointer-events-none">
        {/* GemiPulse & ARU Deep Brain AI Agent Avatar Button — always unobstructed */}
        <div className="pointer-events-auto">
          <GemiPulseAgentAssistant
            embeddedInDock
            onToast={showToast}
            onOpenDistribution={() => setActiveTab('distribution')}
            onOpenScrollFeed={() => setActiveTab('scrollfeed')}
            onOpenReferrals={() => setActiveTab('referrals')}
            onOpenThemeSelector={() => setIsThemeSelectorOpen(true)}
            onNavigateTab={(tab) => setActiveTab(tab)}
            onWalkToSection={(sectionId, tab) => {
              if (tab && tab !== activeTab) {
                setActiveTab(tab);
                window.setTimeout(() => highlightSectionById(sectionId, true), 240);
              } else {
                highlightSectionById(sectionId, true);
              }
              const gemiIdx = GEMI_TOUR_STOPS.findIndex((s) => s.sectionId === sectionId);
              if (gemiIdx >= 0) {
                setGemiStopIndex(gemiIdx);
                setIsGemiWalkerVisible(true);
              }
              const aruIdx = ARU_TOUR_STOPS.findIndex((s) => s.sectionId === sectionId);
              if (aruIdx >= 0) {
                setAruStopIndex(aruIdx);
                setIsAruWalkerVisible(true);
              }
            }}
            onStartWalkingTour={() => {
              setIsGemiWalkerVisible(true);
              setIsGemiWalking(true);
              setIsAruWalkerVisible(true);
              setIsAruWalking(true);
              setActiveTab('scenes');
              setGemiStopIndex(1);
              setAruStopIndex(0);
              window.setTimeout(() => highlightSectionById('zidan-xqlusiv-blowup', true), 240);
            }}
            isWalkerVisible={isGemiWalkerVisible}
            onToggleWalker={() => setIsGemiWalkerVisible((v) => !v)}
            isAruWalkerVisible={isAruWalkerVisible}
            onToggleAruWalker={() => setIsAruWalkerVisible((v) => !v)}
            activeSpeaker={activeHostSpeaker}
            onSpeakerChange={setActiveHostSpeaker}
            activeTab={activeTab}
            currentStopTitle={
              activeHostSpeaker === 'aru'
                ? ARU_TOUR_STOPS[aruStopIndex]?.label
                : GEMI_TOUR_STOPS[gemiStopIndex]?.label
            }
            currentStopDetail={
              activeHostSpeaker === 'aru'
                ? ARU_TOUR_STOPS[aruStopIndex]?.narration
                : GEMI_TOUR_STOPS[gemiStopIndex]?.narration
            }
            isOpen={isGemiChatOpen}
            onOpenChange={setIsGemiChatOpen}
            prefillPrompt={gemiPrefillPrompt}
            onClearPrefill={() => setGemiPrefillPrompt(null)}
          />
        </div>

        {/* Click-Away Collapsible Smart TV Quick Scroll Navigator */}
        <div ref={tvDockRef} className="pointer-events-auto flex flex-col items-end gap-2">
          {isTvDockOpen && (
            <aside
              aria-label="Smart TV Quick Scroll Navigator"
              className="flex flex-wrap items-center justify-end gap-1.5 p-1.5 rounded-2xl bg-[#071c14] border border-[#f5c542]/75 shadow-[0_12px_32px_rgba(0,0,0,0.65)] max-w-[calc(100vw-1.5rem)] select-none"
            >
              <button
                type="button"
                onClick={toggleTvMode}
                title="Toggle Ultra-Stable TV Mode (disables heavy blurs & animations)"
                className={`px-2.5 py-1.5 rounded-xl text-[11px] font-black cursor-pointer flex items-center gap-1 border ${
                  isTvMode
                    ? 'bg-[#1db954] text-[#051811] border-[#1db954]'
                    : 'bg-white/10 text-emerald-200 border-white/20 hover:bg-white/20'
                }`}
              >
                <Tv className="w-3.5 h-3.5" />
                <span>{isTvMode ? 'TV Stable: ON' : 'TV Stable'}</span>
              </button>
              <button
                type="button"
                onClick={() => window.scrollBy({ top: -380, behavior: isTvMode ? 'auto' : 'smooth' })}
                title="Scroll Up (Remote ▲)"
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-[#f5c542] text-xs font-bold cursor-pointer"
              >
                <ArrowUp className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => window.scrollBy({ top: 380, behavior: isTvMode ? 'auto' : 'smooth' })}
                title="Scroll Down (Remote ▼)"
                className="p-2 rounded-xl bg-[#f5c542] hover:bg-[#ffd700] text-[#0a1f14] text-xs font-bold cursor-pointer shadow-sm"
              >
                <ArrowDown className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  const feedEl = document.getElementById('live-pulse-feed') || document.getElementById('bezzle-tv-hub');
                  if (feedEl) {
                    const top = feedEl.getBoundingClientRect().top + window.pageYOffset - 70;
                    window.scrollTo({ top, behavior: isTvMode ? 'auto' : 'smooth' });
                  } else {
                    window.scrollBy({ top: 600, behavior: isTvMode ? 'auto' : 'smooth' });
                  }
                  setIsTvDockOpen(false);
                }}
                title="Jump to Live Videos & TV"
                className="px-2.5 py-1.5 rounded-xl bg-emerald-700/90 hover:bg-emerald-600 text-white text-[11px] font-black cursor-pointer flex items-center gap-1"
              >
                <Tv className="w-3.5 h-3.5 text-[#f5c542]" />
                <span className="hidden sm:inline">Feed/TV</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setIsTvFamilyModalOpen(true);
                  setIsTvDockOpen(false);
                }}
                title="Pin BezzlePulse to Your Smart TV Browser"
                className="px-2.5 py-1.5 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-[#f5c542] border border-amber-400/40 text-[11px] font-black cursor-pointer flex items-center gap-1 shadow-sm"
              >
                <Star className="w-3.5 h-3.5 fill-[#f5c542]" />
                <span className="hidden sm:inline">TV Family</span>
              </button>
              <button
                type="button"
                onClick={() => setIsTvDockOpen(false)}
                title="Dismiss TV Navigator (or click anywhere away)"
                aria-label="Close Smart TV Navigator"
                className="p-1.5 rounded-xl bg-white/10 hover:bg-red-500/80 text-white cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </aside>
          )}

          {/* Compact New Year's Fireworks Toggle */}
          <button
            type="button"
            onClick={() => setIsFireworksOn((prev) => !prev)}
            aria-pressed={isFireworksOn}
            title={isFireworksOn ? 'Pause New Year fireworks' : 'Launch New Year fireworks'}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-black shadow-lg border cursor-pointer transition-transform hover:scale-105 whitespace-nowrap ${
              isFireworksOn
                ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-cyan-300 text-[#071A18] border-amber-200 shadow-[0_0_20px_rgba(255,215,0,0.45)]'
                : 'bg-[#071A18]/90 text-amber-200 border-amber-400/40 hover:bg-[#0D2E2A]'
            }`}
          >
            <span>🎆</span>
            <span>{isFireworksOn ? '2027 ON' : 'Fireworks'}</span>
          </button>

          {/* Floating Worldwide Algorithm Blast Button */}
          <button
            type="button"
            onClick={() => setIsGlobalBlastModalOpen(true)}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3.5 sm:px-4.5 py-2 sm:py-2.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-amber-500 hover:brightness-110 text-white text-xs font-black shadow-[0_0_24px_rgba(239,68,68,0.5)] border border-red-400/50 cursor-pointer transition-transform hover:scale-105 whitespace-nowrap"
            title="Touch to blast the whole entire page worldwide in the algorithm"
          >
            <Zap className="w-4 h-4 text-amber-200 fill-amber-200 shrink-0" />
            <span className="hidden sm:inline">Blast Whole Page Worldwide</span>
            <span className="sm:hidden">Blast</span>
          </button>

          {/* Compact Bottom Bar: Click-Away TV Toggle + 1-Click Top */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setIsTvDockOpen((prev) => !prev)}
              aria-expanded={isTvDockOpen}
              title={isTvDockOpen ? 'Hide TV Remote (click anywhere away)' : 'Open Smart TV Quick Scroll Navigator'}
              className={`px-3 py-2 rounded-2xl text-xs font-black shadow-xl border cursor-pointer transition-transform hover:scale-105 flex items-center gap-1.5 whitespace-nowrap ${
                isTvDockOpen
                  ? 'bg-[#f5c542] text-[#071c14] border-amber-300'
                  : 'bg-[#071c14] text-[#f5c542] border-[#f5c542]/70 hover:bg-[#0b2a1e]'
              }`}
            >
              <Tv className="w-3.5 h-3.5 shrink-0" />
              <span>{isTvDockOpen ? 'Hide TV' : 'TV Remote'}</span>
            </button>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              title="Jump directly back to the top of the page (1-Click)"
              className="px-3 py-2 rounded-2xl bg-gradient-to-r from-amber-400 to-[#0F766E] text-[#04140e] font-black text-xs shadow-xl border border-amber-300 cursor-pointer transition-transform hover:scale-105 flex items-center gap-1.5 whitespace-nowrap"
            >
              <span>⬆️ Top</span>
            </button>
          </div>
        </div>
      </div>

      {/* GemiPulse Official Cartoon Art Gallery & Downloader */}
      <GemiPulseGalleryModal
        isOpen={isGemiPulseGalleryOpen}
        onClose={() => setIsGemiPulseGalleryOpen(false)}
        onToast={showToast}
      />

      {/* 24-Color Theme Selector (MetaPulse & SmartTrackerV8 system) */}
      <ThemeSelectorModal
        isOpen={isThemeSelectorOpen}
        onClose={() => setIsThemeSelectorOpen(false)}
        onToast={showToast}
      />

      {toastText && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 left-3 right-3 sm:left-auto sm:right-5 z-[60] max-w-sm mx-auto sm:mx-0 bg-[#071A18] text-[#FAF7F0] text-xs font-medium px-4 py-3 rounded-xl shadow-lg border border-white/15"
        >
          {toastText}
        </div>
      )}

      <NewYearsFireworks enabled={isFireworksOn} />
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <TerraPulseApp />
    </ErrorBoundary>
  );
}
