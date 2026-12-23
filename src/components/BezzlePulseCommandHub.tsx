import { useEffect, useRef, useState } from 'react';
import {
  Calendar,
  Check,
  Copy,
  Crown,
  Download,
  Flame,
  LogIn,
  Mail,
  Menu,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Music2,
  Newspaper,
  Pause,
  Play,
  Plus,
  Podcast,
  Radio,
  Search,
  Send,
  Share2,
  Shirt,
  ShoppingBag,
  Sparkles,
  Star,
  Tv,
  Upload,
  Users,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import type { NavTab, WalletConnection } from '../types';
import { formatShortAddress } from '../utils/web3';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface BezzlePulseCommandHubProps {
  onSelectTab: (tab: NavTab) => void;
  onOpenPost: () => void;
  onInstallApp: () => void;
  onOpenAuth: () => void;
  onJumpToOgRadio: () => void;
  onOpenChatCall: () => void;
  onTriggerGlobalBlast: () => void;
  onJumpToSpotlight: () => void;
  onJumpToShops: () => void;
  wallet: WalletConnection | null;
  bpPoints: number;
  isSignedIn: boolean;
  onToast: (msg: string) => void;
}

interface VerifiedIsrcRecord {
  code: string;
  title: string;
  artist: string;
  rotation: string;
}

const VERIFIED_ISRC_RECORDS: VerifiedIsrcRecord[] = [
  {
    code: 'USJ3V2466496',
    title: 'More Money',
    artist: 'Trapaneur ft. Vybz Kartel',
    rotation: 'OG Radio · Approved Main Rotation',
  },
  {
    code: 'QZPYN2562101',
    title: 'World Peace',
    artist: 'Trapaneur ft. Sustane',
    rotation: 'OG Radio · Clean Conscious Rotation',
  },
  {
    code: 'JMB78202600001',
    title: 'What A Hell',
    artist: 'Mr. Gallimore (P&W Music)',
    rotation: 'OG Radio · Gospel & Inspirational Block',
  },
];

const QUICK_TABS: Array<{ id: NavTab | 'radio'; label: string }> = [
  { id: 'scenes', label: 'Official Feed' },
  { id: 'freshair', label: 'Fresh Air' },
  { id: 'artists', label: 'Artists' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'tv', label: 'TV' },
  { id: 'radio', label: 'Radio' },
];

const TV_RADIO_COVER_URL =
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80';

const ISRC_STORAGE_KEY = 'bezzlepulse_isrc_saved_entries_v1';
const BAR_COUNT = 32;

export function BezzlePulseCommandHub({
  onSelectTab,
  onOpenPost,
  onInstallApp,
  onOpenAuth,
  onJumpToOgRadio,
  onOpenChatCall,
  onTriggerGlobalBlast,
  onJumpToSpotlight,
  onJumpToShops,
  wallet,
  bpPoints,
  isSignedIn,
  onToast,
}: BezzlePulseCommandHubProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [showMoreHubs, setShowMoreHubs] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [activeQuickTab, setActiveQuickTab] = useState<NavTab | 'radio'>('scenes');
  const [searchQuery, setSearchQuery] = useState('');
  const [isrcDrawerOpen, setIsrcDrawerOpen] = useState(false);
  const [isrcInput, setIsrcInput] = useState('');
  const [isrcResult, setIsrcResult] = useState<{
    status: 'found' | 'valid_format' | 'invalid';
    message: string;
    record?: VerifiedIsrcRecord;
  } | null>(null);
  const [savedIsrcs, setSavedIsrcs] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(ISRC_STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw) as string[];
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });
  const [copiedCode, setCopiedCode] = useState<string | null>(null);
  const [loadedTrackName, setLoadedTrackName] = useState<string | null>(null);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);

  const menuWrapperRef = useRef<HTMLDivElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const barRefs = useRef<Array<HTMLDivElement | null>>([]);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const analyserRef = useRef<AnalyserNode | null>(null);
  const sourceNodeRef = useRef<MediaElementAudioSourceNode | null>(null);
  const freqDataRef = useRef<Uint8Array<ArrayBuffer> | null>(null);
  const objectUrlRef = useRef<string | null>(null);
  const isPlayingRef = useRef(false);

  useEffect(() => {
    isPlayingRef.current = isAudioPlaying;
  }, [isAudioPlaying]);

  // Single managed requestAnimationFrame loop:
  // - Live Web Audio API frequency bars when local audio is playing
  // - Smooth idle wave bounce when paused or before loading a song
  useEffect(() => {
    let rafId = 0;

    const draw = () => {
      const analyser = analyserRef.current;
      const data = freqDataRef.current;
      const bars = barRefs.current;

      if (analyser && data && isPlayingRef.current) {
        analyser.getByteFrequencyData(data);
        for (let i = 0; i < BAR_COUNT; i++) {
          const bar = bars[i];
          if (!bar) continue;
          const v = data[i] || 0;
          const px = Math.max(10, Math.min(110, 10 + Math.round((v / 255) * 100)));
          bar.style.height = `${px}px`;
        }
      } else {
        const now = Date.now();
        for (let i = 0; i < BAR_COUNT; i++) {
          const bar = bars[i];
          if (!bar) continue;
          const h = 16 + Math.abs(Math.sin(now / 300 + i * 0.55)) * 74;
          bar.style.height = `${Math.round(h)}px`;
        }
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Revoke object URL and close AudioContext cleanly on unmount
  useEffect(() => {
    return () => {
      if (objectUrlRef.current) {
        URL.revokeObjectURL(objectUrlRef.current);
        objectUrlRef.current = null;
      }
      if (audioCtxRef.current) {
        void audioCtxRef.current.close().catch(() => undefined);
        audioCtxRef.current = null;
      }
    };
  }, []);

  const ensureAudioGraph = () => {
    const audioEl = audioRef.current;
    if (!audioEl) return;

    if (!audioCtxRef.current) {
      const AudioCtxCtor =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtxCtor) return;
      const ctx = new AudioCtxCtor();
      const analyser = ctx.createAnalyser();
      analyser.fftSize = 64;
      const source = ctx.createMediaElementSource(audioEl);
      source.connect(analyser);
      analyser.connect(ctx.destination);
      audioCtxRef.current = ctx;
      analyserRef.current = analyser;
      sourceNodeRef.current = source;
      freqDataRef.current = new Uint8Array(new ArrayBuffer(analyser.frequencyBinCount));
    }

    if (audioCtxRef.current.state === 'suspended') {
      void audioCtxRef.current.resume().catch(() => undefined);
    }
  };

  const handleSongFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (objectUrlRef.current) {
      URL.revokeObjectURL(objectUrlRef.current);
    }
    const nextUrl = URL.createObjectURL(file);
    objectUrlRef.current = nextUrl;

    const audioEl = audioRef.current;
    if (!audioEl) return;

    audioEl.src = nextUrl;
    setLoadedTrackName(file.name.replace(/\.[^.]+$/, ''));
    ensureAudioGraph();
    void audioEl
      .play()
      .then(() => {
        setIsAudioPlaying(true);
        onToast(`Playing "${file.name}" with live bass visualizer!`);
      })
      .catch(() => {
        setIsAudioPlaying(false);
        onToast('Song loaded. Tap Play to start audio.');
      });

    // Allow selecting the same file again
    e.target.value = '';
  };

  const handleToggleLocalAudio = () => {
    const audioEl = audioRef.current;
    if (!audioEl || !loadedTrackName) {
      fileInputRef.current?.click();
      return;
    }
    if (audioEl.paused) {
      ensureAudioGraph();
      void audioEl.play().catch(() => undefined);
    } else {
      audioEl.pause();
    }
  };

  useEffect(() => {
    if (!menuOpen && !shareOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        setShareOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen, shareOpen]);

  useEffect(() => {
    try {
      localStorage.setItem(ISRC_STORAGE_KEY, JSON.stringify(savedIsrcs));
    } catch {
      // ignore storage errors
    }
  }, [savedIsrcs]);

  const handleQuickTab = (id: NavTab | 'radio') => {
    setActiveQuickTab(id);
    if (id === 'radio') {
      onJumpToOgRadio();
      return;
    }
    if (id === 'scenes') {
      document
        .getElementById('live-pulse-feed')
        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }
    onSelectTab(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim().toLowerCase();
    if (!q) {
      onToast('Type music, fashion, artists, shops, TV, radio, or an ISRC code.');
      return;
    }
    if (q.includes('isrc') || /^[a-z]{2}[a-z0-9]{3}\d{7}$/i.test(q.replace(/-/g, ''))) {
      setIsrcDrawerOpen(true);
      setIsrcInput(searchQuery.trim().toUpperCase());
      runIsrcCheck(searchQuery.trim());
      return;
    }
    if (q.includes('fashion') || q.includes('clarks') || q.includes('style') || q.includes('wear')) {
      onSelectTab('fashion');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (q.includes('shop') || q.includes('store') || q.includes('gear') || q.includes('sponsor') || q.includes('tracker')) {
      onJumpToShops();
      return;
    }
    if (q.includes('radio') || q.includes('og')) {
      onJumpToOgRadio();
      return;
    }
    if (q.includes('tv') || q.includes('video') || q.includes('movie') || q.includes('doc')) {
      onSelectTab('tv');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (q.includes('fresh')) {
      onSelectTab('freshair');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (q.includes('artist') || q.includes('muta') || q.includes('kemikal') || q.includes('swagah')) {
      onSelectTab('artists');
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    onSelectTab('soundtrack');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    onToast(`Opened Sound System for "${searchQuery.trim()}"`);
  };

  const runIsrcCheck = (raw: string) => {
    const clean = raw.replace(/[^A-Za-z0-9]/g, '').toUpperCase();
    if (!clean) {
      setIsrcResult(null);
      return;
    }
    const match = VERIFIED_ISRC_RECORDS.find((r) => r.code === clean);
    if (match) {
      setIsrcResult({
        status: 'found',
        message: `Verified in BezzlePulse / OG Radio catalog: ${match.artist} — "${match.title}"`,
        record: match,
      });
      return;
    }
    if (/^[A-Z]{2}[A-Z0-9]{3}\d{7}$/.test(clean)) {
      setIsrcResult({
        status: 'valid_format',
        message: `Valid 12-character ISRC format (${clean}). Ready to save & submit for OG Radio registration.`,
      });
      if (!savedIsrcs.includes(clean)) {
        setSavedIsrcs((prev) => [clean, ...prev].slice(0, 12));
      }
      return;
    }
    setIsrcResult({
      status: 'invalid',
      message:
        'Standard ISRC codes are 12 characters (CC-XXX-YY-NNNNN), e.g. USJ3V2466496.',
    });
  };

  const handleCopyIsrc = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);
      setCopiedCode(code);
      onToast(`Copied ISRC ${code}`);
      window.setTimeout(() => setCopiedCode(null), 2000);
    } catch {
      onToast(`ISRC: ${code}`);
    }
  };

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://bezzlepulse.com';
  const shareText =
    'Tap in on BezzlePulse — Jamaica & Diaspora Hub (TV Radio, Music, Fashion, ISRC & Web3 Rewards)!';
  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedText = encodeURIComponent(shareText);

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setLinkCopied(true);
      onToast('BezzlePulse link copied!');
      window.setTimeout(() => setLinkCopied(false), 2200);
    } catch {
      onToast(`Share link: ${shareUrl}`);
    }
  };

  const handleNativeShare = async () => {
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title: 'BezzlePulse — Jamaica & Diaspora Hub',
          text: shareText,
          url: shareUrl,
        });
        setShareOpen(false);
        return;
      } catch {
        // User cancelled or browser blocked native share; fall back to copy
      }
    }
    void handleCopyShareLink();
  };

  const menuActions: Array<{
    label: string;
    icon: typeof Tv;
    bgClass: string;
    iconColorClass: string;
    onClick: () => void;
    keepOpen?: boolean;
  }> = [
    {
      label: 'TV',
      icon: Play,
      bgClass: 'bg-[#7b2ff7]',
      iconColorClass: 'text-white fill-white',
      onClick: () => onSelectTab('tv'),
    },
    {
      label: 'Radio',
      icon: Radio,
      bgClass: 'bg-[#ff2d55]',
      iconColorClass: 'text-white',
      onClick: onJumpToOgRadio,
    },
    {
      label: 'Music',
      icon: Music2,
      bgClass: 'bg-[#1db954]',
      iconColorClass: 'text-white',
      onClick: () => onSelectTab('soundtrack'),
    },
    {
      label: 'Fashion',
      icon: Shirt,
      bgClass: 'bg-[#ff5a8a]',
      iconColorClass: 'text-white',
      onClick: () => onSelectTab('fashion'),
    },
    {
      label: 'Artists',
      icon: Mic,
      bgClass: 'bg-[#ff6a00]',
      iconColorClass: 'text-white',
      onClick: () => onSelectTab('artists'),
    },
    {
      label: 'Shops',
      icon: ShoppingBag,
      bgClass: 'bg-[#f5c542]',
      iconColorClass: 'text-[#0a1f14]',
      onClick: onJumpToShops,
    },
    {
      label: 'ISRC',
      icon: Music2,
      bgClass: 'bg-[#1db954]',
      iconColorClass: 'text-white',
      onClick: () => {
        setIsrcDrawerOpen(true);
        document
          .getElementById('bezzlepulse-original-hub')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
    },
    {
      label: 'Spotlight',
      icon: Star,
      bgClass: 'bg-[#e6b800]',
      iconColorClass: 'text-white fill-white',
      onClick: onJumpToSpotlight,
    },
    {
      label: 'Chat & Call',
      icon: MessageCircle,
      bgClass: 'bg-[#1db954]',
      iconColorClass: 'text-white',
      onClick: onOpenChatCall,
    },
    {
      label: 'Blast',
      icon: Zap,
      bgClass: 'bg-[#ff4d00]',
      iconColorClass: 'text-white fill-white',
      onClick: onTriggerGlobalBlast,
    },
    {
      label: 'Fresh Air',
      icon: Flame,
      bgClass: 'bg-[#5cb85c]',
      iconColorClass: 'text-white',
      onClick: () => onSelectTab('freshair'),
    },
    {
      label: 'Live',
      icon: Users,
      bgClass: 'bg-[#ff2d55]',
      iconColorClass: 'text-white',
      onClick: () => handleQuickTab('scenes'),
    },
    {
      label: 'Podcasts',
      icon: Podcast,
      bgClass: 'bg-[#a855f7]',
      iconColorClass: 'text-white',
      onClick: () => onSelectTab('tv'),
    },
    {
      label: 'News',
      icon: Newspaper,
      bgClass: 'bg-[#3b82f6]',
      iconColorClass: 'text-white',
      onClick: () => onSelectTab('news'),
    },
    {
      label: 'Events',
      icon: Calendar,
      bgClass: 'bg-[#065f46]',
      iconColorClass: 'text-white',
      onClick: () => handleQuickTab('scenes'),
    },
    {
      label: 'More',
      icon: MoreHorizontal,
      bgClass: 'bg-neutral-200',
      iconColorClass: 'text-neutral-700',
      keepOpen: true,
      onClick: () => setShowMoreHubs((prev) => !prev),
    },
  ];

  const extraHubLinks: Array<{ label: string; tab: NavTab }> = [
    { label: 'Viral Hub', tab: 'viral' },
    { label: 'Arcade', tab: 'arcade' },
    { label: 'Shorts', tab: 'shorts' },
    { label: 'Shuttles', tab: 'shuttles' },
    { label: 'Payouts', tab: 'payouts' },
    { label: 'AdSense', tab: 'adsense' },
    { label: 'Analytics', tab: 'analytics' },
    { label: 'Creator Studio', tab: 'creator' },
  ];

  return (
    <div id="bezzlepulse-original-hub" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="md" edges />
      <section
        aria-label="BezzlePulse Original Command Hub"
        className="relative overflow-hidden rounded-3xl border-2 border-[#f5c542]/70 bg-[#0a1f14] text-white shadow-[0_24px_70px_-22px_rgba(245,197,66,0.35)]"
      >
        {/* Top Command Header */}
        <div className="relative flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-4 border-b border-[#2a5a3a]/60">
          <div className="min-w-0">
            <p className="font-black text-xl sm:text-2xl tracking-tight text-[#f5c542] leading-none">
              BEZZLEPULSE
            </p>
            <p className="text-[10px] tracking-[0.14em] uppercase text-white/85 mt-1">
              Jamaica &amp; Diaspora Hub
            </p>
          </div>

          <div
            ref={menuWrapperRef}
            className="relative flex flex-wrap items-center gap-2 shrink-0"
          >
            <button
              type="button"
              onClick={onOpenPost}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-white text-[#0a1f14] text-xs font-extrabold hover:bg-amber-100 transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              Post
            </button>
            <button
              type="button"
              onClick={onInstallApp}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#1a3a28] text-white border border-[#f5c542] text-xs font-extrabold hover:bg-[#224c35] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#f5c542]" />
              Install
            </button>
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#f5c542] text-[#0a1f14] text-xs font-extrabold hover:brightness-105 transition-all cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              {isSignedIn ? 'Account' : 'Log In'}
            </button>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-label="Open All in BezzlePulse menu"
              onClick={() => {
                setShareOpen(false);
                setShowMoreHubs(false);
                setMenuOpen(true);
              }}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-[#1a3a28] text-white border border-[#f5c542] hover:bg-[#224c35] transition-colors cursor-pointer"
            >
              {menuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Scrollable Quick Tabs */}
        <div
          role="tablist"
          aria-label="BezzlePulse Quick Tabs"
          className="flex items-center gap-5 px-4 sm:px-6 pt-3 pb-2 text-xs sm:text-sm overflow-x-auto no-scrollbar"
        >
          {QUICK_TABS.map((tab) => {
            const active = activeQuickTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => handleQuickTab(tab.id)}
                className={`pb-1.5 whitespace-nowrap shrink-0 transition-colors cursor-pointer border-b-2 ${
                  active
                    ? 'text-[#f5c542] border-[#f5c542] font-extrabold'
                    : 'text-white/80 border-transparent hover:text-white font-medium'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="px-4 sm:px-6 pb-6 space-y-4">
          {/* Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 bg-[#0f2e1d] border border-[#f5c542] rounded-full px-3 py-1.5"
          >
            <Search className="w-4 h-4 text-[#f5c542] shrink-0 ml-1" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search BezzlePulse - Music, Fashion, Artists, Shops, ISRC..."
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-white placeholder:text-white/55 text-xs sm:text-sm py-1.5"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-[#f5c542] text-[#0a1f14] text-xs font-black hover:brightness-105 transition-all cursor-pointer shrink-0"
            >
              SEARCH
            </button>
          </form>

          {/* SHOP & ISRC Bold Split Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={onJumpToShops}
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#f5c542] text-[#0a1f14] hover:brightness-105 transition-all text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-black/10 flex items-center justify-center shrink-0">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-base font-black leading-tight">SHOP</p>
                <p className="text-[11px] font-semibold opacity-80 truncate">
                  Music · Fashion · Gear · Sponsors
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setIsrcDrawerOpen((prev) => !prev)}
              className="flex items-center gap-3.5 p-4 rounded-2xl bg-[#1db954] text-white hover:brightness-105 transition-all text-left cursor-pointer"
            >
              <div className="w-11 h-11 rounded-xl bg-black/15 flex items-center justify-center shrink-0">
                <Music2 className="w-6 h-6" />
              </div>
              <div className="min-w-0">
                <p className="text-base font-black leading-tight">ISRC</p>
                <p className="text-[11px] font-semibold text-white/90 truncate">
                  Find · Verify · Register Codes
                </p>
              </div>
            </button>
          </div>

          {/* Interactive ISRC Lookup & Verification Drawer */}
          {isrcDrawerOpen && (
            <div className="rounded-2xl bg-[#0f2e1d] border border-[#1db954]/70 p-4 sm:p-5 space-y-4">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-extrabold text-white">
                    ISRC Finder, Verifier &amp; Saved Registry
                  </h3>
                  <p className="text-xs text-white/75">
                    Check any 12-character ISRC against OG Radio’s verified releases or save codes locally.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsrcDrawerOpen(false)}
                  aria-label="Close ISRC tool"
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runIsrcCheck(isrcInput);
                }}
                className="flex flex-col sm:flex-row gap-2"
              >
                <input
                  type="text"
                  value={isrcInput}
                  onChange={(e) => setIsrcInput(e.target.value)}
                  placeholder="Enter ISRC, e.g. USJ3V2466496"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-[#06180f] border border-white/15 text-xs font-mono text-white placeholder:text-white/40 focus:outline-none focus:border-[#1db954]"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-[#1db954] text-white text-xs font-black hover:brightness-105 cursor-pointer shrink-0"
                >
                  Verify ISRC
                </button>
              </form>

              {isrcResult && (
                <div
                  className={`p-3 rounded-xl text-xs border ${
                    isrcResult.status === 'found'
                      ? 'bg-[#1db954]/15 border-[#1db954]/50 text-emerald-100'
                      : isrcResult.status === 'valid_format'
                        ? 'bg-[#f5c542]/15 border-[#f5c542]/50 text-amber-100'
                        : 'bg-red-500/15 border-red-400/50 text-red-100'
                  }`}
                >
                  {isrcResult.message}
                </div>
              )}

              <div className="space-y-1.5">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#f5c542]">
                  Verified OG Radio ISRCs
                </p>
                <div className="divide-y divide-white/10 rounded-xl border border-white/10 bg-[#06180f]/80">
                  {VERIFIED_ISRC_RECORDS.map((rec) => (
                    <div
                      key={rec.code}
                      className="px-3.5 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-[#f5c542]">
                          {rec.code}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-white/30">
                          ·
                        </span>
                        <span className="text-white font-semibold">{rec.title}</span>
                        <span className="text-white/65 ml-1.5">{rec.artist}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleCopyIsrc(rec.code)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] font-semibold text-white cursor-pointer"
                      >
                        {copiedCode === rec.code ? (
                          <Check className="w-3 h-3 text-[#1db954]" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        {copiedCode === rec.code ? 'Copied' : 'Copy'}
                      </button>
                    </div>
                  ))}
                  {savedIsrcs.map((code) => (
                    <div
                      key={code}
                      className="px-3.5 py-2 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-mono text-emerald-300">
                        {code} <span className="font-sans text-white/55">· Saved locally</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopyIsrc(code)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-[11px] text-white cursor-pointer"
                      >
                        <Copy className="w-3 h-3" />
                        Copy
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* Ornamental Divider */}
          <p className="text-center text-[11px] tracking-[0.5em] text-[#f5c542] select-none pt-1">
            ✦ 🌿 ✦ 🌿 ✦
          </p>

          {/* BEZZLEPULSE CORE · WEB3 (Live Wallet, Real XP/BP & In-App ISRC Registration) */}
          <div className="rounded-2xl border-2 border-[#f5c542] bg-[#0f2e1d] p-4 sm:p-5 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h2 className="text-lg sm:text-xl font-black text-[#f5c542] tracking-tight">
                  BEZZLEPULSE CORE · WEB3
                </h2>
                <p className="text-xs text-white/85">
                  Fresh Air Web3 Feed · Watch = Earn · Post = Earn · ISRC Royalty
                </p>
              </div>
              <div className="text-xs font-mono space-y-0.5 sm:text-right">
                <p className={wallet ? 'text-[#1db954] font-bold' : 'text-white/75'}>
                  Wallet:{' '}
                  {wallet ? `${formatShortAddress(wallet.address)} Connected` : 'Not Connected'}
                </p>
                <p className="text-amber-200">
                  BP Points: <strong className="text-white">{Number(bpPoints || 0).toLocaleString()}</strong> · ISRC:{' '}
                  <strong className="text-[#f5c542]">
                    {savedIsrcs[0] || VERIFIED_ISRC_RECORDS[0].code}
                  </strong>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
              <button
                type="button"
                onClick={onOpenAuth}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#f5c542] text-[#0a1f14] text-xs font-black hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                <Wallet className="w-4 h-4 shrink-0" />
                {wallet ? 'Manage Wallet' : 'Connect Wallet'}
              </button>

              <button
                type="button"
                onClick={() => {
                  onSelectTab('tv');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  onToast('Watch BezzlePulse TV clips or listen to OG Radio to earn verified BP / USDC rewards!');
                }}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#1db954] text-white text-xs font-black hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-4 h-4 shrink-0 fill-white" />
                Watch +10 BP · Claim
              </button>

              <button
                type="button"
                onClick={() => {
                  setIsrcDrawerOpen(true);
                  document
                    .getElementById('bezzlepulse-original-hub')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#1a3a28] text-[#f5c542] border border-[#f5c542] text-xs font-black hover:bg-[#234d36] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Music2 className="w-4 h-4 shrink-0" />
                Register ISRC
              </button>
            </div>
          </div>

          {/* BEZZLEPULSE TV + RADIO Stage Card with Real 32-Bar Web Audio Bass Visualizer */}
          <div className="relative rounded-2xl overflow-hidden border-2 border-[#f5c542] bg-black min-h-[360px] sm:min-h-[410px] flex flex-col justify-end">
            <img
              src={TV_RADIO_COVER_URL}
              alt="BezzlePulse TV + Radio Live Deck"
              referrerPolicy="no-referrer"
              className="absolute inset-0 w-full h-full object-cover opacity-55"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#06180f]/95 via-black/40 to-black/25" />

            {/* Top-left LIVE + TV Radio Badges */}
            <div className="absolute top-3.5 left-3.5 z-10 flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ff2d55] text-white text-xs font-black shadow-md">
                <Play className="w-3 h-3 fill-white" />
                LIVE
              </span>
              <span className="px-3 py-1 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 text-white text-xs font-bold">
                TV Radio
              </span>
            </div>

            <div className="relative z-10 p-4 sm:p-6 space-y-1">
              <h2 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-none">
                BEZZLEPULSE TV + RADIO
              </h2>
              <p className="text-xs sm:text-sm text-white/85 pt-1">
                Fresh Air · Live Now · Watch = Earn · Post = Earn
              </p>
              {loadedTrackName && (
                <p className="text-xs font-mono text-[#f5c542] truncate pt-0.5">
                  {isAudioPlaying ? 'Now Playing: ' : 'Loaded: '}
                  {loadedTrackName}
                </p>
              )}
            </div>

            {/* 32-Bar Frequency-Reactive Bass Lights */}
            <div
              aria-hidden="true"
              className="relative z-10 flex items-end gap-[3px] sm:gap-1 h-[112px] px-4 sm:px-6 pb-3"
            >
              {Array.from({ length: BAR_COUNT }, (_, idx) => (
                <div
                  key={idx}
                  ref={(el) => {
                    barRefs.current[idx] = el;
                  }}
                  style={{
                    height: '18px',
                    background: 'linear-gradient(to top, #f5c542, #1db954, #ffffff)',
                  }}
                  className="flex-1 rounded-t-md min-h-[8px] transition-[height] duration-75 will-change-[height]"
                />
              ))}
            </div>

            {/* Play/Load Song & Live TV Controls */}
            <div className="relative z-10 flex flex-wrap sm:flex-nowrap items-center gap-2.5 px-4 sm:px-6 pb-4">
              <button
                type="button"
                onClick={handleToggleLocalAudio}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#f5c542] text-[#0a1f14] text-xs sm:text-sm font-black hover:brightness-105 transition-all cursor-pointer whitespace-nowrap"
              >
                {loadedTrackName ? (
                  isAudioPlaying ? (
                    <>
                      <Pause className="w-4 h-4 fill-[#0a1f14]" />
                      Pause Song
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 fill-[#0a1f14]" />
                      Resume Song
                    </>
                  )
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-[#0a1f14]" />
                    Play Music / Load Song
                  </>
                )}
              </button>

              {loadedTrackName && (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  title="Load another audio file"
                  className="inline-flex items-center justify-center gap-1.5 py-3 px-4 rounded-full bg-[#1a3a28] text-white border border-[#f5c542] text-xs font-extrabold hover:bg-[#244e37] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Upload className="w-3.5 h-3.5 text-[#f5c542]" />
                  Change
                </button>
              )}

              <button
                type="button"
                onClick={() => {
                  onSelectTab('tv');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#ff2d55] text-white text-xs sm:text-sm font-black hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
              >
                <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
                LIVE TV
              </button>
            </div>

            {/* Quick Category Buttons */}
            <div className="relative z-10 flex flex-wrap items-center gap-2 px-4 sm:px-6 pb-5">
              <button
                type="button"
                onClick={() => onSelectTab('soundtrack')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a3a28]/90 border border-[#f5c542] text-xs font-semibold text-white hover:bg-[#234d36] transition-colors cursor-pointer"
              >
                <Music2 className="w-3.5 h-3.5 text-[#f5c542]" />
                Music
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('fashion')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a3a28]/90 border border-[#f5c542] text-xs font-semibold text-white hover:bg-[#234d36] transition-colors cursor-pointer"
              >
                <Shirt className="w-3.5 h-3.5 text-[#f5c542]" />
                Fashion
              </button>
              <button
                type="button"
                onClick={() => onSelectTab('tv')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a3a28]/90 border border-[#f5c542] text-xs font-semibold text-white hover:bg-[#234d36] transition-colors cursor-pointer"
              >
                <Tv className="w-3.5 h-3.5 text-[#f5c542]" />
                TV
              </button>
              <button
                type="button"
                onClick={onJumpToOgRadio}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#1a3a28]/90 border border-[#f5c542] text-xs font-semibold text-white hover:bg-[#234d36] transition-colors cursor-pointer"
              >
                <Radio className="w-3.5 h-3.5 text-[#f5c542]" />
                Radio
              </button>
            </div>

            <input
              ref={fileInputRef}
              type="file"
              accept="audio/*"
              onChange={handleSongFileChange}
              className="hidden"
            />
            <audio
              ref={audioRef}
              onPlay={() => {
                setIsAudioPlaying(true);
                ensureAudioGraph();
              }}
              onPause={() => setIsAudioPlaying(false)}
              onEnded={() => setIsAudioPlaying(false)}
              className="hidden"
            />
          </div>

          {/* Share to BezzlePulse Button */}
          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              setShareOpen(true);
            }}
            className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-full bg-[#f5c542] text-[#0a1f14] text-sm font-black tracking-wide hover:brightness-105 transition-all cursor-pointer shadow-lg"
          >
            <Share2 className="w-4 h-4" />
            SHARE TO BEZZLEPULSE
          </button>

          {/* Action Footer Bar (Chat & Call + Blast) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
            <button
              type="button"
              onClick={onOpenChatCall}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#1a3a28] text-white border border-[#f5c542] text-sm font-black hover:bg-[#244e37] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#f5c542]" />
              Chat &amp; Call
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="flex items-center justify-center gap-2 py-3 px-4 rounded-full bg-[#f5c542] text-[#0a1f14] text-sm font-black hover:brightness-105 transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4 fill-[#0a1f14]" />
              Blast
            </button>
          </div>
        </div>
      </section>

      {/* 1. ALL IN BEZZLEPULSE — Bottom Sheet 16-Tile Menu */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="All in BezzlePulse menu"
          onClick={(e) => {
            if (e.target === e.currentTarget) setMenuOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-end justify-center p-0 sm:p-4"
        >
          <div className="bg-white text-neutral-900 w-full max-w-[480px] rounded-t-3xl sm:rounded-3xl p-5 max-h-[85vh] overflow-y-auto shadow-2xl space-y-4">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2 min-w-0">
                <h3 className="text-lg font-black tracking-tight text-neutral-950 truncate">
                  All in BezzlePulse
                </h3>
                <Crown className="w-4 h-4 text-amber-500 fill-amber-400 shrink-0" />
                <span className="text-[11px] text-neutral-500 font-medium hidden sm:inline">
                  One tap · Everything
                </span>
              </div>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setMenuOpen(false)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-4 gap-3.5 text-center">
              {menuActions.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => {
                      if (!item.keepOpen) setMenuOpen(false);
                      item.onClick();
                    }}
                    className="group flex flex-col items-center gap-1.5 cursor-pointer"
                  >
                    <div
                      className={`w-14 h-14 rounded-2xl ${item.bgClass} flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform`}
                    >
                      <Icon className={`w-6 h-6 ${item.iconColorClass}`} />
                    </div>
                    <span className="text-[11px] font-bold text-neutral-800 leading-tight">
                      {item.label}
                    </span>
                  </button>
                );
              })}
            </div>

            {showMoreHubs && (
              <div className="pt-3 border-t border-neutral-200 space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500" />
                  More BezzlePulse Hubs
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {extraHubLinks.map((hub) => (
                    <button
                      key={hub.tab}
                      type="button"
                      onClick={() => {
                        setMenuOpen(false);
                        setShowMoreHubs(false);
                        onSelectTab(hub.tab);
                      }}
                      className="px-3 py-2 rounded-xl bg-neutral-100 hover:bg-[#0a1f14] hover:text-[#f5c542] text-neutral-800 text-xs font-bold transition-colors text-left cursor-pointer"
                    >
                      {hub.label}
                    </button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 2. SHARE TO BEZZLEPULSE — Bottom Sheet */}
      {shareOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Share to BezzlePulse"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShareOpen(false);
          }}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-[2px] flex items-end justify-center p-0 sm:p-4"
        >
          <div className="bg-white text-neutral-900 w-full max-w-[480px] rounded-t-3xl sm:rounded-3xl p-5 max-h-[85vh] overflow-y-auto shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-lg font-black text-neutral-950">
                  Share to BezzlePulse
                </h3>
                <p className="text-xs text-neutral-500">
                  TV Radio · Music · Fashion · Web3 Hub
                </p>
              </div>
              <button
                type="button"
                aria-label="Close share sheet"
                onClick={() => setShareOpen(false)}
                className="w-8 h-8 rounded-full bg-neutral-100 hover:bg-neutral-200 flex items-center justify-center text-neutral-700 cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Social Circle Icon Row */}
            <div className="flex items-center gap-4 overflow-x-auto pb-1">
              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 shrink-0"
              >
                <div className="w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">WhatsApp</span>
              </a>

              <a
                href={`https://twitter.com/intent/tweet?text=${encodedText}&url=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 shrink-0"
              >
                <div className="w-14 h-14 rounded-full bg-neutral-950 text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform font-black text-lg">
                  𝕏
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">X</span>
              </a>

              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 shrink-0"
              >
                <div className="w-14 h-14 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform font-black text-xl">
                  f
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">Facebook</span>
              </a>

              <a
                href={`https://t.me/share/url?url=${encodedUrl}&text=${encodedText}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5 shrink-0"
              >
                <div className="w-14 h-14 rounded-full bg-[#26A5E4] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <Send className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">Telegram</span>
              </a>

              <a
                href={`mailto:?subject=${encodeURIComponent('BezzlePulse — Jamaica & Diaspora Hub')}&body=${encodeURIComponent(`${shareText}\n\n${shareUrl}`)}`}
                className="flex flex-col items-center gap-1.5 shrink-0"
              >
                <div className="w-14 h-14 rounded-full bg-[#0a1f14] text-[#f5c542] flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <Mail className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">Email</span>
              </a>

              <button
                type="button"
                onClick={() => void handleNativeShare()}
                className="flex flex-col items-center gap-1.5 shrink-0 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-full bg-[#f5c542] text-[#0a1f14] flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <Share2 className="w-5 h-5" />
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">More</span>
              </button>
            </div>

            {/* In-App Share Actions */}
            <div className="divide-y divide-neutral-100 border-t border-b border-neutral-100">
              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  onOpenPost();
                }}
                className="w-full py-3 flex items-center justify-between text-sm font-bold text-neutral-900 hover:text-[#065f46] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Plus className="w-4 h-4 text-[#1db954]" />
                  Post to BezzlePulse Feed
                </span>
                <span className="text-xs text-neutral-400">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  onOpenChatCall();
                }}
                className="w-full py-3 flex items-center justify-between text-sm font-bold text-neutral-900 hover:text-[#065f46] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <MessageCircle className="w-4 h-4 text-[#1db954]" />
                  Send in Chat &amp; Call
                </span>
                <span className="text-xs text-neutral-400">→</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  onTriggerGlobalBlast();
                }}
                className="w-full py-3 flex items-center justify-between text-sm font-bold text-neutral-900 hover:text-[#065f46] cursor-pointer"
              >
                <span className="inline-flex items-center gap-2.5">
                  <Zap className="w-4 h-4 text-[#ff4d00] fill-[#ff4d00]" />
                  Blast Worldwide
                </span>
                <span className="text-xs text-neutral-400">→</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => void handleCopyShareLink()}
              className="mx-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0a1f14] text-white text-sm font-black hover:bg-[#143724] transition-colors cursor-pointer"
            >
              {linkCopied ? (
                <>
                  <Check className="w-4 h-4 text-[#1db954]" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-[#f5c542]" />
                  Copy Link
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
