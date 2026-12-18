import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  Check,
  Disc3,
  Heart,
  MessageCircle,
  Music2,
  Plus,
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
} from 'lucide-react';
import { TIKTOK_SHORTS_CATALOG } from '../data/tiktokShorts';
import { JAMAICAN_SOUNDTRACKS } from '../data/soundtracks';
import type {
  SoundtrackItem,
  TikTokRecommendationMode,
  TikTokShortComment,
  TikTokShortItem,
} from '../types';
import { compressImageToDataUrl } from '../utils/imageUpload';

interface TikTokFeedHubProps {
  rewardBalanceUsd: number;
  userDisplayName: string;
  isFirebaseSignedIn: boolean;
  onWatchReward?: (rewardUsd: number, rewardXp: number, shortTitle: string) => void;
  onOpenSoundtrack?: (trackId?: string) => void;
  onOpenConnect: () => void;
  onToast: (msg: string) => void;
}

const FYP_STORAGE_KEY = 'bezzlepulse_tiktok_fyp_v1';
const LIKES_STORAGE_KEY = 'bezzlepulse_tiktok_likes_v1';
const SAVED_STORAGE_KEY = 'bezzlepulse_tiktok_saved_v1';
const FOLLOWING_STORAGE_KEY = 'bezzlepulse_tiktok_following_v1';
const REWARDED_SHORTS_KEY = 'bezzlepulse_tiktok_rewarded_v1';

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

export function TikTokFeedHub({
  rewardBalanceUsd,
  userDisplayName,
  isFirebaseSignedIn,
  onWatchReward,
  onOpenSoundtrack,
  onOpenConnect,
  onToast,
}: TikTokFeedHubProps) {
  const [recommendationMode, setRecommendationMode] =
    useState<TikTokRecommendationMode>('foryou');
  const [feedItems, setFeedItems] = useState<TikTokShortItem[]>(TIKTOK_SHORTS_CATALOG);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);

  // User engagement state stored locally & synced
  const [fypProfile, setFypProfile] = useState<UserFypProfile>(() =>
    readJson(FYP_STORAGE_KEY, DEFAULT_FYP_PROFILE),
  );
  const [likedShortIds, setLikedShortIds] = useState<string[]>(() =>
    readJson(LIKES_STORAGE_KEY, []),
  );
  const [savedShortIds, setSavedShortIds] = useState<string[]>(() =>
    readJson(SAVED_STORAGE_KEY, []),
  );
  const [followingCreators, setFollowingCreators] = useState<string[]>(() =>
    readJson(FOLLOWING_STORAGE_KEY, ['Kingston Dancerz']),
  );
  const [rewardedShortIds, setRewardedShortIds] = useState<string[]>(() =>
    readJson(REWARDED_SHORTS_KEY, []),
  );

  // Interactive drawers & overlays
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [commentsMap, setCommentsMap] = useState<Record<string, TikTokShortComment[]>>({
    'tt-dancehall-viral-dance': [
      {
        id: 'c1',
        shortId: 'tt-dancehall-viral-dance',
        authorName: 'Sean Kingston Fan',
        text: 'That synchronized footwork on beat is unbeatable! 🇯🇲🔥',
        likesCount: 142,
        createdAt: '12m ago',
      },
      {
        id: 'c2',
        shortId: 'tt-dancehall-viral-dance',
        authorName: 'Negril Vibes',
        text: 'Bishmeezy riddim taking over summer 2026 for real!',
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
  const [uploadTags, setUploadTags] = useState('#Dancehall #Jamaica #BezzlePulse');
  const [uploadMediaUrl, setUploadMediaUrl] = useState('');
  const [uploadSoundId, setUploadSoundId] = useState<string>('bishmeezy-roll-out');
  const [uploadSubmitting, setUploadSubmitting] = useState(false);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const lastTapTimeRef = useRef(0);
  const heartIdGenRef = useRef(0);
  const watchTimerRef = useRef<number | null>(null);

  // Sync state to localStorage
  useEffect(() => {
    saveJson(FYP_STORAGE_KEY, fypProfile);
  }, [fypProfile]);
  useEffect(() => {
    saveJson(LIKES_STORAGE_KEY, likedShortIds);
  }, [likedShortIds]);
  useEffect(() => {
    saveJson(SAVED_STORAGE_KEY, savedShortIds);
  }, [savedShortIds]);
  useEffect(() => {
    saveJson(FOLLOWING_STORAGE_KEY, followingCreators);
  }, [followingCreators]);
  useEffect(() => {
    saveJson(REWARDED_SHORTS_KEY, rewardedShortIds);
  }, [rewardedShortIds]);

  // Recommendation Engine: Sort & Filter Feed according to User Affinity Profile
  const rankedFeed = useMemo(() => {
    const list = [...feedItems];
    if (recommendationMode === 'trending') {
      return list.sort((a, b) => (b.viewsCount || 0) - (a.viewsCount || 0));
    }
    if (recommendationMode === 'following') {
      const followed = list.filter((item) =>
        followingCreators.includes(item.authorName),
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

    // Default: 'foryou' (Personalized Algorithm)
    return list.sort((a, b) => {
      const score = (item: TikTokShortItem) => {
        let sc = 0;
        // Creator following affinity
        if (followingCreators.includes(item.authorName)) sc += 30;
        // Liked item bonus
        if (likedShortIds.includes(item.id)) sc += 15;
        // Category affinity
        const catPoints = fypProfile.categoryAffinity[item.pairedCategory] || 0;
        sc += catPoints * 5;
        // Sound affinity
        if (item.soundTrackId) {
          const soundPoints = fypProfile.soundAffinity[item.soundTrackId] || 0;
          sc += soundPoints * 4;
        }
        // Hashtag tag affinity
        for (const tag of item.hashtags) {
          const clean = tag.replace('#', '').toLowerCase();
          const tagPts = fypProfile.tagAffinity[clean] || 0;
          sc += tagPts * 3;
        }
        // Engagement weight
        const eng = (item.likesCount || 0) / Math.max(1, (item.viewsCount || 1000) / 100);
        sc += Math.min(25, eng);
        return sc;
      };
      return score(b) - score(a);
    });
  }, [
    feedItems,
    recommendationMode,
    fypProfile,
    followingCreators,
    likedShortIds,
  ]);

  const activeShort: TikTokShortItem | undefined =
    rankedFeed[activeIndex] || rankedFeed[0];

  // Watch completion reward and profile learning
  useEffect(() => {
    if (!activeShort) return;

    if (watchTimerRef.current !== null) {
      window.clearTimeout(watchTimerRef.current);
    }

    // After 4.5 seconds of watching, register affinity points and award USDC royalty
    watchTimerRef.current = window.setTimeout(() => {
      // Learn user affinity
      setFypProfile((prev) => {
        const next = { ...prev, totalShortsWatched: prev.totalShortsWatched + 1 };
        const cat = activeShort.pairedCategory;
        next.categoryAffinity[cat] = (next.categoryAffinity[cat] || 0) + 1;
        if (activeShort.soundTrackId) {
          next.soundAffinity[activeShort.soundTrackId] =
            (next.soundAffinity[activeShort.soundTrackId] || 0) + 1;
        }
        for (const t of activeShort.hashtags) {
          const clean = t.replace('#', '').toLowerCase();
          next.tagAffinity[clean] = (next.tagAffinity[clean] || 0) + 1;
        }
        return next;
      });

      // Award watch reward if not yet collected for this short session
      if (!rewardedShortIds.includes(activeShort.id)) {
        setRewardedShortIds((prev) => [...prev, activeShort.id]);
        if (onWatchReward) {
          onWatchReward(activeShort.rewardUsd, activeShort.rewardXp, activeShort.title);
        } else {
          onToast(`+$${activeShort.rewardUsd.toFixed(2)} USDC & +${activeShort.rewardXp} XP watch reward!`);
        }
      }
    }, 4500);

    return () => {
      if (watchTimerRef.current !== null) {
        window.clearTimeout(watchTimerRef.current);
      }
    };
  }, [activeShort?.id]);

  // Live YouTube Shorts API search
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
        const mapped: TikTokShortItem[] = data.items.map((item, idx) => ({
          id: `live-short-${item.videoId}`,
          title: item.title,
          authorName: item.channelName || 'Caribbean Creator',
          authorHandle: (item.channelName || 'creator').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 20),
          authorAvatarUrl: item.posterUrl,
          verified: true,
          youtubeId: item.videoId,
          posterUrl: item.posterUrl,
          caption: `${item.title} 🔥 Streaming directly on BezzlePulse TikTok Reels.`,
          hashtags: ['#Trending', '#Dancehall', '#Shorts', '#BezzlePulse'],
          soundTrackTitle: 'Roll Out (VIP Dubplate)',
          soundTrackArtist: 'Bishmeezy',
          soundTrackId: 'bishmeezy-roll-out',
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
        setActiveIndex(0);
        onToast(`Loaded ${mapped.length} live trending shorts for "${queryText}".`);
      }
    } catch {
      onToast('Live search unavailable; browsing curated Jamaican reels.');
    } finally {
      setIsSearching(false);
    }
  };

  // Keyboard navigation: Arrow Up, Arrow Down, Space to play/pause
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.key === 'ArrowDown' || e.key === 'j') {
        e.preventDefault();
        setActiveIndex((prev) => Math.min(rankedFeed.length - 1, prev + 1));
      } else if (e.key === 'ArrowUp' || e.key === 'k') {
        e.preventDefault();
        setActiveIndex((prev) => Math.max(0, prev - 1));
      } else if (e.key === 'm') {
        setIsMuted((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [rankedFeed.length]);

  // Double tap video for floating heart burst & like
  const handleVideoAreaClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const now = Date.now();
    const delta = now - lastTapTimeRef.current;
    lastTapTimeRef.current = now;

    if (delta < 350 && activeShort) {
      // Double tap!
      const rect = e.currentTarget.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const id = ++heartIdGenRef.current;
      setFloatingHearts((prev) => [...prev, { id, x, y }]);
      setTimeout(() => {
        setFloatingHearts((prev) => prev.filter((h) => h.id !== id));
      }, 900);

      if (!likedShortIds.includes(activeShort.id)) {
        setLikedShortIds((prev) => [...prev, activeShort.id]);
        onToast('Liked! Recommended on your For You Page.');
      }
    }
  };

  const handleToggleLike = (shortId: string) => {
    if (likedShortIds.includes(shortId)) {
      setLikedShortIds((prev) => prev.filter((id) => id !== shortId));
    } else {
      setLikedShortIds((prev) => [...prev, shortId]);
      onToast('Liked! Recommended more videos like this on your FYP.');
    }
  };

  const handleToggleSave = (shortId: string) => {
    if (savedShortIds.includes(shortId)) {
      setSavedShortIds((prev) => prev.filter((id) => id !== shortId));
      onToast('Removed from Saved.');
    } else {
      setSavedShortIds((prev) => [...prev, shortId]);
      onToast('Saved to your Favorites collection.');
    }
  };

  const handleToggleFollow = (creatorName: string) => {
    if (followingCreators.includes(creatorName)) {
      setFollowingCreators((prev) => prev.filter((c) => c !== creatorName));
      onToast(`Unfollowed ${creatorName}.`);
    } else {
      setFollowingCreators((prev) => [...prev, creatorName]);
      onToast(`Following ${creatorName}! Their new shorts will appear on your FYP.`);
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeShort) return;
    const text = commentInput.trim();
    if (!text) return;
    const newComment: TikTokShortComment = {
      id: `c_${Date.now()}`,
      shortId: activeShort.id,
      authorName: userDisplayName || 'Explorer',
      text,
      likesCount: 0,
      createdAt: 'Just now',
    };
    setCommentsMap((prev) => ({
      ...prev,
      [activeShort.id]: [newComment, ...(prev[activeShort.id] || [])],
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

      const newShort: TikTokShortItem = {
        id: `reel_${Date.now()}`,
        title,
        authorName: userDisplayName || 'My Creator Studio',
        authorHandle: (userDisplayName || 'creator').toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 18),
        authorAvatarUrl: uploadMediaUrl || 'https://i.ytimg.com/vi/CPqf-TzSCd4/hqdefault.jpg',
        verified: true,
        posterUrl: uploadMediaUrl || 'https://i.ytimg.com/vi/CPqf-TzSCd4/hqdefault.jpg',
        videoUrl: uploadMediaUrl,
        caption: `${uploadCaption.trim()} — ${title}`,
        hashtags: tags.length > 0 ? tags : ['#Dancehall', '#Jamaica', '#BezzlePulse'],
        soundTrackTitle: selectedSound.title,
        soundTrackArtist: selectedSound.artist,
        soundTrackId: selectedSound.id,
        likesCount: 1,
        commentsCount: 0,
        sharesCount: 0,
        viewsCount: 1,
        viewsLabel: 'New',
        recommendationReason: '🌟 Your Community Upload · Now Live on FYP',
        pairedCategory: 'dancehall',
        rewardUsd: 0.05,
        rewardXp: 10,
        isUserUpload: true,
      };

      setFeedItems((prev) => [newShort, ...prev]);
      setActiveIndex(0);
      setIsUploaderOpen(false);
      setUploadTitle('');
      setUploadCaption('');
      setUploadMediaUrl('');
      onToast('Your TikTok Reel is live on the BezzlePulse For You Page!');
    } finally {
      setUploadSubmitting(false);
    }
  };

  const pairedSoundtrack = activeShort?.soundTrackId
    ? JAMAICAN_SOUNDTRACKS.find((t) => t.id === activeShort.soundTrackId)
    : null;

  return (
    <div className="space-y-6">
      {/* Super-Hub TikTok Header & FYP Recommendation Switcher */}
      <section className="bg-white border border-[#E3DAC9] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-pulse" />
              <p className="text-xs font-bold text-rose-600 tracking-wide uppercase">
                TikTok Reels &amp; Shorts · For You Engine
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523] tracking-tight">
              Vertical Video &amp; Sound Recommendations
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setIsUploaderOpen(true)}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 text-white text-xs font-semibold shadow-xs hover:from-rose-700 hover:to-amber-700 transition-all cursor-pointer"
            >
              <Upload className="w-4 h-4" />
              Upload Reel
            </button>
          </div>
        </div>

        {/* Algorithm Tabs + Search */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs">
            {(
              [
                { id: 'foryou', label: 'For You (FYP)', icon: Sparkles },
                { id: 'trending', label: 'Trending Jamaica', icon: RefreshCw },
                { id: 'sounds', label: 'Sound System Reels', icon: Music2 },
                {
                  id: 'following',
                  label: `Following (${followingCreators.length})`,
                  icon: UserCheck,
                },
                { id: 'dancehall', label: 'Dancehall Clashes', icon: Disc3 },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = recommendationMode === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setRecommendationMode(id);
                    setActiveIndex(0);
                  }}
                  className={`min-h-[38px] inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#0B2523] text-white shadow-xs'
                      : 'bg-[#FAF7F0] text-[#526562] hover:bg-[#EAE3D4] hover:text-[#0B2523]'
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
            <Search className="w-3.5 h-3.5 text-[#526562] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search reels or sounds..."
              className="w-full pl-8 pr-16 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E]"
            />
            <button
              type="submit"
              disabled={isSearching || !searchQuery.trim()}
              className="absolute right-1 px-2.5 py-1 text-[11px] font-semibold bg-[#0B2523] text-white rounded-lg hover:bg-[#0F766E] disabled:opacity-50 cursor-pointer"
            >
              {isSearching ? '...' : 'Find'}
            </button>
          </form>
        </div>
      </section>

      {/* Main TikTok Full Vertical Player Viewport */}
      <div className="flex flex-col lg:flex-row items-center justify-center gap-6">
        {/* Vertical Reel Canvas (9:16 Aspect Ratio) */}
        <div
          ref={containerRef}
          onClick={handleVideoAreaClick}
          className="relative w-full max-w-[420px] aspect-[9/16] bg-black rounded-3xl overflow-hidden shadow-2xl border border-[#E3DAC9] select-none group"
        >
          {activeShort ? (
            <>
              {/* Media Element: YouTube Short IFrame or Direct MP4 Video */}
              {activeShort.videoUrl ? (
                <video
                  key={activeShort.videoUrl}
                  src={activeShort.videoUrl}
                  autoPlay
                  loop
                  playsInline
                  muted={isMuted}
                  className="w-full h-full object-cover"
                />
              ) : activeShort.youtubeId ? (
                <iframe
                  key={activeShort.youtubeId}
                  src={`https://www.youtube.com/embed/${activeShort.youtubeId}?autoplay=1&mute=${
                    isMuted ? 1 : 0
                  }&loop=1&playlist=${activeShort.youtubeId}&controls=0&modestbranding=1&rel=0&playsinline=1`}
                  title={activeShort.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full object-cover pointer-events-auto"
                />
              ) : (
                <img
                  src={activeShort.posterUrl}
                  alt={activeShort.title}
                  className="w-full h-full object-cover"
                />
              )}

              {/* Gradient Scrims for Legibility */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 via-black/30 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/90 via-black/45 to-transparent" />

              {/* Top Banner: Algorithm Reason & Audio Toggle */}
              <div className="absolute top-4 inset-x-4 flex items-center justify-between gap-2 z-20">
                <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-black/55 text-[#FDE68A] backdrop-blur-md border border-white/15 line-clamp-1 truncate max-w-[280px]">
                  {activeShort.recommendationReason}
                </span>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setIsMuted((prev) => !prev);
                  }}
                  title={isMuted ? 'Unmute' : 'Mute'}
                  className="w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center backdrop-blur-md hover:bg-black cursor-pointer border border-white/20"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-rose-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                  )}
                </button>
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

              {/* Right Vertical Action Stack (TikTok Style) */}
              <div className="absolute right-3 bottom-16 flex flex-col items-center gap-4 z-20">
                {/* Creator Avatar with Follow (+) */}
                <div className="relative flex flex-col items-center">
                  <img
                    src={activeShort.authorAvatarUrl}
                    alt={activeShort.authorName}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-lg bg-black"
                  />
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleFollow(activeShort.authorName);
                    }}
                    title={
                      followingCreators.includes(activeShort.authorName)
                        ? 'Following'
                        : 'Follow Creator'
                    }
                    className={`-mt-3 w-6 h-6 rounded-full flex items-center justify-center text-white text-xs font-bold shadow-md cursor-pointer transition-transform hover:scale-110 ${
                      followingCreators.includes(activeShort.authorName)
                        ? 'bg-emerald-600'
                        : 'bg-rose-600'
                    }`}
                  >
                    {followingCreators.includes(activeShort.authorName) ? (
                      <Check className="w-3.5 h-3.5" />
                    ) : (
                      <Plus className="w-3.5 h-3.5" />
                    )}
                  </button>
                </div>

                {/* Like Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleLike(activeShort.id);
                  }}
                  className="flex flex-col items-center gap-1 text-white cursor-pointer group"
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition-transform group-hover:scale-110 ${
                      likedShortIds.includes(activeShort.id)
                        ? 'bg-rose-600 text-white'
                        : 'bg-black/50 text-white'
                    }`}
                  >
                    <Heart
                      className={`w-5 h-5 ${
                        likedShortIds.includes(activeShort.id) ? 'fill-white' : ''
                      }`}
                    />
                  </div>
                  <span className="text-[11px] font-bold font-mono-num drop-shadow-md">
                    {(activeShort.likesCount + (likedShortIds.includes(activeShort.id) ? 1 : 0)).toLocaleString()}
                  </span>
                </button>

                {/* Comments Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setCommentsOpen(true);
                  }}
                  className="flex flex-col items-center gap-1 text-white cursor-pointer group"
                >
                  <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center transition-transform group-hover:scale-110">
                    <MessageCircle className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold font-mono-num drop-shadow-md">
                    {((commentsMap[activeShort.id]?.length || 0) + activeShort.commentsCount).toLocaleString()}
                  </span>
                </button>

                {/* Bookmark / Save */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleSave(activeShort.id);
                  }}
                  className="flex flex-col items-center gap-1 text-white cursor-pointer group"
                >
                  <div
                    className={`w-11 h-11 rounded-full flex items-center justify-center backdrop-blur-md transition-transform group-hover:scale-110 ${
                      savedShortIds.includes(activeShort.id)
                        ? 'bg-amber-500 text-white'
                        : 'bg-black/50 text-white'
                    }`}
                  >
                    <Bookmark
                      className={`w-5 h-5 ${
                        savedShortIds.includes(activeShort.id) ? 'fill-white' : ''
                      }`}
                    />
                  </div>
                  <span className="text-[11px] font-bold font-mono-num drop-shadow-md">
                    Save
                  </span>
                </button>

                {/* Share Button */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleShare();
                  }}
                  className="flex flex-col items-center gap-1 text-white cursor-pointer group"
                >
                  <div className="w-11 h-11 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center transition-transform group-hover:scale-110">
                    <Share2 className="w-5 h-5" />
                  </div>
                  <span className="text-[11px] font-bold font-mono-num drop-shadow-md">
                    Share
                  </span>
                </button>

                {/* Spinning Vinyl Music Disc linked to Sound System */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSoundModalOpen(true);
                  }}
                  title="View Sound Track & Riddim"
                  className="relative mt-1 cursor-pointer group"
                >
                  <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-amber-500 via-[#0B2523] to-[#0F766E] p-1.5 shadow-xl animate-spin duration-3000">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center border border-amber-400/50">
                      <Disc3 className="w-5 h-5 text-amber-400" />
                    </div>
                  </div>
                  <span className="absolute -top-3 right-0 text-amber-300 font-bold text-xs animate-bounce">
                    ♪
                  </span>
                </button>
              </div>

              {/* Bottom Metadata & Sound Ticker Area */}
              <div className="absolute inset-x-4 bottom-4 space-y-2 z-20 text-white pr-16 pointer-events-none">
                <div className="flex items-center gap-2 pointer-events-auto">
                  <span className="text-sm font-bold drop-shadow-md">
                    @{activeShort.authorHandle}
                  </span>
                  {activeShort.verified && (
                    <span className="px-1.5 py-0.5 rounded-full bg-sky-500 text-white text-[10px] font-bold">
                      ✓
                    </span>
                  )}
                  <span className="text-xs text-white/80">· {activeShort.viewsLabel} views</span>
                </div>

                <p className="text-xs text-white drop-shadow-md line-clamp-2 leading-relaxed pointer-events-auto">
                  {activeShort.caption}
                </p>

                <div className="flex flex-wrap gap-1.5 pointer-events-auto">
                  {activeShort.hashtags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[11px] font-semibold text-[#FDE68A] hover:underline cursor-pointer"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Marquee Sound Ticker */}
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSoundModalOpen(true);
                  }}
                  className="pointer-events-auto flex items-center gap-2 px-3 py-1.5 rounded-xl bg-black/60 backdrop-blur-md border border-white/15 text-xs text-[#FDE68A] hover:text-white transition-colors cursor-pointer w-full truncate"
                >
                  <Music2 className="w-3.5 h-3.5 shrink-0 text-amber-400 animate-spin duration-3000" />
                  <span className="truncate font-medium">
                    ♫ {activeShort.soundTrackArtist} — {activeShort.soundTrackTitle} (Original Island Audio)
                  </span>
                </button>
              </div>
            </>
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center p-6 text-white text-center space-y-3">
              <p className="text-sm">No reels found in this channel.</p>
              <button
                type="button"
                onClick={() => setRecommendationMode('foryou')}
                className="px-4 py-2 rounded-xl bg-rose-600 text-white text-xs font-semibold"
              >
                Reset to For You
              </button>
            </div>
          )}
        </div>

        {/* Desktop Vertical Navigation Rail (Next/Prev Controls + Recommendation Info) */}
        <div className="hidden lg:flex flex-col items-center gap-4 bg-white border border-[#E3DAC9] rounded-3xl p-5 shadow-xs w-64 text-left">
          <div className="space-y-1 w-full">
            <p className="text-xs font-semibold text-[#0F766E] uppercase tracking-wider">
              Navigation &amp; FYP
            </p>
            <p className="text-sm font-bold text-[#0B2523]">
              Reel {activeIndex + 1} of {rankedFeed.length}
            </p>
          </div>

          <div className="flex items-center gap-3 w-full">
            <button
              type="button"
              disabled={activeIndex <= 0}
              onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F0] hover:bg-[#EAE3D4] border border-[#E3DAC9] text-xs font-bold text-[#0B2523] disabled:opacity-40 cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              Prev
            </button>
            <button
              type="button"
              disabled={activeIndex >= rankedFeed.length - 1}
              onClick={() =>
                setActiveIndex((prev) => Math.min(rankedFeed.length - 1, prev + 1))
              }
              className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-xs font-bold text-white disabled:opacity-40 cursor-pointer"
            >
              <ArrowDown className="w-4 h-4" />
              Next
            </button>
          </div>

          <div className="p-3 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-1 w-full text-xs text-[#526562]">
            <p className="font-semibold text-[#0B2523]">Shortcuts</p>
            <p>↑ / ↓: Next or Prev reel</p>
            <p>Double-Tap: Like &amp; heart</p>
            <p>M: Toggle sound mute</p>
          </div>

          <div className="p-3 rounded-2xl bg-amber-50 border border-amber-200 space-y-1 w-full text-xs text-amber-900">
            <p className="font-bold flex items-center gap-1">
              <span>💰</span> Earn on Watch Loops
            </p>
            <p className="text-[11px] text-amber-800">
              Watching 4.5 seconds of each reel credits +$0.05 USDC to your balance!
            </p>
          </div>
        </div>
      </div>

      {/* Floating Bottom Navigation Bar for Mobile Swipe */}
      <div className="lg:hidden flex items-center justify-between gap-3 p-3 bg-white border border-[#E3DAC9] rounded-2xl">
        <button
          type="button"
          disabled={activeIndex <= 0}
          onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
          className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs font-bold text-[#0B2523] disabled:opacity-40 cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
          Previous Reel
        </button>
        <span className="text-xs font-mono-num font-bold text-[#0B2523]">
          {activeIndex + 1}/{rankedFeed.length}
        </span>
        <button
          type="button"
          disabled={activeIndex >= rankedFeed.length - 1}
          onClick={() =>
            setActiveIndex((prev) => Math.min(rankedFeed.length - 1, prev + 1))
          }
          className="flex-1 min-h-[44px] inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B2523] text-white text-xs font-bold disabled:opacity-40 cursor-pointer"
        >
          <ArrowDown className="w-4 h-4" />
          Next Reel
        </button>
      </div>

      {/* Sliding Comments Drawer */}
      {commentsOpen && activeShort && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reel Comments"
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-end justify-center p-0 sm:p-4"
        >
          <div className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl p-5 space-y-4 shadow-2xl max-h-[75vh] flex flex-col">
            <div className="flex items-center justify-between border-b border-[#E3DAC9] pb-3">
              <div>
                <h3 className="font-display text-base font-bold text-[#0B2523]">
                  Comments ({(commentsMap[activeShort.id]?.length || 0) + activeShort.commentsCount})
                </h3>
                <p className="text-xs text-[#526562]">{activeShort.title}</p>
              </div>
              <button
                type="button"
                onClick={() => setCommentsOpen(false)}
                className="p-1.5 rounded-lg text-[#526562] hover:text-[#0B2523] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto space-y-3 pr-1">
              {(commentsMap[activeShort.id] || []).length === 0 ? (
                <p className="text-xs text-[#526562] py-6 text-center">
                  No comments yet. Say something positive to start!
                </p>
              ) : (
                (commentsMap[activeShort.id] || []).map((c) => (
                  <div
                    key={c.id}
                    className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-1 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#0B2523]">{c.authorName}</span>
                      <span className="text-[11px] text-[#526562]">{c.createdAt}</span>
                    </div>
                    <p className="text-[#0B2523] leading-relaxed">{c.text}</p>
                  </div>
                ))
              )}
            </div>

            <form onSubmit={handlePostComment} className="flex items-center gap-2 pt-2 border-t border-[#E3DAC9]">
              <input
                type="text"
                required
                maxLength={300}
                value={commentInput}
                onChange={(e) => setCommentInput(e.target.value)}
                placeholder="Add a comment on this reel..."
                className="flex-1 px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
              <button
                type="submit"
                className="px-4 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
              >
                Post
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Sound Modal / Riddim Player */}
      {soundModalOpen && activeShort && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Sound details"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-3xl p-6 space-y-5 shadow-2xl border border-[#E3DAC9]">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#071A18] text-[#F59E0B] flex items-center justify-center">
                  <Disc3 className="w-6 h-6 animate-spin duration-3000" />
                </div>
                <div>
                  <h3 className="font-display text-base font-bold text-[#0B2523]">
                    {activeShort.soundTrackTitle}
                  </h3>
                  <p className="text-xs text-[#0F766E] font-semibold">
                    {activeShort.soundTrackArtist} · Original Sound
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSoundModalOpen(false)}
                className="p-1.5 rounded-lg text-[#526562] hover:text-[#0B2523] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2 text-xs text-[#526562]">
              <p className="font-bold text-[#0B2523]">Sound System Integration</p>
              <p>
                This original sound is part of the verified BezzlePulse Jamaican soundtrack catalog. Streaming it in your player pays instant creator and listener royalties (+0.05 USDC).
              </p>
            </div>

            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={() => {
                  setSoundModalOpen(false);
                  if (onOpenSoundtrack) {
                    onOpenSoundtrack(activeShort.soundTrackId);
                  }
                  onToast(`Playing ${activeShort.soundTrackTitle} in Sound System!`);
                }}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
              >
                <Music2 className="w-4 h-4 text-amber-400" />
                Play Full Track in Sound System Deck →
              </button>
              <button
                type="button"
                onClick={() => {
                  setSoundModalOpen(false);
                  setIsUploaderOpen(true);
                  if (activeShort.soundTrackId) {
                    setUploadSoundId(activeShort.soundTrackId);
                  }
                }}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#FAF7F0] hover:bg-[#EAE3D4] border border-[#E3DAC9] text-[#0B2523] text-xs font-semibold cursor-pointer"
              >
                Use this Sound in New Reel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Share Modal */}
      {shareOpen && activeShort && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share reel"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-sm bg-white rounded-3xl p-5 space-y-4 shadow-2xl border border-[#E3DAC9]">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-base font-bold text-[#0B2523]">
                Share this Reel
              </h3>
              <button
                type="button"
                onClick={() => setShareOpen(false)}
                className="p-1 rounded-lg text-[#526562] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-[#526562]">
              Share with your affiliate tag <code className="font-mono text-[#0F766E]">?ref=BezzlePulse</code> to earn referral credits.
            </p>

            <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
              <a
                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                  `Watch this Jamaica Reel on BezzlePulse: "${activeShort.title}" — https://bezzlepulse.tech/?ref=BezzlePulse`,
                )}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShareOpen(false)}
                className="p-3 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white text-center transition-colors"
              >
                WhatsApp
              </a>
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(
                  'https://bezzlepulse.tech/?ref=BezzlePulse',
                )}&text=${encodeURIComponent(`Watch: ${activeShort.title}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShareOpen(false)}
                className="p-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white text-center transition-colors"
              >
                Telegram
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                  `Loving this reel on BezzlePulse! 🔥 ${activeShort.title}`,
                )}&url=${encodeURIComponent('https://bezzlepulse.tech/?ref=BezzlePulse')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setShareOpen(false)}
                className="p-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-white text-center transition-colors"
              >
                X / Twitter
              </a>
              <button
                type="button"
                onClick={() => {
                  void navigator.clipboard?.writeText(
                    `https://bezzlepulse.tech/?ref=BezzlePulse`,
                  );
                  onToast('Reel link copied with your BezzlePulse referral code.');
                  setShareOpen(false);
                }}
                className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] text-center hover:bg-[#EAE3D4] cursor-pointer"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Creator Upload / New TikTok Reel Modal */}
      {isUploaderOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Upload TikTok Reel"
          className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div className="w-full max-w-md bg-white rounded-3xl p-6 space-y-4 shadow-2xl border border-[#E3DAC9] max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-display text-lg font-bold text-[#0B2523]">
                  Publish a TikTok Reel
                </h3>
                <p className="text-xs text-[#526562]">
                  Share vertical videos or photo slideshows with synced Jamaican sounds.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsUploaderOpen(false)}
                className="p-1 rounded-lg text-[#526562] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateReelSubmit} className="space-y-3.5">
              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0B2523]">
                  Reel Title
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder="e.g. Negril Cliffside Dance Clash 2026"
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0B2523]">
                  Caption &amp; Story
                </label>
                <textarea
                  rows={2}
                  maxLength={300}
                  value={uploadCaption}
                  onChange={(e) => setUploadCaption(e.target.value)}
                  placeholder="What's happening in this clip?"
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E] resize-none"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0B2523]">
                  Hashtags (separated by space)
                </label>
                <input
                  type="text"
                  value={uploadTags}
                  onChange={(e) => setUploadTags(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0B2523]">
                  Select Sound Track
                </label>
                <select
                  value={uploadSoundId}
                  onChange={(e) => setUploadSoundId(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523]"
                >
                  {JAMAICAN_SOUNDTRACKS.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.artist} — {t.title} ({t.genre})
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#0B2523]">
                  Attach Vertical Photo / Video Thumbnail
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    if (f) {
                      try {
                        const dataUrl = await compressImageToDataUrl(f, 720, 0.75, 95000);
                        setUploadMediaUrl(dataUrl);
                        onToast('Media attached to your reel.');
                      } catch {
                        onToast('Failed to compress image.');
                      }
                    }
                  }}
                  className="w-full text-xs text-[#526562] file:mr-2 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-[#0B2523] file:text-white file:font-semibold file:cursor-pointer"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsUploaderOpen(false)}
                  className="px-4 py-2 text-xs text-[#526562] cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={uploadSubmitting || !uploadTitle.trim()}
                  className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-rose-600 to-amber-600 text-white text-xs font-semibold hover:from-rose-700 hover:to-amber-700 disabled:opacity-50 cursor-pointer shadow-xs"
                >
                  {uploadSubmitting ? 'Publishing...' : 'Publish to FYP'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
