import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Coins,
  Film,
  Heart,
  Home,
  Image as ImageIcon,
  MapPin,
  MessageCircle,
  Music2,
  Pause,
  Play,
  Plus,
  Radio,
  Search,
  Send,
  Settings,
  Share2,
  Sparkles,
  Type,
  Upload,
  User,
  Video,
  Wand2,
  X,
} from 'lucide-react';
import { PULSE_REELS_CATALOG } from '../data/pulseReels';
import { JAMAICAN_SOUNDTRACKS } from '../data/soundtracks';
import type {
  ChatThread,
  Friendship,
  NavTab,
  PublicProfile,
  SocialPost,
  StoryItem,
} from '../types';
import type { OutgoingCallTarget } from './CallOverlay';
import { SocialConnectHub, type SocialSubTab } from './SocialConnectHub';
import { BezzleWaveLiveStage } from './BezzleWaveLiveStage';

type WaveScreen = 'wave' | 'live' | 'earn' | 'create' | 'profile' | 'connect';

interface WaveItem {
  id: string;
  title: string;
  authorName: string;
  authorHandle: string;
  authorAvatarUrl: string;
  verified: boolean;
  youtubeId?: string;
  videoUrl?: string;
  posterUrl: string;
  caption: string;
  hashtags: string[];
  soundTitle: string;
  location: string;
  likes: number;
  comments: number;
  shares: number;
  viewsLabel: string;
  rewardBp: number;
  filterCss?: string;
  overlayText?: string;
  isUserCreated?: boolean;
}

interface EarningEntry {
  id: string;
  label: string;
  detail: string;
  bp: number;
  timeLabel: string;
}

interface WaveComment {
  id: string;
  author: string;
  text: string;
  timeLabel: string;
}

interface BeZzleWaveAppProps {
  isFirebaseSignedIn: boolean;
  currentUserId: string | null;
  currentUserName: string;
  myProfile: PublicProfile | null;
  publicProfiles: PublicProfile[];
  stories: StoryItem[];
  socialPosts: SocialPost[];
  friendships: Friendship[];
  chatThreads: ChatThread[];
  initialSubTab?: SocialSubTab;
  bpBalance: number;
  rewardBalanceUsd: number;
  onAwardPoints?: (ptsDelta: number, bpDelta: number, label: string) => void;
  onOpenConnect: () => void;
  onStartCall: (target: OutgoingCallTarget) => void;
  onBackHome: () => void;
  onToast: (msg: string) => void;
  onNavigateTab?: (tab: NavTab) => void;
  onJumpToOgRadio?: () => void;
  isOgRadioPlaying?: boolean;
}

const STORAGE_CUSTOM_WAVES_KEY = 'bezzlewave_custom_waves_v1';
const STORAGE_EARNINGS_KEY = 'bezzlewave_recent_earnings_v1';
const STORAGE_LIKED_KEY = 'bezzlewave_liked_ids_v1';
const STORAGE_COMMENTS_KEY = 'bezzlewave_comments_v1';

const FILTER_PRESETS = [
  { id: 'original', label: 'Original', css: 'none' },
  { id: 'neon', label: 'Kingston Neon', css: 'contrast(1.15) saturate(1.45) hue-rotate(-8deg)' },
  { id: 'gold', label: 'Golden Hour', css: 'sepia(0.28) saturate(1.35) brightness(1.06)' },
  { id: 'midnight', label: 'Midnight', css: 'contrast(1.22) brightness(0.92) saturate(1.2)' },
  { id: 'emerald', label: 'Emerald', css: 'saturate(1.3) hue-rotate(14deg) contrast(1.08)' },
];

const SUGGESTED_HASHTAGS = [
  '#Jamaica',
  '#Dancehall',
  '#BezzleWave',
  '#Kingston',
  '#777',
  '#IslandVibes',
  '#FYP',
];

function BezzleWaveWordmark({ compact = false }: { compact?: boolean }) {
  return (
    <span className="relative inline-flex items-center select-none shrink-0">
      <svg
        viewBox="0 0 210 42"
        className={compact ? 'h-6 w-auto' : 'h-7 sm:h-8 w-auto'}
        aria-label="BEZZLEWAVE"
      >
        <defs>
          <linearGradient id="bwWaveGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#22D3EE" />
            <stop offset="48%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F5C542" />
          </linearGradient>
        </defs>
        <path
          d="M8 22 C 30 6, 55 34, 80 14 C 102 -2, 128 36, 154 12 C 174 -4, 194 28, 204 18"
          fill="none"
          stroke="url(#bwWaveGrad)"
          strokeWidth="3"
          strokeLinecap="round"
          opacity="0.92"
        />
        <text
          x="2"
          y="33"
          fontFamily="Plus Jakarta Sans, system-ui, sans-serif"
          fontWeight="900"
          fontSize="24"
          letterSpacing="0.5"
          fill="#FFFFFF"
        >
          BEZZLE
          <tspan fill="url(#bwWaveGrad)">WAVE</tspan>
        </text>
      </svg>
    </span>
  );
}

function GoldBpCoin({ size = 'md' }: { size?: 'sm' | 'md' | 'xl' }) {
  const cls =
    size === 'sm'
      ? 'w-5 h-5 text-[8px]'
      : size === 'xl'
        ? 'w-20 h-20 sm:w-24 sm:h-24 text-2xl sm:text-3xl ring-4 ring-amber-300/40 shadow-[0_0_40px_rgba(245,197,66,0.55)]'
        : 'w-9 h-9 text-xs ring-2 ring-amber-300/50 shadow-[0_0_16px_rgba(245,197,66,0.45)]';
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full bg-gradient-to-br from-yellow-200 via-amber-400 to-amber-600 text-[#1F1300] font-black tracking-tight shrink-0 ${cls}`}
    >
      BP
    </span>
  );
}

function buildInitialWaves(): WaveItem[] {
  const baseCatalog: WaveItem[] = PULSE_REELS_CATALOG.slice(0, 14).map((reel, idx) => ({
    id: reel.id,
    title: reel.title,
    authorName: reel.authorName,
    authorHandle: reel.authorHandle.replace(/^@/, ''),
    authorAvatarUrl: reel.authorAvatarUrl || '/assets/aistudio/logo_neon_pulse.gif',
    verified: Boolean(reel.verified),
    youtubeId: reel.youtubeId,
    videoUrl: reel.videoUrl,
    posterUrl: reel.posterUrl || '/assets/aistudio/logo_neon_pulse.gif',
    caption: reel.caption,
    hashtags: reel.hashtags.slice(0, 5),
    soundTitle: `${reel.soundTrackTitle} · ${reel.soundTrackArtist}`,
    location: 'Kingston, Jamaica',
    likes: reel.likesCount,
    comments: reel.commentsCount,
    shares: reel.sharesCount,
    viewsLabel: reel.viewsLabel || `${Math.max(1, Math.round(reel.viewsCount / 1000))}K`,
    rewardBp: reel.rewardXp || 180 + (idx % 4) * 30,
  }));

  try {
    const raw = localStorage.getItem(STORAGE_CUSTOM_WAVES_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as WaveItem[];
      if (Array.isArray(parsed) && parsed.length > 0) {
        return [...parsed, ...baseCatalog];
      }
    }
  } catch {
    // ignore storage read error
  }
  return baseCatalog;
}

export function BeZzleWaveApp({
  isFirebaseSignedIn,
  currentUserId,
  currentUserName,
  myProfile,
  publicProfiles,
  stories,
  socialPosts,
  friendships,
  chatThreads,
  initialSubTab = 'feed',
  bpBalance,
  rewardBalanceUsd,
  onAwardPoints,
  onOpenConnect,
  onStartCall,
  onBackHome,
  onToast,
  onNavigateTab,
  onJumpToOgRadio,
  isOgRadioPlaying = false,
}: BeZzleWaveAppProps) {
  const [screen, setScreen] = useState<WaveScreen>(() =>
    initialSubTab === 'chats' || initialSubTab === 'friends' ? 'connect' : 'wave',
  );
  const [feedMode, setFeedMode] = useState<'wave' | 'pulse'>('wave');
  const [waves, setWaves] = useState<WaveItem[]>(buildInitialWaves);
  const [activeWaveIndex, setActiveWaveIndex] = useState(0);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCommentDrawerOpen, setIsCommentDrawerOpen] = useState(false);
  const [commentDraft, setCommentDraft] = useState('');
  const [profileTab, setProfileTab] = useState<'waves' | 'liked'>('waves');
  const [isFollowingProfile, setIsFollowingProfile] = useState(false);

  const [likedIds, setLikedIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_LIKED_KEY);
      const parsed = raw ? (JSON.parse(raw) as string[]) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [bookmarkedIds, setBookmarkedIds] = useState<string[]>([]);

  const [commentsByWave, setCommentsByWave] = useState<Record<string, WaveComment[]>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_COMMENTS_KEY);
      return raw ? (JSON.parse(raw) as Record<string, WaveComment[]>) : {};
    } catch {
      return {};
    }
  });

  const [recentEarnings, setRecentEarnings] = useState<EarningEntry[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_EARNINGS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as EarningEntry[];
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return [
      { id: 'e-1', label: 'Wave Engagement Bonus', detail: 'Tip & watch streak', bp: 10, timeLabel: 'Just now' },
      { id: 'e-2', label: 'Share to Diaspora', detail: 'Nora vs ARU Ep. 002', bp: 5, timeLabel: '4m ago' },
      { id: 'e-3', label: 'Comment Reward', detail: 'DARK: Bloodline 777', bp: 5, timeLabel: '12m ago' },
      { id: 'e-4', label: 'Heart Like Reward', detail: 'Zidan Xqlusiv · FREE FLOW', bp: 2, timeLabel: '18m ago' },
    ];
  });

  // Create Remix Studio state
  const [remixMediaUrl, setRemixMediaUrl] = useState<string>(
    '/assets/aistudio/IMG-20261230-WA0020_c8a5fa32.jpg',
  );
  const [remixMediaType, setRemixMediaType] = useState<'image' | 'video'>('image');
  const [remixCaption, setRemixCaption] = useState('Watch Engage Earn! Kingston vibes');
  const [remixHashtags, setRemixHashtags] = useState<string[]>(['#Jamaica', '#Dancehall', '#BezzleWave']);
  const [remixSoundIdx, setRemixSoundIdx] = useState(0);
  const [remixTool, setRemixTool] = useState<'effects' | 'filters' | 'music' | 'text' | 'cover'>('filters');
  const [selectedFilterId, setSelectedFilterId] = useState('neon');
  const [remixOverlayText, setRemixOverlayText] = useState('');
  const [customTagInput, setCustomTagInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (initialSubTab === 'chats' || initialSubTab === 'friends') {
      setScreen('connect');
    } else if (initialSubTab === 'profile') {
      setScreen('profile');
    }
  }, [initialSubTab]);

  // Persist custom state safely
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_LIKED_KEY, JSON.stringify(likedIds));
    } catch {
      // ignore
    }
  }, [likedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_EARNINGS_KEY, JSON.stringify(recentEarnings.slice(0, 20)));
    } catch {
      // ignore
    }
  }, [recentEarnings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_COMMENTS_KEY, JSON.stringify(commentsByWave));
    } catch {
      // ignore
    }
  }, [commentsByWave]);

  const filteredWaves = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let list = waves;
    if (feedMode === 'pulse') {
      list = [...waves].sort((a, b) => b.likes - a.likes);
    }
    if (!q) return list;
    return list.filter(
      (w) =>
        w.title.toLowerCase().includes(q) ||
        w.authorName.toLowerCase().includes(q) ||
        w.authorHandle.toLowerCase().includes(q) ||
        w.caption.toLowerCase().includes(q) ||
        w.hashtags.some((t) => t.toLowerCase().includes(q)),
    );
  }, [waves, searchQuery, feedMode]);

  const safeIndex =
    filteredWaves.length === 0 ? 0 : Math.min(activeWaveIndex, filteredWaves.length - 1);
  const currentWave = filteredWaves[safeIndex] || waves[0];

  const logEarning = (label: string, detail: string, bp: number) => {
    const entry: EarningEntry = {
      id: `earn-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      label,
      detail,
      bp,
      timeLabel: 'Just now',
    };
    setRecentEarnings((prev) => [entry, ...prev].slice(0, 20));
    onAwardPoints?.(bp, bp, label);
    if (!onAwardPoints) {
      onToast(`+${bp} BP · ${label}`);
    }
  };

  const handleToggleLike = (wave: WaveItem) => {
    const alreadyLiked = likedIds.includes(wave.id);
    setLikedIds((prev) =>
      alreadyLiked ? prev.filter((id) => id !== wave.id) : [...prev, wave.id],
    );
    setWaves((prev) =>
      prev.map((w) =>
        w.id === wave.id ? { ...w, likes: Math.max(0, w.likes + (alreadyLiked ? -1 : 1)) } : w,
      ),
    );
    if (!alreadyLiked) {
      logEarning('Like Reward', wave.authorName.slice(0, 26), 2);
    }
  };

  const handleShareWave = async (wave: WaveItem) => {
    const url = wave.youtubeId
      ? `https://www.youtube.com/watch?v=${wave.youtubeId}`
      : 'https://bezzlepulse.tech/?tab=social';
    const text = `${wave.title} on BEZZLEWAVE — Watch · Engage · Earn 777!`;
    try {
      if (navigator.share) {
        await navigator.share({ title: wave.title, text, url });
      } else if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(`${text} ${url}`);
      }
    } catch {
      // user canceled share
    }
    setWaves((prev) =>
      prev.map((w) => (w.id === wave.id ? { ...w, shares: w.shares + 1 } : w)),
    );
    logEarning('Share Reward', wave.title.slice(0, 28), 5);
  };

  const handleTipWave = (wave: WaveItem) => {
    logEarning('Tip BP Bonus', `Tipped @${wave.authorHandle}`, 10);
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = commentDraft.trim();
    if (!text || !currentWave) return;
    const newComment: WaveComment = {
      id: `cmt-${Date.now()}`,
      author: currentUserName || 'Member',
      text,
      timeLabel: 'Just now',
    };
    setCommentsByWave((prev) => ({
      ...prev,
      [currentWave.id]: [newComment, ...(prev[currentWave.id] || [])],
    }));
    setWaves((prev) =>
      prev.map((w) => (w.id === currentWave.id ? { ...w, comments: w.comments + 1 } : w)),
    );
    setCommentDraft('');
    logEarning('Comment Reward', `Commented on @${currentWave.authorHandle}`, 5);
  };

  const handleSelectRemixFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const objectUrl = URL.createObjectURL(file);
    setRemixMediaUrl(objectUrl);
    setRemixMediaType(file.type.startsWith('video/') ? 'video' : 'image');
    onToast(`Loaded ${file.name} into Create Remix!`);
  };

  const handlePostToWave = () => {
    const caption = remixCaption.trim();
    if (!caption) {
      onToast('Add a caption before posting to Wave.');
      return;
    }
    const chosenSound = JAMAICAN_SOUNDTRACKS[remixSoundIdx] || JAMAICAN_SOUNDTRACKS[0];
    const chosenFilter =
      FILTER_PRESETS.find((f) => f.id === selectedFilterId)?.css || 'none';
    const newWave: WaveItem = {
      id: `wave-user-${Date.now()}`,
      title: caption.slice(0, 60),
      authorName: myProfile?.displayName || currentUserName || 'Bezzle Pulse',
      authorHandle: (myProfile?.handle || currentUserName || 'bezzlepulse')
        .toLowerCase()
        .replace(/[^a-z0-9_]/g, ''),
      authorAvatarUrl: myProfile?.avatarUrl || '/assets/aistudio/logo_neon_pulse.gif',
      verified: true,
      videoUrl: remixMediaType === 'video' ? remixMediaUrl : undefined,
      posterUrl: remixMediaType === 'image' ? remixMediaUrl : '/assets/aistudio/logo_neon_pulse.gif',
      caption,
      hashtags: remixHashtags,
      soundTitle: `${chosenSound.title} · ${chosenSound.artist}`,
      location: myProfile?.parishOrCity || 'Kingston, Jamaica',
      likes: 1,
      comments: 0,
      shares: 0,
      viewsLabel: 'New',
      rewardBp: 25,
      filterCss: chosenFilter,
      overlayText: remixOverlayText.trim() || undefined,
      isUserCreated: true,
    };

    setWaves((prev) => {
      const next = [newWave, ...prev];
      try {
        const persistable = next
          .filter((w) => w.isUserCreated && (!w.videoUrl || !w.videoUrl.startsWith('blob:')))
          .slice(0, 10);
        localStorage.setItem(STORAGE_CUSTOM_WAVES_KEY, JSON.stringify(persistable));
      } catch {
        // ignore quota errors
      }
      return next;
    });

    setActiveWaveIndex(0);
    setFeedMode('wave');
    setSearchQuery('');
    setIsPlayingEmbed(false);
    setScreen('wave');
    logEarning('Posted New Wave', caption.slice(0, 26), 25);
    onToast('Posted to BEZZLEWAVE live!');
  };

  const displayBp = Math.max(bpBalance, 0);
  const displayUsd = rewardBalanceUsd > 0 ? rewardBalanceUsd : displayBp * 0.01;
  const activeSound = JAMAICAN_SOUNDTRACKS[remixSoundIdx] || JAMAICAN_SOUNDTRACKS[0];
  const activeFilterCss =
    FILTER_PRESETS.find((f) => f.id === selectedFilterId)?.css || 'none';
  const profileGridWaves =
    profileTab === 'liked' ? waves.filter((w) => likedIds.includes(w.id)) : waves;

  const waveComments = currentWave ? commentsByWave[currentWave.id] || [] : [];

  return (
    <div
      id="bezzle-wave-app"
      className="relative rounded-3xl overflow-hidden bg-[#05080F] text-white border border-cyan-400/25 shadow-[0_24px_80px_-20px_rgba(34,211,238,0.28)]"
    >
      {/* Ambient Neon Backglow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 w-80 h-80 rounded-full bg-cyan-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-fuchsia-500/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 right-1/4 w-72 h-72 rounded-full bg-amber-400/10 blur-3xl"
      />

      {/* Top Promo Ribbon */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/10 bg-black/40 backdrop-blur-md">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold text-white transition-colors cursor-pointer shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <BezzleWaveWordmark />
          <span className="hidden md:inline-block text-xs text-cyan-200/80 font-medium truncate">
            Watch · Engage · Earn 👑 — Built for Jamaica to the world
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setScreen('earn')}
            className="inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full bg-gradient-to-r from-amber-500/25 to-yellow-400/15 border border-amber-400/50 text-xs font-black text-amber-200 hover:brightness-110 transition-all cursor-pointer tabular-nums"
            title="Open Earn Wallet"
          >
            <GoldBpCoin size="sm" />
            <span>{displayBp.toLocaleString()}</span>
            <Plus className="w-3 h-3 text-emerald-300" />
          </button>

          <button
            type="button"
            onClick={() => {
              setScreen('wave');
              setSearchOpen((prev) => !prev);
            }}
            aria-label="Search Waves"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setScreen((s) => (s === 'live' ? 'wave' : 'live'))}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-full text-[11px] font-black border transition-all cursor-pointer ${
              screen === 'live'
                ? 'bg-[#fe2c55] text-white border-rose-300 shadow-[0_0_16px_rgba(254,44,85,0.65)]'
                : 'bg-[#fe2c55]/90 hover:bg-[#fe2c55] text-white border-rose-400/60'
            }`}
            title="Go Live on BezzleWave"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
            <span>LIVE</span>
          </button>

          <button
            type="button"
            onClick={() => setScreen((s) => (s === 'connect' ? 'wave' : 'connect'))}
            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border transition-colors cursor-pointer ${
              screen === 'connect'
                ? 'bg-emerald-500 text-black border-emerald-400'
                : 'bg-white/10 hover:bg-white/20 text-emerald-200 border-emerald-400/40'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">DMs &amp; Calls</span>
          </button>
        </div>
      </div>

      {/* Desktop 4-Step Quick Pillars Bar */}
      <div className="relative z-10 hidden md:grid grid-cols-4 gap-2 px-6 pt-4 pb-1">
        {(
          [
            { id: 'wave', num: '01', title: 'WAVE', sub: 'Watch · Discover', accent: 'from-cyan-400 to-emerald-400' },
            { id: 'earn', num: '02', title: 'EARN WALLET', sub: 'Engage · BP · Cash out', accent: 'from-amber-300 to-yellow-500' },
            { id: 'create', num: '03', title: 'CREATE REMIX', sub: 'Upload · Remix · Post', accent: 'from-pink-400 to-violet-500' },
            { id: 'profile', num: '04', title: 'PROFILE', sub: '70/30 Creator Payout', accent: 'from-emerald-400 to-amber-300' },
          ] as const
        ).map((item) => {
          const active = screen === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setScreen(item.id)}
              className={`group flex items-center gap-3 p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                active
                  ? 'bg-white/10 border-cyan-400/60 shadow-[0_0_24px_-6px_rgba(34,211,238,0.45)]'
                  : 'bg-white/[0.03] border-white/10 hover:bg-white/[0.07]'
              }`}
            >
              <span
                className={`w-8 h-8 rounded-full bg-gradient-to-br ${item.accent} text-[#05080F] text-xs font-black flex items-center justify-center shrink-0`}
              >
                {item.num}
              </span>
              <span className="min-w-0">
                <span className="block text-xs font-black tracking-wider text-white truncate">
                  {item.title}
                </span>
                <span className="block text-[11px] text-white/60 truncate">{item.sub}</span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Content Stage */}
      <div className="relative z-10 px-3 sm:px-6 pt-4 pb-24">
        {/* SCREEN 01: WAVE (Vertical Creator Feed) */}
        {screen === 'wave' && (
          <div className="mx-auto max-w-md space-y-3">
            {searchOpen && (
              <div className="flex items-center gap-2 px-3 py-2 rounded-2xl bg-white/10 border border-white/20 backdrop-blur-md">
                <Search className="w-4 h-4 text-cyan-300 shrink-0" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setActiveWaveIndex(0);
                    setIsPlayingEmbed(false);
                  }}
                  placeholder="Search Waves, creators, #hashtags..."
                  className="w-full bg-transparent text-xs text-white placeholder:text-white/50 focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="text-white/60 hover:text-white cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            )}

            {/* Wave Phone Frame */}
            {currentWave && (
              <div className="relative rounded-[2rem] overflow-hidden border border-cyan-400/40 bg-black shadow-[0_0_50px_-10px_rgba(34,211,238,0.45)] aspect-[9/15] max-h-[680px] w-full flex flex-col justify-between">
                {/* Media Layer */}
                {isPlayingEmbed && currentWave.youtubeId ? (
                  <iframe
                    src={`https://www.youtube.com/embed/${currentWave.youtubeId}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
                    title={currentWave.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute inset-0 w-full h-full border-0 z-0"
                  />
                ) : isPlayingEmbed && currentWave.videoUrl ? (
                  <video
                    src={currentWave.videoUrl}
                    poster={currentWave.posterUrl}
                    controls
                    autoPlay
                    playsInline
                    style={{ filter: currentWave.filterCss || 'none' }}
                    className="absolute inset-0 w-full h-full object-cover z-0"
                  />
                ) : (
                  <>
                    <img
                      src={currentWave.posterUrl}
                      alt={currentWave.title}
                      style={{ filter: currentWave.filterCss || 'none' }}
                      className="absolute inset-0 w-full h-full object-cover z-0"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-black/65 z-0 pointer-events-none" />
                    {/* Play Tap Target */}
                    <button
                      type="button"
                      onClick={() => setIsPlayingEmbed(true)}
                      aria-label={`Play ${currentWave.title}`}
                      className="absolute inset-0 z-10 flex items-center justify-center group cursor-pointer"
                    >
                      <span className="w-16 h-16 rounded-full bg-black/55 border-2 border-cyan-300/80 backdrop-blur-sm flex items-center justify-center shadow-[0_0_30px_rgba(34,211,238,0.6)] group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                      </span>
                    </button>
                  </>
                )}

                {currentWave.overlayText && !isPlayingEmbed && (
                  <div className="absolute top-1/4 inset-x-6 z-10 text-center pointer-events-none">
                    <span className="inline-block px-3 py-1 rounded-xl bg-black/65 border border-cyan-300/50 text-base font-black text-white shadow-lg">
                      {currentWave.overlayText}
                    </span>
                  </div>
                )}

                {/* Top Wave / Pulse Switcher inside Phone */}
                <div className="relative z-20 flex items-center justify-center gap-6 pt-4 px-4">
                  {(['wave', 'pulse'] as const).map((mode) => (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => {
                        setFeedMode(mode);
                        setActiveWaveIndex(0);
                        setIsPlayingEmbed(false);
                      }}
                      className={`text-sm font-black pb-1 border-b-2 transition-all cursor-pointer drop-shadow ${
                        feedMode === mode
                          ? 'text-white border-cyan-300'
                          : 'text-white/60 border-transparent hover:text-white'
                      }`}
                    >
                      {mode === 'wave' ? 'Wave' : 'Pulse'}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingEmbed(false);
                      setScreen('live');
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#fe2c55] text-white text-[11px] font-black shadow-[0_0_14px_rgba(254,44,85,0.6)] hover:brightness-110 cursor-pointer"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                    LIVE
                  </button>
                  {isPlayingEmbed && (
                    <button
                      type="button"
                      onClick={() => setIsPlayingEmbed(false)}
                      className="absolute right-3 top-3 w-8 h-8 rounded-full bg-black/70 border border-white/25 text-white flex items-center justify-center cursor-pointer"
                      aria-label="Stop video"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Right Vertical Action Rail */}
                <div className="absolute right-3 bottom-24 z-20 flex flex-col items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => setScreen('profile')}
                    className="relative cursor-pointer"
                    title="View Creator Profile"
                  >
                    <img
                      src={currentWave.authorAvatarUrl}
                      alt={currentWave.authorName}
                      className="w-11 h-11 rounded-full object-cover border-2 border-cyan-300 shadow-lg bg-black"
                    />
                    <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-5 h-5 rounded-full bg-pink-500 text-white text-[10px] font-black flex items-center justify-center border border-black">
                      +
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleLike(currentWave)}
                    className="flex flex-col items-center gap-0.5 cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Heart
                        className={`w-5 h-5 ${
                          likedIds.includes(currentWave.id)
                            ? 'text-pink-500 fill-pink-500'
                            : 'text-white'
                        }`}
                      />
                    </span>
                    <span className="text-[10px] font-bold text-white drop-shadow tabular-nums">
                      {currentWave.likes.toLocaleString()}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsCommentDrawerOpen(true)}
                    className="flex flex-col items-center gap-0.5 cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <MessageCircle className="w-5 h-5 text-white" />
                    </span>
                    <span className="text-[10px] font-bold text-white drop-shadow tabular-nums">
                      {currentWave.comments.toLocaleString()}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => void handleShareWave(currentWave)}
                    className="flex flex-col items-center gap-0.5 cursor-pointer group"
                  >
                    <span className="w-10 h-10 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Share2 className="w-5 h-5 text-white" />
                    </span>
                    <span className="text-[10px] font-bold text-white drop-shadow tabular-nums">
                      {currentWave.shares.toLocaleString()}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      setBookmarkedIds((prev) =>
                        prev.includes(currentWave.id)
                          ? prev.filter((id) => id !== currentWave.id)
                          : [...prev, currentWave.id],
                      )
                    }
                    className="flex flex-col items-center gap-0.5 cursor-pointer"
                  >
                    <span className="w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/15 flex items-center justify-center">
                      <Bookmark
                        className={`w-4 h-4 ${
                          bookmarkedIds.includes(currentWave.id)
                            ? 'text-cyan-300 fill-cyan-300'
                            : 'text-white'
                        }`}
                      />
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => handleTipWave(currentWave)}
                    className="flex flex-col items-center gap-0.5 cursor-pointer hover:scale-110 transition-transform"
                    title="Tip Creator (+10 BP)"
                  >
                    <GoldBpCoin size="md" />
                    <span className="text-[10px] font-black text-amber-300 drop-shadow">
                      +10 BP
                    </span>
                  </button>
                </div>

                {/* Bottom Metadata Overlay */}
                <div className="relative z-20 p-4 pr-16 space-y-1.5 bg-gradient-to-t from-black/95 via-black/70 to-transparent">
                  <div className="flex items-center gap-1.5">
                    <span className="text-sm font-black text-white">@{currentWave.authorHandle}</span>
                    {currentWave.verified && <BadgeCheck className="w-4 h-4 text-cyan-400 fill-cyan-400/20" />}
                  </div>
                  <p className="text-xs text-white/90 line-clamp-2 leading-relaxed">
                    {currentWave.caption}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-0.5">
                    {currentWave.hashtags.slice(0, 4).map((tag) => (
                      <button
                        key={tag}
                        type="button"
                        onClick={() => {
                          setSearchQuery(tag);
                          setSearchOpen(true);
                          setActiveWaveIndex(0);
                        }}
                        className="text-[11px] font-bold text-cyan-300 hover:text-amber-300 cursor-pointer"
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                  <div className="flex items-center justify-between gap-2 pt-1 text-[11px] text-white/75">
                    <span className="inline-flex items-center gap-1 truncate">
                      <Music2 className="w-3.5 h-3.5 text-pink-400 shrink-0" />
                      <span className="truncate">{currentWave.soundTitle}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 shrink-0 text-amber-300/90 font-semibold">
                      <MapPin className="w-3 h-3" />
                      {currentWave.location}
                    </span>
                  </div>
                </div>

                {/* Inline Comments Drawer */}
                {isCommentDrawerOpen && (
                  <div className="absolute inset-x-0 bottom-0 z-30 max-h-[65%] rounded-t-3xl bg-[#0B101D]/95 backdrop-blur-xl border-t border-cyan-400/40 p-4 flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black text-white">
                        Comments ({currentWave.comments.toLocaleString()}) · +5 BP per comment
                      </span>
                      <button
                        type="button"
                        onClick={() => setIsCommentDrawerOpen(false)}
                        className="w-7 h-7 rounded-full bg-white/10 text-white flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="overflow-y-auto space-y-2.5 pr-1 flex-1 min-h-[90px]">
                      {waveComments.length === 0 ? (
                        <p className="text-xs text-white/50 text-center py-6">
                          Be the first to drop a comment &amp; earn +5 BP!
                        </p>
                      ) : (
                        waveComments.map((c) => (
                          <div key={c.id} className="p-2.5 rounded-xl bg-white/5 border border-white/10">
                            <div className="flex items-center justify-between text-[11px]">
                              <span className="font-bold text-cyan-300">@{c.author}</span>
                              <span className="text-white/40">{c.timeLabel}</span>
                            </div>
                            <p className="text-xs text-white/90 mt-1">{c.text}</p>
                          </div>
                        ))
                      )}
                    </div>
                    <form onSubmit={handleAddComment} className="flex items-center gap-2">
                      <input
                        type="text"
                        value={commentDraft}
                        onChange={(e) => setCommentDraft(e.target.value)}
                        placeholder="Add comment (+5 BP)..."
                        className="flex-1 px-3 py-2 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-cyan-400"
                      />
                      <button
                        type="submit"
                        className="w-9 h-9 rounded-xl bg-gradient-to-r from-cyan-400 to-emerald-400 text-[#05080F] flex items-center justify-center cursor-pointer shrink-0"
                      >
                        <Send className="w-4 h-4" />
                      </button>
                    </form>
                  </div>
                )}
              </div>
            )}

            {/* Prev / Next Wave Controls */}
            <div className="flex items-center justify-between gap-2 px-1">
              <button
                type="button"
                onClick={() => {
                  setIsPlayingEmbed(false);
                  setActiveWaveIndex((i) => (i - 1 + filteredWaves.length) % filteredWaves.length);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 border border-white/15 text-xs font-bold text-white cursor-pointer"
              >
                <ChevronUp className="w-4 h-4 text-cyan-300" />
                Prev Wave
              </button>
              <span className="text-[11px] font-mono text-white/60 px-2 tabular-nums">
                {safeIndex + 1} / {filteredWaves.length}
              </span>
              <button
                type="button"
                onClick={() => {
                  setIsPlayingEmbed(false);
                  setActiveWaveIndex((i) => (i + 1) % filteredWaves.length);
                }}
                className="flex-1 inline-flex items-center justify-center gap-1.5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500/30 to-pink-500/30 hover:brightness-110 border border-cyan-400/40 text-xs font-bold text-white cursor-pointer"
              >
                Next Wave
                <ChevronDown className="w-4 h-4 text-amber-300" />
              </button>
            </div>
          </div>
        )}

        {/* SCREEN LIVE: BEZZLEWAVE LIVE CAMERA + GIFTS + SHARE */}
        {screen === 'live' && (
          <BezzleWaveLiveStage
            fallbackPosterUrl={waves[0]?.posterUrl || '/assets/aistudio/logo_neon_pulse.gif'}
            creatorName={myProfile?.displayName || 'Bezzle Pulse'}
            onGift={(name, bp) => logEarning(`Live Gift: ${name}`, 'BezzleWave Live room', bp)}
            onToast={onToast}
            onClose={() => setScreen('wave')}
          />
        )}

        {/* SCREEN 02: EARN WALLET */}
        {screen === 'earn' && (
          <div className="mx-auto max-w-lg rounded-[2rem] border border-amber-400/45 bg-gradient-to-b from-[#0A101C] via-[#070B14] to-[#05080F] p-5 sm:p-6 shadow-[0_0_50px_-14px_rgba(245,197,66,0.38)] space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black tracking-tight bg-gradient-to-r from-amber-200 via-yellow-300 to-emerald-300 bg-clip-text text-transparent">
                  Earn Wallet
                </h2>
                <p className="text-xs text-white/65">Your engagement. Your earnings.</p>
              </div>
              <button
                type="button"
                onClick={() => onNavigateTab?.('analytics')}
                className="text-xs font-bold text-amber-300 hover:underline cursor-pointer"
              >
                Earnings ›
              </button>
            </div>

            {/* Glowing Total Balance Card */}
            <div className="relative overflow-hidden rounded-3xl p-5 bg-gradient-to-br from-[#0F2430] via-[#0D1A2B] to-[#1A1407] border border-amber-400/40 flex items-center justify-between gap-4">
              <div className="space-y-1.5 min-w-0">
                <p className="text-[11px] font-bold tracking-widest uppercase text-amber-200/80">
                  Total Balance
                </p>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-black text-white tabular-nums tracking-tight">
                    {displayBp.toLocaleString()}
                  </span>
                  <span className="text-sm font-black text-amber-300">BP</span>
                </div>
                <p className="text-xs font-mono text-white/75">
                  ≈ ${displayUsd.toFixed(2)} USD
                </p>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-[10px] font-bold text-emerald-300">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Ready to Cash Out
                </span>
              </div>
              <GoldBpCoin size="xl" />
            </div>

            {/* Earn per engagement */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-black uppercase tracking-wider text-white/90">
                  Earn per engagement
                </h3>
                <button
                  type="button"
                  onClick={() => setScreen('wave')}
                  className="text-[11px] font-semibold text-cyan-300 hover:underline cursor-pointer"
                >
                  Start earning ›
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: 'Like', bp: '+2 BP', icon: Heart, color: 'text-pink-400', bg: 'from-pink-500/20 to-rose-500/10 border-pink-400/30' },
                  { label: 'Comment', bp: '+5 BP', icon: MessageCircle, color: 'text-cyan-300', bg: 'from-cyan-500/20 to-sky-500/10 border-cyan-400/30' },
                  { label: 'Share', bp: '+5 BP', icon: Share2, color: 'text-emerald-300', bg: 'from-emerald-500/20 to-teal-500/10 border-emerald-400/30' },
                  { label: 'Tip', bp: '+10 BP', icon: Coins, color: 'text-amber-300', bg: 'from-amber-500/25 to-yellow-500/10 border-amber-400/40' },
                ].map((perk) => (
                  <button
                    key={perk.label}
                    type="button"
                    onClick={() => setScreen('wave')}
                    className={`rounded-2xl p-3 bg-gradient-to-b ${perk.bg} border flex flex-col items-center gap-1 hover:scale-105 transition-transform cursor-pointer`}
                  >
                    <perk.icon className={`w-5 h-5 ${perk.color}`} />
                    <span className="text-[11px] font-bold text-white">{perk.label}</span>
                    <span className={`text-[10px] font-black ${perk.color}`}>{perk.bp}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* 70/30 Creator Payout Split Bar */}
            <div className="rounded-2xl p-4 bg-white/[0.04] border border-amber-400/30 space-y-2">
              <div className="flex items-center justify-between text-xs font-bold">
                <span className="text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Creator Payout 70/30
                </span>
                <span className="text-white/75 text-[11px]">You 70% · Platform 30%</span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden">
                <div className="h-full w-[70%] rounded-full bg-gradient-to-r from-amber-300 via-yellow-400 to-emerald-400" />
              </div>
            </div>

            {/* Recent Earnings Ledger */}
            <div className="space-y-2">
              <h3 className="text-xs font-black uppercase tracking-wider text-white/90">
                Recent earnings
              </h3>
              <div className="space-y-2 max-h-52 overflow-y-auto pr-1">
                {recentEarnings.slice(0, 6).map((e) => (
                  <div
                    key={e.id}
                    className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/[0.04] border border-white/10"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{e.label}</p>
                      <p className="text-[10px] text-white/55 truncate">
                        {e.detail} · {e.timeLabel}
                      </p>
                    </div>
                    <span className="text-xs font-black text-amber-300 whitespace-nowrap shrink-0 tabular-nums">
                      +{e.bp} BP
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Cash Out + Remix Actions */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab?.('payouts')}
                className="py-3 rounded-2xl bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 text-[#1A1100] text-sm font-black shadow-lg hover:brightness-110 cursor-pointer"
              >
                Cash Out
              </button>
              <button
                type="button"
                onClick={() => setScreen('create')}
                className="py-3 rounded-2xl bg-gradient-to-r from-cyan-500/30 to-pink-500/30 border border-cyan-400/50 text-white text-sm font-black hover:brightness-110 cursor-pointer"
              >
                Remix
              </button>
            </div>
          </div>
        )}

        {/* SCREEN 03: CREATE REMIX */}
        {screen === 'create' && (
          <div className="mx-auto max-w-lg rounded-[2rem] border border-pink-400/45 bg-gradient-to-b from-[#0E0B1A] via-[#070B14] to-[#05080F] p-5 sm:p-6 shadow-[0_0_50px_-14px_rgba(236,72,153,0.38)] space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-2xl font-black tracking-tight">
                  Create{' '}
                  <span className="bg-gradient-to-r from-cyan-300 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                    Remix
                  </span>
                </h2>
                <p className="text-xs text-white/65">Upload Remix. Get Discovered.</p>
              </div>
              <button
                type="button"
                onClick={() => setScreen('wave')}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
              >
                Preview ›
              </button>
            </div>

            {/* Preview Stage */}
            <div className="relative rounded-2xl overflow-hidden border border-cyan-400/35 bg-black aspect-[16/10]">
              {remixMediaType === 'video' ? (
                <video
                  src={remixMediaUrl}
                  controls
                  playsInline
                  style={{ filter: activeFilterCss }}
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={remixMediaUrl}
                  alt="Remix preview"
                  style={{ filter: activeFilterCss }}
                  className="w-full h-full object-cover"
                />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/90 to-transparent flex items-end justify-between p-3">
                <div className="flex items-center gap-1 h-6">
                  {[40, 85, 55, 100, 70, 90, 45, 75, 60, 95, 50].map((h, idx) => (
                    <span
                      key={idx}
                      style={{ height: `${h}%` }}
                      className="w-1 rounded-full bg-gradient-to-t from-cyan-400 via-pink-400 to-amber-300 animate-pulse"
                    />
                  ))}
                </div>
                <span className="text-[10px] font-bold text-cyan-200 truncate max-w-[60%]">
                  ♪ {activeSound.title}
                </span>
              </div>
              {remixOverlayText.trim() && (
                <div className="pointer-events-none absolute top-3 inset-x-4 text-center">
                  <span className="inline-block px-3 py-1 rounded-xl bg-black/70 border border-pink-400/50 text-sm font-black text-white">
                    {remixOverlayText}
                  </span>
                </div>
              )}
            </div>

            {/* Upload Video / Remix Sound */}
            <input
              ref={fileInputRef}
              type="file"
              accept="video/*,image/*"
              onChange={handleSelectRemixFile}
              className="hidden"
            />
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-500 text-[#031712] text-xs font-black shadow-lg hover:brightness-110 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                Upload Video
              </button>
              <button
                type="button"
                onClick={() => {
                  setRemixTool('music');
                  setRemixSoundIdx((i) => (i + 1) % Math.min(10, JAMAICAN_SOUNDTRACKS.length));
                }}
                className="flex items-center justify-center gap-2 py-3 px-3 rounded-2xl bg-gradient-to-r from-pink-500 to-rose-500 text-white text-xs font-black shadow-lg hover:brightness-110 cursor-pointer"
              >
                <Music2 className="w-4 h-4" />
                Remix Sound
              </button>
            </div>

            {/* 5 Studio Tools */}
            <div className="grid grid-cols-5 gap-1.5">
              {(
                [
                  { id: 'effects', label: 'Effects', icon: Sparkles },
                  { id: 'filters', label: 'Filters', icon: Wand2 },
                  { id: 'music', label: 'Music', icon: Music2 },
                  { id: 'text', label: 'Text', icon: Type },
                  { id: 'cover', label: 'Cover', icon: ImageIcon },
                ] as const
              ).map(({ id, label, icon: Icon }) => (
                <button
                  key={id}
                  type="button"
                  onClick={() => setRemixTool(id)}
                  className={`py-2.5 rounded-xl border flex flex-col items-center gap-1 text-[10px] font-bold transition-colors cursor-pointer ${
                    remixTool === id
                      ? 'bg-pink-500/25 border-pink-400 text-white'
                      : 'bg-white/5 border-white/10 text-white/65 hover:text-white'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </button>
              ))}
            </div>

            {/* Active Studio Tool Control */}
            {(remixTool === 'filters' || remixTool === 'effects') && (
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {FILTER_PRESETS.map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedFilterId(preset.id)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap shrink-0 border cursor-pointer ${
                      selectedFilterId === preset.id
                        ? 'bg-cyan-400 text-[#05080F] border-cyan-300'
                        : 'bg-white/5 text-white/75 border-white/15'
                    }`}
                  >
                    {preset.label}
                  </button>
                ))}
              </div>
            )}

            {remixTool === 'music' && (
              <select
                value={remixSoundIdx}
                onChange={(e) => setRemixSoundIdx(Number(e.target.value))}
                className="w-full px-3 py-2.5 rounded-xl bg-[#0D1322] border border-cyan-400/40 text-xs text-white focus:outline-none"
              >
                {JAMAICAN_SOUNDTRACKS.slice(0, 12).map((t, idx) => (
                  <option key={t.id} value={idx}>
                    {t.title} — {t.artist}
                  </option>
                ))}
              </select>
            )}

            {remixTool === 'text' && (
              <input
                type="text"
                maxLength={48}
                value={remixOverlayText}
                onChange={(e) => setRemixOverlayText(e.target.value)}
                placeholder="Type neon text overlay on video..."
                className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-pink-400/40 text-xs text-white placeholder:text-white/45 focus:outline-none"
              />
            )}

            {/* Caption */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between text-[11px] text-white/60">
                <span>Caption</span>
                <span className="tabular-nums">{remixCaption.length}/150</span>
              </div>
              <textarea
                rows={2}
                maxLength={150}
                value={remixCaption}
                onChange={(e) => setRemixCaption(e.target.value)}
                placeholder="Describe your Wave remix..."
                className="w-full px-3 py-2.5 rounded-xl bg-white/10 border border-white/15 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-pink-400 resize-none"
              />
            </div>

            {/* Hashtags */}
            <div className="flex flex-wrap items-center gap-1.5">
              {SUGGESTED_HASHTAGS.map((tag) => {
                const selected = remixHashtags.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() =>
                      setRemixHashtags((prev) =>
                        selected ? prev.filter((t) => t !== tag) : [...prev, tag].slice(0, 6),
                      )
                    }
                    className={`px-2.5 py-1 rounded-full text-[11px] font-bold border cursor-pointer ${
                      selected
                        ? 'bg-pink-500/30 text-pink-200 border-pink-400/60'
                        : 'bg-white/5 text-white/65 border-white/15'
                    }`}
                  >
                    {tag}
                  </button>
                );
              })}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const raw = customTagInput.trim().replace(/^#/, '');
                  if (!raw) return;
                  const formatted = `#${raw}`;
                  if (!remixHashtags.includes(formatted)) {
                    setRemixHashtags((prev) => [...prev, formatted].slice(0, 7));
                  }
                  setCustomTagInput('');
                }}
                className="inline-flex items-center"
              >
                <input
                  type="text"
                  value={customTagInput}
                  onChange={(e) => setCustomTagInput(e.target.value)}
                  placeholder="+ Tag"
                  className="w-16 px-2 py-1 rounded-full bg-white/5 border border-white/15 text-[11px] text-white placeholder:text-white/45 focus:outline-none focus:border-cyan-400"
                />
              </form>
            </div>

            {/* Post to Wave Button */}
            <button
              type="button"
              onClick={handlePostToWave}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white text-sm font-black shadow-[0_0_28px_rgba(236,72,153,0.45)] hover:brightness-110 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Film className="w-4 h-4" />
              Post to Wave (+25 BP)
            </button>
          </div>
        )}

        {/* SCREEN 04: PROFILE */}
        {screen === 'profile' && (
          <div className="mx-auto max-w-lg rounded-[2rem] border border-amber-400/45 bg-gradient-to-b from-[#0A111C] via-[#070B14] to-[#05080F] p-5 sm:p-6 shadow-[0_0_50px_-14px_rgba(245,197,66,0.35)] space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5 min-w-0">
                <div className="p-0.5 rounded-full bg-gradient-to-tr from-cyan-400 via-emerald-400 to-amber-400 shrink-0">
                  <img
                    src={myProfile?.avatarUrl || '/assets/aistudio/logo_neon_pulse.gif'}
                    alt="Creator profile"
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#05080F] bg-black"
                  />
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="text-lg font-black text-white truncate">
                      {myProfile?.displayName || 'Bezzle Pulse'}
                    </h2>
                    <BadgeCheck className="w-4 h-4 text-cyan-400 shrink-0" />
                  </div>
                  <p className="text-xs text-white/65 truncate">
                    @{myProfile?.handle || 'bezzlepulse'}
                  </p>
                  <p className="text-[11px] text-amber-300/90 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" />
                    {myProfile?.parishOrCity || 'Kingston, Jamaica'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setScreen('connect')}
                title="Open DMs, Channels & Video Calls"
                className="w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 border border-white/15 flex items-center justify-center text-white cursor-pointer shrink-0"
              >
                <Settings className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-white/75">
              {myProfile?.bio || 'Dancehall · Remixes · Daily Vibes · Kingston to the World'}
            </p>

            {/* Follow + Tip BP Buttons */}
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setIsFollowingProfile((v) => !v);
                  onToast(isFollowingProfile ? 'Unfollowed creator.' : 'Following @bezzlepulse!');
                }}
                className={`py-2.5 rounded-xl text-xs font-black transition-all cursor-pointer ${
                  isFollowingProfile
                    ? 'bg-white/15 text-white border border-white/25'
                    : 'bg-gradient-to-r from-emerald-500 to-teal-400 text-[#031A14]'
                }`}
              >
                {isFollowingProfile ? 'Following' : 'Follow'}
              </button>
              <button
                type="button"
                onClick={() => logEarning('Tip BP Sent', 'Supported @bezzlepulse', 10)}
                className="py-2.5 rounded-xl bg-gradient-to-r from-amber-300 to-yellow-500 text-[#1A1100] text-xs font-black flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <Coins className="w-3.5 h-3.5" />
                Tip BP
              </button>
            </div>

            {/* 3 Metrics Row */}
            <div className="grid grid-cols-3 gap-2 text-center py-3 rounded-2xl bg-white/[0.04] border border-white/10">
              <div>
                <p className="text-lg font-black text-white tabular-nums">128K</p>
                <p className="text-[10px] uppercase tracking-wider text-white/55">Followers</p>
              </div>
              <div className="border-x border-white/10">
                <p className="text-lg font-black text-white tabular-nums">{waves.length}</p>
                <p className="text-[10px] uppercase tracking-wider text-white/55">Waves</p>
              </div>
              <div>
                <p className="text-lg font-black text-amber-300 tabular-nums">
                  {displayBp.toLocaleString()}
                </p>
                <p className="text-[10px] uppercase tracking-wider text-white/55">Earned BP</p>
              </div>
            </div>

            {/* Creator Payout 70/30 Banner */}
            <div className="rounded-2xl p-3.5 bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-emerald-500/15 border border-amber-400/40 flex items-center justify-between gap-2 text-xs">
              <span className="font-black text-amber-300">Creator Payout 70/30</span>
              <span className="text-white/80 text-[11px]">You earn 70% · Platform 30%</span>
            </div>

            {/* Waves | Liked Tabs */}
            <div className="grid grid-cols-2 border-b border-white/10">
              {(['waves', 'liked'] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setProfileTab(tab)}
                  className={`pb-2.5 text-xs font-black uppercase tracking-wider border-b-2 transition-colors cursor-pointer ${
                    profileTab === tab
                      ? 'text-white border-amber-400'
                      : 'text-white/50 border-transparent hover:text-white'
                  }`}
                >
                  {tab === 'waves' ? `Waves (${waves.length})` : `Liked (${likedIds.length})`}
                </button>
              ))}
            </div>

            {/* 3-Column Thumbnail Grid */}
            {profileGridWaves.length === 0 ? (
              <div className="py-10 text-center space-y-2">
                <p className="text-xs text-white/60">No liked Waves yet — tap hearts in Wave to earn +2 BP!</p>
                <button
                  type="button"
                  onClick={() => setScreen('wave')}
                  className="px-4 py-2 rounded-xl bg-cyan-400 text-[#05080F] text-xs font-black cursor-pointer"
                >
                  Watch Waves
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2">
                {profileGridWaves.slice(0, 9).map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      const idx = waves.findIndex((w) => w.id === item.id);
                      setSearchQuery('');
                      setFeedMode('wave');
                      setActiveWaveIndex(idx >= 0 ? idx : 0);
                      setIsPlayingEmbed(false);
                      setScreen('wave');
                    }}
                    className="relative aspect-[3/4] rounded-xl overflow-hidden border border-white/10 bg-black group cursor-pointer"
                  >
                    <img
                      src={item.posterUrl}
                      alt={item.title}
                      style={{ filter: item.filterCss || 'none' }}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-1.5 bg-gradient-to-t from-black/95 to-transparent flex items-center justify-between gap-1 text-[9px] font-black">
                      <span className="text-white inline-flex items-center gap-0.5">
                        <Play className="w-2.5 h-2.5 fill-white" />
                        {item.viewsLabel}
                      </span>
                      <span className="px-1 py-0.5 rounded bg-amber-400/90 text-[#1A1100]">
                        +{item.rewardBp}
                      </span>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* SCREEN 05: INTEGRATED DMs, CHANNELS, STORIES & LIVE VIDEO CALLS */}
        {screen === 'connect' && (
          <div className="bg-white rounded-3xl p-3 sm:p-5 text-[#0B2523]">
            <SocialConnectHub
              isFirebaseSignedIn={isFirebaseSignedIn}
              currentUserId={currentUserId}
              currentUserName={currentUserName}
              myProfile={myProfile}
              publicProfiles={publicProfiles}
              stories={stories}
              socialPosts={socialPosts}
              friendships={friendships}
              chatThreads={chatThreads}
              initialSubTab={initialSubTab === 'chats' || initialSubTab === 'friends' ? initialSubTab : 'chats'}
              onOpenConnect={onOpenConnect}
              onStartCall={onStartCall}
              onBackHome={() => setScreen('wave')}
              onToast={onToast}
              onNavigateTab={onNavigateTab}
              onJumpToSection={(sectionId) => {
                onNavigateTab?.('scenes');
                window.setTimeout(() => {
                  document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 120);
              }}
            />
          </div>
        )}
      </div>

      {/* Persistent Floating Bottom Navigation Bar (Matching Reference) */}
      <nav
        aria-label="BEZZLEWAVE Navigation"
        className="sticky bottom-0 z-30 mx-auto max-w-lg px-3 pb-3"
      >
        <div className="rounded-3xl bg-[#070C17]/95 backdrop-blur-xl border border-white/15 px-3 py-2 flex items-center justify-around shadow-[0_-6px_30px_rgba(0,0,0,0.6)]">
          <button
            type="button"
            onClick={() => setScreen('wave')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl cursor-pointer transition-colors ${
              screen === 'wave' ? 'text-cyan-300' : 'text-white/55 hover:text-white'
            }`}
          >
            <Home className="w-5 h-5" />
            <span className="text-[10px] font-bold">Wave</span>
          </button>

          <button
            type="button"
            onClick={() => setScreen('create')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl cursor-pointer transition-colors ${
              screen === 'create' ? 'text-pink-400' : 'text-white/55 hover:text-white'
            }`}
          >
            <Plus className="w-5 h-5" />
            <span className="text-[10px] font-bold">Create</span>
          </button>

          {/* Center Glowing Pulse Audio Button */}
          <button
            type="button"
            onClick={() => {
              if (onJumpToOgRadio) {
                onJumpToOgRadio();
              } else {
                setScreen('create');
              }
            }}
            title={isOgRadioPlaying ? 'Pause OG Radio 24/7' : 'Play Live OG Radio 24/7'}
            className={`-mt-6 w-14 h-14 rounded-full p-0.5 bg-gradient-to-tr from-cyan-400 via-emerald-400 to-amber-400 shadow-[0_0_24px_rgba(34,211,238,0.65)] hover:scale-105 transition-transform cursor-pointer ${
              isOgRadioPlaying ? 'animate-pulse' : ''
            }`}
          >
            <span className="w-full h-full rounded-full bg-[#06131A] flex items-center justify-center">
              {isOgRadioPlaying ? (
                <Pause className="w-5 h-5 text-amber-300" />
              ) : (
                <Radio className="w-5 h-5 text-cyan-300" />
              )}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setScreen('earn')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl cursor-pointer transition-colors ${
              screen === 'earn' ? 'text-amber-300' : 'text-white/55 hover:text-white'
            }`}
          >
            <Coins className="w-5 h-5" />
            <span className="text-[10px] font-bold">Earn</span>
          </button>

          <button
            type="button"
            onClick={() => setScreen('profile')}
            className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-xl cursor-pointer transition-colors ${
              screen === 'profile' ? 'text-emerald-300' : 'text-white/55 hover:text-white'
            }`}
          >
            <User className="w-5 h-5" />
            <span className="text-[10px] font-bold">Profile</span>
          </button>
        </div>
      </nav>
    </div>
  );
}
