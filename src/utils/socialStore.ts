export type ReactionType = 'like' | 'love' | 'fire' | 'wow' | 'haha' | 'celebrate';

export interface ReactionMeta {
  id: ReactionType;
  label: string;
  emoji: string;
  colorClass: string;
}

export const REACTIONS: ReactionMeta[] = [
  { id: 'like', label: 'Like', emoji: '👍', colorClass: 'text-[#0F766E]' },
  { id: 'love', label: 'Love', emoji: '❤️', colorClass: 'text-rose-600' },
  { id: 'fire', label: 'Fire', emoji: '🔥', colorClass: 'text-[#D97706]' },
  { id: 'wow', label: 'Wow', emoji: '😮', colorClass: 'text-amber-600' },
  { id: 'haha', label: 'Haha', emoji: '😂', colorClass: 'text-amber-600' },
  { id: 'celebrate', label: 'Celebrate', emoji: '🎉', colorClass: 'text-emerald-700' },
];

export interface SocialCommentReply {
  id: string;
  author: string;
  text: string;
  createdAtMs: number;
  likes: number;
  likedByMe?: boolean;
}

export interface SocialComment {
  id: string;
  author: string;
  text: string;
  createdAtMs: number;
  likes: number;
  likedByMe?: boolean;
  isMine?: boolean;
  replies: SocialCommentReply[];
}

export interface TargetSocialState {
  myReaction: ReactionType | null;
  saved: boolean;
  extraShares: number;
  comments: SocialComment[];
}

const STORAGE_KEY = 'bezzlepulse_social_store_v1';
const UPDATE_EVENT = 'bezzlepulse:social-update';

type SocialStoreMap = Record<string, TargetSocialState>;

function defaultState(): TargetSocialState {
  return {
    myReaction: null,
    saved: false,
    extraShares: 0,
    comments: [],
  };
}

function readStore(): SocialStoreMap {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as SocialStoreMap) : {};
  } catch {
    return {};
  }
}

function writeStore(store: SocialStoreMap) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore quota / privacy mode errors
  }
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent(UPDATE_EVENT));
  }
}

export function subscribeSocialStore(listener: () => void): () => void {
  if (typeof window === 'undefined') return () => undefined;
  window.addEventListener(UPDATE_EVENT, listener);
  window.addEventListener('storage', listener);
  return () => {
    window.removeEventListener(UPDATE_EVENT, listener);
    window.removeEventListener('storage', listener);
  };
}

export function getSocialState(targetId: string): TargetSocialState {
  const store = readStore();
  return store[targetId] ? { ...defaultState(), ...store[targetId] } : defaultState();
}

export function setTargetReaction(targetId: string, reaction: ReactionType | null) {
  const store = readStore();
  const cur = store[targetId] ? { ...defaultState(), ...store[targetId] } : defaultState();
  cur.myReaction = cur.myReaction === reaction ? null : reaction;
  store[targetId] = cur;
  writeStore(store);
}

export function toggleTargetSaved(targetId: string): boolean {
  const store = readStore();
  const cur = store[targetId] ? { ...defaultState(), ...store[targetId] } : defaultState();
  cur.saved = !cur.saved;
  store[targetId] = cur;
  writeStore(store);
  return cur.saved;
}

export function incrementTargetShares(targetId: string) {
  const store = readStore();
  const cur = store[targetId] ? { ...defaultState(), ...store[targetId] } : defaultState();
  cur.extraShares += 1;
  store[targetId] = cur;
  writeStore(store);
}

export function addTargetComment(targetId: string, author: string, text: string): SocialComment {
  const store = readStore();
  const cur = store[targetId] ? { ...defaultState(), ...store[targetId] } : defaultState();
  const comment: SocialComment = {
    id: `c-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    author: author.trim() || 'Island Explorer',
    text: text.trim(),
    createdAtMs: Date.now(),
    likes: 0,
    likedByMe: false,
    isMine: true,
    replies: [],
  };
  cur.comments = [...cur.comments, comment];
  store[targetId] = cur;
  writeStore(store);
  return comment;
}

export function deleteTargetComment(targetId: string, commentId: string) {
  const store = readStore();
  const cur = store[targetId];
  if (!cur) return;
  cur.comments = cur.comments.filter((c) => c.id !== commentId);
  store[targetId] = cur;
  writeStore(store);
}

export function toggleCommentLike(targetId: string, commentId: string) {
  const store = readStore();
  const cur = store[targetId];
  if (!cur) return;
  cur.comments = cur.comments.map((c) =>
    c.id === commentId
      ? {
          ...c,
          likedByMe: !c.likedByMe,
          likes: Math.max(0, c.likes + (c.likedByMe ? -1 : 1)),
        }
      : c,
  );
  store[targetId] = cur;
  writeStore(store);
}

export function addCommentReply(
  targetId: string,
  commentId: string,
  author: string,
  text: string,
) {
  const store = readStore();
  const cur = store[targetId];
  if (!cur) return;
  const reply: SocialCommentReply = {
    id: `r-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    author: author.trim() || 'Island Explorer',
    text: text.trim(),
    createdAtMs: Date.now(),
    likes: 0,
    likedByMe: false,
  };
  cur.comments = cur.comments.map((c) =>
    c.id === commentId ? { ...c, replies: [...(c.replies || []), reply] } : c,
  );
  store[targetId] = cur;
  writeStore(store);
}

export function toggleReplyLike(targetId: string, commentId: string, replyId: string) {
  const store = readStore();
  const cur = store[targetId];
  if (!cur) return;
  cur.comments = cur.comments.map((c) =>
    c.id === commentId
      ? {
          ...c,
          replies: (c.replies || []).map((r) =>
            r.id === replyId
              ? {
                  ...r,
                  likedByMe: !r.likedByMe,
                  likes: Math.max(0, r.likes + (r.likedByMe ? -1 : 1)),
                }
              : r,
          ),
        }
      : c,
  );
  store[targetId] = cur;
  writeStore(store);
}

export function formatShortAge(createdAtMs: number): string {
  const diffSec = Math.max(0, Math.floor((Date.now() - createdAtMs) / 1000));
  if (diffSec < 12) return 'Just now';
  if (diffSec < 60) return `${diffSec}s`;
  const mins = Math.floor(diffSec / 60);
  if (mins < 60) return `${mins}m`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h`;
  return `${Math.floor(hrs / 24)}d`;
}
