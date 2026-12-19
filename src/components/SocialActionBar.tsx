import { useEffect, useState } from 'react';
import {
  Bookmark,
  Copy,
  Heart,
  MessageCircle,
  Send,
  Share2,
  Sparkles,
  ThumbsUp,
  Trash2,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import {
  REACTIONS,
  addCommentReply,
  addTargetComment,
  deleteTargetComment,
  formatShortAge,
  getSocialState,
  incrementTargetShares,
  setTargetReaction,
  subscribeSocialStore,
  toggleCommentLike,
  toggleReplyLike,
  toggleTargetSaved,
  type ReactionType,
  type SocialComment,
  type TargetSocialState,
} from '../utils/socialStore';

interface SocialActionBarProps {
  targetId: string;
  shareTitle: string;
  shareUrl?: string;
  baseLikes?: number;
  baseShares?: number;
  seedComments?: SocialComment[];
  authorName?: string;
  compact?: boolean;
  onToast?: (msg: string) => void;
}

export function SocialActionBar({
  targetId,
  shareTitle,
  shareUrl,
  baseLikes = 0,
  baseShares = 0,
  seedComments = [],
  authorName = 'Island Explorer',
  compact = false,
  onToast,
}: SocialActionBarProps) {
  const [state, setState] = useState<TargetSocialState>(() => getSocialState(targetId));
  const [pickerOpen, setPickerOpen] = useState(false);
  const [commentsOpen, setCommentsOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [commentDraft, setCommentDraft] = useState('');
  const [replyOpenFor, setReplyOpenFor] = useState<string | null>(null);
  const [replyDraft, setReplyDraft] = useState('');

  useEffect(() => {
    setState(getSocialState(targetId));
    return subscribeSocialStore(() => {
      setState(getSocialState(targetId));
    });
  }, [targetId]);

  const activeReactionMeta = REACTIONS.find((r) => r.id === state.myReaction) || null;
  const totalLikes = baseLikes + (state.myReaction ? 1 : 0);
  const totalShares = baseShares + state.extraShares;
  const allComments = [...seedComments, ...state.comments];

  const resolvedShareUrl = (() => {
    const raw =
      shareUrl ||
      (typeof window !== 'undefined'
        ? `${window.location.origin}/?ref=BezzlePulse&item=${encodeURIComponent(targetId)}`
        : 'https://bezzlepulse.tech/?ref=BezzlePulse');
    try {
      const parsed = new URL(raw);
      if (!parsed.searchParams.has('ref')) {
        parsed.searchParams.set('ref', 'BezzlePulse');
      }
      return parsed.toString();
    } catch {
      return raw.includes('ref=')
        ? raw
        : `${raw}${raw.includes('?') ? '&' : '?'}ref=BezzlePulse`;
    }
  })();

  const handleReact = (reaction: ReactionType) => {
    setTargetReaction(targetId, reaction);
    setPickerOpen(false);
  };

  const handlePrimaryLike = () => {
    if (state.myReaction) {
      setTargetReaction(targetId, state.myReaction);
    } else {
      setTargetReaction(targetId, 'like');
    }
  };

  const handleSave = () => {
    const nowSaved = toggleTargetSaved(targetId);
    onToast?.(nowSaved ? 'Saved to your bookmarks.' : 'Removed from saved.');
  };

  const handleCopyShare = () => {
    try {
      void navigator.clipboard?.writeText(resolvedShareUrl).catch(() => undefined);
    } catch {
      // Clipboard unavailable
    }
    incrementTargetShares(targetId);
    setShareOpen(false);
    onToast?.(`Copied link for "${shareTitle}"`);
  };

  const handleSocialShareClick = () => {
    incrementTargetShares(targetId);
    setShareOpen(false);
  };

  const handleSharePulsingLogo = async () => {
    const result = await sharePulsingLogoLink(resolvedShareUrl, shareTitle);
    incrementTargetShares(targetId);
    setShareOpen(false);
    if (result === 'shared') {
      onToast?.('Sent pulsing neon logo + link!');
    } else if (result === 'downloaded') {
      onToast?.('Pulsing neon logo clip saved & link copied — attach to WhatsApp!');
    } else {
      onToast?.(`Copied link for "${shareTitle}"`);
    }
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentDraft.trim();
    if (!trimmed) return;
    addTargetComment(targetId, authorName, trimmed);
    setCommentDraft('');
    onToast?.('Comment posted!');
  };

  const handlePostReply = (e: React.FormEvent, commentId: string) => {
    e.preventDefault();
    const trimmed = replyDraft.trim();
    if (!trimmed) return;
    addCommentReply(targetId, commentId, authorName, trimmed);
    setReplyDraft('');
    setReplyOpenFor(null);
  };

  return (
    <div className="space-y-2">
      {/* Reactions / Counts Summary Row */}
      {!compact && (totalLikes > 0 || allComments.length > 0 || totalShares > 0) && (
        <div className="flex items-center justify-between gap-2 text-[11px] text-[#526562] px-1">
          <span className="inline-flex items-center gap-1 font-mono-num">
            <span>{activeReactionMeta ? `${activeReactionMeta.emoji} ` : '👍🔥 '}</span>
            {totalLikes.toLocaleString()} {state.myReaction ? '(incl. you)' : ''}
          </span>
          <div className="flex items-center gap-2.5 font-mono-num">
            {allComments.length > 0 && (
              <button
                type="button"
                onClick={() => setCommentsOpen((v) => !v)}
                className="hover:underline cursor-pointer"
              >
                {allComments.length} {allComments.length === 1 ? 'comment' : 'comments'}
              </button>
            )}
            {totalShares > 0 && <span>{totalShares} shares</span>}
          </div>
        </div>
      )}

      {/* Action Buttons Row */}
      <div className="relative flex items-center justify-between gap-1 border-t border-[#F1ECE1] pt-2 text-xs">
        {/* Like / Multi-Reaction Trigger */}
        <div
          className="relative flex-1"
          onMouseEnter={() => setPickerOpen(true)}
          onMouseLeave={() => setPickerOpen(false)}
        >
          {pickerOpen && (
            <div
              role="menu"
              aria-label="Choose reaction"
              className="absolute bottom-full left-0 mb-1.5 z-30 flex items-center gap-1 px-2 py-1.5 rounded-full bg-white border border-[#E3DAC9] shadow-xl"
            >
              {REACTIONS.map((r) => (
                <button
                  key={r.id}
                  type="button"
                  title={r.label}
                  aria-label={r.label}
                  onClick={() => handleReact(r.id)}
                  className={`w-8 h-8 rounded-full flex items-center justify-center text-base hover:scale-125 transition-transform cursor-pointer ${
                    state.myReaction === r.id ? 'bg-[#FAF7F0] ring-1 ring-[#0F766E]' : ''
                  }`}
                >
                  {r.emoji}
                </button>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={handlePrimaryLike}
            className={`w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              activeReactionMeta
                ? `bg-[#FAF7F0] ${activeReactionMeta.colorClass}`
                : 'text-[#526562] hover:bg-[#FAF7F0] hover:text-[#0B2523]'
            }`}
          >
            {activeReactionMeta ? (
              <span className="text-sm leading-none">{activeReactionMeta.emoji}</span>
            ) : (
              <ThumbsUp className="w-3.5 h-3.5" />
            )}
            <span>{activeReactionMeta ? activeReactionMeta.label : 'Like'}</span>
            {compact && totalLikes > 0 && (
              <span className="font-mono-num text-[11px] opacity-80">{totalLikes}</span>
            )}
          </button>
        </div>

        {/* Comment Trigger */}
        <button
          type="button"
          onClick={() => {
            setCommentsOpen((v) => !v);
            setShareOpen(false);
          }}
          className={`flex-1 inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
            commentsOpen
              ? 'bg-[#FAF7F0] text-[#0F766E]'
              : 'text-[#526562] hover:bg-[#FAF7F0] hover:text-[#0B2523]'
          }`}
        >
          <MessageCircle className="w-3.5 h-3.5" />
          <span>Comment</span>
          {allComments.length > 0 && (
            <span className="font-mono-num text-[11px] opacity-80">
              {allComments.length}
            </span>
          )}
        </button>

        {/* Share Menu Trigger */}
        <div className="relative flex-1">
          <button
            type="button"
            onClick={() => {
              setShareOpen((v) => !v);
              setPickerOpen(false);
            }}
            className={`w-full inline-flex items-center justify-center gap-1.5 py-1.5 px-2 rounded-lg font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              shareOpen
                ? 'bg-[#FAF7F0] text-[#0F766E]'
                : 'text-[#526562] hover:bg-[#FAF7F0] hover:text-[#0B2523]'
            }`}
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
            {compact && totalShares > 0 && (
              <span className="font-mono-num text-[11px] opacity-80">{totalShares}</span>
            )}
          </button>

          {shareOpen && (
            <div className="absolute bottom-full right-0 mb-1.5 z-30 w-60 p-2 rounded-xl bg-white border border-[#E3DAC9] shadow-xl space-y-1 text-xs">
              <div className="flex items-center gap-2.5 px-2 py-1.5 pb-2 border-b border-[#EFE9DC]">
                <img
                  src="/assets/aistudio/logo_neon_pulse.gif"
                  alt="BezzlePulse Pulsing Neon Logo"
                  className="bezzle-neon-emblem w-8 h-8 rounded-lg object-cover bg-[#041412] border shrink-0"
                />
                <div className="min-w-0 flex-1 text-left">
                  <p className="text-[11px] font-bold text-[#0B2523] truncate">
                    BezzlePulse Share Link
                  </p>
                  <p className="text-[10px] text-[#526562] truncate">
                    {shareTitle}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => void handleSharePulsingLogo()}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left font-semibold text-white bg-gradient-to-r from-[#0B2523] via-[#0F766E] to-[#0B2523] hover:opacity-95 cursor-pointer shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#F59E0B] shrink-0" />
                <span>Send Pulsing Logo + Link</span>
              </button>
              <button
                type="button"
                onClick={handleCopyShare}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-left text-[#0B2523] hover:bg-[#FAF7F0] cursor-pointer"
              >
                <Copy className="w-3.5 h-3.5 text-[#0F766E]" />
                Copy Link
              </button>
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareTitle} — ${resolvedShareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSocialShareClick}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#0B2523] hover:bg-[#FAF7F0]"
              >
                <span>💬</span>
                WhatsApp
              </a>
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(resolvedShareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSocialShareClick}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#0B2523] hover:bg-[#FAF7F0]"
              >
                <span>📘</span>
                Facebook
              </a>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(shareTitle)}&url=${encodeURIComponent(resolvedShareUrl)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSocialShareClick}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#0B2523] hover:bg-[#FAF7F0]"
              >
                <span>𝕏</span>
                X / Twitter
              </a>
              <a
                href={`https://t.me/share/url?url=${encodeURIComponent(resolvedShareUrl)}&text=${encodeURIComponent(shareTitle)}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleSocialShareClick}
                className="flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[#0B2523] hover:bg-[#FAF7F0]"
              >
                <span>✈️</span>
                Telegram
              </a>
            </div>
          )}
        </div>

        {/* Bookmark / Save */}
        <button
          type="button"
          onClick={handleSave}
          title={state.saved ? 'Saved' : 'Save'}
          aria-label={state.saved ? 'Remove bookmark' : 'Save item'}
          className={`p-1.5 rounded-lg transition-colors cursor-pointer shrink-0 ${
            state.saved
              ? 'bg-amber-50 text-[#D97706]'
              : 'text-[#526562] hover:bg-[#FAF7F0] hover:text-[#0B2523]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${state.saved ? 'fill-[#D97706]' : ''}`} />
        </button>
      </div>

      {/* Expandable Comments + Replies Drawer */}
      {commentsOpen && (
        <div className="rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] p-3 space-y-2.5">
          {allComments.length === 0 ? (
            <p className="text-[11px] text-[#526562]">
              No comments yet—be the first to drop a reaction or shoutout.
            </p>
          ) : (
            <div className="space-y-2 max-h-56 overflow-y-auto pr-0.5">
              {allComments.map((c) => (
                <div key={c.id} className="space-y-1.5">
                  <div className="bg-white border border-[#E3DAC9] rounded-xl px-3 py-2 text-xs">
                    <div className="flex items-center justify-between gap-2">
                      <div>
                        <span className="font-semibold text-[#0B2523]">{c.author}</span>{' '}
                        <span className="text-[11px] text-[#526562]">
                          · {formatShortAge(c.createdAtMs)}
                        </span>
                      </div>
                      {c.isMine && (
                        <button
                          type="button"
                          onClick={() => deleteTargetComment(targetId, c.id)}
                          aria-label="Delete comment"
                          className="text-[#8DA29E] hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      )}
                    </div>
                    <p className="text-[#1F3532] mt-0.5 leading-snug">{c.text}</p>
                    <div className="flex items-center gap-3 mt-1 text-[11px] text-[#526562]">
                      <button
                        type="button"
                        onClick={() => toggleCommentLike(targetId, c.id)}
                        className={`inline-flex items-center gap-1 font-medium cursor-pointer ${
                          c.likedByMe ? 'text-rose-600' : 'hover:text-[#0B2523]'
                        }`}
                      >
                        <Heart className={`w-3 h-3 ${c.likedByMe ? 'fill-rose-600' : ''}`} />
                        {c.likes > 0 ? c.likes : 'Like'}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setReplyOpenFor(replyOpenFor === c.id ? null : c.id)
                        }
                        className="font-medium hover:text-[#0B2523] cursor-pointer"
                      >
                        Reply
                      </button>
                    </div>
                  </div>

                  {/* Nested Replies */}
                  {c.replies && c.replies.length > 0 && (
                    <div className="ml-5 space-y-1 border-l-2 border-[#E3DAC9] pl-2.5">
                      {c.replies.map((r) => (
                        <div
                          key={r.id}
                          className="bg-white/90 border border-[#E3DAC9] rounded-lg px-2.5 py-1.5 text-[11px]"
                        >
                          <span className="font-semibold text-[#0B2523]">{r.author}</span>{' '}
                          <span className="text-[#526562]">· {formatShortAge(r.createdAtMs)}</span>
                          <p className="text-[#1F3532] mt-0.5">{r.text}</p>
                          <button
                            type="button"
                            onClick={() => toggleReplyLike(targetId, c.id, r.id)}
                            className={`inline-flex items-center gap-1 mt-0.5 font-medium cursor-pointer ${
                              r.likedByMe ? 'text-rose-600' : 'text-[#526562] hover:text-[#0B2523]'
                            }`}
                          >
                            <Heart className={`w-2.5 h-2.5 ${r.likedByMe ? 'fill-rose-600' : ''}`} />
                            {r.likes > 0 ? r.likes : 'Like'}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  {replyOpenFor === c.id && (
                    <form
                      onSubmit={(e) => handlePostReply(e, c.id)}
                      className="ml-5 flex items-center gap-1.5"
                    >
                      <input
                        type="text"
                        value={replyDraft}
                        onChange={(e) => setReplyDraft(e.target.value)}
                        placeholder={`Reply to ${c.author}...`}
                        className="flex-1 px-2.5 py-1 rounded-lg bg-white border border-[#E3DAC9] text-[11px] text-[#0B2523] focus:outline-2 focus:outline-[#0F766E]"
                      />
                      <button
                        type="submit"
                        className="px-2.5 py-1 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-[11px] font-semibold cursor-pointer"
                      >
                        Reply
                      </button>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* New Comment Input */}
          <form onSubmit={handlePostComment} className="flex items-center gap-2">
            <input
              type="text"
              value={commentDraft}
              onChange={(e) => setCommentDraft(e.target.value)}
              placeholder="Write a comment..."
              maxLength={280}
              className="flex-1 px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-xs text-[#0B2523] focus:outline-2 focus:outline-[#0F766E]"
            />
            <button
              type="submit"
              disabled={!commentDraft.trim()}
              aria-label="Send comment"
              className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold disabled:opacity-45 cursor-pointer shrink-0"
            >
              <Send className="w-3 h-3" />
              Post
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
