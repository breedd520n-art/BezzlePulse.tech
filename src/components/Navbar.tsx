import { Flame, LayoutGrid, LogOut, MessageCircle, Pause, Play, Radio, Sparkles, Tv, Video, Waves, X } from 'lucide-react';
import type { NavTab, WalletConnection } from '../types';
import { formatShortAddress } from '../utils/web3';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  wallet: WalletConnection | null;
  isSignedIn: boolean;
  onOpenConnect: () => void;
  onSignOut?: () => void | Promise<void>;
  onJumpToOgRadio?: () => void;
  isOgRadioPlaying?: boolean;
  isFounderVerified?: boolean;
  unreadNotificationsCount?: number;
  isTopHubOpen: boolean;
  onToggleTopHub: () => void;
}

const NAV_ITEMS: { id: NavTab; label: string; alsoActiveFor?: NavTab[]; highlight?: boolean }[] = [
  { id: 'scenes', label: 'Official Feed', highlight: true },
  { id: 'marketplace', label: 'Marketplace', highlight: true },
  { id: 'spvzotrapaneur', label: '🔥 Spvzo x Trapaneur', highlight: true },
  { id: 'distribution', label: '💓 85/15 Distribution', highlight: true },
  { id: 'scrollfeed', label: '📱 Live Scroll Feed', highlight: true },
  { id: 'freshair', label: 'DJ Fresh Air', highlight: true },
  { id: 'artists', label: 'Artists' },
  { id: 'fashion', label: 'Fashion Hub', highlight: true },
  { id: 'viral', label: '🔥 Viral Videos', highlight: true },
  { id: 'news', label: '📰 News & Sports', highlight: true },
  { id: 'shorts', label: 'PulseReels' },
  { id: 'tv', label: 'TV & Videos' },
  { id: 'social', label: 'BeZzle Wave', highlight: true },
  { id: 'soundtrack', label: 'Sound System' },
  { id: 'arcade', label: 'GTA & Arcade' },
  { id: 'analytics', label: '📊 Traffic & Data', highlight: true },
  { id: 'shuttles', label: 'Shuttles' },
  { id: 'quests', label: 'VIP Passes' },
  { id: 'referrals', label: '🎁 Referrals', highlight: true },
  { id: 'payouts', label: 'Payouts', alsoActiveFor: ['adsense'] },
  { id: 'creator', label: 'Creator' },
];

export function Navbar({
  activeTab,
  onSelectTab,
  wallet,
  isSignedIn,
  onOpenConnect,
  onSignOut,
  onJumpToOgRadio,
  isOgRadioPlaying = false,
  isFounderVerified = false,
  unreadNotificationsCount = 0,
  isTopHubOpen,
  onToggleTopHub,
}: NavbarProps) {
  const ctaLabel = wallet
    ? formatShortAddress(wallet.address)
    : isSignedIn
      ? 'Connect Wallet'
      : 'Sign In & Wallet';

  const visibleItems = NAV_ITEMS.filter(
    (item) => item.id !== 'creator' || isFounderVerified,
  );

  return (
    <header className="sticky top-0 z-30 bg-gradient-to-r from-[#FAF7F0] via-[#FFFDF9] to-[#F7F2E8]/98 backdrop-blur-md border-b border-[#E3DAC9] shadow-[0_4px_24px_-8px_rgba(11,37,35,0.08)]">
      <div className="relative z-10 max-w-[1440px] mx-auto px-2.5 sm:px-6 h-16 sm:h-18 flex items-center justify-between gap-2 sm:gap-3 min-w-0">
        {/* Brand Home Button */}
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            onSelectTab('scenes');
            window.scrollTo({ top: 0, behavior: 'auto' });
          }}
          aria-label="BezzlePulse Home"
          className="group whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] rounded-xl p-1 -m-1 transition-none"
        >
          <BrandLogo size="md" subtitle="Jamaica & Diaspora Hub" />
        </button>

        {/* Instant-Response Desktop Nav — zero delay, immediate tab switch & top jump */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-1 lg:gap-1.5 min-w-0 overflow-x-auto no-scrollbar py-1"
        >
          {visibleItems.map((item) => {
            const isActive =
              activeTab === item.id ||
              Boolean(item.alsoActiveFor?.includes(activeTab));
            return (
              <div key={item.id} className="inline-flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={(e) => {
                    e.preventDefault();
                    onSelectTab(item.id);
                    window.scrollTo({ top: 0, behavior: 'auto' });
                  }}
                  className={`relative inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs lg:text-sm font-medium whitespace-nowrap shrink-0 transition-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
                    isActive
                      ? 'bg-[#0B2523] text-white font-semibold shadow-xs'
                      : item.highlight
                        ? 'bg-emerald-50 text-emerald-900 border border-emerald-300/80 hover:bg-emerald-100 font-semibold'
                        : 'text-[#425754] hover:text-[#0B2523] hover:bg-[#EFE8DA]/80'
                  }`}
                >
                  {item.id === 'tv' && (
                    <Tv className="w-3.5 h-3.5 text-amber-500 shrink-0" />
                  )}
                  {item.highlight && (
                    <span className="inline-flex items-center gap-1">
                      <span
                        className={`w-1.5 h-1.5 rounded-full ${
                          item.id === 'freshair' ? 'bg-amber-400' : 'bg-emerald-500'
                        } animate-pulse`}
                      />
                      {item.id === 'freshair' ? (
                        <Flame className="w-3.5 h-3.5 text-amber-500 fill-amber-500 shrink-0" />
                      ) : item.id === 'social' ? (
                        <Waves className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                      ) : (
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </span>
                  )}
                  {item.label}
                  {item.highlight && !isActive && item.id !== 'freshair' && item.id !== 'social' && (
                    <Video className="w-3.5 h-3.5 text-[#D97706] shrink-0 hidden xl:inline" />
                  )}
                </button>

                {/* Dedicated OG Radio Instant Play Button */}
                {item.id === 'tv' && (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      if (onJumpToOgRadio) {
                        onJumpToOgRadio();
                      } else {
                        onSelectTab('scenes');
                        window.setTimeout(() => {
                          document
                            .getElementById('og-radio-live-station')
                            ?.scrollIntoView({ behavior: 'auto', block: 'start' });
                        }, 50);
                      }
                    }}
                    title={
                      isOgRadioPlaying
                        ? 'Pause OG Radio 24/7'
                        : '1-Click Play OG Radio 24/7 (Instant Audio & Royalties)'
                    }
                    className={`relative inline-flex items-center gap-1.5 px-2.5 lg:px-3 py-2 rounded-xl text-xs lg:text-sm font-bold whitespace-nowrap shrink-0 transition-none cursor-pointer shadow-xs border ${
                      isOgRadioPlaying
                        ? 'bg-gradient-to-r from-red-600 via-rose-500 to-amber-500 text-white border-red-400 animate-pulse font-extrabold shadow-[0_0_15px_rgba(239,68,68,0.5)]'
                        : 'bg-gradient-to-r from-amber-400/25 via-yellow-300/20 to-emerald-400/20 text-[#0B2523] border-amber-400/60 hover:bg-amber-400/35'
                    }`}
                  >
                    {isOgRadioPlaying ? (
                      <Pause className="w-3.5 h-3.5 text-white shrink-0" />
                    ) : (
                      <Play className="w-3.5 h-3.5 text-amber-600 fill-amber-600 shrink-0" />
                    )}
                    <Radio
                      className={`w-3.5 h-3.5 ${
                        isOgRadioPlaying ? 'text-white animate-pulse' : 'text-amber-600'
                      }`}
                    />
                    <span>OG Radio</span>
                    <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-900 font-black border border-amber-400/40">
                      {isOgRadioPlaying ? 'ON AIR' : '1-CLICK PLAY'}
                    </span>
                  </button>
                )}
              </div>
            );
          })}
        </nav>

        {/* Clean Right Controls: Single All-in-One Hub Icon + Sign In & Wallet */}
        <div className="shrink-0 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onToggleTopHub();
            }}
            aria-expanded={isTopHubOpen}
            aria-label={isTopHubOpen ? 'Hide top pretty icons & bars' : 'Open all top pretty icons & bars'}
            title={isTopHubOpen ? 'Hide all top icons & live bars' : 'Open all quick icons, Games, Live News, Rewards & Partner'}
            className={`relative inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E] ${
              isTopHubOpen
                ? 'bg-[#0B2523] text-amber-300 border-amber-400 ring-2 ring-amber-400/60 shadow-[0_0_18px_rgba(245,158,11,0.45)]'
                : 'bg-gradient-to-r from-[#FFFDF7] via-amber-50/80 to-emerald-50/80 hover:from-amber-50 hover:to-emerald-50 text-[#0B2523] border-amber-400/60 hover:border-[#0F766E] shadow-xs'
            }`}
          >
            {isTopHubOpen ? (
              <X className="w-4 h-4 text-amber-300 shrink-0" />
            ) : (
              <span className="relative inline-flex items-center justify-center shrink-0">
                <LayoutGrid className="w-4 h-4 text-[#0F766E]" />
                <Sparkles className="w-2.5 h-2.5 text-amber-500 absolute -top-1 -right-1" />
              </span>
            )}
            <span className="sm:hidden">
              {isTopHubOpen ? 'Hide' : 'Hub'}
            </span>
            <span className="hidden sm:inline">
              {isTopHubOpen ? 'Hide Hub' : 'Pulse Hub'}
            </span>
            {!isTopHubOpen && unreadNotificationsCount > 0 && (
              <span className="min-w-[16px] h-[16px] px-1 rounded-full bg-red-600 text-white text-[10px] font-black flex items-center justify-center tabular-nums">
                {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onOpenConnect();
            }}
            className="inline-flex items-center gap-1.5 px-3 py-2 sm:px-4 text-xs font-semibold bg-gradient-to-r from-[#0B2523] to-[#0F3530] text-[#FAF7F0] rounded-xl hover:from-[#0F766E] hover:to-[#0D625B] transition-none shadow-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0F766E]"
          >
            <span className="w-2 h-2 rounded-full bg-[#F59E0B] shrink-0" />
            {ctaLabel}
          </button>

          {isSignedIn && onSignOut && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                void onSignOut();
              }}
              title="Log out"
              aria-label="Log out"
              className="inline-flex items-center justify-center p-2 text-[#526562] hover:text-red-700 bg-white hover:bg-red-50 border border-[#E3DAC9] hover:border-red-300 rounded-xl shadow-xs transition-none cursor-pointer shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-500"
            >
              <LogOut className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
