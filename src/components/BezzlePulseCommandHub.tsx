import { useEffect, useRef, useState } from 'react';
import {
  ArrowDown,
  Calendar,
  Check,
  ChevronRight,
  Copy,
   Crown,
  Download,
  Flame,
  Heart,
  Link2,
  LogIn,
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
  Share,
  Share2,
  Shirt,
  ShoppingBag,
  Sparkles,
  Star,
  Tv,
  Upload,
  Users,
  X,
  Zap,
} from 'lucide-react';
import type { FreshAirRiddimUpload, NavTab, WalletConnection } from '../types';
import { BezzleMascotScrollHero } from './BezzleMascotScrollHero';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const DEFAULT_FRESH_AIR_THUMB = '/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg';
const SPVZO_FRESH_AIR_THUMB = '/assets/aistudio/IMG-20261222-WA0012_4b26bd8c.jpg';

function resolveFreshAirCoverArt(coverUrl?: string, title?: string): string {
  if (!coverUrl || coverUrl.includes('IMG-20261220-WA0008_50e2814d')) {
    if (title && /\bsp[av]z+o\b/i.test(title)) {
      return SPVZO_FRESH_AIR_THUMB;
    }
    return DEFAULT_FRESH_AIR_THUMB;
  }
  return coverUrl;
}

function getThumbAlignClass(
  position: 'top' | 'center' | 'bottom' = 'center',
  fit: 'cover' | 'contain' = 'cover',
): string {
  const fitClass = fit === 'contain' ? 'object-contain bg-[#04140e]' : 'object-cover';
  const posClass =
    position === 'top'
      ? 'object-top'
      : position === 'bottom'
        ? 'object-bottom'
        : 'object-center';
  return `${fitClass} ${posClass}`;
}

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
  freshAirRiddims?: FreshAirRiddimUpload[];
  wallet: WalletConnection | null;
  bpPoints: number;
  scrollProgressPct?: number;
  onClaimScrollBp?: () => void;
  onOpenAdPopup?: () => void;
  onOpenNotifications?: () => void;
  isSignedIn: boolean;
  onOpenTvFamilyModal?: () => void;
  onOpenGuanabanaSpotlight?: () => void;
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
  { id: 'distribution', label: '💓 85/15 Distro' },
  { id: 'scrollfeed', label: '📱 Scroll Feed' },
  { id: 'freshair', label: 'Fresh Air' },
  { id: 'artists', label: 'Artists' },
  { id: 'fashion', label: 'Fashion' },
  { id: 'tv', label: 'TV' },
  { id: 'radio', label: 'Radio' },
  { id: 'community', label: 'Community' },
  { id: 'bulletin', label: 'Bulletin' },
];

const TV_RADIO_COVER_URL =
  'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=1200&q=80';
const BEZZLEPULSE_EMBLEM_URL = '/assets/aistudio/logo_dd1cb3d5.png';

interface MerchDropItem {
  id: string;
  title: string;
  subtitle: string;
  priceLabel: string;
  imageUrl: string;
  kind: 'product' | 'lookbook';
}

const MERCH_DROP_ITEMS: MerchDropItem[] = [
  {
    id: 'bee-head-tee-classic',
    title: 'Bishmeezy Bee Head Tee',
    subtitle: 'Classic Black Edition',
    priceLabel: '$35 USD · $5,500 JMD',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0004_bf3a98cb.webp',
    kind: 'product',
  },
  {
    id: 'bee-head-tee-collector',
    title: 'Bee Head Tee · Collectors Edition',
    subtitle: 'Collectors Masterpiece · BezzlePulse AI',
    priceLabel: '$35 USD · $5,500 JMD',
    imageUrl: '/assets/aistudio/IMG-20261223-WA6693_63efaad2.jpg',
    kind: 'product',
  },
  {
    id: 'money-bee-tee',
    title: 'Money Bee Tee',
    subtitle: 'Bishmeezy Signature Graphic',
    priceLabel: '$26.76 USD',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0003_d5a74e41.webp',
    kind: 'product',
  },
  {
    id: 'money-bee-zip-hoodie',
    title: 'Money Bee Zip Hoodie',
    subtitle: 'Classic · Modern · Rich',
    priceLabel: '$51.74 USD',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0002_74ff64c3.webp',
    kind: 'product',
  },
  {
    id: 'lookbook-money-bee-drop',
    title: 'Money Bee Limited Drop',
    subtitle: 'Swarm Hoodie $60 · Tee $26.76 · Zip $51.74',
    priceLabel: 'No Reprint',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0005_3daf62ae.webp',
    kind: 'lookbook',
  },
  {
    id: 'lookbook-four-pack',
    title: 'Collectors Masterpiece 4-Pack',
    subtitle: 'JMD · USD · Crypto · Lynk',
    priceLabel: 'Limited Drop',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0006_f45e13cf.webp',
    kind: 'lookbook',
  },
  {
    id: 'lookbook-for-the-ladies',
    title: 'BezzlePulse · For The Ladies',
    subtitle: 'Bee Head $35 · Money Bee $26.76 · Zip $51.74',
    priceLabel: 'Women’s Line',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0001_d02b8438.webp',
    kind: 'lookbook',
  },
];

const MONEY_BEE_DROP_001: MerchDropItem = {
  id: 'money-bee-drop-001-white',
  title: 'MONEY BEE by BISHMEEZY — Drop 001',
  subtitle: 'White Backpack · Sweatshirt ($34.11) · Slides · Unisex Fit',
  priceLabel: '$34.11 USD (Sweatshirt)',
  imageUrl: '/assets/aistudio/14c7af23-9b17-43ef-98f0-db0edd8fd232_dcef0dc8.jpg',
  kind: 'lookbook',
};

const MONEY_BEE_DROP_CAPTION = `🐝 MONEY BEE by BISHMEEZY is HERE!
Backpack, Sweatshirt & Slides — Premium Merch Drop 001
Sweatshirt only $34.11 — Unisex Fit
Shop Now on BezzlePulse AI Magazine x Bishmeezy 💰
https://bezzlepulse.tech`;

const ISRC_STORAGE_KEY = 'bezzlepulse_isrc_saved_entries_v1';
const BAR_COUNT = 32;

function formatAudioTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const m = Math.floor(seconds / 60);
  const s = Math.floor(seconds % 60);
  return `${m}:${String(s).padStart(2, '0')}`;
}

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
  freshAirRiddims = [],
  wallet,
  bpPoints,
  scrollProgressPct = 0,
  onClaimScrollBp,
  onOpenAdPopup,
  onOpenNotifications,
  isSignedIn,
  onOpenTvFamilyModal,
  onOpenGuanabanaSpotlight,
  onToast,
}: BezzlePulseCommandHubProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [showMoreHubs, setShowMoreHubs] = useState(false);
  const [linkCopied, setLinkCopied] = useState(false);
  const [activeQuickTab, setActiveQuickTab] = useState<NavTab | 'radio'>('scenes');
  const [searchQuery, setSearchQuery] = useState('');
  const [isrcDrawerOpen, setIsrcDrawerOpen] = useState(false);
  const [shopDrawerOpen, setShopDrawerOpen] = useState(false);
  const [lightboxItem, setLightboxItem] = useState<MerchDropItem | null>(null);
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
  const [audioCurrentTime, setAudioCurrentTime] = useState(0);
  const [audioDuration, setAudioDuration] = useState(0);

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

    try {
      if (!audioCtxRef.current) {
        const AudioCtxCtor =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext?: typeof AudioContext })
            .webkitAudioContext;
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
    } catch {
      // Fallback gracefully on restricted iOS/WebView browsers so HTMLAudio playback continues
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
      const feedEl = document.getElementById('live-pulse-feed');
      if (feedEl) {
        try {
          const top = feedEl.getBoundingClientRect().top + window.pageYOffset - 75;
          window.scrollTo({ top, behavior: 'smooth' });
        } catch {
          feedEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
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
    if (
      q.includes('shop') ||
      q.includes('store') ||
      q.includes('merch') ||
      q.includes('tee') ||
      q.includes('hoodie') ||
      q.includes('bee') ||
      q.includes('backpack') ||
      q.includes('slides') ||
      q.includes('sweatshirt') ||
      q.includes('drop') ||
      q.includes('gear')
    ) {
      setShopDrawerOpen(true);
      setIsrcDrawerOpen(false);
      return;
    }
    if (q.includes('sponsor') || q.includes('tracker')) {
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
      await navigator.clipboard?.writeText(code);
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
      await navigator.clipboard?.writeText(shareUrl);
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
      onClick: () => {
        setShopDrawerOpen(true);
        setIsrcDrawerOpen(false);
        document
          .getElementById('bezzlepulse-original-hub')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      },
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
    { label: '💓 85/15 Distribution', tab: 'distribution' },
    { label: '📱 Live Scroll Feed', tab: 'scrollfeed' },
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
        <div className="relative flex flex-wrap items-center justify-between gap-3 px-4 sm:px-6 py-3.5 bg-gradient-to-r from-[#071910] via-[#0a2316] to-[#071910] border-b border-[#2a5a3a]/60">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-10 h-10 rounded-xl overflow-hidden border border-[#f5c542]/80 bg-[#0a1f14] shadow-[0_0_16px_rgba(245,197,66,0.35)] shrink-0">
              <img
                src={BEZZLEPULSE_EMBLEM_URL}
                alt="BezzlePulse emblem"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="min-w-0">
              <p className="font-black text-lg sm:text-xl tracking-tight text-white leading-none">
                Bezzle<span className="text-[#f5c542]">Pulse</span>
              </p>
              <p className="text-[10px] tracking-[0.06em] text-emerald-300 font-semibold mt-0.5 truncate">
                Jamaica &amp; Diaspora Hub
              </p>
            </div>
          </div>

          <div
            ref={menuWrapperRef}
            className="relative flex flex-wrap items-center gap-1.5 sm:gap-2 shrink-0"
          >
            <button
              type="button"
              onClick={onOpenPost}
              className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-gradient-to-r from-[#f59e0b] to-[#f5c542] text-[#0a1f14] text-xs font-extrabold hover:brightness-105 transition-all cursor-pointer shadow-sm"
            >
              <Plus className="w-3.5 h-3.5" />
              Post
            </button>
            <button
              type="button"
              onClick={onInstallApp}
              className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-[#1a3a28] text-white border border-emerald-400/50 text-xs font-extrabold hover:bg-[#224c35] transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-emerald-300" />
              Install
            </button>
            <button
              type="button"
              onClick={onOpenAuth}
              className="inline-flex items-center gap-1 px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-full bg-gradient-to-r from-[#f5c542] to-[#fde047] text-[#0a1f14] text-xs font-extrabold hover:brightness-105 transition-all cursor-pointer shadow-sm"
            >
              <LogIn className="w-3.5 h-3.5" />
              {isSignedIn ? 'Account' : 'Log In'}
            </button>
            <button
              type="button"
              aria-label="Share BezzlePulse"
              onClick={() => {
                setMenuOpen(false);
                setShareOpen(true);
              }}
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-white text-[#0a1f14] border-2 border-[#f5c542] hover:bg-amber-50 transition-colors cursor-pointer shadow-sm"
            >
              <Share className="w-4 h-4" />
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

        {/* Scrollable Quick Pill Tabs */}
        <div
          role="tablist"
          aria-label="BezzlePulse Quick Tabs"
          className="flex items-center gap-2 px-4 sm:px-6 pt-3 pb-2 text-xs sm:text-sm overflow-x-auto no-scrollbar"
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
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full whitespace-nowrap shrink-0 transition-all cursor-pointer font-bold ${
                  active
                    ? 'bg-[#f5c542] text-[#0a1f14] shadow-sm'
                    : 'bg-[#143020] text-white/85 border border-white/10 hover:bg-[#1d452e] hover:text-white'
                }`}
              >
                {tab.id === 'scenes' && (
                  <Star className={`w-3.5 h-3.5 ${active ? 'fill-[#0a1f14]' : 'text-[#f5c542] fill-[#f5c542]'}`} />
                )}
                {tab.id === 'freshair' && <Flame className="w-3.5 h-3.5 text-amber-400" />}
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="px-4 sm:px-6 pb-6 space-y-4">
          {/* Crisp White Pill Search Bar */}
          <form
            onSubmit={handleSearch}
            className="flex items-center gap-2 bg-white border-2 border-[#f5c542]/80 rounded-full pl-3.5 pr-1.5 py-1.5 shadow-sm"
          >
            <Search className="w-4 h-4 text-[#0a1f14]/60 shrink-0" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search BezzlePulse - Music, Fashion, Artists, Shops..."
              className="flex-1 min-w-0 bg-transparent border-none outline-none text-[#0a1f14] placeholder:text-neutral-500 text-xs sm:text-sm py-1"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-gradient-to-r from-[#d4a017] to-[#f5c542] text-[#0a1f14] text-xs font-black hover:brightness-105 transition-all cursor-pointer shrink-0 shadow-xs"
            >
              SEARCH
            </button>
          </form>

          {/* SHOP & ISRC Bold Split Cards (Matching custom gold bag+star & emerald music+wave badges) */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => {
                setShopDrawerOpen((prev) => !prev);
                setIsrcDrawerOpen(false);
              }}
              aria-expanded={shopDrawerOpen}
              className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#fbf8f0] border-2 border-[#d4a017] text-[#0a1f14] hover:brightness-98 transition-all text-left cursor-pointer shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#c99312] via-[#f5c542] to-[#d9a416] text-white flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(212,160,23,0.38)] ring-2 ring-[#f5c542]/40">
                <svg
                  viewBox="0 0 32 32"
                  className="w-7 h-7"
                  aria-hidden="true"
                >
                  <path
                    d="M11 11.5V9.8a5 5 0 0 1 10 0v1.7"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <path
                    d="M7.5 11.5h17l1.3 13.6a2.4 2.4 0 0 1-2.4 2.6H8.6a2.4 2.4 0 0 1-2.4-2.6L7.5 11.5Z"
                    fill="#ffffff"
                  />
                  <path
                    d="M16 14.8l1.45 3.1 3.35.42-2.48 2.34.64 3.34L16 22.36 13.04 24l.64-3.34-2.48-2.34 3.35-.42L16 14.8Z"
                    fill="#d4a017"
                  />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-base font-black leading-tight text-[#0a1f14]">SHOP</p>
                <p className="text-[11px] font-semibold text-neutral-600 truncate">
                  Merch · Tees · Hoodies · Drops
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => {
                setIsrcDrawerOpen((prev) => !prev);
                setShopDrawerOpen(false);
              }}
              aria-expanded={isrcDrawerOpen}
              className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-[#f3fbf6] border-2 border-[#1db954] text-[#0a1f14] hover:brightness-98 transition-all text-left cursor-pointer shadow-sm"
            >
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#0ea84b] via-[#1db954] to-[#22c55e] text-white flex items-center justify-center shrink-0 shadow-[0_3px_10px_rgba(29,185,84,0.38)] ring-2 ring-[#1db954]/35">
                <svg
                  viewBox="0 0 32 32"
                  className="w-7 h-7"
                  aria-hidden="true"
                >
                  <path
                    d="M6.5 14.5v3M9.5 12v8M22.5 11.5v9M25.5 14.5v3"
                    fill="none"
                    stroke="#d1fae5"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    d="M14 21.5V10.6l6.2-1.8v10.2"
                    fill="none"
                    stroke="#ffffff"
                    strokeWidth="2.3"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                  <circle cx="12.2" cy="21.5" r="2.6" fill="#ffffff" />
                  <circle cx="18.4" cy="19.2" r="2.6" fill="#ffffff" />
                </svg>
              </div>
              <div className="min-w-0">
                <p className="text-base font-black leading-tight text-[#0a1f14]">ISRC</p>
                <p className="text-[11px] font-semibold text-neutral-600 truncate">
                  Find · Verify · Register Codes
                </p>
              </div>
            </button>
          </div>

          {/* Smart TV & Remote D-Pad Navigation Aid (Directly at 1080p Fold Below SHOP & ISRC) */}
          <div
            tabIndex={0}
            className="flex flex-wrap items-center justify-between gap-3 p-3.5 sm:p-4 rounded-2xl bg-gradient-to-r from-[#072418] via-[#0d3322] to-[#072418] border-2 border-[#f5c542] shadow-[0_8px_24px_rgba(245,197,66,0.25)] text-white focus:outline-none focus:ring-4 focus:ring-[#f5c542]"
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="flex h-3 w-3 relative shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#f5c542] opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-[#f5c542]"></span>
              </span>
              <div className="min-w-0">
                <p className="text-xs sm:text-sm font-black text-[#f5c542] tracking-wide truncate">
                  Smart TV &amp; Remote Navigation Active
                </p>
                <p className="text-[11px] text-emerald-200/90 truncate">
                  Press remote <kbd className="px-1.5 py-0.5 rounded bg-black/60 text-[#f5c542] font-mono text-[10px] border border-white/20">▼ Down</kbd> or click to explore Videos, Feeds &amp; Holiday Specials
                </p>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2 shrink-0">
              {onOpenTvFamilyModal && (
                <button
                  type="button"
                  onClick={onOpenTvFamilyModal}
                  className="px-3 py-2 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/60 text-xs font-black transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 shadow-sm"
                  title="See how to pin BezzlePulse to your TV Recommendation Shelf beside YouTube & Netflix"
                >
                  <Star className="w-3.5 h-3.5 text-[#f5c542] fill-[#f5c542]" />
                  <span>⭐ TV Family Icon</span>
                </button>
              )}
              {onOpenGuanabanaSpotlight && (
                <button
                  type="button"
                  onClick={onOpenGuanabanaSpotlight}
                  className="px-3 py-2 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/60 text-xs font-black transition-all active:scale-95 cursor-pointer flex items-center gap-1.5 shadow-sm"
                  title="View Los Remedios del Abuelo Guanabana Leaf, Cinnamon & Cloves Infusion"
                >
                  <Heart className="w-3.5 h-3.5 text-emerald-300 fill-emerald-300" />
                  <span>🌿 Guanábana Remedy</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  const targetEl =
                    document.getElementById('bezzle-scroll-earn-hero') ||
                    document.getElementById('live-pulse-feed');
                  if (targetEl) {
                    const top = targetEl.getBoundingClientRect().top + window.pageYOffset - 75;
                    window.scrollTo({ top, behavior: 'smooth' });
                  } else {
                    window.scrollBy({ top: 450, behavior: 'smooth' });
                  }
                }}
                className="px-4 py-2 rounded-xl bg-[#f5c542] hover:bg-[#ffe066] text-[#0a1f14] text-xs font-black shadow-md transition-all active:scale-95 cursor-pointer flex items-center gap-1.5"
              >
                <ArrowDown className="w-3.5 h-3.5" />
                <span>Explore Feed &amp; Videos</span>
              </button>
            </div>
          </div>

          {/* BEZZLEPULSE PAYS YOU TO SCROLL — B MASCOT ON BP GOLD + RAINING COINS + CORE WEB3 */}
          <BezzleMascotScrollHero
            wallet={wallet}
            bpPoints={bpPoints}
            scrollProgressPct={scrollProgressPct}
            activeIsrc={savedIsrcs[0] || VERIFIED_ISRC_RECORDS[0].code}
            onConnectWallet={onOpenAuth}
            onClaimScrollBp={() => {
              if (onClaimScrollBp) {
                onClaimScrollBp();
              } else {
                onToast('Scroll +10 BP claimed! Rewards added to your BezzlePulse balance.');
              }
            }}
            onShareToBezzlePulse={() => {
              setMenuOpen(false);
              setShareOpen(true);
              onToast('Shared to Fresh Air — BezzlePulse Pays You To Scroll');
            }}
            onSelectTab={onSelectTab}
            onOpenIsrc={() => {
              setIsrcDrawerOpen(true);
              setShopDrawerOpen(false);
              document
                .getElementById('bezzlepulse-original-hub')
                ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }}
            onJumpToSpotlight={onJumpToSpotlight}
            onOpenAdPopup={onOpenAdPopup}
            onOpenNotifications={onOpenNotifications}
          />

          {/* Interactive Official Merch Shop Drawer */}
          {shopDrawerOpen && (
            <div className="rounded-3xl bg-[#071c12] border border-[#f5c542]/45 p-4 sm:p-6 space-y-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]">
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f5c542]">
                    Official Store · Limited Collectors Run
                  </p>
                  <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                    BezzlePulse Official Merch × Bishmeezy
                  </h3>
                  <p className="text-xs text-white/65">
                    No reprints · Pay via JMD, USD, Crypto, or Lynk
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShopDrawerOpen(false)}
                  aria-label="Close merch shop"
                  className="p-2 rounded-xl bg-white/8 hover:bg-white/16 border border-white/10 text-white cursor-pointer shrink-0 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Featured Live Drop 001 — White Collection Banner */}
              <div className="rounded-2xl overflow-hidden bg-gradient-to-br from-[#0b2619] via-[#071911] to-[#171206] border border-[#f5c542]/50 grid grid-cols-1 md:grid-cols-12 gap-0 shadow-xl">
                <button
                  type="button"
                  onClick={() => setLightboxItem(MONEY_BEE_DROP_001)}
                  className="md:col-span-5 relative aspect-[4/3] md:aspect-auto md:min-h-[280px] bg-black overflow-hidden cursor-pointer group"
                >
                  <img
                    src={MONEY_BEE_DROP_001.imageUrl}
                    alt={MONEY_BEE_DROP_001.title}
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent md:hidden" />
                </button>
                <div className="md:col-span-7 p-5 sm:p-6 flex flex-col justify-center gap-4">
                  <div className="space-y-1.5">
                    <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#f5c542]">
                      Drop 001 · Live Now
                    </p>
                    <h4 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight">
                      MONEY BEE by BISHMEEZY
                    </h4>
                    <p className="text-sm text-emerald-100/90 font-medium">
                      White Backpack · Sweatshirt{' '}
                      <strong className="text-[#f5c542] font-extrabold">$34.11 USD</strong> · Slides · Unisex Fit
                    </p>
                    <p className="text-xs text-white/60 pt-0.5">
                      Featured on BezzlePulse AI Magazine × Bishmeezy
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <button
                      type="button"
                      onClick={() => {
                        onOpenChatCall();
                        onToast('DM to order: MONEY BEE Drop 001 (Sweatshirt $34.11 / Backpack / Slides)');
                      }}
                      className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#d4a017] via-[#f5c542] to-[#fde047] text-[#0a1f14] text-xs font-black hover:brightness-105 transition-all cursor-pointer shadow-md"
                    >
                      DM to Order Now
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        void navigator.clipboard
                          ?.writeText(MONEY_BEE_DROP_CAPTION)
                          .then(() => onToast('Money Bee Drop 001 post caption copied!'))
                          .catch(() => onToast('Ready to post on bezzlepulse.tech'));
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/8 text-white border border-white/15 text-xs font-bold hover:bg-white/16 transition-colors cursor-pointer"
                    >
                      <Copy className="w-3.5 h-3.5 text-[#f5c542]" />
                      Copy Caption
                    </button>
                    <button
                      type="button"
                      onClick={() => setLightboxItem(MONEY_BEE_DROP_001)}
                      className="px-4 py-2.5 rounded-xl bg-transparent text-amber-200 border border-[#f5c542]/35 text-xs font-bold hover:bg-[#f5c542]/12 transition-colors cursor-pointer"
                    >
                      Full Flyer
                    </button>
                  </div>
                </div>
              </div>

              {/* Product Cards Grid — Aligned Thumbnails & Footers */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 items-stretch">
                {MERCH_DROP_ITEMS.filter((i) => i.kind === 'product').map((item) => (
                  <div
                    key={item.id}
                    className="rounded-2xl overflow-hidden bg-[#0c271b] border border-white/12 hover:border-[#f5c542]/60 text-white flex flex-col h-full transition-colors group"
                  >
                    <button
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="block w-full aspect-square bg-[#05140d] overflow-hidden cursor-pointer border-b border-white/10"
                    >
                      <img
                        src={item.imageUrl}
                        alt={item.title}
                        className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                      />
                    </button>
                    <div className="p-3.5 flex flex-col gap-2.5 flex-1">
                      <div className="space-y-0.5">
                        <p className="text-xs font-extrabold leading-snug text-white line-clamp-1">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-white/60 line-clamp-1">{item.subtitle}</p>
                        <p className="text-xs font-black text-[#f5c542] pt-1 tabular-nums">
                          {item.priceLabel}
                        </p>
                      </div>
                      <div className="mt-auto flex items-center gap-1.5 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => {
                            onOpenChatCall();
                            onToast(`DM to order: ${item.title} (${item.priceLabel})`);
                          }}
                          className="flex-1 py-2 px-2 rounded-lg bg-[#f5c542] text-[#0a1f14] text-[11px] font-black hover:brightness-105 transition-all cursor-pointer"
                        >
                          DM to Order
                        </button>
                        <button
                          type="button"
                          onClick={() => setLightboxItem(item)}
                          className="py-2 px-2.5 rounded-lg bg-white/10 text-white border border-white/12 text-[11px] font-bold hover:bg-white/20 transition-colors cursor-pointer"
                        >
                          View
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Lookbook & Drop Flyers — Uniform Aligned 4:5 Frames */}
              <div className="space-y-2.5 pt-1">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#f5c542]">
                  Limited Drop Flyers &amp; Lookbook
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5 items-stretch">
                  {MERCH_DROP_ITEMS.filter((i) => i.kind === 'lookbook').map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setLightboxItem(item)}
                      className="rounded-2xl overflow-hidden bg-[#05140d] border border-white/12 hover:border-[#f5c542]/60 text-left cursor-pointer group transition-colors flex flex-col h-full"
                    >
                      <div className="aspect-[4/5] w-full overflow-hidden bg-black border-b border-white/10">
                        <img
                          src={item.imageUrl}
                          alt={item.title}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                        />
                      </div>
                      <div className="p-3 space-y-0.5 mt-auto">
                        <p className="text-xs font-extrabold text-white line-clamp-1">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-amber-200/80 line-clamp-1">
                          {item.subtitle}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-3 border-t border-white/10">
                <p className="text-[11px] text-emerald-200/80 font-semibold">
                  JMD · USD · Crypto · Lynk
                </p>
                <button
                  type="button"
                  onClick={onJumpToShops}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/18 border border-[#f5c542]/45 text-[#f5c542] text-xs font-black transition-colors cursor-pointer"
                >
                  Browse Sponsors &amp; Trading Apps
                </button>
              </div>
            </div>
          )}

          {/* Interactive ISRC Lookup, Verifier & Official Guide Drawer */}
          {isrcDrawerOpen && (
            <div className="rounded-3xl bg-[#071c12] border border-[#1db954]/50 p-4 sm:p-6 space-y-5 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.65)]">
              <div className="flex items-start justify-between gap-3 border-b border-white/10 pb-3.5">
                <div className="space-y-0.5">
                  <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#1db954]">
                    Royalty &amp; Tracking Registry
                  </p>
                  <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                    ISRC Finder, Verifier &amp; Guide
                  </h3>
                  <p className="text-xs text-white/65">
                    Verify any 12-character ISRC format, copy OG Radio codes, or learn how official ISRCs are issued.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setIsrcDrawerOpen(false)}
                  aria-label="Close ISRC tool"
                  className="p-2 rounded-xl bg-white/8 hover:bg-white/16 border border-white/10 text-white cursor-pointer shrink-0 transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  runIsrcCheck(isrcInput);
                }}
                className="flex flex-col sm:flex-row gap-2.5"
              >
                <input
                  type="text"
                  value={isrcInput}
                  onChange={(e) => setIsrcInput(e.target.value)}
                  placeholder="Enter ISRC, e.g. USJ3V2466496 or JM-B78-26-00001"
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#05140d] border border-white/15 text-xs font-mono text-white placeholder:text-white/40 focus:outline-none focus:border-[#1db954]"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1db954] text-white text-xs font-black hover:brightness-105 cursor-pointer shrink-0"
                >
                  Verify &amp; Save
                </button>
              </form>

              {isrcResult && (
                <div
                  className={`p-3.5 rounded-xl text-xs border ${
                    isrcResult.status === 'found'
                      ? 'bg-[#1db954]/15 border-[#1db954]/45 text-emerald-100'
                      : isrcResult.status === 'valid_format'
                        ? 'bg-[#f5c542]/12 border-[#f5c542]/45 text-amber-100'
                        : 'bg-red-500/15 border-red-400/45 text-red-100'
                  }`}
                >
                  {isrcResult.message}
                </div>
              )}

              {/* How to Get an Official ISRC Code Guide */}
              <div className="rounded-2xl bg-[#0c271b] border border-white/10 p-4 space-y-2.5">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5c542]">
                  How to Get an Official ISRC Code
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs text-white/80">
                  <div className="rounded-xl bg-black/25 border border-white/8 p-3 space-y-1">
                    <p className="font-extrabold text-emerald-300">1. Use a Distributor (Fastest)</p>
                    <p className="text-[11px] text-white/70 leading-relaxed">
                      Upload your track on DistroKid, TuneCore, CD Baby, UnitedMasters, or Amuse — they assign a real ISRC free automatically on release.
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/25 border border-white/8 p-3 space-y-1">
                    <p className="font-extrabold text-emerald-300">2. Label / Registrant Prefix</p>
                    <p className="text-[11px] text-white/70 leading-relaxed">
                      To issue codes under your own label (like JM-B78), apply once to your national agency (IFPI / USISRC.org / local music office) for a 3-char registrant code.
                    </p>
                  </div>
                  <div className="rounded-xl bg-black/25 border border-white/8 p-3 space-y-1">
                    <p className="font-extrabold text-emerald-300">3. Format: CC-XXX-YY-NNNNN</p>
                    <p className="text-[11px] text-white/70 leading-relaxed">
                      Country (2) · Registrant (3) · Year (2) · Unique Track Number (5). Never invent official codes without a registered prefix.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#f5c542]">
                  Verified OG Radio ISRCs
                </p>
                <div className="divide-y divide-white/8 rounded-2xl border border-white/10 bg-[#05140d]">
                  {VERIFIED_ISRC_RECORDS.map((rec) => (
                    <div
                      key={rec.code}
                      className="px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs"
                    >
                      <div className="min-w-0">
                        <span className="font-mono font-bold text-[#f5c542]">
                          {rec.code}
                        </span>
                        <span aria-hidden="true" className="mx-1.5 text-white/30">
                          ·
                        </span>
                        <span className="text-white font-semibold">{rec.title}</span>
                        <span className="text-white/55 ml-1.5">{rec.artist}</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => void handleCopyIsrc(rec.code)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/16 border border-white/10 text-[11px] font-semibold text-white cursor-pointer"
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
                      className="px-4 py-2.5 flex items-center justify-between gap-2 text-xs"
                    >
                      <span className="font-mono text-emerald-300">
                        {code} <span className="font-sans text-white/50">· Saved locally</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopyIsrc(code)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/8 hover:bg-white/16 border border-white/10 text-[11px] text-white cursor-pointer"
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

            {/* 32-Bar Segmented Green-to-Gold LED Equalizer Bass Lights */}
            <div
              aria-hidden="true"
              className="relative z-10 flex items-end gap-[3px] sm:gap-1 h-[112px] px-4 sm:px-6 pb-2"
            >
              {Array.from({ length: BAR_COUNT }, (_, idx) => (
                <div
                  key={idx}
                  ref={(el) => {
                    barRefs.current[idx] = el;
                  }}
                  style={{
                    height: '20px',
                    background:
                      'linear-gradient(to top, #16a34a 0%, #4ade80 50%, #f5c542 100%)',
                    WebkitMaskImage:
                      'repeating-linear-gradient(to top, #000 0px, #000 5px, transparent 5px, transparent 7px)',
                    maskImage:
                      'repeating-linear-gradient(to top, #000 0px, #000 5px, transparent 5px, transparent 7px)',
                  }}
                  className="flex-1 rounded-t-sm min-h-[10px] transition-[height] duration-75 will-change-[height]"
                />
              ))}
            </div>

            {/* Scrubber Progress Bar + Real Timestamp (or LIVE indicator) */}
            <div className="relative z-10 px-4 sm:px-6 pb-3 space-y-1.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-white/90">
                <span className="truncate pr-2">
                  TV Radio · Music · Fashion{loadedTrackName ? ` · ${loadedTrackName}` : ''}
                </span>
                <span className="font-mono text-[#f5c542] shrink-0">
                  {audioDuration > 0
                    ? `${formatAudioTime(audioCurrentTime)} / ${formatAudioTime(audioDuration)}`
                    : 'ON AIR'}
                </span>
              </div>
              <div className="relative h-1.5 rounded-full bg-white/25 overflow-hidden">
                <div
                  className="absolute inset-y-0 left-0 rounded-full bg-[#ff2d55] transition-all duration-150"
                  style={{
                    width:
                      audioDuration > 0
                        ? `${Math.min(100, (audioCurrentTime / audioDuration) * 100)}%`
                        : isAudioPlaying
                          ? '65%'
                          : '100%',
                  }}
                />
              </div>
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
              onLoadedMetadata={(e) => setAudioDuration(e.currentTarget.duration || 0)}
              onTimeUpdate={(e) => setAudioCurrentTime(e.currentTarget.currentTime || 0)}
              className="hidden"
            />
          </div>

          {/* LIVE NOW · DJ Fresh Air Aligned Riddim Vault Showcase */}
          <div className="rounded-3xl bg-[#071c12] border border-emerald-400/35 p-4 sm:p-5 space-y-4 shadow-[0_20px_50px_-20px_rgba(0,0,0,0.65)]">
            <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-white/10 pb-3">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#f5c542]">
                  DJ Fresh Air · Studio Vault &amp; Edit Tools
                </p>
                <h3 className="text-base sm:text-lg font-black text-white tracking-tight">
                  Fresh Air Riddims ({freshAirRiddims.length + 1})
                </h3>
              </div>
              <button
                type="button"
                onClick={() => {
                  onSelectTab('freshair');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-gradient-to-r from-[#f5c542] to-emerald-400 text-[#051812] text-xs font-black hover:brightness-105 cursor-pointer"
              >
                Open Vault · Edit &amp; Check
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5 items-stretch">
              {/* Featured Lead Drop */}
              <button
                type="button"
                onClick={() => {
                  onSelectTab('freshair');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="rounded-2xl overflow-hidden bg-[#05140d] border border-[#f5c542]/45 hover:border-[#f5c542] text-left cursor-pointer group flex flex-col h-full transition-colors"
              >
                <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-white/10">
                  <img
                    src="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                    alt="Owna Gun Riddim — DJ Fresh Air"
                    className="w-full h-full object-contain bg-[#03120f] group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-3 space-y-0.5 mt-auto">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-[#f5c542]">
                    Featured · 105 BPM
                  </p>
                  <p className="text-xs font-extrabold text-white line-clamp-1">
                    Owna Gun Riddim (10-Artist Collab)
                  </p>
                  <p className="text-[11px] text-emerald-200/75 line-clamp-1">
                    DJ Fresh Air · Auditions Open
                  </p>
                </div>
              </button>

              {/* Live Uploaded Riddims (Unobstructed Cover Art) */}
              {freshAirRiddims.slice(0, 5).map((riddim) => (
                <button
                  key={riddim.id}
                  type="button"
                  onClick={() => {
                    onSelectTab('freshair');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="rounded-2xl overflow-hidden bg-[#05140d] border border-white/12 hover:border-emerald-400/60 text-left cursor-pointer group flex flex-col h-full transition-colors"
                >
                  <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-white/10">
                    <img
                      src={resolveFreshAirCoverArt(riddim.coverUrl, riddim.title)}
                      alt={riddim.title}
                      onError={(e) => {
                        (e.currentTarget as HTMLImageElement).src = DEFAULT_FRESH_AIR_THUMB;
                      }}
                      className={`w-full h-full ${getThumbAlignClass(
                        riddim.coverPosition,
                        'contain',
                      )} group-hover:scale-105 transition-transform duration-500`}
                    />
                  </div>
                  <div className="p-3 space-y-0.5 mt-auto">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                      {riddim.mediaKind === 'video' ? 'Video' : 'Audio'} · {riddim.bpm} BPM
                    </p>
                    <p className="text-xs font-extrabold text-white line-clamp-1">
                      {riddim.title}
                    </p>
                    <p className="text-[11px] text-white/60 line-clamp-1">
                      {riddim.genre} · {riddim.musicalKey}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Share, Chat & Call, and Blast Everywhere Action Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                setShareOpen(true);
              }}
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#f5c542] text-[#0a1f14] text-sm font-black tracking-wide hover:brightness-105 transition-all cursor-pointer shadow-lg"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
            <button
              type="button"
              onClick={onOpenChatCall}
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#1a3a28] text-white border border-[#f5c542]/70 text-sm font-black hover:bg-[#244e37] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#f5c542]" />
              Chat &amp; Call
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-[#1db954] via-emerald-400 to-[#f5c542] text-[#041812] text-sm font-black tracking-wide hover:brightness-105 transition-all cursor-pointer shadow-lg"
            >
              <Zap className="w-4 h-4 fill-[#041812]" />
              Blast Everywhere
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
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-[2px] flex items-end justify-center p-0 sm:p-4"
        >
          <div className="bg-white text-neutral-900 w-full max-w-[480px] rounded-t-3xl sm:rounded-3xl p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] max-h-[85dvh] overflow-y-auto shadow-2xl border-b-4 border-[#f5c542] space-y-4">
            <div className="w-10 h-1 rounded-full bg-neutral-300 mx-auto -mt-1" />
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
          className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-[2px] flex items-end justify-center p-0 sm:p-4"
        >
          <div className="bg-white text-neutral-900 w-full max-w-[480px] rounded-t-3xl sm:rounded-3xl p-5 pb-[max(1.25rem,env(safe-area-inset-bottom))] max-h-[85dvh] overflow-y-auto shadow-2xl space-y-4">
            <div className="w-10 h-1 rounded-full bg-neutral-300 mx-auto -mt-1" />
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <img
                  src={TV_RADIO_COVER_URL}
                  alt="TV Radio preview"
                  referrerPolicy="no-referrer"
                  className="w-16 h-11 rounded-xl object-cover border border-neutral-200 shrink-0"
                />
                <div className="min-w-0">
                  <h3 className="text-lg font-black text-neutral-950 leading-tight truncate">
                    Share to BezzlePulse
                  </h3>
                  <p className="text-xs text-neutral-500 truncate">
                    TV Radio · Music · Fashion
                  </p>
                </div>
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

            {/* Social Circle Row with Center Hero BezzlePulse Emblem */}
            <div className="grid grid-cols-5 items-center gap-2 pt-2 pb-1 text-center">
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#1877F2] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform font-black text-2xl">
                  f
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">Facebook</span>
              </a>

              <a
                href={`https://wa.me/?text=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center gap-1.5"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6" />
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  void handleCopyShareLink();
                  onToast('Link copied! Paste it in your Instagram Story or Bio.');
                }}
                className="flex flex-col items-center gap-1.5 cursor-pointer"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-[#feda75] via-[#d62976] to-[#4f5bd5] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <span className="w-5 h-5 rounded-md border-2 border-white flex items-center justify-center">
                    <span className="w-2 h-2 rounded-full border-2 border-white" />
                  </span>
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">Instagram</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  onOpenPost();
                }}
                className="flex flex-col items-center gap-1 cursor-pointer -mt-2"
              >
                <div className="relative w-16 h-16 sm:w-[72px] sm:h-[72px] rounded-full p-1 bg-gradient-to-tr from-[#d4a017] via-[#fde047] to-[#1db954] shadow-[0_0_24px_rgba(245,197,66,0.55)] hover:scale-105 transition-transform">
                  <img
                    src={BEZZLEPULSE_EMBLEM_URL}
                    alt="Share to BezzlePulse App"
                    className="w-full h-full rounded-full object-cover bg-[#0a1f14]"
                  />
                </div>
                <span className="text-[11px] font-black text-neutral-950 leading-none">
                  BezzlePulse
                </span>
                <span className="text-[9px] text-neutral-500 font-medium leading-none">
                  Share to App
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#f5c542]" />
              </button>

              <a
                href={`sms:?&body=${encodeURIComponent(`${shareText} ${shareUrl}`)}`}
                className="flex flex-col items-center gap-1.5"
              >
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#0ea5e9] text-white flex items-center justify-center shadow-sm hover:scale-105 transition-transform">
                  <MessageCircle className="w-6 h-6 fill-white" />
                </div>
                <span className="text-[11px] font-semibold text-neutral-700">Messages</span>
              </a>
            </div>

            {/* In-App Share List Rows */}
            <div className="divide-y divide-neutral-100 border-t border-b border-neutral-100">
              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  onSelectTab('freshair');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                  onToast('Opened Fresh Air feed to share your music & vibes!');
                }}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-neutral-50 rounded-xl px-1 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[#0a1f14] text-[#f5c542] flex items-center justify-center shrink-0">
                    <Flame className="w-5 h-5 fill-[#f5c542]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold text-neutral-950">
                      Share to Fresh Air
                    </span>
                    <span className="block text-xs text-neutral-500 truncate">
                      Post to Fresh Air feed · Music &amp; vibes
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  onOpenPost();
                }}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-neutral-50 rounded-xl px-1 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[#0a1f14] text-[#f5c542] flex items-center justify-center shrink-0">
                    <Star className="w-5 h-5 fill-[#f5c542]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold text-neutral-950">
                      Share to Official Feed
                    </span>
                    <span className="block text-xs text-neutral-500 truncate">
                      BezzlePulse Official Feed
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setShareOpen(false);
                  onOpenChatCall();
                }}
                className="w-full py-3 flex items-center justify-between gap-3 text-left hover:bg-neutral-50 rounded-xl px-1 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <span className="w-10 h-10 rounded-full bg-[#0a1f14] text-[#f5c542] flex items-center justify-center shrink-0">
                    <MessageCircle className="w-5 h-5 fill-[#f5c542]" />
                  </span>
                  <span className="min-w-0">
                    <span className="block text-sm font-extrabold text-neutral-950">
                      Share to Chat
                    </span>
                    <span className="block text-xs text-neutral-500 truncate">
                      Share with your BezzlePulse community
                    </span>
                  </span>
                </span>
                <ChevronRight className="w-4 h-4 text-neutral-400 shrink-0" />
              </button>
            </div>

            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => void handleCopyShareLink()}
                className="inline-flex items-center justify-center gap-2 px-7 py-3 rounded-full bg-[#0a1f14] text-white text-sm font-black hover:bg-[#143724] transition-colors cursor-pointer shadow-md"
              >
                {linkCopied ? (
                  <>
                    <Check className="w-4 h-4 text-[#1db954]" />
                    Link Copied!
                  </>
                ) : (
                  <>
                    <Link2 className="w-4 h-4 text-white" />
                    Copy Link
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={() => void handleNativeShare()}
                aria-label="More share options"
                className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-800 cursor-pointer"
              >
                <Share2 className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. MERCH ITEM FULL-VIEW LIGHTBOX */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxItem(null);
          }}
          className="fixed inset-0 z-[60] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div className="relative bg-[#0a1f14] border-2 border-[#f5c542] rounded-3xl max-w-[540px] w-full overflow-hidden shadow-2xl">
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setLightboxItem(null)}
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/75 hover:bg-black text-white border border-white/25 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
            <div className="max-h-[70vh] overflow-auto bg-[#f6f1e6] flex items-center justify-center">
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                className="w-full h-auto object-contain"
              />
            </div>
            <div className="p-4 flex flex-wrap items-center justify-between gap-3">
              <div>
                <h4 className="text-sm sm:text-base font-black text-white">
                  {lightboxItem.title}
                </h4>
                <p className="text-xs text-amber-200">
                  {lightboxItem.subtitle} · {lightboxItem.priceLabel}
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  const chosen = lightboxItem;
                  setLightboxItem(null);
                  onOpenChatCall();
                  onToast(`DM to order: ${chosen.title} (${chosen.priceLabel})`);
                }}
                className="px-4 py-2 rounded-full bg-[#f5c542] text-[#0a1f14] text-xs font-black hover:brightness-105 cursor-pointer"
              >
                DM to Order
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
