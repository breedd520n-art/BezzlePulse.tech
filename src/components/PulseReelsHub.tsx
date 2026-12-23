import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Check,
  Disc3,
  Flame,
  Heart,
  MessageCircle,
  Music2,
  Play,
  Plus,
  Radio,
  RefreshCw,
  Search,
  Send,
  Share2,
  Sparkles,
  Upload,
  UserCheck,
  UserPlus,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import { PULSE_REELS_CATALOG } from '../data/pulseReels';
import { JAMAICAN_SOUNDTRACKS } from '../data/soundtracks';
import type {
  PulseRecommendationMode,
  PulseReelComment,
  PulseReelItem,
} from '../types';
import { compressImageToDataUrl } from '../utils/imageUpload';
import { HighResYtImage } from './HighResYtImage';
import { TikTokFraternityHub } from './TikTokFraternityHub';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';

interface PulseReelsHubProps {
  rewardBalanceUsd: number;
  userDisplayName: string;
  isFirebaseSignedIn: boolean;
  onWatchReward?: (rewardUsd: number, rewardXp: number, reelTitle: string) => void;
  onOpenSoundtrack?: (trackId?: string) => void;
  onOpenConnect: () => void;
  onToast: (msg: string) => void;
  initialReelId?: string;
}

const FYP_STORAGE_KEY = 'bezzlepulse_pulsereels_fyp_v1';
const LIKES_STORAGE_KEY = 'bezzlepulse_pulsereels_likes_v1';
const SAVED_STORAGE_KEY = 'bezzlepulse_pulsereels_saved_v1';
const FOLLOWING_STORAGE_KEY = 'bezzlepulse_pulsereels_following_v1';
const REWARDED_REELS_KEY = 'bezzlepulse_pulsereels_rewarded_v1';

interface UserFypProfile {
  tagAffinity: Record<string, number>;
  soundAffinity: Record<string, number>;
  categoryAffinity: Record<string, number>;
  totalShortsWatched: number;
}

const DEFAULT_FYP_PROFILE: UserFypProfile = {
  tagAffinity: {
    dancehall: 6,
    jamaica: 5,
    soundsystem: 5,
    street: 4,
    pulsereels: 6,
    comedy: 3,
  },
  soundAffinity: {
    'bishmeezy-roll-out': 5,
    'money-pallet-street-safety': 4,
  },
  categoryAffinity: {
    dancehall: 5,
    sound_system: 4,
    island_vibe: 4,
  },
  totalShortsWatched: 0,
};

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

function saveJson<T>(key: string, data: T) {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch {
    // ignore
  }
}

export function PulseReelsHub({
  rewardBalanceUsd,
  userDisplayName,
  isFirebaseSignedIn,
  onWatchReward,
  onOpenSoundtrack,
  onOpenConnect,
  onToast,
  initialReelId,
}: PulseReelsHubProps) {
  const [recommendationMode, setRecommendationMode] =
    useState<PulseRecommendationMode>('foryou');
  const [feedItems, setFeedItems] = useState<PulseReelItem[]>(PULSE_REELS_CATALOG);
  const [feedSortEpoch, setFeedSortEpoch] = useState(0);
  const [activeReelId, setActiveReelId] = useState<string>(() => {
    if (initialReelId && PULSE_REELS_CATALOG.some((r) => r.id === initialReelId)) {
      return initialReelId;
    }
    return PULSE_REELS_CATALOG[0]?.id ?? '';
  });
  const [isMuted, setIsMuted] = useState(true);
  const [failedReelIds, setFailedReelIds] = useState<Record<string, boolean>>({});
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // User engagement state stored locally & synced
  const [fypProfile, setFypProfile] = useState<UserFypProfile>(() =>
    readJson(FYP_STORAGE_KEY, DEFAULT_FYP_PROFILE),
  );
  const [likedReelIds, setLikedReelIds] = useState<string[]>(() =>
    readJson(LIKES_STORAGE_KEY, []),
  );
  const [savedReelIds, setSavedReelIds] = useState<string[]>(() =>
    readJson(SAVED_STORAGE_KEY, []),
  );
  const [followingCreators, setFollowingCreators] = useState<string[]>(() =>
    readJson(FOLLOWING_STORAGE_KEY, ['Kingston Dancerz']),
  );
  const [rewardedReelIds, setRewardedReelIds] = useState<string[]>(() =>
    readJson(REWARDED_REELS_KEY, []),
  );

  // Interactive drawers & overlays
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentsMap, setCommentsMap] = useState<Record<string, PulseReelComment[]>>({
    'pulse-dancehall-viral-dance': [
      {
        id: 'c1',
        shortId: 'pulse-sean-paul-temperature',
        authorName: 'Kingston Fan',
        text: 'Sean Paul "Temperature" never gets old — instant energy every time!',
        likesCount: 142,
        createdAt: '12m ago',
      },
      {
        id: 'c2',
        shortId: 'pulse-sean-paul-temperature',
        authorName: 'Negril Vibes',
        text: 'Love seeing real Jamaican legends and verified live sets back-to-back!',
        likesCount: 88,
        createdAt: '1h ago',
      },
    ],
  });
  const [commentInput, setCommentInput] = useState('');
  const [shareOpen, setShareOpen] = useState(false);
  const [soundModalOpen, setSoundModalOpen] = useState(false);
  const [isUploaderOpen, setIsUploaderOpen] = useState(false);

  // Floating heart burst on double tap
  const [floatingHearts, setFloatingHearts] = useState<
    { id: number; x: number; y: number }[]
  >([]);

  // Reel Uploader Form
  const [uploadTitle, setUploadTitle] = useState('');
  const [uploadCaption, setUploadCaption] = useState('');
  const [uploadTags, setUploadTags] = useState('#PulseReels #Dancehall #Jamaica #BezzlePulse');
  const [uploadMediaUrl, setUploadMediaUrl] = useState('');
  const [uploadSoundId, setUploadSoundId] = useState<string>('sean-paul-temperature');
  const [uploadSubmitting, setUploadSubmitting] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const lastTapTimeRef = useRef(0);
  const heartIdGenRef = useRef(0);
  const watchTimerRef = useRef<number | null>(null);
  const rewardedIdsRef = useRef<string[]>(rewardedReelIds);
  const fypSnapshotRef = useRef({
    fypProfile,
    followingCreators,
    likedReelIds,
  });
  fypSnapshotRef.current = {
    fypProfile,
    followingCreators,
    likedReelIds,
  };

  useEffect(() => {
    rewardedIdsRef.current = rewardedReelIds;
  }, [rewardedReelIds]);

  // Sync deep-linked reel ID when passed from front stage or URL
  useEffect(() => {
    if (initialReelId && feedItems.some((r) => r.id === initialReelId)) {
      setActiveReelId(initialReelId);
    }
  }, [initialReelId, feedItems]);

  // Sync state to localStorage
  useEffect(() => {
    saveJson(FYP_STORAGE_KEY, fypProfile);
  }, [fypProfile]);
  useEffect(() => {
    saveJson(LIKES_STORAGE_KEY, likedReelIds);
  }, [likedReelIds]);
  useEffect(() => {
    saveJson(SAVED_STORAGE_KEY, savedReelIds);
  }, [savedReelIds]);
  useEffect(() => {
    saveJson(FOLLOWING_STORAGE_KEY, followingCreators);
  }, [followingCreators]);
  useEffect(() => {
    saveJson(REWARDED_REELS_KEY, rewardedReelIds);
  }, [rewardedReelIds]);

  // Recommendation Engine: Only re-order when feed items, mode, or user-requested refresh changes
  // (never mid-playback on watch ticks, likes, or follows, which would yank the active video).
  const rankedFeed = useMemo(() => {
    const list = [...feedItems];
    const snap = fypSnapshotRef.current;

    if (recommendationMode === 'trending') {
      return list.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
    }
    if (recommendationMode === 'following') {
      const followed = list.filter((item) =>
        snap.followingCreators.includes(item.authorName),
      );
      return followed.length > 0 ? followed : list;
    }
    if (recommendationMode === 'sounds') {
      return list.filter((item) => Boolean(item.soundTrackId));
    }
    if (recommendationMode === 'dancehall') {
      return list.filter(
        (item) =>
          item.pairedCategory === 'dancehall' ||
          item.pairedCategory === 'sound_system',
      );
    }

    // Default: 'foryou' (Personalized Algorithm snapshot)
    return list.sort((a, b) => {
      const score = (item: PulseReelItem) => {
        let sc = 0;
        if (snap.followingCreators.includes(item.authorName)) sc += 30;
        if (snap.likedReelIds.includes(item.id)) sc += 15;
        const catPoints = snap.fypProfile.categoryAffinity[item.pairedCategory] || 0;
        sc += catPoints * 5;
        if (item.soundTrackId) {
          const soundPoints = snap.fypProfile.soundAffinity[item.soundTrackId] || 0;
          sc += soundPoints * 4;
        }
        for (const tag of item.hashtags) {
          const clean = tag.replace('#', '').toLowerCase();
          const tagPts = snap.fypProfile.tagAffinity[clean] || 0;
          sc += tagPts * 3;
        }
        const eng = (item.likesCount || 0) / Math.max(1, (item.viewsCount || 1000) / 100);
        sc += Math.min(25, eng);
        return sc;
      };
      return score(b) - score(a);
    });
  }, [feedItems, recommendationMode, feedSortEpoch]);

  const foundIndex = rankedFeed.findIndex((r) => r.id === activeReelId);
  const activeIndex = foundIndex >= 0 ? foundIndex : 0;
  const activeReel: PulseReelItem | undefined =
    rankedFeed[activeIndex] || rankedFeed[0];

  const goToIndex = (idx: number) => {
    if (rankedFeed.length === 0) return;
    const clamped = Math.max(0, Math.min(rankedFeed.length - 1, idx));
    const target = rankedFeed[clamped];
    if (target) {
      setActiveReelId(target.id);
    }
  };

  // Keep activeReelId aligned if current filter mode excludes the previous reel
  useEffect(() => {
    if (rankedFeed.length > 0 && foundIndex < 0) {
      setActiveReelId(rankedFeed[0].id);
    }
  }, [rankedFeed, foundIndex]);

  // Toggle YouTube embed mute state smoothly without reloading/restarting playback
  useEffect(() => {
    const win = iframeRef.current?.contentWindow;
    if (!win) return;
    try {
      win.postMessage(
        JSON.stringify({
          event: 'command',
          func: isMuted ? 'mute' : 'unMute',
          args: [],
        }),
        '*',
      );
    } catch {
      // ignore cross-origin postMessage restriction
    }
  }, [isMuted]);

  // Watch completion reward and profile learning (runs once per reel view without re-sorting feed)
  useEffect(() => {
    if (!activeReel) return;

    if (watchTimerRef.current !== null) {
      window.clearTimeout(watchTimerRef.current);
    }

    const reelSnapshot = activeReel;
    watchTimerRef.current = window.setTimeout(() => {
      setFypProfile((prev) => {
        const nextCategory = { ...prev.categoryAffinity };
        const nextSound = { ...prev.soundAffinity };
        const nextTags = { ...prev.tagAffinity };

        const cat = reelSnapshot.pairedCategory;
        nextCategory[cat] = (nextCategory[cat] || 0) + 1;
        if (reelSnapshot.soundTrackId) {
          nextSound[reelSnapshot.soundTrackId] =
            (nextSound[reelSnapshot.soundTrackId] || 0) + 1;
        }
        for (const t of reelSnapshot.hashtags) {
          const clean = t.replace('#', '').toLowerCase();
          nextTags[clean] = (nextTags[clean] || 0) + 1;
        }
        return {
          tagAffinity: nextTags,
          soundAffinity: nextSound,
          categoryAffinity: nextCategory,
          totalShortsWatched: prev.totalShortsWatched + 1,
        };
      });

      if (!rewardedIdsRef.current.includes(reelSnapshot.id)) {
        setRewardedReelIds((prev) =>
          prev.includes(reelSnapshot.id) ? prev : [...prev, reelSnapshot.id],
        );
        if (onWatchReward) {
          onWatchReward(
            reelSnapshot.rewardUsd,
            reelSnapshot.rewardXp,
            reelSnapshot.title,
          );
        } else {
          onToast(
            `+$${reelSnapshot.rewardUsd.toFixed(2)} USDC & +${reelSnapshot.rewardXp} XP reel reward!`,
          );
        }
      }
    }, 4500);

    return () => {
      if (watchTimerRef.current !== null) {
        window.clearTimeout(watchTimerRef.current);
      }
    };
  }, [activeReel?.id]);

  // Live vertical shorts search
  const handleLiveShortsSearch = async (queryText: string) => {
    if (!queryText.trim()) return;
    setIsSearching(true);
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(queryText.trim())}&mode=shorts`,
      );
      if (!res.ok) throw new Error('Search failed');
      const data = (await res.json()) as {
        ok?: boolean;
        items?: Array<{
          videoId: string;
          title: string;
          channelName: string;
          posterUrl: string;
        }>;
      };
      if (data.items && data.items.length > 0) {
        const mapped: PulseReelItem[] = data.items.map((item, idx) => ({
          id: `live-reel-${item.videoId}`,
          title: item.title,
          authorName: item.channelName || 'Caribbean Creator',
          authorHandle: (item.channelName || 'creator').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20),
          authorAvatarUrl: item.posterUrl,
          verified: true,
          youtubeId: item.videoId,
          posterUrl: item.posterUrl,
          caption: `${item.title} — verified from ${item.channelName || 'Creator'}.`,
          hashtags: ['#Trending', '#Dancehall', '#PulseReels', '#BezzlePulse'],
          soundTrackTitle: item.title,
          soundTrackArtist: item.channelName || 'Verified Creator',
          likesCount: 15400 + idx * 2300,
          commentsCount: 320 + idx * 45,
          sharesCount: 890 + idx * 110,
          viewsCount: 240000 + idx * 18000,
          viewsLabel: 'Trending',
          recommendationReason: `✨ Recommended · Matches search "${queryText}"`,
          pairedCategory: 'dancehall',
          rewardUsd: 0.05,
          rewardXp: 10,
        }));

        setFeedItems((prev) => {
          const existingIds = new Set(prev.map((i) => i.id));
          const fresh = mapped.filter((i) => !existingIds.has(i.id));
          return [...fresh, ...prev];
        });
        if (mapped[0]) {
          setActiveReelId(mapped[0].id);
        }
        onToast(`Loaded ${mapped.length} live trending reels for "${queryText}".`);
      }
    } catch {
      onToast('Live search unavailable; browsing curated Jamaican reels.');
    } finally {
      setIsSearching(false);
    }
  };

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'j' || e.key === 'MediaTrackNext' || e.key === 'PageDown') {
        e.preventDefault();
        goToIndex(activeIndex + 1);
      } else if (e.key === 'ArrowUp' || e.key === 'k' || e.key === 'MediaTrackPrevious' || e.key === 'PageUp') {
        e.preventDefault();
        goToIndex(activeIndex - 1);
      } else if (e.key === 'm' || e.key === 'AudioVolumeMute') {
        setIsMuted((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, rankedFeed]);

  // Double tap video for floating heart burst & like
  const handleVideoAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    const delta = now - lastTapTimeRef.current;
    lastTapTimeRef.current = now;

    if (delta < 350 && activeReel) {
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = ++heartIdGenRef.current;
      setFloatingHearts((prev) => [...prev, { id, x, y }]);
      setTimeout(() => {
        setFloatingHearts((prev) => prev.filter((h) => h.id !== id));
      }, 900);

      if (!likedReelIds.includes(activeReel.id)) {
        setLikedReelIds((prev) => [...prev, activeReel.id]);
        onToast('Liked! Recommended on your PulseReels For You page.');
      }
    }
  };

  const handleToggleLike = (reelId: string) => {
    if (likedReelIds.includes(reelId)) {
      setLikedReelIds((prev) => prev.filter((id) => id !== reelId));
    } else {
      setLikedReelIds((prev) => [...prev, reelId]);
      onToast('Liked! More videos like this will appear on your feed.');
    }
  };

  const handleToggleSave = (reelId: string) => {
    if (savedReelIds.includes(reelId)) {
      setSavedReelIds((prev) => prev.filter((id) => id !== reelId));
      onToast('Removed from Saved.');
    } else {
      setSavedReelIds((prev) => [...prev, reelId]);
      onToast('Saved to your Favorites collection.');
    }
  };

  const handleToggleFollow = (creatorName: string) => {
    if (followingCreators.includes(creatorName)) {
      setFollowingCreators((prev) => prev.filter((c) => c !== creatorName));
      onToast(`Unfollowed ${creatorName}.`);
    } else {
      setFollowingCreators((prev) => [...prev, creatorName]);
      onToast(`Following ${creatorName}! New PulseReels will appear on your feed.`);
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeReel) return;
    const text = commentInput.trim();
    if (!text) return;
    const newComment: PulseReelComment = {
      id: `c_${Date.now()}`,
      shortId: activeReel.id,
      authorName: userDisplayName || 'Explorer',
      text,
      likesCount: 0,
      createdAt: 'Just now',
    };
    setCommentsMap((prev) => ({
      ...prev,
      [activeReel.id]: [newComment, ...(prev[activeReel.id] || [])],
    }));
    setCommentInput('');
    onToast('Comment posted.');
  };

  const handleShare = () => {
    setShareOpen(true);
  };

  const handleCreateReelSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const title = uploadTitle.trim();
    if (!title) return;
    setUploadSubmitting(true);
    try {
      const selectedSound =
        JAMAICAN_SOUNDTRACKS.find((t) => t.id === uploadSoundId) ||
        JAMAICAN_SOUNDTRACKS[0];
      const tags = uploadTags
        .split(/\s+/)
        .filter((t) => t.startsWith('#'))
        .slice(0, 6);

      const newReel: PulseReelItem = {
        id: `reel_${Date.now()}`,
        title,
        authorName: userDisplayName || 'My Creator Studio',
        authorHandle: (userDisplayName || 'creator').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 18),
        authorAvatarUrl: uploadMediaUrl || 'https://i.ytimg.com/vi/CPqf-TzSCd4/maxresdefault.jpg',
        verified: true,
        posterUrl: uploadMediaUrl || 'https://i.ytimg.com/vi/CPqf-TzSCd4/maxresdefault.jpg',
        videoUrl: uploadMediaUrl,
        caption: `${uploadCaption.trim()} — ${title}`,
        hashtags: tags.length > 0 ? tags : ['#PulseReels', '#Dancehall', '#Jamaica', '#BezzlePulse'],
        soundTrackTitle: selectedSound.title,
        soundTrackArtist: selectedSound.artist,
        soundTrackId: selectedSound.id,
        likesCount: 1,
        commentsCount: 0,
        sharesCount: 0,
        viewsCount: 1,
        viewsLabel: 'New',
        recommendationReason: '🌟 Your Community Upload · Now Live on PulseReels FYP',
        pairedCategory: 'dancehall',
        rewardUsd: 0.05,
        rewardXp: 10,
        isUserUpload: true,
      };

      setFeedItems((prev) => [newReel, ...prev]);
      setActiveReelId(newReel.id);
      setIsUploaderOpen(false);
      setUploadTitle('');
      setUploadCaption('');
      setUploadMediaUrl('');
      onToast('Your PulseReel is live on the BezzlePulse For You Page!');
    } finally {
      setUploadSubmitting(false);
    }
  };

  const pairedSoundtrack = activeReel?.soundTrackId
    ? JAMAICAN_SOUNDTRACKS.find((t) => t.id === activeReel.soundTrackId)
    : null;

  return (
    <div className="space-y-6">
      {/* Pinned Jamaica & Diaspora TikTok Live Fraternity & Matches Banner */}
      <TikTokFraternityHub onToast={onToast} />

      {/* Super-Hub PulseReels Header & Recommendation Switcher */}
      <div className="relative">
        <TropicalLeafCorners variant="dark" size="md" edges />
        <section className="panel-watermark modern-shell relative overflow-hidden bg-[#041B19] text-white p-5 sm:p-7 space-y-5">
        {/* Ambient Glow Orbs */}
        <div className="pointer-events-none absolute -right-16 -top-16 w-80 h-80 rounded-full bg-emerald-400/16 blur-3xl" />
        <div className="pointer-events-none absolute -left-16 -bottom-16 w-80 h-80 rounded-full bg-cyan-400/14 blur-3xl" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-ping" />
              <span className="w-2.5 h-2.5 -ml-4.5 rounded-full bg-amber-500" />
              <p className="text-xs font-bold text-amber-300 tracking-wider uppercase flex items-center gap-1.5">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                PulseReels · Jamaica &amp; Diaspora Vibration Engine
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight">
              Vertical Social Video &amp; Island Sound Stage
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
              Proprietary Caribbean vertical video feed. Swipe through Kingston street battles, Negril sunsets, sound-clash dubplates, and earn +$0.05 USDC per stream.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => {
                setFeedSortEpoch((v) => v + 1);
                onToast('PulseReels feed updated with your latest likes & plays.');
              }}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-emerald-100 border border-white/15 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Refresh Mix
            </button>
            <button
              type="button"
              onClick={() => setIsUploaderOpen(true)}
              className="inline-flex items-center gap-2 px-4.5 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-white text-xs sm:text-sm font-semibold shadow-lg shadow-emerald-950/40 transition-all cursor-pointer whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              Upload Reel
            </button>
          </div>
        </div>

        {/* Algorithm Vibration Tabs + Live Search */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-white/10">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {(
              [
                { id: 'foryou', label: '🔥 For You Pulse', icon: Sparkles },
                { id: 'trending', label: '⚡ Trending Jamaica', icon: RefreshCw },
                { id: 'sounds', label: '🔊 Sound System Reels', icon: Music2 },
                {
                  id: 'following',
                  label: `👥 Following (${followingCreators.length})`,
                  icon: UserCheck,
                },
                { id: 'dancehall', label: '🇯🇲 Street Dancehall', icon: Disc3 },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = recommendationMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setRecommendationMode(id);
                  }}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-amber-500 to-emerald-600 text-white shadow-md'
                      : 'bg-white/10 text-emerald-100/70 hover:bg-white/15 hover:text-white'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </div>

          {/* Quick Search */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleLiveShortsSearch(searchQuery);
            }}
            className="relative flex items-center min-w-[240px]"
          >
            <Search className="w-3.5 h-3.5 text-emerald-300 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reels or sounds..."
              className="w-full pl-8 pr-16 py-2 text-xs bg-black/40 border border-white/15 rounded-xl text-white placeholder:text-emerald-200/50 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              disabled={isSearching || !searchQuery.trim()}
              className="absolute right-1 px-2.5 py-1 text-[11px] font-semibold bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg disabled:opacity-50 cursor-pointer"
            >
              {isSearching ? '...' : 'Find'}
            </button>
          </form>
        </div>
        </section>
      </div>

      {/* Main PulseReels Full Vertical Player Viewport */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-8">
        {/* Vertical Reel Canvas (9:16 Aspect Ratio) */}
        <div
          ref={containerRef}
          onClick={handleVideoAreaClick}
          className="relative w-full max-w-[420px] max-h-[78dvh] aspect-[9/16] bg-[#031513] rounded-3xl overflow-hidden shadow-[0_24px_60px_-15px_rgba(2,19,16,0.8)] border-2 border-emerald-500/30 select-none group"
        >
          {activeReel ? (
            <>
              {/* Media Element: Direct MP4 Video or YouTube Short IFrame */}
              {activeReel.videoUrl && !failedReelIds[activeReel.id] ? (
                <video
                  key={activeReel.videoUrl}
                  src={activeReel.videoUrl}
                  poster={activeReel.posterUrl}
                  preload="metadata"
                  autoPlay
                  loop
                  playsInline
                  muted={isMuted}
                  onError={() => {
                    setFailedReelIds((prev) => ({ ...prev, [activeReel.id]: true }));
                    onToast('Reel stream could not play on this device — showing preview.');
                  }}
                  className="w-full h-full object-contain bg-black"
                />
              ) : activeReel.youtubeId ? (
                <iframe
                  ref={iframeRef}
                  key={activeReel.youtubeId}
                  src={`https://www.youtube.com/embed/${activeReel.youtubeId}?autoplay=1&mute=1&enablejsapi=1&loop=1&playlist=${activeReel.youtubeId}&controls=1&modestbranding=1&rel=0&playsinline=1&vq=hd1080&hd=1`}
                  title={activeReel.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
                  allowFullScreen
                  onLoad={() => {
                    if (!isMuted) {
                      try {
                        iframeRef.current?.contentWindow?.postMessage(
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
                  src={activeReel.posterUrl}
                  alt={activeReel.title}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Atmospheric Scrims for Rich Legibility */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-black/85 via-black/40 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-72 bg-gradient-to-t from-black/95 via-black/50 to-transparent" />

              {/* Top Banner: Algorithm Reason & Audio Toggle & Live Equalizer */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-20">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-black/60 text-[#FDE68A] backdrop-blur-md border border-white/15 truncate max-w-[240px]">
                    {activeReel.recommendationReason}
                  </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  {/* Miniature Animated Soundwave Bars when unmuted */}
                  {!isMuted && (
                    <div className="flex items-end gap-0.5 h-4 px-2 py-1 bg-black/50 backdrop-blur-md rounded-full border border-emerald-400/30">
                      <span className="w-1 bg-emerald-400 rounded-full animate-[bounce_0.6s_ease-in-out_infinite] h-3" />
                      <span className="w-1 bg-amber-400 rounded-full animate-[bounce_0.8s_ease-in-out_infinite] h-4" />
                      <span className="w-1 bg-emerald-300 rounded-full animate-[bounce_0.5s_ease-in-out_infinite] h-2.5" />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setIsMuted((prev) => !prev);
                    }}
                    title={isMuted ? 'Unmute' : 'Mute'}
                    className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md hover:bg-black cursor-pointer border border-white/20 transition-transform active:scale-90"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4 text-rose-400" />
                    ) : (
                      <Volume2 className="w-4 h-4 text-emerald-400" />
                    )}
                  </button>
                </div>
              </div>

              {/* Floating Hearts from Double-Tap */}
              {floatingHearts.map((h) => (
                <div
                  key={h.id}
                  style={{ left: `${h.x}px`, top: `${h.y}px` }}
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 z-30 animate-ping text-rose-500 font-extrabold text-5xl"
                >
                  ❤️
                </div>
              ))}

              {/* Right Vertical Action Stack */}
              <div className="absolute right-3 bottom-16 flex flex-col items-center gap-4 z-20">
                {/* Creator Avatar with Follow (+) */}
                <div className="relative flex flex-col items-center">
                  <img
                    src={activeReel.authorAvatarUrl}
                    alt={activeReel.authorName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-emerald-400 shadow-lg bg-black"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFollow(activeReel.authorName);
                    }}
                    title={
                      followingCreators.includes(activeReel.authorName)
                        ? 'Following'
                        : 'Follow Creator'
                    }
                    className={`absolute -bottom-2 w-5 h-5 rounded-full flex items-center justify-center text-white text-xs font-bold transition-all shadow-md cursor-pointer ${
                      followingCreators.includes(activeReel.authorName)
                        ? 'bg-emerald-600'
                        : 'bg-amber-500 hover:scale-110'
                    }`}
                  >
                    {followingCreators.includes(activeReel.authorName) ? (
                      <Check className="w-3 h-3" />
                    ) : (
                      <Plus className="w-3 h-3" />
                    )}
                  </button>
                </div>

                {/* Like / Heart */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleLike(activeReel.id);
                  }}
                  className="flex flex-col items-center gap-0.5 text-white hover:scale-110 transition-transform cursor-pointer"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md ${
                      likedReelIds.includes(activeReel.id)
                        ? 'bg-rose-500/90 text-white'
                        : 'bg-black/60 text-white border border-white/20'
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedReelIds.includes(activeReel.id) ? 'fill-white' : ''
                      }`}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-white drop-shadow">
                    {(activeReel.likesCount + (likedReelIds.includes(activeReel.id) ? 1 : 0)).toLocaleString()}
                  </span>
                </button>

                {/* Comments */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCommentsOpen(true);
                  }}
                  className="flex flex-col items-center gap-0.5 text-white hover:scale-110 transition-transform cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md border border-white/20">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-white drop-shadow">
                    {(commentsMap[activeReel.id]?.length || activeReel.commentsCount).toLocaleString()}
                  </span>
                </button>

                {/* Save / Bookmark */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleSave(activeReel.id);
                  }}
                  className="flex flex-col items-center gap-0.5 text-white hover:scale-110 transition-transform cursor-pointer"
                >
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md ${
                      savedReelIds.includes(activeReel.id)
                        ? 'bg-amber-500/90 text-white'
                        : 'bg-black/60 text-white border border-white/20'
                    }`}
                  >
                    <Bookmark
                      className={`w-5 h-5 ${
                        savedReelIds.includes(activeReel.id) ? 'fill-white' : ''
                      }`}
                    />
                  </div>
                  <span className="text-[11px] font-bold text-white drop-shadow">
                    {savedReelIds.includes(activeReel.id) ? 'Saved' : 'Save'}
                  </span>
                </button>

                {/* Share */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare();
                  }}
                  className="flex flex-col items-center gap-0.5 text-white hover:scale-110 transition-transform cursor-pointer"
                >
                  <div className="w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md border border-white/20">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold text-white drop-shadow">
                    {activeReel.sharesCount.toLocaleString()}
                  </span>
                </button>

                {/* Spinning Sound System Vinyl Disc */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSoundModalOpen(true);
                  }}
                  title="View Sound & Track Info"
                  className="mt-1 relative flex items-center justify-center group/disc cursor-pointer"
                >
                  <div className="w-11 h-11 rounded-full bg-gradient-to-tr from-black via-zinc-900 to-black border-2 border-amber-400 shadow-xl flex items-center justify-center animate-spin [animation-duration:5s]">
                    <div className="w-4 h-4 rounded-full bg-amber-500 border border-black flex items-center justify-center">
                      <span className="w-1 h-1 rounded-full bg-black" />
                    </div>
                  </div>
                  <Disc3 className="w-3.5 h-3.5 text-amber-300 absolute pointer-events-none" />
                </button>
              </div>

              {/* Bottom Reel Details: Creator, Caption, Sound Ticker */}
              <div className="absolute inset-x-4 bottom-4 space-y-2 z-20 pr-16 text-left">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-white drop-shadow-md">
                    @{activeReel.authorHandle}
                  </span>
                  {activeReel.verified && (
                    <span className="inline-flex items-center px-1.5 py-0.2 rounded-full text-[9px] font-bold bg-amber-400 text-black">
                      VERIFIED
                    </span>
                  )}
                  <span className="text-[11px] text-emerald-300 font-mono-num">
                    · {activeReel.viewsLabel} views
                  </span>
                </div>

                <p className="text-xs text-white/95 line-clamp-2 leading-snug drop-shadow-sm font-medium">
                  {activeReel.caption}
                </p>

                <div className="flex flex-wrap items-center gap-1.5 text-[11px] text-amber-300 font-medium">
                  {activeReel.hashtags.map((tag) => (
                    <span key={tag} className="hover:underline cursor-pointer">
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Sound System Soundtrack Ticker */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSoundModalOpen(true);
                  }}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/60 hover:bg-black/80 backdrop-blur-md border border-amber-400/30 text-xs text-amber-200 transition-colors w-full cursor-pointer"
                >
                  <Music2 className="w-3.5 h-3.5 text-amber-400 shrink-0 animate-pulse" />
                  <span className="truncate font-semibold text-[11px]">
                    ♫ {activeReel.soundTrackArtist} — {activeReel.soundTrackTitle}
                  </span>
                  <span className="ml-auto text-[10px] text-emerald-300 font-bold shrink-0">
                    +$0.05 USDC
                  </span>
                </button>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-white space-y-3">
              <Disc3 className="w-12 h-12 text-amber-400 animate-spin" />
              <p className="text-sm font-semibold">No reels in this mode</p>
              <button
                type="button"
                onClick={() => setRecommendationMode('foryou')}
                className="px-4 py-2 bg-emerald-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Return to For You Pulse
              </button>
            </div>
          )}
        </div>

        {/* Up / Down Navigation Controls & Reel Playlist */}
        <div className="flex flex-col items-center gap-4">
          <div className="flex lg:flex-col items-center gap-3">
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={() => goToIndex(activeIndex - 1)}
              title="Previous PulseReel (Up Arrow / k)"
              className="w-12 h-12 rounded-2xl bg-white hover:bg-emerald-50 border border-[#E3DAC9] text-[#0B2523] flex items-center justify-center shadow-sm disabled:opacity-30 cursor-pointer transition-all hover:scale-105 active:scale-95"
            >
              <ArrowUp className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold font-mono-num text-[#0B2523] px-2">
              {activeIndex + 1} / {rankedFeed.length}
            </span>

            <button
              type="button"
              disabled={activeIndex >= rankedFeed.length - 1}
              onClick={() => goToIndex(activeIndex + 1)}
              title="Next PulseReel (Down Arrow / j)"
              className="w-12 h-12 rounded-2xl bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-white flex items-center justify-center shadow-md disabled:opacity-30 cursor-pointer transition-all hover:scale-105 active:scale-95"
            >
              <ArrowDown className="w-5 h-5" />
            </button>
          </div>

          {/* Quick Reel Selector Carousel */}
          <div className="w-full max-w-[420px] lg:max-w-[260px] space-y-2 pt-2">
            <p className="text-xs font-bold text-[#0F766E] uppercase tracking-wider">
              Upcoming In Feed
            </p>
            <div className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-y-auto max-h-[360px] pr-1">
              {rankedFeed.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => setActiveReelId(reel.id)}
                  className={`flex items-center gap-2.5 p-2 rounded-xl text-left transition-all cursor-pointer shrink-0 w-48 lg:w-full border ${
                    idx === activeIndex
                      ? 'bg-[#0B2523] text-white border-[#0B2523] shadow-sm'
                      : 'bg-white hover:bg-[#FAF7F0] text-[#0B2523] border-[#E3DAC9]'
                  }`}
                >
                  <HighResYtImage
                    src={reel.posterUrl}
                    alt={reel.title}
                    className="w-10 h-10 rounded-lg object-cover shrink-0"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold truncate leading-tight">
                      {reel.title}
                    </p>
                    <p className="text-[10px] text-amber-500 truncate">
                      @{reel.authorHandle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Interactive Comments Drawer */}
      {commentsOpen && activeReel && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 backdrop-blur-sm p-0 sm:p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-t-3xl sm:rounded-3xl w-full max-w-lg max-h-[85vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E3DAC9] flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2523]">
                  PulseReel Comments
                </h3>
                <p className="text-xs text-[#526562]">
                  {commentsMap[activeReel.id]?.length || activeReel.commentsCount} comments on this vibe
                </p>
              </div>
              <button
                type="button"
                onClick={() => setCommentsOpen(false)}
                className="p-1.5 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {(commentsMap[activeReel.id] || []).length > 0 ? (
                (commentsMap[activeReel.id] || []).map((c) => (
                  <div key={c.id} className="flex items-start gap-3 text-left">
                    <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-800 font-bold text-xs flex items-center justify-center shrink-0">
                      {c.authorName.charAt(0).toUpperCase()}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-[#0B2523]">
                          {c.authorName}
                        </span>
                        <span className="text-[10px] text-[#7E908D]">
                          {c.createdAt}
                        </span>
                      </div>
                      <p className="text-xs text-[#2A3F3C] mt-0.5 leading-relaxed">
                        {c.text}
                      </p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="py-8 text-center text-xs text-slate-500">
                  Be the first to comment on this PulseReel!
                </div>
              )}
            </div>

            <form
              onSubmit={handlePostComment}
              className="p-3 border-t border-[#E3DAC9] bg-[#FAF7F0] flex items-center gap-2"
            >
              <input
                type="text"
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Drop a comment or flame..."
                className="flex-1 px-4 py-2.5 bg-white border border-[#E3DAC9] rounded-xl text-xs text-[#0B2523] placeholder:text-slate-400 focus:outline-none focus:border-[#0F766E]"
              />
              <button
                type="submit"
                disabled={!commentInput.trim()}
                className="px-4 py-2.5 bg-[#0B2523] hover:bg-[#0F766E] disabled:opacity-40 text-white rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                Post
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Sound System Music Modal */}
      {soundModalOpen && pairedSoundtrack && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-gradient-to-br from-[#041916] via-[#072420] to-[#0A1A18] text-white border border-emerald-500/30 rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-5 text-left">
            <div className="flex items-center justify-between">
              <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400 text-black flex items-center gap-1.5">
                <Music2 className="w-3.5 h-3.5" />
                Original Soundtrack
              </span>
              <button
                type="button"
                onClick={() => setSoundModalOpen(false)}
                className="p-1 rounded-full text-white/60 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-black border border-amber-400 flex items-center justify-center shrink-0">
                <Disc3 className="w-9 h-9 text-amber-400 animate-spin [animation-duration:4s]" />
              </div>
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-white">
                  {pairedSoundtrack.title}
                </h3>
                <p className="text-sm font-semibold text-amber-300">
                  {pairedSoundtrack.artist}
                </p>
                <p className="text-xs text-emerald-200">
                  {pairedSoundtrack.bpm} BPM · {pairedSoundtrack.riddimStyle.replace('_', ' ')}
                </p>
              </div>
            </div>

            <p className="text-xs text-emerald-100/80 leading-relaxed bg-black/40 p-3 rounded-xl border border-white/10">
              {pairedSoundtrack.vibeNote}
            </p>

            <div className="flex items-center justify-between pt-2">
              <span className="text-xs text-amber-300 font-mono-num font-bold">
                +$0.05 USDC royalty per listen
              </span>
              <button
                type="button"
                onClick={() => {
                  setSoundModalOpen(false);
                  if (onOpenSoundtrack) {
                    onOpenSoundtrack(pairedSoundtrack.id);
                  }
                }}
                className="px-4 py-2 bg-gradient-to-r from-amber-500 to-emerald-600 text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Play in Sound System →
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Sheet Modal */}
      {shareOpen && activeReel && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="panel-watermark bg-white rounded-3xl w-full max-w-sm p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/assets/aistudio/logo_neon_pulse.gif"
                  alt="BezzlePulse Pulsing Neon Logo"
                  className="bezzle-neon-emblem w-9 h-9 rounded-lg object-cover bg-[#041412] border shrink-0"
                />
                <h3 className="font-display text-lg font-bold text-[#0B2523] truncate">
                  Share PulseReel
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-[#526562]">
              Share this Jamaican vibe with friends worldwide. Earn referral XP and rewards when friends join!
            </p>

            <div className="bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl overflow-hidden">
              <div className="flex items-center gap-2 px-3 py-1.5 bg-[#F3EEE2] border-b border-[#E3DAC9]">
                <img
                  src="/assets/aistudio/logo_neon_pulse.gif"
                  alt="BezzlePulse"
                  className="bezzle-neon-emblem w-6 h-6 rounded-md object-cover bg-[#041412] border shrink-0"
                />
                <span className="text-[11px] font-semibold text-[#0B2523] truncate">
                  BezzlePulse Shareable Link
                </span>
              </div>
              <div className="p-3 text-xs font-mono break-all text-[#0B2523]">
                https://bezzlepulse.tech/?reel={activeReel.id}&amp;ref=BezzlePulse
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={async () => {
                  const res = await sharePulsingLogoLink(
                    `https://bezzlepulse.tech/?reel=${activeReel.id}&ref=BezzlePulse`,
                    activeReel.title,
                  );
                  onToast(
                    res === 'shared'
                      ? 'Sent pulsing neon logo + link!'
                      : 'Pulsing neon logo clip saved & link copied — attach to WhatsApp!',
                  );
                  setShareOpen(false);
                }}
                className="w-full py-2.5 bg-gradient-to-r from-[#0B2523] via-[#0F766E] to-[#0B2523] hover:opacity-95 text-white rounded-xl text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5 shadow-sm"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B]" />
                Send Pulsing Logo + Link
              </button>
              <button
                type="button"
                onClick={() => {
                  try {
                    void navigator.clipboard
                      ?.writeText(
                        `https://bezzlepulse.tech/?reel=${activeReel.id}&ref=BezzlePulse`,
                      )
                      .catch(() => undefined);
                  } catch {
                    // Clipboard unavailable
                  }
                  onToast('Link copied to clipboard!');
                  setShareOpen(false);
                }}
                className="w-full py-2.5 bg-[#0B2523] hover:bg-[#0F766E] text-white rounded-xl text-xs font-semibold cursor-pointer"
              >
                Copy Link to Clipboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reel Uploader Modal */}
      {isUploaderOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl w-full max-w-md p-6 shadow-2xl space-y-4 text-left">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-bold text-[#0B2523]">
                Publish a PulseReel
              </h3>
              <button
                type="button"
                onClick={() => setIsUploaderOpen(false)}
                className="p-1 rounded-full hover:bg-slate-100 text-slate-500 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleCreateReelSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                  Reel Title
                </label>
                <input
                  type="text"
                  required
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g. Passa Passa Street Dance Highlights"
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                  Caption &amp; Story
                </label>
                <textarea
                  rows={2}
                  value={uploadCaption}
                  onChange={(e) => setUploadCaption(e.target.value)}
                  placeholder="Describe the vibes, dancers, or street sound..."
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                  Pair with Authentic Jamaican Soundtrack
                </label>
                <select
                  value={uploadSoundId}
                  onChange={(e) => setUploadSoundId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                >
                  {JAMAICAN_SOUNDTRACKS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.artist} — {t.title} ({t.bpm} BPM)
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                  Reel Cover / Video Poster
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const file = e.target.files?.[0];
                    if (file) {
                      const dataUrl = await compressImageToDataUrl(file, 900, 0.85);
                      setUploadMediaUrl(dataUrl);
                    }
                  }}
                  className="w-full text-xs text-[#526562]"
                />
              </div>

              <div className="pt-2 flex items-center justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsUploaderOpen(false)}
                  className="px-4 py-2 text-xs font-medium text-[#526562] hover:text-[#0B2523] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadSubmitting || !uploadTitle.trim()}
                  className="px-5 py-2 bg-gradient-to-r from-amber-500 to-emerald-600 text-white rounded-xl text-xs font-semibold shadow-md disabled:opacity-50 cursor-pointer"
                >
                  {uploadSubmitting ? 'Publishing...' : 'Publish to PulseReels'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
