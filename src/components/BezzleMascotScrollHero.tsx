import { useState } from 'react';
import { Flame, Music2, Share2, Star, Wallet, Zap } from 'lucide-react';
import type { NavTab, WalletConnection } from '../types';
import { formatShortAddress } from '../utils/web3';

interface BezzleMascotScrollHeroProps {
  wallet: WalletConnection | null;
  bpPoints: number;
  activeIsrc: string;
  onConnectWallet: () => void;
  onClaimScrollBp: () => void;
  onShareToBezzlePulse: () => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenIsrc: () => void;
  onJumpToSpotlight: () => void;
}

const RAINING_COINS = [
  { left: '6%', delay: '0s', duration: '4.8s', label: 'B' },
  { left: '16%', delay: '1.1s', duration: '5.4s', label: '$' },
  { left: '27%', delay: '0.4s', duration: '4.4s', label: 'B' },
  { left: '42%', delay: '1.8s', duration: '5.2s', label: '$' },
  { left: '58%', delay: '0.7s', duration: '4.6s', label: 'B' },
  { left: '72%', delay: '1.4s', duration: '5.0s', label: '$' },
  { left: '84%', delay: '0.2s', duration: '4.5s', label: 'B' },
  { left: '92%', delay: '2.1s', duration: '5.3s', label: '$' },
];

export function BezzleMascotScrollHero({
  wallet,
  bpPoints,
  activeIsrc,
  onConnectWallet,
  onClaimScrollBp,
  onShareToBezzlePulse,
  onSelectTab,
  onOpenIsrc,
  onJumpToSpotlight,
}: BezzleMascotScrollHeroProps) {
  const [recentClaimBurst, setRecentClaimBurst] = useState(false);

  const handleClaimClick = () => {
    onClaimScrollBp();
    setRecentClaimBurst(true);
    window.setTimeout(() => setRecentClaimBurst(false), 900);
  };

  return (
    <div className="relative overflow-hidden rounded-3xl border-2 border-[#f5c542]/80 bg-gradient-to-b from-[#071a10] via-[#0a1f14] to-[#081b11] p-5 sm:p-7 text-white shadow-[0_20px_54px_-20px_rgba(245,197,66,0.35)]">
      {/* Raining Gold Coins Backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        {RAINING_COINS.map((coin, idx) => (
          <div
            key={idx}
            style={{
              left: coin.left,
              animationDelay: coin.delay,
              animationDuration: coin.duration,
            }}
            className="bp-falling-coin absolute -top-10 w-7 h-7 rounded-full bg-[#f5c542] border-[3px] border-[#b8860b] flex items-center justify-center font-black text-black text-xs shadow-md opacity-80"
          >
            {coin.label}
          </div>
        ))}
      </div>

      {/* Hero Heading & B Mascot sitting on BP Gold */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        <div className="lg:col-span-6 text-center lg:text-left space-y-4">
          <div className="space-y-2">
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight leading-[1.06] text-white text-balance">
              BezzlePulse Pays You{' '}
              <span className="text-[#f5c542]">To Scroll.</span>{' '}
              <span className="block sm:inline">Why Wait?</span>
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/85 font-medium">
              #BezzlePulse · #GetPaid · #CreatorsFirst · #EarlyAccess · #FreshAir
            </p>
          </div>

          {/* B Mascot Sitting on BP Gold Pile */}
          <div className="flex flex-col items-center lg:items-start pt-1">
            <div className="flex flex-col items-center">
              <div
                aria-label="BezzlePulse B Mascot"
                className="relative w-[176px] h-[190px] mx-auto select-none"
              >
                {/* Raised Arms */}
                <div className="absolute w-10 h-3.5 bg-white border-[3px] border-black rounded-full top-[104px] -left-1.5 -rotate-20 shadow-sm" />
                <div className="absolute w-10 h-3.5 bg-white border-[3px] border-black rounded-full top-[104px] -right-1.5 rotate-20 shadow-sm" />

                {/* Gold Face with Bold B, Eyes & Smile */}
                <div className="relative w-[140px] h-[140px] bg-[#f5c542] rounded-full mx-auto border-[5px] border-black flex items-center justify-center overflow-hidden shadow-[0_8px_24px_rgba(245,197,66,0.35)]">
                  <span className="font-black text-[84px] leading-none text-black z-10 translate-y-0.5">
                    B
                  </span>
                  <span className="absolute w-[20px] h-[25px] bg-black rounded-full top-[38px] left-[25px] z-20">
                    <span className="absolute w-[6px] h-[6px] bg-white rounded-full top-[4px] left-[4px]" />
                  </span>
                  <span className="absolute w-[20px] h-[25px] bg-black rounded-full top-[38px] right-[25px] z-20">
                    <span className="absolute w-[6px] h-[6px] bg-white rounded-full top-[4px] left-[4px]" />
                  </span>
                  <span className="absolute w-[64px] h-[24px] border-b-[5px] border-black rounded-b-full bottom-[24px] left-1/2 -translate-x-1/2 z-20" />
                </div>

                {/* Legs & Gold Shoes */}
                <div className="absolute w-4 h-9 bg-black bottom-1 left-[54px] rounded-lg" />
                <div className="absolute w-4 h-9 bg-black bottom-1 right-[54px] rounded-lg" />
                <div className="absolute w-8 h-4 bg-[#f5c542] border-[3px] border-black rounded-full bottom-0 left-[44px]" />
                <div className="absolute w-8 h-4 bg-[#f5c542] border-[3px] border-black rounded-full bottom-0 right-[44px]" />
              </div>

              {/* BP Gold Pile */}
              <div
                aria-hidden="true"
                className="w-[240px] h-[60px] -mt-4 rounded-t-[50%] rounded-b-[20px] border-4 border-[#b8860b] shadow-[0_8px_24px_rgba(245,197,66,0.4)]"
                style={{
                  background:
                    'radial-gradient(circle at 50% 0%, #ffe27a, #f5c542 42%, #b8860b)',
                }}
              />
              <p className="mt-2 text-xs font-bold text-[#f5c542]">
                Sitting on BP Gold · Scroll = Earn · Post = Earn
              </p>
            </div>
          </div>
        </div>

        {/* Right: BEZZLEPULSE CORE · WEB3 Interactive Earn Box + 3 Highlight Cards */}
        <div className="lg:col-span-6 space-y-3.5">
          <div className="rounded-2xl border-2 border-[#f5c542] bg-[#0f2e1d]/95 p-4 sm:p-5 space-y-3.5 shadow-xl">
            <div className="flex flex-wrap items-start justify-between gap-2">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-[#f5c542] tracking-tight">
                  BEZZLEPULSE CORE · WEB3
                </h3>
                <p className="text-xs text-white/85">
                  Scroll Rewards · Wallet Sync · ISRC Royalties
                </p>
              </div>
              {recentClaimBurst && (
                <span className="text-xs font-black text-[#1db954] bg-emerald-950/90 border border-emerald-400/50 px-2.5 py-1 rounded-lg">
                  +10 BP Claimed!
                </span>
              )}
            </div>

            <div className="space-y-1 text-xs font-mono-num bg-black/30 border border-white/10 rounded-xl p-3">
              <p className={wallet ? 'text-[#1db954] font-bold' : 'text-white/80'}>
                Wallet:{' '}
                {wallet ? `${formatShortAddress(wallet.address)} Connected` : 'Not Connected'}
              </p>
              <p className="text-amber-200">
                BP Points:{' '}
                <strong className="text-white text-sm">
                  {Number(bpPoints || 0).toLocaleString()}
                </strong>{' '}
                · ISRC: <strong className="text-[#f5c542]">{activeIsrc}</strong>
              </p>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={onConnectWallet}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#f5c542] text-[#0a1f14] text-sm font-black hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shadow-sm"
              >
                <Wallet className="w-4 h-4 shrink-0" />
                {wallet ? 'Manage Connected Wallet' : 'Connect Wallet'}
              </button>

              <button
                type="button"
                onClick={handleClaimClick}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#1db954] text-white text-sm font-black hover:brightness-105 active:scale-[0.99] transition-all cursor-pointer whitespace-nowrap shadow-sm"
              >
                <Zap className="w-4 h-4 fill-white shrink-0" />
                Scroll +10 BP · Claim Now
              </button>

              <button
                type="button"
                onClick={onShareToBezzlePulse}
                className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#1a3a28] text-[#f5c542] border border-[#f5c542] text-sm font-black hover:bg-[#234d36] active:scale-[0.99] transition-colors cursor-pointer whitespace-nowrap"
              >
                <Share2 className="w-4 h-4 shrink-0" />
                Share to BezzlePulse
              </button>
            </div>
          </div>

          {/* 3 Clean Highlight Cards */}
          <div className="grid grid-cols-3 gap-2.5">
            <button
              type="button"
              onClick={() => {
                onSelectTab('freshair');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="rounded-2xl bg-white text-[#0a1f14] p-3 text-center hover:bg-amber-50 transition-colors cursor-pointer shadow-sm flex flex-col items-center justify-center gap-0.5 min-h-[72px]"
            >
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-black whitespace-nowrap">
                <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                Fresh Air
              </span>
              <span className="text-[11px] font-semibold text-neutral-600">Watch = Earn</span>
            </button>

            <button
              type="button"
              onClick={onOpenIsrc}
              className="rounded-2xl bg-white text-[#0a1f14] p-3 text-center hover:bg-emerald-50 transition-colors cursor-pointer shadow-sm flex flex-col items-center justify-center gap-0.5 min-h-[72px]"
            >
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-black whitespace-nowrap">
                <Music2 className="w-3.5 h-3.5 text-[#1db954] shrink-0" />
                ISRC
              </span>
              <span className="text-[11px] font-semibold text-neutral-600">Royalty ON</span>
            </button>

            <button
              type="button"
              onClick={onJumpToSpotlight}
              className="rounded-2xl bg-white text-[#0a1f14] p-3 text-center hover:bg-amber-50 transition-colors cursor-pointer shadow-sm flex flex-col items-center justify-center gap-0.5 min-h-[72px]"
            >
              <span className="inline-flex items-center gap-1 text-xs sm:text-sm font-black whitespace-nowrap">
                <Star className="w-3.5 h-3.5 text-[#f5c542] fill-[#f5c542] shrink-0" />
                Spotlight
              </span>
              <span className="text-[11px] font-semibold text-neutral-600">Creators First</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
