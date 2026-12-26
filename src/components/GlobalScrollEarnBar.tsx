import { Bell, Coins, Flame, Gift, Sparkles, Volume2, VolumeX, Wallet, Zap } from 'lucide-react';
import type { NavTab, WalletConnection } from '../types';
import { formatShortAddress } from '../utils/web3';

interface GlobalScrollEarnBarProps {
  bpPoints: number;
  rewardBalanceUsd: number;
  scrollProgressPct: number;
  recentScrollBonusAt: number;
  wallet: WalletConnection | null;
  unreadNotificationsCount?: number;
  onClaimScrollBp: () => void;
  onOpenWallet: () => void;
  onOpenPayouts: () => void;
  onJumpToScrollHero: () => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenAdPopup?: () => void;
  onOpenNotifications?: () => void;
  scrollSoundEnabled?: boolean;
  onToggleScrollSound?: () => void;
}

export function GlobalScrollEarnBar({
  bpPoints,
  rewardBalanceUsd,
  scrollProgressPct,
  recentScrollBonusAt,
  wallet,
  unreadNotificationsCount = 0,
  onClaimScrollBp,
  onOpenWallet,
  onOpenPayouts,
  onJumpToScrollHero,
  onSelectTab,
  onOpenAdPopup,
  onOpenNotifications,
  scrollSoundEnabled = false,
  onToggleScrollSound,
}: GlobalScrollEarnBarProps) {
  const justEarned = Date.now() - recentScrollBonusAt < 3000;

  return (
    <section
      aria-label="Holiday Special Scroll and Earn Global Tracker"
      className="relative z-20 bg-gradient-to-r from-[#3a090d] via-[#0d2b1b] to-[#071a10] border-b-2 border-[#f5c542]/80 text-white shadow-[0_8px_28px_-10px_rgba(245,197,66,0.45)]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2.5">
        {/* Left: Holiday Special B-Coin Scroll & Earn Status + Live Scroll Meter */}
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <button
            type="button"
            onClick={onJumpToScrollHero}
            className="inline-flex items-center gap-2 shrink-0 cursor-pointer group"
            title="Jump to BezzlePulse Holiday Scroll & Earn Hero"
          >
            <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#f5c542] to-[#fde047] border-2 border-black text-black font-black text-sm flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform">
              B
            </span>
            <span className="text-left leading-tight">
              <span className="block text-xs sm:text-sm font-black text-[#f5c542] whitespace-nowrap">
                Holiday 2X Scroll &amp; Earn
              </span>
              <span className="block text-[10px] font-semibold text-emerald-200/95 whitespace-nowrap">
                Scroll any page = +20 BP &amp; +$0.02
              </span>
            </span>
          </button>

          {/* Live Scroll Progress Bar */}
          <div className="hidden sm:flex flex-col gap-1 flex-1 max-w-[240px] min-w-[130px]">
            <div className="flex items-center justify-between text-[10px] font-mono-num">
              <span className="text-emerald-200 font-semibold">
                {justEarned ? 'Holiday +20 BP Credited!' : '2X Scroll Meter'}
              </span>
              <span className="text-[#f5c542] font-bold">{Math.round(scrollProgressPct)}%</span>
            </div>
            <div className="h-2 rounded-full bg-black/55 border border-white/15 overflow-hidden">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#ef4444] via-[#f5c542] to-[#1db954] transition-[width] duration-150"
                style={{ width: `${Math.max(4, Math.min(100, scrollProgressPct))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Center/Right: Live Balance, Holiday Claim, Pop-Up, Alerts & Quick Hubs */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={onOpenPayouts}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/45 hover:bg-black/65 border border-[#f5c542]/45 text-xs font-mono-num transition-colors cursor-pointer whitespace-nowrap"
            title="View BP Points & Withdraw USD Payouts"
          >
            <Coins className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
            <span className="font-black text-white">{Number(bpPoints || 0).toLocaleString()} BP</span>
            <span className="text-white/40">·</span>
            <span className="font-bold text-[#1db954]">${rewardBalanceUsd.toFixed(2)}</span>
          </button>

          <button
            type="button"
            onClick={onClaimScrollBp}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1db954] hover:brightness-110 text-white text-xs font-black shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5 fill-white shrink-0" />
            Claim +20 BP
          </button>

          {onToggleScrollSound && (
            <button
              type="button"
              onClick={onToggleScrollSound}
              aria-pressed={scrollSoundEnabled}
              title={
                scrollSoundEnabled
                  ? 'Scroll chime is ON — click to mute sound while scrolling'
                  : 'Scroll chime is OFF — click to enable sound while scrolling'
              }
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl border text-xs font-bold transition-all cursor-pointer whitespace-nowrap ${
                scrollSoundEnabled
                  ? 'bg-emerald-500/25 hover:bg-emerald-500/35 border-emerald-400/70 text-emerald-100'
                  : 'bg-white/10 hover:bg-white/20 border-white/20 text-white/80'
              }`}
            >
              {scrollSoundEnabled ? (
                <Volume2 className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
              ) : (
                <VolumeX className="w-3.5 h-3.5 text-white/65 shrink-0" />
              )}
              <span>{scrollSoundEnabled ? 'Sound: ON' : 'Sound: OFF'}</span>
            </button>
          )}

          {onOpenAdPopup && (
            <button
              type="button"
              onClick={onOpenAdPopup}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-black shadow-sm transition-all cursor-pointer whitespace-nowrap"
              title="Open Holiday Special Pop-Up (+25 BP & +$0.03 Bonus)"
            >
              <Gift className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
              Holiday Pop-Up
            </button>
          )}

          {onOpenNotifications && (
            <button
              type="button"
              onClick={onOpenNotifications}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
              title="Open Live Notifications & Push Alerts"
            >
              <Bell className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
              <span className="hidden md:inline">Alerts</span>
              {unreadNotificationsCount > 0 && (
                <span className="font-mono-num text-[10px] font-black text-[#f5c542]">
                  ({unreadNotificationsCount})
                </span>
              )}
            </button>
          )}

          <button
            type="button"
            onClick={onOpenWallet}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#f5c542] hover:brightness-105 text-[#071a10] text-xs font-black shadow-sm transition-all cursor-pointer whitespace-nowrap"
          >
            <Wallet className="w-3.5 h-3.5 shrink-0" />
            {wallet ? formatShortAddress(wallet.address) : 'Connect Wallet'}
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectTab('freshair');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-white cursor-pointer whitespace-nowrap"
          >
            <Flame className="w-3.5 h-3.5 text-[#f5c542]" />
            Fresh Air
          </button>

          <button
            type="button"
            onClick={() => {
              onSelectTab('payouts');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hidden xl:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-bold text-emerald-200 cursor-pointer whitespace-nowrap"
          >
            <Sparkles className="w-3.5 h-3.5 text-[#f5c542]" />
            Cash Out
          </button>
        </div>
      </div>
    </section>
  );
}
