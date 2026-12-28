import { useEffect, useRef, useState } from 'react';
import {
  Award,
  Building2,
  CheckCircle2,
  Check,
  Clock,
  Coins,
  Copy,
  DollarSign,
  Download,
  ExternalLink,
  FileText,
  Globe,
  Music,
  Radio,
  Send,
  Share2,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Trash2,
  TrendingUp,
  Users,
} from 'lucide-react';
import type {
  LiveScene,
  PayoutRequest,
  SoundtrackItem,
  TransportBooking,
  UserProfile,
} from '../types';

import { FounderRevenueRailsPanel } from './FounderRevenueRailsPanel';
import { FounderCommerceAndCodePanel } from './FounderCommerceAndCodePanel';
import { GlobalGrowthEnginePanel } from './GlobalGrowthEnginePanel';
import { AdReinvestmentPanel } from './AdReinvestmentPanel';
import { FounderClearinghouseConsole } from './FounderClearinghouseConsole';
import { FounderUsersEarningsManager } from './FounderUsersEarningsManager';
import { Mp4FeedUploader } from './Mp4FeedUploader';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import {
  FOUNDER_PAYPAL_EMAIL,
  buildPayPalPayoutsCsv,
  buildPayPalSendMoneyUrl,
} from '../utils/paypalEmailRail';

interface CreatorDashboardViewProps {
  userProfile: UserProfile | null;
  isSignedIn: boolean;
  scenes: LiveScene[];
  tracks: SoundtrackItem[];
  bookings: TransportBooking[];
  ownerAdsenseShareUsd: number;
  communityPoolUsd?: number;
  payoutRequests?: PayoutRequest[];
  onPostAnnouncement: (message: string) => void;
  onOpenConnect: () => void;
  onSettlePayout?: (payoutId: string, verifiedTxHash?: string) => Promise<void>;
  onTopUpCommunityPool?: (amountUsd: number) => void;
  onAddTrack?: (track: SoundtrackItem) => void;
  onDeleteTrack?: (trackId: string) => void;
  onPublishVideoFeed?: (scene: LiveScene) => void;
  onDeleteVideoFeed?: (sceneId: string) => void;
  onRefreshFeeds?: () => void;
  onSyncSelfEarnings?: (
    uid: string,
    xp: number,
    rewardBalanceUsd: number,
    totalEarnedUsd: number,
  ) => void;
  onToast?: (msg: string) => void;
}

export function CreatorDashboardView({
  userProfile,
  isSignedIn,
  scenes,
  tracks,
  bookings,
  ownerAdsenseShareUsd,
  communityPoolUsd = 0,
  payoutRequests = [],
  onPostAnnouncement,
  onOpenConnect,
  onSettlePayout,
  onTopUpCommunityPool,
  onAddTrack,
  onDeleteTrack,
  onPublishVideoFeed,
  onDeleteVideoFeed,
  onRefreshFeeds,
  onSyncSelfEarnings,
  onToast,
}: CreatorDashboardViewProps) {
  const [announcementText, setAnnouncementText] = useState('');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [downloadingZip, setDownloadingZip] = useState<string | null>(null);
  const [downloadStatus, setDownloadStatus] = useState<string | null>(null);

  const founderName = 'Joel Samuel Oakley';
  const founderEmail = 'uglyhead777@gmail.com';
  const businessName = 'BEZZLE BEZZLE ENT.';
  const regNumber = '15945/2026';
  const trnNumber = '113895267/2';
  const nisNumber = '3789054';
  const parish = 'Saint Thomas, Jamaica (Yallahs P.O.)';
  const certificatePdfUrl = '/assets/aistudio/Certificate_Tue_Oct_27_2026_b7f8b79a.pdf';

  const totalWatchers = scenes.reduce((sum, s) => sum + s.initialWatchers, 0);
  const totalBookingsCount = bookings.length;
  const totalBookingRevenue = bookings.reduce((sum, b) => sum + b.fareUsd, 0);

  const copyTimerRef = useRef<number | null>(null);
  const statusTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
    };
  }, []);

  const handleCopy = (text: string, label: string) => {
    try {
      void navigator.clipboard?.writeText(text).catch(() => undefined);
    } catch {
      // Clipboard API unavailable
    }
    setCopiedKey(label);
    if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    copyTimerRef.current = window.setTimeout(() => setCopiedKey(null), 2500);
  };

  const handleDownloadZip = async (url: string, filename: string) => {
    setDownloadingZip(filename);
    setDownloadStatus('Preparing download...');
    try {
      const res = await fetch(url);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const contentType = res.headers.get('content-type') || '';
      if (contentType.includes('text/html')) {
        throw new Error('Blocked by browser preview');
      }
      const blob = await res.blob();
      const blobUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = blobUrl;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      window.setTimeout(() => URL.revokeObjectURL(blobUrl), 5000);
      setDownloadStatus(`Saved ${filename} to Downloads!`);
    } catch {
      setDownloadStatus('Use the Download / Export icon at the top-right of AI Studio to save the full project ZIP.');
    } finally {
      setDownloadingZip(null);
      if (statusTimerRef.current !== null) window.clearTimeout(statusTimerRef.current);
      statusTimerRef.current = window.setTimeout(() => setDownloadStatus(null), 6000);
    }
  };

  const handleSendAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!announcementText.trim()) return;
    onPostAnnouncement(announcementText.trim());
    setAnnouncementText('');
  };

  return (
    <div className="space-y-8 pb-12 animate-fadeIn">
      {/* Top Banner */}
      <div className="relative overflow-hidden bg-gradient-to-br from-[#071A18] via-[#0B2523] to-[#113B37] text-[#FAF7F0] rounded-3xl p-6 sm:p-10 shadow-xl border border-white/10">
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#D97706]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D97706]/20 text-[#F59E0B] text-xs font-semibold tracking-wide uppercase border border-[#D97706]/30">
              <ShieldCheck className="w-4 h-4" />
              Verified Enterprise & Founder Control Center
            </div>
            <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-serif">
              {businessName} Creator Portal
            </h1>
            <p className="text-sm sm:text-base text-[#E3DAC9] leading-relaxed">
              Official command dashboard for proprietor <strong className="text-white">{founderName}</strong> ({founderEmail}). Manage live tropical streams, Jamaican sound system royalty distribution, tourist transport hubs, and AdSense 50/50 revenue splits.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={certificatePdfUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-[#D97706] text-white hover:bg-[#B45309] transition-all shadow-md cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              View Official Certificate PDF
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>
            {!isSignedIn && (
              <button
                type="button"
                onClick={onOpenConnect}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl text-xs sm:text-sm font-semibold bg-white/10 text-white hover:bg-white/20 transition-all border border-white/20 backdrop-blur-sm cursor-pointer"
              >
                Sign In & Sync
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Orize'n Global × ARU 777 Read-Only Reconciliation Package (Ref: OG-BP-20261227-01) */}
      <div className="panel-watermark bg-white border-2 border-[#D97706]/35 rounded-3xl p-6 sm:p-7 shadow-[0_4px_20px_-6px_rgba(217,119,6,0.12)] flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-2.5 py-0.5 rounded-md bg-amber-50 text-amber-800 border border-amber-200 text-[11px] font-bold uppercase tracking-wider">
            <FileText className="w-3.5 h-3.5" />
            Ref: OG-BP-20261227-01 · Sanitized Creator Export
          </div>
          <h2 className="text-lg sm:text-xl font-bold text-[#0B2523]">
            Orize&apos;n Global × ARU 777 Reconciliation Files
          </h2>
          <p className="text-xs sm:text-sm text-[#526562] leading-relaxed">
            Download the complete sanitized backend technical briefing (<code>.md</code>) and 24-file source, schema &amp; synthetic ledger bundle (<code>.zip</code>) — verified with zero live keys, bank numbers, emails, or PII.
          </p>
          {downloadStatus && (
            <p className="text-xs font-semibold text-[#0F766E] pt-1">{downloadStatus}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <button
            type="button"
            disabled={downloadingZip !== null}
            onClick={() =>
              void handleDownloadZip(
                '/api/orizen/reconciliation-briefing.md',
                'orizen_reconciliation_briefing_OG-BP-20261227-01.md',
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#0B2523] text-white hover:bg-[#133B37] transition-all shadow-sm cursor-pointer disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            {downloadingZip === 'orizen_reconciliation_briefing_OG-BP-20261227-01.md'
              ? 'Downloading...'
              : 'Briefing File (.md)'}
          </button>

          <button
            type="button"
            disabled={downloadingZip !== null}
            onClick={() =>
              void handleDownloadZip(
                '/api/orizen/reconciliation-pilot.zip',
                'orizen_reconciliation_pilot_OG-BP-20261227-01.zip',
              )
            }
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#D97706] text-white hover:bg-[#B45309] transition-all shadow-sm cursor-pointer disabled:opacity-60"
          >
            <Download className="w-4 h-4" />
            {downloadingZip === 'orizen_reconciliation_pilot_OG-BP-20261227-01.zip'
              ? 'Downloading...'
              : 'Full Sanitized Package (.zip)'}
          </button>
        </div>
      </div>

      {/* Private Founder-Only Monetization, Data & Royalty Rails Console */}
      <FounderRevenueRailsPanel
        ownerAdsenseShareUsd={ownerAdsenseShareUsd}
        communityPoolUsd={communityPoolUsd}
        totalBookingRevenue={totalBookingRevenue}
        payoutRequests={payoutRequests}
        onTopUpCommunityPool={onTopUpCommunityPool}
        onSettlePayout={onSettlePayout}
        onToast={onToast}
      />

      {/* 10-Stream Marketplace Orders & Orize'n Global Standalone Backend Source */}
      <FounderCommerceAndCodePanel onToast={onToast} />

      {/* Google SEO, Merchant Feeds, Buyer Broadcast & Ads Readiness Engine */}
      <GlobalGrowthEnginePanel onToast={onToast} />

      {/* Automated Ad Reinvestment Reserve & Campaign Trigger System */}
      <AdReinvestmentPanel onToast={onToast} />

      {/* Private Backend Global Music & Internet Clearinghouse Core (10 Cloned Systems) */}
      <FounderClearinghouseConsole
        onToast={onToast}
        onSyncCommunityPoolTopUp={onTopUpCommunityPool}
        onPublishTrackToSite={onAddTrack}
      />

      {/* Worldwide Live Domains & Global Ad Campaign Syndication */}
      <div className="panel-watermark bg-white border-2 border-[#0F766E]/30 rounded-3xl p-6 sm:p-8 shadow-[0_4px_24px_-6px_rgba(15,118,110,0.12)] space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#E3DAC9] pb-5">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-[#0F766E] text-white flex items-center justify-center shadow-md shrink-0">
              <Globe className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 text-emerald-700 border border-emerald-200 uppercase tracking-wide">
                ● Live On Global Cloud Run & CDN
              </div>
              <h2 className="text-xl font-bold text-[#0B2523] mt-0.5">
                Worldwide Live Domains & Ad Campaign Syndication
              </h2>
            </div>
          </div>
          <p className="text-xs text-[#526562] max-w-sm">
            Official live worldwide address for <strong>BEZZLE BEZZLE ENT.</strong> — share your clean <strong>bezzlepulse.tech</strong> link for ads, social broadcasts, and diaspora campaigns.
          </p>
        </div>

        {/* Live Domain URL Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-[#FAF7F0] border-2 border-[#0F766E]/40 space-y-2 relative overflow-hidden">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0F766E] uppercase tracking-wider flex items-center gap-2">
                <img
                  src="/assets/aistudio/logo_dd1cb3d5.png"
                  alt="BezzlePulse Logo"
                  className="bezzle-neon-emblem w-5 h-5 rounded-md object-contain bg-white border shrink-0"
                />
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                Official Live Domain (BezzlePulse)
              </span>
              <button
                type="button"
                onClick={() => handleCopy('https://bezzlepulse.tech', 'prodDomain')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2523] hover:text-[#0F766E] cursor-pointer"
              >
                {copiedKey === 'prodDomain' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'prodDomain' ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <p className="text-sm font-bold font-mono text-[#0B2523] break-all">
              https://bezzlepulse.tech
            </p>
            <div className="flex items-center justify-between text-xs text-[#526562] pt-1">
              <span>Live worldwide · SSL &amp; global HTTPS enabled</span>
              <a
                href="https://bezzlepulse.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1"
              >
                Launch Site <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#0B2523] uppercase tracking-wider flex items-center gap-2">
                <img
                  src="/assets/aistudio/logo_dd1cb3d5.png"
                  alt="BezzlePulse Logo"
                  className="bezzle-neon-emblem w-5 h-5 rounded-md object-contain bg-white border shrink-0"
                />
                Affiliate Referral Link (Ready to Share)
              </span>
              <button
                type="button"
                onClick={() => handleCopy('https://bezzlepulse.tech/?ref=BezzlePulse', 'topAffiliate')}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#0B2523] hover:text-[#0F766E] cursor-pointer"
              >
                {copiedKey === 'topAffiliate' ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                {copiedKey === 'topAffiliate' ? 'Copied!' : 'Copy'}
              </button>
            </div>
            <p className="text-sm font-bold font-mono text-[#0B2523] break-all">
              https://bezzlepulse.tech/?ref=BezzlePulse
            </p>
            <div className="flex items-center justify-between text-xs text-[#526562] pt-1">
              <span>Tagged with ?ref=BezzlePulse to track referrals</span>
              <a
                href="https://bezzlepulse.tech/?ref=BezzlePulse"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#0F766E] hover:underline inline-flex items-center gap-1"
              >
                Open Link <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>

        {/* Live Hosting & Export Summary */}
        <div className="p-5 sm:p-6 rounded-2xl bg-gradient-to-br from-[#FAF7F0] to-[#F3EEE2] border border-[#0F766E]/30 space-y-3">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-800 border border-emerald-300 mb-1">
                ✓ Live on bezzlepulse.tech
              </div>
              <h3 className="text-base font-bold text-[#0B2523]">
                Live on Your Official BezzlePulse Domain
              </h3>
              <p className="text-xs text-[#526562] max-w-2xl">
                Your app is live worldwide at <strong>bezzlepulse.tech</strong> with automatic HTTPS, TV &amp; Videos, live worldwide song search, MP4 uploads, playlists, and clean <strong>?ref=BezzlePulse</strong> referral links.
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={downloadingZip !== null}
                onClick={() => void handleDownloadZip('/bezzlepulse_full_project.zip', 'bezzlepulse_full_project.zip')}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#0B2523] text-white font-semibold text-xs hover:bg-[#133B37] cursor-pointer disabled:opacity-60"
              >
                <Download className="w-3.5 h-3.5" />
                {downloadingZip === 'bezzlepulse_full_project.zip' ? 'Downloading...' : 'Backup Project ZIP'}
              </button>
            </div>
          </div>
        </div>

        {/* 1-Click Push To Worldwide Traffic Channels */}
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-[#071A18] via-[#0B2523] to-[#113B37] text-white space-y-4 shadow-sm">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <img
                src="/assets/aistudio/logo_neon_pulse.gif"
                alt="BezzlePulse Pulsing Neon Logo"
                className="bezzle-neon-emblem w-7 h-7 rounded-md object-cover bg-[#041412] border shrink-0"
              />
              <Share2 className="w-4 h-4 text-[#F59E0B] shrink-0" />
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">
                Push To All Worldwide Traffic Channels
              </h3>
            </div>
            <span className="text-xs text-[#9AC0BA]">Jamaica · USA · UK · Canada · Worldwide</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
            <button
              type="button"
              onClick={async () => {
                const res = await sharePulsingLogoLink(
                  'https://bezzlepulse.tech/?ref=BezzlePulse&utm_source=neon_clip_share',
                  'BezzlePulse — Tropical Live Events, Sound Systems & TV',
                );
                if (res === 'downloaded') {
                  handleCopy(
                    'https://bezzlepulse.tech/?ref=BezzlePulse&utm_source=neon_clip_share',
                    'affiliateRef',
                  );
                }
              }}
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#F59E0B] to-[#D97706] hover:opacity-95 text-[#071A18] font-bold text-xs text-center transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              Pulsing Neon Clip + Link
            </button>
            <a
              href={`https://api.whatsapp.com/send?text=${encodeURIComponent('Check out BezzlePulse by BEZZLE BEZZLE ENT. (Joel Oakley) — Live tropical event feeds, Jamaican Sound System streaming royalties, TV & Movies, and island vacation guides: https://bezzlepulse.tech/?ref=BezzlePulse&utm_source=whatsapp_diaspora')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-xs text-center transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              💬 WhatsApp Broadcast
            </a>
            <a
              href={`https://twitter.com/intent/tweet?text=${encodeURIComponent('Experience beachfront live events, TV & music videos, & Jamaican Sound System tracks with +$0.05 USDC streaming payouts on BezzlePulse by BEZZLE BEZZLE ENT.')}&url=${encodeURIComponent('https://bezzlepulse.tech/?ref=BezzlePulse&utm_source=twitter_worldwide')}&hashtags=BezzlePulse,Jamaica,Dancehall,Reggae,BezzleBezzle`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-semibold text-xs text-center transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              🐦 X / Twitter Post
            </a>
            <a
              href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://bezzlepulse.tech/?ref=BezzlePulse&utm_source=facebook_campaign')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-semibold text-xs text-center transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              📘 Facebook Diaspora
            </a>
            <a
              href={`https://t.me/share/url?url=${encodeURIComponent('https://bezzlepulse.tech/?ref=BezzlePulse&utm_source=telegram_global')}&text=${encodeURIComponent('BezzlePulse — Jamaica Live Feeds, TV & Sound System Hub')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-cyan-600 hover:bg-cyan-700 text-white font-semibold text-xs text-center transition-all shadow-xs cursor-pointer flex items-center justify-center gap-1.5"
            >
              ✈️ Telegram Channel
            </a>
          </div>

          <div className="pt-2 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#E3DAC9]">
            <span className="break-all">Official Affiliate Link (<code className="text-white">https://bezzlepulse.tech/?ref=BezzlePulse</code>):</span>
            <div className="flex flex-wrap items-center gap-4 shrink-0">
              <a
                href={`https://developers.facebook.com/tools/debug/?q=${encodeURIComponent('https://bezzlepulse.tech')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 font-semibold hover:underline cursor-pointer"
              >
                Refresh Facebook Preview (Scrape Again)
              </a>
              <button
                type="button"
                onClick={() => handleCopy('https://bezzlepulse.tech/?ref=BezzlePulse', 'affiliateRef')}
                className="inline-flex items-center gap-1.5 font-bold text-emerald-300 hover:text-white cursor-pointer transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedKey === 'affiliateRef' ? 'Copied Affiliate Link!' : 'Copy Affiliate Link'}
              </button>
              <button
                type="button"
                onClick={() => handleCopy('https://bezzlepulse.tech/?ref=BezzlePulse&utm_source=worldwide_ad_campaign&utm_medium=cpc&utm_campaign=bezzle_bezzle_ent', 'utmLink')}
                className="inline-flex items-center gap-1.5 font-bold text-[#F59E0B] hover:text-white cursor-pointer transition-colors"
              >
                <Copy className="w-3.5 h-3.5" />
                {copiedKey === 'utmLink' ? 'Copied Campaign Link!' : 'Copy UTM Campaign Link'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Grid: Business Registration & Key Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Registration Credentials Card */}
        <div className="panel-watermark lg:col-span-2 bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#0B2523] text-[#F59E0B] flex items-center justify-center shadow-md">
                  <Building2 className="w-6 h-6" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-[#0B2523]">{businessName}</h2>
                  <p className="text-xs text-[#526562]">Registered Business Entity · Jamaica</p>
                </div>
              </div>
              <span className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-emerald-50 text-emerald-700 text-xs font-bold border border-emerald-200">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Active & Verified
              </span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-1">
                <p className="text-xs font-semibold text-[#526562]">Founder & Proprietor</p>
                <p className="text-sm font-bold text-[#0B2523]">{founderName}</p>
                <p className="text-xs text-[#0F766E] font-mono">{founderEmail}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-1">
                <p className="text-xs font-semibold text-[#526562]">Registration Number</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold font-mono text-[#0B2523]">{regNumber}</p>
                  <button
                    type="button"
                    onClick={() => handleCopy(regNumber, 'reg')}
                    className="text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
                  >
                    {copiedKey === 'reg' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="text-xs text-[#526562]">Registration of Business Names Act</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-1">
                <p className="text-xs font-semibold text-[#526562]">Tax Registration (TRN)</p>
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold font-mono text-[#0B2523]">{trnNumber}</p>
                  <button
                    type="button"
                    onClick={() => handleCopy(trnNumber, 'trn')}
                    className="text-xs font-medium text-[#0F766E] hover:underline cursor-pointer"
                  >
                    {copiedKey === 'trn' ? 'Copied!' : 'Copy'}
                  </button>
                </div>
                <p className="text-xs text-[#526562]">NIS#: {nisNumber}</p>
              </div>

              <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-1">
                <p className="text-xs font-semibold text-[#526562]">Registered Parish / Address</p>
                <p className="text-sm font-semibold text-[#0B2523]">{parish}</p>
                <p className="text-xs text-[#526562]">Official Stamp: October 27, 2026</p>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#E3DAC9] flex items-center justify-between text-xs text-[#526562]">
            <span>Certificate verified from uploaded official PDF record</span>
            <a
              href={certificatePdfUrl}
              download
              className="inline-flex items-center gap-1.5 font-semibold text-[#0B2523] hover:text-[#0F766E] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Download Certificate Copy
            </a>
          </div>
        </div>

        {/* Quick KPI Stats Card */}
        <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] flex flex-col justify-between space-y-6">
          <div>
            <h3 className="text-base font-bold text-[#0B2523] mb-4">Platform Performance</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#0F766E]/10 text-[#0F766E] flex items-center justify-center">
                    <Radio className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#526562]">Live Feeds & Parties</p>
                    <p className="text-sm font-bold text-[#0B2523]">{scenes.length} Locations</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">Live</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#D97706]/10 text-[#D97706] flex items-center justify-center">
                    <Users className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#526562]">Active Watchers</p>
                    <p className="text-sm font-bold text-[#0B2523]">{totalWatchers.toLocaleString()} Online</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#D97706]">Peak</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-[#0B2523]/10 text-[#0B2523] flex items-center justify-center">
                    <DollarSign className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#526562]">AdSense 50/50 Share</p>
                    <p className="text-sm font-bold text-[#0B2523]">${ownerAdsenseShareUsd.toFixed(2)} USD</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-[#0F766E]">Ready</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-indigo-500/10 text-indigo-700 flex items-center justify-center">
                    <TrendingUp className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#526562]">Transport & Shuttle Revenue</p>
                    <p className="text-sm font-bold text-[#0B2523]">${totalBookingRevenue.toFixed(2)} ({totalBookingsCount} Rides)</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-indigo-700">Booked</span>
              </div>

              <div className="flex items-center justify-between p-3.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9]">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-lg bg-amber-500/10 text-amber-700 flex items-center justify-center">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs text-[#526562]">Sound System Royalties</p>
                    <p className="text-sm font-bold text-[#0B2523]">+$0.05 USDC / Song Play</p>
                  </div>
                </div>
                <span className="text-xs font-semibold text-amber-700">Streaming</span>
              </div>
            </div>
          </div>

          <div className="p-3.5 rounded-2xl bg-[#0B2523] text-[#FAF7F0] text-xs space-y-1">
            <p className="font-semibold text-[#F59E0B]">Founder Explorer Profile</p>
            <p className="text-white/80 font-mono text-[11px]">UID: {userProfile?.uid ? userProfile.uid.slice(0, 16) + '...' : 'Not signed in'}</p>
            <p className="text-white/80 font-mono text-[11px]">XP: {userProfile?.xp || 0} · Balance: ${userProfile?.rewardBalanceUsd?.toFixed(2) || '0.00'} USDC</p>
          </div>
        </div>
      </div>

      {/* Founder Cloud Users & Earnings Manager */}
      <FounderUsersEarningsManager
        currentUserUid={userProfile?.uid}
        onSyncSelfProfile={onSyncSelfEarnings}
        onToast={onToast}
      />

      {/* Founder Real Reward Pool & Payout Approvals Desk */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/10 text-emerald-700 flex items-center justify-center">
              <Coins className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-[#0B2523]">
                Founder Payout Approvals & Real Community Pool
              </h3>
              <p className="text-xs text-[#526562]">
                Funded by AdSense 50/50 Split (ca-pub-8228982942202142) & BEZZLE BEZZLE ENT.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs text-[#526562]">Seed / Top-up:</span>
            {[10, 25, 50].map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => onTopUpCommunityPool && onTopUpCommunityPool(amt)}
                className="px-2.5 py-1 text-xs font-semibold bg-[#FAF7F0] border border-[#E3DAC9] hover:border-emerald-500 hover:text-emerald-700 rounded-lg transition-colors cursor-pointer"
              >
                +${amt}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200">
            <p className="text-xs font-medium text-emerald-900">Live Community Pool Balance</p>
            <p className="text-2xl font-bold font-mono text-emerald-800 mt-1">
              ${communityPoolUsd.toFixed(2)} USD
            </p>
            <p className="text-[11px] text-emerald-700 mt-1">Available for visitor crypto, fiat & top-ups</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
            <p className="text-xs font-medium text-[#526562]">AdSense 50% Owner Share</p>
            <p className="text-2xl font-bold font-mono text-[#0B2523] mt-1">
              ${ownerAdsenseShareUsd.toFixed(2)} USD
            </p>
            <p className="text-[11px] text-[#526562] mt-1">Google payment threshold: $100.00</p>
          </div>
          <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9]">
            <p className="text-xs font-medium text-[#526562]">Total Requests Managed</p>
            <p className="text-2xl font-bold font-mono text-[#0B2523] mt-1">
              {payoutRequests.length} Requests
            </p>
            <p className="text-[11px] text-[#526562] mt-1">
              {payoutRequests.filter((p) => p.status === 'Queued').length} pending approval
            </p>
          </div>
        </div>

        {/* Requests Table / Cards */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h4 className="text-sm font-bold text-[#0B2523]">Explorer Payout Requests & Mobile Top-ups</h4>
              <span className="text-[11px] text-[#526562]">
                Pay via your PayPal email (<strong>{FOUNDER_PAYPAL_EMAIL}</strong>) — no API keys needed
              </span>
            </div>
            {payoutRequests.some((p) => p.status !== 'Settled') && (
              <button
                type="button"
                onClick={() => {
                  const csv = buildPayPalPayoutsCsv(payoutRequests);
                  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8' });
                  const url = URL.createObjectURL(blob);
                  const a = document.createElement('a');
                  a.href = url;
                  a.download = 'bezzlepulse_paypal_payouts_batch.csv';
                  document.body.appendChild(a);
                  a.click();
                  document.body.removeChild(a);
                  window.setTimeout(() => URL.revokeObjectURL(url), 4000);
                  onToast?.('Downloaded PayPal Email/Phone Payout Batch CSV.');
                }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-600 hover:bg-sky-700 text-white text-xs font-semibold cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                Export PayPal Email CSV
              </button>
            )}
          </div>

          {payoutRequests.length === 0 ? (
            <div className="p-8 text-center bg-[#FAF7F0] border border-[#E3DAC9] rounded-2xl text-xs text-[#526562]">
              No payout requests submitted yet. When explorers earn and withdraw on the published BezzlePulse app, their requests will appear here for your review and disbursement.
            </div>
          ) : (
            <div className="space-y-2.5 max-h-[360px] overflow-y-auto pr-1">
              {payoutRequests.map((req) => (
                <div
                  key={req.id}
                  className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex flex-wrap items-center justify-between gap-3 text-xs"
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-sm text-[#0B2523]">
                        ${req.amountUsd.toFixed(2)} USD
                      </span>
                      <span className="px-2 py-0.5 rounded font-semibold text-[10px] bg-white border border-[#E3DAC9] text-[#0F766E]">
                        {req.network}
                      </span>
                      <span
                        className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                          req.status === 'Settled'
                            ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                            : 'bg-amber-50 text-amber-800 border border-amber-200'
                        }`}
                      >
                        {req.status}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-[#526562] text-[11px]">
                      <span>Destination:</span>
                      <code className="font-mono bg-white px-1.5 py-0.5 rounded border border-[#E3DAC9] text-[#0B2523]">
                        {req.walletAddress}
                      </code>
                      <button
                        type="button"
                        onClick={() => handleCopy(req.walletAddress, `payout-${req.id}`)}
                        className="text-[#0F766E] hover:underline cursor-pointer flex items-center gap-0.5"
                      >
                        {copiedKey === `payout-${req.id}` ? (
                          <Check className="w-3 h-3 text-emerald-600" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        Copy
                      </button>
                    </div>
                    {req.txHash && (
                      <p className="text-[10px] text-[#526562] font-mono truncate">
                        Receipt: {req.txHash}
                      </p>
                    )}
                  </div>

                  {req.status !== 'Settled' && (
                    <div className="flex items-center gap-2 shrink-0">
                      <a
                        href={buildPayPalSendMoneyUrl()}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleCopy(req.walletAddress, `payout-${req.id}`)}
                        className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold bg-sky-600 hover:bg-sky-700 text-white rounded-lg transition-colors"
                      >
                        Pay via PayPal
                        <ExternalLink className="w-3 h-3" />
                      </a>
                      {onSettlePayout && (
                        <button
                          type="button"
                          onClick={() => void onSettlePayout(req.id)}
                          className="px-3.5 py-1.5 text-xs font-semibold bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] transition-colors cursor-pointer shrink-0"
                        >
                          Mark Disbursed
                        </button>
                      )}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Broadcast Creator Announcement */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] space-y-6">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D97706]/10 text-[#D97706] flex items-center justify-center">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-lg font-bold text-[#0B2523]">Publish Founder Announcement to Live Feeds</h3>
            <p className="text-xs text-[#526562]">Broadcast urgent guestlist notices or event updates across all Jamaican live feeds instantly.</p>
          </div>
        </div>

        <form onSubmit={handleSendAnnouncement} className="space-y-4">
          <div>
            <textarea
              rows={3}
              value={announcementText}
              onChange={(e) => setAnnouncementText(e.target.value)}
              placeholder="e.g. Sunset Sounds Session Negril main stage starting in 15 minutes! Special guest appearance by Bishmeezy..."
              className="w-full rounded-2xl border border-[#E3DAC9] px-4 py-3 text-sm text-[#0B2523] placeholder-[#526562]/60 focus:outline-none focus:ring-2 focus:ring-[#0F766E] bg-[#FAF7F0]"
            />
          </div>
          <div className="flex items-center justify-between">
            <p className="text-xs text-[#526562]">Signed as: {founderName} ({businessName})</p>
            <button
              type="submit"
              disabled={!announcementText.trim()}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs sm:text-sm font-semibold bg-[#0B2523] text-white hover:bg-[#133B37] transition-all disabled:opacity-50 cursor-pointer shadow-sm"
            >
              <Send className="w-4 h-4" />
              Broadcast Announcement
            </button>
          </div>
        </form>
      </div>

      {onPublishVideoFeed && (
        <Mp4FeedUploader onPublishVideoFeed={onPublishVideoFeed} />
      )}

      {/* Managed Catalog Summary (Feeds & Sound System) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Managed Live Feeds */}
        <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] space-y-5">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-base font-bold text-[#0B2523]">Live Feeds & Upcoming Parties ({scenes.length})</h3>
            <div className="flex items-center gap-2">
              {onRefreshFeeds && (
                <button
                  type="button"
                  onClick={onRefreshFeeds}
                  className="text-xs font-semibold text-[#0F766E] bg-[#FAF7F0] border border-[#E3DAC9] hover:border-[#0F766E] px-2.5 py-1 rounded-lg cursor-pointer"
                >
                  Sync All Feeds
                </button>
              )}
              <span className="text-xs font-semibold text-[#0F766E] bg-[#0F766E]/10 px-3 py-1 rounded-full">Jamaica & Diaspora</span>
            </div>
          </div>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
            {scenes.map((scene) => (
              <div key={scene.id} className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <img
                    src={scene.imageUrl}
                    alt={scene.title}
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-xl object-cover shrink-0 border border-[#E3DAC9]"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-semibold text-[#0B2523] truncate">{scene.title}</p>
                    <p className="text-xs text-[#526562] truncate">
                      {scene.location} · {scene.temperatureC}°C {scene.weatherLabel}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <div className="text-right">
                    <p className="text-xs font-bold text-[#0F766E]">{scene.initialWatchers} online</p>
                    <p className="text-[11px] text-[#526562]">{scene.videoUrl ? 'MP4 Video' : scene.category}</p>
                  </div>
                  {scene.isUserUpload && onDeleteVideoFeed && (
                    <button
                      type="button"
                      onClick={() => onDeleteVideoFeed(scene.id)}
                      title={`Remove ${scene.title}`}
                      className="p-1.5 rounded-lg text-[#B91C1C] hover:bg-white border border-transparent hover:border-[#FECACA] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Managed Sound System Tracks */}
        <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-[0_4px_20px_-6px_rgba(11,37,35,0.08)] space-y-5">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0B2523]">Sound System Catalog ({tracks.length} Songs)</h3>
            <span className="text-xs font-semibold text-[#D97706] bg-[#D97706]/10 px-3 py-1 rounded-full">0.05 Credit / Stream</span>
          </div>

          <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
            {tracks.slice(0, 8).map((track) => (
              <div key={track.id} className="p-3.5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  {track.artworkUrl ? (
                    <img
                      src={track.artworkUrl}
                      alt={track.title}
                      referrerPolicy="no-referrer"
                      className="w-11 h-11 rounded-xl object-cover shrink-0 border border-[#E3DAC9]"
                    />
                  ) : (
                    <div className="w-11 h-11 rounded-xl bg-[#071A18] text-[#F59E0B] flex items-center justify-center shrink-0 text-xs font-bold">
                      BEZ
                    </div>
                  )}
                  <div className="min-w-0 space-y-0.5">
                    <p className="text-sm font-semibold text-[#0B2523] truncate">{track.artist} — {track.title}</p>
                    <p className="text-xs text-[#526562] truncate">{track.genre} · {track.bpm} BPM</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="text-xs font-medium text-[#0F766E] bg-white px-2.5 py-1 rounded-lg border border-[#E3DAC9]">
                    Active
                  </span>
                  {onDeleteTrack && (
                    <button
                      type="button"
                      onClick={() => onDeleteTrack(track.id)}
                      title={`Delete ${track.title} from catalog`}
                      className="p-1.5 rounded-lg text-[#B91C1C] hover:bg-white border border-transparent hover:border-[#FECACA] transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
