import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bell,
  BellRing,
  Check,
  Coins,
  ExternalLink,
  Film,
  Flame,
  Fullscreen,
  HeartHandshake,
  History,
  Loader2,
  Maximize2,
  Minimize2,
  Play,
  RefreshCw,
  Search,
  SkipForward,
  Upload,
  X,
} from 'lucide-react';
import type { LiveScene } from '../types';
import {
  TV_CATALOG,
  TV_CATEGORIES,
  type TvCategory,
  type TvVideoItem,
} from '../data/tvCatalog';
import { HighResYtImage } from './HighResYtImage';
import { SocialActionBar } from './SocialActionBar';

interface BezzleTvHubProps {
  userVideoScenes: LiveScene[];
  rewardBalanceUsd: number;
  userDisplayName: string;
  initialCategory?: TvCategory;
  initialVideoId?: string;
  onWatchReward: (video: TvVideoItem) => void;
  onSubscribeChannel: (channelId: string, channelName: string) => void;
  onTipCreator: (video: TvVideoItem, amountUsd: number) => void;
  onOpenUploader: () => void;
  onGoToPayouts: () => void;
  onOpenPulseReels?: () => void;
  onOpenTikTokShorts?: () => void;
  onToast: (msg: string) => void;
}

interface LiveApiVideoItem {
  id: string;
  videoId: string;
  title: string;
  channelName: string;
  durationLabel: string;
  viewsLabel: string;
  publishedLabel: string;
  posterUrl: string;
  isShort: boolean;
}

const SUBS_KEY = 'bezzlepulse_tv_subs_v1';
const HISTORY_KEY = 'bezzlepulse_tv_history_v1';
const REWARDED_KEY = 'bezzlepulse_tv_rewarded_v1';
const VALID_YT_ID = /^[a-zA-Z0-9_-]{11}$/;

const QUICK_SEARCHES = [
  'Vybz Kartel',
  'Shenseea',
  'Popcaan',
  'Skillibeng',
  'Masicka',
  'Valiant',
  'Chronic Law',
  'Alkaline',
  'Tom and Jerry',
  'Free Action Movies',
  'Jamaica Documentary',
  'Dancehall Shorts',
];

const CATEGORY_TO_API_MODE: Record<TvCategory, string> = {
  all: 'all',
  shorts: 'shorts',
  dancehall_reggae: 'dancehall',
  afrobeats: 'afrobeats',
  hiphop_rnb: 'hiphop',
  music_video: 'music',
  movies: 'movies',
  cartoons: 'cartoons',
  live_parties: 'live',
  documentaries: 'docs',
  sports_travel: 'sports',
  uploads: 'all',
};

const CHANNEL_ACCENTS = [
  'from-[#D97706] to-[#B45309]',
  'from-[#0F766E] to-[#0B2523]',
  'from-[#0284C7] to-[#0B2523]',
  'from-[#059669] to-[#065F46]',
  'from-[#7C2D12] to-[#0B2523]',
  'from-[#334155] to-[#0B2523]',
];

function readArray(key: string): string[] {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

function saveArray(key: string, value: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // ignore quota errors
  }
}

function formatSubs(count: number): string {
  if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
  if (count >= 1000) return `${(count / 1000).toFixed(1)}K`;
  return String(count);
}

function initialsFor(name: string): string {
  const words = name.replace(/[^a-zA-Z0-9\s]/g, '').trim().split(/\s+/).filter(Boolean);
  if (words.length === 0) return 'BP';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return `${words[0][0]}${words[1][0]}`.toUpperCase();
}

function mapLiveItemToTvVideo(
  raw: LiveApiVideoItem,
  category: Exclude<TvCategory, 'all'>,
): TvVideoItem | null {
  if (!raw || !VALID_YT_ID.test(raw.videoId)) return null;
  let hash = 0;
  for (let i = 0; i < raw.channelName.length; i += 1) {
    hash = (hash * 31 + raw.channelName.charCodeAt(i)) >>> 0;
  }
  const channelId = `yt-ch-${raw.channelName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 24) || raw.videoId}`;
  return {
    id: `yt-${raw.videoId}`,
    title: raw.title,
    channelId,
    channelName: raw.channelName || 'Creator Channel',
    channelInitials: initialsFor(raw.channelName || 'Creator'),
    channelAccent: CHANNEL_ACCENTS[hash % CHANNEL_ACCENTS.length],
    verified: true,
    baseSubscribers: 50000 + (hash % 900000),
    category: raw.isShort ? 'shorts' : category,
    description: `${raw.title} — streamed live on BezzlePulse TV from ${raw.channelName}. React, comment, subscribe, share with ?ref=BezzlePulse, and earn USDC rewards on every view.`,
    tags: [raw.channelName, raw.isShort ? 'Shorts' : 'YouTube', 'BezzlePulseTV'],
    youtubeId: raw.videoId,
    posterUrl: raw.posterUrl || `https://i.ytimg.com/vi/${raw.videoId}/maxresdefault.jpg`,
    durationLabel: raw.isShort ? 'SHORT' : raw.durationLabel || 'VIDEO',
    viewsCount: 10000 + (hash % 500000),
    viewsLabel: raw.viewsLabel || 'Trending',
    publishedLabel: raw.publishedLabel || 'Live',
    baseLikes: 1200 + (hash % 18000),
    baseShares: 180 + (hash % 2400),
    rewardXp: raw.isShort ? 10 : 15,
    rewardUsd: raw.isShort ? 0.05 : 0.1,
    externalUrl: `https://www.youtube.com/watch?v=${raw.videoId}`,
    isShort: raw.isShort,
  };
}

type LibraryView = 'feed' | 'subscribed' | 'history';

export function BezzleTvHub({
  userVideoScenes,
  rewardBalanceUsd,
  userDisplayName,
  initialCategory = 'all',
  initialVideoId,
  onWatchReward,
  onSubscribeChannel,
  onTipCreator,
  onOpenUploader,
  onGoToPayouts,
  onOpenPulseReels,
  onOpenTikTokShorts,
  onToast,
}: BezzleTvHubProps) {
  const [category, setCategory] = useState<TvCategory>(initialCategory);
  const [libraryView, setLibraryView] = useState<LibraryView>('feed');
  const [searchInput, setSearchInput] = useState('');
  const [activeSearchQuery, setActiveSearchQuery] = useState('');
  const [liveResults, setLiveResults] = useState<TvVideoItem[]>([]);
  const [shortsShelf, setShortsShelf] = useState<TvVideoItem[]>([]);
  const [relatedVideos, setRelatedVideos] = useState<TvVideoItem[]>([]);
  const [isLoadingFeed, setIsLoadingFeed] = useState(false);
  const [feedError, setFeedError] = useState<string | null>(null);
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(
    initialVideoId || null,
  );
  const [videoPool, setVideoPool] = useState<Record<string, TvVideoItem>>({});
  const [theaterMode, setTheaterMode] = useState(false);
  const [useStandardYtHost, setUseStandardYtHost] = useState(false);
  const [autoplayNext, setAutoplayNext] = useState(true);
  const [descExpanded, setDescExpanded] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [failedMp4, setFailedMp4] = useState<Record<string, boolean>>({});
  const [failedPosters, setFailedPosters] = useState<Record<string, boolean>>({});
  const [subscribedChannels, setSubscribedChannels] = useState<string[]>(() =>
    readArray(SUBS_KEY),
  );
  const [watchHistory, setWatchHistory] = useState<string[]>(() =>
    readArray(HISTORY_KEY),
  );
  const [rewardedIds, setRewardedIds] = useState<string[]>(() =>
    readArray(REWARDED_KEY),
  );
  const watchAnchorRef = useRef<HTMLDivElement | null>(null);
  const playerContainerRef = useRef<HTMLDivElement | null>(null);
  const fetchSeqRef = useRef(0);

  const registerVideos = useCallback((items: TvVideoItem[]) => {
    if (items.length === 0) return;
    setVideoPool((prev) => {
      const next = { ...prev };
      for (const item of items) {
        next[item.id] = item;
      }
      return next;
    });
  }, []);

  const fetchLiveFeed = useCallback(
    async (query: string, cat: TvCategory) => {
      if (cat === 'uploads' && !query.trim()) {
        setLiveResults([]);
        setIsLoadingFeed(false);
        return;
      }
      const seq = ++fetchSeqRef.current;
      setIsLoadingFeed(true);
      setFeedError(null);
      const apiMode = CATEGORY_TO_API_MODE[cat] || 'all';
      const fallbackCat: Exclude<TvCategory, 'all'> =
        cat === 'all' ? 'music_video' : cat;

      try {
        const res = await fetch(
          `/api/video/search?q=${encodeURIComponent(query.trim())}&mode=${encodeURIComponent(apiMode)}`,
        );
        if (!res.ok) throw new Error('Search unavailable');
        const data = (await res.json()) as {
          ok?: boolean;
          items?: LiveApiVideoItem[];
        };
        if (seq !== fetchSeqRef.current) return;
        const mapped = (data.items || [])
          .map((item) => mapLiveItemToTvVideo(item, fallbackCat))
          .filter((v): v is TvVideoItem => Boolean(v));
        setLiveResults(mapped);
        registerVideos(mapped);
      } catch {
        if (seq !== fetchSeqRef.current) return;
        setLiveResults([]);
        if (query.trim()) {
          setFeedError(
            'Live YouTube search is momentarily busy — showing matching videos from your BezzlePulse catalog.',
          );
        }
      } finally {
        if (seq === fetchSeqRef.current) {
          setIsLoadingFeed(false);
        }
      }
    },
    [registerVideos],
  );

  // Fetch initial live Shorts shelf once for the YouTube home energy
  useEffect(() => {
    let cancelled = false;
    fetch('/api/video/search?q=trending%20dancehall%20music%20comedy&mode=shorts')
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { items?: LiveApiVideoItem[] } | null) => {
        if (cancelled || !data?.items) return;
        const mapped = data.items
          .map((item) => mapLiveItemToTvVideo({ ...item, isShort: true }, 'shorts'))
          .filter((v): v is TvVideoItem => Boolean(v))
          .slice(0, 12);
        setShortsShelf(mapped);
        registerVideos(mapped);
      })
      .catch(() => {
        // Non-blocking shelf
      });
    return () => {
      cancelled = true;
    };
  }, [registerVideos]);

  // Sync external initial props (e.g. clicking category or deep-link ?video=)
  useEffect(() => {
    setCategory(initialCategory);
    setLibraryView('feed');
    setActiveSearchQuery('');
    setSearchInput('');
    void fetchLiveFeed('', initialCategory);
  }, [initialCategory, fetchLiveFeed]);

  useEffect(() => {
    if (!initialVideoId) return;
    setSelectedVideoId(initialVideoId);
    // If deep-linked to a YouTube ID not yet in catalog, register a dynamic playable item
    const existing = TV_CATALOG.find((v) => v.id === initialVideoId);
    if (!existing && /^yt-[a-zA-Z0-9_-]{11}$/.test(initialVideoId)) {
      const ytId = initialVideoId.slice(3);
      const dynamicItem = mapLiveItemToTvVideo(
        {
          id: initialVideoId,
          videoId: ytId,
          title: 'Shared Video on BezzlePulse TV',
          channelName: 'YouTube Creator',
          durationLabel: 'VIDEO',
          viewsLabel: 'Shared',
          publishedLabel: 'Live',
          posterUrl: `https://i.ytimg.com/vi/${ytId}/maxresdefault.jpg`,
          isShort: false,
        },
        'music_video',
      );
      if (dynamicItem) registerVideos([dynamicItem]);
    }
  }, [initialVideoId, registerVideos]);

  const userUploadVideos = useMemo<TvVideoItem[]>(
    () =>
      userVideoScenes
        .filter((s) => Boolean(s.videoUrl))
        .map((s) => ({
          id: `tv-upload-${s.id}`,
          title: s.title,
          channelId: 'ch-user-uploads',
          channelName: s.hostLineup || 'Community Creator',
          channelInitials: 'UC',
          channelAccent: 'from-[#0F766E] to-[#115E59]',
          verified: false,
          baseSubscribers: 120,
          category: 'uploads',
          description: s.summary,
          tags: ['MP4 Upload', 'Creator Video', s.location],
          videoUrl: s.videoUrl!,
          posterUrl: s.imageUrl,
          durationLabel: 'MP4',
          viewsCount: s.initialWatchers,
          viewsLabel: `${s.initialWatchers}`,
          publishedLabel: 'Uploaded',
          baseLikes: 28,
          baseShares: 6,
          rewardXp: 20,
          rewardUsd: 0.12,
          isUserUpload: true,
        })),
    [userVideoScenes],
  );

  const catalogCombined = useMemo(
    () => [...userUploadVideos, ...TV_CATALOG],
    [userUploadVideos],
  );

  // Merge live API results first (real fresh YouTube videos!) + curated HTTP 200 catalog (no duplicate videoIds)
  const displayVideos = useMemo(() => {
    const q = (activeSearchQuery || searchInput).trim().toLowerCase();

    if (libraryView === 'history') {
      return watchHistory
        .map(
          (id) =>
            videoPool[id] || catalogCombined.find((v) => v.id === id) || null,
        )
        .filter((v): v is TvVideoItem => Boolean(v));
    }

    if (libraryView === 'subscribed') {
      const merged = [
        ...Object.values(videoPool),
        ...catalogCombined,
      ];
      const seen = new Set<string>();
      return merged.filter((v) => {
        if (!subscribedChannels.includes(v.channelId)) return false;
        const key = v.youtubeId || v.id;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      });
    }

    const matchingCatalog = catalogCombined.filter((v) => {
      if (!activeSearchQuery && category !== 'all' && category !== 'shorts') {
        if (v.category !== category) return false;
      }
      if (category === 'shorts' && !v.isShort) return false;
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.channelName.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.tags.some((t) => t.toLowerCase().includes(q))
      );
    });

    const merged: TvVideoItem[] = [];
    const seen = new Set<string>();
    const addUnique = (v: TvVideoItem) => {
      const key = v.youtubeId || v.id;
      if (seen.has(key)) return;
      seen.add(key);
      merged.push(v);
    };

    if (activeSearchQuery) {
      // Live YouTube search results always come FIRST so typing ANY artist/movie/cartoon pops right up!
      for (const v of liveResults) addUnique(v);
      for (const v of matchingCatalog) addUnique(v);
    } else {
      for (const v of liveResults) addUnique(v);
      for (const v of matchingCatalog) addUnique(v);
    }

    return merged;
  }, [
    activeSearchQuery,
    catalogCombined,
    category,
    libraryView,
    liveResults,
    searchInput,
    subscribedChannels,
    videoPool,
    watchHistory,
  ]);

  const activeVideo = selectedVideoId
    ? videoPool[selectedVideoId] ||
      displayVideos.find((v) => v.id === selectedVideoId) ||
      catalogCombined.find((v) => v.id === selectedVideoId) ||
      null
    : null;

  // Fetch live related videos whenever the active video changes
  useEffect(() => {
    if (!activeVideo) {
      setRelatedVideos([]);
      return;
    }
    let cancelled = false;
    const topic = `${activeVideo.channelName} ${activeVideo.title.split(/[—\-|()]/)[0]}`.trim();
    fetch(
      `/api/video/search?q=${encodeURIComponent(topic)}&mode=${activeVideo.isShort ? 'shorts' : 'all'}`,
    )
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { items?: LiveApiVideoItem[] } | null) => {
        if (cancelled || !data?.items) return;
        const mapped = data.items
          .map((item) => mapLiveItemToTvVideo(item, activeVideo.category))
          .filter((v): v is TvVideoItem => v !== null && v.id !== activeVideo.id)
          .slice(0, 14);
        setRelatedVideos(mapped);
        registerVideos(mapped);
      })
      .catch(() => {
        setRelatedVideos([]);
      });
    return () => {
      cancelled = true;
    };
  }, [activeVideo?.id, activeVideo?.channelName, activeVideo?.title, activeVideo?.category, activeVideo?.isShort, registerVideos]);

  const upNextVideos = useMemo(() => {
    if (!activeVideo) return [];
    const seen = new Set<string>([activeVideo.youtubeId || activeVideo.id]);
    const list: TvVideoItem[] = [];
    for (const v of [...relatedVideos, ...displayVideos, ...catalogCombined]) {
      const key = v.youtubeId || v.id;
      if (seen.has(key)) continue;
      seen.add(key);
      list.push(v);
      if (list.length >= 20) break;
    }
    return list;
  }, [activeVideo, catalogCombined, displayVideos, relatedVideos]);

  const markWatchedAndReward = (video: TvVideoItem) => {
    registerVideos([video]);
    setWatchHistory((prev) => {
      const next = [video.id, ...prev.filter((id) => id !== video.id)].slice(0, 60);
      saveArray(HISTORY_KEY, next);
      return next;
    });
    if (!rewardedIds.includes(video.id)) {
      const next = [...rewardedIds, video.id];
      setRewardedIds(next);
      saveArray(REWARDED_KEY, next);
      onWatchReward(video);
    }
  };

  const handleOpenVideo = (video: TvVideoItem) => {
    setSelectedVideoId(video.id);
    setDescExpanded(false);
    setTipOpen(false);
    markWatchedAndReward(video);
    window.setTimeout(() => {
      watchAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 30);
  };

  const handleRunSearch = (e?: React.FormEvent, explicitQuery?: string) => {
    e?.preventDefault();
    const q = (explicitQuery ?? searchInput).trim();
    if (explicitQuery !== undefined) {
      setSearchInput(explicitQuery);
    }
    setActiveSearchQuery(q);
    setLibraryView('feed');
    setSelectedVideoId(null);
    void fetchLiveFeed(q, q ? 'all' : category);
  };

  const handleSelectCategory = (cat: TvCategory) => {
    setLibraryView('feed');
    setCategory(cat);
    setSelectedVideoId(null);
    setActiveSearchQuery('');
    setSearchInput('');
    void fetchLiveFeed('', cat);
  };

  const handlePlayNext = () => {
    if (upNextVideos.length > 0) {
      handleOpenVideo(upNextVideos[0]);
    }
  };

  const handleToggleSubscribe = () => {
    if (!activeVideo) return;
    const exists = subscribedChannels.includes(activeVideo.channelId);
    const next = exists
      ? subscribedChannels.filter((id) => id !== activeVideo.channelId)
      : [...subscribedChannels, activeVideo.channelId];
    setSubscribedChannels(next);
    saveArray(SUBS_KEY, next);
    if (!exists) {
      onSubscribeChannel(activeVideo.channelId, activeVideo.channelName);
    } else {
      onToast(`Unsubscribed from ${activeVideo.channelName}.`);
    }
  };

  const handleSendTip = (amount: number) => {
    if (!activeVideo) return;
    if (rewardBalanceUsd < amount) {
      onToast(
        `Need $${amount.toFixed(2)} USDC to tip (balance: $${rewardBalanceUsd.toFixed(2)}). Watch videos to earn more!`,
      );
      return;
    }
    onTipCreator(activeVideo, amount);
    setTipOpen(false);
  };

  const handlePosterError = (id: string) => {
    setFailedPosters((prev) => ({ ...prev, [id]: true }));
  };

  const handleToggleTvFullscreen = useCallback(() => {
    const container = playerContainerRef.current;
    if (!container) return;
    try {
      const doc = document as Document & {
        webkitFullscreenElement?: Element | null;
        webkitExitFullscreen?: () => Promise<void> | void;
      };
      if (document.fullscreenElement || doc.webkitFullscreenElement) {
        if (document.exitFullscreen) {
          void document.exitFullscreen().catch(() => undefined);
        } else if (doc.webkitExitFullscreen) {
          void doc.webkitExitFullscreen();
        }
        return;
      }

      const target = container as HTMLElement & {
        webkitRequestFullscreen?: () => Promise<void> | void;
        msRequestFullscreen?: () => void;
      };
      if (target.requestFullscreen) {
        void target.requestFullscreen().catch(() => {
          const videoEl = container.querySelector('video') as
            | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
            | null;
          try {
            videoEl?.webkitEnterFullscreen?.();
          } catch {
            // ignore
          }
        });
      } else if (target.webkitRequestFullscreen) {
        void target.webkitRequestFullscreen();
      } else if (target.msRequestFullscreen) {
        target.msRequestFullscreen();
      } else {
        const videoEl = container.querySelector('video') as
          | (HTMLVideoElement & { webkitEnterFullscreen?: () => void })
          | null;
        videoEl?.webkitEnterFullscreen?.();
      }
    } catch {
      // Fullscreen unavailable on restricted WebView
    }
  }, []);

  // Smart TV Remote / D-Pad / Keyboard Watch Mode Shortcuts
  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;

      if (e.key === 'Escape' || e.key === 'BrowserBack') {
        if (!document.fullscreenElement) {
          setSelectedVideoId(null);
        }
      } else if (e.key === 'MediaTrackNext' || (e.key.toLowerCase() === 'n' && !e.metaKey && !e.ctrlKey)) {
        if (upNextVideos.length > 0) {
          e.preventDefault();
          handleOpenVideo(upNextVideos[0]);
        }
      } else if (e.key.toLowerCase() === 't' && !e.metaKey && !e.ctrlKey) {
        setTheaterMode((v) => !v);
      } else if (e.key.toLowerCase() === 'f' && !e.metaKey && !e.ctrlKey) {
        e.preventDefault();
        handleToggleTvFullscreen();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeVideo, upNextVideos, handleToggleTvFullscreen]);

  const renderPlayer = (video: TvVideoItem) => {
    const mp4Failed = Boolean(failedMp4[video.id]);
    if (video.videoUrl && !mp4Failed) {
      return (
        <video
          key={video.videoUrl}
          src={video.videoUrl}
          poster={
            failedPosters[video.id] || /\.mp4($|[?#])/i.test(video.posterUrl)
              ? undefined
              : video.posterUrl
          }
          controls
          autoPlay
          playsInline
          preload="metadata"
          onEnded={() => {
            if (autoplayNext) handlePlayNext();
          }}
          onError={() =>
            setFailedMp4((prev) => ({ ...prev, [video.id]: true }))
          }
          className="w-full h-full object-contain bg-black"
        />
      );
    }

    if (video.youtubeId && VALID_YT_ID.test(video.youtubeId)) {
      const ytHost = useStandardYtHost
        ? 'https://www.youtube.com'
        : 'https://www.youtube-nocookie.com';
      return (
        <iframe
          key={`yt-${video.youtubeId}-${useStandardYtHost ? 'std' : 'nc'}`}
          src={`${ytHost}/embed/${video.youtubeId}?rel=0&modestbranding=1&playsinline=1&autoplay=1&enablejsapi=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="w-full h-full border-0 bg-black"
        />
      );
    }

    return (
      <div className="relative w-full h-full bg-[#071A18] flex flex-col items-center justify-center text-white p-6 text-center space-y-2.5">
        <div className="w-12 h-12 rounded-2xl bg-black/50 p-2 border border-amber-400/30 flex items-center justify-center">
          <img
            src="/assets/aistudio/logo_dd1cb3d5.png"
            alt="BezzlePulse Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <p className="text-sm font-semibold">Video unavailable right now</p>
        {video.externalUrl && (
          <a
            href={video.externalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold"
          >
            Watch on YouTube <ExternalLink className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    );
  };

  const isSubscribed = activeVideo
    ? subscribedChannels.includes(activeVideo.channelId)
    : false;
  const isRewarded = activeVideo ? rewardedIds.includes(activeVideo.id) : false;

  return (
    <div id="bezzle-tv-hub" tabIndex={0} ref={watchAnchorRef} className="space-y-5 pb-10 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl">
      {/* Compact Live YouTube-Style Search & Category Bar */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => handleSelectCategory('all')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer text-left"
          >
            <div className="relative w-9 h-9 rounded-xl bg-[#0B2523] p-1 border border-amber-400/50 shadow-xs flex items-center justify-center shrink-0">
              <img
                src="/assets/aistudio/logo_dd1cb3d5.png"
                alt="BezzlePulse Logo"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="font-display text-base sm:text-lg font-black text-[#0B2523] tracking-tight leading-none">
                  BezzlePulse TV
                </span>
                <span className="text-[9px] font-mono font-black px-1.5 py-0.5 rounded-full bg-red-600 text-white animate-pulse">
                  LIVE
                </span>
              </div>
              <p className="text-[10px] text-[#526562]">Official Video &amp; Movies Hub</p>
            </div>
          </button>

          {/* Live Search Form (Searches ALL of YouTube, Movies, Cartoons, Docs & Shorts!) */}
          <form
            onSubmit={(e) => handleRunSearch(e)}
            className="flex items-center flex-1 min-w-[220px] max-w-2xl order-3 sm:order-2 w-full sm:w-auto"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#6B7E7B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchInput}
                onChange={(e) => setSearchInput(e.target.value)}
                placeholder="Search any artist, movie, cartoon, documentary, or Short..."
                aria-label="Search any video on BezzlePulse TV"
                className="w-full pl-10 pr-9 py-2 rounded-l-full bg-[#FAF7F0] border border-[#E3DAC9] border-r-0 text-sm text-[#0B2523] placeholder:text-[#7B8E8B] focus:outline-2 focus:outline-[#0F766E]"
              />
              {searchInput && (
                <button
                  type="button"
                  onClick={() => {
                    setSearchInput('');
                    setActiveSearchQuery('');
                    void fetchLiveFeed('', category);
                  }}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6B7E7B] hover:text-[#0B2523] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              disabled={isLoadingFeed}
              className="px-4 py-2 rounded-r-full bg-[#0B2523] hover:bg-[#0F766E] disabled:opacity-70 text-white text-xs font-semibold border border-[#0B2523] transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5"
            >
              {isLoadingFeed ? (
                <Loader2 className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Search className="w-3.5 h-3.5" />
              )}
              Search
            </button>
          </form>

          <div className="flex items-center gap-2 order-2 sm:order-3 shrink-0">
            <button
              type="button"
              onClick={onOpenUploader}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              Upload
            </button>
            <button
              type="button"
              onClick={onGoToPayouts}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-full bg-[#FAF7F0] hover:bg-[#EAE3D4] border border-[#E3DAC9] text-xs font-bold font-mono-num text-[#0F766E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Coins className="w-3.5 h-3.5 text-[#D97706]" />
              ${rewardBalanceUsd.toFixed(2)}
            </button>
          </div>
        </div>

        {/* Category Chips + Subscribed / History */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {TV_CATEGORIES.map((cat) => {
            if (cat.id === 'uploads' && userUploadVideos.length === 0) return null;
            const isSelected =
              libraryView === 'feed' && !activeSearchQuery && category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleSelectCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isSelected
                    ? 'bg-[#0B2523] text-white'
                    : 'bg-[#F4EFE6] text-[#3B524E] hover:bg-[#E7DFD0]'
                }`}
              >
                {cat.label}
              </button>
            );
          })}

          <span className="h-4 w-px bg-[#E3DAC9] mx-1 shrink-0" aria-hidden="true" />

          <button
            type="button"
            onClick={() => {
              setLibraryView('subscribed');
              setSelectedVideoId(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              libraryView === 'subscribed'
                ? 'bg-[#0F766E] text-white'
                : 'bg-[#F4EFE6] text-[#3B524E] hover:bg-[#E7DFD0]'
            }`}
          >
            Subscribed ({subscribedChannels.length})
          </button>
          <button
            type="button"
            onClick={() => {
              setLibraryView('history');
              setSelectedVideoId(null);
            }}
            className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              libraryView === 'history'
                ? 'bg-[#0F766E] text-white'
                : 'bg-[#F4EFE6] text-[#3B524E] hover:bg-[#E7DFD0]'
            }`}
          >
            <History className="w-3 h-3" />
            History ({watchHistory.length})
          </button>
        </div>

        {/* One-Tap Trending Artist & Topic Discovery */}
        {!activeVideo && (
          <div className="flex items-center gap-1.5 overflow-x-auto pt-0.5 text-[11px]">
            <span className="text-[#6B7E7B] font-medium whitespace-nowrap shrink-0 mr-1">
              Try live search:
            </span>
            {QUICK_SEARCHES.map((term) => (
              <button
                key={term}
                type="button"
                onClick={() => handleRunSearch(undefined, term)}
                className="px-2.5 py-1 rounded-md border border-[#E3DAC9] hover:border-[#0F766E] hover:text-[#0F766E] text-[#455C58] bg-white whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                {term}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* WATCH MODE */}
      {activeVideo ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => setSelectedVideoId(null)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] hover:border-[#0B2523] text-xs font-semibold text-[#0B2523] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Feed
            </button>

            <div className="flex flex-wrap items-center gap-2">
              {activeVideo.youtubeId && (
                <button
                  type="button"
                  onClick={() => {
                    setUseStandardYtHost((v) => !v);
                    onToast('Switched TV stream server for better device compatibility.');
                  }}
                  title="Switch YouTube player server if video is blocked on your TV or network"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer transition-colors"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-[#0F766E]" />
                  <span className="hidden sm:inline">Switch Stream</span>
                </button>
              )}
              {upNextVideos.length > 0 && (
                <button
                  type="button"
                  onClick={handlePlayNext}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer transition-colors"
                >
                  Next
                  <SkipForward className="w-3.5 h-3.5 text-[#0F766E]" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setTheaterMode((v) => !v)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer transition-colors"
              >
                {theaterMode ? (
                  <>
                    <Minimize2 className="w-3.5 h-3.5" /> Default
                  </>
                ) : (
                  <>
                    <Maximize2 className="w-3.5 h-3.5" /> Theater
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handleToggleTvFullscreen}
                title="Expand player to Fullscreen TV mode (Shortcut: F)"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer transition-colors"
              >
                <Fullscreen className="w-3.5 h-3.5 text-amber-300" />
                Fullscreen
              </button>
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              theaterMode ? 'lg:grid-cols-1' : 'lg:grid-cols-12'
            }`}
          >
            <div className={theaterMode ? 'space-y-4' : 'lg:col-span-8 space-y-4'}>
              <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden shadow-sm">
                <div
                  ref={playerContainerRef}
                  className={`relative bg-black mx-auto overflow-hidden ${
                    activeVideo.isShort ? 'aspect-[9/16] max-h-[75dvh]' : 'aspect-[16/9]'
                  }`}
                >
                  {/* Official BezzlePulse Broadcast Channel Bug & Logo */}
                  <div className="pointer-events-none absolute top-3 left-3 z-20 flex items-center gap-2 px-2.5 py-1 rounded-xl bg-black/75 backdrop-blur-md border border-white/20 shadow-xl select-none">
                    <img
                      src="/assets/aistudio/logo_dd1cb3d5.png"
                      alt="BezzlePulse TV logo"
                      className="w-5 h-5 object-contain"
                    />
                    <span className="font-display font-black text-xs tracking-wider text-white flex items-center gap-1">
                      BEZZLE<span className="text-amber-400">PULSE</span>
                      <span className="text-[9px] font-mono px-1 py-0.5 rounded bg-red-600 text-white font-black tracking-normal">
                        TV
                      </span>
                    </span>
                  </div>

                  {/* Broadcast Quality Indicator */}
                  <div className="pointer-events-none absolute top-3 right-3 z-20 flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-black/65 backdrop-blur-md border border-white/15 text-[10px] font-mono text-emerald-300 font-bold select-none">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    HD 1080p
                  </div>

                  {renderPlayer(activeVideo)}
                </div>

                <div className="p-4 sm:p-5 space-y-4">
                  <div className="space-y-1.5">
                    <h1 className="font-display text-lg sm:text-xl font-bold text-[#0B2523] leading-snug">
                      {activeVideo.title}
                    </h1>
                    <p className="text-xs text-[#526562] font-mono-num flex flex-wrap items-center gap-2">
                      <span>{activeVideo.viewsLabel} views</span>
                      <span aria-hidden="true">·</span>
                      <span>{activeVideo.publishedLabel}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#0F766E] inline-flex items-center gap-1">
                        {isRewarded ? (
                          <>
                            <Check className="w-3.5 h-3.5" /> Earned +$
                            {activeVideo.rewardUsd.toFixed(2)} USDC
                          </>
                        ) : (
                          <>+${activeVideo.rewardUsd.toFixed(2)} USDC Reward</>
                        )}
                      </span>
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#EFE9DC]">
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className={`w-10 h-10 rounded-full bg-gradient-to-br ${activeVideo.channelAccent} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                      >
                        {activeVideo.channelInitials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-bold text-[#0B2523] truncate">
                            {activeVideo.channelName}
                          </span>
                          {activeVideo.verified && (
                            <BadgeCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                          )}
                        </div>
                        <p className="text-xs text-[#526562] font-mono-num">
                          {formatSubs(activeVideo.baseSubscribers + (isSubscribed ? 1 : 0))}{' '}
                          subscribers
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={handleToggleSubscribe}
                        className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isSubscribed
                            ? 'bg-[#EAE3D4] text-[#0B2523] hover:bg-[#DDD4C1]'
                            : 'bg-[#0B2523] text-white hover:bg-[#0F766E]'
                        }`}
                      >
                        {isSubscribed ? (
                          <>
                            <BellRing className="w-3.5 h-3.5 text-[#0F766E]" />
                            Subscribed
                          </>
                        ) : (
                          <>
                            <Bell className="w-3.5 h-3.5" />
                            Subscribe (+$0.05)
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setTipOpen((v) => !v)}
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-[#D97706] hover:bg-[#B45309] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        <HeartHandshake className="w-3.5 h-3.5" />
                        Tip USDC
                      </button>

                      {activeVideo.externalUrl && (
                        <a
                          href={activeVideo.externalUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-semibold bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0B2523] text-[#0B2523] whitespace-nowrap shrink-0"
                        >
                          YouTube <ExternalLink className="w-3 h-3" />
                        </a>
                      )}
                    </div>
                  </div>

                  {tipOpen && (
                    <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                      <span className="text-xs text-[#78350F]">
                        Tip <strong>{activeVideo.channelName}</strong> directly from your USDC balance:
                      </span>
                      <div className="flex flex-wrap items-center gap-2">
                        {[0.5, 1, 2, 5].map((amt) => (
                          <button
                            key={amt}
                            type="button"
                            onClick={() => handleSendTip(amt)}
                            className="px-3 py-1.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold font-mono-num cursor-pointer"
                          >
                            ${amt.toFixed(2)}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="p-3.5 rounded-xl bg-[#FAF7F0] text-xs text-[#314744] space-y-1.5">
                    <p className={descExpanded ? 'leading-relaxed' : 'line-clamp-2 leading-relaxed'}>
                      {activeVideo.description}
                    </p>
                    {descExpanded && (
                      <p className="text-[11px] font-medium text-[#0F766E] pt-0.5">
                        {activeVideo.tags.map((t) => `#${t.replace(/\s+/g, '')}`).join('  ·  ')}
                      </p>
                    )}
                    <button
                      type="button"
                      onClick={() => setDescExpanded((v) => !v)}
                      className="font-semibold text-[#0B2523] hover:text-[#0F766E] cursor-pointer"
                    >
                      {descExpanded ? 'Show less' : 'Show more'}
                    </button>
                  </div>

                  <SocialActionBar
                    targetId={`tv-${activeVideo.id}`}
                    shareTitle={`${activeVideo.title} — ${activeVideo.channelName}`}
                    shareUrl={`https://bezzlepulse.tech/?ref=BezzlePulse&video=${encodeURIComponent(activeVideo.id)}`}
                    baseLikes={activeVideo.baseLikes}
                    baseShares={activeVideo.baseShares}
                    authorName={userDisplayName}
                    onToast={onToast}
                  />
                </div>
              </div>
            </div>

            {/* Live Related Up Next Queue */}
            <aside className={theaterMode ? 'space-y-3' : 'lg:col-span-4 space-y-3'}>
              <div className="flex items-center justify-between px-1">
                <h2 className="text-sm font-bold text-[#0B2523]">Up Next</h2>
                <label className="inline-flex items-center gap-1.5 text-xs text-[#526562] cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={autoplayNext}
                    onChange={(e) => setAutoplayNext(e.target.checked)}
                    className="accent-[#0F766E]"
                  />
                  Autoplay
                </label>
              </div>

              <div
                className={
                  theaterMode
                    ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3'
                    : 'space-y-2.5 max-h-[760px] overflow-y-auto pr-1'
                }
              >
                {upNextVideos.map((video) => {
                  const watched = watchHistory.includes(video.id);
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => handleOpenVideo(video)}
                      className="w-full text-left flex gap-2.5 p-2 rounded-xl bg-white border border-[#E3DAC9] hover:border-[#0F766E] transition-colors cursor-pointer group"
                    >
                      <div className="relative w-32 aspect-[16/10] rounded-lg overflow-hidden bg-[#071A18] shrink-0">
                        {video.videoUrl && video.posterUrl === video.videoUrl ? (
                          <video
                            src={`${video.videoUrl}#t=0.5`}
                            muted
                            playsInline
                            preload="metadata"
                            aria-label={video.title}
                            className="w-full h-full object-contain bg-black group-hover:scale-105 transition-transform duration-200"
                          />
                        ) : !failedPosters[video.id] ? (
                          <HighResYtImage
                            src={video.posterUrl}
                            alt={video.title}
                            onError={() => handlePosterError(video.id)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#0F766E] to-[#0B2523] flex items-center justify-center">
                            <Film className="w-5 h-5 text-white/70" />
                          </div>
                        )}
                        <span className="absolute bottom-1 right-1 px-1 py-0.5 rounded bg-black/80 text-white text-[10px] font-mono-num">
                          {video.durationLabel}
                        </span>
                        {watched && (
                          <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded bg-[#0F766E]/90 text-white text-[9px] font-semibold">
                            Watched
                          </span>
                        )}
                      </div>

                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs font-semibold text-[#0B2523] line-clamp-2 leading-snug group-hover:text-[#0F766E]">
                          {video.title}
                        </p>
                        <p className="text-[11px] text-[#526562] truncate">
                          {video.channelName}
                        </p>
                        <p className="text-[10px] text-[#0F766E] font-mono-num font-semibold">
                          {video.viewsLabel} · +${video.rewardUsd.toFixed(2)}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>
          </div>
        </div>
      ) : (
        /* LIVE YOUTUBE FEED + SHORTS SHELF */
        <div className="space-y-6">
          {/* Status line */}
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <p className="text-xs text-[#526562] font-mono-num flex items-center gap-2">
              {isLoadingFeed ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-[#0F766E]" />
                  Loading live results{activeSearchQuery ? ` for "${activeSearchQuery}"` : ''}...
                </>
              ) : (
                <>
                  {activeSearchQuery
                    ? `Live results for "${activeSearchQuery}" · ${displayVideos.length} videos`
                    : `${displayVideos.length} videos · Live YouTube & BezzlePulse Feed`}
                </>
              )}
            </p>
            {(activeSearchQuery || category !== 'all' || libraryView !== 'feed') && (
              <button
                type="button"
                onClick={() => handleSelectCategory('all')}
                className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                Reset feed
              </button>
            )}
          </div>

          {feedError && (
            <div className="px-4 py-2.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-[#78350F]">
              {feedError}
            </div>
          )}

          {/* Vertical YouTube Shorts Shelf (Shown on All Feed when loaded) */}
          {libraryView === 'feed' &&
            !activeSearchQuery &&
            category === 'all' &&
            shortsShelf.length > 0 && (
              <section aria-label="Shorts" className="space-y-3">
                <div className="flex items-center justify-between px-1">
                  <h2 className="font-display text-base font-bold text-[#0B2523] flex items-center gap-1.5">
                    <Flame className="w-4 h-4 text-amber-500" />
                    PulseReels · Vertical Vibes
                  </h2>
                  <div className="flex items-center gap-3">
                    {(onOpenPulseReels || onOpenTikTokShorts) && (
                      <button
                        type="button"
                        onClick={onOpenPulseReels || onOpenTikTokShorts}
                        className="px-2.5 py-1 rounded-lg bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-white text-xs font-semibold shadow-xs cursor-pointer"
                      >
                        Open PulseReels FYP →
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => handleSelectCategory('shorts')}
                      className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
                    >
                      See all Reels →
                    </button>
                  </div>
                </div>

                <div className="flex gap-3 overflow-x-auto pb-2">
                  {shortsShelf.map((short) => (
                    <button
                      key={short.id}
                      type="button"
                      onClick={() => handleOpenVideo(short)}
                      className="w-[155px] sm:w-[172px] shrink-0 text-left group cursor-pointer space-y-1.5"
                    >
                      <div className="relative aspect-[9/16] rounded-xl overflow-hidden bg-[#071A18]">
                        {short.videoUrl && short.posterUrl === short.videoUrl ? (
                          <video
                            src={`${short.videoUrl}#t=0.5`}
                            muted
                            playsInline
                            preload="metadata"
                            aria-label={short.title}
                            className="w-full h-full object-contain bg-black group-hover:scale-105 transition-transform duration-200"
                          />
                        ) : !failedPosters[short.id] ? (
                          <HighResYtImage
                            src={short.posterUrl}
                            alt={short.title}
                            onError={() => handlePosterError(short.id)}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                          />
                        ) : (
                          <div className="w-full h-full bg-gradient-to-br from-[#0F766E] to-[#0B2523] flex items-center justify-center">
                            <Play className="w-7 h-7 text-white/75" />
                          </div>
                        )}
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
                        <span className="absolute bottom-2 left-2 right-2 text-[11px] font-semibold text-white line-clamp-2 leading-tight">
                          {short.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#526562] font-mono-num px-0.5 truncate">
                        {short.viewsLabel} · +${short.rewardUsd.toFixed(2)}
                      </p>
                    </button>
                  ))}
                </div>
              </section>
            )}

          {/* Main Video Wall */}
          {displayVideos.length === 0 && !isLoadingFeed ? (
            <div className="bg-white border border-[#E3DAC9] rounded-2xl p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#0B2523]">
                {libraryView === 'history'
                  ? 'No watch history yet — tap any video to start earning.'
                  : libraryView === 'subscribed'
                    ? 'No subscribed channels yet — open a video and hit Subscribe.'
                    : 'No videos found for that search. Try another artist, movie, or cartoon.'}
              </p>
              <button
                type="button"
                onClick={() => handleSelectCategory('all')}
                className="px-4 py-2 rounded-lg bg-[#0B2523] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                Show Trending Feed
              </button>
            </div>
          ) : (
            <div
              className={
                category === 'shorts' && !activeSearchQuery
                  ? 'grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 2xl:grid-cols-7 gap-4'
                  : 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-6'
              }
            >
              {displayVideos.map((video) => {
                const watched = watchHistory.includes(video.id);
                const useVertical = category === 'shorts' && !activeSearchQuery;
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => handleOpenVideo(video)}
                    className="text-left flex flex-col gap-2.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] rounded-xl"
                  >
                    <div
                      className={`relative w-full rounded-xl overflow-hidden bg-[#071A18] ${
                        useVertical ? 'aspect-[9/16]' : 'aspect-[16/9]'
                      }`}
                    >
                      {video.videoUrl && video.posterUrl === video.videoUrl ? (
                        <video
                          src={`${video.videoUrl}#t=0.5`}
                          muted
                          playsInline
                          preload="metadata"
                          aria-label={video.title}
                          className="w-full h-full object-contain bg-black group-hover:scale-105 transition-transform duration-200"
                        />
                      ) : !failedPosters[video.id] ? (
                        <HighResYtImage
                          src={video.posterUrl}
                          alt={video.title}
                          onError={() => handlePosterError(video.id)}
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-200"
                        />
                      ) : (
                        <div className="w-full h-full bg-gradient-to-br from-[#0F766E] via-[#0B2523] to-[#D97706]/50 flex items-center justify-center">
                          <Film className="w-9 h-9 text-white/75" />
                        </div>
                      )}
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="w-12 h-12 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-lg">
                          <Play className="w-5 h-5 ml-0.5 fill-white" />
                        </span>
                      </span>
                      <span className="absolute bottom-1.5 right-1.5 px-1.5 py-0.5 rounded bg-black/85 text-white text-[10px] font-semibold font-mono-num">
                        {video.durationLabel}
                      </span>
                      {watched && (
                        <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-[#0F766E]/90 text-white text-[10px] font-semibold">
                          Watched
                        </span>
                      )}
                    </div>

                    <div className="flex gap-2.5 px-0.5">
                      {!useVertical && (
                        <div
                          className={`w-9 h-9 rounded-full bg-gradient-to-br ${video.channelAccent} text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5`}
                        >
                          {video.channelInitials}
                        </div>
                      )}
                      <div className="min-w-0 space-y-0.5">
                        <h3 className="text-[13.5px] font-semibold text-[#0B2523] line-clamp-2 leading-snug group-hover:text-[#0F766E]">
                          {video.title}
                        </h3>
                        <p className="text-xs text-[#526562] flex items-center gap-1 truncate">
                          {video.channelName}
                          {video.verified && (
                            <BadgeCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                          )}
                        </p>
                        <p className="text-[11px] text-[#526562] font-mono-num">
                          {video.viewsLabel} views · +${video.rewardUsd.toFixed(2)} USDC
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
