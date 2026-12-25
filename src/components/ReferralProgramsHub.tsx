import { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Gift,
  Globe,
  Link2,
  Music2,
  Search,
  Share2,
  ShieldCheck,
  TrendingUp,
  UserPlus,
  Users,
  Wallet,
} from 'lucide-react';
import type { NavTab, ReferralRecord } from '../types';

interface ReferralProgramsHubProps {
  isSignedIn: boolean;
  isLoadingReferrals: boolean;
  referralCode: string;
  referredByCode: string | null;
  hasRedeemedInvite: boolean;
  referrals: ReferralRecord[];
  rewardBalanceUsd: number;
  referralEarningsUsd: number;
  onUpdateReferralCode: (nextCode: string) => Promise<boolean> | boolean;
  onApplyInviteCode: (code: string) => Promise<boolean> | boolean;
  onCreateReferralEntry: (payload: {
    referredName: string;
    source: 'direct' | 'whatsapp' | 'twitter' | 'link';
    rewardUsd: number;
  }) => Promise<boolean> | boolean;
  onAdvanceReferralStatus: (
    referralId: string,
    nextStatus: 'Joined' | 'Explored' | 'Rewarded',
    nextRewardUsd: number,
  ) => Promise<boolean> | boolean;
  onOpenConnect: () => void;
  onNavigateTab: (tab: NavTab) => void;
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

const VALID_CODE_REGEX = /^[A-Z0-9-]{4,32}$/;

const TIERS = [
  {
    id: 'starter',
    name: 'Starter Promoter',
    audience: 'New community members & fans',
    minRefs: 0,
    maxRefs: 4,
    payoutPerInvite: 0.5,
    distroBonus: '3% Partner Pool',
    perks: 'Instant wallet balance credit · Welcome +50 XP for friends',
  },
  {
    id: 'silver',
    name: 'Silver Selector',
    audience: 'Active creators, selectors & hosts',
    minRefs: 5,
    maxRefs: 14,
    payoutPerInvite: 0.75,
    distroBonus: '5% Partner Pool',
    perks: 'Higher per-invite rate · Priority Sound System & Reels shoutouts',
  },
  {
    id: 'ambassador',
    name: 'Yard Kings Ambassador',
    audience: 'Top promoters & regional leads',
    minRefs: 15,
    maxRefs: Infinity,
    payoutPerInvite: 1.25,
    distroBonus: '5% Partner Pool + Spotlight',
    perks: 'Maximum per-invite payout · Direct payout priority & front-page feature',
  },
] as const;

export function ReferralProgramsHub({
  isSignedIn,
  isLoadingReferrals,
  referralCode,
  referredByCode,
  hasRedeemedInvite,
  referrals,
  rewardBalanceUsd,
  referralEarningsUsd,
  onUpdateReferralCode,
  onApplyInviteCode,
  onCreateReferralEntry,
  onAdvanceReferralStatus,
  onOpenConnect,
  onNavigateTab,
  onToast,
}: ReferralProgramsHubProps) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [customCodeInput, setCustomCodeInput] = useState(referralCode);
  const [isEditingCode, setIsEditingCode] = useState(false);
  const [isSavingCode, setIsSavingCode] = useState(false);

  const [redeemInput, setRedeemInput] = useState('');
  const [isRedeeming, setIsRedeeming] = useState(false);

  const [friendName, setFriendName] = useState('');
  const [inviteSource, setInviteSource] = useState<'direct' | 'whatsapp' | 'twitter' | 'link'>('whatsapp');
  const [isLoggingReferral, setIsLoggingReferral] = useState(false);

  const [statusFilter, setStatusFilter] = useState<'all' | 'Joined' | 'Explored' | 'Rewarded'>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const shareOrigin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://bezzlepulse.tech';
  const inviteUrl = `${shareOrigin}/?tab=referrals&ref=${encodeURIComponent(referralCode)}`;
  const distroInviteUrl = `${shareOrigin}/?tab=distribution&ref=${encodeURIComponent(referralCode)}`;
  const shuttlesInviteUrl = `${shareOrigin}/?tab=shuttles&ref=${encodeURIComponent(referralCode)}`;
  const smartTrackerPartnerUrl = 'https://smarttrackerv8.com/?tab=tracker&ref=ST-PLGRPB-JOX2';

  const totalReferrals = referrals.length;
  const rewardedCount = useMemo(
    () => referrals.filter((r) => r.status === 'Rewarded').length,
    [referrals],
  );
  const computedEarnings = useMemo(() => {
    const ledgerSum = referrals.reduce((sum, item) => sum + (Number(item.rewardUsd) || 0), 0);
    return Math.max(referralEarningsUsd, ledgerSum);
  }, [referrals, referralEarningsUsd]);

  const activeTier = useMemo(() => {
    if (totalReferrals >= 15) return TIERS[2];
    if (totalReferrals >= 5) return TIERS[1];
    return TIERS[0];
  }, [totalReferrals]);

  const nextTierTarget = totalReferrals < 5 ? 5 : totalReferrals < 15 ? 15 : 15;
  const progressPct =
    totalReferrals >= 15
      ? 100
      : Math.min(100, Math.round((totalReferrals / nextTierTarget) * 100));

  const filteredReferrals = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return referrals.filter((item) => {
      if (statusFilter !== 'all' && item.status !== statusFilter) return false;
      if (!q) return true;
      return (
        item.referredName.toLowerCase().includes(q) ||
        item.referrerCode.toLowerCase().includes(q) ||
        item.source.toLowerCase().includes(q)
      );
    });
  }, [referrals, statusFilter, searchQuery]);

  const handleCopy = async (text: string, type: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(type);
      onToast(
        type === 'code'
          ? `Referral code ${text} copied.`
          : 'Referral invite link copied to clipboard.',
        'success',
      );
      window.setTimeout(() => setCopiedKey(null), 1800);
    } catch {
      onToast('Could not copy automatically — select and copy the link manually.', 'info');
    }
  };

  const handleSocialShare = async (platform: 'whatsapp' | 'twitter' | 'telegram' | 'native') => {
    const message = `Join me on BezzlePulse for live island culture feeds, 90/10 & 85/15 artist distribution, OG Radio, and instant rewards. Use my invite link for a +$0.50 USD & +50 XP welcome bonus: ${inviteUrl}`;
    if (platform === 'native' && typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Join BezzlePulse — Invite & Earn Rewards',
          text: 'Get +$0.50 USD & +50 XP when you join via my referral link.',
          url: inviteUrl,
        });
        return;
      } catch {
        // fallback to copy
      }
    }
    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
      return;
    }
    if (platform === 'twitter') {
      window.open(
        `https://twitter.com/intent/tweet?text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer',
      );
      return;
    }
    if (platform === 'telegram') {
      window.open(
        `https://t.me/share/url?url=${encodeURIComponent(inviteUrl)}&text=${encodeURIComponent(message)}`,
        '_blank',
        'noopener,noreferrer',
      );
      return;
    }
    await handleCopy(inviteUrl, 'link');
  };

  const handleSaveCustomCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = customCodeInput.trim().toUpperCase().replace(/[^A-Z0-9-]/g, '-');
    if (!VALID_CODE_REGEX.test(normalized)) {
      onToast('Code must be 4–32 uppercase letters, numbers, or hyphens (e.g. YARD-777).', 'error');
      return;
    }
    setIsSavingCode(true);
    try {
      const ok = await onUpdateReferralCode(normalized);
      if (ok) {
        setCustomCodeInput(normalized);
        setIsEditingCode(false);
      }
    } finally {
      setIsSavingCode(false);
    }
  };

  const handleRedeemCode = async (e: React.FormEvent) => {
    e.preventDefault();
    const normalized = redeemInput.trim().toUpperCase();
    if (!VALID_CODE_REGEX.test(normalized)) {
      onToast('Enter a valid 4–32 character code (uppercase letters, digits, hyphens).', 'error');
      return;
    }
    setIsRedeeming(true);
    try {
      const ok = await onApplyInviteCode(normalized);
      if (ok) {
        setRedeemInput('');
      }
    } finally {
      setIsRedeeming(false);
    }
  };

  const handleLogReferralSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = friendName.trim();
    if (trimmed.length < 1 || trimmed.length > 60) {
      onToast('Enter the invited friend or artist name (1–60 characters).', 'error');
      return;
    }
    setIsLoggingReferral(true);
    try {
      const ok = await onCreateReferralEntry({
        referredName: trimmed,
        source: inviteSource,
        rewardUsd: activeTier.payoutPerInvite,
      });
      if (ok) {
        setFriendName('');
      }
    } finally {
      setIsLoggingReferral(false);
    }
  };

  const formatDate = (createdAt: unknown): string => {
    if (!createdAt) return 'Just now';
    if (typeof createdAt === 'object' && createdAt !== null && 'toDate' in createdAt) {
      return (createdAt as { toDate: () => Date }).toDate().toLocaleDateString();
    }
    if (typeof createdAt === 'object' && createdAt !== null && 'seconds' in createdAt) {
      return new Date((createdAt as { seconds: number }).seconds * 1000).toLocaleDateString();
    }
    if (typeof createdAt === 'number') {
      return new Date(createdAt).toLocaleDateString();
    }
    return 'Today';
  };

  return (
    <section
      aria-label="BezzlePulse Referral Programs"
      className="space-y-6 pb-8"
    >
      {/* Top Action Header */}
      <div className="rounded-3xl bg-[#0B2523] text-white border border-emerald-500/30 p-6 sm:p-8 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2 text-xs text-emerald-300">
              <span>BezzlePulse Partner &amp; Community Growth</span>
              <span aria-hidden="true">·</span>
              <span>Active Tier: {activeTier.name}</span>
              <span aria-hidden="true">·</span>
              <span>{isSignedIn ? 'Cloud Synced' : 'Guest Mode (Sign in to sync)'}</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              Referral Programs &amp; Partner Rewards
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
              Invite friends, fans, and independent artists to BezzlePulse. Every friend who joins with your code receives a <span className="font-semibold text-amber-300">+$0.50 USD &amp; +50 XP</span> welcome bonus, while you earn tier payouts directly into your withdrawable balance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => void handleCopy(inviteUrl, 'link')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#0B2523] text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              {copiedKey === 'link' ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copiedKey === 'link' ? 'Link Copied' : 'Copy Invite Link'}</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateTab('payouts')}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs sm:text-sm font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
            >
              <Wallet className="w-4 h-4 text-emerald-300" />
              <span>Withdraw Earnings</span>
            </button>
          </div>
        </div>

        {/* KPI Metrics Strip */}
        <div className="mt-6 pt-6 border-t border-white/15 grid grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-2xl bg-[#071A18] border border-white/10 p-4">
            <p className="text-xs text-emerald-200/75">Tracked Referrals</p>
            <p className="mt-1 text-2xl font-extrabold font-mono tabular-nums text-white">
              {totalReferrals}
            </p>
            <p className="mt-1 text-xs text-emerald-300 font-mono tabular-nums">
              {rewardedCount} rewarded
            </p>
          </div>

          <div className="rounded-2xl bg-[#071A18] border border-white/10 p-4">
            <p className="text-xs text-emerald-200/75">Referral Earnings</p>
            <p className="mt-1 text-2xl font-extrabold font-mono tabular-nums text-amber-300">
              ${computedEarnings.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-emerald-200/70">USD credited</p>
          </div>

          <div className="rounded-2xl bg-[#071A18] border border-white/10 p-4">
            <p className="text-xs text-emerald-200/75">Current Rate</p>
            <p className="mt-1 text-2xl font-extrabold font-mono tabular-nums text-emerald-300">
              ${activeTier.payoutPerInvite.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-emerald-200/70">per verified invite</p>
          </div>

          <div className="rounded-2xl bg-[#071A18] border border-white/10 p-4">
            <p className="text-xs text-emerald-200/75">Withdrawable Balance</p>
            <p className="mt-1 text-2xl font-extrabold font-mono tabular-nums text-white">
              ${rewardBalanceUsd.toFixed(2)}
            </p>
            <p className="mt-1 text-xs text-emerald-200/70">{activeTier.distroBonus}</p>
          </div>
        </div>
      </div>

      {/* Personal Invite Link & Redeem Code Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Invite Link Studio */}
        <div className="lg:col-span-7 rounded-2xl bg-white border border-[#E3DAC9] p-6 space-y-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B2523]">
                Your Personal Referral Link &amp; Code
              </h2>
              <p className="text-xs sm:text-sm text-[#526562] mt-0.5">
                Share this link anywhere — new arrivals automatically receive their signup credit.
              </p>
            </div>
            {!isEditingCode && (
              <button
                type="button"
                onClick={() => {
                  setCustomCodeInput(referralCode);
                  setIsEditingCode(true);
                }}
                className="px-3 py-1.5 rounded-lg border border-[#D4CBB8] text-xs font-semibold text-[#0B2523] hover:bg-[#FAF7F0] cursor-pointer whitespace-nowrap shrink-0"
              >
                Customize Code
              </button>
            )}
          </div>

          {/* Code & URL Box */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] p-3.5">
              <div className="min-w-0">
                <p className="text-xs text-[#526562]">Active Invite Code</p>
                <p className="font-mono text-lg font-extrabold tracking-wider text-[#0B2523] tabular-nums">
                  {referralCode}
                </p>
              </div>
              <button
                type="button"
                onClick={() => void handleCopy(referralCode, 'code')}
                className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                {copiedKey === 'code' ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedKey === 'code' ? 'Copied' : 'Copy Code'}</span>
              </button>
            </div>

            {isEditingCode && (
              <form onSubmit={handleSaveCustomCode} className="flex flex-col sm:flex-row gap-2">
                <input
                  type="text"
                  value={customCodeInput}
                  onChange={(e) => setCustomCodeInput(e.target.value.toUpperCase())}
                  placeholder="E.G. YARD-KING-7"
                  maxLength={32}
                  className="flex-1 px-3.5 py-2 rounded-xl border border-[#D4CBB8] bg-white text-sm font-mono uppercase text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                />
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="submit"
                    disabled={isSavingCode}
                    className="px-4 py-2 rounded-xl bg-[#0F766E] hover:bg-[#0B2523] text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 disabled:opacity-60"
                  >
                    {isSavingCode ? 'Saving...' : 'Save Code'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsEditingCode(false)}
                    className="px-3 py-2 rounded-xl border border-[#D4CBB8] text-xs font-semibold text-[#526562] hover:text-[#0B2523] cursor-pointer whitespace-nowrap shrink-0"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            )}

            <div className="flex flex-col sm:flex-row sm:items-center gap-2 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] p-3">
              <div className="flex items-center gap-2 min-w-0 flex-1">
                <Link2 className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span className="text-xs font-mono text-[#2C423F] truncate">{inviteUrl}</span>
              </div>
              <button
                type="button"
                onClick={() => void handleCopy(inviteUrl, 'link')}
                className="px-3 py-1.5 rounded-lg bg-white border border-[#D4CBB8] hover:border-[#0B2523] text-xs font-semibold text-[#0B2523] cursor-pointer whitespace-nowrap shrink-0"
              >
                Copy URL
              </button>
            </div>
          </div>

          {/* 1-Click Share Channels */}
          <div className="space-y-2">
            <p className="text-xs font-semibold text-[#526562]">Quick Share Channels</p>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => void handleSocialShare('whatsapp')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#16A34A] hover:bg-[#15803D] text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => void handleSocialShare('twitter')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2523] hover:bg-slate-800 text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>Post on X</span>
              </button>
              <button
                type="button"
                onClick={() => void handleSocialShare('telegram')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-xs font-bold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <ArrowUpRight className="w-3.5 h-3.5" />
                <span>Telegram</span>
              </button>
              <button
                type="button"
                onClick={() => void handleSocialShare('native')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl border border-[#D4CBB8] bg-[#FAF7F0] hover:bg-[#EFE8DA] text-[#0B2523] text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0 transition-colors"
              >
                <Share2 className="w-3.5 h-3.5" />
                <span>Device Share</span>
              </button>
            </div>
          </div>
        </div>

        {/* Apply / Redeem Friend Invite Code */}
        <div className="lg:col-span-5 rounded-2xl bg-white border border-[#E3DAC9] p-6 flex flex-col justify-between gap-5 shadow-sm">
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-xs text-[#0F766E] font-semibold">
              <Gift className="w-4 h-4 shrink-0" />
              <span>Welcome Bonus Credit</span>
            </div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B2523]">
              Have a Friend&apos;s Referral Code?
            </h2>
            <p className="text-xs sm:text-sm text-[#526562] leading-relaxed">
              Apply a valid invite code once to unlock your <span className="font-semibold text-[#0B2523]">+$0.50 USD &amp; +50 XP</span> newcomer bonus immediately.
            </p>
          </div>

          {referredByCode && hasRedeemedInvite ? (
            <div className="rounded-xl bg-emerald-50 border border-emerald-200 p-4 space-y-1">
              <div className="flex items-center gap-2 text-emerald-800 text-sm font-bold">
                <ShieldCheck className="w-4 h-4 shrink-0" />
                <span>Invite Code Applied</span>
              </div>
              <p className="text-xs text-emerald-900">
                Credited under referrer <span className="font-mono font-bold">{referredByCode}</span> (+$0.50 USD &amp; +50 XP added).
              </p>
            </div>
          ) : (
            <form onSubmit={handleRedeemCode} className="space-y-3">
              <input
                type="text"
                value={redeemInput}
                onChange={(e) => setRedeemInput(e.target.value.toUpperCase())}
                placeholder="Enter invite code (e.g. BEZZLEPULSE)"
                maxLength={32}
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CBB8] bg-[#FAF7F0] text-sm font-mono uppercase text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
              <button
                type="submit"
                disabled={isRedeeming}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0F766E] hover:bg-[#0B2523] text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors disabled:opacity-60"
              >
                {isRedeeming ? 'Applying Code...' : 'Claim +$0.50 USD Welcome Bonus'}
              </button>
            </form>
          )}

          {!isSignedIn && (
            <div className="pt-3 border-t border-[#E3DAC9] flex items-center justify-between gap-3">
              <span className="text-xs text-[#526562]">
                Sign in with Google to save referrals across devices.
              </span>
              <button
                type="button"
                onClick={onOpenConnect}
                className="px-3.5 py-1.5 rounded-lg bg-[#0B2523] text-white text-xs font-semibold cursor-pointer whitespace-nowrap shrink-0"
              >
                Sign In
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Four Active Referral Programs */}
      <div className="space-y-3">
        <div>
          <h2 className="font-display text-xl sm:text-2xl font-bold text-[#0B2523]">
            Active Referral Programs
          </h2>
          <p className="text-xs sm:text-sm text-[#526562]">
            Choose any track below — every program generates a persistent link wired straight into your payout balance and partner rewards.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <article className="rounded-2xl bg-white border border-[#E3DAC9] p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#526562]">
                <span>01. Explorer Network</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-[#0F766E]">Up to $1.25 / user</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B2523] flex items-center gap-2">
                <Users className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>Community Explorer Invites</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#526562] leading-relaxed">
                Bring fans to Live Feeds, OG Radio, and Social Video Calls. Verified signups credit your USD balance and raise your tier multiplier automatically.
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => void handleSocialShare('whatsapp')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
              >
                Share Explorer Link
              </button>
              <button
                type="button"
                onClick={() => void handleCopy(inviteUrl, 'prog-explorer')}
                className="w-full py-2 px-3 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE8DA] border border-[#E3DAC9] text-[#0B2523] text-[11px] font-semibold cursor-pointer whitespace-nowrap transition-colors"
              >
                {copiedKey === 'prog-explorer' ? 'Explorer Link Copied' : 'Copy Explorer Invite URL'}
              </button>
            </div>
          </article>

          <article className="rounded-2xl bg-white border border-[#E3DAC9] p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#526562]">
                <span>02. Music Distribution</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-[#D97706]">5% Partner Pool</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B2523] flex items-center gap-2">
                <Music2 className="w-4 h-4 text-[#D97706] shrink-0" />
                <span>Artist 90/10 &amp; 85/15 Affiliate</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#526562] leading-relaxed">
                Refer independent musicians and producers to distribute with BezzlePulse across 14+ global platforms. Artists keep 85%–95% of royalties.
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onNavigateTab('distribution')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE8DA] border border-[#D4CBB8] text-[#0B2523] text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
              >
                Open Distribution Hub
              </button>
              <button
                type="button"
                onClick={() => void handleCopy(distroInviteUrl, 'prog-distro')}
                className="w-full py-2 px-3 rounded-xl bg-amber-50 hover:bg-amber-100 border border-amber-200 text-amber-950 text-[11px] font-semibold cursor-pointer whitespace-nowrap transition-colors"
              >
                {copiedKey === 'prog-distro' ? 'Distro Link Copied' : 'Copy 90/10 Artist Invite URL'}
              </button>
            </div>
          </article>

          <article className="rounded-2xl bg-white border border-[#E3DAC9] p-5 flex flex-col justify-between gap-4 shadow-sm">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-[#526562]">
                <span>03. Travel &amp; Culture</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono font-semibold text-[#0F766E]">VIP Perks</span>
              </div>
              <h3 className="font-display text-lg font-bold text-[#0B2523] flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-[#0F766E] shrink-0" />
                <span>Shuttles &amp; Event Promoters</span>
              </h3>
              <p className="text-xs sm:text-sm text-[#526562] leading-relaxed">
                Share festival corridors, airport shuttles, and DJ Fresh Air showcases with diaspora travelers using your persistent affiliate tag.
              </p>
            </div>
            <div className="space-y-2">
              <button
                type="button"
                onClick={() => onNavigateTab('shuttles')}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE8DA] border border-[#D4CBB8] text-[#0B2523] text-xs font-bold cursor-pointer whitespace-nowrap transition-colors"
              >
                Explore Island Shuttles
              </button>
              <button
                type="button"
                onClick={() => void handleCopy(shuttlesInviteUrl, 'prog-shuttles')}
                className="w-full py-2 px-3 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE8DA] border border-[#E3DAC9] text-[#0B2523] text-[11px] font-semibold cursor-pointer whitespace-nowrap transition-colors"
              >
                {copiedKey === 'prog-shuttles' ? 'Shuttle Link Copied' : 'Copy Shuttles Affiliate URL'}
              </button>
            </div>
          </article>

          <article className="rounded-2xl bg-[#041815] text-white border border-amber-400/50 p-5 flex flex-col justify-between gap-4 shadow-md">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2 text-xs text-amber-300">
                <span>04. Pinned Partner</span>
                <span className="font-mono font-bold text-emerald-300">ST-PLGRPB-JOX2</span>
              </div>
              <div className="flex items-center gap-3">
                <img
                  src="/assets/aistudio/IMG-20261212-WA0006_1__13625853.jpg"
                  alt="Smart Tracker V8 Shield Emblem"
                  referrerPolicy="no-referrer"
                  className="w-11 h-11 rounded-xl object-cover border border-emerald-400/40 shrink-0 bg-black"
                />
                <h3 className="font-display text-lg font-bold text-white leading-tight">
                  Smart Tracker V8 Partner
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-emerald-100/80 leading-relaxed">
                Track live markets, signals, funding &amp; GPS fleet security through Smart Tracker V8 using the pinned partner tag.
              </p>
            </div>
            <div className="space-y-2">
              <a
                href={smartTrackerPartnerUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 hover:brightness-110 text-[#041815] text-xs font-black whitespace-nowrap transition-all flex items-center justify-center gap-1.5"
              >
                <span>Open Smart Tracker V8</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button
                type="button"
                onClick={() => void handleCopy(smartTrackerPartnerUrl, 'prog-st-v8')}
                className="w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-emerald-200 text-[11px] font-semibold cursor-pointer whitespace-nowrap transition-colors"
              >
                {copiedKey === 'prog-st-v8' ? 'Tracker Link Copied' : 'Copy Tracker Partner URL'}
              </button>
            </div>
          </article>
        </div>
      </div>

      {/* Tier Milestone Progress & Comparison Table */}
      <div className="rounded-2xl bg-white border border-[#E3DAC9] p-6 space-y-5 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B2523]">
              Promoter Tiers &amp; Milestone Progress
            </h2>
            <p className="text-xs sm:text-sm text-[#526562]">
              {totalReferrals >= 15
                ? 'Top Yard Kings Ambassador tier unlocked — earning $1.25 USD per verified invite.'
                : `${totalReferrals} of ${nextTierTarget} referrals toward ${totalReferrals < 5 ? 'Silver Selector' : 'Yard Kings Ambassador'}`}
            </p>
          </div>
          <span className="font-mono text-sm font-bold tabular-nums text-[#0F766E]">
            {progressPct}% complete
          </span>
        </div>

        <div className="w-full h-2.5 rounded-full bg-[#EFE8DA] overflow-hidden">
          <div
            className="h-full bg-gradient-to-r from-[#0F766E] to-[#F59E0B] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-[#E3DAC9] text-[#526562]">
                <th className="py-2.5 pr-4 font-semibold">Tier</th>
                <th className="py-2.5 pr-4 font-semibold">Qualification</th>
                <th className="py-2.5 pr-4 font-semibold text-right">Invite Payout</th>
                <th className="py-2.5 pr-4 font-semibold">Distribution Share</th>
                <th className="py-2.5 font-semibold text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F0E9DA]">
              {TIERS.map((tier) => {
                const isCurrent = activeTier.id === tier.id;
                const unlocked = totalReferrals >= tier.minRefs;
                return (
                  <tr
                    key={tier.id}
                    className={isCurrent ? 'bg-emerald-50/60' : 'hover:bg-[#FAF7F0]'}
                  >
                    <td className="py-3 pr-4">
                      <p className="font-bold text-[#0B2523]">{tier.name}</p>
                      <p className="text-xs text-[#526562]">{tier.audience}</p>
                    </td>
                    <td className="py-3 pr-4 font-mono tabular-nums text-[#2C423F]">
                      {tier.maxRefs === Infinity
                        ? `${tier.minRefs}+ referrals`
                        : `${tier.minRefs}–${tier.maxRefs} referrals`}
                    </td>
                    <td className="py-3 pr-4 font-mono font-bold tabular-nums text-right text-[#0B2523]">
                      ${tier.payoutPerInvite.toFixed(2)}
                    </td>
                    <td className="py-3 pr-4 text-[#2C423F]">{tier.distroBonus}</td>
                    <td className="py-3 text-right font-semibold">
                      <span
                        className={
                          isCurrent
                            ? 'text-[#0F766E]'
                            : unlocked
                              ? 'text-emerald-700'
                              : 'text-[#6A7D7A]'
                        }
                      >
                        {isCurrent ? 'Active Tier' : unlocked ? 'Unlocked' : 'Locked'}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Record Referral & Live Attribution Ledger */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Record Invite Form */}
        <div className="lg:col-span-4 rounded-2xl bg-white border border-[#E3DAC9] p-6 space-y-4 shadow-sm">
          <div className="space-y-1">
            <h2 className="font-display text-lg font-bold text-[#0B2523] flex items-center gap-2">
              <UserPlus className="w-4 h-4 text-[#0F766E]" />
              <span>Log Invited Friend or Artist</span>
            </h2>
            <p className="text-xs text-[#526562]">
              Track people you directly invited via WhatsApp, X, or in-person. Verified accounts sync straight to Cloud Ledger.
            </p>
          </div>

          <form onSubmit={handleLogReferralSubmit} className="space-y-3.5">
            <div>
              <label className="block text-xs font-semibold text-[#2C423F] mb-1">
                Friend or Artist Name
              </label>
              <input
                type="text"
                value={friendName}
                onChange={(e) => setFriendName(e.target.value)}
                placeholder="e.g. Andre Reid"
                maxLength={60}
                required
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CBB8] bg-[#FAF7F0] text-sm text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#2C423F] mb-1">
                Invite Channel
              </label>
              <select
                value={inviteSource}
                onChange={(e) =>
                  setInviteSource(e.target.value as 'direct' | 'whatsapp' | 'twitter' | 'link')
                }
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#D4CBB8] bg-[#FAF7F0] text-sm text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              >
                <option value="whatsapp">WhatsApp</option>
                <option value="twitter">X / Twitter</option>
                <option value="link">Direct Invite Link</option>
                <option value="direct">In-Person / Direct</option>
              </select>
            </div>

            <div className="rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] p-3 flex items-center justify-between text-xs">
              <span className="text-[#526562]">Estimated Referral Credit</span>
              <span className="font-mono font-bold tabular-nums text-[#0F766E]">
                +${activeTier.payoutPerInvite.toFixed(2)} USD
              </span>
            </div>

            <button
              type="submit"
              disabled={isLoggingReferral}
              className="w-full py-2.5 px-4 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-bold cursor-pointer whitespace-nowrap transition-colors disabled:opacity-60"
            >
              {isLoggingReferral ? 'Recording...' : 'Record Referral Entry'}
            </button>
          </form>
        </div>

        {/* Referral Activity Ledger */}
        <div className="lg:col-span-8 rounded-2xl bg-white border border-[#E3DAC9] p-6 space-y-4 shadow-sm">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-lg font-bold text-[#0B2523]">
                Referral Activity Ledger
              </h2>
              <p className="text-xs text-[#526562]">
                Filter and track referral signups, channel sources, and payout statuses.
              </p>
            </div>

            {/* Segmented Filter */}
            <div className="flex items-center gap-1 p-1 bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl overflow-x-auto">
              {(['all', 'Joined', 'Explored', 'Rewarded'] as const).map((status) => (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-lg whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    statusFilter === status
                      ? 'bg-[#0B2523] text-white'
                      : 'text-[#526562] hover:text-[#0B2523]'
                  }`}
                >
                  {status === 'all' ? 'All' : status}
                </button>
              ))}
            </div>
          </div>

          <div className="relative">
            <Search className="w-4 h-4 text-[#6A7D7A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search referred friend, code, or source..."
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-[#E3DAC9] bg-[#FAF7F0] text-xs sm:text-sm text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
            />
          </div>

          {isLoadingReferrals ? (
            <div className="space-y-2.5 py-2">
              {[1, 2, 3].map((row) => (
                <div
                  key={row}
                  className="h-10 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] animate-pulse"
                />
              ))}
            </div>
          ) : filteredReferrals.length === 0 ? (
            <div className="rounded-xl border border-dashed border-[#D4CBB8] bg-[#FAF7F0] p-8 text-center space-y-3">
              <p className="text-sm font-semibold text-[#0B2523]">
                {referrals.length === 0
                  ? 'No referrals tracked yet'
                  : 'No matching referrals found'}
              </p>
              <p className="text-xs text-[#526562] max-w-md mx-auto">
                Share your invite link via WhatsApp or log a friend you already invited to see your reward history here.
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                <button
                  type="button"
                  onClick={() => void handleSocialShare('whatsapp')}
                  className="px-4 py-2 rounded-xl bg-[#0F766E] text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  Invite on WhatsApp
                </button>
              </div>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-[#E3DAC9] text-[#526562]">
                    <th className="py-2.5 pr-3 font-semibold">Referred Member</th>
                    <th className="py-2.5 pr-3 font-semibold">Source</th>
                    <th className="py-2.5 pr-3 font-semibold">Date</th>
                    <th className="py-2.5 pr-3 font-semibold">Status</th>
                    <th className="py-2.5 pr-3 font-semibold text-right">Reward</th>
                    <th className="py-2.5 font-semibold text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F0E9DA]">
                  {filteredReferrals.map((entry) => (
                    <tr key={entry.id} className="hover:bg-[#FAF7F0]">
                      <td className="py-2.5 pr-3">
                        <p className="font-semibold text-[#0B2523]">{entry.referredName}</p>
                        <p className="text-xs font-mono text-[#6A7D7A]">{entry.referrerCode}</p>
                      </td>
                      <td className="py-2.5 pr-3 capitalize text-[#2C423F]">{entry.source}</td>
                      <td className="py-2.5 pr-3 font-mono tabular-nums text-xs text-[#526562]">
                        {formatDate(entry.createdAt)}
                      </td>
                      <td className="py-2.5 pr-3 font-semibold">
                        <span
                          className={
                            entry.status === 'Rewarded'
                              ? 'text-[#16A34A]'
                              : entry.status === 'Explored'
                                ? 'text-[#D97706]'
                                : 'text-[#0F766E]'
                          }
                        >
                          {entry.status}
                        </span>
                      </td>
                      <td className="py-2.5 pr-3 font-mono font-bold tabular-nums text-right text-[#0B2523]">
                        ${Number(entry.rewardUsd || 0).toFixed(2)}
                      </td>
                      <td className="py-2.5 text-right">
                        {entry.status !== 'Rewarded' ? (
                          <button
                            type="button"
                            onClick={() =>
                              void onAdvanceReferralStatus(
                                entry.id,
                                entry.status === 'Joined' ? 'Explored' : 'Rewarded',
                                entry.status === 'Joined'
                                  ? Number(entry.rewardUsd || activeTier.payoutPerInvite)
                                  : Math.max(
                                      Number(entry.rewardUsd || 0),
                                      activeTier.payoutPerInvite,
                                    ),
                              )
                            }
                            className="px-2.5 py-1 rounded-lg bg-[#FAF7F0] hover:bg-[#0B2523] hover:text-white border border-[#D4CBB8] text-xs font-semibold text-[#0B2523] cursor-pointer whitespace-nowrap transition-colors"
                          >
                            {entry.status === 'Joined' ? 'Mark Explored' : 'Mark Rewarded'}
                          </button>
                        ) : (
                          <span className="text-xs text-[#6A7D7A]">Credited</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
