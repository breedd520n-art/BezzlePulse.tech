import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  Activity,
  AlertTriangle,
  Calendar,
  ExternalLink,
  Film,
  Flame,
  Globe,
  Heart,
  MessageCircle,
  Music2,
  Newspaper,
  Play,
  Radio,
  RefreshCw,
  Search,
  Tv,
  Wallet,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import type { WalletConnection } from '../types';
import { formatShortAddress } from '../utils/web3';

export type WhnCategory = 'all' | 'news' | 'accident' | 'event' | 'upcoming' | 'diaspora';
export type SmartFeedCategory = 'all' | 'music' | 'movie' | 'tv' | 'radio';

interface WhnFeedItem {
  id: string;
  title: string;
  summary: string;
  source: string;
  category: string;
  whnCat: Exclude<WhnCategory, 'all'>;
  externalUrl: string;
  imageUrl: string;
  publishedAtMs: number;
  publishedAtLabel: string;
}

interface SmartFeedPost {
  id: string;
  cat: Exclude<SmartFeedCategory, 'all'>;
  categoryLabel: string;
  user: string;
  title: string;
  isrc: string;
  yt: string;
}

interface WhatsHappeningRightNowHubProps {
  bpPoints: number;
  wallet: WalletConnection | null;
  onAwardPoints: (ptsDelta: number, bpDelta: number, label: string) => void;
  onOpenWallet: () => void;
  onJumpToOgRadio: () => void;
  onOpenChatCall: () => void;
  onTriggerGlobalBlast: () => void;
  onOpenGrowthPullIn?: () => void;
  onToast: (msg: string) => void;
}

const SMART_FEED_POSTS: SmartFeedPost[] = [
  {
    id: 'st-feed-music-1',
    cat: 'music',
    categoryLabel: 'Music',
    user: 'Bezzle Bezzle Ent.',
    title: 'Dancehall / Reggae Mix — Live Inside',
    isrc: 'JM-BZ-2024-001',
    yt: 'jfKfPfyJRdk',
  },
  {
    id: 'st-feed-radio-1',
    cat: 'radio',
    categoryLabel: 'BezzlePulse Radio',
    user: 'BezzlePulse',
    title: 'BezzlePulse Radio — 24/7 Live',
    isrc: 'JM-BZ-BP-001',
    yt: '5yx6BWlEVcY',
  },
  {
    id: 'st-feed-movie-1',
    cat: 'movie',
    categoryLabel: 'Movie',
    user: "Orize'n Global Movies",
    title: 'Classic Feature — Watch Inside (4K HDR)',
    isrc: 'JM-BZ-MOV-001',
    yt: 'LXb3EKWsInQ',
  },
  {
    id: 'st-feed-tv-1',
    cat: 'tv',
    categoryLabel: 'TV Live',
    user: 'BezzlePulse TV',
    title: 'TV Feed — Big Buck Bunny 60fps 4K Cinema',
    isrc: 'JM-BZ-TV-001',
    yt: 'aqz-KE-bpKQ',
  },
  {
    id: 'st-feed-music-2',
    cat: 'music',
    categoryLabel: 'Music Video',
    user: 'Fresh Air',
    title: 'Ambient Island & Meditation Session',
    isrc: 'JM-BZ-2024-003',
    yt: 'eKFTSSKCzWA',
  },
];

const FEED_TABS: Array<{ id: SmartFeedCategory; label: string }> = [
  { id: 'all', label: 'For You' },
  { id: 'music', label: 'Music' },
  { id: 'movie', label: 'Movies' },
  { id: 'tv', label: 'TV' },
  { id: 'radio', label: 'Radio' },
];

const WHN_TABS: Array<{ id: WhnCategory; label: string }> = [
  { id: 'all', label: 'All Live' },
  { id: 'news', label: 'News' },
  { id: 'accident', label: 'Alerts & Accidents' },
  { id: 'event', label: 'Events' },
  { id: 'upcoming', label: 'Upcoming' },
  { id: 'diaspora', label: 'Diaspora' },
];

const WHN_FALLBACK_ITEMS: WhnFeedItem[] = [
  {
    id: 'whn-fallback-orizen',
    title: 'Live Jamaica & Diaspora Wire — Orize’n Global',
    summary:
      'Real-time headlines across Jamaica Gleaner, Jamaica Observer, Loop Jamaica, and BBC Caribbean synced straight inside BezzlePulse.',
    source: "Orize'n Global Live Desk",
    category: 'Jamaica & Diaspora',
    whnCat: 'news',
    externalUrl: 'https://jamaica-gleaner.com',
    imageUrl: '',
    publishedAtMs: Date.now(),
    publishedAtLabel: 'Live Now',
  },
];

const GOAL_PTS = 10_000;
const ECG_BAR_COUNT = 28;

export function WhatsHappeningRightNowHub({
  bpPoints,
  wallet,
  onAwardPoints,
  onOpenWallet,
  onJumpToOgRadio,
  onOpenChatCall,
  onTriggerGlobalBlast,
  onOpenGrowthPullIn,
  onToast,
}: WhatsHappeningRightNowHubProps) {
  const [feedCat, setFeedCat] = useState<SmartFeedCategory>('all');
  const [loadedEmbeds, setLoadedEmbeds] = useState<Record<string, boolean>>({});
  const [likedPostIds, setLikedPostIds] = useState<Record<string, boolean>>({});
  const [localPts, setLocalPts] = useState<number>(0);

  const [bpm, setBpm] = useState<number>(98);
  const [ecgHeights, setEcgHeights] = useState<number[]>(() =>
    Array.from({ length: ECG_BAR_COUNT }, (_, i) =>
      Math.round(12 + Math.abs(Math.sin(i * 0.65)) * 34),
    ),
  );

  const [whnItems, setWhnItems] = useState<WhnFeedItem[]>([]);
  const [whnCat, setWhnCat] = useState<WhnCategory>('all');
  const [whnSearch, setWhnSearch] = useState('');
  const [whnLoading, setWhnLoading] = useState<boolean>(true);
  const [whnError, setWhnError] = useState<string | null>(null);
  const [lastFetchedLabel, setLastFetchedLabel] = useState<string>('Syncing...');
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [earnedNewsIds, setEarnedNewsIds] = useState<Record<string, boolean>>({});

  const lastScrollTriggerY = useRef(0);

  // Sync display total with real app BP + session interactions
  const combinedPts = bpPoints + localPts;
  const goalPct = Math.min(100, Math.round((combinedPts / GOAL_PTS) * 100));

  // Animate ECG waveform & live BPM
  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      const now = Date.now();
      setEcgHeights(
        Array.from({ length: ECG_BAR_COUNT }, (_, i) =>
          Math.round(6 + Math.abs(Math.sin(now / 220 + i * 0.65)) * 42),
        ),
      );
      setBpm(92 + Math.floor(Math.random() * 18));
    }, 700);

    return () => window.clearInterval(timer);
  }, []);

  const fetchLiveWhn = useCallback(async (force = false) => {
    setWhnLoading(true);
    setWhnError(null);
    try {
      const url = force ? '/api/realtime/whn?force=1' : '/api/realtime/whn';
      const res = await fetch(url, { cache: 'no-store' });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const data = (await res.json()) as {
        ok?: boolean;
        fetchedAtIso?: string;
        items?: WhnFeedItem[];
      };
      const items =
        Array.isArray(data.items) && data.items.length > 0
          ? data.items
          : WHN_FALLBACK_ITEMS;
      setWhnItems(items);
      const stamp = data.fetchedAtIso ? new Date(data.fetchedAtIso) : new Date();
      setLastFetchedLabel(stamp.toLocaleTimeString());
    } catch {
      setWhnError('Live feed is temporarily busy — showing latest available updates.');
      setWhnItems((prev) => (prev.length > 0 ? prev : WHN_FALLBACK_ITEMS));
      setLastFetchedLabel(new Date().toLocaleTimeString());
    } finally {
      setWhnLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchLiveWhn(false);
    const interval = window.setInterval(() => {
      void fetchLiveWhn(false);
    }, 5 * 60 * 1000);
    return () => window.clearInterval(interval);
  }, [fetchLiveWhn]);

  // Subtle passive scroll milestone reward when browsing feed
  useEffect(() => {
    const onScroll = () => {
      if (Math.abs(window.scrollY - lastScrollTriggerY.current) > 1200) {
        lastScrollTriggerY.current = window.scrollY;
        setLocalPts((p) => p + 2);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const filteredFeedPosts = useMemo(
    () =>
      feedCat === 'all'
        ? SMART_FEED_POSTS
        : SMART_FEED_POSTS.filter((p) => p.cat === feedCat),
    [feedCat],
  );

  const filteredWhnItems = useMemo(() => {
    const q = whnSearch.trim().toLowerCase();
    return whnItems
      .filter((item) => {
        const matchesCat = whnCat === 'all' || item.whnCat === whnCat;
        const matchesSearch =
          !q ||
          item.title.toLowerCase().includes(q) ||
          item.summary.toLowerCase().includes(q) ||
          item.source.toLowerCase().includes(q);
        return matchesCat && matchesSearch;
      })
      .slice(0, 24);
  }, [whnItems, whnCat, whnSearch]);

  const pulseMetrics = useMemo(() => {
    const alertsCount = whnItems.filter((i) => i.whnCat === 'accident').length;
    const eventsCount = whnItems.filter(
      (i) => i.whnCat === 'event' || i.whnCat === 'upcoming',
    ).length;
    return {
      total: whnItems.length,
      alerts: alertsCount,
      events: eventsCount,
    };
  }, [whnItems]);

  const handleEarnPulse = (ptsDelta: number, bpDelta: number, reason: string) => {
    setLocalPts((prev) => prev + ptsDelta);
    onAwardPoints(ptsDelta, bpDelta, reason);
  };

  const handlePlayAndEarn = (post: SmartFeedPost) => {
    setLoadedEmbeds((prev) => ({ ...prev, [post.id]: true }));
    handleEarnPulse(10, 5, `SmartTracker v8 Play: ${post.title}`);
  };

  const renderCategoryIcon = (cat: SmartFeedPost['cat']) => {
    switch (cat) {
      case 'music':
        return <Music2 className="w-4 h-4 text-[#f5c542]" />;
      case 'radio':
        return <Radio className="w-4 h-4 text-[#ff2d55]" />;
      case 'movie':
        return <Film className="w-4 h-4 text-emerald-400" />;
      case 'tv':
        return <Tv className="w-4 h-4 text-amber-300" />;
    }
  };

  return (
    <section
      id="smarttracker-bezzlepulse-live"
      aria-labelledby="smarttracker-whn-title"
      className="relative rounded-3xl border border-[#f5c542]/45 bg-[#070707] text-white p-4 sm:p-6 lg:p-8 shadow-[0_24px_70px_-22px_rgba(255,45,85,0.28)] space-y-6 scroll-mt-24"
    >
      {/* Top Bar: Identity + Live Telemetry + Quick Navigation */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-white/12">
        <div className="space-y-1 min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold tracking-[0.16em] uppercase text-[#f5c542]">
            <span>SmartTracker v8</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>BezzlePulse</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Orize&apos;n Global</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="inline-flex items-center gap-1.5 text-[#ff2d55]">
              <span className="w-2 h-2 rounded-full bg-[#ff2d55] animate-pulse" />
              Live
            </span>
          </div>
          <h2
            id="smarttracker-whn-title"
            className="font-display text-2xl sm:text-3xl font-black tracking-tight text-white [text-wrap:balance]"
          >
            What&apos;s Happening Right Now · Diaspora Pulse &amp; Live Media
          </h2>
        </div>

        <nav
          aria-label="SmartTracker v8 Sections"
          className="flex flex-wrap items-center gap-1.5 p-1 rounded-2xl bg-[#111] border border-white/12"
        >
          {FEED_TABS.map((t) => {
            const active = feedCat === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => setFeedCat(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#f5c542] text-black'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {t.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('bezzlePulse')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold text-[#ff2d55] hover:bg-[#ff2d55]/15 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            BezzlePulse
          </button>
          <button
            type="button"
            onClick={() =>
              document
                .getElementById('whatsHappeningNow')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' })
            }
            className="px-3 py-1.5 rounded-xl text-xs font-extrabold text-emerald-300 hover:bg-emerald-500/15 whitespace-nowrap shrink-0 transition-colors cursor-pointer"
          >
            Right Now
          </button>
        </nav>
      </div>

      {/* Top Grid: Watch-Listen-Trade-Earn Card + BezzlePulse Heartbeat */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        {/* Watch · Listen · Trade · Earn Goal Card */}
        <div className="lg:col-span-5 rounded-2xl bg-[#111] border border-[#f5c542]/60 p-5 flex flex-col justify-between gap-4">
          <div className="space-y-3">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-[#f5c542]">
              Watch · Listen · Trade · Earn — Inside The App
            </p>
            <div className="flex items-baseline gap-2.5 tabular-nums">
              <span className="text-3xl sm:text-4xl font-black text-white">
                {combinedPts.toLocaleString()} PTS
              </span>
              <span className="text-sm font-bold text-[#ff2d55]">
                · {bpPoints.toLocaleString()} BP
              </span>
            </div>

            <p className="text-xs text-white/75 leading-relaxed">
              Wallet:{' '}
              <strong className="text-white">
                {wallet ? formatShortAddress(wallet.address) : 'Not Connected'}
              </strong>{' '}
              · ID: <span className="font-mono text-[#f5c542]">ST-V8-001</span> · Web3
              Royalty: <strong className="text-[#1db954]">ON</strong>
            </p>

            <div className="space-y-1.5 pt-1">
              <div className="w-full h-3 rounded-full bg-[#222] overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#f5c542] to-[#1db954] transition-all duration-300"
                  style={{ width: `${goalPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-white/70 tabular-nums">
                <span>Goal: {GOAL_PTS.toLocaleString()} PTS</span>
                <span className="font-bold text-[#f5c542]">{goalPct}%</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              onOpenWallet();
              onToast('Opening Web3 Wallet & Royalty Connection...');
            }}
            className="w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-[#f5c542] hover:brightness-105 text-black text-xs sm:text-sm font-black transition-all cursor-pointer"
          >
            <Wallet className="w-4 h-4 shrink-0" />
            <span>
              {wallet ? 'Manage Connected Web3 Wallet' : 'Connect Wallet — Get Paid Web3'}
            </span>
          </button>
        </div>

        {/* BEZZLEPULSE — Live Pulse of the Diaspora */}
        <div
          id="bezzlePulse"
          className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#1a0010] via-[#12070d] to-[#111] border border-[#ff2d55]/70 p-5 flex flex-col justify-between gap-4 scroll-mt-24"
        >
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <h3 className="text-sm sm:text-base font-black text-[#ff2d55] uppercase tracking-wider flex items-center gap-2">
                <Heart className="w-4 h-4 fill-[#ff2d55] motion-safe:animate-pulse" />
                <span>BezzlePulse · Live Pulse of the Diaspora</span>
              </h3>
              <p className="text-xs text-white/75">
                The heartbeat of Jamaica &amp; Diaspora right now — music, events, news, streets, and culture pulsing live.
              </p>
            </div>
            <div className="text-right tabular-nums shrink-0">
              <p className="text-2xl sm:text-3xl font-black text-white leading-none">
                {bpm} BPM
              </p>
              <p className="text-[11px] font-semibold text-amber-300 mt-0.5">
                Pulse Hot · Diaspora Active
              </p>
            </div>
          </div>

          {/* Real-Time ECG Waveform */}
          <div
            aria-hidden="true"
            className="flex items-end gap-1 h-12 px-2 py-1 rounded-xl bg-black/50 border border-white/10"
          >
            {ecgHeights.map((h, idx) => (
              <div
                key={idx}
                className="flex-1 rounded-t bg-gradient-to-t from-[#ff2d55] to-[#f5c542] transition-all duration-300"
                style={{ height: `${h}px` }}
              />
            ))}
          </div>

          {/* Live Counters Fed From Real RSS Feed */}
          <div className="grid grid-cols-3 gap-2.5 text-center tabular-nums">
            <div className="rounded-xl bg-black/70 border border-[#ff2d55]/50 p-2.5">
              <p className="text-xl font-black text-[#ff2d55]">{pulseMetrics.total}</p>
              <p className="text-[11px] text-white/75">Live Posts</p>
            </div>
            <div className="rounded-xl bg-black/70 border border-[#ff2d55]/50 p-2.5">
              <p className="text-xl font-black text-amber-400">{pulseMetrics.alerts}</p>
              <p className="text-[11px] text-white/75">Alerts</p>
            </div>
            <div className="rounded-xl bg-black/70 border border-[#ff2d55]/50 p-2.5">
              <p className="text-xl font-black text-[#1db954]">{pulseMetrics.events}</p>
              <p className="text-[11px] text-white/75">Events</p>
            </div>
          </div>

          {/* Clean Unboxed Trending Line + Actions */}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-white/80">
            <span className="text-[#f5c542] font-bold">#Orize&apos;nGlobal</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span className="text-[#ff2d55] font-bold">#BezzlePulse</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>#WhatsHappeningRightNow</span>
            <span aria-hidden="true" className="text-white/30">·</span>
            <span>Dancehall / Reggae Hot</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() =>
                handleEarnPulse(10, 10, 'BezzlePulse Diaspora Heartbeat')
              }
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff2d55] hover:brightness-110 text-white text-xs font-black transition-all cursor-pointer"
            >
              <Activity className="w-4 h-4" />
              <span>Tap The Pulse +10 BP · Earn</span>
            </button>
            <button
              type="button"
              onClick={() => {
                onJumpToOgRadio();
                onToast('Tuning into BezzlePulse / OG Radio Live inside the app!');
              }}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1db954] hover:brightness-110 text-black text-xs font-black transition-all cursor-pointer"
            >
              <Radio className="w-4 h-4" />
              <span>BezzlePulse Radio Live</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Media Feed (Music, Radio, Movies, TV) */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-black text-white">
            SmartTracker v8 Live Entertainment Feed
          </h3>
          <span className="text-xs text-white/65 tabular-nums">
            Showing {filteredFeedPosts.length} channels · Smart TV click-to-load
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredFeedPosts.map((post) => {
            const isLoaded = Boolean(loadedEmbeds[post.id]);
            const isLiked = Boolean(likedPostIds[post.id]);

            return (
              <article
                key={post.id}
                tabIndex={0}
                className="rounded-2xl bg-[#111] border border-white/15 overflow-hidden flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#f5c542]"
              >
                <div>
                  <div className="flex items-center gap-3 px-4 py-3 border-b border-white/10">
                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#f5c542] to-[#ff2d55] text-black font-black text-sm flex items-center justify-center shrink-0">
                      {post.user[0]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-extrabold text-white truncate">
                        {post.user}
                      </p>
                      <p className="text-[11px] text-white/60 truncate">
                        ISRC: {post.isrc} · Royalty ON · {post.categoryLabel}
                      </p>
                    </div>
                    {renderCategoryIcon(post.cat)}
                  </div>

                  {/* Click-to-Load Smart TV Safe Embed */}
                  <div className="relative aspect-video bg-black">
                    {isLoaded ? (
                      <iframe
                        src={`https://www.youtube-nocookie.com/embed/${post.yt}?autoplay=1&rel=0`}
                        title={post.title}
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full border-0"
                      />
                    ) : (
                      <button
                        type="button"
                        onClick={() => handlePlayAndEarn(post)}
                        aria-label={`Play ${post.title} and earn rewards`}
                        className="relative w-full h-full group cursor-pointer block"
                      >
                        <HighResYtImage
                          src={`https://i.ytimg.com/vi/${post.yt}/hqdefault.jpg`}
                          alt={post.title}
                          className="w-full h-full object-cover opacity-85 group-hover:opacity-100 transition-opacity"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent flex items-center justify-center">
                          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#f5c542] text-black text-xs font-black shadow-lg group-hover:scale-105 transition-transform">
                            <Play className="w-3.5 h-3.5 fill-black" />
                            <span>Load Player · +10 PTS</span>
                          </span>
                        </div>
                      </button>
                    )}
                  </div>
                </div>

                <div className="p-4 space-y-3">
                  <h4 className="text-sm font-bold text-white leading-snug">
                    {post.title}
                  </h4>

                  <div className="grid grid-cols-3 gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (!isLiked) {
                          setLikedPostIds((prev) => ({ ...prev, [post.id]: true }));
                          handleEarnPulse(2, 2, `Liked ${post.title}`);
                        }
                      }}
                      className={`py-2 px-2 rounded-xl text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap ${
                        isLiked
                          ? 'bg-emerald-500 text-black'
                          : 'bg-white text-black hover:bg-neutral-200'
                      }`}
                    >
                      {isLiked ? 'Liked +2' : 'Like'}
                    </button>

                    <button
                      type="button"
                      onClick={() => handlePlayAndEarn(post)}
                      className="py-2 px-2 rounded-xl bg-[#f5c542] hover:brightness-105 text-black text-xs font-black transition-all cursor-pointer whitespace-nowrap"
                    >
                      Play &amp; Earn
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleEarnPulse(10, 10, `Pulsed ${post.title}`)
                      }
                      className="py-2 px-2 rounded-xl bg-[#ff2d55] hover:brightness-110 text-white text-xs font-black transition-all cursor-pointer whitespace-nowrap"
                    >
                      Pulse
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* WHAT'S HAPPENING RIGHT NOW — Live Server RSS News, Accidents, Events, Upcoming & Diaspora */}
      <div
        id="whatsHappeningNow"
        className="rounded-2xl bg-[#0b0b0b] border border-[#ff2d55]/65 p-4 sm:p-6 space-y-4 scroll-mt-24"
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="space-y-1">
            <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
              What&apos;s Happening{' '}
              <span className="text-[#ff2d55]">Right Now</span>
            </h3>
            <p className="text-xs text-white/70">
              Jamaica · Diaspora · Live Fetch · Events · News · Last fetched:{' '}
              <strong className="text-[#f5c542] tabular-nums">
                {lastFetchedLabel}
              </strong>{' '}
              · <span className="tabular-nums">{whnItems.length} posts</span>
            </p>
          </div>

          <button
            type="button"
            onClick={() => {
              void fetchLiveWhn(true);
              onToast('Refreshing live Jamaica & Diaspora RSS wire...');
            }}
            disabled={whnLoading}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff2d55] hover:brightness-110 disabled:opacity-60 text-white text-xs font-black transition-all cursor-pointer whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${whnLoading ? 'animate-spin' : ''}`} />
            <span>{whnLoading ? 'Fetching Live...' : 'Fetch Live Again'}</span>
          </button>
        </div>

        {/* Category Filter Bar & Search Input */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div
            role="tablist"
            aria-label="What's Happening Right Now Categories"
            className="flex flex-wrap items-center gap-1.5"
          >
            {WHN_TABS.map((tab) => {
              const active = whnCat === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setWhnCat(tab.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-extrabold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#ff2d55] text-white'
                      : 'bg-[#151515] text-white/80 border border-white/15 hover:border-[#ff2d55]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative flex-1 min-w-0">
            <Search className="w-4 h-4 text-neutral-500 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={whnSearch}
              onChange={(e) => setWhnSearch(e.target.value)}
              placeholder="Search what's happening..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-white text-black text-xs sm:text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
            />
          </div>
        </div>

        {whnError && (
          <p className="text-xs text-amber-300 flex items-center gap-1.5">
            <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
            <span>{whnError}</span>
          </p>
        )}

        {/* Live News / Alerts / Events Grid */}
        {whnLoading && whnItems.length === 0 ? (
          <div className="py-10 text-center text-xs text-white/70">
            Fetching live Jamaica &amp; Diaspora feed...
          </div>
        ) : filteredWhnItems.length === 0 ? (
          <div className="py-8 text-center text-xs text-white/70">
            No live stories match this filter right now. Try switching to &ldquo;All Live&rdquo; or clearing your search.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
            {filteredWhnItems.map((item) => {
              const imgBroken = Boolean(failedImages[item.id]) || !item.imageUrl;
              const isEarned = Boolean(earnedNewsIds[item.id]);

              return (
                <article
                  key={item.id}
                  tabIndex={0}
                  className="rounded-2xl bg-[#111] border border-white/15 overflow-hidden flex flex-col justify-between focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
                >
                  <div>
                    <div className="h-40 w-full bg-[#181818] overflow-hidden border-b border-white/10">
                      {!imgBroken ? (
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#1b0b12] to-[#111] p-4 text-center">
                          {item.whnCat === 'accident' ? (
                            <AlertTriangle className="w-7 h-7 text-amber-400 mb-1" />
                          ) : item.whnCat === 'event' || item.whnCat === 'upcoming' ? (
                            <Calendar className="w-7 h-7 text-emerald-400 mb-1" />
                          ) : item.whnCat === 'diaspora' ? (
                            <Globe className="w-7 h-7 text-[#f5c542] mb-1" />
                          ) : (
                            <Newspaper className="w-7 h-7 text-[#ff2d55] mb-1" />
                          )}
                          <span className="text-[11px] font-bold text-white/75">
                            {item.source}
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="p-4 space-y-2">
                      <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                        <span className="font-black uppercase text-[#ff2d55]">
                          {item.whnCat}
                        </span>
                        <span aria-hidden="true" className="text-white/30">·</span>
                        <span className="text-white/75 truncate">{item.source}</span>
                        <span aria-hidden="true" className="text-white/30">·</span>
                        <span className="text-white/55">{item.publishedAtLabel}</span>
                      </div>

                      <h4 className="text-sm font-extrabold text-white leading-snug line-clamp-2">
                        {item.title}
                      </h4>
                      <p className="text-xs text-white/70 leading-relaxed line-clamp-3">
                        {item.summary}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 pb-4 grid grid-cols-3 gap-2">
                    <a
                      href={item.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-1 py-2 px-2 rounded-xl bg-white hover:bg-neutral-200 text-black text-xs font-extrabold transition-colors whitespace-nowrap"
                    >
                      <span>View Live</span>
                      <ExternalLink className="w-3 h-3 shrink-0" />
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        if (!isEarned) {
                          setEarnedNewsIds((prev) => ({ ...prev, [item.id]: true }));
                          handleEarnPulse(10, 5, `Read Live Story: ${item.title}`);
                        }
                      }}
                      className={`py-2 px-2 rounded-xl text-xs font-black transition-colors cursor-pointer whitespace-nowrap ${
                        isEarned
                          ? 'bg-emerald-500 text-black'
                          : 'bg-[#f5c542] hover:brightness-105 text-black'
                      }`}
                    >
                      {isEarned ? 'Earned +10' : 'Earn +10'}
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        handleEarnPulse(10, 10, `Pulsed News: ${item.title}`)
                      }
                      className="py-2 px-2 rounded-xl bg-[#ff2d55] hover:brightness-110 text-white text-xs font-black transition-all cursor-pointer whitespace-nowrap"
                    >
                      Pulse
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      {/* Credits & Bottom Command Actions */}
      <div className="rounded-2xl bg-black border border-[#f5c542]/50 p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="space-y-1 text-center lg:text-left">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#f5c542]">
            Official Credits · Bishmeezy Bezzle Bezzle
          </p>
          <p className="text-xs text-white/80">
            Bezzle Bezzle Ent. · SmartTracker v8 · BezzlePulse · Orize&apos;n Global ·
            What&apos;s Happening Right Now · Entertainment Inside · Web3 Royalty
          </p>
          <p className="text-[11px] text-white/55">
            &copy; 2026 Bishmeezy Bezzle Bezzle — All Rights Reserved
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenChatCall}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#111] hover:bg-white/10 text-white border border-[#f5c542] text-xs font-black transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageCircle className="w-3.5 h-3.5 text-[#f5c542]" />
            <span>Chat &amp; Call</span>
          </button>

          <button
            type="button"
            onClick={() => {
              document
                .getElementById('bezzlePulse')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              handleEarnPulse(10, 10, 'BezzlePulse Jump');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#ff2d55] hover:brightness-110 text-white text-xs font-black transition-all cursor-pointer whitespace-nowrap"
          >
            <Flame className="w-3.5 h-3.5" />
            <span>BezzlePulse</span>
          </button>

          <button
            type="button"
            onClick={() => {
              onTriggerGlobalBlast();
              onToast('Blasting SmartTracker v8 & What’s Happening Right Now worldwide!');
            }}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f5c542] hover:brightness-105 text-black text-xs font-black transition-all cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5 fill-black" />
            <span>Blast</span>
          </button>

          {onOpenGrowthPullIn && (
            <button
              type="button"
              onClick={onOpenGrowthPullIn}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1db954] hover:brightness-110 text-black text-xs font-black transition-all cursor-pointer whitespace-nowrap"
            >
              <span>Push Alerts &amp; Invite</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
