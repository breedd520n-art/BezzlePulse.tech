import { useEffect, useMemo, useRef, useState } from 'react';
import {
  BadgeCheck,
  Bell,
  BellRing,
  Check,
  Coins,
  ExternalLink,
  Film,
  HeartHandshake,
  History,
  Maximize2,
  Minimize2,
  Play,
  Search,
  Tv,
  Upload,
  Wallet,
} from 'lucide-react';
import type { LiveScene } from '../types';
import {
  TV_CATALOG,
  TV_CATEGORIES,
  type TvCategory,
  type TvVideoItem,
} from '../data/tvCatalog';
import type { VideoReelItem } from '../data/videoReels';
import { SocialActionBar } from './SocialActionBar';
import { VideoReelsSection } from './VideoReelsSection';

interface BezzleTvHubProps {
  userVideoScenes: LiveScene[];
  rewardBalanceUsd: number;
  userDisplayName: string;
  initialCategory?: TvCategory;
  initialVideoId?: string;
  claimedReelIds: string[];
  onClaimReelReward: (reel: VideoReelItem) => void;
  onWatchReward: (video: TvVideoItem) => void;
  onSubscribeChannel: (channelId: string, channelName: string) => void;
  onTipCreator: (video: TvVideoItem, amountUsd: number) => void;
  onOpenUploader: () => void;
  onGoToPayouts: () => void;
  onToast: (msg: string) => void;
}

const SUBS_KEY = 'bezzlepulse_tv_subs_v1';
const HISTORY_KEY = 'bezzlepulse_tv_history_v1';
const REWARDED_KEY = 'bezzlepulse_tv_rewarded_v1';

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

type LibraryView = 'browse' | 'history' | 'subscribed';

export function BezzleTvHub({
  userVideoScenes,
  rewardBalanceUsd,
  userDisplayName,
  initialCategory = 'all',
  initialVideoId,
  claimedReelIds,
  onClaimReelReward,
  onWatchReward,
  onSubscribeChannel,
  onTipCreator,
  onOpenUploader,
  onGoToPayouts,
  onToast,
}: BezzleTvHubProps) {
  const [category, setCategory] = useState<TvCategory>(initialCategory);
  const [libraryView, setLibraryView] = useState<LibraryView>('browse');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideoId, setActiveVideoId] = useState<string>(
    initialVideoId || TV_CATALOG[0].id,
  );
  const [theaterMode, setTheaterMode] = useState(false);
  const [autoplayNext, setAutoplayNext] = useState(true);
  const [descExpanded, setDescExpanded] = useState(false);
  const [tipOpen, setTipOpen] = useState(false);
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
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
  const playerRef = useRef<HTMLVideoElement | null>(null);
  const watchAnchorRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCategory(initialCategory);
    setLibraryView('browse');
  }, [initialCategory]);

  useEffect(() => {
    if (initialVideoId) {
      setActiveVideoId(initialVideoId);
    }
  }, [initialVideoId]);

  const allVideos = useMemo<TvVideoItem[]>(() => {
    const uploads: TvVideoItem[] = userVideoScenes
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
      }));
    return [...uploads, ...TV_CATALOG];
  }, [userVideoScenes]);

  const filteredVideos = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allVideos.filter((v) => {
      if (libraryView === 'history' && !watchHistory.includes(v.id)) return false;
      if (libraryView === 'subscribed' && !subscribedChannels.includes(v.channelId)) {
        return false;
      }
      if (libraryView === 'browse' && category !== 'all' && v.category !== category) {
        return false;
      }
      if (!q) return true;
      return (
        v.title.toLowerCase().includes(q) ||
        v.channelName.toLowerCase().includes(q) ||
        v.description.toLowerCase().includes(q) ||
        v.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [allVideos, category, libraryView, searchQuery, subscribedChannels, watchHistory]);

  const activeVideo =
    allVideos.find((v) => v.id === activeVideoId) || filteredVideos[0] || allVideos[0];

  const upNextVideos = useMemo(
    () =>
      (filteredVideos.length > 1 ? filteredVideos : allVideos).filter(
        (v) => v.id !== activeVideo?.id,
      ),
    [allVideos, filteredVideos, activeVideo?.id],
  );

  const isSubscribed = activeVideo
    ? subscribedChannels.includes(activeVideo.channelId)
    : false;
  const isRewarded = activeVideo ? rewardedIds.includes(activeVideo.id) : false;

  const markWatchedAndReward = (video: TvVideoItem) => {
    setWatchHistory((prev) => {
      const next = [video.id, ...prev.filter((id) => id !== video.id)].slice(0, 30);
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

  const handleSelectVideo = (video: TvVideoItem) => {
    setActiveVideoId(video.id);
    setDescExpanded(false);
    setTipOpen(false);
    markWatchedAndReward(video);
    watchAnchorRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.setTimeout(() => {
      const el = playerRef.current;
      if (el) {
        void el.play().catch(() => {
          // User can click play manually if autoplay is blocked
        });
      }
    }, 80);
  };

  const handleVideoEnded = () => {
    if (!autoplayNext || upNextVideos.length === 0) return;
    handleSelectVideo(upNextVideos[0]);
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
        `Need $${amount.toFixed(2)} USDC in balance to tip (you have $${rewardBalanceUsd.toFixed(2)}). Watch videos or stream songs to earn more!`,
      );
      return;
    }
    onTipCreator(activeVideo, amount);
    setTipOpen(false);
  };

  const handlePosterError = (id: string) => {
    setFailedPosters((prev) => ({ ...prev, [id]: true }));
  };

  if (!activeVideo) return null;

  const activeCategoryLabel =
    TV_CATEGORIES.find((c) => c.id === activeVideo.category)?.label || 'Video';

  const browseHeading =
    libraryView === 'history'
      ? 'Watch History'
      : libraryView === 'subscribed'
        ? 'Subscribed Channels'
        : category === 'all'
          ? 'Explore All Channels'
          : TV_CATEGORIES.find((c) => c.id === category)?.label || 'Videos';

  return (
    <div className="space-y-10 pb-12">
      {/* Dedicated Cinema & Creator Network Hero */}
      <section
        aria-label="BezzlePulse TV Network"
        className="relative overflow-hidden bg-gradient-to-br from-[#061816] via-[#0B2523] to-[#113D38] rounded-3xl p-6 sm:p-8 lg:p-10 text-white shadow-[0_24px_56px_-22px_rgba(6,24,22,0.55)]"
      >
        <div className="pointer-events-none absolute -top-24 -right-24 w-96 h-96 rounded-full bg-[#D97706]/18 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 w-80 h-80 rounded-full bg-[#0F766E]/25 blur-3xl" />

        <div className="relative z-10 space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2.5 max-w-2xl">
              <p className="text-xs font-medium text-[#FDE68A] flex items-center gap-2">
                <Tv className="w-4 h-4 shrink-0" />
                <span>BezzlePulse TV</span>
                <span aria-hidden="true" className="opacity-50">·</span>
                <span className="text-[#CFE6E2]">Independent Video & Cinema</span>
              </p>
              <h1
                className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-bold tracking-tight leading-[1.12]"
                style={{ textWrap: 'balance' }}
              >
                Watch, Create & Get Paid Doing What You Love
              </h1>
              <p className="text-sm sm:text-[15px] text-[#D1E7E3] leading-relaxed max-w-xl">
                Music videos, full classic movies, cartoons, live sets, documentaries, and creator uploads — all in one dedicated screen with real USDC watch rewards and direct creator tipping.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenUploader}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FDE68A]"
              >
                <Upload className="w-4 h-4" />
                Upload Video
              </button>
              <button
                type="button"
                onClick={onGoToPayouts}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/18 border border-white/15 text-sm font-semibold font-mono-num text-[#FDE68A] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Coins className="w-4 h-4" />
                ${rewardBalanceUsd.toFixed(2)} USDC
              </button>
            </div>
          </div>

          {/* Search Bar & Library Shortcuts */}
          <div className="flex flex-col md:flex-row md:items-center gap-3">
            <div className="relative flex-1 max-w-2xl">
              <Search className="w-4 h-4 text-[#9AC0BA] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search music videos, movies, cartoons, creators, or channels..."
                aria-label="Search BezzlePulse TV videos"
                className="w-full pl-11 pr-4 py-3 rounded-xl bg-white/10 border border-white/20 text-sm text-white placeholder:text-[#9AC0BA] focus:outline-2 focus:outline-[#F59E0B]"
              />
            </div>

            <div className="flex items-center gap-1.5 p-1 bg-white/8 rounded-xl shrink-0">
              {(
                [
                  { id: 'browse', label: 'Discover' },
                  { id: 'subscribed', label: `Subscribed (${subscribedChannels.length})` },
                  { id: 'history', label: `History (${watchHistory.length})` },
                ] as { id: LibraryView; label: string }[]
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setLibraryView(item.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    libraryView === item.id
                      ? 'bg-white text-[#0B2523]'
                      : 'text-[#DCEEEB] hover:bg-white/10'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* Category Filter Strip */}
          {libraryView === 'browse' && (
            <div
              role="tablist"
              aria-label="Video categories"
              className="flex items-center gap-2 overflow-x-auto pb-1"
            >
              {TV_CATEGORIES.map((cat) => {
                const count =
                  cat.id === 'all'
                    ? allVideos.length
                    : allVideos.filter((v) => v.category === cat.id).length;
                const isSelected = category === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setCategory(cat.id)}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                      isSelected
                        ? 'bg-[#FDE68A] text-[#0B2523]'
                        : 'bg-white/10 text-[#E2F2EF] hover:bg-white/20'
                    }`}
                  >
                    {cat.label}
                    <span className="ml-1.5 opacity-65 font-mono-num">{count}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Clean Value Strip — Viewer & Creator Earnings */}
          <div className="pt-4 border-t border-white/12 grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-0 lg:divide-x lg:divide-white/12 text-left">
            <div className="lg:pr-5 space-y-0.5">
              <p className="text-sm font-bold text-[#FDE68A] font-mono-num">+$0.10 to $0.25</p>
              <p className="text-xs text-[#CFE6E2]">USDC earned per video watched</p>
            </div>
            <div className="lg:px-5 space-y-0.5">
              <p className="text-sm font-bold text-white font-mono-num">50% Revenue Pool</p>
              <p className="text-xs text-[#CFE6E2]">Shared with creators & community</p>
            </div>
            <div className="lg:px-5 space-y-0.5">
              <p className="text-sm font-bold text-white font-mono-num">Direct USDC Tips</p>
              <p className="text-xs text-[#CFE6E2]">Support channels with zero fees</p>
            </div>
            <div className="lg:pl-5 space-y-0.5">
              <p className="text-sm font-bold text-white font-mono-num">{allVideos.length} Streams</p>
              <p className="text-xs text-[#CFE6E2]">Music, movies, cartoons & live sets</p>
            </div>
          </div>
        </div>
      </section>

      {/* Main Watch Stage + Up Next Sidebar */}
      <div
        ref={watchAnchorRef}
        className={`grid grid-cols-1 gap-6 ${
          theaterMode ? 'lg:grid-cols-1' : 'lg:grid-cols-12'
        }`}
      >
        <div className={theaterMode ? 'space-y-4' : 'lg:col-span-8 space-y-4'}>
          <div className="bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden shadow-[0_14px_36px_-14px_rgba(11,37,35,0.16)]">
            <div className="relative aspect-[16/9] bg-[#071A18]">
              {!failedVideos[activeVideo.id] ? (
                <video
                  ref={playerRef}
                  key={activeVideo.videoUrl}
                  src={activeVideo.videoUrl}
                  poster={failedPosters[activeVideo.id] ? undefined : activeVideo.posterUrl}
                  controls
                  playsInline
                  preload="metadata"
                  onPlay={() => markWatchedAndReward(activeVideo)}
                  onEnded={handleVideoEnded}
                  onError={() =>
                    setFailedVideos((prev) => ({ ...prev, [activeVideo.id]: true }))
                  }
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full">
                  {!failedPosters[activeVideo.id] ? (
                    <img
                      src={activeVideo.posterUrl}
                      alt={activeVideo.title}
                      referrerPolicy="no-referrer"
                      onError={() => handlePosterError(activeVideo.id)}
                      className="w-full h-full object-cover opacity-80"
                    />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-[#0F766E] via-[#0B2523] to-[#D97706]/50" />
                  )}
                  <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 text-white p-6 text-center space-y-2.5">
                    <Film className="w-8 h-8 text-[#FDE68A]" />
                    <p className="text-sm font-semibold">
                      Stream temporarily unavailable in this browser
                    </p>
                    {activeVideo.externalUrl && (
                      <a
                        href={activeVideo.externalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold transition-colors"
                      >
                        Watch on YouTube <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={() => setTheaterMode((v) => !v)}
                title={theaterMode ? 'Default view' : 'Theater mode'}
                aria-label={theaterMode ? 'Exit theater mode' : 'Enter theater mode'}
                className="absolute top-3 right-3 p-2 rounded-lg bg-[#0B2523]/80 hover:bg-[#0B2523] text-white backdrop-blur-xs cursor-pointer transition-colors"
              >
                {theaterMode ? (
                  <Minimize2 className="w-4 h-4" />
                ) : (
                  <Maximize2 className="w-4 h-4" />
                )}
              </button>
            </div>

            <div className="p-5 sm:p-6 space-y-4">
              {/* Quiet unboxed metadata + Title */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs text-[#526562]">
                  <span className="font-semibold text-[#0F766E]">{activeCategoryLabel}</span>
                  {activeVideo.isFullFeature && (
                    <>
                      <span aria-hidden="true">·</span>
                      <span className="font-semibold text-[#B45309]">Full Feature Free</span>
                    </>
                  )}
                  <span aria-hidden="true">·</span>
                  <span
                    className={`inline-flex items-center gap-1 font-semibold font-mono-num ${
                      isRewarded ? 'text-emerald-700' : 'text-[#0F766E]'
                    }`}
                  >
                    {isRewarded ? (
                      <>
                        <Check className="w-3.5 h-3.5" />
                        Earned +${activeVideo.rewardUsd.toFixed(2)} USDC
                      </>
                    ) : (
                      <>Watch to earn +${activeVideo.rewardUsd.toFixed(2)} USDC &amp; +{activeVideo.rewardXp} XP</>
                    )}
                  </span>
                </div>

                <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2523] leading-snug">
                  {activeVideo.title}
                </h2>
              </div>

              {/* Channel Row */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1 border-t border-[#EFE9DC]">
                <div className="flex items-center gap-3 min-w-0 pt-2 sm:pt-3">
                  <div
                    className={`w-10 h-10 rounded-full bg-gradient-to-br ${activeVideo.channelAccent} text-white text-xs font-bold flex items-center justify-center shrink-0`}
                  >
                    {activeVideo.channelInitials}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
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

                <div className="flex flex-wrap items-center gap-2 shrink-0 sm:pt-3">
                  <button
                    type="button"
                    onClick={handleToggleSubscribe}
                    className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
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
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold bg-[#D97706] hover:bg-[#B45309] text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <HeartHandshake className="w-3.5 h-3.5" />
                    Tip Creator
                  </button>

                  {activeVideo.externalUrl && (
                    <a
                      href={activeVideo.externalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs font-semibold bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0B2523] text-[#0B2523] whitespace-nowrap shrink-0 transition-colors"
                    >
                      YouTube
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>

              {/* Web3 Creator Tip Drawer */}
              {tipOpen && (
                <div className="p-4 rounded-xl bg-amber-50 border border-amber-200 flex flex-wrap items-center justify-between gap-3">
                  <div className="text-xs text-[#78350F]">
                    <strong>Tip {activeVideo.channelName} in USDC:</strong>{' '}
                    100% credited to creator support directly from your rewards balance.
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    {[0.5, 1, 2, 5].map((amt) => (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => handleSendTip(amt)}
                        className="px-3.5 py-1.5 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold font-mono-num whitespace-nowrap cursor-pointer transition-colors"
                      >
                        ${amt.toFixed(2)}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Expandable Description */}
              <div className="p-4 rounded-xl bg-[#FAF7F0] text-xs text-[#314744] space-y-2">
                <div className="font-semibold text-[#0B2523] font-mono-num">
                  {activeVideo.viewsLabel} views · {activeVideo.publishedLabel} ·{' '}
                  {activeVideo.durationLabel} · 50/50 Creator Ad Pool
                </div>
                <p className={descExpanded ? 'leading-relaxed' : 'line-clamp-2 leading-relaxed'}>
                  {activeVideo.description}
                </p>
                {descExpanded && (
                  <p className="text-[11px] font-medium text-[#0F766E] pt-1">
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

              {/* Reactions, Comments, Replies, Share (?ref=BezzlePulse), Bookmarks */}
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

        {/* Up Next Queue */}
        <aside className={theaterMode ? 'space-y-3' : 'lg:col-span-4 space-y-3'}>
          <div className="flex items-center justify-between px-1">
            <h3 className="text-sm font-bold text-[#0B2523]">Up Next</h3>
            <label className="inline-flex items-center gap-2 text-xs text-[#526562] cursor-pointer select-none">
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
                : 'space-y-2.5 max-h-[780px] overflow-y-auto pr-1'
            }
          >
            {upNextVideos.slice(0, 12).map((video) => {
              const watched = watchHistory.includes(video.id);
              return (
                <button
                  key={video.id}
                  type="button"
                  onClick={() => handleSelectVideo(video)}
                  className="w-full text-left flex gap-3 p-2 rounded-xl bg-white border border-[#E3DAC9] hover:border-[#0F766E] transition-colors cursor-pointer group"
                >
                  <div className="relative w-32 aspect-[16/10] rounded-lg overflow-hidden bg-[#071A18] shrink-0">
                    {!failedPosters[video.id] ? (
                      <img
                        src={video.posterUrl}
                        alt={video.title}
                        referrerPolicy="no-referrer"
                        onError={() => handlePosterError(video.id)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0F766E] to-[#0B2523] flex items-center justify-center">
                        <Film className="w-5 h-5 text-white/70" />
                      </div>
                    )}
                    <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/80 text-white text-[10px] font-mono-num">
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
                      {video.viewsLabel} views · +${video.rewardUsd.toFixed(2)}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>
      </div>

      {/* Browse Grid */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E3DAC9] pb-3">
          <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#0B2523] flex items-center gap-2">
            <History className="w-5 h-5 text-[#0F766E]" />
            {browseHeading}
          </h3>
          <span className="text-xs text-[#526562] font-mono-num">
            {filteredVideos.length} {filteredVideos.length === 1 ? 'video' : 'videos'}
          </span>
        </div>

        {filteredVideos.length === 0 ? (
          <div className="bg-white border border-[#E3DAC9] rounded-2xl p-10 text-center space-y-3">
            <p className="text-sm font-semibold text-[#0B2523]">
              {libraryView === 'history'
                ? 'Your watch history is empty yet.'
                : libraryView === 'subscribed'
                  ? 'You have not subscribed to any channels yet.'
                  : 'No videos match your filter or search.'}
            </p>
            <button
              type="button"
              onClick={() => {
                setLibraryView('browse');
                setCategory('all');
                setSearchQuery('');
              }}
              className="px-4 py-2 rounded-lg bg-[#0B2523] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
            >
              Browse All Videos
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredVideos.map((video) => {
              const isCurrent = video.id === activeVideo.id;
              return (
                <button
                  key={`grid-${video.id}`}
                  type="button"
                  onClick={() => handleSelectVideo(video)}
                  className={`text-left bg-white rounded-2xl overflow-hidden border transition-all cursor-pointer group ${
                    isCurrent
                      ? 'border-[#0F766E] ring-2 ring-[#0F766E]/25'
                      : 'border-[#E3DAC9] hover:border-[#0F766E] hover:-translate-y-0.5 shadow-xs hover:shadow-md'
                  }`}
                >
                  <div className="relative aspect-[16/9] bg-[#071A18] overflow-hidden">
                    {!failedPosters[video.id] ? (
                      <img
                        src={video.posterUrl}
                        alt={video.title}
                        referrerPolicy="no-referrer"
                        onError={() => handlePosterError(video.id)}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full bg-gradient-to-br from-[#0F766E] via-[#0B2523] to-[#D97706]/50 flex items-center justify-center">
                        <Film className="w-10 h-10 text-white/70" />
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/70 via-black/25 to-transparent" />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity">
                      <span className="w-12 h-12 rounded-full bg-[#D97706] text-white flex items-center justify-center shadow-lg">
                        <Play className="w-5 h-5 ml-0.5 fill-white" />
                      </span>
                    </span>
                    <span className="absolute bottom-2 right-2 px-1.5 py-0.5 rounded bg-black/80 text-white text-[10px] font-mono-num">
                      {video.durationLabel}
                    </span>
                    <span className="absolute bottom-2 left-2 text-[11px] font-semibold text-[#FDE68A] font-mono-num">
                      +${video.rewardUsd.toFixed(2)} USDC
                    </span>
                  </div>

                  <div className="p-4 flex gap-3">
                    <div
                      className={`w-9 h-9 rounded-full bg-gradient-to-br ${video.channelAccent} text-white text-[11px] font-bold flex items-center justify-center shrink-0`}
                    >
                      {video.channelInitials}
                    </div>
                    <div className="min-w-0 space-y-1">
                      <h4 className="text-sm font-semibold text-[#0B2523] line-clamp-2 leading-snug group-hover:text-[#0F766E]">
                        {video.title}
                      </h4>
                      <p className="text-xs text-[#526562] flex items-center gap-1 truncate">
                        {video.channelName}
                        {video.verified && (
                          <BadgeCheck className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                        )}
                      </p>
                      <p className="text-[11px] text-[#526562] font-mono-num">
                        {video.viewsLabel} views · {video.publishedLabel}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        )}
      </section>

      {/* Short HD Clips & Community Reels (Consolidated Inside TV Slot) */}
      <div className="pt-4 border-t border-[#E3DAC9]">
        <VideoReelsSection
          userVideoScenes={userVideoScenes}
          onClaimReelReward={onClaimReelReward}
          claimedReelIds={claimedReelIds}
          onOpenUploader={onOpenUploader}
          onShareToast={onToast}
          userDisplayName={userDisplayName}
        />
      </div>

      {/* Creator Monetization Invitation Banner */}
      <section className="bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#0F766E]">
            For Musicians, Filmmakers, Animators &amp; Vloggers
          </p>
          <h3
            className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523] tracking-tight"
            style={{ textWrap: 'balance' }}
          >
            Publish Your Videos &amp; Keep Earning From Day One
          </h3>
          <p className="text-sm text-[#526562] leading-relaxed">
            Upload your MP4 music videos, short films, cartoons, or live event clips straight to BezzlePulse TV. Every view builds your audience, unlocks direct USDC tips, and participates in the 50/50 creator ad pool.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenUploader}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Upload className="w-4 h-4" />
            Upload MP4 Video
          </button>
          <button
            type="button"
            onClick={onGoToPayouts}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#FAF7F0] hover:bg-[#EAE3D4] border border-[#E3DAC9] text-[#0B2523] text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Wallet className="w-4 h-4 text-[#0F766E]" />
            Payouts &amp; Ad Pool
          </button>
        </div>
      </section>
    </div>
  );
}
