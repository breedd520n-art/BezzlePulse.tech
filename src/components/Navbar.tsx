import { Bell, Download, Flame, Gift, Image as ImageIcon, LogOut, Megaphone, MessageCircle, Palette, Pause, Play, QrCode, Radio, Smartphone, Star, Tv, Video } from 'lucide-react';
import type { NavTab, WalletConnection } from '../types';
import { formatShortAddress } from '../utils/web3';
import { BrandLogo } from './BrandLogo';

interface NavbarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  wallet: WalletConnection | null;
  isSignedIn: boolean;
  rewardBalanceUsd: number;
  xp: number;
  onOpenConnect: () => void;
  onSignOut?: () => void | Promise<void>;
  onInstallApp?: () => void;
  onOpenSharePost?: () => void;
  onJumpToOgRadio?: () => void;
  isOgRadioPlaying?: boolean;
  isFounderVerified?: boolean;
  unreadNotificationsCount?: number;
  onOpenNotifications?: () => void;
  onOpenAdPopup?: () => void;
  onOpenQrModal?: () => void;
  onOpenTvFamilyModal?: () => void;
  onOpenGemiPulseGallery?: () => void;
  onOpenThemeSelector?: () => void;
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
  { id: 'social', label: 'Social & Calls', highlight: true },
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
  rewardBalanceUsd,
  xp,
  onOpenConnect,
  onSignOut,
  onInstallApp,
  onOpenSharePost,
  onJumpToOgRadio,
  isOgRadioPlaying = false,
  isFounderVerified = false,
  unreadNotificationsCount = 0,
  onOpenNotifications,
  onOpenAdPopup,
  onOpenQrModal,
  onOpenTvFamilyModal,
  onOpenGemiPulseGallery,
  onOpenThemeSelector,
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
                      ) : (
                        <MessageCircle className="w-3.5 h-3.5 shrink-0" />
                      )}
                    </span>
                  )}
                  {item.label}
                  {item.highlight && !isActive && item.id !== 'freshair' && (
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

        {/* Right Controls */}
        <div className="shrink-0 flex items-center gap-1 sm:gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('distribution');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            title="Upload Music Free (85% Artist / 15% Distribution)"
            className="inline-flex items-center gap-1 px-2.5 sm:px-3 py-1.5 sm:py-2 bg-gradient-to-r from-[#ff2d55] to-[#f5c542] hover:brightness-110 text-white rounded-xl text-[11px] sm:text-xs font-black shadow-[0_0_18px_rgba(255,45,85,0.45)] cursor-pointer whitespace-nowrap transition-none"
          >
            <span>💓 85/15 Distro</span>
          </button>

          {onOpenSharePost && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenSharePost();
              }}
              title="Share & Post free or boost into Paid Pulse with Card, Coins, or Wallets"
              className="inline-flex items-center gap-1 px-2 sm:px-3.5 py-1.5 sm:py-2 bg-gradient-to-r from-[#F59E0B] via-[#FBBF24] to-[#00F5D4] hover:brightness-105 text-[#041816] rounded-xl text-[11px] sm:text-xs font-black transition-none shadow-[0_0_18px_rgba(245,158,11,0.4)] cursor-pointer whitespace-nowrap"
            >
              <Megaphone className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden sm:inline">Share &amp; Post</span>
              <span className="sm:hidden">Post</span>
            </button>
          )}

          {onInstallApp && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onInstallApp();
              }}
              title="Download or install BezzlePulse on your phone or computer"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 bg-[#0B2523] hover:bg-[#0F766E] text-white border border-[#0F766E]/50 rounded-xl text-xs font-semibold transition-none shadow-xs cursor-pointer whitespace-nowrap"
            >
              <Smartphone className="w-3.5 h-3.5 text-[#00F5D4] shrink-0" />
              <span className="hidden sm:inline">Download App</span>
              <span className="sm:hidden">Install</span>
            </button>
          )}

          {onOpenGemiPulseGallery && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenGemiPulseGallery();
              }}
              title="View & Download GemiPulse Official Cartoon Pictures"
              aria-label="Download GemiPulse Cartoon Picture"
              className="inline-flex items-center gap-1 px-2 sm:px-2.5 py-1.5 bg-gradient-to-r from-amber-400/25 via-rose-500/15 to-teal-400/20 hover:brightness-105 text-[#0B2523] border border-amber-400/60 rounded-xl text-xs font-black transition-none shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <ImageIcon className="w-3.5 h-3.5 text-amber-600 shrink-0" />
              <span className="hidden sm:inline">Cartoon Pic</span>
              <span className="sm:hidden">Pic</span>
            </button>
          )}

          {onOpenThemeSelector && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenThemeSelector();
              }}
              title="Switch across 24 extra Caribbean & Web3 themes"
              aria-label="Open 24 Themes"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#FAF7F0] hover:bg-[#00F5D4]/20 text-[#0B2523] border border-[#0F766E]/35 rounded-xl text-xs font-bold transition-none shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <Palette className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span className="hidden sm:inline">24 Themes</span>
            </button>
          )}

          {onOpenQrModal && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenQrModal();
              }}
              title="Create & Share QR Code"
              aria-label="Create QR Code"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#FAF7F0] hover:bg-[#f5c542]/25 text-[#0B2523] border border-[#0F766E]/35 rounded-xl text-xs font-bold transition-none shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <QrCode className="w-3.5 h-3.5 text-[#0F766E] shrink-0" />
              <span className="hidden lg:inline">QR Code</span>
            </button>
          )}

          {onOpenTvFamilyModal && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenTvFamilyModal();
              }}
              title="Pin BezzlePulse to your Smart TV Recommendation Shelf beside YouTube & Netflix"
              aria-label="TV Family Icon Guide"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#071c14] hover:bg-[#0d3322] text-[#f5c542] border border-[#f5c542]/70 rounded-xl text-xs font-black transition-none shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <Star className="w-3.5 h-3.5 fill-[#f5c542] text-[#f5c542] shrink-0" />
              <span className="hidden xl:inline">TV Family</span>
            </button>
          )}

          {onOpenAdPopup && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenAdPopup();
              }}
              title="Open Holiday Special Pop-Up & Claim +25 BP"
              aria-label="Open Holiday Special Pop-Up"
              className="hidden sm:inline-flex items-center gap-1 px-2.5 py-1.5 bg-gradient-to-r from-red-600 to-amber-500 hover:brightness-105 text-white border border-amber-300 rounded-xl text-xs font-black transition-none shadow-xs cursor-pointer whitespace-nowrap shrink-0"
            >
              <Gift className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
              <span className="hidden xl:inline">Holiday Pop-Up</span>
            </button>
          )}

          {onOpenNotifications && (
            <button
              type="button"
              onClick={(e) => {
                e.preventDefault();
                onOpenNotifications();
              }}
              title="Notifications & Live Alerts"
              aria-label="Open notifications"
              className="relative inline-flex items-center justify-center p-2 bg-white hover:bg-[#FAF7F0] text-[#0B2523] border border-[#E3DAC9] hover:border-[#0F766E] rounded-xl shadow-xs transition-none cursor-pointer shrink-0"
            >
              <Bell className="w-4 h-4" />
              {unreadNotificationsCount > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-red-600 text-white text-[10px] font-black flex items-center justify-center shadow-sm">
                  {unreadNotificationsCount > 99 ? '99+' : unreadNotificationsCount}
                </span>
              )}
            </button>
          )}

          {/* Live Earnings & Streaming Payout Badge */}
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              onSelectTab('payouts');
              window.scrollTo({ top: 0, behavior: 'auto' });
            }}
            title="Click to view and withdraw your song streaming and explorer rewards"
            className="flex items-center gap-1.5 px-2.5 py-1.5 sm:px-3 bg-white hover:bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] rounded-xl shadow-xs transition-none cursor-pointer group shrink-0"
          >
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
            <div className="text-left font-mono-num text-[11px] sm:text-xs whitespace-nowrap">
              <span className="font-bold text-[#0F766E] group-hover:underline">
                ${rewardBalanceUsd.toFixed(2)}
              </span>
              <span className="hidden sm:inline text-[#526562] mx-1">·</span>
              <span className="hidden sm:inline text-[#D97706] font-semibold">
                {xp.toLocaleString()} BP
              </span>
            </div>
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
