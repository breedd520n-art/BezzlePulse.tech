import { useState } from 'react';
import {
  ArrowUpRight,
  Coins,
  Download,
  Film,
  Flame,
  Globe,
  Heart,
  Maximize2,
  Play,
  Sparkles,
  User,
  Waves,
  X,
  Zap,
} from 'lucide-react';
import { UniversalShareBar } from './UniversalShareBar';

interface BezzleWaveBlowupProps {
  onLaunchBezzleWave: (initialView?: 'feed' | 'chats' | 'friends' | 'profile') => void;
  onOpenPayouts?: () => void;
  onTriggerGlobalBlast?: () => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

const BEZZLEWAVE_SHOWCASE_IMAGE = '/assets/aistudio/IMG-20261231-WA0016_649c1677.webp';
const BEZZLEPULSE_PULSING_LOGO = '/assets/aistudio/logo_neon_pulse.gif';

const PILLARS = [
  {
    num: '01',
    title: 'WAVE FEED',
    subtitle: 'Watch · Discover · Feel the pulse',
    detail: '9:16 creator videos, Jamaican music & viral Shorts with instant BP rewards.',
    icon: Play,
    accent: 'from-cyan-400 to-emerald-400',
    border: 'border-cyan-400/35 hover:border-cyan-300',
    view: 'feed' as const,
  },
  {
    num: '02',
    title: 'EARN WALLET',
    subtitle: 'Engage · Earn BP · Cash out',
    detail: 'Like (+2 BP), Comment (+5 BP), Share (+5 BP) & Tip (+10 BP) with live USD value.',
    icon: Coins,
    accent: 'from-amber-300 to-yellow-500',
    border: 'border-amber-400/35 hover:border-amber-300',
    view: 'feed' as const,
  },
  {
    num: '03',
    title: 'CREATE REMIX',
    subtitle: 'Upload · Remix · Get discovered',
    detail: 'Upload videos, apply neon filters, add text overlays & remix real riddims (+25 BP).',
    icon: Film,
    accent: 'from-pink-400 to-violet-500',
    border: 'border-pink-400/35 hover:border-pink-300',
    view: 'feed' as const,
  },
  {
    num: '04',
    title: 'PROFILE · 70/30',
    subtitle: 'Creator identity · Build your audience',
    detail: 'Verified badge, Follow/Tip BP, 70% creator payout split & DMs/Video Calls.',
    icon: User,
    accent: 'from-emerald-400 to-amber-300',
    border: 'border-emerald-400/35 hover:border-emerald-300',
    view: 'profile' as const,
  },
];

export function BezzleWaveBlowup({
  onLaunchBezzleWave,
  onOpenPayouts,
  onTriggerGlobalBlast,
  onToast,
  onTrackAnalytics,
}: BezzleWaveBlowupProps) {
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const handleLaunch = (view: 'feed' | 'chats' | 'friends' | 'profile' = 'feed') => {
    onTrackAnalytics?.('bezzlewave-blowup-launch', `Launch BeZzle Wave (${view})`, 1);
    onLaunchBezzleWave(view);
  };

  return (
    <section
      id="bezzlewave-2027-blowup"
      aria-label="BezzlePulse Presents BeZzle Wave Engage Earn 2027 Web3"
      className="relative overflow-hidden rounded-3xl bg-[#05080F] text-white border border-cyan-400/35 shadow-[0_24px_80px_-20px_rgba(34,211,238,0.32)]"
    >
      {/* Ambient Neon Backglows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 w-96 h-96 rounded-full bg-cyan-500/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -right-28 w-96 h-96 rounded-full bg-fuchsia-500/18 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 w-96 h-96 rounded-full bg-amber-400/12 blur-3xl"
      />

      <div className="relative z-10 p-5 sm:p-8 lg:p-10 space-y-8">
        {/* Top Hero Header */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-4 max-w-2xl">
            <div className="flex flex-wrap items-center gap-2.5">
              <img
                src={BEZZLEPULSE_PULSING_LOGO}
                alt="BezzlePulse pulsing neon logo"
                className="w-11 h-11 rounded-xl object-cover border border-amber-400/60 shadow-[0_0_20px_rgba(16,185,129,0.5)] shrink-0"
              />
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-cyan-500/20 via-fuchsia-500/20 to-amber-400/20 border border-cyan-400/45 text-[11px] font-black tracking-widest uppercase text-cyan-200">
                <Waves className="w-3.5 h-3.5 text-cyan-300 animate-pulse" />
                BezzlePulse Presents · 2027 Web3 Flagship
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-400/20 border border-amber-400/45 text-[11px] font-black text-amber-300">
                <Flame className="w-3 h-3 fill-amber-300" />
                LIVE NOW
              </span>
            </div>

            <div className="space-y-2">
              <h2 className="font-display text-3xl sm:text-5xl font-black tracking-tight leading-[1.05]">
                <span className="text-white">BeZzle </span>
                <span className="bg-gradient-to-r from-cyan-300 via-pink-400 to-amber-300 bg-clip-text text-transparent">
                  Wave
                </span>
              </h2>
              <p className="text-base sm:text-xl font-black tracking-wide text-amber-300 flex flex-wrap items-center gap-2">
                <span>Engage</span>
                <span className="text-cyan-400">·</span>
                <span>Earn</span>
                <span className="text-pink-400">·</span>
                <span className="bg-gradient-to-r from-emerald-300 to-cyan-300 bg-clip-text text-transparent">
                  2027 Web3
                </span>
              </p>
            </div>

            <p className="text-sm sm:text-base text-white/80 leading-relaxed max-w-xl">
              A creator-first Web3 social platform built from <strong className="text-white">Jamaica to the world</strong>. Watch vertical Waves, remix Jamaican riddims, earn <strong className="text-amber-300">BP points</strong> on every like, comment, share &amp; tip, and unlock <strong className="text-emerald-300">70/30 creator payouts</strong> straight to your wallet.
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleLaunch('feed')}
                className="min-h-[48px] inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-cyan-400 via-emerald-400 to-amber-300 text-[#041317] text-sm font-black shadow-[0_0_28px_rgba(34,211,238,0.45)] hover:scale-[1.03] transition-transform cursor-pointer"
              >
                <Waves className="w-4 h-4" />
                Launch BeZzle Wave
                <ArrowUpRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => {
                  onTrackAnalytics?.('bezzlewave-2027-global-blast', 'Blow Up BeZzle Wave Worldwide', 1);
                  if (onTriggerGlobalBlast) {
                    onTriggerGlobalBlast();
                  } else {
                    onToast?.('Opening Global Blast for BeZzle Wave 2027 Web3!');
                  }
                }}
                className="min-h-[48px] inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-pink-500 via-fuchsia-500 to-violet-600 text-white text-sm font-black shadow-[0_0_24px_rgba(236,72,153,0.4)] hover:scale-[1.03] transition-transform cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-white" />
                Blow Up Worldwide
              </button>

              {onOpenPayouts && (
                <button
                  type="button"
                  onClick={() => {
                    onTrackAnalytics?.('bezzlewave-2027-web3-payouts', 'Open 70/30 Web3 Payouts', 1);
                    onOpenPayouts();
                  }}
                  className="min-h-[48px] inline-flex items-center gap-2 px-4 py-3 rounded-2xl bg-white/10 hover:bg-white/15 border border-amber-400/45 text-amber-200 text-sm font-bold transition-colors cursor-pointer"
                >
                  <Coins className="w-4 h-4 text-amber-300" />
                  70/30 Payouts
                </button>
              )}
            </div>
          </div>

          {/* Right Key Stat Highlights */}
          <div className="grid grid-cols-3 lg:grid-cols-1 gap-2.5 lg:w-56 shrink-0">
            <div className="rounded-2xl p-3.5 bg-white/[0.05] border border-cyan-400/35">
              <p className="text-xl sm:text-2xl font-black text-cyan-300 tabular-nums">70/30</p>
              <p className="text-[11px] font-semibold text-white/70">Creator Payout Split</p>
            </div>
            <div className="rounded-2xl p-3.5 bg-white/[0.05] border border-amber-400/35">
              <p className="text-xl sm:text-2xl font-black text-amber-300 tabular-nums">6.38B</p>
              <p className="text-[11px] font-semibold text-white/70">Global Web3 Reach</p>
            </div>
            <div className="rounded-2xl p-3.5 bg-white/[0.05] border border-pink-400/35">
              <p className="text-xl sm:text-2xl font-black text-pink-300 tabular-nums">2027</p>
              <p className="text-[11px] font-semibold text-white/70">Next-Gen Social Hub</p>
            </div>
          </div>
        </div>

        {/* Official 4-Screen Poster Showcase */}
        <div className="relative group rounded-2xl overflow-hidden border border-cyan-400/35 bg-black/70 shadow-2xl">
          <img
            src={BEZZLEWAVE_SHOWCASE_IMAGE}
            alt="BezzlePulse Presents BeZzle Wave — Watch, Earn Wallet, Create Remix & Profile 70/30 Web3 Showcase"
            onClick={() => setLightboxOpen(true)}
            className="w-full h-auto max-h-[560px] object-cover object-center cursor-zoom-in transition-transform duration-500 group-hover:scale-[1.015]"
          />
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 bg-[#070D19]/95 border-t border-white/10">
            <span className="text-xs font-bold text-cyan-200 flex items-center gap-1.5">
              <Globe className="w-3.5 h-3.5 text-emerald-400" />
              Official 2027 Web3 Poster · 01 Wave · 02 Earn Wallet · 03 Create Remix · 04 Profile
            </span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-white cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5 text-cyan-300" />
                Fullscreen
              </button>
              <a
                href={BEZZLEWAVE_SHOWCASE_IMAGE}
                download="bezzlepulse-presents-bezzlewave-2027-web3.webp"
                onClick={() => onToast?.('BeZzle Wave 2027 Web3 poster downloaded!')}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 text-[#1A1100] text-xs font-black hover:brightness-110"
              >
                <Download className="w-3.5 h-3.5" />
                Download Poster
              </a>
            </div>
          </div>
        </div>

        {/* 4 Interactive Feature Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {PILLARS.map((pillar) => {
            const Icon = pillar.icon;
            return (
              <button
                key={pillar.num}
                type="button"
                onClick={() => handleLaunch(pillar.view)}
                className={`text-left rounded-2xl p-4 bg-white/[0.04] hover:bg-white/[0.08] border ${pillar.border} transition-all cursor-pointer flex flex-col justify-between gap-3 group`}
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span
                      className={`w-9 h-9 rounded-xl bg-gradient-to-br ${pillar.accent} text-[#05080F] flex items-center justify-center shadow-lg`}
                    >
                      <Icon className="w-4 h-4" />
                    </span>
                    <span className="text-xs font-mono font-black text-white/40 group-hover:text-white/80">
                      {pillar.num}
                    </span>
                  </div>
                  <div>
                    <h3 className="text-sm font-black tracking-wide text-white">{pillar.title}</h3>
                    <p className="text-[11px] font-semibold text-cyan-300">{pillar.subtitle}</p>
                  </div>
                  <p className="text-xs text-white/70 leading-relaxed">{pillar.detail}</p>
                </div>
                <span className="inline-flex items-center gap-1 text-[11px] font-black text-amber-300">
                  Open now
                  <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </button>
            );
          })}
        </div>

        {/* Earn Rewards Strip + Share Bar */}
        <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 sm:p-5 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
              <span className="text-xs sm:text-sm font-black text-white">
                Earn on Every Action Inside BeZzle Wave
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-black">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-pink-500/20 text-pink-300 border border-pink-400/35">
                <Heart className="w-3 h-3 fill-pink-300" /> Like +2 BP
              </span>
              <span className="px-2.5 py-1 rounded-full bg-cyan-500/20 text-cyan-200 border border-cyan-400/35">
                Comment +5 BP
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-200 border border-emerald-400/35">
                Share +5 BP
              </span>
              <span className="px-2.5 py-1 rounded-full bg-amber-400/25 text-amber-200 border border-amber-400/45">
                Tip +10 BP
              </span>
              <span className="px-2.5 py-1 rounded-full bg-violet-500/25 text-violet-200 border border-violet-400/45">
                Post Remix +25 BP
              </span>
            </div>
          </div>

          <UniversalShareBar
            title="BezzlePulse Presents: BeZzle Wave — Engage · Earn · 2027 Web3"
            text="🌊 BezzlePulse Presents BEZZLEWAVE — Engage · Earn · 2027 Web3! Watch vertical Jamaican Waves, remix riddims, earn BP on every like/comment/share/tip, and keep 70% creator payouts. #BezzleWave #BezzlePulse #Web32027 #EngageEarn #JamaicaToTheWorld"
            url="https://bezzlepulse.tech/?tab=social"
            imageUrl={BEZZLEWAVE_SHOWCASE_IMAGE}
            targetId="bezzlewave-2027-blowup"
            variant="dark"
            onToast={onToast}
          />
        </div>
      </div>

      {/* Fullscreen Poster Lightbox */}
      {lightboxOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="BeZzle Wave 2027 Web3 Official Poster"
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-[80] bg-black/92 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-6xl w-full flex flex-col items-center gap-3"
          >
            <button
              type="button"
              onClick={() => setLightboxOpen(false)}
              aria-label="Close fullscreen poster"
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-white/15 hover:bg-white/30 text-white flex items-center justify-center cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={BEZZLEWAVE_SHOWCASE_IMAGE}
              alt="BeZzle Wave 2027 Web3 Full Poster"
              className="w-full max-h-[82vh] object-contain rounded-2xl border border-cyan-400/40 shadow-2xl"
            />
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setLightboxOpen(false);
                  handleLaunch('feed');
                }}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-cyan-400 to-amber-300 text-[#05080F] text-xs font-black cursor-pointer"
              >
                Launch BeZzle Wave App
              </button>
              <a
                href={BEZZLEWAVE_SHOWCASE_IMAGE}
                download="bezzlepulse-presents-bezzlewave-2027-web3.webp"
                className="px-5 py-2.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Save Poster
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
