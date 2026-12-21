import { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

export type SponsorCategory =
  | 'Forex & CFD Brokers'
  | 'Crypto & Trading'
  | 'Mining & Signals'
  | 'Rewards & Passive'
  | 'Affiliate & Talent';

export interface BenableSponsorItem {
  id: string;
  name: string;
  category: SponsorCategory;
  note: string;
  refCode?: string;
  sponsorUrl: string;
  benableDetailUrl: string;
  imageUrl?: string;
  featured?: boolean;
}

const BENABLE_TRADING_LIST_URL =
  'https://benable.com/NerdRus/trading-brokers-and-apps-18';
const BENABLE_PROFILE_URL = 'https://benable.com/NerdRus';
const BENABLE_INVITE_URL = 'https://benable.com/i/1PRJQ';

export const BENABLE_TRADING_SPONSORS: BenableSponsorItem[] = [
  {
    id: 'sp-blackbull-trade',
    name: 'BlackBull Markets · Trading',
    category: 'Forex & CFD Brokers',
    note: 'Lightning Speed Execution — institutional Forex, Gold & CFD trading.',
    refCode: 'bta=43566',
    sponsorUrl: 'https://go.blackbull.com/visit/?bta=43566&brand=blackbull',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=27238091',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/90560571/full_size/0b7cb32bbdf7d3efff2e.jpeg',
    featured: true,
  },
  {
    id: 'sp-blackbull-affiliates',
    name: 'BlackBull Markets · Partner Program',
    category: 'Forex & CFD Brokers',
    note: 'Get paid on BlackBull — trade and refer to earn partner commissions.',
    refCode: 'bta=43566',
    sponsorUrl:
      'https://go.blackbull.com/visit/?bta=43566&brand=blackbullaffiliatesaffiliates',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=27237741',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/90559234/full_size/216ddfda40117c0a6741.jpeg',
    featured: true,
  },
  {
    id: 'sp-livvfx',
    name: 'LivvFX Global Portal',
    category: 'Forex & CFD Brokers',
    note: 'Live Gold & Forex Trading — 10x Bonus Available plus regular accounts.',
    refCode: '6af9a49f0508f',
    sponsorUrl: 'https://members.livvglobal.com/client/register/6af9a49f0508f',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=26651218',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/88576510/full_size/29f0519d7834a62039df.png',
    featured: true,
  },
  {
    id: 'sp-smart-tracker-v8',
    name: 'Smart Tracker V8 App',
    category: 'Mining & Signals',
    note: 'Earn passive income while tracking live markets, getting signals & getting funded.',
    refCode: 'ST-PLGRPB-JOX2',
    sponsorUrl:
      'https://smarttrackerv8.com/?tab=partners&ref=ST-PLGRPB-JOX2',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=26207258',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/86771846/full_size/713f779f053c4e125353.jpeg',
    featured: true,
  },
  {
    id: 'sp-exness',
    name: 'Exness Global Broker',
    category: 'Forex & CFD Brokers',
    note: 'Unlimited leverage Forex & commodities trading access.',
    refCode: '4t5hyl1zuh',
    sponsorUrl: 'https://one.exnessonelink.com/a/4t5hyl1zuh',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24611954',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/81442739/full_size/f04f63cd106949b1cfad.jpeg',
    featured: true,
  },
  {
    id: 'sp-pu-prime',
    name: 'PU Prime Forex',
    category: 'Forex & CFD Brokers',
    note: 'Open a Forex Trading Account from $20 — use ref code MtgMC9IK.',
    refCode: 'MtgMC9IK',
    sponsorUrl: 'https://puvip.co/la-partners/MtgMC9IK',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=23943028',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/79104699/full_size/04f9cab2d0d02153d96a.webp',
    featured: true,
  },
  {
    id: 'sp-headway',
    name: 'Headway MT5 Broker',
    category: 'Forex & CFD Brokers',
    note: 'Get deposit bonuses and free MT5 trading accounts.',
    refCode: '3476ab',
    sponsorUrl: 'https://headway.partners/user/signup?hwp=3476ab',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24613521',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/81447940/full_size/8ffde2fbcb4eb6f1f92a.jpeg',
  },
  {
    id: 'sp-bybit',
    name: 'Bybit Exchange',
    category: 'Crypto & Trading',
    note: 'Global crypto derivatives & spot trading — use ref code 0B1LV7Z.',
    refCode: '0B1LV7Z',
    sponsorUrl:
      'https://bybit.com/invite?ref=0B1LV7Z&medium=referral&utm_campaign=evergreen',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=23943531',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/79106335/full_size/d2106b64151bbcc2c5ae.png',
    featured: true,
  },
  {
    id: 'sp-binance',
    name: 'Binance Refer2Earn USDC',
    category: 'Crypto & Trading',
    note: 'Join Referral Boost Program & earn up to 400 USDC every 30 days.',
    refCode: 'GRO_28502_MX11C',
    sponsorUrl:
      'https://binance.com/referral/earn-together/refer2earn-usdc/claim?hl=en&ref=GRO_28502_MX11C',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=23978798',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/79224887/full_size/0a61eb04b86198820bf2.png',
    featured: true,
  },
  {
    id: 'sp-blofin',
    name: 'BloFin Futures',
    category: 'Crypto & Trading',
    note: 'Invite & earn trading rewards with ref code qQVClD.',
    refCode: 'qQVClD',
    sponsorUrl:
      'https://blofin.com/referral/activity-invite-earn?referral_code=qQVClD&invite_type=4&invite_id=16',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24046036',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/79458226/full_size/4fd3fdd53b668a056fcf.png',
  },
  {
    id: 'sp-cex-io',
    name: 'CEX.IO',
    category: 'Crypto & Trading',
    note: 'Sign up & get rewarded together with global crypto bonuses.',
    sponsorUrl:
      'https://cex.io/join?c=20&a=75012&o=3&s=sc&prid=referral-promo',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=25638088',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/84801732/full_size/81d8f2e0cb43aec1e1bb.png',
  },
  {
    id: 'sp-lune-fi',
    name: 'Lune.fi Exchange',
    category: 'Crypto & Trading',
    note: 'Instant Cryptocurrency Exchange — highest paying site up to 29.5% on USDT & USDC.',
    refCode: 'breed',
    sponsorUrl: 'https://lune.fi/?ref=breed',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24308687',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/80391355/full_size/f72b143ac82747fc38d4.png',
  },
  {
    id: 'sp-bancus',
    name: 'Bancus',
    category: 'Crypto & Trading',
    note: 'Crypto cards & digital banking — access with ref code FY5TB3LH.',
    refCode: 'FY5TB3LH',
    sponsorUrl: 'https://go.bancus.io/?ref=FY5TB3LH',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24045393',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/79455837/full_size/b99a95ed399533a7c36d.jpeg',
  },
  {
    id: 'sp-aevos',
    name: 'Aevos Copy Trading Protocol',
    category: 'Crypto & Trading',
    note: 'Automated Web3 Copy Trading Protocol.',
    refCode: 'f4535600',
    sponsorUrl: 'https://aevos.org/signup/?ref=f4535600',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24277087',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/80284026/full_size/caa7952ce8d594265473.webp',
  },
  {
    id: 'sp-quant-stream',
    name: 'Quant Stream (CryptoDataLab)',
    category: 'Mining & Signals',
    note: 'Form your Telegram quant team and earn together.',
    refCode: 'ref_718529',
    sponsorUrl: 'https://t.me/CryptoDataLabBot?start=ref_718529',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24084659',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/79595203/full_size/6eafa6a2d7c8af474fbb.jpeg',
  },
  {
    id: 'sp-solfarmer',
    name: 'SolFarmer — Mine Solana',
    category: 'Mining & Signals',
    note: 'Automated Solana mining — Ref Code CB1A1677.',
    refCode: 'CB1A1677',
    sponsorUrl: 'https://solfarmer.io/auth?ref=CB1A1677',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24359403',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/80563792/full_size/6a460d1492353729395c.jpeg',
  },
  {
    id: 'sp-thermai',
    name: 'ThermAI Autopilot Mining',
    category: 'Mining & Signals',
    note: 'Mine multiple cryptocurrencies on autopilot with 1 click.',
    sponsorUrl: 'https://thermai.org/en',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24367623',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/80589523/full_size/7544d7ca74c25ec8fa4f.png',
  },
  {
    id: 'sp-bitcoin-miner-app',
    name: 'Bitcoin Miner BTC Cloud Mining',
    category: 'Mining & Signals',
    note: 'Google Play Android app — watch ads & earn real Bitcoin.',
    sponsorUrl: 'https://benable.com/a/rqqexkq',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=25158971',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/83264390/full_size/eb06b04ccf6806d3af92.png',
  },
  {
    id: 'sp-cointiply',
    name: 'Cointiply Crypto Rewards',
    category: 'Rewards & Passive',
    note: 'Earn Free Bitcoin & Crypto rewards daily.',
    sponsorUrl: 'https://cointiply.mobi/xzpgc9',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24648131',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/81566805/full_size/a230da3aa1423efa733c.jpeg',
  },
  {
    id: 'sp-faucetpay',
    name: 'FaucetPay Microwallet',
    category: 'Rewards & Passive',
    note: 'Essential crypto microwallet to receive instant free payments.',
    sponsorUrl: 'https://faucetpay.io/',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24665704',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/81626074/full_size/3c36cdd6924d069d831b.jpeg',
  },
  {
    id: 'sp-litetap',
    name: 'Litetap.io',
    category: 'Rewards & Passive',
    note: 'Earn free Litecoin (LTC) and withdraw straight to FaucetPay.',
    refCode: 'breedd',
    sponsorUrl: 'https://litetap.io/?ref=breedd',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24665624',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/81625800/full_size/d11ae45457ca725099f8.png',
  },
  {
    id: 'sp-zulti',
    name: 'Zulti',
    category: 'Rewards & Passive',
    note: 'Sign up with ref code FTJGG6JN3Y and get $10 USD bonus.',
    refCode: 'FTJGG6JN3Y',
    sponsorUrl: 'https://zulti.com/?r=FTJGG6JN3Y',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=25941356',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/85793457/full_size/55b9d5de8f4f1c836b5d.png',
  },
  {
    id: 'sp-honeygain',
    name: 'Honeygain Passive Income',
    category: 'Rewards & Passive',
    note: 'Earn effortless passive income sharing unused bandwidth.',
    refCode: 'BREED396E0',
    sponsorUrl: 'https://join.honeygain.com/BREED396E0/',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24897442',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/82400165/full_size/9e339827d6110deeac7d.png',
  },
  {
    id: 'sp-surveoo',
    name: 'Surveoo Paid Surveys',
    category: 'Rewards & Passive',
    note: 'Highest paying online survey rewards platform.',
    sponsorUrl: 'https://surveoo.com/en/?r=3563797',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24793484',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/82047875/full_size/40cbc23c001337f2aad0.png',
  },
  {
    id: 'sp-kingopinion',
    name: 'KingOpinion Rewards',
    category: 'Rewards & Passive',
    note: 'Earn top rewards sharing your opinion on paid surveys.',
    sponsorUrl: 'https://kingopinion.com/en/?r=3540304',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=24673723',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/81652814/full_size/08c5bcdd58944796424c.webp',
  },
  {
    id: 'sp-classified-submissions',
    name: 'Classified Submissions',
    category: 'Affiliate & Talent',
    note: 'Generate website traffic & join the up-to-50% affiliate program.',
    refCode: 'breedd',
    sponsorUrl: 'https://classifiedsubmissions.com/a/aff/go/breedd',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=27990816',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/92974010/full_size/145b4e40d64743951c19.png',
  },
  {
    id: 'sp-fiverr',
    name: 'Fiverr Global Talent',
    category: 'Affiliate & Talent',
    note: 'Hire top global freelancers or sell digital services & earn.',
    sponsorUrl: 'https://benable.com/a/ppurr7m',
    benableDetailUrl:
      'https://benable.com/NerdRus/trading-brokers-and-apps-18/details?detail_id=25184518',
    imageUrl:
      'https://assets.benable.com/rec_object_photos/83347080/full_size/49dfe83b5ff3550f761b.png',
  },
  {
    id: 'sp-benable-nerdrus',
    name: 'Benable Creator Network (@NerdRus)',
    category: 'Affiliate & Talent',
    note: 'Join Benable free via invite 1PRJQ for creator bonuses across 40,000+ brands.',
    refCode: '1PRJQ',
    sponsorUrl: BENABLE_INVITE_URL,
    benableDetailUrl: BENABLE_PROFILE_URL,
    imageUrl:
      'https://assets.benable.com/rec_object_photos/79225076/full_size/38214582ba4b06b489d1.png',
  },
];

function SponsorThumbnail({
  name,
  imageUrl,
}: {
  name: string;
  imageUrl?: string;
}) {
  const [failed, setFailed] = useState(false);
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() || '')
    .join('');

  if (!imageUrl || failed) {
    return (
      <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-amber-500 text-[#031714] font-black text-sm flex items-center justify-center shrink-0 border border-white/20">
        {initials || 'SP'}
      </div>
    );
  }

  return (
    <div className="w-12 h-12 rounded-xl overflow-hidden bg-white border border-white/20 shrink-0">
      <img
        src={imageUrl}
        alt={name}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
      />
    </div>
  );
}

interface TradingBrokersSponsorsHubProps {
  onToast?: (msg: string) => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

const CATEGORIES: Array<'All' | SponsorCategory> = [
  'All',
  'Forex & CFD Brokers',
  'Crypto & Trading',
  'Mining & Signals',
  'Rewards & Passive',
  'Affiliate & Talent',
];

export function TradingBrokersSponsorsHub({
  onToast,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: TradingBrokersSponsorsHubProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<'All' | SponsorCategory>('All');
  const [copiedCodeId, setCopiedCodeId] = useState<string | null>(null);

  const visibleSponsors =
    selectedCategory === 'All'
      ? BENABLE_TRADING_SPONSORS
      : BENABLE_TRADING_SPONSORS.filter((s) => s.category === selectedCategory);

  const handleCopyRef = async (item: BenableSponsorItem) => {
    if (!item.refCode) return;
    try {
      await navigator.clipboard.writeText(item.refCode);
      setCopiedCodeId(item.id);
      onToast?.(`Copied referral code "${item.refCode}" for ${item.name}!`);
      window.setTimeout(() => setCopiedCodeId(null), 2200);
    } catch {
      onToast?.(`Ref code for ${item.name}: ${item.refCode}`);
    }
  };

  return (
    <div id="trading-brokers-sponsors" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="Official Sponsors: Trading Brokers and Apps from Benable"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-emerald-400/50 bg-gradient-to-br from-[#041815] via-[#092923] to-[#121808] text-white p-6 sm:p-10 shadow-[0_28px_80px_-20px_rgba(16,185,129,0.35)] space-y-6"
      >
        {/* Header Row */}
        <div className="flex flex-col xl:flex-row xl:items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-emerald-300">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="w-4 h-4 text-amber-400" />
                Official Platform Sponsors · Verified Partner Roster
              </span>
              <span aria-hidden="true">·</span>
              <span>Benable @NerdRus — Trading Brokers &amp; Apps</span>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl font-black text-white tracking-tight text-balance">
              Official Trading Brokers &amp; Apps Sponsors
            </h2>

            <p className="text-sm text-emerald-100/85 leading-relaxed">
              Every broker, crypto exchange, signal tool, and passive-income partner from Joel Oakley’s{' '}
              <a
                href={BENABLE_TRADING_LIST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="text-amber-300 underline underline-offset-2 hover:text-amber-200 font-semibold"
              >
                Benable Trading Brokers &amp; Apps
              </a>{' '}
              recommendation list — verified and listed live as official BezzlePulse sponsors.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <a
              href={BENABLE_TRADING_LIST_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                onTrackAnalytics?.('benable_sponsors_list', 'Opened Benable Trading List', 1)
              }
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white transition-colors whitespace-nowrap"
            >
              <UserCheck className="w-3.5 h-3.5 text-amber-300" />
              View on Benable (@NerdRus)
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              type="button"
              onClick={() => {
                onTrackAnalytics?.(
                  'blowup_trading_sponsors',
                  'Blow Up Trading Brokers & Apps Sponsors',
                  1,
                );
                onToast?.(
                  '🚀 Promoting all Benable Trading Brokers & Apps sponsors worldwide!',
                );
                onTriggerGlobalBlast?.();
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-emerald-400 to-teal-300 text-[#031714] font-black text-xs sm:text-sm shadow-[0_0_20px_rgba(52,211,153,0.45)] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-current" />
              Blow Up Sponsors
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {CATEGORIES.map((cat) => {
            const count =
              cat === 'All'
                ? BENABLE_TRADING_SPONSORS.length
                : BENABLE_TRADING_SPONSORS.filter((s) => s.category === cat).length;
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-amber-400 text-[#1A0D02]'
                    : 'bg-white/10 text-white/80 hover:bg-white/20'
                }`}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Official Sponsor Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {visibleSponsors.map((sponsor) => {
            const isCopied = copiedCodeId === sponsor.id;
            return (
              <article
                key={sponsor.id}
                className={`rounded-2xl p-4 flex flex-col justify-between gap-3.5 border transition-all bg-black/45 ${
                  sponsor.featured
                    ? 'border-amber-400/50 hover:border-amber-300 shadow-[0_12px_32px_-16px_rgba(245,158,11,0.45)]'
                    : 'border-white/12 hover:border-emerald-400/50'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <SponsorThumbnail
                        name={sponsor.name}
                        imageUrl={sponsor.imageUrl}
                      />
                      <div className="min-w-0 space-y-0.5">
                        <span className="inline-flex items-center gap-1 text-[10px] font-black uppercase tracking-wider text-amber-300">
                          <TrendingUp className="w-3 h-3 shrink-0" />
                          Official Sponsor
                        </span>
                        <h3 className="font-display text-sm font-bold text-white leading-snug line-clamp-2">
                          {sponsor.name}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="text-[11px] font-semibold text-emerald-300">
                    {sponsor.category}
                  </p>

                  <p className="text-xs text-white/80 leading-relaxed line-clamp-3">
                    {sponsor.note}
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-white/10">
                  <div className="flex flex-wrap items-center gap-2">
                    <a
                      href={sponsor.sponsorUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() =>
                        onTrackAnalytics?.(
                          sponsor.id,
                          `Sponsor Visit: ${sponsor.name}`,
                          1,
                        )
                      }
                      className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#021C16] text-xs font-black transition-colors whitespace-nowrap"
                    >
                      <span>Open Sponsor</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>

                    {sponsor.refCode && (
                      <button
                        type="button"
                        onClick={() => void handleCopyRef(sponsor)}
                        className="inline-flex items-center gap-1 px-2.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-[11px] font-mono font-bold text-amber-300 cursor-pointer whitespace-nowrap"
                        title={`Copy ref code: ${sponsor.refCode}`}
                      >
                        {isCopied ? (
                          <Check className="w-3 h-3 text-emerald-400" />
                        ) : (
                          <Copy className="w-3 h-3" />
                        )}
                        <span>{isCopied ? 'Copied' : sponsor.refCode}</span>
                      </button>
                    )}
                  </div>

                  <div className="flex items-center justify-between gap-2 text-[11px]">
                    <a
                      href={sponsor.benableDetailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-white/60 hover:text-amber-300 underline underline-offset-2 truncate"
                    >
                      Benable Verified Card
                    </a>
                  </div>

                  <UniversalShareBar
                    title={`${sponsor.name} — Official BezzlePulse Sponsor`}
                    url={sponsor.sponsorUrl}
                    text={`${sponsor.note} Recommended via @NerdRus on Benable.`}
                    imageUrl={sponsor.imageUrl}
                    targetId={sponsor.id}
                    variant="compact-dark"
                    onToast={onToast}
                  />
                </div>
              </article>
            );
          })}
        </div>

        {/* Collective Benable Sponsors Share Footer */}
        <div className="rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-emerald-300">
            <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
            <span>
              Join Benable Invite Code <strong className="text-white">1PRJQ</strong> or Share All {BENABLE_TRADING_SPONSORS.length} Sponsors Everywhere
            </span>
          </div>
          <UniversalShareBar
            title="Official Trading Brokers & Apps Sponsors — Joel Oakley (@NerdRus) via Benable"
            url={BENABLE_TRADING_LIST_URL}
            text="Explore all 28 official Forex, Crypto, Mining, Trading & Rewards sponsors curated by @NerdRus on Benable!"
            targetId="trading-brokers-sponsors"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>
      </section>
    </div>
  );
}
