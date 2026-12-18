import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUp,
  BadgeCheck,
  Disc3,
  Pause,
  Play,
  RefreshCw,
  Send,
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

interface LivePulseFeedProps {
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onPlayTrack: (track: SoundtrackItem) => void;
  userDisplayName?: string;
  onToast?: (message: string) => void;
}

export function LivePulseFeed({
  tracks,
  activeTrackId,
  isTrackPlaying,
  onPlayTrack,
  userDisplayName = 'Island Explorer',
  onToast,
}: LivePulseFeedProps) {
  const [posts, setPosts] = useState<LiveFeedPost[]>(() =>
    buildInitialLiveFeed(tracks, FEATURED_VIDEO_REELS),
  );
  const [pendingPosts, setPendingPosts] = useState<LiveFeedPost[]>([]);
  const [autoStream, setAutoStream] = useState(true);
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [newPostText, setNewPostText] = useState('');
  const [failedMedia, setFailedMedia] = useState<Record<string, boolean>>({});
  const [playingVideoId, setPlayingVideoId] = useState<string | null>(null);

  const feedSeqRef = useRef(0);
  const tracksRef = useRef(tracks);
  tracksRef.current = tracks;
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});

  // Relative timestamp ticker (every 15s for smooth performance)
  useEffect(() => {
    const clock = window.setInterval(() => setNowMs(Date.now()), 15_000);
    return () => window.clearInterval(clock);
  }, []);

  // Facebook-style background feed stream: queues fresh updates without jumping scroll
  useEffect(() => {
    if (!autoStream) return;
    const id = window.setInterval(() => {
      feedSeqRef.current += 1;
      const next = generateNextLivePost(
        feedSeqRef.current,
        tracksRef.current,
        FEATURED_VIDEO_REELS,
      );
      setPendingPosts((prev) => [next, ...prev].slice(0, 6));
      setNowMs(Date.now());
    }, 22_000);
    return () => window.clearInterval(id);
  }, [autoStream]);

  const handleLoadPendingPosts = () => {
    if (pendingPosts.length === 0) {
      feedSeqRef.current += 1;
      const fresh = generateNextLivePost(
        feedSeqRef.current,
        tracksRef.current,
        FEATURED_VIDEO_REELS,
      );
      setPosts((prev) => [fresh, ...prev].slice(0, 18));
      setNowMs(Date.now());
      onToast?.('Feed refreshed with a new live update.');
      return;
    }
    setPosts((prev) => [...pendingPosts, ...prev].slice(0, 20));
    setPendingPosts([]);
    setNowMs(Date.now());
  };

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = newPostText.trim();
    if (!trimmed) return;
    const initials = userDisplayName
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0]?.toUpperCase() || '')
      .join('') || 'IE';

    const userPost: LiveFeedPost = {
      id: `user-post-${Date.now()}`,
      kind: 'checkin',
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
    setPosts((prev) => [userPost, ...prev].slice(0, 20));
    setNewPostText('');
    onToast?.('Posted to the live community feed.');
  };

  const handleInlineVideoToggle = (postId: string) => {
    const el = videoRefs.current[postId];
    if (!el) return;
    if (el.paused) {
      // Pause any other playing inline feed video so audio never collides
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

  const totalRendered = useMemo(() => posts, [posts]);

  return (
    <section
      id="live-pulse-feed"
      aria-label="Live Community Feed"
      className="space-y-5"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-xs font-semibold text-[#0F766E] uppercase tracking-wider flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            Live Stream Feed · Auto-Updating
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2523] tracking-tight">
            What&apos;s Happening Right Now
          </h2>
          <p className="text-xs sm:text-sm text-[#526562]">
            New videos, trending songs, and live island check-ins roll in automatically without jumping your screen.
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setAutoStream((v) => !v)}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors cursor-pointer whitespace-nowrap ${
              autoStream
                ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                : 'bg-white text-[#526562] border-[#E3DAC9]'
            }`}
          >
            {autoStream ? '● Live Updates On' : 'Live Updates Paused'}
          </button>
          <button
            type="button"
            onClick={handleLoadPendingPosts}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-[#0B2523] transition-colors cursor-pointer whitespace-nowrap"
          >
            <RefreshCw className="w-3.5 h-3.5 text-[#0F766E]" />
            Refresh
          </button>
        </div>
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
        className="bg-white border border-[#E3DAC9] rounded-2xl p-4 shadow-[0_2px_12px_-4px_rgba(11,37,35,0.06)] flex flex-col sm:flex-row items-stretch sm:items-center gap-3"
      >
        <input
          type="text"
          value={newPostText}
          onChange={(e) => setNewPostText(e.target.value)}
          placeholder="Share a live update, shoutout, or party check-in..."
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
        {totalRendered.map((post) => {
          const isThisSongPlaying =
            Boolean(post.track) &&
            activeTrackId === post.track?.id &&
            isTrackPlaying;
          const isThisVideoPlaying = playingVideoId === post.id;
          const sharedTargetId = post.video
            ? `reel-${post.video.id}`
            : post.track
              ? `track-${post.track.id}`
              : `post-${post.id}`;

          return (
            <article
              key={post.id}
              className="bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden shadow-[0_4px_18px_-8px_rgba(11,37,35,0.08)]"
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

                <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-[#FAF7F0] text-[#0F766E] border border-[#E3DAC9] shrink-0">
                  {post.kind === 'video'
                    ? 'Video Reel'
                    : post.kind === 'song'
                      ? 'Trending Song'
                      : post.kind === 'announcement'
                        ? 'Update'
                        : 'Live Check-in'}
                </span>
              </div>

              {/* Post Copy */}
              <p className="px-4 sm:px-5 pb-3 text-sm text-[#1F3532] leading-relaxed">
                {post.message}
              </p>

              {/* Inline Video Attachment */}
              {post.video && !failedMedia[post.id] && (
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
              {(post.imageUrl || (post.video && failedMedia[post.id])) && (
                <div className="aspect-[16/9] max-h-[380px] bg-[#071A18] overflow-hidden">
                  <img
                    src={post.video?.posterUrl || post.imageUrl}
                    alt={post.author}
                    className="w-full h-full object-cover"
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
