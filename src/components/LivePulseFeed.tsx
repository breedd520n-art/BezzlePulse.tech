import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  BadgeCheck,
  Disc3,
  Flame,
  Pause,
  Play,
  RefreshCw,
  Send,
  Settings2,
  SlidersHorizontal,
} from 'lucide-react';
import type { SoundtrackItem } from '../types';
import { FEATURED_VIDEO_REELS } from '../data/videoReels';
import {
  buildInitialLiveFeed,
  formatPostAge,
  generateNextLivePost,
  type LiveFeedPost,
} from '../utils/liveFeedStream';
import { SocialActionBar } from './SocialActionBar';
import { HighResYtImage } from './HighResYtImage';

interface LivePulseFeedProps {
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onPlayTrack: (track: SoundtrackItem) => void;
  userDisplayName?: string;
  onToast?: (message: string) => void;
}

type FeedSortMode = 'for_you' | 'newest' | 'trending';
type FeedCategory = 'all' | 'official' | 'selectors' | 'music' | 'videos' | 'checkins';
type RefreshCadenceSec = 15 | 30 | 60 | 0;

interface FeedItemWithMeta extends LiveFeedPost {
  categoryTag?: FeedCategory;
  youtubeId?: string;
  posterUrl?: string;
}

const LIVE_QUERIES: { q: string; mode: string; author: string; location: string; categoryTag: FeedCategory }[] = [
  {
    q: 'Bezzle Bezzle Ent dancehall official',
    mode: 'dancehall',
    author: 'BEZZLE BEZZLE ENT. Official',
    location: 'Kingston · Global Headquarters',
    categoryTag: 'official',
  },
  {
    q: 'KingSwagahVEVO Harder dancehall official',
    mode: 'music',
    author: 'KingSwagah Official',
    location: 'Kingston · Miami',
    categoryTag: 'official',
  },
  {
    q: 'Uptown Mondays Kingston dancehall',
    mode: 'dancehall',
    author: 'Uptown Mondays Live',
    location: 'Savannah Plaza, Kingston',
    categoryTag: 'selectors',
  },
  {
    q: 'Bragga Phelps Records dancehall',
    mode: 'dancehall',
    author: 'Bragga Phelps Records (@BraggaPhelpsTv)',
    location: 'Kingston, Jamaica',
    categoryTag: 'music',
  },
  {
    q: 'Active Dancers FullyActive Lionel Esty',
    mode: 'dancehall',
    author: 'Active Dancers · Esty Brothers',
    location: 'Gibbs Hill, St. Mary → NY',
    categoryTag: 'videos',
  },
  {
    q: 'Live2Lead Jamaica',
    mode: 'all',
    author: 'Live2Lead Jamaica',
    location: 'Kingston, Jamaica',
    categoryTag: 'official',
  },
  {
    q: 'Marshanz Rise Bishmeezy',
    mode: 'music',
    author: 'Marshanz Records',
    location: 'Jamaica · Independent',
    categoryTag: 'music',
  },
  {
    q: 'Stone Love Jamaica sound clash',
    mode: 'dancehall',
    author: 'Selectors & Sound Clashes',
    location: 'Kingston & MoBay',
    categoryTag: 'selectors',
  },
  {
    q: 'Jamaica dancehall party 2026',
    mode: 'shorts',
    author: 'Island Pulse Reels',
    location: 'Kingston · Negril',
    categoryTag: 'videos',
  },
];

export function LivePulseFeed({
  tracks,
  activeTrackId,
  isTrackPlaying,
  onPlayTrack,
  userDisplayName = 'Island Explorer',
  onToast,
}: LivePulseFeedProps) {
  const [posts, setPosts] = useState<FeedItemWithMeta[]>(() =>
    buildInitialLiveFeed(tracks, FEATURED_VIDEO_REELS),
  );
  const [pendingPosts, setPendingPosts] = useState<FeedItemWithMeta[]>([]);
  const [sortMode, setSortMode] = useState<FeedSortMode>('for_you');
  const [categoryFilter, setCategoryFilter] = useState<FeedCategory>('all');
  const [refreshSec, setRefreshSec] = useState<RefreshCadenceSec>(30);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isFetchingLive, setIsFetchingLive] = useState(false);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [newPostText, setNewPostText] = useState('');
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);
  const [activeYoutubePostId, setActiveYoutubePostId] = useState<string | null>(null);

  const feedSeqRef = useRef(0);
  const querySeqRef = useRef(0);
  const seenVideoIdsRef = useRef<Set<string>>(new Set());
  const tracksRef = useRef(tracks);
  tracksRef.current = tracks;
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Relative timestamp ticker
  useEffect(() => {
    const clock = window.setInterval(() => setNowMs(Date.now()), 15_000);
    return () => window.clearInterval(clock);
  }, []);

  const fetchLiveFeedVideoPost = async (prependImmediately = false) => {
    const spec = LIVE_QUERIES[querySeqRef.current % LIVE_QUERIES.length];
    querySeqRef.current += 1;
    setIsFetchingLive(true);
    try {
      const res = await fetch(
        `/api/video/search?q=${encodeURIComponent(spec.q)}&mode=${spec.mode}`,
      );
      if (!res.ok) throw new Error('Feed fetch failed');
      const data = await res.json();
      const items: Array<{
        videoId: string;
        title: string;
        channelName: string;
        viewsLabel?: string;
        posterUrl: string;
      }> = Array.isArray(data?.items) ? data.items : [];
      const filteredItems = items.filter((v) => {
        const hay = `${v.title || ''} ${v.channelName || ''}`.toLowerCase();
        if (/\b(michael\s+phelps|olympic|swim(?:ming|mer)?|backstroke|ncaa)\b/i.test(hay)) {
          return false;
        }
        return true;
      });
      const freshPick =
        filteredItems.find((v) => !seenVideoIdsRef.current.has(v.videoId)) || filteredItems[0];
      if (!freshPick) return;
      seenVideoIdsRef.current.add(freshPick.videoId);

      const livePost: FeedItemWithMeta = {
        id: `yt-live-${freshPick.videoId}-${Date.now()}`,
        kind: 'video',
        categoryTag: spec.categoryTag,
        author: spec.author,
        handle: `@${freshPick.channelName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) || 'jamaicalive'}`,
        verified: true,
        location: spec.location,
        avatarInitials: spec.author.slice(0, 2).toUpperCase(),
        avatarAccent:
          spec.categoryTag === 'selectors'
            ? 'from-[#D97706] to-[#7C2D12]'
            : spec.categoryTag === 'music'
              ? 'from-[#0F766E] to-[#042F2E]'
              : 'from-[#0284C7] to-[#0B2523]',
        message: `${freshPick.title}${freshPick.viewsLabel ? ` · ${freshPick.viewsLabel}` : ''} — fresh from ${freshPick.channelName}. Tap to play live inside the feed!`,
        createdAtMs: Date.now(),
        likes: 0,
        shares: 0,
        youtubeId: freshPick.videoId,
        posterUrl: freshPick.posterUrl,
        comments: [],
      };

      if (prependImmediately) {
        setPosts((prev) => [livePost, ...prev].slice(0, 24));
        onToast?.(`Loaded fresh live post from ${spec.author}!`);
      } else {
        setPendingPosts((prev) => [livePost, ...prev].slice(0, 8));
      }
      setNowMs(Date.now());
    } catch {
      if (prependImmediately) {
        feedSeqRef.current += 1;
        const fallback = generateNextLivePost(
          feedSeqRef.current,
          tracksRef.current,
          FEATURED_VIDEO_REELS,
        );
        setPosts((prev) => [fallback, ...prev].slice(0, 24));
        onToast?.('Refreshed feed with a new live update.');
      }
    } finally {
      setIsFetchingLive(false);
    }
  };

  // Initial live YouTube hydration on mount so the feed immediately feels alive and fresh
  useEffect(() => {
    void fetchLiveFeedVideoPost(true);
    const t = window.setTimeout(() => {
      void fetchLiveFeedVideoPost(true);
    }, 1200);
    return () => window.clearTimeout(t);
  }, []);

  // Auto-refresh loop driven by Facebook-style Feed Settings cadence
  useEffect(() => {
    if (refreshSec === 0) return;
    const id = window.setInterval(() => {
      void fetchLiveFeedVideoPost(false);
    }, refreshSec * 1000);
    return () => window.clearInterval(id);
  }, [refreshSec]);

  // Automatically syndicate newly uploaded/distributed tracks into the Live Feed
  useEffect(() => {
    const pushTrackToFeed = (track: SoundtrackItem) => {
      const postId = `auto-song-${track.id}`;
      setPosts((prev) => {
        if (prev.some((p) => p.id === postId || p.track?.id === track.id)) return prev;
        const songPost: FeedItemWithMeta = {
          id: postId,
          kind: 'song',
          categoryTag: 'music',
          author: `${track.artist} · Auto-Distributed`,
          handle: `@${track.artist.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 16) || 'artist'}`,
          verified: true,
          location: track.parishOrCity || 'Global DSPs & BezzlePulse',
          avatarInitials: track.artist.slice(0, 2).toUpperCase() || 'BP',
          avatarAccent: 'from-[#0F766E] to-[#F59E0B]',
          message: `NOW LIVE EVERYWHERE: "${track.title}" by ${track.artist} (${track.genre}) — automatically synced to Sound System, OG Radio, Official RSS & DSP pipelines!`,
          createdAtMs: Date.now(),
          likes: 1,
          shares: 0,
          track,
          imageUrl: track.artworkUrl || '/assets/aistudio/logo_share_card.png',
          comments: [],
          isOfficial: true,
        };
        return [songPost, ...prev].slice(0, 28);
      });
    };

    const handler = (ev: Event) => {
      const customEv = ev as CustomEvent<SoundtrackItem>;
      if (customEv.detail?.id) {
        pushTrackToFeed(customEv.detail);
      }
    };
    window.addEventListener('bezzlepulse:track-uploaded', handler);
    return () => window.removeEventListener('bezzlepulse:track-uploaded', handler);
  }, []);

  const handleLoadPendingPosts = () => {
    if (pendingPosts.length === 0) {
      void fetchLiveFeedVideoPost(true);
      return;
    }
    setPosts((prev) => [...pendingPosts, ...prev].slice(0, 26));
    setPendingPosts([]);
    setNowMs(Date.now());
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newPostText.trim();
    if (!trimmed) return;
    const initials =
      userDisplayName
        .split(/\s+/)
        .slice(0, 2)
        .map((p) => p[0]?.toUpperCase() || '')
        .join('') || 'IE';

    const userPost: FeedItemWithMeta = {
      id: `user-post-${Date.now()}`,
      kind: 'checkin',
      categoryTag: 'checkins',
      author: userDisplayName,
      handle: `@${userDisplayName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'explorer'}`,
      verified: false,
      location: 'Live on BezzlePulse',
      avatarInitials: initials,
      avatarAccent: 'from-[#0F766E] to-[#115E59]',
      message: trimmed,
      createdAtMs: Date.now(),
      likes: 1,
      shares: 0,
      comments: [],
    };
    setPosts((prev) => [userPost, ...prev].slice(0, 26));
    setNewPostText('');
    onToast?.('Posted to the live community feed.');
  };

  const handleInlineVideoToggle = (postId: string) => {
    const el = videoRefs.current[postId];
    if (!el) return;
    if (el.paused) {
      Object.entries(videoRefs.current).forEach(([id, other]) => {
        if (id !== postId && other && !other.paused) {
          other.pause();
        }
      });
      void el
        .play()
        .then(() => setPlayingVideoId(postId))
        .catch(() => setPlayingVideoId(null));
    } else {
      el.pause();
      setPlayingVideoId(null);
    }
  };

  const visiblePosts = useMemo(() => {
    const filtered = posts.filter((post) => {
      if (categoryFilter === 'all') return true;
      if (categoryFilter === 'official') {
        const text = `${post.author} ${post.handle} ${post.message} ${post.location}`.toLowerCase();
        return (
          Boolean(post.isOfficial) ||
          post.categoryTag === 'official' ||
          post.kind === 'announcement' ||
          text.includes('bezzle') ||
          text.includes('official') ||
          text.includes('orizen') ||
          text.includes('orize’n') ||
          text.includes('fresh air') ||
          text.includes('kingswagah') ||
          text.includes('niarbym') ||
          text.includes('shawn 13') ||
          text.includes('bishmeezy') ||
          text.includes('money pallet')
        );
      }
      if (categoryFilter === 'selectors') return post.categoryTag === 'selectors';
      if (categoryFilter === 'music') {
        return post.categoryTag === 'music' || post.kind === 'song';
      }
      if (categoryFilter === 'videos') {
        return post.kind === 'video' || Boolean(post.youtubeId) || Boolean(post.video);
      }
      if (categoryFilter === 'checkins') {
        return post.kind === 'checkin' || post.kind === 'announcement';
      }
      return true;
    });

    if (sortMode === 'newest') {
      return [...filtered].sort((a, b) => b.createdAtMs - a.createdAtMs);
    }
    if (sortMode === 'trending') {
      return [...filtered].sort(
        (a, b) => b.likes + b.shares * 2 - (a.likes + a.shares * 2),
      );
    }
    // 'for_you': blend recency and engagement like a real social algorithm
    return [...filtered].sort((a, b) => {
      const scoreA = a.likes * 0.6 + a.shares * 1.4 + (a.youtubeId ? 140 : 0) + a.createdAtMs / 1e10;
      const scoreB = b.likes * 0.6 + b.shares * 1.4 + (b.youtubeId ? 140 : 0) + b.createdAtMs / 1e10;
      return scoreB - scoreA;
    });
  }, [posts, categoryFilter, sortMode]);

  return (
    <section
      id="live-pulse-feed"
      tabIndex={0}
      aria-label="Live Community Feed"
      className="space-y-5 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/60 rounded-3xl"
    >
      {/* Header + Controls */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F766E] uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Algorithm Feed · Facebook-Style Settings
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2523] tracking-tight">
            What&apos;s Happening Right Now
          </h2>
          <p className="text-xs sm:text-sm text-[#526562]">
            Fresh YouTube releases, selector sets, music drops, and live community posts rotate in continuously.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSettingsOpen((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              isSettingsOpen
                ? 'bg-[#0B2523] text-white border-[#0B2523]'
                : 'bg-white text-[#0B2523] border-[#E3DAC9] hover:border-[#0F766E]'
            }`}
          >
            <Settings2 className="w-3.5 h-3.5" />
            Feed Settings
          </button>

          <button
            type="button"
            onClick={() => setRefreshSec((curr) => (curr === 0 ? 30 : 0))}
            className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              refreshSec > 0
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white text-[#526562] border-[#E3DAC9]'
            }`}
          >
            {refreshSec > 0 ? `● Auto (${refreshSec}s)` : 'Paused'}
          </button>

          <button
            type="button"
            onClick={handleLoadPendingPosts}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#D97706] hover:bg-[#B45309] text-white transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isFetchingLive ? 'animate-spin' : ''}`} />
            {pendingPosts.length > 0 ? `Load ${pendingPosts.length} New` : 'Fetch Fresh'}
          </button>
        </div>
      </div>

      {/* Facebook-Style Feed Settings Panel */}
      {isSettingsOpen && (
        <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-4 sm:p-5 shadow-sm grid grid-cols-1 md:grid-cols-3 gap-5">
          {/* Sort Order */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#0B2523] uppercase tracking-wider flex items-center gap-1.5">
              <SlidersHorizontal className="w-3.5 h-3.5 text-[#0F766E]" />
              Sort Feed By
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'for_you', label: 'For You' },
                  { id: 'newest', label: 'Most Recent' },
                  { id: 'trending', label: 'Top Trending' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    setSortMode(opt.id);
                    onToast?.(`Feed sorted by ${opt.label}.`);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    sortMode === opt.id
                      ? 'bg-[#0B2523] text-white border-[#0B2523]'
                      : 'bg-[#FAF7F0] text-[#526562] border-[#E3DAC9] hover:border-[#0F766E]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Topic Priority */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#0B2523] uppercase tracking-wider flex items-center gap-1.5">
              <Flame className="w-3.5 h-3.5 text-[#D97706]" />
              Priority Content
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: 'all', label: 'All Feeds' },
                  { id: 'official', label: '⭐ Official Feed' },
                  { id: 'selectors', label: 'Selectors & Parties' },
                  { id: 'music', label: 'Producers & Music' },
                  { id: 'videos', label: 'Videos' },
                  { id: 'checkins', label: 'Check-ins' },
                ] as const
              ).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setCategoryFilter(cat.id)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    categoryFilter === cat.id
                      ? 'bg-[#0F766E] text-white border-[#0F766E]'
                      : 'bg-[#FAF7F0] text-[#526562] border-[#E3DAC9] hover:border-[#0F766E]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>
          </div>

          {/* Refresh Cadence */}
          <div className="space-y-2">
            <p className="text-xs font-bold text-[#0B2523] uppercase tracking-wider flex items-center gap-1.5">
              <RefreshCw className="w-3.5 h-3.5 text-emerald-600" />
              Auto-Refresh Interval
            </p>
            <div className="flex flex-wrap gap-1.5">
              {([15, 30, 60, 0] as RefreshCadenceSec[]).map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => setRefreshSec(sec)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                    refreshSec === sec
                      ? 'bg-[#D97706] text-white border-[#D97706]'
                      : 'bg-[#FAF7F0] text-[#526562] border-[#E3DAC9] hover:border-[#D97706]'
                  }`}
                >
                  {sec === 0 ? 'Off' : `Every ${sec}s`}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Quick Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {(
          [
            { id: 'all', label: 'All Live' },
            { id: 'official', label: '⭐ Official Feed' },
            { id: 'selectors', label: 'Selectors & Parties' },
            { id: 'music', label: 'Bragga · Marshanz · Music' },
            { id: 'videos', label: 'Live Videos' },
            { id: 'checkins', label: 'Island Check-ins' },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setCategoryFilter(tab.id)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-bold border whitespace-nowrap shrink-0 transition-all cursor-pointer ${
              categoryFilter === tab.id
                ? tab.id === 'official'
                  ? 'bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 text-neutral-950 border-amber-400 shadow-sm font-black'
                  : 'bg-[#0B2523] text-white border-[#0B2523]'
                : tab.id === 'official'
                  ? 'bg-amber-50 text-amber-900 border-amber-300 hover:bg-amber-100'
                  : 'bg-white text-[#526562] border-[#E3DAC9] hover:border-[#0F766E] hover:text-[#0B2523]'
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Facebook-style "New posts available" pill */}
      {pendingPosts.length > 0 && (
        <div className="sticky top-20 z-20 flex justify-center">
          <button
            type="button"
            onClick={handleLoadPendingPosts}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold shadow-lg border border-white/25 transition-transform hover:scale-105 cursor-pointer"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            {pendingPosts.length} new {pendingPosts.length === 1 ? 'update' : 'updates'} · Tap to load
          </button>
        </div>
      )}

      {/* Quick Post Composer */}
      <form
        onSubmit={handleCreatePost}
        className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-4 shadow-[0_2px_12px_-4px_rgba(11,37,35,0.06)] flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        <input
          type="text"
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder="Share a live update, party shoutout, or check-in..."
          maxLength={280}
          className="flex-1 px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-sm text-[#0B2523] placeholder:text-[#7A8C89] focus:outline-2 focus:outline-[#0F766E]"
        />
        <button
          type="submit"
          disabled={!newPostText.trim()}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold transition-colors disabled:opacity-45 cursor-pointer shrink-0"
        >
          <Send className="w-3.5 h-3.5" />
          Post Live
        </button>
      </form>

      {/* Rolling Posts List */}
      <div className="space-y-4">
        {visiblePosts.map((post) => {
          const isThisSongPlaying =
            Boolean(post.track) &&
            activeTrackId === post.track?.id &&
            isTrackPlaying;
          const isThisVideoPlaying = playingVideoId === post.id;
          const isYtPlaying = activeYoutubePostId === post.id;
          const sharedTargetId = post.youtubeId
            ? `yt-${post.youtubeId}`
            : post.video
              ? `reel-${post.video.id}`
              : post.track
                ? `track-${post.track.id}`
                : `post-${post.id}`;

          return (
            <article
              key={post.id}
              className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden shadow-[0_4px_18px_-8px_rgba(11,37,35,0.08)]"
            >
              {/* Post Header */}
              <div className="p-4 sm:px-5 sm:pt-5 sm:pb-3 flex items-start justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${post.avatarAccent} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                  >
                    {post.avatarInitials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 flex-wrap">
                      <span className="text-sm font-semibold text-[#0B2523] truncate">
                        {post.author}
                      </span>
                      {post.verified && (
                        <BadgeCheck className="w-4 h-4 text-[#0F766E] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#526562] truncate">
                      {post.location} · {formatPostAge(post.createdAtMs, nowMs)}
                    </p>
                  </div>
                </div>

                <span
                  className={`px-2.5 py-1 rounded-md text-[11px] font-bold shrink-0 ${
                    post.isOfficial || post.categoryTag === 'official'
                      ? 'bg-amber-100 text-amber-950 border border-amber-300 shadow-xs'
                      : 'bg-[#FAF7F0] text-[#0F766E] border border-[#E3DAC9]'
                  }`}
                >
                  {post.isOfficial || post.categoryTag === 'official'
                    ? '⭐ Official'
                    : post.youtubeId
                      ? 'Live Video'
                      : post.kind === 'video'
                        ? 'Video Reel'
                        : post.kind === 'song'
                          ? 'Trending Song'
                          : post.kind === 'announcement'
                            ? 'Official Update'
                            : 'Live Check-in'}
                </span>
              </div>

              {/* Post Copy */}
              <p className="px-4 sm:px-5 pb-3 text-sm text-[#1F3532] leading-relaxed">
                {post.message}
              </p>

              {/* Inline Playable YouTube Live Fetch Attachment */}
              {post.youtubeId && (
                <div className="relative aspect-[16/9] bg-[#071A18] overflow-hidden">
                  {isYtPlaying ? (
                    <iframe
                      src={`https://www.youtube.com/embed/${post.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                      title={post.message}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      allowFullScreen
                      className="w-full h-full border-0"
                    />
                  ) : (
                    <button
                      type="button"
                      onClick={() => setActiveYoutubePostId(post.id)}
                      className="relative w-full h-full block cursor-pointer group"
                    >
                      <HighResYtImage
                        src={post.posterUrl || ''}
                        alt={post.author}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                        <span className="w-14 h-14 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-xl border-2 border-white/80">
                          <Play className="w-6 h-6 ml-0.5 fill-white" />
                        </span>
                      </span>
                    </button>
                  )}
                </div>
              )}

              {/* Inline MP4 Video Attachment */}
              {!post.youtubeId && post.video && !failedMedia[post.id] && (
                <div className="relative aspect-[16/9] bg-[#071A18]">
                  <video
                    ref={(el) => {
                      videoRefs.current[post.id] = el;
                    }}
                    src={post.video.videoUrl}
                    poster={post.video.posterUrl}
                    muted={false}
                    loop
                    playsInline
                    preload="metadata"
                    onPlay={() => setPlayingVideoId(post.id)}
                    onPause={() => {
                      if (playingVideoId === post.id) setPlayingVideoId(null);
                    }}
                    onError={() =>
                      setFailedMedia((prev) => ({ ...prev, [post.id]: true }))
                    }
                    onClick={() => handleInlineVideoToggle(post.id)}
                    className="w-full h-full object-cover cursor-pointer"
                  />
                  {!isThisVideoPlaying && (
                    <button
                      type="button"
                      onClick={() => handleInlineVideoToggle(post.id)}
                      aria-label={`Play ${post.video.title}`}
                      className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
                    >
                      <span className="w-14 h-14 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-xl border-2 border-white/80">
                        <Play className="w-6 h-6 ml-0.5 fill-white" />
                      </span>
                    </button>
                  )}
                </div>
              )}

              {/* Fallback Photo or Check-in Photo */}
              {!post.youtubeId && (post.imageUrl || (post.video && failedMedia[post.id])) && (
                <div className="bg-[#071A18] overflow-hidden flex items-center justify-center">
                  <HighResYtImage
                    src={post.video?.posterUrl || post.imageUrl || ''}
                    alt={post.author}
                    referrerPolicy="no-referrer"
                    className="w-full max-h-[540px] object-contain"
                  />
                </div>
              )}

              {/* Trending Song Card Attachment */}
              {post.track && (
                <div className="mx-4 sm:mx-5 mb-3 p-3.5 rounded-xl bg-gradient-to-r from-[#071A18] to-[#0F3530] text-white flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-11 h-11 rounded-xl bg-[#D97706]/20 border border-[#F59E0B]/40 flex items-center justify-center shrink-0 text-[#F59E0B]">
                      <Disc3
                        className={`w-5 h-5 ${isThisSongPlaying ? 'animate-spin' : ''}`}
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-white truncate">
                        {post.track.artist} — {post.track.title}
                      </p>
                      <p className="text-xs text-[#9AC0BA] truncate">
                        {post.track.genre} · {post.track.bpm} BPM · +$0.05 USDC
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onPlayTrack(post.track!)}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold cursor-pointer shrink-0"
                  >
                    {isThisSongPlaying ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        Pause
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-white" />
                        Play
                      </>
                    )}
                  </button>
                </div>
              )}

              {/* Full Facebook-Style Reaction / Comment / Reply / Share / Save Bar */}
              <div className="px-4 sm:px-5 pb-3 pt-1">
                <SocialActionBar
                  targetId={sharedTargetId}
                  shareTitle={post.video?.title || post.track?.title || post.author}
                  baseLikes={post.likes}
                  baseShares={post.shares}
                  authorName={userDisplayName}
                  seedComments={post.comments.map((c) => ({
                    ...c,
                    likes: 2,
                    replies: [],
                  }))}
                  onToast={onToast}
                />
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
