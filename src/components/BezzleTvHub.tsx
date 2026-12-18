import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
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
  SkipForward,
  Tv,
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
  onToast,
}: BezzleTvHubProps) {
  const [category, setCategory] = useState<TvCategory>(initialCategory);
  const [libraryView, setLibraryView] = useState<LibraryView>('feed');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedVideoId, setSelectedVideoId] = useState<string | null>(
    initialVideoId || null,
  );
  const [theaterMode, setTheaterMode] = useState(false);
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

  useEffect(() => {
    setCategory(initialCategory);
    setLibraryView('feed');
  }, [initialCategory]);

  useEffect(() => {
    if (initialVideoId) {
      setSelectedVideoId(initialVideoId);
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
      if (libraryView === 'feed' && category !== 'all' && v.category !== category) {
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

  const activeVideo = selectedVideoId
    ? allVideos.find((v) => v.id === selectedVideoId) || null
    : null;

  const upNextVideos = useMemo(() => {
    if (!activeVideo) return [];
    const pool = filteredVideos.length > 1 ? filteredVideos : allVideos;
    return pool.filter((v) => v.id !== activeVideo.id);
  }, [allVideos, filteredVideos, activeVideo]);

  const markWatchedAndReward = (video: TvVideoItem) => {
    setWatchHistory((prev) => {
      const next = [video.id, ...prev.filter((id) => id !== video.id)].slice(0, 50);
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
        `Need $${amount.toFixed(2)} USDC to tip (balance: $${rewardBalanceUsd.toFixed(2)}). Watch videos or stream songs to earn more!`,
      );
      return;
    }
    onTipCreator(activeVideo, amount);
    setTipOpen(false);
  };

  const handlePosterError = (id: string) => {
    setFailedPosters((prev) => ({ ...prev, [id]: true }));
  };

  const renderPlayer = (video: TvVideoItem) => {
    const mp4Failed = Boolean(failedMp4[video.id]);
    const useMp4 = Boolean(video.videoUrl && !mp4Failed);

    if (useMp4 && video.videoUrl) {
      return (
        <video
          key={video.videoUrl}
          src={video.videoUrl}
          poster={failedPosters[video.id] ? undefined : video.posterUrl}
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

    if (video.youtubeId) {
      return (
        <iframe
          key={`yt-${video.youtubeId}`}
          src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1&playsinline=1&autoplay=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="w-full h-full border-0 bg-black"
        />
      );
    }

    return (
      <div className="relative w-full h-full bg-[#071A18] flex flex-col items-center justify-center text-white p-6 text-center space-y-2.5">
        <Film className="w-9 h-9 text-[#FDE68A]" />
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
    <div ref={watchAnchorRef} className="space-y-5 pb-10">
      {/* Compact YouTube-Style Top Search & Category Bar */}
      <div className="bg-white border border-[#E3DAC9] rounded-2xl p-3.5 sm:p-4 shadow-xs space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 shrink-0">
            <span className="w-8 h-8 rounded-lg bg-[#0B2523] text-[#FDE68A] flex items-center justify-center">
              <Tv className="w-4 h-4" />
            </span>
            <span className="font-display text-base sm:text-lg font-bold text-[#0B2523] whitespace-nowrap">
              BezzlePulse TV
            </span>
          </div>

          <div className="relative flex-1 min-w-[200px] max-w-xl order-3 sm:order-2 w-full sm:w-auto">
            <Search className="w-4 h-4 text-[#6B7E7B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (selectedVideoId && e.target.value.trim()) {
                  setSelectedVideoId(null);
                }
              }}
              placeholder="Search artists, music videos, movies, cartoons..."
              aria-label="Search videos"
              className="w-full pl-10 pr-9 py-2 rounded-full bg-[#FAF7F0] border border-[#E3DAC9] text-sm text-[#0B2523] placeholder:text-[#7B8E8B] focus:outline-2 focus:outline-[#0F766E]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#6B7E7B] hover:text-[#0B2523] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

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

        {/* Horizontal YouTube Category Chips + Subscribed / History */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5">
          {TV_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? allVideos.length
                : allVideos.filter((v) => v.category === cat.id).length;
            if (cat.id === 'uploads' && count === 0) return null;
            const isSelected = libraryView === 'feed' && category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  setLibraryView('feed');
                  setCategory(cat.id);
                  setSelectedVideoId(null);
                }}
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

            <div className="flex items-center gap-2">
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
            </div>
          </div>

          <div
            className={`grid grid-cols-1 gap-6 ${
              theaterMode ? 'lg:grid-cols-1' : 'lg:grid-cols-12'
            }`}
          >
            <div className={theaterMode ? 'space-y-4' : 'lg:col-span-8 space-y-4'}>
              <div className="bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden shadow-sm">
                <div className="relative aspect-[16/9] bg-black">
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

                  {/* Channel Row */}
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

                  {/* Description */}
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

            {/* Up Next Queue */}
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
                {upNextVideos.slice(0, 18).map((video) => {
                  const watched = watchHistory.includes(video.id);
                  return (
                    <button
                      key={video.id}
                      type="button"
                      onClick={() => handleOpenVideo(video)}
                      className="w-full text-left flex gap-2.5 p-2 rounded-xl bg-white border border-[#E3DAC9] hover:border-[#0F766E] transition-colors cursor-pointer group"
                    >
                      <div className="relative w-32 aspect-[16/10] rounded-lg overflow-hidden bg-[#071A18] shrink-0">
                        {!failedPosters[video.id] ? (
                          <img
                            src={video.posterUrl}
                            alt={video.title}
                            referrerPolicy="no-referrer"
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
        /* YOUTUBE HOME VIDEO WALL (COMPACT, INSTANT, HIGH-ENERGY) */
        <section aria-label="Video Feed" className="space-y-4">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-[#526562] font-mono-num">
              {filteredVideos.length} {filteredVideos.length === 1 ? 'video' : 'videos'} ready to play · Earn USDC on every stream
            </p>
            {(searchQuery || category !== 'all' || libraryView !== 'feed') && (
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setCategory('all');
                  setLibraryView('feed');
                }}
                className="text-xs font-semibold text-[#0F766E] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {filteredVideos.length === 0 ? (
            <div className="bg-white border border-[#E3DAC9] rounded-2xl p-10 text-center space-y-3">
              <p className="text-sm font-semibold text-[#0B2523]">
                {libraryView === 'history'
                  ? 'No watch history yet — tap any video to start earning.'
                  : libraryView === 'subscribed'
                    ? 'No subscribed channels yet — open a video and hit Subscribe.'
                    : 'No videos match your search.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setLibraryView('feed');
                  setCategory('all');
                  setSearchQuery('');
                }}
                className="px-4 py-2 rounded-lg bg-[#0B2523] text-white text-xs font-semibold hover:bg-[#0F766E] transition-colors cursor-pointer"
              >
                Show All Videos
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-6">
              {filteredVideos.map((video) => {
                const watched = watchHistory.includes(video.id);
                return (
                  <button
                    key={video.id}
                    type="button"
                    onClick={() => handleOpenVideo(video)}
                    className="text-left flex flex-col gap-2.5 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] rounded-xl"
                  >
                    <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-[#071A18]">
                      {!failedPosters[video.id] ? (
                        <img
                          src={video.posterUrl}
                          alt={video.title}
                          referrerPolicy="no-referrer"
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
                      <div
                        className={`w-9 h-9 rounded-full bg-gradient-to-br ${video.channelAccent} text-white text-[11px] font-bold flex items-center justify-center shrink-0 mt-0.5`}
                      >
                        {video.channelInitials}
                      </div>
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
        </section>
      )}
    </div>
  );
}
