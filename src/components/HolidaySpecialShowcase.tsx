import {
  ArrowRight,
  Bell,
  BellRing,
  Coins,
  Flame,
  Gift,
  Radio,
  Sparkles,
  Wallet,
  Zap,
} from 'lucide-react';
import type { NavTab, WalletConnection } from '../types';
import { formatShortAddress } from '../utils/web3';

interface HolidaySpecialShowcaseProps {
  variant: 'full' | 'strip';
  bpPoints: number;
  rewardBalanceUsd: number;
  scrollProgressPct: number;
  unreadNotificationsCount: number;
  browserPermission: NotificationPermission | 'unsupported';
  wallet: WalletConnection | null;
  onClaimHolidayScrollBp: () => void;
  onOpenAdPopup: () => void;
  onOpenNotifications: () => void;
  onRequestBrowserAlerts: () => void;
  onOpenWallet: () => void;
  onSelectTab: (tab: NavTab) => void;
  onJumpToOgChristmas: () => void;
}

export function HolidaySpecialShowcase({
  variant,
  bpPoints,
  rewardBalanceUsd,
  scrollProgressPct,
  unreadNotificationsCount,
  browserPermission,
  wallet,
  onClaimHolidayScrollBp,
  onOpenAdPopup,
  onOpenNotifications,
  onRequestBrowserAlerts,
  onOpenWallet,
  onSelectTab,
  onJumpToOgChristmas,
}: HolidaySpecialShowcaseProps) {
  if (variant === 'strip') {
    return (
      <section
        aria-label="BezzlePulse Holiday Special 2026 Site-Wide Integration Bar"
        className="relative overflow-hidden rounded-2xl border-2 border-[#f5c542]/75 bg-gradient-to-r from-[#581014] via-[#0b2a1c] to-[#071c14] p-3.5 sm:p-4 text-white shadow-lg"
      >
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#dc2626] via-[#f5c542] to-[#1db954] text-[#071c14] flex items-center justify-center shrink-0 shadow-sm">
              <Gift className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-black text-[#f5c542] truncate">
                Holiday Special 2026 · 2X Scroll &amp; Earn · Live Alerts · Ads Pop-Up
              </p>
              <p className="text-[11px] text-emerald-100/85 truncate font-mono-num">
                Active across every tab · Balance: {Number(bpPoints || 0).toLocaleString()} BP · ${rewardBalanceUsd.toFixed(2)} USD
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onClaimHolidayScrollBp}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#1db954] hover:brightness-110 text-white text-xs font-black cursor-pointer whitespace-nowrap shadow-xs"
            >
              <Zap className="w-3.5 h-3.5 fill-white" />
              2X Scroll +20 BP
            </button>

            <button
              type="button"
              onClick={onOpenAdPopup}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-[#f5c542] hover:brightness-105 text-[#071c14] text-xs font-black cursor-pointer whitespace-nowrap shadow-xs"
            >
              <Gift className="w-3.5 h-3.5" />
              Holiday Pop-Up (+25 BP)
            </button>

            <button
              type="button"
              onClick={onOpenNotifications}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Bell className="w-3.5 h-3.5 text-[#f5c542]" />
              Alerts{unreadNotificationsCount > 0 ? ` (${unreadNotificationsCount})` : ''}
            </button>

            <button
              type="button"
              onClick={onJumpToOgChristmas}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-red-600/85 hover:bg-red-500 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              <Radio className="w-3.5 h-3.5" />
              OG Christmas
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="holiday-special-integrations-hub"
      tabIndex={0}
      aria-label="BezzlePulse Holiday Special 2026 Integrations Showcase"
      className="relative scroll-mt-24 overflow-hidden rounded-3xl border-2 border-[#f5c542]/80 bg-gradient-to-br from-[#2a090d] via-[#092418] to-[#061812] p-5 sm:p-8 text-white shadow-[0_28px_75px_-22px_rgba(220,38,38,0.42)] space-y-6 focus:outline-none focus:ring-4 focus:ring-[#f5c542]"
    >
      {/* Header Row */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/12 pb-5">
        <div className="space-y-2 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-200">
            <span className="inline-flex items-center gap-1.5 text-red-300 uppercase tracking-[0.16em]">
              <Gift className="w-4 h-4 text-[#f5c542]" />
              BezzlePulse Holiday Special 2026
            </span>
            <span aria-hidden="true">·</span>
            <span className="text-emerald-300">All Integrations Active Site-Wide</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white text-balance leading-[1.1]">
            Double Holiday Rewards Across Every Integration
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/85 leading-relaxed">
            Scroll &amp; Earn on every page, real-time Notification Alerts, the Holiday Spotlight Ad Pop-Up, OG Christmas 2026 Radio, and instant Creator &amp; Member Payouts — now boosted for the season.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAdPopup}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] text-[#071c14] text-xs sm:text-sm font-black hover:brightness-105 transition-all cursor-pointer shadow-lg whitespace-nowrap"
          >
            <Gift className="w-4 h-4" />
            Launch Holiday Pop-Up (+25 BP)
          </button>
          <button
            type="button"
            onClick={onOpenWallet}
            className="inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/18 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
          >
            <Wallet className="w-4 h-4 text-[#f5c542]" />
            {wallet ? formatShortAddress(wallet.address) : 'Connect Wallet'}
          </button>
        </div>
      </div>

      {/* Bento Grid: 4 Upgraded Holiday Integrations */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-stretch">
        {/* 01. Scroll & Earn 2X Holiday */}
        <div className="rounded-2xl bg-[#0b271a]/90 border border-[#1db954]/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono-num">
              <span className="font-bold text-[#1db954]">01. Scroll &amp; Earn</span>
              <span className="font-black text-[#f5c542]">2X Holiday</span>
            </div>
            <h3 className="text-base font-black text-white leading-snug">
              2X Auto-Scroll Rewards Everywhere
            </h3>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              Every 500px scrolled on any tab credits <strong className="text-[#f5c542]">+20 BP &amp; +$0.02 USD</strong> automatically.
            </p>
            <div className="pt-1 space-y-1 font-mono-num text-[11px]">
              <div className="flex justify-between text-emerald-200">
                <span>Live Scroll Meter</span>
                <span className="text-[#f5c542] font-bold">{Math.round(scrollProgressPct)}%</span>
              </div>
              <div className="h-2 rounded-full bg-black/55 border border-white/10 overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#1db954] via-[#4ade80] to-[#f5c542]"
                  style={{ width: `${Math.max(6, Math.min(100, scrollProgressPct))}%` }}
                />
              </div>
              <p className="text-white/80 pt-1">
                Balance: <strong className="text-white">{Number(bpPoints || 0).toLocaleString()} BP</strong> ·{' '}
                <strong className="text-[#1db954]">${rewardBalanceUsd.toFixed(2)}</strong>
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClaimHolidayScrollBp}
            className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#1db954] hover:brightness-110 text-white text-xs font-black cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5 fill-white" />
            Claim +20 BP Holiday Bonus
          </button>
        </div>

        {/* 02. Live Notifications & Push Alerts */}
        <div className="rounded-2xl bg-[#0b271a]/90 border border-white/15 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono-num">
              <span className="font-bold text-amber-300">02. Live Alerts</span>
              <span className="font-bold text-white/80">
                {unreadNotificationsCount} Unread
              </span>
            </div>
            <h3 className="text-base font-black text-white leading-snug">
              Notification Center &amp; Push Alerts
            </h3>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              Track every Holiday scroll credit, OG Radio royalty tick, and sponsored bonus drop in real time.
            </p>
            <p className="text-[11px] font-medium text-emerald-200 pt-1">
              {browserPermission === 'granted'
                ? 'Device push alerts are active.'
                : 'Tap below to inspect alerts or allow device notifications.'}
            </p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenNotifications}
              className="flex-1 min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white text-[#071c14] text-xs font-black hover:bg-amber-50 cursor-pointer"
            >
              <Bell className="w-3.5 h-3.5" />
              Open Alerts
            </button>
            {browserPermission === 'default' && (
              <button
                type="button"
                onClick={onRequestBrowserAlerts}
                className="min-h-[42px] inline-flex items-center justify-center gap-1 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer"
                title="Enable browser push notifications"
              >
                <BellRing className="w-3.5 h-3.5 text-[#f5c542]" />
                Allow
              </button>
            )}
          </div>
        </div>

        {/* 03. Holiday Spotlight Ads Pop-up */}
        <div className="rounded-2xl bg-[#1f0c11]/90 border border-red-400/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono-num">
              <span className="font-bold text-red-300">03. Holiday Ads Pop-Up</span>
              <span className="font-black text-[#f5c542]">+25 BP / Ad</span>
            </div>
            <h3 className="text-base font-black text-white leading-snug">
              5 Holiday Feature Spotlights Inside
            </h3>
            <p className="text-xs text-rose-100/85 leading-relaxed">
              Cycle through all new BezzlePulse integrations, MONEY BEE Drop 001, and AdSense 50/50 inside the pop-up to claim <strong className="text-[#f5c542]">+25 BP &amp; +$0.03</strong> each.
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAdPopup}
            className="w-full min-h-[42px] inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-[#f5c542] hover:brightness-105 text-[#071c14] text-xs font-black cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Open Holiday Ads Pop-Up
          </button>
        </div>

        {/* 04. OG Christmas 2026 & Instant Cash Out */}
        <div className="rounded-2xl bg-[#0b271a]/90 border border-white/15 p-4 sm:p-5 flex flex-col justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center justify-between text-xs font-mono-num">
              <span className="font-bold text-emerald-300">04. OG Christmas &amp; Pay</span>
              <span className="font-bold text-[#f5c542]">+$0.05 / 30s</span>
            </div>
            <h3 className="text-base font-black text-white leading-snug">
              OG Christmas 2026 &amp; Web3 Payouts
            </h3>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              Stream festive reggae/dancehall dubplates on OG Radio &amp; Fresh Air, then withdraw via USDC, PayPal, CashApp, or Lynk.
            </p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={onJumpToOgChristmas}
              className="min-h-[42px] inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black cursor-pointer"
            >
              <Radio className="w-3.5 h-3.5 shrink-0" />
              OG Xmas
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectTab('payouts');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="min-h-[42px] inline-flex items-center justify-center gap-1 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-amber-200 text-xs font-black cursor-pointer"
            >
              <Coins className="w-3.5 h-3.5 shrink-0" />
              Cash Out
              <ArrowRight className="w-3 h-3 shrink-0" />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Quick Navigation Links across all Holiday Hubs */}
      <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="text-emerald-200/85 font-medium">
          Holiday Special Links: Scroll &amp; Earn · Live Alerts · Ads Pop-Up · OG Christmas 2026
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => {
              onSelectTab('freshair');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer"
          >
            <Flame className="w-3.5 h-3.5 text-[#f5c542]" />
            DJ Fresh Air
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectTab('fashion');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer"
          >
            Money Bee Drop
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectTab('adsense');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-amber-200 font-bold cursor-pointer"
          >
            AdSense 50/50
          </button>
        </div>
      </div>
    </section>
  );
}
