import { useState } from 'react';
import {
  Activity,
  ArrowRight,
  Award,
  CheckCircle2,
  Coins,
  DollarSign,
  ExternalLink,
  Eye,
  Flame,
  Globe,
  HelpCircle,
  Layers,
  MousePointer,
  Music,
  Radio,
  Search,
  Share2,
  ShieldCheck,
  TrendingUp,
  Tv,
  Users,
  Wallet,
  Zap,
} from 'lucide-react';

interface StreamingMoneyArchitectureExplainerProps {
  onGoToAdsense?: () => void;
  onGoToPayouts?: () => void;
}

export function StreamingMoneyArchitectureExplainer({
  onGoToAdsense,
  onGoToPayouts,
}: StreamingMoneyArchitectureExplainerProps) {
  const [activeTab, setActiveTab] = useState<
    'how_it_works' | 'four_faucets' | 'fair_split' | 'action_plan' | 'search_and_scroll'
  >('search_and_scroll');
  const [calculatorRevenue, setCalculatorRevenue] = useState<number>(500);
  const [calculatorStreams, setCalculatorStreams] = useState<number>(10000);

  // Search & Scroll (Data Usage) simulator state
  const [simVisitors, setSimVisitors] = useState<number>(2500);
  const [simScreensScrolled, setSimScreensScrolled] = useState<number>(8);
  const [simSearchesPerVisitor, setSimSearchesPerVisitor] = useState<number>(2);
  const [simCpm, setSimCpm] = useState<number>(6.5);

  const simTotalImpressions = simVisitors * simScreensScrolled;
  const simDailyAdSenseUsd = Number(((simTotalImpressions / 1000) * simCpm).toFixed(2));
  const simDailySearchUsd = Number((simVisitors * simSearchesPerVisitor * 0.05 * 0.75).toFixed(2));
  const simDailyTotalUsd = Number((simDailyAdSenseUsd + simDailySearchUsd).toFixed(2));
  const simMonthlyTotalUsd = Number((simDailyTotalUsd * 30).toFixed(2));
  const simMonthlyFounderWire = Number((simMonthlyTotalUsd * 0.5).toFixed(2));
  const simMonthlyCommunityPool = Number((simMonthlyTotalUsd * 0.5).toFixed(2));

  const founderKeep = Number((calculatorRevenue * 0.5).toFixed(2));
  const communityPool = Number((calculatorRevenue * 0.5).toFixed(2));
  const ratePerStream = calculatorStreams > 0 ? communityPool / calculatorStreams : 0;

  return (
    <div className="space-y-6 rounded-3xl border-2 border-emerald-400/40 bg-gradient-to-br from-[#061816] via-[#0B2523] to-[#040E10] text-white p-6 sm:p-9 shadow-2xl">
      {/* Title Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/12 pb-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-black uppercase tracking-wider">
            <DollarSign className="w-4 h-4 text-emerald-400" />
            Complete Streaming &amp; Internet Money Blueprint
          </div>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white tracking-tight">
            How Streaming &amp; Search/Scroll Data Generates Real Money
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
            The honest, real-world engine behind internet streaming, mobile data usage, searching, scrolling, and how BezzlePulse distributes real money to users and creators clean &amp; fair.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex flex-wrap items-center gap-2 bg-black/40 p-1.5 rounded-2xl border border-white/10 shrink-0">
          <button
            type="button"
            onClick={() => setActiveTab('search_and_scroll')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'search_and_scroll'
                ? 'bg-amber-400 text-black font-black shadow-md'
                : 'text-amber-300 hover:text-white bg-amber-500/10'
            }`}
          >
            🔥 5. Search &amp; Scroll (Data Usage)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('how_it_works')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'how_it_works'
                ? 'bg-emerald-400 text-black shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            1. Core Concept
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('four_faucets')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'four_faucets'
                ? 'bg-emerald-400 text-black shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            2. The 4 Money Faucets
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('fair_split')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'fair_split'
                ? 'bg-emerald-400 text-black shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            3. The 50/50 Fair Split
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('action_plan')}
            className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
              activeTab === 'action_plan'
                ? 'bg-emerald-400 text-black shadow-md'
                : 'text-white/70 hover:text-white'
            }`}
          >
            4. Action Plan
          </button>
        </div>
      </div>

      {/* TAB 1: Core Concept */}
      {activeTab === 'how_it_works' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="rounded-2xl bg-black/40 border border-white/10 p-5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-amber-400/20 text-amber-300 flex items-center justify-center font-black">
                1
              </div>
              <h3 className="font-bold text-white text-base">Where Does Money Start?</h3>
              <p className="text-xs text-white/75 leading-relaxed">
                Money on the internet never appears out of thin air. It <strong>only</strong> comes from two places: <strong>Advertisers</strong> (companies paying to display ads to viewers) or <strong>Listeners/Subscribers</strong> (people paying subscription fees or buying passes).
              </p>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-400/20 text-emerald-300 flex items-center justify-center font-black">
                2
              </div>
              <h3 className="font-bold text-white text-base">How Streaming Turns Into Cash</h3>
              <p className="text-xs text-white/75 leading-relaxed">
                When someone streams a song or video on your site, they see ads (Google AdSense) or consume content tied to registered ISRCs. The platform (Google, Spotify, YouTube) collects advertising dollars and deposits a cut directly to the owner.
              </p>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/10 p-5 space-y-3">
              <div className="w-10 h-10 rounded-xl bg-teal-400/20 text-teal-300 flex items-center justify-center font-black">
                3
              </div>
              <h3 className="font-bold text-white text-base">How Everyone Gets Paid Fair</h3>
              <p className="text-xs text-white/75 leading-relaxed">
                Rather than hoarding 100% of the ad money, BezzlePulse routes <strong>50% into a Community Pool</strong>. The app calculates every participant&apos;s share based on real verified streams, so everyone gets paid from real deposited money.
              </p>
            </div>
          </div>

          <div className="rounded-2xl bg-emerald-950/60 border border-emerald-400/30 p-5 space-y-3">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              <span>The Golden Rule of Real Internet Payments</span>
            </div>
            <p className="text-xs sm:text-sm text-white/80 leading-relaxed">
              If an app claims to pay users without real advertisers or buyers depositing real money first, that is fake money (simulations). Real internet money works like a water tank: <strong>AdSense &amp; Buyers fill the tank → The 50/50 system opens the tap → Users &amp; Owners withdraw real cash.</strong>
            </p>
          </div>
        </div>
      )}

      {/* TAB 2: The 4 Real Money Faucets */}
      {activeTab === 'four_faucets' && (
        <div className="space-y-6 animate-fadeIn">
          <p className="text-xs sm:text-sm text-white/75">
            These are the 4 real-world faucets that legally pump revenue into your BezzlePulse ecosystem:
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Faucet 1: AdSense */}
            <div className="rounded-2xl bg-black/40 border border-emerald-400/30 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-emerald-300 bg-emerald-500/20 px-2.5 py-1 rounded-lg border border-emerald-400/30">
                    FAUCET 1 · ACTIVE NOW
                  </span>
                  <span className="text-xs font-mono text-emerald-300">Live on Site</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Globe className="w-5 h-5 text-emerald-400" />
                  Google AdSense Display &amp; Video Ads
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  Companies pay Google to display ads on websites. Every 1,000 visitors who browse your pages, stream music, or watch videos generate ad impressions (CPM). Google gives you ~68% of that ad spend.
                </p>
                <div className="text-[11px] font-mono text-emerald-200/90 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  Status: Publisher ID <code>ca-pub-8228982942202142</code> is integrated on bezzlepulse.tech.
                </div>
              </div>
              {onGoToAdsense && (
                <button
                  type="button"
                  onClick={onGoToAdsense}
                  className="inline-flex items-center gap-2 text-xs font-bold text-amber-300 hover:text-amber-200 cursor-pointer pt-2"
                >
                  <span>Manage AdSense Slots</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Faucet 2: DSP Music Distributors */}
            <div className="rounded-2xl bg-black/40 border border-white/12 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-teal-300 bg-teal-500/20 px-2.5 py-1 rounded-lg border border-teal-400/30">
                    FAUCET 2 · DIGITAL STREAMING (DSP)
                  </span>
                  <span className="text-xs font-mono text-amber-300">Spotify / Apple / TikTok</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Music className="w-5 h-5 text-teal-400" />
                  DSP Royalties via Music Distributors
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  When you upload original tracks (like Owna Gun Riddim, More Money, Trapaneur tracks) to a distributor (DistroKid, Symphonic, TuneCore), they send the audio to Spotify, Apple Music, and Amazon. Every stream pays approximately $0.003 - $0.005.
                </p>
                <div className="text-[11px] text-white/60 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  How it connects: The distributor collects streaming checks monthly and wires them to your bank.
                </div>
              </div>
              <a
                href="https://distrokid.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-teal-300 hover:text-teal-200"
              >
                <span>DistroKid Official ($22/yr to distribute unlimited songs)</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Faucet 3: YouTube Monetization */}
            <div className="rounded-2xl bg-black/40 border border-white/12 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-red-300 bg-red-500/20 px-2.5 py-1 rounded-lg border border-red-400/30">
                    FAUCET 3 · VIDEO MONETIZATION
                  </span>
                  <span className="text-xs font-mono text-red-300">YouTube Partner</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Tv className="w-5 h-5 text-red-400" />
                  YouTube Channel Ads &amp; Content ID
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  When you upload music videos, interviews, and live dances to your official YouTube channel, YouTube runs video ads. Furthermore, YouTube Content ID scans the entire world for anyone using your songs and pays you for their views.
                </p>
                <div className="text-[11px] text-white/60 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  How it connects: YouTube earnings automatically roll into your Google AdSense account.
                </div>
              </div>
              <a
                href="https://studio.youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-bold text-red-300 hover:text-red-200"
              >
                <span>YouTube Studio &amp; Partner Program</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Faucet 4: Direct Commerce */}
            <div className="rounded-2xl bg-black/40 border border-white/12 p-5 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 bg-amber-500/20 px-2.5 py-1 rounded-lg border border-amber-400/30">
                    FAUCET 4 · DIRECT SALES &amp; TICKETS
                  </span>
                  <span className="text-xs font-mono text-emerald-300">100% Margin</span>
                </div>
                <h3 className="font-display text-lg font-bold text-white flex items-center gap-2">
                  <Coins className="w-5 h-5 text-amber-400" />
                  Merch, VIP Shuttles &amp; Sponsor Promos
                </h3>
                <p className="text-xs text-white/75 leading-relaxed">
                  Selling physical merchandise (Bishmeezy Bee Head Tee), tourist airport shuttle bookings, VIP passes, and sponsored party banners generates direct cash immediately with zero middleman royalty deductions.
                </p>
                <div className="text-[11px] text-white/60 bg-white/5 p-2.5 rounded-xl border border-white/10">
                  How it connects: In-app booking system logs bookings and collects payments directly.
                </div>
              </div>
              <span className="text-xs font-bold text-amber-300">
                Built directly into BezzlePulse Transport &amp; Fashion Hub
              </span>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: The 50/50 Fair Split */}
      {activeTab === 'fair_split' && (
        <div className="space-y-6 animate-fadeIn">
          <div className="rounded-2xl bg-black/50 border border-white/12 p-5 space-y-4">
            <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Interactive Community Pool &amp; Stream Value Calculator
            </h3>
            <p className="text-xs text-white/75 leading-relaxed">
              Test how real money received from AdSense or sponsors splits between the Owner and the Community Pool, and how much each stream pays out clean and fair:
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-emerald-300 block">
                  Total Real Revenue Received (USD)
                </label>
                <input
                  type="number"
                  min={10}
                  step={10}
                  value={calculatorRevenue}
                  onChange={(e) => setCalculatorRevenue(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-emerald-400"
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-amber-300 block">
                  Total Verified Streams by Community
                </label>
                <input
                  type="number"
                  min={100}
                  step={100}
                  value={calculatorStreams}
                  onChange={(e) => setCalculatorStreams(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
              <div className="rounded-xl bg-emerald-500/15 border border-emerald-400/30 p-4 text-center">
                <p className="text-[10px] uppercase font-bold text-emerald-300">Founder &amp; Platform Keep (50%)</p>
                <p className="font-mono text-2xl font-black text-white mt-1">${founderKeep.toFixed(2)}</p>
                <p className="text-[10px] text-white/60 mt-0.5">Your profit &amp; infrastructure</p>
              </div>

              <div className="rounded-xl bg-amber-500/15 border border-amber-400/30 p-4 text-center">
                <p className="text-[10px] uppercase font-bold text-amber-300">Community Pool (50%)</p>
                <p className="font-mono text-2xl font-black text-white mt-1">${communityPool.toFixed(2)}</p>
                <p className="text-[10px] text-white/60 mt-0.5">Distributed to users</p>
              </div>

              <div className="rounded-xl bg-teal-500/15 border border-teal-400/30 p-4 text-center">
                <p className="text-[10px] uppercase font-bold text-teal-300">Exact Value Per Stream</p>
                <p className="font-mono text-2xl font-black text-teal-300 mt-1">${ratePerStream.toFixed(4)}</p>
                <p className="text-[10px] text-white/60 mt-0.5">Per verified song play</p>
              </div>
            </div>

            <p className="text-[11px] text-white/70 leading-relaxed border-t border-white/10 pt-3">
              <strong>Why this makes everyone happy:</strong> When traffic and views grow, the real money pool grows. Because payouts are calculated proportionally, you never go into debt and participants always receive 100% real, funded money.
            </p>
          </div>
        </div>
      )}

      {/* TAB 4: Step-by-Step Action Plan */}
      {activeTab === 'action_plan' && (
        <div className="space-y-5 animate-fadeIn">
          <p className="text-xs sm:text-sm text-white/75">
            Here is your exact checklist to turn on all money streams and let the system run smoothly:
          </p>

          <div className="space-y-3">
            <div className="rounded-2xl bg-black/40 border border-white/12 p-4 flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-xl bg-emerald-400 text-black flex items-center justify-center font-black shrink-0">
                1
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-white">Drive Traffic to bezzlepulse.tech (AdSense Generates Real Cash)</h4>
                <p className="text-xs text-white/75 leading-relaxed">
                  Share your link on WhatsApp, Facebook groups, TikTok, and Instagram. Every visitor who listens to music or browses videos generates real ad impressions with your connected Google AdSense (<code>ca-pub-8228982942202142</code>).
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/12 p-4 flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-xl bg-teal-400 text-black flex items-center justify-center font-black shrink-0">
                2
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-white">Upload Your Original Masters to DistroKid or TuneCore</h4>
                <p className="text-xs text-white/75 leading-relaxed">
                  Sign up on <a href="https://distrokid.com" target="_blank" rel="noopener noreferrer" className="text-teal-300 underline font-semibold">DistroKid</a> ($22.99/yr) or TuneCore. Upload your official songs (Owna Gun, Trapaneur, etc.) and enter your ISRC codes. They deliver your songs to Spotify, Apple Music, and TikTok, collect the streaming royalties, and wire them to your bank account.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/12 p-4 flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-xl bg-red-400 text-black flex items-center justify-center font-black shrink-0">
                3
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-white">Enable Monetization on Your Official YouTube Channel</h4>
                <p className="text-xs text-white/75 leading-relaxed">
                  Ensure your Bishmeezy / Bezzle Bezzle Ent channel meets YouTube Partner Program criteria (1,000 subscribers and 4,000 watch hours). Once linked to your AdSense account, all video views generate ad revenue that Google pays you directly.
                </p>
              </div>
            </div>

            <div className="rounded-2xl bg-black/40 border border-white/12 p-4 flex items-start gap-3.5">
              <div className="w-8 h-8 rounded-xl bg-amber-400 text-black flex items-center justify-center font-black shrink-0">
                4
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-sm text-white">Log Real Payouts in the Creator Dashboard to Fund the Community</h4>
                <p className="text-xs text-white/75 leading-relaxed">
                  When Google deposits your AdSense earnings into your bank account, open your private Creator Dashboard, enter the received amount into the <strong>AdSense-First Fair Pool Calculator</strong>, and log the 50% Community share. The system marks participant reward requests ready to disburse!
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {onGoToPayouts && (
              <button
                type="button"
                onClick={onGoToPayouts}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-400 text-black text-xs sm:text-sm font-black hover:brightness-105 cursor-pointer shadow-md"
              >
                <Wallet className="w-4 h-4" />
                <span>Go to Payouts Console</span>
              </button>
            )}
            {onGoToAdsense && (
              <button
                type="button"
                onClick={onGoToAdsense}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 text-white hover:bg-white/20 border border-white/20 text-xs sm:text-sm font-bold cursor-pointer"
              >
                <span>AdSense 50/50 Settings</span>
              </button>
            )}
          </div>
        </div>
      )}

      {/* TAB 5: Search & Scroll (Data Usage) Money Engine */}
      {activeTab === 'search_and_scroll' && (
        <div className="space-y-6 animate-fadeIn">
          {/* Direct Q&A Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-amber-950/70 via-black to-emerald-950/60 border border-amber-400/40 p-5 space-y-3 shadow-xl">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/30 text-xs font-black uppercase">
                Direct Answer
              </span>
              <h3 className="text-base sm:text-lg font-bold text-white">
                How People Searching &amp; Scrolling Data Turns Into Real Cash on Your Site
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1 text-xs text-white/80 leading-relaxed">
              <div className="rounded-xl bg-black/40 border border-white/10 p-3.5 space-y-1.5">
                <p className="font-bold text-amber-300 text-sm flex items-center gap-1.5">
                  <Activity className="w-4 h-4" /> The Truth About &ldquo;Data Usage&rdquo;
                </p>
                <p>
                  Mobile phone carriers (like Digicel, Flow, Verizon) charge consumers for mobile internet data, but they <strong>do not pay websites</strong> for the data consumed.
                </p>
                <p className="text-white/60 text-[11px] pt-1">
                  Instead, &ldquo;high data usage&rdquo; on your site means users are watching video reels, listening to music streams, and scrolling pages for hours. That <strong>dwell time</strong> is what Google AdSense and advertisers pay you top-dollar for!
                </p>
              </div>

              <div className="rounded-xl bg-black/40 border border-white/10 p-3.5 space-y-1.5">
                <p className="font-bold text-emerald-300 text-sm flex items-center gap-1.5">
                  <Eye className="w-4 h-4" /> How Scrolling &amp; Searching Pays
                </p>
                <p>
                  <strong>1. Scrolling = Viewable Impressions (CPM):</strong> Every screen a user scrolls past loads in-feed ad units. 1,000 users scrolling 8 screens = 8,000 ad impressions paying you real AdSense cash.
                </p>
                <p>
                  <strong>2. Searching = Commercial Clicks (CPC):</strong> When users search for tracks, dance crews, travel, or trading apps, Google serves targeted pay-per-click ads ($0.50 &ndash; $3.00+ per click).
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Search & Scroll Revenue Simulator */}
          <div className="rounded-2xl bg-black/50 border border-white/12 p-5 space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-amber-400" />
                  Live Search, Scroll &amp; Data Traffic Revenue Simulator
                </h3>
                <p className="text-xs text-white/70 mt-0.5">
                  Adjust your expected daily traffic below to see how scrolling and searching generate monthly bank wire revenue:
                </p>
              </div>
              <span className="text-[11px] font-mono text-emerald-300 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20">
                50% Founder / 50% Community Formula
              </span>
            </div>

            {/* Controls Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/80 block">
                  Daily Active Visitors
                </label>
                <input
                  type="number"
                  min={100}
                  step={250}
                  value={simVisitors}
                  onChange={(e) => setSimVisitors(Math.max(10, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <span className="text-[10px] text-white/50 block">People browsing the site daily</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/80 block">
                  Screens Scrolled Per User
                </label>
                <input
                  type="number"
                  min={1}
                  max={50}
                  value={simScreensScrolled}
                  onChange={(e) => setSimScreensScrolled(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <span className="text-[10px] text-white/50 block">Depth of feed &amp; video scrolling</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/80 block">
                  Searches Per User
                </label>
                <input
                  type="number"
                  min={0}
                  max={20}
                  value={simSearchesPerVisitor}
                  onChange={(e) => setSimSearchesPerVisitor(Math.max(0, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <span className="text-[10px] text-white/50 block">Queries for music, artists, brokers</span>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-white/80 block">
                  Estimated eCPM ($ / 1k views)
                </label>
                <input
                  type="number"
                  min={1}
                  step={0.5}
                  value={simCpm}
                  onChange={(e) => setSimCpm(Math.max(1, Number(e.target.value)))}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white text-black font-bold text-sm focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
                <span className="text-[10px] text-white/50 block">Ad rate ($4.00 - $12.00 typical)</span>
              </div>
            </div>

            {/* Output Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 pt-2">
              <div className="rounded-xl bg-white/5 border border-white/10 p-3.5 text-center">
                <p className="text-[10px] uppercase font-bold text-white/60">Daily Ad Impressions</p>
                <p className="font-mono text-xl sm:text-2xl font-black text-white mt-1">
                  {simTotalImpressions.toLocaleString()}
                </p>
                <p className="text-[10px] text-white/50 mt-0.5">Loaded through scrolling</p>
              </div>

              <div className="rounded-xl bg-amber-500/15 border border-amber-400/30 p-3.5 text-center">
                <p className="text-[10px] uppercase font-bold text-amber-300">Daily Total Gross</p>
                <p className="font-mono text-xl sm:text-2xl font-black text-amber-300 mt-1">
                  ${simDailyTotalUsd.toFixed(2)}
                </p>
                <p className="text-[10px] text-amber-200/70 mt-0.5">AdSense + Search clicks</p>
              </div>

              <div className="rounded-xl bg-emerald-500/20 border border-emerald-400/40 p-3.5 text-center shadow-lg">
                <p className="text-[10px] uppercase font-bold text-emerald-300">Founder Wire (50%)</p>
                <p className="font-mono text-xl sm:text-2xl font-black text-white mt-1">
                  ${simMonthlyFounderWire.toLocaleString()} <span className="text-xs font-normal text-white/70">/mo</span>
                </p>
                <p className="text-[10px] text-emerald-200 mt-0.5">Wired directly to your bank</p>
              </div>

              <div className="rounded-xl bg-indigo-500/20 border border-indigo-400/40 p-3.5 text-center shadow-lg">
                <p className="text-[10px] uppercase font-bold text-indigo-300">Community Pool (50%)</p>
                <p className="font-mono text-xl sm:text-2xl font-black text-indigo-200 mt-1">
                  ${simMonthlyCommunityPool.toLocaleString()} <span className="text-xs font-normal text-white/70">/mo</span>
                </p>
                <p className="text-[10px] text-indigo-200/70 mt-0.5">Auto-disbursed by Autopilot</p>
              </div>
            </div>

            {/* How It Benefits Everyone */}
            <div className="rounded-xl bg-black/40 border border-white/10 p-4 space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-400">
                How This Is Already Live on Your Site:
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-[11px] text-white/75">
                <div className="rounded-lg bg-white/5 p-2.5 border border-white/5 space-y-1">
                  <span className="font-bold text-white block">1. Global Scroll &amp; Earn Bar</span>
                  <span>Pays users +20 BP (&plus;$0.02) for scrolling, giving them an incentive to explore every billboard, scene, and video.</span>
                </div>
                <div className="rounded-lg bg-white/5 p-2.5 border border-white/5 space-y-1">
                  <span className="font-bold text-white block">2. In-Feed AdSense Slots</span>
                  <span>Google AdSense ID (ca-pub-8228982942202142) is connected to capture every view as users scroll past.</span>
                </div>
                <div className="rounded-lg bg-white/5 p-2.5 border border-white/5 space-y-1">
                  <span className="font-bold text-white block">3. 24/7 Autopilot Disbursement</span>
                  <span>Once Google deposits the ad money into your bank, the Autopilot engine automatically pays out active scrollers and creators.</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
