import { useEffect, useMemo, useRef, useState } from 'react';
import {
  addDoc,
  arrayUnion,
  collection,
  deleteDoc,
  doc,
  getDoc,
  limit,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import {
  ArrowLeft,
  Camera,
  Check,
  Gamepad2,
  Hash,
  Heart,
  ImagePlus,
  MapPin,
  MessageCircle,
  MessageSquarePlus,
  Phone,
  Plus,
  Radio,
  Reply,
  Search,
  Send,
  Share2,
  Trash2,
  UserCheck,
  UserPlus,
  Users,
  Video,
  X,
} from 'lucide-react';
import { db, handleFirestoreError, OperationType } from '../firebase';
import type {
  ChatMessage,
  ChatThread,
  Friendship,
  NavTab,
  PublicProfile,
  SocialComment,
  SocialPost,
  StoryBackdropTone,
  StoryItem,
} from '../types';
import { compressImageToDataUrl, formatTimeAgo } from '../utils/imageUpload';
import type { OutgoingCallTarget } from './CallOverlay';

export type SocialSubTab = 'feed' | 'chats' | 'friends' | 'profile' | 'apps';

interface SocialConnectHubProps {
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
  onOpenConnect: () => void;
  onStartCall: (target: OutgoingCallTarget) => void;
  onBackHome?: () => void;
  onToast: (msg: string) => void;
  onNavigateTab?: (tab: NavTab) => void;
  onJumpToSection?: (sectionId: string) => void;
}

const STORY_TONES: Record<StoryBackdropTone, string> = {
  sunset: 'from-[#D97706] via-[#B45309] to-[#7C2D12]',
  emerald: 'from-[#0F766E] via-[#0B3B35] to-[#071A18]',
  gold: 'from-[#F59E0B] via-[#D97706] to-[#78350F]',
  midnight: 'from-[#0F172A] via-[#1E293B] to-[#071A18]',
  coral: 'from-[#E11D48] via-[#BE123C] to-[#881337]',
};

const DEFAULT_CHANNELS = [
  {
    id: 'chan_jamaica_events_lobby',
    title: 'Jamaica Events Lobby',
    description: 'Live party updates, Negril beach meetups, and island vibes.',
  },
  {
    id: 'chan_diaspora_creators',
    title: 'Diaspora Creators & Business',
    description: 'Connect across Kingston, Toronto, London, NYC, and Miami.',
  },
  {
    id: 'chan_sound_system_lounge',
    title: 'Sound System Lounge',
    description: 'Dancehall, Reggae, and Afrobeats talk with live listeners.',
  },
];

function AvatarCircle({
  name,
  avatarUrl,
  size = 'md',
}: {
  name: string;
  avatarUrl?: string;
  size?: 'sm' | 'md' | 'lg';
}) {
  const [imgErr, setImgErr] = useState(false);
  const dim =
    size === 'sm'
      ? 'w-8 h-8 text-xs'
      : size === 'lg'
        ? 'w-14 h-14 text-lg'
        : 'w-10 h-10 text-sm';
  const initials = (name || 'BP').trim().slice(0, 2).toUpperCase();

  if (avatarUrl && !imgErr) {
    return (
      <img
        src={avatarUrl}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setImgErr(true)}
        className={`${dim} rounded-full object-cover border border-[#E3DAC9] shrink-0 bg-[#0B2523]`}
      />
    );
  }
  return (
    <div
      className={`${dim} rounded-full bg-gradient-to-br from-[#0F766E] to-[#0B2523] text-white font-semibold flex items-center justify-center shrink-0`}
    >
      {initials}
    </div>
  );
}

export function SocialConnectHub({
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
  onOpenConnect,
  onStartCall,
  onBackHome,
  onToast,
  onNavigateTab,
  onJumpToSection,
}: SocialConnectHubProps) {
  const [subTab, setSubTab] = useState<SocialSubTab>(initialSubTab);
  const [previewTab, setPreviewTab] = useState<'rooms' | 'calls' | 'channels'>('calls');
  const [previewCamActive, setPreviewCamActive] = useState(false);
  const [previewCamError, setPreviewCamError] = useState<string | null>(null);
  const previewVideoRef = useRef<HTMLVideoElement | null>(null);
  const previewStreamRef = useRef<MediaStream | null>(null);

  useEffect(() => {
    setSubTab(initialSubTab);
  }, [initialSubTab]);

  useEffect(() => {
    return () => {
      previewStreamRef.current?.getTracks().forEach((t) => t.stop());
      previewStreamRef.current = null;
    };
  }, []);

  const handleTogglePreviewCamera = async () => {
    if (previewCamActive) {
      previewStreamRef.current?.getTracks().forEach((t) => t.stop());
      previewStreamRef.current = null;
      if (previewVideoRef.current) previewVideoRef.current.srcObject = null;
      setPreviewCamActive(false);
      setPreviewCamError(null);
      return;
    }
    setPreviewCamError(null);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      previewStreamRef.current = stream;
      if (previewVideoRef.current) {
        previewVideoRef.current.srcObject = stream;
      }
      setPreviewCamActive(true);
      onToast('Camera & mic ready! Sign in with Google to call live.');
    } catch {
      setPreviewCamError(
        'Camera/mic permission was blocked. Allow browser access to test live video chat.',
      );
    }
  };

  // Story state
  const [isStoryComposerOpen, setIsStoryComposerOpen] = useState(false);
  const [storyCaption, setStoryCaption] = useState('');
  const [storyTone, setStoryTone] = useState<StoryBackdropTone>('emerald');
  const [storyMediaUrl, setStoryMediaUrl] = useState('');
  const [storySubmitting, setStorySubmitting] = useState(false);
  const [activeStory, setActiveStory] = useState<StoryItem | null>(null);
  const viewedStoriesRef = useRef<Set<string>>(new Set());

  // Post composer state
  const [postCaption, setPostCaption] = useState('');
  const [postLocation, setPostLocation] = useState('');
  const [postMediaUrl, setPostMediaUrl] = useState('');
  const [postMediaType, setPostMediaType] = useState<'text' | 'photo' | 'video'>('text');
  const [postSubmitting, setPostSubmitting] = useState(false);
  const [expandedCommentsPostId, setExpandedCommentsPostId] = useState<string | null>(null);
  const [commentsByPost, setCommentsByPost] = useState<Record<string, SocialComment[]>>({});
  const [commentInput, setCommentInput] = useState('');
  const [postSearch, setPostSearch] = useState('');

  // Chat & Channels state
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [threadFilter, setThreadFilter] = useState<'all' | 'dm' | 'channel'>('all');
  const [chatSearch, setChatSearch] = useState('');
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [messageInput, setMessageInput] = useState('');
  const [messageMediaUrl, setMessageMediaUrl] = useState('');
  const [replyToText, setReplyToText] = useState('');
  const [sendingMsg, setSendingMsg] = useState(false);
  const [isNewChannelOpen, setIsNewChannelOpen] = useState(false);
  const [newChannelTitle, setNewChannelTitle] = useState('');
  const [newChannelDesc, setNewChannelDesc] = useState('');
  const [newChannelKind, setNewChannelKind] = useState<'channel' | 'group'>('channel');
  const [newChannelVisibility, setNewChannelVisibility] = useState<'public' | 'private'>('public');

  // Friends search
  const [peopleSearch, setPeopleSearch] = useState('');

  // My Profile editor
  const [editName, setEditName] = useState(myProfile?.displayName || currentUserName);
  const [editHandle, setEditHandle] = useState(myProfile?.handle || '');
  const [editParish, setEditParish] = useState(myProfile?.parishOrCity || '');
  const [editBio, setEditBio] = useState(myProfile?.bio || '');
  const [editStatus, setEditStatus] = useState(myProfile?.statusNote || '');
  const [editAvatarUrl, setEditAvatarUrl] = useState(myProfile?.avatarUrl || '');
  const [savingProfile, setSavingProfile] = useState(false);

  const channelsSeededRef = useRef(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (myProfile) {
      setEditName(myProfile.displayName || currentUserName);
      setEditHandle(myProfile.handle || '');
      setEditParish(myProfile.parishOrCity || '');
      setEditBio(myProfile.bio || '');
      setEditStatus(myProfile.statusNote || '');
      setEditAvatarUrl(myProfile.avatarUrl || '');
    }
  }, [myProfile?.uid]);

  // Seed default public Telegram-style channels once if missing
  useEffect(() => {
    if (!isFirebaseSignedIn || !currentUserId || channelsSeededRef.current) return;
    channelsSeededRef.current = true;
    const ensureDefaults = async () => {
      for (const ch of DEFAULT_CHANNELS) {
        try {
          const ref = doc(db, 'chatThreads', ch.id);
          const snap = await getDoc(ref);
          if (!snap.exists()) {
            await setDoc(ref, {
              kind: 'channel',
              title: ch.title,
              description: ch.description,
              visibility: 'public',
              createdBy: currentUserId,
              memberIds: [currentUserId],
              lastMessageText: `Welcome to ${ch.title}`,
              lastSenderName: currentUserName.slice(0, 60) || 'BezzlePulse',
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
          }
        } catch {
          // Safe to ignore if already created concurrently
        }
      }
    };
    void ensureDefaults();
  }, [isFirebaseSignedIn, currentUserId]);

  // Real-time comments listener for expanded post
  useEffect(() => {
    if (!isFirebaseSignedIn || !expandedCommentsPostId) return;
    const postId = expandedCommentsPostId;
    const q = query(
      collection(db, 'socialPosts', postId, 'comments'),
      where('postId', '==', postId),
      limit(50),
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: SocialComment[] = snap.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<SocialComment, 'id'>),
          }))
          .sort((a, b) => {
            const ta = formatSortableMs(a.createdAt);
            const tb = formatSortableMs(b.createdAt);
            return ta - tb;
          });
        setCommentsByPost((prev) => ({ ...prev, [postId]: list }));
      },
      (err) => handleFirestoreError(err, OperationType.LIST, `socialPosts/${postId}/comments`),
    );
    return unsub;
  }, [isFirebaseSignedIn, expandedCommentsPostId]);

  // Real-time messages listener for active chat thread
  useEffect(() => {
    if (!isFirebaseSignedIn || !activeThreadId) {
      setMessages([]);
      return;
    }
    const q = query(
      collection(db, 'chatThreads', activeThreadId, 'messages'),
      where('threadId', '==', activeThreadId),
      limit(100),
    );
    const unsub = onSnapshot(
      q,
      (snap) => {
        const list: ChatMessage[] = snap.docs
          .map((d) => ({
            id: d.id,
            ...(d.data() as Omit<ChatMessage, 'id'>),
          }))
          .sort((a, b) => formatSortableMs(a.createdAt) - formatSortableMs(b.createdAt));
        setMessages(list);
        window.setTimeout(() => {
          messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
        }, 60);
      },
      (err) =>
        handleFirestoreError(err, OperationType.LIST, `chatThreads/${activeThreadId}/messages`),
    );
    return unsub;
  }, [isFirebaseSignedIn, activeThreadId]);

  // Derived friend relationships
  const incomingRequests = useMemo(
    () =>
      friendships.filter(
        (f) => f.status === 'pending' && f.recipientId === currentUserId,
      ),
    [friendships, currentUserId],
  );

  const acceptedFriendUids = useMemo(() => {
    const set = new Set<string>();
    for (const f of friendships) {
      if (f.status === 'accepted') {
        for (const u of f.users) {
          if (u !== currentUserId) set.add(u);
        }
      }
    }
    return set;
  }, [friendships, currentUserId]);

  const friendshipMapByPeer = useMemo(() => {
    const map = new Map<string, Friendship>();
    for (const f of friendships) {
      const peer = f.users.find((u) => u !== currentUserId);
      if (peer) map.set(peer, f);
    }
    return map;
  }, [friendships, currentUserId]);

  const profileMap = useMemo(() => {
    const map = new Map<string, PublicProfile>();
    for (const p of publicProfiles) {
      map.set(p.uid, p);
    }
    return map;
  }, [publicProfiles]);

const DEFAULT_SOCIAL_POSTS: SocialPost[] = [
  {
    id: 'default_post_pulsing_logo',
    authorId: 'bezzlepulse_official',
    authorName: 'BezzlePulse AI · Official',
    authorAvatarUrl: '/assets/aistudio/logo_neon_pulse.gif',
    caption: 'BezzlePulse AI Official Glowing Neon Logo 777 ✨ Experience our new pulsing neon emblem representing Jamaican excellence, Web3 royalties, and global diaspora unity across 195 countries! #BezzlePulse #777 #Bishmeezy',
    mediaUrl: '/assets/aistudio/logo_neon_pulse.gif',
    mediaType: 'photo',
    locationLabel: 'Kingston, Jamaica',
    visibility: 'public',
    likesCount: 777,
    commentsCount: 88,
  },
  {
    id: 'default_post_nora_vs_aru',
    authorId: 'og_circle_originals',
    authorName: 'OG Circle Originals',
    authorAvatarUrl: '/assets/aistudio/Screenshot_20261230-132545_5cad4e26.png',
    caption: 'Nora vs ARU Ep. 002: A Who Tief Mi Name? | Meet Meta Trap 🇯🇲 Yard Kings Episode 002 is officially live worldwide on YouTube Shorts and BezzlePulse TV! Watch now and join the movement. #YardKings #MetaTrap #OGCircleOriginals',
    mediaUrl: '/assets/aistudio/Screenshot_20261230-132545_5cad4e26.png',
    mediaType: 'photo',
    locationLabel: 'Kingston, Jamaica',
    visibility: 'public',
    likesCount: 524,
    commentsCount: 43,
  },
  {
    id: 'default_post_dark_bloodline',
    authorId: 'aruengo_originals',
    authorName: 'ARUENGO Originals',
    authorAvatarUrl: '/assets/aistudio/Screenshot_20261229-044456_eef67630.png',
    caption: 'DARK: Bloodline 777 — First look at Mission 03 where EFF meets his brother Ugly Head (associated with Bishmeezy)! Same blood, same purpose. 777. 🇯🇲 #DARK777 #Bloodline777 #Trapaneur',
    mediaUrl: '/assets/aistudio/Screenshot_20261229-044456_eef67630.png',
    mediaType: 'photo',
    locationLabel: 'Kingston, Jamaica',
    visibility: 'public',
    likesCount: 912,
    commentsCount: 104,
  },
];

  const filteredPosts = useMemo(() => {
    const combined = [...socialPosts];
    const existingIds = new Set(combined.map((p) => p.id));
    for (const dp of DEFAULT_SOCIAL_POSTS) {
      if (!existingIds.has(dp.id)) {
        combined.push(dp);
      }
    }
    const q = postSearch.trim().toLowerCase();
    if (!q) return combined;
    return combined.filter(
      (p) =>
        p.caption.toLowerCase().includes(q) ||
        p.authorName.toLowerCase().includes(q) ||
        p.locationLabel.toLowerCase().includes(q),
    );
  }, [socialPosts, postSearch]);

  const filteredThreads = useMemo(() => {
    const q = chatSearch.trim().toLowerCase();
    return chatThreads.filter((t) => {
      if (threadFilter === 'dm' && t.kind !== 'dm') return false;
      if (threadFilter === 'channel' && t.kind === 'dm') return false;
      if (!q) return true;
      const peerName = getThreadDisplayTitle(t, currentUserId || '', profileMap);
      return (
        peerName.toLowerCase().includes(q) ||
        t.lastMessageText.toLowerCase().includes(q) ||
        t.description.toLowerCase().includes(q)
      );
    });
  }, [chatThreads, threadFilter, chatSearch, currentUserId, profileMap]);

  const activeThread = useMemo(
    () => chatThreads.find((t) => t.id === activeThreadId) || null,
    [chatThreads, activeThreadId],
  );

  const filteredMembers = useMemo(() => {
    const q = peopleSearch.trim().toLowerCase();
    return publicProfiles
      .filter((p) => p.uid !== currentUserId)
      .filter(
        (p) =>
          !q ||
          p.displayName.toLowerCase().includes(q) ||
          p.handle.toLowerCase().includes(q) ||
          p.parishOrCity.toLowerCase().includes(q),
      );
  }, [publicProfiles, currentUserId, peopleSearch]);

  if (!isFirebaseSignedIn || !currentUserId) {
    return (
      <div className="space-y-6">
        {/* Top Back Navigation Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          {onBackHome && (
            <button
              type="button"
              onClick={onBackHome}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Live Feeds
            </button>
          )}
          <span className="text-xs font-semibold text-[#0F766E] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            BezzlePulse Social · Talk, DMs &amp; Live Video Calls
          </span>
        </div>

        {/* Interactive Lounge Header */}
        <section className="panel-watermark bg-gradient-to-br from-[#061C19] via-[#0B2E29] to-[#041412] text-white border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-6">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
            <div className="space-y-2 max-w-2xl">
              <p className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Video className="w-3.5 h-3.5" />
                Live Social Media &amp; Video Chat Lounge
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white leading-tight">
                Talk Live, Join Channels &amp; Start Face-to-Face Video Calls
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                Preview the live rooms and test your camera right here, then sign in with Google to chat in real time, send DMs, post 24h stories, and call friends with audio &amp; video.
              </p>
            </div>

            <button
              type="button"
              onClick={onOpenConnect}
              className="min-h-[48px] px-6 py-3 rounded-xl bg-gradient-to-r from-amber-500 to-emerald-600 hover:from-amber-600 hover:to-emerald-700 text-white text-sm font-bold transition-all shadow-lg cursor-pointer whitespace-nowrap shrink-0"
            >
              Sign In to Chat &amp; Call Live
            </button>
          </div>

          {/* Interactive Preview Switcher */}
          <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
            {(
              [
                { id: 'calls', label: 'Live Video & Voice Calls', icon: Video },
                { id: 'channels', label: 'Public Chat Channels (3)', icon: Hash },
                { id: 'rooms', label: 'Stories & Direct Messages', icon: MessageCircle },
              ] as const
            ).map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                onClick={() => setPreviewTab(id)}
                className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                  previewTab === id
                    ? 'bg-white text-[#0B2523]'
                    : 'bg-white/10 text-emerald-100 hover:bg-white/20'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {label}
              </button>
            ))}
          </div>
        </section>

        {/* Interactive Tab Body */}
        {previewTab === 'calls' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Live Camera & Mic Test Stage */}
            <div className="lg:col-span-7 bg-[#071A18] rounded-3xl overflow-hidden border border-emerald-500/30 shadow-lg flex flex-col">
              <div className="relative aspect-[16/10] bg-black flex items-center justify-center">
                <video
                  ref={previewVideoRef}
                  autoPlay
                  playsInline
                  muted
                  className={`w-full h-full object-cover ${previewCamActive ? 'block' : 'hidden'}`}
                />
                {!previewCamActive && (
                  <div className="text-center p-6 space-y-3">
                    <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 flex items-center justify-center mx-auto">
                      <Video className="w-7 h-7" />
                    </div>
                    <p className="text-base font-bold text-white">
                      Test Your Live Video Call Camera
                    </p>
                    <p className="text-xs text-emerald-100/75 max-w-sm mx-auto">
                      Tap below to preview your camera &amp; microphone in real time. Full peer-to-peer WebRTC voice and video calls unlock after sign-in.
                    </p>
                    {previewCamError && (
                      <p className="text-xs text-amber-300 max-w-sm mx-auto">
                        {previewCamError}
                      </p>
                    )}
                  </div>
                )}
              </div>
              <div className="p-4 flex flex-wrap items-center justify-between gap-3 bg-[#041412] border-t border-white/10">
                <button
                  type="button"
                  onClick={() => void handleTogglePreviewCamera()}
                  className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition-colors ${
                    previewCamActive
                      ? 'bg-rose-600 hover:bg-rose-700 text-white'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  <Video className="w-4 h-4" />
                  {previewCamActive ? 'Stop Camera Preview' : 'Open Camera & Mic'}
                </button>
                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold cursor-pointer"
                >
                  <Phone className="w-4 h-4" />
                  Sign In to Call Friends
                </button>
              </div>
            </div>

            {/* Active Rooms List */}
            <div className="lg:col-span-5 bg-white border border-[#E3DAC9] rounded-3xl p-5 space-y-4">
              <div className="space-y-1">
                <h3 className="font-display text-lg font-bold text-[#0B2523]">
                  How Calling &amp; Live Chat Work
                </h3>
                <p className="text-xs text-[#526562]">
                  Every feature below opens immediately once you sign in with Google:
                </p>
              </div>
              <div className="space-y-2.5">
                {[
                  {
                    icon: Video,
                    title: '1-on-1 Live Video Calls',
                    desc: 'Ring any friend face-to-face with real WebRTC audio and camera right inside BezzlePulse.',
                  },
                  {
                    icon: Phone,
                    title: 'Voice Calling & Incoming Ring',
                    desc: 'Call friends in Kingston, Miami, London, or Toronto with instant ringing alerts.',
                  },
                  {
                    icon: Hash,
                    title: 'Community Channels & Group Chat',
                    desc: 'Join Jamaica Events Lobby, Sound System Lounge, or Diaspora Creators chat.',
                  },
                  {
                    icon: Heart,
                    title: '24h Stories & Social Wall',
                    desc: 'Share photos, short captions, likes, comments, and replies with everyone.',
                  },
                ].map(({ icon: Icon, title, desc }) => (
                  <div
                    key={title}
                    className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-start gap-3"
                  >
                    <div className="w-9 h-9 rounded-xl bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="space-y-0.5">
                      <p className="text-xs font-bold text-[#0B2523]">{title}</p>
                      <p className="text-[11px] text-[#526562] leading-snug">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {previewTab === 'channels' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DEFAULT_CHANNELS.map((ch) => (
              <div
                key={ch.id}
                className="bg-white border border-[#E3DAC9] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-xs"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200 text-[10px] font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      OPEN LOBBY
                    </span>
                    <Hash className="w-4 h-4 text-[#0F766E]" />
                  </div>
                  <h3 className="font-display text-lg font-bold text-[#0B2523]">
                    {ch.title}
                  </h3>
                  <p className="text-xs text-[#526562] leading-relaxed">
                    {ch.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={onOpenConnect}
                  className="w-full py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer transition-colors"
                >
                  Sign In to Join Channel →
                </button>
              </div>
            ))}
          </div>
        )}

        {previewTab === 'rooms' && (
          <div className="bg-white border border-[#E3DAC9] rounded-3xl p-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2">
              <p className="text-sm font-bold text-[#0B2523]">24h Stories &amp; Photo Feed</p>
              <p className="text-xs text-[#526562] leading-relaxed">
                Post behind-the-scenes clips from Uptown Mondays, Negril beaches, or studio sessions with Bragga Phelps &amp; Marshanz vibes.
              </p>
              <button
                type="button"
                onClick={onOpenConnect}
                className="mt-2 px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
              >
                Post Your First Story
              </button>
            </div>
            <div className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2">
              <p className="text-sm font-bold text-[#0B2523]">Private 1-on-1 DMs &amp; Friends</p>
              <p className="text-xs text-[#526562] leading-relaxed">
                Search verified members, send friend requests, chat privately with photo sharing, and start voice or video calls directly from any DM.
              </p>
              <button
                type="button"
                onClick={onOpenConnect}
                className="mt-2 px-4 py-2 rounded-xl bg-[#D97706] text-white text-xs font-semibold cursor-pointer"
              >
                Open Friends &amp; DMs
              </button>
            </div>
          </div>
        )}
      </div>
    );
  }

  // --- Handlers ---

  const handleUploadImage = async (
    file: File | undefined,
    onDone: (dataUrl: string) => void,
    maxDim = 760,
  ) => {
    if (!file) return;
    try {
      const dataUrl = await compressImageToDataUrl(file, maxDim, 0.72, 95000);
      onDone(dataUrl);
    } catch (err) {
      onToast(err instanceof Error ? err.message : 'Unable to attach image.');
    }
  };

  const handleCreateStory = async (e: React.FormEvent) => {
    e.preventDefault();
    const caption = storyCaption.trim();
    if (!caption) return;
    setStorySubmitting(true);
    try {
      await addDoc(collection(db, 'stories'), {
        authorId: currentUserId,
        authorName: (myProfile?.displayName || currentUserName).slice(0, 60),
        authorAvatarUrl: (myProfile?.avatarUrl || '').slice(0, 59000),
        caption: caption.slice(0, 200),
        mediaUrl: storyMediaUrl.slice(0, 119000),
        backdropTone: storyTone,
        visibility: 'public',
        viewsCount: 0,
        createdAt: serverTimestamp(),
      });
      setStoryCaption('');
      setStoryMediaUrl('');
      setIsStoryComposerOpen(false);
      onToast('Story shared live with the community.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'stories');
    } finally {
      setStorySubmitting(false);
    }
  };

  const handleOpenStory = async (story: StoryItem) => {
    setActiveStory(story);
    if (!viewedStoriesRef.current.has(story.id)) {
      viewedStoriesRef.current.add(story.id);
      try {
        await updateDoc(doc(db, 'stories', story.id), {
          viewsCount: (story.viewsCount || 0) + 1,
        });
      } catch {
        // ignore if deleted concurrently
      }
    }
  };

  const handleCreatePost = async (e: React.FormEvent) => {
    e.preventDefault();
    const caption = postCaption.trim();
    if (!caption) return;
    setPostSubmitting(true);
    try {
      await addDoc(collection(db, 'socialPosts'), {
        authorId: currentUserId,
        authorName: (myProfile?.displayName || currentUserName).slice(0, 60),
        authorAvatarUrl: (myProfile?.avatarUrl || '').slice(0, 59000),
        caption: caption.slice(0, 1000),
        mediaUrl: postMediaUrl.trim().slice(0, 119000),
        mediaType: postMediaUrl.trim() ? postMediaType : 'text',
        locationLabel: postLocation.trim().slice(0, 80),
        visibility: 'public',
        likesCount: 0,
        commentsCount: 0,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setPostCaption('');
      setPostLocation('');
      setPostMediaUrl('');
      setPostMediaType('text');
      onToast('Post published to BezzlePulse Social.');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'socialPosts');
    } finally {
      setPostSubmitting(false);
    }
  };

  const handleLikePost = async (post: SocialPost) => {
    try {
      await updateDoc(doc(db, 'socialPosts', post.id), {
        likesCount: (post.likesCount || 0) + 1,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `socialPosts/${post.id}`);
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      await deleteDoc(doc(db, 'socialPosts', postId));
      onToast('Post deleted.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `socialPosts/${postId}`);
    }
  };

  const handleSubmitComment = async (e: React.FormEvent, post: SocialPost) => {
    e.preventDefault();
    const text = commentInput.trim();
    if (!text) return;
    try {
      await addDoc(collection(db, 'socialPosts', post.id, 'comments'), {
        postId: post.id,
        authorId: currentUserId,
        authorName: (myProfile?.displayName || currentUserName).slice(0, 60),
        text: text.slice(0, 400),
        createdAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'socialPosts', post.id), {
        commentsCount: (post.commentsCount || 0) + 1,
        updatedAt: serverTimestamp(),
      });
      setCommentInput('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `socialPosts/${post.id}/comments`);
    }
  };

  const handleSendFriendRequest = async (target: PublicProfile) => {
    const sorted = [currentUserId, target.uid].sort();
    const pairId = `${sorted[0]}_${sorted[1]}`;
    const existing = friendshipMapByPeer.get(target.uid);
    try {
      if (existing && existing.status === 'declined' && existing.requesterId === currentUserId) {
        await updateDoc(doc(db, 'friendships', existing.id), {
          status: 'pending',
          updatedAt: serverTimestamp(),
        });
      } else {
        await setDoc(doc(db, 'friendships', pairId), {
          users: sorted,
          requesterId: currentUserId,
          recipientId: target.uid,
          requesterName: (myProfile?.displayName || currentUserName).slice(0, 60),
          recipientName: target.displayName.slice(0, 60),
          status: 'pending',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      onToast(`Friend request sent to ${target.displayName}.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `friendships/${pairId}`);
    }
  };

  const handleRespondFriendRequest = async (
    friendship: Friendship,
    status: 'accepted' | 'declined',
  ) => {
    try {
      await updateDoc(doc(db, 'friendships', friendship.id), {
        status,
        updatedAt: serverTimestamp(),
      });
      onToast(
        status === 'accepted'
          ? `You and ${friendship.requesterName} are now friends.`
          : 'Friend request declined.',
      );
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `friendships/${friendship.id}`);
    }
  };

  const handleRemoveFriend = async (friendship: Friendship) => {
    try {
      await deleteDoc(doc(db, 'friendships', friendship.id));
      onToast('Connection removed.');
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `friendships/${friendship.id}`);
    }
  };

  const handleOpenOrStartDm = async (peer: PublicProfile) => {
    const sorted = [currentUserId, peer.uid].sort();
    const dmId = `dm_${sorted[0]}_${sorted[1]}`;
    try {
      const ref = doc(db, 'chatThreads', dmId);
      const snap = await getDoc(ref);
      if (!snap.exists()) {
        await setDoc(ref, {
          kind: 'dm',
          title: `${myProfile?.displayName || currentUserName} & ${peer.displayName}`.slice(0, 80),
          description: 'Direct encrypted message thread',
          visibility: 'private',
          createdBy: currentUserId,
          memberIds: sorted,
          lastMessageText: 'Started a direct chat',
          lastSenderName: (myProfile?.displayName || currentUserName).slice(0, 60),
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      }
      setActiveThreadId(dmId);
      setSubTab('chats');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `chatThreads/${dmId}`);
    }
  };

  const handleSelectThread = async (thread: ChatThread) => {
    setActiveThreadId(thread.id);
    if (thread.visibility === 'public' && !thread.memberIds.includes(currentUserId)) {
      try {
        await updateDoc(doc(db, 'chatThreads', thread.id), {
          memberIds: arrayUnion(currentUserId),
          updatedAt: serverTimestamp(),
        });
      } catch {
        // non-blocking join
      }
    }
  };

  const handleCreateChannelOrGroup = async (e: React.FormEvent) => {
    e.preventDefault();
    const title = newChannelTitle.trim();
    if (!title) return;
    try {
      const created = await addDoc(collection(db, 'chatThreads'), {
        kind: newChannelKind,
        title: title.slice(0, 80),
        description: newChannelDesc.trim().slice(0, 240),
        visibility: newChannelVisibility,
        createdBy: currentUserId,
        memberIds: [currentUserId],
        lastMessageText: `${title} created`,
        lastSenderName: (myProfile?.displayName || currentUserName).slice(0, 60),
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp(),
      });
      setNewChannelTitle('');
      setNewChannelDesc('');
      setIsNewChannelOpen(false);
      setActiveThreadId(created.id);
      onToast(`${newChannelKind === 'channel' ? 'Channel' : 'Group'} "${title}" ready.`);
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, 'chatThreads');
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThreadId) return;
    const text = messageInput.trim() || (messageMediaUrl ? 'Shared a photo' : '');
    if (!text) return;
    setSendingMsg(true);
    try {
      const senderName = (myProfile?.displayName || currentUserName).slice(0, 60);
      await addDoc(collection(db, 'chatThreads', activeThreadId, 'messages'), {
        threadId: activeThreadId,
        senderId: currentUserId,
        senderName,
        text: text.slice(0, 1000),
        mediaUrl: messageMediaUrl.slice(0, 119000),
        replyToText: replyToText.slice(0, 180),
        createdAt: serverTimestamp(),
      });
      await updateDoc(doc(db, 'chatThreads', activeThreadId), {
        lastMessageText: text.slice(0, 200),
        lastSenderName: senderName,
        updatedAt: serverTimestamp(),
      });
      setMessageInput('');
      setMessageMediaUrl('');
      setReplyToText('');
    } catch (err) {
      handleFirestoreError(err, OperationType.CREATE, `chatThreads/${activeThreadId}/messages`);
    } finally {
      setSendingMsg(false);
    }
  };

  const handleSaveMyProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    const safeName = editName.trim().slice(0, 60) || currentUserName;
    const cleanHandle =
      editHandle
        .trim()
        .toLowerCase()
        .replace(/[^a-z0-9_.-]/g, '')
        .slice(0, 40) || `member_${currentUserId.slice(0, 6)}`;

    setSavingProfile(true);
    try {
      await setDoc(
        doc(db, 'publicProfiles', currentUserId),
        {
          uid: currentUserId,
          displayName: safeName,
          handle: cleanHandle,
          bio: editBio.trim().slice(0, 160),
          parishOrCity: editParish.trim().slice(0, 60),
          avatarUrl: editAvatarUrl.trim().slice(0, 59000),
          statusNote: editStatus.trim().slice(0, 80),
          visibility: 'public',
          isOnline: true,
          updatedAt: serverTimestamp(),
        },
        { merge: true },
      );
      onToast('Social profile updated across BezzlePulse.');
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, `publicProfiles/${currentUserId}`);
    } finally {
      setSavingProfile(false);
    }
  };

  const handleSharePostLink = (post: SocialPost) => {
    const shareUrl = 'https://bezzlepulse.tech/?ref=BezzlePulse';
    try {
      void navigator.clipboard?.writeText(`${post.authorName} on BezzlePulse: ${post.caption.slice(0, 80)} — ${shareUrl}`);
    } catch {
      // ignore
    }
    onToast('BezzlePulse post share link copied.');
  };

  const getDmPeerForThread = (thread: ChatThread): PublicProfile | null => {
    if (thread.kind !== 'dm') return null;
    const peerUid = thread.memberIds.find((id) => id !== currentUserId);
    if (!peerUid) return null;
    return (
      profileMap.get(peerUid) || {
        uid: peerUid,
        displayName: getThreadDisplayTitle(thread, currentUserId, profileMap),
        handle: 'member',
        bio: '',
        parishOrCity: '',
        avatarUrl: '',
        statusNote: '',
        visibility: 'public',
        isOnline: false,
      }
    );
  };

  const dmPeer = activeThread ? getDmPeerForThread(activeThread) : null;

  return (
    <div className="space-y-6">
      {/* Unified Social Super-Hub Header */}
      <section className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              {onBackHome && (
                <button
                  type="button"
                  onClick={onBackHome}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] text-[11px] font-semibold text-[#0B2523] cursor-pointer"
                >
                  <ArrowLeft className="w-3 h-3" />
                  Live Feeds
                </button>
              )}
              <p className="text-xs font-medium text-[#0F766E]">
                BezzlePulse Social · Feed, Channels, Direct Chats &amp; Calling
              </p>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523] tracking-tight">
              Community Lounge &amp; Messenger
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 p-1 bg-[#FAF7F0] border border-[#E3DAC9] rounded-2xl">
            {(
              [
                { id: 'feed', label: 'Feed & Stories', icon: Heart },
                { id: 'chats', label: `Chats (${chatThreads.length})`, icon: MessageCircle },
                {
                  id: 'friends',
                  label:
                    incomingRequests.length > 0
                      ? `Friends (${incomingRequests.length} new)`
                      : `Friends (${acceptedFriendUids.size})`,
                  icon: Users,
                },
                { id: 'profile', label: 'My Profile', icon: UserCheck },
                { id: 'apps', label: 'App Center & Mini-Apps', icon: Gamepad2 },
              ] as const
            ).map(({ id, label, icon: Icon }) => {
              const active = subTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setSubTab(id)}
                  className={`min-h-[40px] inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B2523] text-white'
                      : 'text-[#526562] hover:text-[#0B2523]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {label}
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* TAB 1: FEED & STORIES (Facebook + Instagram) */}
      {subTab === 'feed' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left / Main Feed Stream */}
          <div className="lg:col-span-8 space-y-6">
            {/* 24h Stories Strip */}
            <section className="bg-white border border-[#E3DAC9] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-sm font-semibold text-[#0B2523]">
                  24h Community Stories
                </h3>
                <button
                  type="button"
                  onClick={() => setIsStoryComposerOpen((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold transition-colors cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Share Story
                </button>
              </div>

              {isStoryComposerOpen && (
                <form
                  onSubmit={handleCreateStory}
                  className="p-4 bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-xs font-semibold text-[#0B2523]">
                      New Story Update
                    </p>
                    <div className="flex items-center gap-1.5">
                      {(Object.keys(STORY_TONES) as StoryBackdropTone[]).map((tone) => (
                        <button
                          key={tone}
                          type="button"
                          onClick={() => setStoryTone(tone)}
                          aria-label={`Select ${tone} story backdrop`}
                          className={`w-6 h-6 rounded-full bg-gradient-to-br ${STORY_TONES[tone]} cursor-pointer ${
                            storyTone === tone ? 'ring-2 ring-offset-2 ring-[#0B2523]' : ''
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                  <input
                    type="text"
                    required
                    maxLength={200}
                    value={storyCaption}
                    onChange={(e) => setStoryCaption(e.target.value)}
                    placeholder="What's happening right now?"
                    className="w-full px-3 py-2 text-xs bg-white border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                  />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-xs font-medium text-[#0B2523] hover:border-[#0F766E] cursor-pointer">
                      <Camera className="w-3.5 h-3.5 text-[#0F766E]" />
                      {storyMediaUrl ? 'Photo Attached' : 'Attach Photo'}
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          void handleUploadImage(e.target.files?.[0], setStoryMediaUrl)
                        }
                      />
                    </label>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setIsStoryComposerOpen(false)}
                        className="px-3 py-1.5 text-xs text-[#526562] hover:text-[#0B2523] cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        disabled={storySubmitting}
                        className="px-4 py-1.5 rounded-xl bg-[#0B2523] text-white text-xs font-semibold hover:bg-[#133B37] disabled:opacity-50 cursor-pointer"
                      >
                        {storySubmitting ? 'Posting...' : 'Post Story'}
                      </button>
                    </div>
                  </div>
                </form>
              )}

              {stories.length === 0 ? (
                <p className="text-xs text-[#526562] py-2">
                  No stories posted yet today. Tap Share Story above to post the first update.
                </p>
              ) : (
                <div className="flex items-stretch gap-3 overflow-x-auto pb-1">
                  {stories.map((story) => (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => void handleOpenStory(story)}
                      className="group shrink-0 w-28 sm:w-32 rounded-2xl overflow-hidden border border-[#E3DAC9] text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#0F766E]"
                    >
                      <div
                        className={`relative h-36 bg-gradient-to-br ${STORY_TONES[story.backdropTone] || STORY_TONES.emerald} p-2.5 flex flex-col justify-between text-white`}
                      >
                        {story.mediaUrl && (
                          <img
                            src={story.mediaUrl}
                            alt={story.caption}
                            referrerPolicy="no-referrer"
                            className="absolute inset-0 w-full h-full object-cover opacity-80 group-hover:scale-105 transition-transform"
                          />
                        )}
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />
                        <div className="relative z-10">
                          <AvatarCircle
                            name={story.authorName}
                            avatarUrl={story.authorAvatarUrl}
                            size="sm"
                          />
                        </div>
                        <div className="relative z-10 space-y-0.5">
                          <p className="text-[11px] font-semibold line-clamp-2 leading-tight">
                            {story.caption}
                          </p>
                          <p className="text-[10px] text-white/80 truncate">
                            {story.authorName}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </section>

            {/* Post Composer */}
            <form
              onSubmit={handleCreatePost}
              className="bg-white border border-[#E3DAC9] rounded-2xl p-4 sm:p-5 space-y-3"
            >
              <div className="flex items-start gap-3">
                <AvatarCircle
                  name={myProfile?.displayName || currentUserName}
                  avatarUrl={myProfile?.avatarUrl}
                />
                <div className="flex-1 space-y-2.5">
                  <textarea
                    required
                    rows={3}
                    maxLength={1000}
                    value={postCaption}
                    onChange={(e) => setPostCaption(e.target.value)}
                    placeholder={`Share an update, photo, or meetup note, ${myProfile?.displayName || currentUserName}...`}
                    className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E] resize-none"
                  />

                  {postMediaUrl && (
                    <div className="relative rounded-xl overflow-hidden border border-[#E3DAC9] bg-[#071A18] max-h-64">
                      {postMediaType === 'video' ? (
                        <video
                          src={postMediaUrl}
                          controls
                          className="w-full max-h-64 object-contain"
                        />
                      ) : (
                        <img
                          src={postMediaUrl}
                          alt="Post upload preview"
                          referrerPolicy="no-referrer"
                          className="w-full max-h-64 object-cover"
                        />
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setPostMediaUrl('');
                          setPostMediaType('text');
                        }}
                        aria-label="Remove attachment"
                        className="absolute top-2 right-2 w-8 h-8 rounded-full bg-black/70 text-white flex items-center justify-center hover:bg-black cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <label className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F0] hover:bg-[#EAE3D4] border border-[#E3DAC9] text-xs font-medium text-[#0B2523] cursor-pointer">
                        <ImagePlus className="w-4 h-4 text-[#0F766E]" />
                        Photo
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) {
                              setPostMediaType('photo');
                              void handleUploadImage(f, setPostMediaUrl);
                            }
                          }}
                        />
                      </label>

                      <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]">
                        <MapPin className="w-3.5 h-3.5 text-[#D97706]" />
                        <input
                          type="text"
                          maxLength={80}
                          value={postLocation}
                          onChange={(e) => setPostLocation(e.target.value)}
                          placeholder="Location (optional)"
                          className="w-32 sm:w-40 bg-transparent text-xs text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={postSubmitting || !postCaption.trim()}
                      className="min-h-[40px] inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold disabled:opacity-50 transition-colors cursor-pointer"
                    >
                      <Send className="w-3.5 h-3.5" />
                      {postSubmitting ? 'Posting...' : 'Publish Post'}
                    </button>
                  </div>
                </div>
              </div>
            </form>

            {/* Feed Search */}
            <div className="relative">
              <Search className="w-4 h-4 text-[#526562] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={postSearch}
                onChange={(e) => setPostSearch(e.target.value)}
                placeholder="Search posts, people, or parishes..."
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-white border border-[#E3DAC9] rounded-xl text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            {/* Social Posts Stream */}
            {filteredPosts.length === 0 ? (
              <div className="bg-white border border-[#E3DAC9] rounded-2xl p-8 text-center space-y-2">
                <p className="text-sm font-semibold text-[#0B2523]">
                  No community posts yet
                </p>
                <p className="text-xs text-[#526562]">
                  Be the first member to share a photo or message on the feed above.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredPosts.map((post) => {
                  const isOwn = post.authorId === currentUserId;
                  const commentsOpen = expandedCommentsPostId === post.id;
                  const postComments = commentsByPost[post.id] || [];
                  const authorProfile = profileMap.get(post.authorId);

                  return (
                    <article
                      key={post.id}
                      className="bg-white border border-[#E3DAC9] rounded-2xl p-4 sm:p-5 space-y-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <AvatarCircle
                            name={post.authorName}
                            avatarUrl={authorProfile?.avatarUrl || post.authorAvatarUrl}
                          />
                          <div className="min-w-0">
                            <p className="text-sm font-semibold text-[#0B2523] truncate">
                              {post.authorName}
                            </p>
                            <p className="text-xs text-[#526562] truncate">
                              {formatTimeAgo(post.createdAt)}
                              {post.locationLabel ? ` · ${post.locationLabel}` : ''}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {!isOwn && authorProfile && (
                            <button
                              type="button"
                              onClick={() => void handleOpenOrStartDm(authorProfile)}
                              className="px-2.5 py-1.5 rounded-lg text-xs font-medium text-[#0F766E] hover:bg-[#FAF7F0] cursor-pointer"
                            >
                              Message
                            </button>
                          )}
                          {isOwn && (
                            <button
                              type="button"
                              onClick={() => void handleDeletePost(post.id)}
                              aria-label="Delete post"
                              className="p-1.5 rounded-lg text-[#526562] hover:text-red-700 hover:bg-red-50 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </div>

                      <p className="text-sm text-[#0B2523] whitespace-pre-wrap leading-relaxed">
                        {post.caption}
                      </p>

                      {post.mediaUrl && (
                        <div className="rounded-xl overflow-hidden border border-[#E3DAC9] bg-[#FAF7F0]">
                          {post.mediaType === 'video' ? (
                            <video
                              src={post.mediaUrl}
                              controls
                              className="w-full max-h-[420px] object-contain bg-black"
                            />
                          ) : (
                            <img
                              src={post.mediaUrl}
                              alt={post.caption.slice(0, 60)}
                              referrerPolicy="no-referrer"
                              className="w-full max-h-[460px] object-cover"
                            />
                          )}
                        </div>
                      )}

                      <div className="pt-2 border-t border-[#EFE9DC] flex flex-wrap items-center justify-between gap-2 text-xs text-[#526562]">
                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => void handleLikePost(post)}
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[#FAF7F0] text-[#0B2523] font-medium cursor-pointer"
                          >
                            <Heart className="w-4 h-4 text-[#D97706]" />
                            <span className="font-mono-num">{post.likesCount || 0}</span>
                            <span>Like</span>
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              setExpandedCommentsPostId((prev) =>
                                prev === post.id ? null : post.id,
                              )
                            }
                            className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[#FAF7F0] text-[#0B2523] font-medium cursor-pointer"
                          >
                            <MessageCircle className="w-4 h-4 text-[#0F766E]" />
                            <span className="font-mono-num">{post.commentsCount || 0}</span>
                            <span>Comments</span>
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => handleSharePostLink(post)}
                          className="min-h-[36px] inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg hover:bg-[#FAF7F0] text-[#526562] hover:text-[#0B2523] cursor-pointer"
                        >
                          <Share2 className="w-3.5 h-3.5" />
                          Share
                        </button>
                      </div>

                      {commentsOpen && (
                        <div className="pt-3 border-t border-[#EFE9DC] space-y-3">
                          {postComments.length === 0 ? (
                            <p className="text-xs text-[#526562]">
                              No comments yet. Start the conversation below.
                            </p>
                          ) : (
                            <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                              {postComments.map((c) => (
                                <div
                                  key={c.id}
                                  className="px-3 py-2 rounded-xl bg-[#FAF7F0] text-xs space-y-0.5"
                                >
                                  <div className="flex items-center justify-between gap-2">
                                    <span className="font-semibold text-[#0B2523]">
                                      {c.authorName}
                                    </span>
                                    <span className="text-[11px] text-[#526562]">
                                      {formatTimeAgo(c.createdAt)}
                                    </span>
                                  </div>
                                  <p className="text-[#0B2523]">{c.text}</p>
                                </div>
                              ))}
                            </div>
                          )}

                          <form
                            onSubmit={(e) => void handleSubmitComment(e, post)}
                            className="flex items-center gap-2"
                          >
                            <input
                              type="text"
                              required
                              maxLength={400}
                              value={commentInput}
                              onChange={(e) => setCommentInput(e.target.value)}
                              placeholder="Write a comment..."
                              className="flex-1 px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                            />
                            <button
                              type="submit"
                              className="px-3.5 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0D625B] cursor-pointer"
                            >
                              Reply
                            </button>
                          </form>
                        </div>
                      )}
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Sidebar: Quick Channels & Quick Friends/Call */}
          <aside className="lg:col-span-4 space-y-5">
            <section className="bg-white border border-[#E3DAC9] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0B2523]">
                  Live Community Channels
                </h3>
                <button
                  type="button"
                  onClick={() => setSubTab('chats')}
                  className="text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
                >
                  Open Chats →
                </button>
              </div>
              <div className="space-y-2">
                {chatThreads
                  .filter((t) => t.visibility === 'public')
                  .slice(0, 4)
                  .map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        void handleSelectThread(ch);
                        setSubTab('chats');
                      }}
                      className="w-full text-left p-3 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE9DC] border border-[#E3DAC9] transition-colors cursor-pointer space-y-0.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#0B2523] flex items-center gap-1.5 truncate">
                          <Hash className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
                          {ch.title}
                        </span>
                        <span className="text-[11px] font-mono-num text-[#526562] shrink-0">
                          {ch.memberIds.length} members
                        </span>
                      </div>
                      <p className="text-[11px] text-[#526562] truncate">
                        {ch.lastSenderName}: {ch.lastMessageText}
                      </p>
                    </button>
                  ))}
              </div>
            </section>

            <section className="bg-white border border-[#E3DAC9] rounded-2xl p-4 sm:p-5 space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[#0B2523]">
                  Active Members
                </h3>
                <button
                  type="button"
                  onClick={() => setSubTab('friends')}
                  className="text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
                >
                  All People →
                </button>
              </div>
              {filteredMembers.length === 0 ? (
                <p className="text-xs text-[#526562]">
                  Other members who sign in with Google will appear here for chats and calls.
                </p>
              ) : (
                <div className="space-y-2.5">
                  {filteredMembers.slice(0, 5).map((member) => (
                    <div
                      key={member.uid}
                      className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <AvatarCircle
                          name={member.displayName}
                          avatarUrl={member.avatarUrl}
                          size="sm"
                        />
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#0B2523] truncate">
                            {member.displayName}
                          </p>
                          <p className="text-[11px] text-[#526562] truncate">
                            @{member.handle}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          type="button"
                          onClick={() => void handleOpenOrStartDm(member)}
                          title="Send direct message"
                          className="p-2 rounded-lg bg-white border border-[#E3DAC9] text-[#0B2523] hover:border-[#0F766E] cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onStartCall({
                              calleeId: member.uid,
                              calleeName: member.displayName,
                              mode: 'audio',
                            })
                          }
                          title="Voice call"
                          className="p-2 rounded-lg bg-white border border-[#E3DAC9] text-[#0F766E] hover:bg-[#EAF6F4] cursor-pointer"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            onStartCall({
                              calleeId: member.uid,
                              calleeName: member.displayName,
                              mode: 'video',
                            })
                          }
                          title="Video call"
                          className="p-2 rounded-lg bg-[#0B2523] text-white hover:bg-[#0F766E] cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>
          </aside>
        </div>
      )}

      {/* TAB 2: CHATS & CHANNELS (WhatsApp + Telegram) */}
      {subTab === 'chats' && (
        <section className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl overflow-hidden shadow-xs grid grid-cols-1 lg:grid-cols-12 min-h-[560px]">
          {/* Left Thread Sidebar */}
          <div
            className={`lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#E3DAC9] p-4 space-y-3 bg-[#FAF7F0]/60 ${
              activeThreadId ? 'hidden lg:block' : 'block'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <h3 className="text-sm font-semibold text-[#0B2523]">
                Chats & Channels
              </h3>
              <button
                type="button"
                onClick={() => setIsNewChannelOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#0B2523] text-white text-xs font-semibold hover:bg-[#0F766E] cursor-pointer"
              >
                <MessageSquarePlus className="w-3.5 h-3.5" />
                New Room
              </button>
            </div>

            {isNewChannelOpen && (
              <form
                onSubmit={handleCreateChannelOrGroup}
                className="p-3 bg-white border border-[#E3DAC9] rounded-xl space-y-2.5"
              >
                <input
                  type="text"
                  required
                  maxLength={80}
                  value={newChannelTitle}
                  onChange={(e) => setNewChannelTitle(e.target.value)}
                  placeholder="Room or channel title"
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
                <input
                  type="text"
                  maxLength={240}
                  value={newChannelDesc}
                  onChange={(e) => setNewChannelDesc(e.target.value)}
                  placeholder="Topic or description"
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
                <div className="flex items-center gap-2 text-xs">
                  <select
                    value={newChannelKind}
                    onChange={(e) =>
                      setNewChannelKind(e.target.value as 'channel' | 'group')
                    }
                    className="flex-1 px-2.5 py-1.5 bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523]"
                  >
                    <option value="channel">Public Channel</option>
                    <option value="group">Group Chat</option>
                  </select>
                  <select
                    value={newChannelVisibility}
                    onChange={(e) =>
                      setNewChannelVisibility(e.target.value as 'public' | 'private')
                    }
                    className="flex-1 px-2.5 py-1.5 bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523]"
                  >
                    <option value="public">Open to All</option>
                    <option value="private">Invite / Members</option>
                  </select>
                </div>
                <div className="flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setIsNewChannelOpen(false)}
                    className="px-2.5 py-1 text-xs text-[#526562] cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
                  >
                    Create
                  </button>
                </div>
              </form>
            )}

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#526562] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={chatSearch}
                onChange={(e) => setChatSearch(e.target.value)}
                placeholder="Search chats..."
                className="w-full pl-8 pr-3 py-2 text-xs bg-white border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="flex items-center gap-1.5 text-xs">
              {(
                [
                  { id: 'all', label: 'All' },
                  { id: 'dm', label: 'Direct DMs' },
                  { id: 'channel', label: 'Channels & Groups' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setThreadFilter(item.id)}
                  className={`px-2.5 py-1 rounded-lg font-medium cursor-pointer ${
                    threadFilter === item.id
                      ? 'bg-[#0B2523] text-white'
                      : 'bg-white border border-[#E3DAC9] text-[#526562]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="space-y-1.5 max-h-[440px] overflow-y-auto pr-1">
              {filteredThreads.length === 0 ? (
                <p className="text-xs text-[#526562] py-4 text-center">
                  No chats found. Message a friend from People or create a new channel.
                </p>
              ) : (
                filteredThreads.map((thread) => {
                  const selected = thread.id === activeThreadId;
                  const title = getThreadDisplayTitle(thread, currentUserId, profileMap);
                  const peer = getDmPeerForThread(thread);
                  return (
                    <button
                      key={thread.id}
                      type="button"
                      onClick={() => void handleSelectThread(thread)}
                      className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer flex items-center gap-3 ${
                        selected
                          ? 'bg-[#0B2523] text-white border-[#0B2523]'
                          : 'bg-white hover:bg-[#FAF7F0] text-[#0B2523] border-[#E3DAC9]'
                      }`}
                    >
                      {thread.kind === 'dm' ? (
                        <AvatarCircle name={title} avatarUrl={peer?.avatarUrl} size="sm" />
                      ) : (
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${
                            selected ? 'bg-[#0F766E] text-white' : 'bg-[#EAF6F4] text-[#0F766E]'
                          }`}
                        >
                          {thread.kind === 'channel' ? (
                            <Radio className="w-4 h-4" />
                          ) : (
                            <Users className="w-4 h-4" />
                          )}
                        </div>
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold truncate">{title}</span>
                          <span
                            className={`text-[10px] shrink-0 ${
                              selected ? 'text-[#BFD9D4]' : 'text-[#526562]'
                            }`}
                          >
                            {formatTimeAgo(thread.updatedAt)}
                          </span>
                        </div>
                        <p
                          className={`text-[11px] truncate ${
                            selected ? 'text-[#D1E7E3]' : 'text-[#526562]'
                          }`}
                        >
                          {thread.lastSenderName ? `${thread.lastSenderName}: ` : ''}
                          {thread.lastMessageText}
                        </p>
                      </div>
                    </button>
                  );
                })
              )}
            </div>
          </div>

          {/* Right Conversation Pane */}
          <div
            className={`lg:col-span-8 flex flex-col min-h-[560px] ${
              activeThreadId ? 'flex' : 'hidden lg:flex'
            }`}
          >
            {!activeThread ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center space-y-3">
                <div className="w-14 h-14 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-center justify-center text-[#0F766E]">
                  <MessageCircle className="w-7 h-7" />
                </div>
                <div className="space-y-1 max-w-sm">
                  <p className="text-base font-semibold text-[#0B2523]">
                    Select a Chat or Channel
                  </p>
                  <p className="text-xs text-[#526562]">
                    Jump into the Jamaica Events Lobby, talk with Diaspora Creators, or open a 1-on-1 DM with any friend for live messaging and calls.
                  </p>
                </div>
              </div>
            ) : (
              <>
                {/* Conversation Header */}
                <div className="px-4 sm:px-5 py-3.5 border-b border-[#E3DAC9] flex items-center justify-between gap-3 bg-white">
                  <div className="flex items-center gap-3 min-w-0">
                    <button
                      type="button"
                      onClick={() => setActiveThreadId(null)}
                      aria-label="Back to thread list"
                      className="lg:hidden p-2 -ml-2 rounded-lg text-[#0B2523] hover:bg-[#FAF7F0] cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                    </button>
                    {dmPeer ? (
                      <AvatarCircle name={dmPeer.displayName} avatarUrl={dmPeer.avatarUrl} />
                    ) : (
                      <div className="w-10 h-10 rounded-full bg-[#EAF6F4] text-[#0F766E] flex items-center justify-center shrink-0">
                        <Hash className="w-5 h-5" />
                      </div>
                    )}
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B2523] truncate">
                        {getThreadDisplayTitle(activeThread, currentUserId, profileMap)}
                      </p>
                      <p className="text-xs text-[#526562] truncate">
                        {activeThread.kind === 'dm'
                          ? dmPeer?.isOnline
                            ? 'Online · Direct Message'
                            : 'Direct Message'
                          : `${activeThread.memberIds.length} members · ${activeThread.description || 'Community Channel'}`}
                      </p>
                    </div>
                  </div>

                  {dmPeer && (
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() =>
                          onStartCall({
                            calleeId: dmPeer.uid,
                            calleeName: dmPeer.displayName,
                            mode: 'audio',
                          })
                        }
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#FAF7F0] hover:bg-[#EAF6F4] border border-[#E3DAC9] text-xs font-semibold text-[#0F766E] cursor-pointer"
                      >
                        <Phone className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Voice Call</span>
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          onStartCall({
                            calleeId: dmPeer.uid,
                            calleeName: dmPeer.displayName,
                            mode: 'video',
                          })
                        }
                        className="min-h-[40px] inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-xs font-semibold text-white cursor-pointer"
                      >
                        <Video className="w-3.5 h-3.5" />
                        <span className="hidden sm:inline">Video Call</span>
                      </button>
                    </div>
                  )}
                </div>

                {/* Message List */}
                <div className="flex-1 p-4 sm:p-5 space-y-3 overflow-y-auto max-h-[420px] bg-[#FAF7F0]/55">
                  {messages.length === 0 ? (
                    <p className="text-xs text-[#526562] text-center py-8">
                      No messages yet. Say hello to start the conversation.
                    </p>
                  ) : (
                    messages.map((msg) => {
                      const mine = msg.senderId === currentUserId;
                      return (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${mine ? 'items-end' : 'items-start'}`}
                        >
                          <div
                            className={`max-w-[84%] sm:max-w-[74%] rounded-2xl px-3.5 py-2.5 text-xs space-y-1.5 border ${
                              mine
                                ? 'bg-[#0B2523] text-white border-[#0B2523]'
                                : 'bg-white text-[#0B2523] border-[#E3DAC9]'
                            }`}
                          >
                            {!mine && (
                              <p className="text-[11px] font-semibold text-[#0F766E]">
                                {msg.senderName}
                              </p>
                            )}
                            {msg.replyToText && (
                              <div
                                className={`px-2.5 py-1 rounded-lg text-[11px] border ${
                                  mine
                                    ? 'bg-white/10 border-white/15 text-white/85'
                                    : 'bg-[#FAF7F0] border-[#E3DAC9] text-[#526562]'
                                }`}
                              >
                                {msg.replyToText}
                              </div>
                            )}
                            {msg.mediaUrl && (
                              <img
                                src={msg.mediaUrl}
                                alt="Shared attachment"
                                referrerPolicy="no-referrer"
                                className="rounded-xl max-h-56 w-auto object-cover"
                              />
                            )}
                            <p className="text-xs sm:text-[13px] whitespace-pre-wrap leading-relaxed">
                              {msg.text}
                            </p>
                            <div className="flex items-center justify-between gap-3 pt-0.5 text-[10px] opacity-75">
                              <span>{formatTimeAgo(msg.createdAt)}</span>
                              <button
                                type="button"
                                onClick={() => setReplyToText(msg.text.slice(0, 120))}
                                className="inline-flex items-center gap-1 hover:underline cursor-pointer"
                              >
                                <Reply className="w-3 h-3" />
                                Reply
                              </button>
                            </div>
                          </div>
                        </div>
                      );
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Message Composer */}
                <form
                  onSubmit={handleSendMessage}
                  className="p-3 sm:p-4 border-t border-[#E3DAC9] bg-white space-y-2"
                >
                  {replyToText && (
                    <div className="flex items-center justify-between gap-2 px-3 py-1.5 rounded-lg bg-[#FAF7F0] border border-[#E3DAC9] text-xs text-[#526562]">
                      <span className="truncate">Replying to: {replyToText}</span>
                      <button
                        type="button"
                        onClick={() => setReplyToText('')}
                        className="text-[#0B2523] cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  {messageMediaUrl && (
                    <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-[#EAF6F4] border border-[#BBE2DC] text-xs text-[#0F766E]">
                      <span>Photo ready to send</span>
                      <button
                        type="button"
                        onClick={() => setMessageMediaUrl('')}
                        className="ml-auto cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}
                  <div className="flex items-center gap-2">
                    <label
                      title="Attach photo"
                      className="min-h-[42px] min-w-[42px] flex items-center justify-center rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-[#0F766E] hover:border-[#0F766E] cursor-pointer shrink-0"
                    >
                      <ImagePlus className="w-4 h-4" />
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) =>
                          void handleUploadImage(e.target.files?.[0], setMessageMediaUrl)
                        }
                      />
                    </label>
                    <input
                      type="text"
                      maxLength={1000}
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      placeholder="Write a message..."
                      className="flex-1 min-h-[42px] px-3.5 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                    />
                    <button
                      type="submit"
                      disabled={sendingMsg || (!messageInput.trim() && !messageMediaUrl)}
                      className="min-h-[42px] px-4 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold inline-flex items-center gap-1.5 disabled:opacity-50 cursor-pointer shrink-0"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Send
                    </button>
                  </div>
                </form>
              </>
            )}
          </div>
        </section>
      )}

      {/* TAB 3: FRIENDS & PEOPLE DIRECTORY */}
      {subTab === 'friends' && (
        <div className="space-y-6">
          {incomingRequests.length > 0 && (
            <section className="bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-3">
              <h3 className="text-sm font-semibold text-[#0B2523]">
                Incoming Friend Requests ({incomingRequests.length})
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {incomingRequests.map((req) => (
                  <div
                    key={req.id}
                    className="p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B2523] truncate">
                        {req.requesterName}
                      </p>
                      <p className="text-xs text-[#526562]">
                        Sent {formatTimeAgo(req.createdAt)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void handleRespondFriendRequest(req, 'accepted')}
                        className="px-3 py-1.5 rounded-lg bg-[#0F766E] text-white text-xs font-semibold hover:bg-[#0D625B] cursor-pointer"
                      >
                        Accept
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleRespondFriendRequest(req, 'declined')}
                        className="px-3 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-[#526562] text-xs font-medium hover:text-red-700 cursor-pointer"
                      >
                        Decline
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <section className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-5 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold text-[#0B2523]">
                  BezzlePulse Community Members
                </h3>
                <p className="text-xs text-[#526562]">
                  Add friends, start private chats, or place live voice and video calls.
                </p>
              </div>
              <div className="relative w-full sm:w-64">
                <Search className="w-4 h-4 text-[#526562] absolute left-3 top-1/2 -translate-y-1/2" />
                <input
                  type="search"
                  value={peopleSearch}
                  onChange={(e) => setPeopleSearch(e.target.value)}
                  placeholder="Search people or parish..."
                  className="w-full pl-9 pr-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
              </div>
            </div>

            {filteredMembers.length === 0 ? (
              <div className="p-6 text-center bg-[#FAF7F0] rounded-2xl border border-[#E3DAC9] space-y-2.5">
                <div className="inline-flex items-center justify-center gap-2 px-3 py-1 rounded-full bg-white border border-[#E3DAC9]">
                  <img
                    src="/assets/aistudio/logo_dd1cb3d5.png"
                    alt="BezzlePulse Logo"
                    className="bezzle-neon-emblem w-5 h-5 rounded-md object-contain bg-white border shrink-0"
                  />
                  <span className="text-xs font-semibold text-[#0B2523]">
                    No other members match yet
                  </span>
                </div>
                <p className="text-xs text-[#526562]">
                  Share https://bezzlepulse.tech/?ref=BezzlePulse with friends so they can sign in and appear right here.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {filteredMembers.map((member) => {
                  const link = friendshipMapByPeer.get(member.uid);
                  const isFriend = link?.status === 'accepted';
                  const isPending = link?.status === 'pending';

                  return (
                    <div
                      key={member.uid}
                      className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex flex-col justify-between gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <AvatarCircle
                          name={member.displayName}
                          avatarUrl={member.avatarUrl}
                        />
                        <div className="min-w-0 flex-1 space-y-0.5">
                          <p className="text-sm font-semibold text-[#0B2523] truncate">
                            {member.displayName}
                          </p>
                          <p className="text-xs text-[#526562] truncate">
                            @{member.handle}
                            {member.parishOrCity ? ` · ${member.parishOrCity}` : ''}
                          </p>
                          {(member.statusNote || member.bio) && (
                            <p className="text-xs text-[#0B2523]/80 line-clamp-2 pt-1">
                              {member.statusNote || member.bio}
                            </p>
                          )}
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        {isFriend ? (
                          <button
                            type="button"
                            onClick={() => link && void handleRemoveFriend(link)}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-[#EAF6F4] border border-[#BBE2DC] text-[#0F766E] text-xs font-semibold cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            Friends
                          </button>
                        ) : isPending ? (
                          <span className="px-2.5 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-[#526562] text-xs font-medium">
                            {link?.requesterId === currentUserId ? 'Requested' : 'Pending Reply'}
                          </span>
                        ) : (
                          <button
                            type="button"
                            onClick={() => void handleSendFriendRequest(member)}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold cursor-pointer"
                          >
                            <UserPlus className="w-3.5 h-3.5" />
                            Add Friend
                          </button>
                        )}

                        <button
                          type="button"
                          onClick={() => void handleOpenOrStartDm(member)}
                          className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-xs font-medium text-[#0B2523] hover:border-[#0F766E] cursor-pointer"
                        >
                          <MessageCircle className="w-3.5 h-3.5" />
                          Chat
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onStartCall({
                              calleeId: member.uid,
                              calleeName: member.displayName,
                              mode: 'audio',
                            })
                          }
                          title="Voice call"
                          className="p-2 rounded-lg bg-white border border-[#E3DAC9] text-[#0F766E] hover:bg-[#EAF6F4] cursor-pointer"
                        >
                          <Phone className="w-3.5 h-3.5" />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            onStartCall({
                              calleeId: member.uid,
                              calleeName: member.displayName,
                              mode: 'video',
                            })
                          }
                          title="Video call"
                          className="p-2 rounded-lg bg-[#0B2523] text-white hover:bg-[#0F766E] cursor-pointer"
                        >
                          <Video className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        </div>
      )}

      {/* TAB 4: MY SOCIAL PROFILE */}
      {subTab === 'profile' && (
        <form
          onSubmit={handleSaveMyProfile}
          className="max-w-2xl bg-white border border-[#E3DAC9] rounded-3xl p-5 sm:p-7 space-y-5"
        >
          <div className="flex items-center gap-4">
            <AvatarCircle name={editName} avatarUrl={editAvatarUrl} size="lg" />
            <div className="space-y-1.5">
              <h3 className="text-base font-semibold text-[#0B2523]">
                Public Social Card
              </h3>
              <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-xs font-semibold text-[#0B2523] hover:border-[#0F766E] cursor-pointer">
                <Camera className="w-3.5 h-3.5 text-[#0F766E]" />
                Change Profile Photo
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={(e) =>
                    void handleUploadImage(e.target.files?.[0], setEditAvatarUrl, 360)
                  }
                />
              </label>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-medium text-[#526562]">Display Name</label>
              <input
                type="text"
                required
                maxLength={60}
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-[#526562]">Handle</label>
              <input
                type="text"
                required
                maxLength={40}
                value={editHandle}
                onChange={(e) => setEditHandle(e.target.value)}
                placeholder="kingston_vibes"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-[#526562]">Parish or City</label>
              <input
                type="text"
                maxLength={60}
                value={editParish}
                onChange={(e) => setEditParish(e.target.value)}
                placeholder="Montego Bay · Toronto"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="text-xs font-medium text-[#526562]">WhatsApp-Style Status</label>
              <input
                type="text"
                maxLength={80}
                value={editStatus}
                onChange={(e) => setEditStatus(e.target.value)}
                placeholder="Listening to Sound System"
                className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-medium text-[#526562]">Bio</label>
            <textarea
              rows={3}
              maxLength={160}
              value={editBio}
              onChange={(e) => setEditBio(e.target.value)}
              placeholder="Tell friends what events, music, and places you love..."
              className="w-full px-3.5 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-[#0B2523] focus:outline-none focus:border-[#0F766E] resize-none"
            />
          </div>

          <button
            type="submit"
            disabled={savingProfile}
            className="min-h-[44px] px-6 py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-sm font-semibold disabled:opacity-50 transition-colors cursor-pointer"
          >
            {savingProfile ? 'Saving...' : 'Save Public Profile'}
          </button>
        </form>
      )}

      {/* TAB 5: BEZZLEPULSE APP CENTER & MINI-APPS */}
      {subTab === 'apps' && (
        <div className="space-y-6">
          <div className="bg-gradient-to-br from-[#061C19] via-[#0B2E29] to-[#041412] text-white border border-emerald-500/30 rounded-3xl p-6 sm:p-8 shadow-xl space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-400 text-black flex items-center justify-center font-black shadow-lg">
                <Gamepad2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-[11px] font-bold text-amber-300 uppercase tracking-widest">
                  BEZZLEPULSE MINI-APP ECOSYSTEM
                </span>
                <h3 className="font-display text-2xl font-bold text-white">
                  App Center &amp; Installed Experiences
                </h3>
              </div>
            </div>
            <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed max-w-3xl">
              Installed directly inside BezzlePulse Social. Launch interactive games, live radio stations, music distribution hubs, smart trackers, and YouTube premiere video players instantly!
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              {
                id: 'dark-bloodline-777',
                title: 'DARK: Bloodline 777',
                category: 'Action-Adventure Game',
                desc: 'ARUENGO Originals · Mission 03 (Meet Ugly Head) with vehicle exploration & 777 purpose.',
                badge: 'FEATURED GAME',
                icon: Gamepad2,
                gradient: 'from-amber-500 to-rose-600',
                action: () => {
                  if (onJumpToSection) onJumpToSection('dark-bloodline-777');
                },
              },
              {
                id: 'nora-vs-aru',
                title: 'Nora vs ARU Ep. 002',
                category: 'YouTube Short & Meta Trap',
                desc: 'A Who Tief Mi Name? OG Circle Originals Episode 002 with live 9:16 vertical video player.',
                badge: 'NEW DROP',
                icon: Video,
                gradient: 'from-emerald-500 to-teal-600',
                action: () => {
                  if (onJumpToSection) onJumpToSection('nora-vs-aru-ep-002');
                },
              },
              {
                id: 'og-radio',
                title: 'OG Radio 24/7 Live',
                category: 'Live Audio Station',
                desc: 'Non-stop clean reggae & dancehall rotation spinning 24/7 with +$0.05 USDC earnings per stream.',
                badge: 'LIVE ON AIR',
                icon: Radio,
                gradient: 'from-blue-600 to-indigo-700',
                action: () => {
                  if (onJumpToSection) onJumpToSection('og-radio-live-station');
                },
              },
              {
                id: 'smart-tracker',
                title: 'Smart Tracker V8 Hub',
                category: 'Global Partner & Signals',
                desc: 'Live market signals, passive partner income, and Ref ST-PLGRPB-JOX2.',
                badge: 'PINNED PARTNER',
                icon: Users,
                gradient: 'from-amber-400 to-yellow-600',
                action: () => {
                  if (onJumpToSection) onJumpToSection('smart-tracker-v8');
                },
              },
              {
                id: 'distribution',
                title: '85/15 Music Distribution',
                category: 'Artist Royalty Studio',
                desc: 'Upload tracks free upfront, get ISRC codes, and keep 85%–90% of your royalties.',
                badge: 'CREATOR TOOL',
                icon: Heart,
                gradient: 'from-teal-500 to-emerald-700',
                action: () => {
                  if (onNavigateTab) onNavigateTab('distribution');
                },
              },
              {
                id: 'tv-showcase',
                title: 'BezzlePulse TV Hub',
                category: 'Streaming & Documentaries',
                desc: 'Watch 14 Shots & Back, Zidan Xqlusiv, and full Caribbean documentary catalogs.',
                badge: 'VIDEOS',
                icon: Video,
                gradient: 'from-purple-600 to-pink-600',
                action: () => {
                  if (onNavigateTab) onNavigateTab('tv');
                },
              },
            ].map((app) => (
              <div
                key={app.id}
                className="bg-white border border-[#E3DAC9] rounded-2xl p-5 flex flex-col justify-between gap-4 shadow-sm hover:border-[#0F766E] transition-all"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#0F766E]/10 text-[#0F766E] text-[10px] font-bold">
                      <app.icon className="w-3 h-3" />
                      {app.badge}
                    </span>
                    <span className="text-[11px] font-semibold text-[#526562]">
                      {app.category}
                    </span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0B2523]">
                    {app.title}
                  </h4>
                  <p className="text-xs text-[#526562] leading-relaxed">
                    {app.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={app.action}
                  className={`w-full py-2.5 rounded-xl bg-gradient-to-r ${app.gradient} text-white text-xs font-bold shadow-md hover:scale-[1.02] transition-transform cursor-pointer`}
                >
                  Launch App →
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full-Screen Story Viewer Modal */}
      {activeStory && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Story from ${activeStory.authorName}`}
          className="fixed inset-0 z-[70] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            className={`relative w-full max-w-sm rounded-3xl overflow-hidden bg-gradient-to-br ${STORY_TONES[activeStory.backdropTone] || STORY_TONES.emerald} text-white shadow-2xl min-h-[480px] flex flex-col justify-between p-5`}
          >
            {activeStory.mediaUrl && (
              <img
                src={activeStory.mediaUrl}
                alt={activeStory.caption}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/45" />

            <div className="relative z-10 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2.5 min-w-0">
                <AvatarCircle
                  name={activeStory.authorName}
                  avatarUrl={activeStory.authorAvatarUrl}
                  size="sm"
                />
                <div className="min-w-0">
                  <p className="text-xs font-semibold truncate">{activeStory.authorName}</p>
                  <p className="text-[10px] text-white/80">
                    {formatTimeAgo(activeStory.createdAt)} · {(activeStory.viewsCount || 0) + 1} views
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveStory(null)}
                aria-label="Close story"
                className="w-8 h-8 rounded-full bg-black/50 text-white flex items-center justify-center hover:bg-black cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="relative z-10 space-y-3">
              <p className="text-base font-semibold leading-snug">{activeStory.caption}</p>
              {activeStory.authorId === currentUserId && (
                <button
                  type="button"
                  onClick={async () => {
                    await deleteDoc(doc(db, 'stories', activeStory.id));
                    setActiveStory(null);
                    onToast('Story deleted.');
                  }}
                  className="text-xs text-red-300 hover:text-red-100 underline cursor-pointer"
                >
                  Delete Story
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function getThreadDisplayTitle(
  thread: ChatThread,
  currentUserId: string,
  profileMap: Map<string, PublicProfile>,
): string {
  if (thread.kind !== 'dm') return thread.title;
  const peerId = thread.memberIds.find((id) => id !== currentUserId);
  if (peerId && profileMap.has(peerId)) {
    return profileMap.get(peerId)!.displayName;
  }
  return thread.title;
}

function formatSortableMs(ts: unknown): number {
  if (!ts) return Date.now();
  if (typeof ts === 'string' || typeof ts === 'number') {
    const t = new Date(ts).getTime();
    return Number.isNaN(t) ? 0 : t;
  }
  if (
    typeof ts === 'object' &&
    ts !== null &&
    'toMillis' in ts &&
    typeof (ts as { toMillis: () => number }).toMillis === 'function'
  ) {
    return (ts as { toMillis: () => number }).toMillis();
  }
  if (
    typeof ts === 'object' &&
    ts !== null &&
    'seconds' in ts &&
    typeof (ts as { seconds: number }).seconds === 'number'
  ) {
    return (ts as { seconds: number }).seconds * 1000;
  }
  return 0;
}
