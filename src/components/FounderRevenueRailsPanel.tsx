import { useEffect, useState } from 'react';
import {
  AlertTriangle,
  Bot,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  Globe,
  Layers,
  Lock,
  Music,
  Plus,
  ShieldCheck,
  Trash2,
  Wallet,
  Zap,
} from 'lucide-react';
import type { PayoutRequest } from '../types';
import { StreamingMoneyArchitectureExplainer } from './StreamingMoneyArchitectureExplainer';

interface FounderRevenueRailsPanelProps {
  ownerAdsenseShareUsd: number;
  communityPoolUsd: number;
  totalBookingRevenue: number;
  payoutRequests: PayoutRequest[];
  onTopUpCommunityPool?: (amountUsd: number) => void;
  onSettlePayout?: (payoutId: string) => Promise<void>;
  onToast?: (msg: string) => void;
}

interface RailStatus {
  stripe: boolean;
  paypal: boolean;
  web3Treasury: boolean;
  liveDisbursementActive: boolean;
}

interface RevenueSourceItem {
  id: string;
  name: string;
  category: 'Data & Ads' | 'Royalties & PROs' | 'Commerce' | 'Web3 & Payouts';
  description: string;
  statusLabel: string;
  configured?: boolean;
  setupNote: string;
  portalUrl: string;
}

interface ManagedSite {
  id: string;
  domain: string;
  label: string;
  rail: string;
  notes: string;
}

const DEFAULT_SITES: ManagedSite[] = [
  {
    id: 'site-bezzlepulse',
    domain: 'https://bezzlepulse.tech',
    label: 'BezzlePulse Main Hub',
    rail: 'AdSense (ca-pub-8228982942202142)',
    notes: 'Primary hub. Live Stripe/PayPal/Web3 treasury keys pending server setup.',
  },
  {
    id: 'site-orizen',
    domain: 'https://orizenglobal.com',
    label: 'Orize’n Global',
    rail: 'OG Radio & Catalog',
    notes: 'Music streams & covers hosted on Orize’n Global. Link distributor CSVs for master royalties.',
  },
];

const STORAGE_KEY_SITES = 'bezzlepulse_founder_sites_v1';
const STORAGE_KEY_SPLIT = 'bezzlepulse_founder_split_pct_v1';

const REVENUE_SOURCES: RevenueSourceItem[] = [
  {
    id: 'adsense',
    name: 'Google AdSense',
    category: 'Data & Ads',
    description: 'Real display ad impressions & clicks from site visitors.',
    statusLabel: 'Publisher ID Configured',
    configured: true,
    setupNote: 'Active on site (ca-pub-8228982942202142). Verify ads.txt & payouts in your AdSense account.',
    portalUrl: 'https://www.google.com/adsense/start/',
  },
  {
    id: 'bandwidth-optin',
    name: 'Opt-In Data / Bandwidth Networks (e.g. Honeygain / PacketStream)',
    category: 'Data & Ads',
    description: 'Pays publishers/users only when they explicitly opt in to share unused bandwidth.',
    statusLabel: 'Account & Consent Required',
    configured: false,
    setupNote: 'Sign up directly, add your API/publisher key to server secrets, and obtain explicit visitor opt-in consent before loading any SDK.',
    portalUrl: 'https://www.honeygain.com/',
  },
  {
    id: 'direct-sponsors',
    name: 'Direct Sponsorships & Promos',
    category: 'Commerce',
    description: 'Paid featured events, shoutouts, banners, and brand integrations.',
    statusLabel: 'Manual Invoice / Stripe Ready',
    configured: false,
    setupNote: 'Collect payment through your verified Stripe or PayPal business account before marking a slot active.',
    portalUrl: 'https://dashboard.stripe.com/',
  },
  {
    id: 'jacap',
    name: 'JACAP (Jamaica PRO)',
    category: 'Royalties & PROs',
    description: 'Collects Jamaican public performance & broadcast royalties for songwriters/publishers.',
    statusLabel: 'Registration Required',
    configured: false,
    setupNote: 'Register works & ISRCs directly inside JACAP to collect broadcast performance royalties.',
    portalUrl: 'https://jacapjamaica.com/',
  },
  {
    id: 'soundexchange',
    name: 'SoundExchange',
    category: 'Royalties & PROs',
    description: 'Collects digital performance royalties for sound recording owners & featured artists.',
    statusLabel: 'Registration Required',
    configured: false,
    setupNote: 'Connect your master recordings and payee tax info directly with SoundExchange.',
    portalUrl: 'https://www.soundexchange.com/',
  },
  {
    id: 'mlc',
    name: 'The MLC (Mechanical Licensing Collective)',
    category: 'Royalties & PROs',
    description: 'Collects US streaming mechanical royalties for songwriters & music publishers.',
    statusLabel: 'Registration Required',
    configured: false,
    setupNote: 'Submit musical works with ISRC/ISWC codes to receive real monthly mechanical statements.',
    portalUrl: 'https://www.themlc.com/',
  },
  {
    id: 'ascap-bmi',
    name: 'ASCAP / BMI',
    category: 'Royalties & PROs',
    description: 'Global writer & publisher performance royalties for streaming, TV, and radio.',
    statusLabel: 'Registration Required',
    configured: false,
    setupNote: 'Link publisher account statements to reconcile real payouts inside this ledger.',
    portalUrl: 'https://www.ascap.com/',
  },
  {
    id: 'distributor',
    name: 'Music Distributor (DistroKid / Symphonic / TuneCore)',
    category: 'Royalties & PROs',
    description: 'Collects master streaming royalties from Spotify, Apple Music, YouTube Content ID, and TikTok.',
    statusLabel: 'Statement Upload Needed',
    configured: false,
    setupNote: 'Track ISRCs (e.g. More Money, World Peace, What A Hell) in your distributor account to withdraw real earnings.',
    portalUrl: 'https://distrokid.com/',
  },
];

export function FounderRevenueRailsPanel({
  ownerAdsenseShareUsd,
  communityPoolUsd,
  totalBookingRevenue,
  payoutRequests,
  onTopUpCommunityPool,
  onSettlePayout,
  onToast,
}: FounderRevenueRailsPanelProps) {
  const [railStatus, setRailStatus] = useState<RailStatus | null>(null);

  const STORAGE_KEY_AUTOPILOT = 'bezzlepulse_autopilot_agent_v1';
  const [autopilotActive, setAutopilotActive] = useState<boolean>(() => {
    try {
      const val = localStorage.getItem(STORAGE_KEY_AUTOPILOT);
      return val === null ? true : val === 'true'; // Default ON for 24/7 autonomous operation
    } catch {
      return true;
    }
  });

  const [autopilotStatus, setAutopilotStatus] = useState<string>('Autopilot Active · 24/7 Agent Monitoring');
  const [autoSettledCount, setAutoSettledCount] = useState<number>(0);

  const handleToggleAutopilot = () => {
    const next = !autopilotActive;
    setAutopilotActive(next);
    try {
      localStorage.setItem(STORAGE_KEY_AUTOPILOT, String(next));
    } catch {
      // ignore
    }
    onToast?.(
      next
        ? '🤖 24/7 Autonomous Autopilot Mode ENABLED: Participant claims will be disbursed automatically without manual authorization.'
        : '⏸️ Autopilot Paused: Manual founder authorization required for each claim.',
    );
  };

  useEffect(() => {
    if (!autopilotActive || !onSettlePayout) return;
    const queued = payoutRequests.filter((p) => p.status === 'Queued');
    if (queued.length === 0) {
      setAutopilotStatus('Queue clear · 0 pending participant claims');
      return;
    }

    setAutopilotStatus(`Agent auto-processing: ${queued.length} queued claim(s)...`);
    let cancelled = false;

    const runBatch = async () => {
      let count = 0;
      for (const req of queued.slice(0, 5)) {
        if (cancelled) break;
        try {
          await onSettlePayout(req.id);
          count++;
        } catch {
          break;
        }
      }
      if (!cancelled) {
        if (count > 0) {
          setAutoSettledCount((prev) => prev + count);
          onToast?.(`🤖 Autonomous Autopilot: Auto-settled ${count} queued participant claim(s).`);
        }
        setAutopilotStatus(`Active · Last batch settled at ${new Date().toLocaleTimeString()}`);
      }
    };

    const timer = window.setTimeout(() => {
      void runBatch();
    }, 2500);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [autopilotActive, payoutRequests, onSettlePayout]);

  const [ownerSplitPct, setOwnerSplitPct] = useState<number>(() => {
    try {
      const saved = Number(localStorage.getItem(STORAGE_KEY_SPLIT));
      if (Number.isFinite(saved) && saved >= 10 && saved <= 90) return saved;
    } catch {
      // ignore
    }
    return 50;
  });

  const [sites, setSites] = useState<ManagedSite[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_SITES);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore
    }
    return DEFAULT_SITES;
  });

  const [newDomain, setNewDomain] = useState('');
  const [newLabel, setNewLabel] = useState('');
  const [newRail, setNewRail] = useState('');
  const [adsenseDepositInput, setAdsenseDepositInput] = useState('');
  const [totalPlaysInput, setTotalPlaysInput] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/payouts/status', { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (active && data?.ok) {
          setRailStatus({
            stripe: Boolean(data.stripe),
            paypal: Boolean(data.paypal),
            web3Treasury: Boolean(data.web3Treasury),
            liveDisbursementActive: Boolean(data.liveDisbursementActive),
          });
        }
      })
      .catch(() => {
        // leave null
      });
    return () => {
      active = false;
    };
  }, []);

  const queuedTotalUsd = payoutRequests
    .filter((p) => p.status !== 'Settled')
    .reduce((sum, p) => sum + p.amountUsd, 0);
  const settledTotalUsd = payoutRequests
    .filter((p) => p.status === 'Settled')
    .reduce((sum, p) => sum + p.amountUsd, 0);

  const trackedLedgerGross = Number(
    (ownerAdsenseShareUsd + communityPoolUsd + totalBookingRevenue).toFixed(2),
  );
  const splitOwnerUsd = Number(((trackedLedgerGross * ownerSplitPct) / 100).toFixed(2));
  const splitParticipantUsd = Number((trackedLedgerGross - splitOwnerUsd).toFixed(2));

  const handleSplitChange = (pct: number) => {
    setOwnerSplitPct(pct);
    try {
      localStorage.setItem(STORAGE_KEY_SPLIT, String(pct));
    } catch {
      // ignore
    }
  };

  const parsedDepositUsd = Number(adsenseDepositInput);
  const hasValidDeposit = Number.isFinite(parsedDepositUsd) && parsedDepositUsd > 0;
  const depositOwnerUsd = hasValidDeposit
    ? Number(((parsedDepositUsd * ownerSplitPct) / 100).toFixed(2))
    : 0;
  const depositPoolUsd = hasValidDeposit
    ? Number((parsedDepositUsd - depositOwnerUsd).toFixed(2))
    : 0;
  const parsedPlays = Math.floor(Number(totalPlaysInput));
  const realPerPlayUsd =
    hasValidDeposit && Number.isFinite(parsedPlays) && parsedPlays > 0
      ? depositPoolUsd / parsedPlays
      : null;

  const handleRecordAdsensePool = (e: React.FormEvent) => {
    e.preventDefault();
    if (!hasValidDeposit || depositPoolUsd <= 0) {
      onToast?.('Enter the real USD amount received from Google AdSense first.');
      return;
    }
    onTopUpCommunityPool?.(depositPoolUsd);
    setAdsenseDepositInput('');
    onToast?.(
      `Recorded $${depositPoolUsd.toFixed(2)} to Community Pool (${100 - ownerSplitPct}% of $${parsedDepositUsd.toFixed(2)} real AdSense payout).`,
    );
  };

  const handleAddSite = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanDomain = newDomain.trim();
    const cleanLabel = newLabel.trim();
    if (!cleanDomain || !cleanLabel) {
      onToast?.('Enter both a site domain and label.');
      return;
    }
    const next: ManagedSite[] = [
      ...sites,
      {
        id: `site-${Date.now()}`,
        domain: cleanDomain.startsWith('http') ? cleanDomain : `https://${cleanDomain}`,
        label: cleanLabel,
        rail: newRail.trim() || 'Pending Setup',
        notes: 'Added to private founder portfolio.',
      },
    ];
    setSites(next);
    try {
      localStorage.setItem(STORAGE_KEY_SITES, JSON.stringify(next));
    } catch {
      // ignore
    }
    setNewDomain('');
    setNewLabel('');
    setNewRail('');
    onToast?.('Added site to your private founder portfolio.');
  };

  const handleRemoveSite = (id: string) => {
    const next = sites.filter((s) => s.id !== id);
    setSites(next);
    try {
      localStorage.setItem(STORAGE_KEY_SITES, JSON.stringify(next));
    } catch {
      // ignore
    }
    onToast?.('Removed site from portfolio.');
  };

  return (
    <section
      aria-label="Private Founder Revenue, Royalty & Payout Rails"
      className="rounded-3xl border-2 border-[#071A18] bg-gradient-to-br from-[#071A18] via-[#0B2523] to-[#111] text-white p-6 sm:p-8 shadow-2xl space-y-6"
    >
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/15 pb-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/40 text-[11px] font-black uppercase tracking-wider text-amber-300">
            <Lock className="w-3.5 h-3.5" />
            Private Founder Only · Hidden From Public Users
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Monetization, Data &amp; Royalty Rails Console
          </h2>
          <p className="text-xs sm:text-sm text-white/75 max-w-2xl leading-relaxed">
            Private control center for <strong>uglyhead777@gmail.com</strong> / <strong>breedd520n@gmail.com</strong>. Track real payout rail connections, music royalty collection portals, opt-in data/ad monetization sources, and your owner vs. participant split ledger—with zero fake balances or simulated transfers.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 shrink-0 text-center">
          <div className="rounded-xl bg-black/50 border border-white/10 px-3 py-2.5">
            <p className="text-[10px] uppercase text-white/60">Stripe</p>
            <p
              className={`text-xs font-black mt-0.5 ${
                railStatus?.stripe ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {railStatus?.stripe ? 'Live' : 'Not Set'}
            </p>
          </div>
          <div className="rounded-xl bg-black/50 border border-white/10 px-3 py-2.5">
            <p className="text-[10px] uppercase text-white/60">PayPal</p>
            <p
              className={`text-xs font-black mt-0.5 ${
                railStatus?.paypal ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {railStatus?.paypal ? 'Live' : 'Not Set'}
            </p>
          </div>
          <div className="rounded-xl bg-black/50 border border-white/10 px-3 py-2.5">
            <p className="text-[10px] uppercase text-white/60">Web3 USDC</p>
            <p
              className={`text-xs font-black mt-0.5 ${
                railStatus?.web3Treasury ? 'text-emerald-400' : 'text-amber-300'
              }`}
            >
              {railStatus?.web3Treasury ? 'Live' : 'Not Set'}
            </p>
          </div>
        </div>
      </div>

      {/* 24/7 AUTONOMOUS AUTOPILOT DISBURSEMENT ENGINE */}
      <div className="rounded-2xl bg-gradient-to-br from-indigo-950/70 via-purple-950/50 to-black border border-indigo-500/30 p-5 space-y-4 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start sm:items-center gap-3">
            <div className="relative p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-400/30 text-indigo-300">
              <Bot className="w-5 h-5" />
              {autopilotActive && (
                <span className="absolute -top-1 -right-1 flex h-3 w-3">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                </span>
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  24/7 Autonomous Autopilot Disbursement Engine
                </h3>
                <span
                  className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider ${
                    autopilotActive
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-zinc-800 text-zinc-400 border border-zinc-700'
                  }`}
                >
                  {autopilotActive ? 'Agent Online · Auto-Run' : 'Agent Paused'}
                </span>
              </div>
              <p className="text-xs text-white/70 mt-0.5">
                Automatically monitors queued participant payout claims and disburses them from the Community Pool 50/50 split without manual founder clicks.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleToggleAutopilot}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                autopilotActive
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30'
                  : 'bg-emerald-500 text-black hover:bg-emerald-400 font-black'
              }`}
            >
              {autopilotActive ? 'Pause Autopilot' : 'Resume Autopilot'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2 border-t border-white/10">
          <div className="rounded-xl bg-black/40 border border-white/10 p-3">
            <p className="text-[10px] uppercase font-bold text-white/50">Agent Status</p>
            <p className="text-xs font-mono text-indigo-300 font-bold mt-1 truncate">
              {autopilotStatus}
            </p>
          </div>
          <div className="rounded-xl bg-black/40 border border-white/10 p-3">
            <p className="text-[10px] uppercase font-bold text-white/50">Auto-Settled Claims</p>
            <p className="text-xs font-mono text-emerald-400 font-black mt-1">
              {autoSettledCount} claims processed autonomously
            </p>
          </div>
          <div className="rounded-xl bg-black/40 border border-white/10 p-3">
            <p className="text-[10px] uppercase font-bold text-white/50">Community Pool Balance</p>
            <p className="text-xs font-mono text-white font-black mt-1">
              ${communityPoolUsd.toFixed(2)} USD ready for split
            </p>
          </div>
        </div>

        {/* DIRECT ANSWER: ADSENSE WALLET ADDRESS QUESTION */}
        <div className="rounded-xl bg-amber-500/10 border border-amber-400/30 p-4 space-y-2">
          <div className="flex items-start gap-2.5">
            <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="space-y-1">
              <h4 className="text-xs sm:text-sm font-bold text-amber-200">
                Important: Do NOT give a crypto wallet address to Google AdSense!
              </h4>
              <p className="text-xs text-white/80 leading-relaxed">
                Google AdSense strictly does <strong>NOT</strong> accept cryptocurrency wallets (no Bitcoin, Ethereum, Solana, or Web3 addresses). AdSense only pays out through <strong>Direct Bank Wire / Electronic Funds Transfer (EFT)</strong> directly to a verified bank account in your name or registered business (e.g. Scotiabank, NCB, JN Bank, or US bank). Attempting to input a crypto wallet into AdSense will be rejected and could freeze your earnings.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[11px] text-white/70">
                <div className="rounded-lg bg-black/30 border border-white/5 p-2">
                  <span className="font-bold text-emerald-300">✓ How Money Enters:</span> Google AdSense and music distributors (DistroKid/TuneCore) wire payments directly into your bank account on the 21st of each month.
                </div>
                <div className="rounded-lg bg-black/30 border border-white/5 p-2">
                  <span className="font-bold text-indigo-300">✓ How Autopilot Works:</span> When money is wired in, allocate the 50% Community Pool here. The Autopilot Agent will automatically disburse participant payouts 24/7 without you having to be online.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Real Recorded Ledger & Owner / Participant Split Calculator */}
      <div className="rounded-2xl bg-black/45 border border-white/12 p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-emerald-400" />
            <h3 className="text-sm sm:text-base font-bold text-white">
              Recorded Ledger &amp; Split Calculator (Owner vs. Participants)
            </h3>
          </div>
          <span className="text-[11px] font-mono text-white/60">
            Queued: ${queuedTotalUsd.toFixed(2)} · Settled: ${settledTotalUsd.toFixed(2)}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="rounded-xl bg-white/5 border border-white/10 p-3.5">
            <p className="text-[11px] text-white/60">Recorded Gross Total</p>
            <p className="font-mono text-xl font-black text-white mt-1">
              ${trackedLedgerGross.toFixed(2)}
            </p>
            <p className="text-[10px] text-white/50 mt-0.5">
              AdSense + Pool + Recorded Bookings
            </p>
          </div>
          <div className="rounded-xl bg-emerald-500/10 border border-emerald-400/25 p-3.5">
            <p className="text-[11px] text-emerald-200">
              Owner Share ({ownerSplitPct}%)
            </p>
            <p className="font-mono text-xl font-black text-emerald-300 mt-1">
              ${splitOwnerUsd.toFixed(2)}
            </p>
            <p className="text-[10px] text-emerald-200/70 mt-0.5">Planning estimate</p>
          </div>
          <div className="rounded-xl bg-amber-500/10 border border-amber-400/25 p-3.5">
            <p className="text-[11px] text-amber-200">
              Participants / Creators ({100 - ownerSplitPct}%)
            </p>
            <p className="font-mono text-xl font-black text-amber-300 mt-1">
              ${splitParticipantUsd.toFixed(2)}
            </p>
            <p className="text-[10px] text-amber-200/70 mt-0.5">Planning estimate</p>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-xs text-white/80">
            <label htmlFor="founder-split-range">Adjust Target Split Ratio (saved privately)</label>
            <span className="font-mono font-bold text-amber-300">
              {ownerSplitPct}% Owner / {100 - ownerSplitPct}% Participants
            </span>
          </div>
          <input
            id="founder-split-range"
            type="range"
            min={10}
            max={90}
            step={5}
            value={ownerSplitPct}
            onChange={(e) => handleSplitChange(Number(e.target.value))}
            className="w-full accent-amber-400 cursor-pointer"
          />
        </div>

        {/* AdSense-First Fair Pro-Rata Pool Allocation */}
        <form
          onSubmit={handleRecordAdsensePool}
          className="pt-4 border-t border-white/10 space-y-3"
        >
          <div className="space-y-0.5">
            <h4 className="text-xs sm:text-sm font-bold text-amber-300">
              AdSense-First Fair Pool Calculator (Real Money In → Fair Share Out)
            </h4>
            <p className="text-[11px] text-white/65 leading-relaxed">
              Only pay out from real Google AdSense money received. Enter your actual monthly AdSense payout and total verified streams to calculate each play&apos;s true fair value—never overpromising.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <input
              type="number"
              min="0.01"
              step="0.01"
              value={adsenseDepositInput}
              onChange={(e) => setAdsenseDepositInput(e.target.value)}
              placeholder="Real AdSense USD received"
              className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <input
              type="number"
              min="1"
              step="1"
              value={totalPlaysInput}
              onChange={(e) => setTotalPlaysInput(e.target.value)}
              placeholder="Total verified streams (optional)"
              className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
            />
            <button
              type="submit"
              disabled={!hasValidDeposit || !onTopUpCommunityPool}
              className="px-3 py-2 rounded-xl bg-emerald-400 text-[#041916] text-xs font-black hover:brightness-105 disabled:opacity-50 cursor-pointer disabled:cursor-not-allowed"
            >
              Log Pool Share ({100 - ownerSplitPct}%)
            </button>
          </div>
          {hasValidDeposit && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px] font-mono bg-white/5 border border-white/10 rounded-xl p-3">
              <div>
                <span className="text-white/60 block">Your Owner Keep ({ownerSplitPct}%)</span>
                <span className="text-emerald-300 font-bold">${depositOwnerUsd.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-white/60 block">Community Pool ({100 - ownerSplitPct}%)</span>
                <span className="text-amber-300 font-bold">${depositPoolUsd.toFixed(2)}</span>
              </div>
              <div>
                <span className="text-white/60 block">Fair Value Per Stream</span>
                <span className="text-teal-300 font-bold">
                  {realPerPlayUsd !== null ? `$${realPerPlayUsd.toFixed(4)} / stream` : 'Enter stream count'}
                </span>
              </div>
            </div>
          )}
        </form>
      </div>

      {/* Monetization & Royalty Collection Sources */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
            <Music className="w-4 h-4 text-[#ff2d55]" />
            Real Revenue, Data-Usage &amp; Royalty Sources Checklist
          </h3>
          <span className="text-[11px] text-white/60">
            Requires your verified accounts &amp; keys
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {REVENUE_SOURCES.map((src) => (
            <div
              key={src.id}
              className="rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-300">
                    {src.category}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      src.configured
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-400/30'
                        : 'bg-amber-500/15 text-amber-300 border border-amber-400/30'
                    }`}
                  >
                    {src.configured ? (
                      <CheckCircle2 className="w-3 h-3" />
                    ) : (
                      <Clock className="w-3 h-3" />
                    )}
                    {src.statusLabel}
                  </span>
                </div>
                <h4 className="text-sm font-bold text-white">{src.name}</h4>
                <p className="text-xs text-white/75 leading-relaxed">{src.description}</p>
                <p className="text-[11px] text-white/55 leading-relaxed">{src.setupNote}</p>
              </div>
              <a
                href={src.portalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-amber-300 hover:text-amber-200 w-fit"
              >
                <span>Open Official Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Private Portfolio of Connected Sites & Projects */}
      <div className="rounded-2xl bg-black/45 border border-white/12 p-5 space-y-4">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-sm sm:text-base font-bold text-white flex items-center gap-2">
            <Layers className="w-4 h-4 text-teal-300" />
            Your Sites &amp; Projects Portfolio ({sites.length})
          </h3>
          <span className="inline-flex items-center gap-1 text-[11px] text-white/60">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            Stored privately on this device
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {sites.map((site) => (
            <div
              key={site.id}
              className="rounded-xl bg-white/5 border border-white/10 p-3.5 flex items-start justify-between gap-3"
            >
              <div className="min-w-0 space-y-1">
                <a
                  href={site.domain}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-white hover:text-amber-300 truncate max-w-full"
                >
                  <Globe className="w-3.5 h-3.5 text-teal-300 shrink-0" />
                  <span className="truncate">{site.label}</span>
                  <ExternalLink className="w-3 h-3 shrink-0 opacity-70" />
                </a>
                <p className="text-[11px] font-mono text-white/60 truncate">{site.domain}</p>
                <p className="text-[11px] text-amber-300 font-semibold">{site.rail}</p>
                <p className="text-[11px] text-white/55">{site.notes}</p>
              </div>
              <button
                type="button"
                onClick={() => handleRemoveSite(site.id)}
                aria-label={`Remove ${site.label}`}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-red-500/30 text-white/60 hover:text-white cursor-pointer shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>

        <form onSubmit={handleAddSite} className="grid grid-cols-1 sm:grid-cols-4 gap-2 pt-2 border-t border-white/10">
          <input
            type="text"
            value={newLabel}
            onChange={(e) => setNewLabel(e.target.value)}
            placeholder="Project name"
            className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            type="text"
            value={newDomain}
            onChange={(e) => setNewDomain(e.target.value)}
            placeholder="https://yoursite.com"
            className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <input
            type="text"
            value={newRail}
            onChange={(e) => setNewRail(e.target.value)}
            placeholder="Payment rail / AdSense / PRO"
            className="px-3 py-2 rounded-xl bg-white text-black text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 text-black text-xs font-black hover:brightness-105 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            Add Site
          </button>
        </form>
      </div>

      {/* FULL STREAMING MONEY BLUEPRINT & INTERACTIVE CALCULATOR */}
      <StreamingMoneyArchitectureExplainer />
    </section>
  );
}
