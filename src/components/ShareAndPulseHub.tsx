import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  CheckCircle2,
  Coins,
  CreditCard,
  Flame,
  Heart,
  ImagePlus,
  MapPin,
  Megaphone,
  Plus,
  Search,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Upload,
  Video,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import type {
  PulseShareCategory,
  PulseShareItem,
  PulseSharePaymentMethod,
  PulseShareTier,
  WalletConnection,
} from '../types';
import { compressImageToDataUrl, formatTimeAgo } from '../utils/imageUpload';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { formatShortAddress } from '../utils/web3';
import { TropicalLeafCorners } from './TropicalLeafCorners';

export interface PulsePricingTierConfig {
  id: Exclude<PulseShareTier, 'free'>;
  name: string;
  tagline: string;
  durationHours: number;
  durationLabel: string;
  priceUsd: number;
  coins: number;
  perks: string[];
  accentBadge: string;
  fireworks: boolean;
}

export const PULSE_PRICING_TIERS: PulsePricingTierConfig[] = [
  {
    id: 'spark',
    name: 'Spark Pulse',
    tagline: 'Neon emerald rim + Top Pulse placement',
    durationHours: 24,
    durationLabel: '24 Hours',
    priceUsd: 0.99,
    coins: 100,
    perks: ['Pinned to Paid Pulse Area', 'Neon Emerald Frame', 'Pulsing Logo Share'],
    accentBadge: 'from-emerald-400 to-teal-300 text-[#03201C]',
    fireworks: false,
  },
  {
    id: 'party',
    name: 'Party Pulse',
    tagline: 'Celebration fireworks + Pulsing emblem spotlight',
    durationHours: 72,
    durationLabel: '3 Days',
    priceUsd: 2.49,
    coins: 250,
    perks: ['Top Row Priority', 'Celebration Fireworks', 'Pulsing Emblem Badge'],
    accentBadge: 'from-amber-400 to-yellow-300 text-[#061816]',
    fireworks: true,
  },
  {
    id: 'takeover',
    name: 'Island Takeover',
    tagline: 'Full 7-day marquee feature across Live Feeds',
    durationHours: 168,
    durationLabel: '7 Days',
    priceUsd: 4.99,
    coins: 500,
    perks: ['Featured Marquee Card', 'Gold & Emerald Halo', '7-Day Broadcast'],
    accentBadge: 'from-fuchsia-400 via-amber-300 to-emerald-300 text-[#061210]',
    fireworks: true,
  },
];

const CATEGORIES: PulseShareCategory[] = [
  'Party & Event',
  'Music Drop',
  'Video Clip',
  'Island Shoutout',
  'Business & Promo',
];

const SEEDED_PULSE_SHARES: PulseShareItem[] = [
  {
    id: 'seed-pulse-party-1',
    authorId: 'seed-bezzle-promo',
    authorName: 'Bezzle Bezzle Promo Desk',
    authorHandle: '@bezzlepromo',
    category: 'Party & Event',
    title: 'Kingston & Negril Weekend Link-Up — Share Your Flyer Here',
    content:
      'DJs, promoters, dancers, and vacation crews: pin your party flyer, booth promo, or sound clash right inside the Paid Pulse Area for instant front-page visibility.',
    mediaUrl: '/src/assets/images/tropical_negril_sunset_party_1797164999043.jpg',
    mediaType: 'photo',
    location: 'Kingston & Negril, JA',
    tier: 'party',
    paymentMethod: 'coins',
    amountUsd: 0,
    coinsSpent: 250,
    receiptId: 'COINS-250-VERIFIED',
    cardMasked: '',
    pulseExpiresAtIso: new Date(Date.now() + 72 * 3600 * 1000).toISOString(),
    likesCount: 94,
    sharesCount: 31,
    visibility: 'public',
    createdAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 45 * 60 * 1000).toISOString(),
  },
  {
    id: 'seed-pulse-spark-2',
    authorId: 'seed-diaspora-plug',
    authorName: 'Diaspora Link Network',
    authorHandle: '@diasporalink',
    category: 'Business & Promo',
    title: 'VIP Airport Transfers, Villas & Pop-Up Merch — Featured Drop',
    content:
      'Reaching travelers landing in MoBay and locals checking Live Feeds? Boost your listing for just $0.99 or 100 Pulse Coins.',
    mediaUrl: '/src/assets/images/jamaica_overhead_beach_attraction_1797516418996.jpg',
    mediaType: 'photo',
    location: 'Montego Bay, JA',
    tier: 'spark',
    paymentMethod: 'card',
    amountUsd: 0.99,
    coinsSpent: 0,
    receiptId: 'CARD-SPARK-8841',
    cardMasked: 'Visa •••• 4242',
    pulseExpiresAtIso: new Date(Date.now() + 24 * 3600 * 1000).toISOString(),
    likesCount: 52,
    sharesCount: 19,
    visibility: 'public',
    createdAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 3600 * 1000).toISOString(),
  },
  {
    id: 'seed-free-post-1',
    authorId: 'seed-island-fan',
    authorName: 'Yardie Vibes Crew',
    authorHandle: '@yardievibes',
    category: 'Island Shoutout',
    title: 'Big Up Every Selector & Dancer Live Tonight!',
    content:
      'Dropping love in the Free Post Area for BUGGYLAW, DJ Energy, DJ Rella, Deeman Visit, Swissly, Rosealee & Short Ghad. Post your free shoutout or upgrade it to Paid Pulse anytime!',
    mediaUrl: '',
    mediaType: 'none',
    location: 'Portmore, St. Catherine',
    tier: 'free',
    paymentMethod: 'free',
    amountUsd: 0,
    coinsSpent: 0,
    receiptId: 'FREE-POST',
    cardMasked: '',
    pulseExpiresAtIso: '',
    likesCount: 38,
    sharesCount: 12,
    visibility: 'public',
    createdAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
    updatedAt: new Date(Date.now() - 3 * 3600 * 1000).toISOString(),
  },
];

function isSafeMediaUrl(raw: string): boolean {
  const trimmed = raw.trim();
  if (!trimmed) return true;
  if (trimmed.startsWith('data:image/')) return true;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

function detectCardBrand(digits: string): string {
  if (/^4/.test(digits)) return 'Visa';
  if (/^(5[1-5]|2[2-7])/.test(digits)) return 'Mastercard';
  if (/^3[47]/.test(digits)) return 'Amex';
  if (/^6(?:011|5)/.test(digits)) return 'Discover';
  return 'Card';
}

function passesLuhn(digits: string): boolean {
  let sum = 0;
  let shouldDouble = false;
  for (let i = digits.length - 1; i >= 0; i -= 1) {
    let digit = Number(digits[i]);
    if (shouldDouble) {
      digit *= 2;
      if (digit > 9) digit -= 9;
    }
    sum += digit;
    shouldDouble = !shouldDouble;
  }
  return sum % 10 === 0;
}

function formatCardNumberDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(.{4})/g, '$1 ').trim();
}

function formatExpiryDisplay(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

function validateExpiry(mmYy: string): boolean {
  const match = /^(\d{2})\/(\d{2})$/.exec(mmYy.trim());
  if (!match) return false;
  const month = Number(match[1]);
  const year = 2000 + Number(match[2]);
  if (month < 1 || month > 12) return false;
  const now = new Date();
  const curYear = now.getFullYear();
  const curMonth = now.getMonth() + 1;
  return year > curYear || (year === curYear && month >= curMonth);
}

function formatPaymentBadge(item: PulseShareItem): string {
  if (item.tier === 'free') return 'Free Community Post';
  if (item.paymentMethod === 'coins') {
    return `${item.coinsSpent} Coins · Paid Pulse`;
  }
  if (item.paymentMethod === 'card') {
    return item.cardMasked
      ? `${item.cardMasked} · $${item.amountUsd.toFixed(2)}`
      : `Card · $${item.amountUsd.toFixed(2)}`;
  }
  if (item.paymentMethod === 'reward_wallet') {
    return `Reward Wallet · $${item.amountUsd.toFixed(2)} USDC`;
  }
  if (item.paymentMethod === 'web3_wallet') {
    return `${item.cardMasked || 'Web3 Wallet'} · $${item.amountUsd.toFixed(2)}`;
  }
  return `$${item.amountUsd.toFixed(2)} Pulse`;
}

export interface CreatePulseSharePayload {
  authorName: string;
  authorHandle: string;
  category: PulseShareCategory;
  title: string;
  content: string;
  mediaUrl: string;
  mediaType: 'none' | 'photo' | 'video';
  location: string;
  tier: PulseShareTier;
  paymentMethod: PulseSharePaymentMethod;
  amountUsd: number;
  coinsSpent: number;
  receiptId: string;
  cardMasked: string;
  pulseExpiresAtIso: string;
}

export interface UpgradePulsePayload {
  shareId: string;
  tier: Exclude<PulseShareTier, 'free'>;
  paymentMethod: Exclude<PulseSharePaymentMethod, 'free'>;
  amountUsd: number;
  coinsSpent: number;
  receiptId: string;
  cardMasked: string;
  pulseExpiresAtIso: string;
}

interface ShareAndPostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJumpToBoard: () => void;
  initialMode?: 'free' | 'pulse';
  upgradePost?: PulseShareItem | null;
  currentUserName: string;
  currentUserHandle: string;
  xpCoins: number;
  rewardBalanceUsd: number;
  wallet: WalletConnection | null;
  onOpenConnectWallet: () => void;
  onSpendCoins: (coins: number, label: string) => Promise<boolean>;
  onSpendRewardUsd: (amountUsd: number, label: string) => Promise<boolean>;
  onCreateShare: (payload: CreatePulseSharePayload) => Promise<void>;
  onUpgradeShareToPulse: (payload: UpgradePulsePayload) => Promise<void>;
  onToast: (msg: string) => void;
}

export function ShareAndPostModal({
  isOpen,
  onClose,
  onJumpToBoard,
  initialMode = 'free',
  upgradePost = null,
  currentUserName,
  currentUserHandle,
  xpCoins,
  rewardBalanceUsd,
  wallet,
  onOpenConnectWallet,
  onSpendCoins,
  onSpendRewardUsd,
  onCreateShare,
  onUpgradeShareToPulse,
  onToast,
}: ShareAndPostModalProps) {
  const isUpgradeMode = Boolean(upgradePost);

  const [mode, setMode] = useState<'free' | 'pulse'>(
    isUpgradeMode ? 'pulse' : initialMode,
  );
  const [authorName, setAuthorName] = useState(currentUserName);
  const [category, setCategory] = useState<PulseShareCategory>('Party & Event');
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [location, setLocation] = useState('Kingston, Jamaica');
  const [mediaUrl, setMediaUrl] = useState('');
  const [mediaType, setMediaType] = useState<'none' | 'photo' | 'video'>('none');
  const [isUploadingPhoto, setIsUploadingPhoto] = useState(false);

  // Paid Pulse Checkout State
  const [selectedTierId, setSelectedTierId] =
    useState<Exclude<PulseShareTier, 'free'>>('spark');
  const [payTab, setPayTab] = useState<'coins' | 'card' | 'wallets'>('coins');
  const [walletSource, setWalletSource] = useState<'reward_wallet' | 'web3_wallet'>(
    'reward_wallet',
  );

  // Card inputs (in-memory only — cleared immediately on submit/close, never persisted)
  const [cardName, setCardName] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');

  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    setErrorMsg(null);
    setAuthorName(currentUserName || 'Island Member');
    if (upgradePost) {
      setMode('pulse');
      setCategory(upgradePost.category);
      setTitle(upgradePost.title);
      setContent(upgradePost.content);
      setLocation(upgradePost.location);
    } else {
      setMode(initialMode);
    }
  }, [isOpen, initialMode, upgradePost, currentUserName]);

  if (!isOpen) return null;

  const selectedTier =
    PULSE_PRICING_TIERS.find((t) => t.id === selectedTierId) ||
    PULSE_PRICING_TIERS[0];

  const handlePhotoFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setErrorMsg(null);
    setIsUploadingPhoto(true);
    try {
      const dataUrl = await compressImageToDataUrl(file, 720, 0.72, 65000);
      setMediaUrl(dataUrl);
      setMediaType('photo');
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Could not process selected photo.',
      );
    } finally {
      setIsUploadingPhoto(false);
    }
  };

  const resetCardFields = () => {
    setCardName('');
    setCardNumber('');
    setCardExpiry('');
    setCardCvc('');
  };

  const executePaidSettlement = async (): Promise<{
    paymentMethod: Exclude<PulseSharePaymentMethod, 'free'>;
    amountUsd: number;
    coinsSpent: number;
    receiptId: string;
    cardMasked: string;
  } | null> => {
    if (payTab === 'coins') {
      if (xpCoins < selectedTier.coins) {
        setErrorMsg(
          `You have ${xpCoins} Pulse Coins, but ${selectedTier.name} needs ${selectedTier.coins} Coins. Post for Free (+25 Coins) or stream Sound System tracks to earn more Coins, or switch to Card / Wallets.`,
        );
        return null;
      }
      const ok = await onSpendCoins(selectedTier.coins, selectedTier.name);
      if (!ok) {
        setErrorMsg('Unable to deduct Pulse Coins. Please try again.');
        return null;
      }
      return {
        paymentMethod: 'coins',
        amountUsd: 0,
        coinsSpent: selectedTier.coins,
        receiptId: `COINS-${selectedTier.coins}-${Date.now().toString(36).toUpperCase()}`,
        cardMasked: '',
      };
    }

    if (payTab === 'card') {
      const cleanName = cardName.trim();
      const digits = cardNumber.replace(/\D/g, '');
      const cleanCvc = cardCvc.replace(/\D/g, '');
      if (cleanName.length < 2) {
        setErrorMsg('Enter the cardholder name.');
        return null;
      }
      if (digits.length < 15 || digits.length > 16 || !passesLuhn(digits)) {
        setErrorMsg('Enter a valid 15 or 16-digit credit/debit card number.');
        return null;
      }
      if (!validateExpiry(cardExpiry)) {
        setErrorMsg('Enter a valid future expiration date (MM/YY).');
        return null;
      }
      if (cleanCvc.length < 3 || cleanCvc.length > 4) {
        setErrorMsg('Enter a valid 3 or 4-digit CVC security code.');
        return null;
      }
      const brand = detectCardBrand(digits);
      const last4 = digits.slice(-4);
      resetCardFields();
      return {
        paymentMethod: 'card',
        amountUsd: selectedTier.priceUsd,
        coinsSpent: 0,
        receiptId: `CARD-${Date.now().toString(36).toUpperCase()}`,
        cardMasked: `${brand} •••• ${last4}`,
      };
    }

    // Wallets tab
    if (walletSource === 'reward_wallet') {
      if (rewardBalanceUsd < selectedTier.priceUsd) {
        setErrorMsg(
          `Your Reward Wallet holds $${rewardBalanceUsd.toFixed(2)} USDC, and ${selectedTier.name} is $${selectedTier.priceUsd.toFixed(2)}. Earn more USDC on Sound System / TV, or switch to Connected Web3 Wallet or Card.`,
        );
        return null;
      }
      const ok = await onSpendRewardUsd(selectedTier.priceUsd, selectedTier.name);
      if (!ok) {
        setErrorMsg('Reward Wallet debit failed. Please try again.');
        return null;
      }
      return {
        paymentMethod: 'reward_wallet',
        amountUsd: selectedTier.priceUsd,
        coinsSpent: 0,
        receiptId: `RW-${Date.now().toString(36).toUpperCase()}`,
        cardMasked: 'Reward Balance USDC',
      };
    }

    // Connected Web3 Wallet
    if (!wallet) {
      setErrorMsg('Connect your Web3 wallet first to authorize payment.');
      onOpenConnectWallet();
      return null;
    }

    const ethProvider = (
      window as Window & {
        ethereum?: { request: (args: { method: string; params?: unknown[] }) => Promise<unknown> };
      }
    ).ethereum;

    let walletTag = `${wallet.networkName} ${formatShortAddress(wallet.address)}`;
    if (!wallet.isDemoWallet && ethProvider) {
      try {
        const message = `Authorize BezzlePulse ${selectedTier.name} ($${selectedTier.priceUsd.toFixed(2)} USDC) for ${selectedTier.durationLabel} at ${new Date().toISOString()}`;
        await ethProvider.request({
          method: 'personal_sign',
          params: [message, wallet.address],
        });
      } catch {
        setErrorMsg('Wallet signature was cancelled. Confirm in your wallet to publish your Paid Pulse.');
        return null;
      }
    } else {
      setErrorMsg(
        'Watch-only payout addresses cannot sign Web3 payments. Connect a browser wallet (MetaMask / EIP-1193) or choose Free Pulse.',
      );
      onOpenConnectWallet();
      return null;
    }

    return {
      paymentMethod: 'web3_wallet',
      amountUsd: selectedTier.priceUsd,
      coinsSpent: 0,
      receiptId: `WEB3-${Date.now().toString(36).toUpperCase()}`,
      cardMasked: walletTag,
    };
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!isUpgradeMode) {
      if (authorName.trim().length < 2) {
        setErrorMsg('Add your display name or crew name.');
        return;
      }
      if (title.trim().length < 3) {
        setErrorMsg('Give your post a short headline (at least 3 characters).');
        return;
      }
      if (content.trim().length < 6) {
        setErrorMsg('Write what you want to share with the community.');
        return;
      }
      if (!isSafeMediaUrl(mediaUrl)) {
        setErrorMsg('Enter a valid http(s) media link or upload an image file.');
        return;
      }
    }

    setIsSubmitting(true);
    try {
      if (isUpgradeMode && upgradePost) {
        const payment = await executePaidSettlement();
        if (!payment) return;
        const expiresAt = new Date(
          Date.now() + selectedTier.durationHours * 3600 * 1000,
        ).toISOString();
        await onUpgradeShareToPulse({
          shareId: upgradePost.id,
          tier: selectedTier.id,
          paymentMethod: payment.paymentMethod,
          amountUsd: payment.amountUsd,
          coinsSpent: payment.coinsSpent,
          receiptId: payment.receiptId,
          cardMasked: payment.cardMasked,
          pulseExpiresAtIso: expiresAt,
        });
        onClose();
        onJumpToBoard();
        return;
      }

      if (mode === 'free') {
        await onCreateShare({
          authorName: authorName.trim().slice(0, 60),
          authorHandle: currentUserHandle,
          category,
          title: title.trim().slice(0, 100),
          content: content.trim().slice(0, 1200),
          mediaUrl: mediaUrl.trim().slice(0, 88000),
          mediaType: mediaUrl.trim() ? (mediaType === 'none' ? 'photo' : mediaType) : 'none',
          location: location.trim().slice(0, 80) || 'Jamaica & Diaspora',
          tier: 'free',
          paymentMethod: 'free',
          amountUsd: 0,
          coinsSpent: 0,
          receiptId: `FREE-${Date.now().toString(36).toUpperCase()}`,
          cardMasked: '',
          pulseExpiresAtIso: '',
        });
        setTitle('');
        setContent('');
        setMediaUrl('');
        setMediaType('none');
        onClose();
        onJumpToBoard();
        return;
      }

      const payment = await executePaidSettlement();
      if (!payment) return;

      const expiresAt = new Date(
        Date.now() + selectedTier.durationHours * 3600 * 1000,
      ).toISOString();

      await onCreateShare({
        authorName: authorName.trim().slice(0, 60),
        authorHandle: currentUserHandle,
        category,
        title: title.trim().slice(0, 100),
        content: content.trim().slice(0, 1200),
        mediaUrl: mediaUrl.trim().slice(0, 88000),
        mediaType: mediaUrl.trim() ? (mediaType === 'none' ? 'photo' : mediaType) : 'none',
        location: location.trim().slice(0, 80) || 'Jamaica & Diaspora',
        tier: selectedTier.id,
        paymentMethod: payment.paymentMethod,
        amountUsd: payment.amountUsd,
        coinsSpent: payment.coinsSpent,
        receiptId: payment.receiptId,
        cardMasked: payment.cardMasked,
        pulseExpiresAtIso: expiresAt,
      });

      setTitle('');
      setContent('');
      setMediaUrl('');
      setMediaType('none');
      onClose();
      onJumpToBoard();
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : 'Unable to publish right now.',
      );
      onToast('Could not complete Share & Post submission.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Share and Post Studio"
    >
      <div className="relative w-full max-w-2xl bg-[#051B18] border border-emerald-400/35 rounded-3xl shadow-[0_24px_70px_rgba(0,0,0,0.65)] text-white overflow-hidden my-auto max-h-[92vh] flex flex-col">
        {/* Header Bar */}
        <div className="px-5 py-4 sm:px-6 bg-gradient-to-r from-[#072621] via-[#0B352E] to-[#08241F] border-b border-emerald-400/20 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-br from-[#00F5D4] via-emerald-400 to-amber-400 text-[#031A17] flex items-center justify-center shadow-lg shrink-0">
              {mode === 'pulse' ? (
                <Zap className="w-5 h-5" />
              ) : (
                <Megaphone className="w-5 h-5" />
              )}
            </span>
            <div className="min-w-0">
              <h3 className="text-base sm:text-lg font-extrabold tracking-tight truncate">
                {isUpgradeMode
                  ? 'Upgrade Post to Paid Pulse'
                  : 'Share & Post — Free Post or Paid Pulse'}
              </h3>
              <p className="text-xs text-emerald-200/80 truncate">
                Post free anytime ($0) or amplify in the Paid Pulse Area via Card, Coins, or Wallets.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              resetCardFields();
              onClose();
            }}
            aria-label="Close Share and Post dialog"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <form
          onSubmit={(e) => void handleSubmit(e)}
          className="p-5 sm:p-6 space-y-5 overflow-y-auto flex-1"
        >
          {/* Track Selector: Free Post vs Paid Pulse */}
          {!isUpgradeMode && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => {
                  setMode('free');
                  setErrorMsg(null);
                }}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                  mode === 'free'
                    ? 'bg-emerald-500/15 border-emerald-400 shadow-[0_0_24px_rgba(16,185,129,0.22)]'
                    : 'bg-white/5 border-white/15 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <Megaphone className="w-4 h-4 text-emerald-300" />
                    Post Area — FREE
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-emerald-400 text-[#03201C] text-[11px] font-black">
                    $0 · +25 Coins
                  </span>
                </div>
                <p className="text-[11px] text-emerald-100/80 mt-1">
                  Share news, photos, videos, shoutouts or flyers completely free on the community wall.
                </p>
              </button>

              <button
                type="button"
                onClick={() => {
                  setMode('pulse');
                  setErrorMsg(null);
                }}
                className={`text-left p-3.5 rounded-2xl border-2 transition-all cursor-pointer ${
                  mode === 'pulse'
                    ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_24px_rgba(245,158,11,0.25)]'
                    : 'bg-white/5 border-white/15 hover:border-white/30'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-white flex items-center gap-1.5">
                    <Zap className="w-4 h-4 text-amber-300" />
                    Pulse Area — PAID BOOST
                  </span>
                  <span className="px-2 py-0.5 rounded-lg bg-gradient-to-r from-amber-400 to-yellow-300 text-[#071A18] text-[11px] font-black">
                    From $0.99 / 100 Coins
                  </span>
                </div>
                <p className="text-[11px] text-amber-100/85 mt-1">
                  Pin with neon rim &amp; party fireworks. Pay cleanly by Card, Coins, or Wallets.
                </p>
              </button>
            </div>
          )}

          {/* Post Fields (Hidden if upgrading an existing free post) */}
          {isUpgradeMode && upgradePost ? (
            <div className="p-3.5 rounded-2xl bg-white/5 border border-emerald-400/25">
              <p className="text-[11px] font-bold uppercase tracking-wider text-amber-300 mb-1">
                Boosting Existing Post
              </p>
              <p className="text-sm font-bold text-white">{upgradePost.title}</p>
              <p className="text-xs text-emerald-100/80 line-clamp-2 mt-0.5">
                {upgradePost.content}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                    Your Name / Crew *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={60}
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    placeholder="e.g. DJ Vibes / Yardie Crew"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/35 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                  />
                </div>
                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                    Location / Parish
                  </label>
                  <input
                    type="text"
                    maxLength={80}
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="e.g. Kingston, Ocho Rios, Brooklyn NY"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/35 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1.5">
                  Category
                </label>
                <div className="flex flex-wrap gap-1.5">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategory(cat)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                        category === cat
                          ? 'bg-emerald-400 text-[#03201C] shadow-sm'
                          : 'bg-white/10 text-emerald-100 hover:bg-white/20'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                  Headline / Title *
                </label>
                <input
                  type="text"
                  required
                  maxLength={100}
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="What's happening right now?"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/35 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                  Message / Details *
                </label>
                <textarea
                  required
                  rows={3}
                  maxLength={1200}
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  placeholder="Share whatever you want — event dates, song drops, video links, island updates, or shoutouts..."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-black/35 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                />
              </div>

              {/* Optional Photo Upload or Link */}
              <div className="p-3 rounded-2xl bg-white/5 border border-white/15 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-bold text-emerald-100 flex items-center gap-1.5">
                    <ImagePlus className="w-4 h-4 text-[#00F5D4]" />
                    Attach Flyer Photo or Video Link (Optional)
                  </span>
                  <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 border border-emerald-400/40 text-xs font-bold text-emerald-100 cursor-pointer">
                    <Upload className="w-3.5 h-3.5" />
                    {isUploadingPhoto ? 'Compressing...' : 'Upload Photo'}
                    <input
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => void handlePhotoFile(e)}
                    />
                  </label>
                </div>
                <input
                  type="url"
                  value={mediaUrl.startsWith('data:') ? '' : mediaUrl}
                  onChange={(e) => {
                    const val = e.target.value;
                    setMediaUrl(val);
                    setMediaType(
                      /\.(mp4|webm|mov)|youtube\.com|youtu\.be|tiktok\.com/i.test(val)
                        ? 'video'
                        : val.trim()
                          ? 'photo'
                          : 'none',
                    );
                  }}
                  placeholder={
                    mediaUrl.startsWith('data:')
                      ? 'Uploaded photo ready ✓ (clear below to replace)'
                      : 'Or paste https:// image, TikTok, or YouTube URL'
                  }
                  className="w-full px-3 py-2 rounded-xl bg-black/35 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                />
                {mediaUrl && (
                  <div className="flex items-center justify-between text-[11px] text-emerald-300">
                    <span>
                      {mediaType === 'video' ? 'Video link attached ✓' : 'Photo attached ✓'}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setMediaUrl('');
                        setMediaType('none');
                      }}
                      className="text-rose-300 hover:underline cursor-pointer"
                    >
                      Remove media
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* PAID PULSE CHECKOUT PANEL */}
          {mode === 'pulse' && (
            <div className="p-4 rounded-2xl bg-gradient-to-br from-[#072B24] via-[#06211D] to-[#121D15] border border-amber-400/40 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h4 className="text-sm font-extrabold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4" />
                  1. Pick Reasonable Pulse Boost Tier
                </h4>
                <span className="text-[11px] font-mono-num text-emerald-200/90">
                  Your Balance: {xpCoins} Coins · ${rewardBalanceUsd.toFixed(2)} USDC
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {PULSE_PRICING_TIERS.map((tier) => {
                  const selected = selectedTierId === tier.id;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => {
                        setSelectedTierId(tier.id);
                        setErrorMsg(null);
                      }}
                      className={`text-left p-3 rounded-2xl border-2 transition-all cursor-pointer ${
                        selected
                          ? 'bg-amber-400/15 border-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.28)]'
                          : 'bg-black/30 border-white/15 hover:border-white/30'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-1">
                        <span className="text-xs font-extrabold text-white">
                          {tier.name}
                        </span>
                        <span className="text-[10px] font-bold text-amber-300">
                          {tier.durationLabel}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-baseline gap-1.5 font-mono-num">
                        <span className="text-base font-black text-emerald-300">
                          ${tier.priceUsd.toFixed(2)}
                        </span>
                        <span className="text-[11px] text-amber-200/90">
                          or {tier.coins} Coins
                        </span>
                      </div>
                      <ul className="mt-2 space-y-1 text-[10px] text-emerald-100/80">
                        {tier.perks.map((perk) => (
                          <li key={perk} className="flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3 text-emerald-400 shrink-0" />
                            <span>{perk}</span>
                          </li>
                        ))}
                      </ul>
                    </button>
                  );
                })}
              </div>

              {/* Payment Method Tabs */}
              <div className="space-y-3">
                <h4 className="text-sm font-extrabold text-white">
                  2. Choose Payment Method
                </h4>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setPayTab('coins');
                      setErrorMsg(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                      payTab === 'coins'
                        ? 'bg-amber-400 text-[#061A17] border-amber-300 shadow-md'
                        : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                    }`}
                  >
                    <Coins className="w-3.5 h-3.5" />
                    Coins
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPayTab('card');
                      setErrorMsg(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                      payTab === 'card'
                        ? 'bg-emerald-400 text-[#041D1A] border-emerald-300 shadow-md'
                        : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                    }`}
                  >
                    <CreditCard className="w-3.5 h-3.5" />
                    Card
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setPayTab('wallets');
                      setErrorMsg(null);
                    }}
                    className={`flex items-center justify-center gap-1.5 py-2.5 px-2 rounded-xl border text-xs font-extrabold transition-all cursor-pointer ${
                      payTab === 'wallets'
                        ? 'bg-[#00F5D4] text-[#041D1A] border-teal-200 shadow-md'
                        : 'bg-white/10 text-white border-white/15 hover:bg-white/15'
                    }`}
                  >
                    <Wallet className="w-3.5 h-3.5" />
                    Wallets
                  </button>
                </div>

                {/* Coins Checkout */}
                {payTab === 'coins' && (
                  <div className="p-3.5 rounded-2xl bg-black/35 border border-amber-400/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-bold text-amber-200">
                        Pay with Pulse Coins ({xpCoins} Coins available)
                      </p>
                      <p className="text-[11px] text-emerald-100/80 mt-0.5">
                        {xpCoins >= selectedTier.coins
                          ? `Ready! ${selectedTier.coins} Coins will be deducted for ${selectedTier.durationLabel}.`
                          : `Need ${selectedTier.coins - xpCoins} more Coins. Free Posts award +25 Coins!`}
                      </p>
                    </div>
                    <span className="px-3 py-1.5 rounded-xl bg-amber-400/20 border border-amber-300/40 text-amber-200 font-mono-num text-xs font-extrabold shrink-0">
                      -{selectedTier.coins} Coins
                    </span>
                  </div>
                )}

                {/* Card Checkout */}
                {payTab === 'card' && (
                  <div className="p-3.5 rounded-2xl bg-black/35 border border-emerald-400/30 space-y-3">
                    <div className="flex items-center justify-between text-[11px] text-emerald-200/90">
                      <span className="flex items-center gap-1.5 font-semibold">
                        <ShieldCheck className="w-4 h-4 text-emerald-400" />
                        Card Checkout · ${selectedTier.priceUsd.toFixed(2)} USD
                      </span>
                      <span className="text-white/60">Only masked receipt saved</span>
                    </div>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="Cardholder Full Name"
                      autoComplete="cc-name"
                      className="w-full px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-emerald-400"
                    />
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5">
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardNumber}
                        onChange={(e) =>
                          setCardNumber(formatCardNumberDisplay(e.target.value))
                        }
                        placeholder="Card Number (•••• •••• •••• ••••)"
                        autoComplete="cc-number"
                        className="sm:col-span-6 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-mono-num text-white placeholder:text-white/45 focus:outline-none focus:border-emerald-400"
                      />
                      <input
                        type="text"
                        inputMode="numeric"
                        value={cardExpiry}
                        onChange={(e) =>
                          setCardExpiry(formatExpiryDisplay(e.target.value))
                        }
                        placeholder="MM/YY"
                        autoComplete="cc-exp"
                        className="sm:col-span-3 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-mono-num text-white placeholder:text-white/45 focus:outline-none focus:border-emerald-400"
                      />
                      <input
                        type="password"
                        inputMode="numeric"
                        maxLength={4}
                        value={cardCvc}
                        onChange={(e) =>
                          setCardCvc(e.target.value.replace(/\D/g, '').slice(0, 4))
                        }
                        placeholder="CVC"
                        autoComplete="cc-csc"
                        className="sm:col-span-3 px-3 py-2 rounded-xl bg-white/10 border border-white/20 text-xs font-mono-num text-white placeholder:text-white/45 focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>
                )}

                {/* Wallets Checkout */}
                {payTab === 'wallets' && (
                  <div className="p-3.5 rounded-2xl bg-black/35 border border-teal-300/30 space-y-2.5">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <button
                        type="button"
                        onClick={() => setWalletSource('reward_wallet')}
                        className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                          walletSource === 'reward_wallet'
                            ? 'bg-teal-400/20 border-teal-300'
                            : 'bg-white/5 border-white/15 hover:border-white/30'
                        }`}
                      >
                        <p className="text-xs font-extrabold text-white">
                          BezzlePulse Wallet
                        </p>
                        <p className="text-[11px] font-mono-num text-emerald-300 mt-0.5">
                          ${rewardBalanceUsd.toFixed(2)} USDC available
                        </p>
                      </button>

                      <button
                        type="button"
                        onClick={() => setWalletSource('web3_wallet')}
                        className={`text-left p-3 rounded-xl border transition-all cursor-pointer ${
                          walletSource === 'web3_wallet'
                            ? 'bg-teal-400/20 border-teal-300'
                            : 'bg-white/5 border-white/15 hover:border-white/30'
                        }`}
                      >
                        <p className="text-xs font-extrabold text-white">
                          Connected Web3 Wallet
                        </p>
                        <p className="text-[11px] font-mono-num text-amber-200 mt-0.5">
                          {wallet
                            ? `${wallet.networkName} · ${formatShortAddress(wallet.address)}`
                            : 'Not connected yet'}
                        </p>
                      </button>
                    </div>

                    {walletSource === 'web3_wallet' && !wallet && (
                      <button
                        type="button"
                        onClick={onOpenConnectWallet}
                        className="w-full py-2 px-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#051816] text-xs font-extrabold transition-colors cursor-pointer"
                      >
                        Connect MetaMask / Base / Phantom Wallet
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          )}

          {errorMsg && (
            <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-xs font-semibold text-rose-100">
              {errorMsg}
            </div>
          )}

          {/* Submit Row */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                onClose();
                onJumpToBoard();
              }}
              className="text-xs font-bold text-emerald-200 hover:text-white underline cursor-pointer"
            >
              Browse Community Share &amp; Pulse Wall →
            </button>

            <button
              type="submit"
              disabled={isSubmitting || isUploadingPhoto}
              className={`inline-flex items-center gap-2 px-5 py-3 rounded-2xl text-sm font-black shadow-lg transition-all cursor-pointer disabled:opacity-60 ${
                mode === 'free' && !isUpgradeMode
                  ? 'bg-gradient-to-r from-emerald-400 to-teal-300 text-[#03201C] hover:brightness-105'
                  : 'bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-[#061816] hover:brightness-105'
              }`}
            >
              <Send className="w-4 h-4" />
              {isSubmitting
                ? 'Processing...'
                : isUpgradeMode
                  ? `Boost to ${selectedTier.name} (${payTab === 'coins' ? `${selectedTier.coins} Coins` : `$${selectedTier.priceUsd.toFixed(2)}`})`
                  : mode === 'free'
                    ? 'Post for Free ($0) · +25 Coins'
                    : `Publish ${selectedTier.name} (${payTab === 'coins' ? `${selectedTier.coins} Coins` : `$${selectedTier.priceUsd.toFixed(2)}`})`}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

interface ShareAndPulseHubProps {
  shares: PulseShareItem[];
  xpCoins: number;
  rewardBalanceUsd: number;
  onOpenComposer: (mode: 'free' | 'pulse') => void;
  onUpgradePost: (post: PulseShareItem) => void;
  onLikeShare: (shareId: string) => void;
  onCountShare: (shareId: string) => void;
  onToast: (msg: string) => void;
}

export function ShareAndPulseHub({
  shares,
  xpCoins,
  rewardBalanceUsd,
  onOpenComposer,
  onUpgradePost,
  onLikeShare,
  onCountShare,
  onToast,
}: ShareAndPulseHubProps) {
  const [selectedCategory, setSelectedCategory] = useState<'All' | PulseShareCategory>(
    'All',
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedShareId, setCopiedShareId] = useState<string | null>(null);

  const mergedShares: PulseShareItem[] = [
    ...shares,
    ...SEEDED_PULSE_SHARES.filter(
      (seed) => !shares.some((live) => live.id === seed.id),
    ),
  ];

  const filteredShares = mergedShares.filter((item) => {
    const matchesCat =
      selectedCategory === 'All' || item.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.title.toLowerCase().includes(q) ||
      item.content.toLowerCase().includes(q) ||
      item.authorName.toLowerCase().includes(q) ||
      item.location.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const paidPulseItems = filteredShares.filter((item) => item.tier !== 'free');
  const freePostItems = filteredShares.filter((item) => item.tier === 'free');

  const handleSharePost = async (item: PulseShareItem) => {
    onCountShare(item.id);
    const shareUrl = `${window.location.origin}/?share=${encodeURIComponent(item.id)}#share-and-pulse-hub`;
    const result = await sharePulsingLogoLink(
      shareUrl,
      `${item.title} by ${item.authorName} on BezzlePulse`,
    );
    setCopiedShareId(item.id);
    window.setTimeout(() => setCopiedShareId(null), 2200);
    if (result === 'shared') {
      onToast('Shared post with animated BezzlePulse logo!');
    } else if (result === 'downloaded') {
      onToast('Post link copied & pulsing logo downloaded to share!');
    } else {
      onToast('Post link copied!');
    }
  };

  return (
    <section id="share-and-pulse-hub" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />

      <div className="modern-shell p-5 sm:p-8 bg-gradient-to-br from-[#041F1B] via-[#062923] to-[#0A1F1B] text-white border border-emerald-400/35 shadow-[0_24px_65px_-16px_rgba(0,0,0,0.65)] space-y-7">
        {/* Top Header Banner */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-emerald-400/15 border border-emerald-400/40 text-emerald-200 text-xs font-extrabold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              Community Share &amp; Post Area · Free Post + Paid Pulse
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
              Share &amp; Post Anything Free — or{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F5D4] via-emerald-300 to-amber-300">
                Boost into the Paid Pulse Area
              </span>
            </h2>
            <p className="text-sm text-emerald-100/85">
              Drop flyers, clips, music drops, business promos, or island shoutouts completely free ($0 + earn 25 Coins). Need front-page fireworks &amp; neon spotlight? Activate Paid Pulse starting at{' '}
              <span className="font-bold text-amber-300">$0.99 or 100 Coins</span> with Card, Coins, or Wallets.
            </p>
          </div>

          {/* Primary Dual CTAs */}
          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => onOpenComposer('free')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 to-teal-300 text-[#03201C] text-xs sm:text-sm font-black shadow-lg hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              Post for Free ($0)
            </button>
            <button
              type="button"
              onClick={() => onOpenComposer('pulse')}
              className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-300 to-emerald-400 text-[#061816] text-xs sm:text-sm font-black shadow-[0_0_25px_rgba(245,158,11,0.45)] hover:scale-[1.02] transition-all cursor-pointer"
            >
              <Zap className="w-4 h-4" />
              Pay &amp; Pulse ($0.99+)
            </button>
          </div>
        </div>

        {/* Pricing + Payment Strip */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3">
          {PULSE_PRICING_TIERS.map((tier) => (
            <button
              key={tier.id}
              type="button"
              onClick={() => onOpenComposer('pulse')}
              className="text-left p-4 rounded-2xl bg-black/30 hover:bg-black/45 border border-emerald-400/25 hover:border-amber-300/60 transition-all cursor-pointer group"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`px-2.5 py-0.5 rounded-lg bg-gradient-to-r ${tier.accentBadge} text-[11px] font-black`}
                >
                  {tier.name} · {tier.durationLabel}
                </span>
                <span className="font-mono-num text-sm font-black text-amber-300 group-hover:underline">
                  ${tier.priceUsd.toFixed(2)} / {tier.coins} Coins
                </span>
              </div>
              <p className="text-xs text-emerald-100/80 mt-2">{tier.tagline}</p>
            </button>
          ))}
        </div>

        {/* Filter & Wallet Bar */}
        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            {(['All', ...CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-400 text-[#03201C] shadow-sm'
                    : 'bg-white/10 text-emerald-100 hover:bg-white/20'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-56">
              <Search className="w-3.5 h-3.5 text-emerald-200/60 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search posts or parish..."
                className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-black/35 border border-white/15 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-emerald-400"
              />
            </div>
            <span className="hidden xl:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 border border-white/15 text-[11px] font-mono-num text-amber-200 shrink-0">
              <Coins className="w-3.5 h-3.5" />
              {xpCoins} Coins · ${rewardBalanceUsd.toFixed(2)} USDC
            </span>
          </div>
        </div>

        {/* PAID PULSE AREA (Featured Promoted Cards) */}
        <div className="relative z-10 space-y-3">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
              <Flame className="w-4 h-4 fill-amber-300" />
              Paid Pulse Area — Featured Boosts ({paidPulseItems.length})
            </h3>
            <span className="text-[11px] text-emerald-200/80">
              Card · Coins · Reward / Web3 Wallets
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {paidPulseItems.map((item) => {
              const tierMeta =
                PULSE_PRICING_TIERS.find((t) => t.id === item.tier) ||
                PULSE_PRICING_TIERS[0];
              const isTakeover = item.tier === 'takeover';
              return (
                <article
                  key={item.id}
                  className={`relative overflow-hidden rounded-3xl p-4 sm:p-5 border-2 transition-all ${
                    isTakeover
                      ? 'md:col-span-2 bg-gradient-to-br from-[#0D382F] via-[#072620] to-[#261B07] border-amber-300 shadow-[0_0_38px_rgba(245,158,11,0.3)]'
                      : 'bg-gradient-to-br from-[#082B24] via-[#06221C] to-[#0D1E1B] border-emerald-400/55 shadow-[0_0_26px_rgba(16,185,129,0.22)]'
                  }`}
                >
                  {tierMeta.fireworks && (
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-6 -right-6 w-28 h-28 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.38)_0%,rgba(16,185,129,0.18)_45%,transparent_72%)] animate-pulse"
                    />
                  )}

                  <div className="relative z-10 flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-lg bg-gradient-to-r ${tierMeta.accentBadge} text-[11px] font-black`}
                      >
                        ⚡ {tierMeta.name}
                      </span>
                      <span className="px-2 py-0.5 rounded-lg bg-white/10 text-[11px] font-semibold text-emerald-100">
                        {item.category}
                      </span>
                    </div>
                    <span className="text-[11px] font-mono-num text-amber-200/95 bg-black/35 px-2.5 py-0.5 rounded-lg border border-amber-300/30">
                      {formatPaymentBadge(item)}
                    </span>
                  </div>

                  <div className="relative z-10 flex flex-col sm:flex-row gap-4">
                    {item.mediaUrl && item.mediaType === 'photo' && (
                      <img
                        src={item.mediaUrl}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full sm:w-36 h-36 object-cover rounded-2xl border border-white/20 shrink-0"
                      />
                    )}
                    <div className="min-w-0 flex-1 space-y-2">
                      <h4 className="text-base sm:text-lg font-extrabold text-white leading-snug">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
                        {item.content}
                      </p>
                      {item.mediaUrl && item.mediaType === 'video' && (
                        <a
                          href={item.mediaUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00F5D4] hover:underline"
                        >
                          <Video className="w-3.5 h-3.5" />
                          Watch Attached Video Clip →
                        </a>
                      )}
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-white/10 text-xs">
                        <div className="flex items-center gap-2 text-emerald-200/85">
                          <span className="font-bold text-white">{item.authorName}</span>
                          <span>·</span>
                          <span className="inline-flex items-center gap-1">
                            <MapPin className="w-3 h-3 text-amber-300" />
                            {item.location}
                          </span>
                          <span>·</span>
                          <span>{formatTimeAgo(item.createdAt)}</span>
                        </div>

                        <div className="flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onLikeShare(item.id)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white/10 hover:bg-rose-500/30 text-white font-bold cursor-pointer"
                          >
                            <Heart className="w-3.5 h-3.5 text-rose-400" />
                            {item.likesCount}
                          </button>
                          <button
                            type="button"
                            onClick={() => void handleSharePost(item)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-100 font-bold cursor-pointer"
                          >
                            <Share2 className="w-3.5 h-3.5" />
                            {copiedShareId === item.id ? 'Shared ✓' : `Share (${item.sharesCount})`}
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* FREE POST AREA (Community Wall) */}
        <div className="relative z-10 space-y-3 pt-2 border-t border-emerald-400/20">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
              <Megaphone className="w-4 h-4 text-emerald-300" />
              Free Post Area — Open Community Wall ({freePostItems.length})
            </h3>
            <button
              type="button"
              onClick={() => onOpenComposer('free')}
              className="text-xs font-extrabold text-emerald-300 hover:underline cursor-pointer"
            >
              + Add Your Free Post ($0)
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {freePostItems.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl p-4 bg-[#FAF7F0] text-[#0B2523] border border-[#E3DAC9] shadow-md flex flex-col justify-between gap-3"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2 py-0.5 rounded-lg bg-emerald-100 text-emerald-900 text-[10px] font-extrabold">
                      FREE POST · {item.category}
                    </span>
                    <span className="text-[11px] text-[#526562]">
                      {formatTimeAgo(item.createdAt)}
                    </span>
                  </div>
                  {item.mediaUrl && item.mediaType === 'photo' && (
                    <img
                      src={item.mediaUrl}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-36 object-cover rounded-xl border border-[#E3DAC9]"
                    />
                  )}
                  <h4 className="text-sm font-extrabold text-[#0B2523] leading-snug">
                    {item.title}
                  </h4>
                  <p className="text-xs text-[#425754] leading-relaxed">{item.content}</p>
                  {item.mediaUrl && item.mediaType === 'video' && (
                    <a
                      href={item.mediaUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-[#0F766E] hover:underline"
                    >
                      <Video className="w-3.5 h-3.5" />
                      Open Attached Video →
                    </a>
                  )}
                </div>

                <div className="space-y-2 pt-2 border-t border-[#E3DAC9]">
                  <div className="flex items-center justify-between text-[11px] text-[#526562]">
                    <span className="font-bold text-[#0B2523] truncate">
                      {item.authorName}
                    </span>
                    <span className="truncate">{item.location}</span>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onLikeShare(item.id)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#E3DAC9] hover:border-rose-400 text-xs font-bold text-[#0B2523] cursor-pointer"
                      >
                        <Heart className="w-3.5 h-3.5 text-rose-500" />
                        {item.likesCount}
                      </button>
                      <button
                        type="button"
                        onClick={() => void handleSharePost(item)}
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-bold text-[#0B2523] cursor-pointer"
                      >
                        <Share2 className="w-3.5 h-3.5 text-[#0F766E]" />
                        {copiedShareId === item.id ? '✓' : item.sharesCount}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => onUpgradePost(item)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 rounded-xl bg-gradient-to-r from-amber-400 to-yellow-300 text-[#071A18] text-[11px] font-black shadow-xs hover:brightness-105 cursor-pointer"
                    >
                      <Zap className="w-3 h-3" />
                      Pulse ($0.99+)
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
