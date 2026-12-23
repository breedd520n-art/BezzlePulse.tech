import { useState } from 'react';
import {
  Bell,
  ChevronRight,
  Coins,
  Crown,
  ExternalLink,
  Flame,
  Gift,
  Radio,
  Sparkles,
  Wallet,
  X,
  Zap,
} from 'lucide-react';
import type { NavTab } from '../types';

interface SponsoredCampaign {
  id: string;
  tag: string;
  headline: string;
  description: string;
  ctaLabel: string;
  imageUrl: string;
  videoUrl?: string;
  rewardLabel: string;
  targetTab?: NavTab;
  actionType?:
    | 'notifications'
    | 'scroll-hero'
    | 'christmas-hub'
    | 'superstar-blowup'
    | 'surprise-dj-blowup'
    | 'fyah-flames-blowup';
  externalUrl?: string;
}

const HOLIDAY_CAMPAIGNS: SponsoredCampaign[] = [
  {
    id: 'fyah-flames-king-selassie-tribute',
    tag: 'Royal Tribute · JAH Rastafari',
    headline: 'Fyah Flames (Bugle) & King Selassie I — Star Children Tribute',
    description:
      '"Live a life worthy of the calling — humble, gentle, patient in love." Honoring Richardo Reynolds aka Fyah Flames, Holy Emmanuel I, King Selassie I & Queen Omega I.',
    ctaLabel: 'Open Royal Tribute',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0039_67787c8f.jpg',
    rewardLabel: 'Royal Tribute · +25 BP & +$0.03',
    actionType: 'fyah-flames-blowup',
    externalUrl:
      'https://www.youtube.com/results?search_query=Richardo+Reynolds+Fyah+Flames+Bugle+L.I.V+Rastafari',
  },
  {
    id: 'surprise-live-dj-edge105',
    tag: 'Surprise Superstar · Live Studio',
    headline: 'Surprise Live DJ Blow-Up — The Edge 105 FM Studio (Kingston, JA)',
    description:
      'Give him his flowers! Watch the live studio session straight from The Edge 105 FM red room, tune in live on edge105.com, and claim +25 BP & +$0.03 USD.',
    ctaLabel: 'Jump to Live DJ Spotlight',
    imageUrl: '/assets/aistudio/surprise_dj_poster.jpg',
    videoUrl: '/assets/aistudio/VID-20261223-WA0036_f73e16bc.mp4',
    rewardLabel: 'Live DJ Blow-Up · +25 BP & +$0.03',
    actionType: 'surprise-dj-blowup',
    externalUrl: 'https://edge105.com/',
  },
  {
    id: 'bishmeezy-superstar-out-now',
    tag: 'Superstar Premiere · Video 1',
    headline: 'Bishmeezy Out Now!!! — 3D Superstar & Vivid Blue Hoodie ($69.99)',
    description:
      'Watch the official animated Bishmeezy Superstar drop from Bezzle Bezzle ENT! Cop the All-Over Print Unisex Hoodie ($69.99) and claim +25 BP & +$0.03 USD.',
    ctaLabel: 'Open Superstar Premiere',
    imageUrl: '/assets/aistudio/avatar_0c89ecc8.png',
    videoUrl: '/assets/aistudio/FB_VID_8949084691215158606_2fa24d5b.mp4',
    rewardLabel: 'Superstar Drop · +25 BP & +$0.03',
    actionType: 'superstar-blowup',
    externalUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent',
  },
  {
    id: 'bishmeezy-role-out-anthem',
    tag: 'Superstar Premiere · Video 2',
    headline: 'Role Out...!!!! Bishmeezy — Crewneck $32.99 (Code: 2CA6D7PELB)',
    description:
      'From Kingston streets to Canada beach vibes: stream the Role Out anthem and save $6.00 OFF the Unisex Classic Crewneck Sweatshirt with code 2CA6D7PELB!',
    ctaLabel: 'Shop Crewneck & Merch',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg',
    videoUrl: '/assets/aistudio/FB_VID_4419206922954435981_68a29945.mp4',
    rewardLabel: 'Code 2CA6D7PELB · +25 BP & +$0.03',
    targetTab: 'fashion',
    externalUrl: 'https://app.amazecommerce.com/shop/bezzle-bezzle-ent',
  },
  {
    id: 'holiday-scroll-earn-2x',
    tag: 'Holiday Special · 2X Scroll Boost',
    headline: 'Scroll & Earn Everywhere — Holiday Double Rewards (+20 BP)',
    description:
      'Every page and tab on BezzlePulse pays you 2X Holiday Bonus (+20 BP & +$0.02 USD) automatically as you scroll, synced live to your wallet and Payouts.',
    ctaLabel: 'Jump to Scroll Mascot Hub',
    imageUrl: '/assets/aistudio/logo_share_card.png',
    rewardLabel: 'Holiday 2X · +25 BP & +$0.03',
    actionType: 'scroll-hero',
  },
  {
    id: 'holiday-live-notifications',
    tag: 'New Feature · Live Alerts',
    headline: 'Live Notification Center & Instant Drop Alerts',
    description:
      'Never miss an OG Radio royalty tick, Fresh Air riddim drop, or Holiday Payout. Open the Notification Bell anytime and turn on device push alerts in one tap.',
    ctaLabel: 'Open Notifications & Alerts',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0023_e7d73ba4.jpg',
    rewardLabel: 'Holiday Alert · +25 BP & +$0.03',
    actionType: 'notifications',
  },
  {
    id: 'holiday-og-christmas-radio',
    tag: 'OG Christmas 2026 · Fresh Air',
    headline: 'OG Christmas 2026 × DJ Fresh Air Holiday Rotation',
    description:
      'Stream OG Christmas anthems and DJ Fresh Air riddims 24/7 to stack +$0.05 USDC streaming royalties every 30 seconds straight into your account balance.',
    ctaLabel: 'Open OG Christmas & Radio',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg',
    rewardLabel: 'Holiday Audio · +25 BP & +$0.03',
    actionType: 'christmas-hub',
  },
  {
    id: 'holiday-adsense-5050',
    tag: 'Holiday Pool · AdSense 50/50',
    headline: 'AdSense 50/50 Split & Instant Holiday Cash Out',
    description:
      'BezzlePulse shares verified ad revenue 50/50 with creators and active members. Track your live earnings and cash out via USDC, PayPal, CashApp, or Lynk.',
    ctaLabel: 'Open Payouts & AdSense',
    imageUrl: '/assets/aistudio/IMG-20261223-WA0024_880c6f72.jpg',
    rewardLabel: 'Holiday Pool · +25 BP & +$0.03',
    targetTab: 'payouts',
  },
];

interface AdPopupModalProps {
  isOpen: boolean;
  onClose: () => void;
  onDismissForToday: () => void;
  onClaimAdReward: (campaignId: string, headline: string) => void;
  onSelectTab: (tab: NavTab) => void;
  onOpenNotifications?: () => void;
  onJumpToScrollHero?: () => void;
}

export function AdPopupModal({
  isOpen,
  onClose,
  onDismissForToday,
  onClaimAdReward,
  onSelectTab,
  onOpenNotifications,
  onJumpToScrollHero,
}: AdPopupModalProps) {
  const [campaignIndex, setCampaignIndex] = useState(0);
  const [claimedIds, setClaimedIds] = useState<string[]>([]);

  if (!isOpen) return null;

  const campaign = HOLIDAY_CAMPAIGNS[campaignIndex % HOLIDAY_CAMPAIGNS.length];
  const alreadyClaimed = claimedIds.includes(campaign.id);

  const runCampaignAction = () => {
    if (campaign.actionType === 'notifications') {
      onClose();
      onOpenNotifications?.();
      return;
    }
    if (campaign.actionType === 'scroll-hero') {
      onClose();
      onJumpToScrollHero?.();
      return;
    }
    if (campaign.actionType === 'fyah-flames-blowup') {
      onSelectTab('scenes');
      onClose();
      window.setTimeout(() => {
        document
          .getElementById('fyah-flames-selassie-blowup')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    if (campaign.actionType === 'surprise-dj-blowup') {
      onSelectTab('scenes');
      onClose();
      window.setTimeout(() => {
        document
          .getElementById('surprise-live-dj-blowup')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    if (campaign.actionType === 'superstar-blowup') {
      onSelectTab('scenes');
      onClose();
      window.setTimeout(() => {
        document
          .getElementById('bishmeezy-superstar-blowup')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    if (campaign.actionType === 'christmas-hub') {
      onSelectTab('scenes');
      onClose();
      window.setTimeout(() => {
        document
          .getElementById('og-christmas-horizon-hub')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    if (campaign.targetTab) {
      onSelectTab(campaign.targetTab);
      onClose();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleClaim = () => {
    if (alreadyClaimed) {
      runCampaignAction();
      return;
    }
    setClaimedIds((prev) => [...prev, campaign.id]);
    onClaimAdReward(campaign.id, campaign.headline);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="BezzlePulse Holiday Special Spotlight Pop-Up"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-[60] bg-black/78 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
    >
      <div className="w-full max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl bg-gradient-to-b from-[#082216] via-[#071c12] to-[#110809] border-2 border-[#f5c542] text-white shadow-[0_28px_90px_-12px_rgba(245,197,66,0.5)] my-auto">
        {/* Top Holiday Special Sponsor Header */}
        <div className="px-4 py-3 bg-gradient-to-r from-[#7f1d1d] via-[#0e3422] to-[#0a2418] border-b border-[#f5c542]/35 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#f5c542] text-[#071c12] text-[10px] font-black uppercase tracking-wider shrink-0">
              <Gift className="w-3 h-3" />
              HOLIDAY SUPERSTAR
            </span>
            <span className="text-xs font-bold text-amber-100 truncate">
              {campaign.tag}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close holiday pop-up"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Hero Creative (Video or Image) */}
        <div className="relative aspect-[16/9] bg-black overflow-hidden border-b border-white/10">
          {campaign.videoUrl ? (
            <video
              key={campaign.videoUrl}
              src={campaign.videoUrl}
              poster={campaign.imageUrl}
              preload="metadata"
              muted
              loop
              controls
              playsInline
              className="w-full h-full object-contain bg-black"
            />
          ) : (
            <img
              src={campaign.imageUrl}
              alt={campaign.headline}
              className="w-full h-full object-cover object-center"
            />
          )}
          <div className="pointer-events-none absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="px-2.5 py-1 rounded-lg bg-red-600/95 text-white text-[10px] font-black tracking-wide shadow-md">
              {campaign.id === 'fyah-flames-king-selassie-tribute'
                ? 'HOLY EMMANUEL I · KING SELASSIE I · JAH RASTAFARI'
                : campaign.id === 'surprise-live-dj-edge105'
                  ? 'SURPRISE SUPERSTAR · THE EDGE 105 FM LIVE STUDIO'
                  : 'BISHMEEZY × BEZZLE BEZZLE ENT · HOLIDAY 2026'}
            </span>
            <span className="text-[11px] font-mono font-bold bg-black/75 text-[#f5c542] px-2 py-0.5 rounded border border-[#f5c542]/40">
              {(campaignIndex % HOLIDAY_CAMPAIGNS.length) + 1} / {HOLIDAY_CAMPAIGNS.length}
            </span>
          </div>
          {!campaign.videoUrl && (
            <div className="pointer-events-none absolute bottom-3 left-3 right-3 flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1db954] text-white text-[11px] font-black shadow-md">
                <Coins className="w-3.5 h-3.5" />
                {campaign.rewardLabel}
              </span>
              <span className="text-[10px] font-mono bg-black/75 px-2 py-0.5 rounded text-amber-200 border border-white/15">
                AdSense 50/50 · Holiday Pool
              </span>
            </div>
          )}
        </div>

        {/* Quick Integration & Superstar Switcher Strip */}
        <div className="px-5 pt-3.5 flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { label: 'Selassie I', icon: Crown },
            { label: 'Live DJ', icon: Radio },
            { label: 'Out Now!', icon: Crown },
            { label: 'Role Out', icon: Flame },
            { label: '2X Scroll', icon: Wallet },
            { label: 'Alerts', icon: Bell },
            { label: 'OG Xmas', icon: Radio },
            { label: 'Payouts', icon: Coins },
          ].map((item, idx) => {
            const Icon = item.icon;
            const active = campaignIndex % HOLIDAY_CAMPAIGNS.length === idx;
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => setCampaignIndex(idx)}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  active
                    ? 'bg-[#f5c542] text-[#071c12]'
                    : 'bg-white/8 text-white/80 hover:bg-white/16'
                }`}
              >
                <Icon className="w-3 h-3" />
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Body & Actions */}
        <div className="p-5 space-y-4">
          <div className="space-y-1.5">
            <h3 className="text-lg font-black text-white leading-snug">
              {campaign.headline}
            </h3>
            <p className="text-xs text-emerald-100/85 leading-relaxed">
              {campaign.description}
            </p>
          </div>

          <div className="space-y-2">
            <button
              type="button"
              onClick={handleClaim}
              className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-[#1db954] via-[#16a34a] to-[#0d9488] hover:brightness-110 text-white text-sm font-black shadow-md cursor-pointer transition-all"
            >
              <Zap className="w-4 h-4 fill-white" />
              {alreadyClaimed
                ? 'Holiday Bonus Claimed · Launch Spotlight'
                : 'Claim Holiday Bonus (+25 BP · +$0.03)'}
            </button>

            <div className="grid grid-cols-2 gap-2">
              {campaign.externalUrl ? (
                <a
                  href={campaign.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#f5c542] text-[#071c12] text-xs font-black hover:brightness-105"
                >
                  <span className="truncate">
                    {campaign.externalUrl.includes('amazecommerce.com')
                      ? 'Amaze Commerce'
                      : campaign.externalUrl.includes('edge105.com')
                        ? 'The Edge 105 Live'
                        : campaign.externalUrl.includes('youtube.com')
                          ? 'Watch on YouTube'
                          : 'Visit Sponsor'}
                  </span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
              ) : (
                <button
                  type="button"
                  onClick={runCampaignAction}
                  className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-[#f5c542] text-[#071c12] text-xs font-black hover:brightness-105 cursor-pointer"
                >
                  <Flame className="w-3.5 h-3.5 shrink-0" />
                  <span className="truncate">{campaign.ctaLabel}</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setCampaignIndex((prev) => prev + 1)}
                className="inline-flex items-center justify-center gap-1 py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold border border-white/15 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#f5c542]" />
                Next Feature
                <ChevronRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
            <button
              type="button"
              onClick={onDismissForToday}
              className="hover:text-white underline underline-offset-2 cursor-pointer"
            >
              Hide Holiday pop-up for today
            </button>
            <button
              type="button"
              onClick={onClose}
              className="font-bold text-amber-200 hover:text-white cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
