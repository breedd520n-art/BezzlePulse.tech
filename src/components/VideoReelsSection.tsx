import { useMemo, useRef, useState } from 'react';
import {
  Check,
  Film,
  Maximize2,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { LiveScene } from '../types';
import {
  FEATURED_VIDEO_REELS,
  type VideoReelCategory,
  type VideoReelItem,
} from '../data/videoReels';
import { SocialActionBar } from './SocialActionBar';
import { HighResYtImage } from './HighResYtImage';

interface VideoReelsSectionProps {
  userVideoScenes: LiveScene[];
  onClaimReelReward?: (reel: VideoReelItem) => void;
  claimedReelIds?: string[];
  onOpenUploader?: () => void;
  onShareToast?: (message: string) => void;
  userDisplayName?: string;
}

export function VideoReelsSection({
  userVideoScenes,
  onClaimReelReward,
  claimedReelIds = [],
  onOpenUploader,
  onShareToast,
  userDisplayName = 'Island Explorer',
}: VideoReelsSectionProps) {
  const [category, setCategory] = useState<VideoReelCategory>('all');
  const [activeReelId, setActiveReelId] = useState<string | null>(
    FEATURED_VIDEO_REELS[0]?.id ?? null,
  );
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);
  const [failedVideos, setFailedVideos] = useState<Record<string, boolean>>({});
  const mainVideoRef = useRef<HTMLVideoElement | null>(null);

  const allReels = useMemo<VideoReelItem[]>(() => {
    const uploaded: VideoReelItem[] = userVideoScenes
      .filter((s) => Boolean(s.videoUrl))
      .map((s) => ({
        id: `upload-${s.id}`,
        title: s.title,
        creator: s.hostLineup || 'Community Creator',
        location: `${s.location}, ${s.country}`,
        category: 'upload',
        videoUrl: s.videoUrl!,
        posterUrl: s.imageUrl,
        durationLabel: 'MP4',
        viewsLabel: `${s.initialWatchers}`,
        likes: 24,
        caption: s.summary,
        rewardXp: 15,
        rewardUsd: 0.1,
        isUserUpload: true,
      }));
    return [...uploaded, ...FEATURED_VIDEO_REELS];
  }, [userVideoScenes]);

  const filteredReels = useMemo(
    () =>
      category === 'all'
        ? allReels
        : allReels.filter((r) => r.category === category),
    [allReels, category],
  );

  const activeReel =
    allReels.find((r) => r.id === activeReelId) || filteredReels[0] || allReels[0];

  const handleSelectReel = (reel: VideoReelItem) => {
    setActiveReelId(reel.id);
    setIsPlaying(true);
    window.setTimeout(() => {
      const el = mainVideoRef.current;
      if (!el) return;
      void el.play().catch(() => {
        setIsPlaying(false);
      });
    }, 60);
    if (onClaimReelReward && !claimedReelIds.includes(reel.id)) {
      onClaimReelReward(reel);
    }
  };

  const handleMainPlayPause = () => {
    const el = mainVideoRef.current;
    if (!el) return;
    if (el.paused) {
      void el
        .play()
        .then(() => {
          setIsPlaying(true);
          if (activeReel && onClaimReelReward && !claimedReelIds.includes(activeReel.id)) {
            onClaimReelReward(activeReel);
          }
        })
        .catch(() => setIsPlaying(false));
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  const handleFullscreen = () => {
    const el = mainVideoRef.current as
      | (HTMLVideoElement & {
          webkitRequestFullscreen?: () => Promise<void> | void;
          msRequestFullscreen?: () => void;
          webkitEnterFullscreen?: () => void;
        })
      | null;
    if (!el) return;
    try {
      if (el.requestFullscreen) {
        void el.requestFullscreen().catch(() => {
          try {
            el.webkitEnterFullscreen?.();
          } catch {
            // ignore
          }
        });
      } else if (el.webkitRequestFullscreen) {
        void el.webkitRequestFullscreen();
      } else if (el.webkitEnterFullscreen) {
        el.webkitEnterFullscreen();
      } else if (el.msRequestFullscreen) {
        el.msRequestFullscreen();
      }
    } catch {
      // Fullscreen unavailable
    }
  };

  if (!activeReel) return null;

  const isClaimed = claimedReelIds.includes(activeReel.id);

  return (
    <section
      id="video-reels-section"
      aria-label="Live Video Reels"
      className="space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
            <Film className="w-3.5 h-3.5 text-[#D97706]" />
            Short Clips · HD Video Reels
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2523] tracking-tight">
            Playable Tropical Clips & Party Replays
          </h2>
          <p className="text-xs sm:text-sm text-[#526562]">
            Tap any clip to watch inline and earn <strong className="text-[#0F766E]">+$0.10 USDC + 15 XP</strong> per video.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 shrink-0">
          {(
            [
              { id: 'all', label: 'All Clips' },
              { id: 'party', label: 'Party & DJ' },
              { id: 'beach', label: 'Beach & Reef' },
              { id: 'yacht', label: 'Yacht & Sunset' },
              ...(userVideoScenes.length > 0
                ? [{ id: 'upload' as const, label: 'Uploads' }]
                : []),
            ] as { id: VideoReelCategory; label: string }[]
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setCategory(item.id)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                category === item.id
                  ? 'bg-[#0B2523] text-white'
                  : 'bg-[#EAE3D4] text-[#526562] hover:bg-white hover:text-[#0B2523]'
              }`}
            >
              {item.label}
            </button>
          ))}
          {onOpenUploader && (
            <button
              type="button"
              onClick={onOpenUploader}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold bg-[#0F766E] hover:bg-[#0D625B] text-white rounded-lg transition-colors cursor-pointer whitespace-nowrap"
            >
              <Film className="w-3.5 h-3.5" />
              Upload Video
            </button>
          )}
        </div>
      </div>

      {/* Main Inline Video Stage + Up Next Rail */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        <div className="panel-watermark lg:col-span-8 bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden shadow-[0_12px_32px_-16px_rgba(11,37,35,0.16)]">
          <div className="relative aspect-[16/9] bg-[#071A18]">
            {!failedVideos[activeReel.id] ? (
              <video
                ref={mainVideoRef}
                key={activeReel.videoUrl}
                src={activeReel.videoUrl}
                poster={activeReel.posterUrl}
                muted={isMuted}
                loop
                playsInline
                preload="metadata"
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() =>
                  setFailedVideos((prev) => ({ ...prev, [activeReel.id]: true }))
                }
                onClick={handleMainPlayPause}
                className="w-full h-full object-cover cursor-pointer"
              />
            ) : (
              <HighResYtImage
                src={activeReel.posterUrl}
                alt={activeReel.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            )}

            {/* Overlay Play Trigger when Paused */}
            {!isPlaying && !failedVideos[activeReel.id] && (
              <button
                type="button"
                onClick={handleMainPlayPause}
                aria-label={`Play ${activeReel.title}`}
                className="absolute inset-0 flex items-center justify-center bg-black/25 hover:bg-black/35 transition-colors cursor-pointer"
              >
                <span className="w-16 h-16 rounded-full bg-[#D97706] hover:bg-[#B45309] text-white flex items-center justify-center shadow-2xl border-2 border-white/80 transition-transform hover:scale-105">
                  <Play className="w-7 h-7 ml-1 fill-white" />
                </span>
              </button>
            )}

            {/* Compact Control Strip */}
            <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
              <div className="flex items-center gap-2 pointer-events-auto">
                <button
                  type="button"
                  onClick={handleMainPlayPause}
                  aria-label={isPlaying ? 'Pause video' : 'Play video'}
                  className="p-2 rounded-lg bg-[#0B2523]/80 hover:bg-[#0B2523] text-white backdrop-blur-xs cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4" />
                  ) : (
                    <Play className="w-4 h-4" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setIsMuted((m) => !m)}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="p-2 rounded-lg bg-[#0B2523]/80 hover:bg-[#0B2523] text-white backdrop-blur-xs cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4" />
                  ) : (
                    <Volume2 className="w-4 h-4" />
                  )}
                </button>
                <span className="px-2.5 py-1 rounded-md bg-[#0B2523]/80 text-white text-[11px] font-mono-num backdrop-blur-xs">
                  {activeReel.isUserUpload ? 'MP4 Upload' : `HD · ${activeReel.durationLabel}`}
                </span>
              </div>

              <button
                type="button"
                onClick={handleFullscreen}
                aria-label="Fullscreen video"
                className="pointer-events-auto p-2 rounded-lg bg-[#0B2523]/80 hover:bg-[#0B2523] text-white backdrop-blur-xs cursor-pointer"
              >
                <Maximize2 className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="p-4 sm:p-5 space-y-3">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-medium text-[#0F766E]">
                  {activeReel.creator} · {activeReel.location}
                </p>
                <h3 className="font-display text-lg sm:text-xl font-semibold text-[#0B2523]">
                  {activeReel.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#526562] leading-relaxed">
                  {activeReel.caption}
                </p>
              </div>
              {isClaimed && (
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs font-semibold shrink-0">
                  <Check className="w-3.5 h-3.5" />
                  Reward Earned
                </span>
              )}
            </div>

            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs text-[#526562] font-mono-num">
                <span>{activeReel.viewsLabel} views</span>
              </div>
              <SocialActionBar
                targetId={`reel-${activeReel.id}`}
                shareTitle={activeReel.title}
                baseLikes={activeReel.likes}
                baseShares={42}
                authorName={userDisplayName}
                onToast={onShareToast}
              />
            </div>
          </div>
        </div>

        {/* Playable Clips Queue */}
        <div className="lg:col-span-4 space-y-2.5 max-h-[500px] overflow-y-auto pr-1">
          {filteredReels.map((reel) => {
            const isActive = reel.id === activeReel.id;
            return (
              <button
                key={reel.id}
                type="button"
                onClick={() => handleSelectReel(reel)}
                className={`w-full text-left flex items-center gap-3 p-2.5 rounded-xl border transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FAF7F0] border-[#0F766E] ring-1 ring-[#0F766E]/30 shadow-xs'
                    : 'bg-white border-[#E3DAC9] hover:border-[#0F766E]/60'
                }`}
              >
                <div className="relative w-28 aspect-[16/10] rounded-lg overflow-hidden bg-[#071A18] shrink-0">
                  <HighResYtImage
                    src={reel.posterUrl}
                    alt={reel.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute inset-0 flex items-center justify-center bg-black/25">
                    <span className="w-7 h-7 rounded-full bg-[#0B2523]/85 text-white flex items-center justify-center">
                      <Play className="w-3.5 h-3.5 ml-0.5 fill-white" />
                    </span>
                  </span>
                  <span className="absolute bottom-1 right-1 px-1.5 py-0.5 rounded bg-black/75 text-white text-[10px] font-mono-num">
                    {reel.durationLabel}
                  </span>
                </div>

                <div className="min-w-0 space-y-0.5">
                  <p className="text-[11px] font-semibold text-[#0F766E] truncate">
                    {reel.isUserUpload ? 'Your MP4 Upload' : reel.location}
                  </p>
                  <p className="text-xs font-semibold text-[#0B2523] line-clamp-2 leading-snug">
                    {reel.title}
                  </p>
                  <p className="text-[11px] text-[#526562] font-mono-num">
                    {reel.viewsLabel} views · +$0.10
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
