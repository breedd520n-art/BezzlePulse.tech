import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import type { NavTab } from '../types';

export interface GemiTourStop {
  id: string;
  label: string;
  narration: string;
  sectionId?: string;
  tab?: NavTab;
  xPct: number;
  ctaLabel?: string;
}

export const GEMI_TOUR_STOPS: GemiTourStop[] = [
  {
    id: 'welcome',
    label: 'BezzlePulse Live Hub',
    narration:
      "I'm GemiPulse! Walking you through BezzlePulse live — tap Ask Anything to open my full brain on any topic in the world.",
    tab: 'scenes',
    xPct: 12,
    ctaLabel: 'Show Me Zidan',
  },
  {
    id: 'zidan-xqlusiv-blowup',
    label: 'Zidan Xqlusiv · 2027 Vibes',
    narration:
      "Here's Zidan Xqlusiv Dancer from St. Thomas! 7 verified HD videos are loaded right on top — auto-cycling and ready to blast worldwide.",
    sectionId: 'zidan-xqlusiv-blowup',
    tab: 'scenes',
    xPct: 36,
    ctaLabel: 'Jump to Video',
  },
  {
    id: 'bskleton-mind-highlight',
    label: 'Bskleton Mind Highlight',
    narration:
      '"My kindness is a choice, not a weakness — explain myself twice." Live HD mindset videos are front and center with 3.3K likes.',
    sectionId: 'bskleton-mind-highlight',
    tab: 'scenes',
    xPct: 58,
    ctaLabel: 'Jump to Highlight',
  },
  {
    id: 'active-dancers-blowup',
    label: 'Active Dancers · CRUSH DEM',
    narration:
      'Meet the Esty brothers — Jamaica\'s Viral Dancing Rastas! Watch all 6 HD "CRUSH DEM" #FullyActive routines live right here.',
    sectionId: 'active-dancers-blowup',
    tab: 'scenes',
    xPct: 24,
    ctaLabel: 'Watch CRUSH DEM',
  },
  {
    id: 'god-save-mi-soul-billboard',
    label: 'Niarbym · God Save My Soul',
    narration:
      'Stream Niarbym on the Won\'t Let Go Riddim cleanly inside BezzlePulse and earn +$0.05 USDC royalties per play!',
    sectionId: 'god-save-mi-soul-billboard',
    tab: 'scenes',
    xPct: 48,
    ctaLabel: 'Stream Track',
  },
  {
    id: 'og-radio-live-station',
    label: 'OG Radio 24/7 Live',
    narration:
      'Non-stop Clean & Reggae/Dancehall rotation spinning 24/7 — tap OG Radio up top for instant 1-click live playback.',
    sectionId: 'og-radio-live-station',
    tab: 'scenes',
    xPct: 68,
    ctaLabel: 'Tune In Live',
  },
  {
    id: 'share-and-pulse-hub',
    label: '6.38B Global Blast Hub',
    narration:
      'Blast music & reels toward 6.38 Billion connected people across 195 countries — all blast records save live to Traffic & Data.',
    sectionId: 'share-and-pulse-hub',
    tab: 'scenes',
    xPct: 18,
    ctaLabel: 'Open Blast Hub',
  },
  {
    id: 'bragga-phelps-records-blowup',
    label: 'Bragga Phelps · 34+ Artists',
    narration:
      'Full 34+ artist roster including Bish Meezy ("Silhouette" on Rich Faze Riddim), Prap King, Money Pallet, Ashwell & more!',
    sectionId: 'bragga-phelps-records-blowup',
    tab: 'scenes',
    xPct: 42,
    ctaLabel: 'See Full Roster',
  },
  {
    id: 'distribution',
    label: '85/15 Free Music Distro',
    narration:
      'Upload tracks free upfront and keep 85%–90% of your royalties — global DSP delivery + automatic ISRC codes!',
    tab: 'distribution',
    xPct: 60,
    ctaLabel: 'Open 85/15 Distro',
  },
  {
    id: 'referrals',
    label: 'Referral Rewards & Payouts',
    narration:
      'Invite friends for +$0.50 to +$1.25 USD each plus 5% partner credits on artists you bring to BezzlePulse!',
    tab: 'referrals',
    xPct: 28,
    ctaLabel: 'Open Referrals',
  },
];

interface GemiPulseWalkerGuideProps {
  activeTab: NavTab;
  isWalking: boolean;
  isVisible: boolean;
  isChatOpen: boolean;
  stopIndex: number;
  onStopChange: (idx: number) => void;
  onToggleWalk: () => void;
  onHide: () => void;
  onOpenChat: (prefillPrompt?: string) => void;
  onNavigateTab: (tab: NavTab) => void;
}

const GEMIPULSE_PORTRAIT = '/assets/gemipulse/gemipulse_girl_cartoon.jpg';

function clearAllSpotlights() {
  if (typeof document === 'undefined') return;
  document
    .querySelectorAll('[data-gemipulse-spotlight="true"]')
    .forEach((el) => el.removeAttribute('data-gemipulse-spotlight'));
}

export function highlightSectionById(sectionId: string, scrollIntoView = true): boolean {
  if (typeof document === 'undefined') return false;
  clearAllSpotlights();
  const el = document.getElementById(sectionId);
  if (!el) return false;
  el.setAttribute('data-gemipulse-spotlight', 'true');
  if (scrollIntoView) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }
  window.setTimeout(() => {
    el.removeAttribute('data-gemipulse-spotlight');
  }, 5500);
  return true;
}

export function GemiPulseWalkerGuide({
  activeTab,
  isWalking,
  isVisible,
  isChatOpen,
  stopIndex,
  onStopChange,
  onToggleWalk,
  onHide,
  onOpenChat,
  onNavigateTab,
}: GemiPulseWalkerGuideProps) {
  const safeStopIdx = ((stopIndex % GEMI_TOUR_STOPS.length) + GEMI_TOUR_STOPS.length) % GEMI_TOUR_STOPS.length;
  const currentStop = GEMI_TOUR_STOPS[safeStopIdx];

  const [xPct, setXPct] = useState<number>(currentStop.xPct);
  const [facing, setFacing] = useState<'right' | 'left'>('right');
  const [pose, setPose] = useState<'walking' | 'pointing' | 'idle'>('pointing');
  const [showBubble, setShowBubble] = useState<boolean>(true);
  const prevXPctRef = useRef<number>(currentStop.xPct);

  // Move GemiPulse smoothly toward the active stop whenever stopIndex changes
  useEffect(() => {
    if (!isVisible) return;
    const targetX = currentStop.xPct;
    const delta = targetX - prevXPctRef.current;

    if (Math.abs(delta) >= 1) {
      setFacing(delta >= 0 ? 'right' : 'left');
      setPose('walking');
      setXPct(targetX);
      prevXPctRef.current = targetX;

      const arriveTimer = window.setTimeout(() => {
        setPose(isWalking ? 'pointing' : 'idle');
      }, 1900);
      return () => window.clearTimeout(arriveTimer);
    }

    setPose(isWalking ? 'pointing' : 'idle');
  }, [currentStop.xPct, isVisible, isWalking, safeStopIdx]);

  // Auto-cycle GemiPulse walking along the page stops (never hijacks user scroll while passive)
  useEffect(() => {
    if (!isVisible || !isWalking || isChatOpen) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      onStopChange((safeStopIdx + 1) % GEMI_TOUR_STOPS.length);
    }, 9500);
    return () => window.clearInterval(interval);
  }, [isVisible, isWalking, isChatOpen, safeStopIdx, onStopChange]);

  // When a stop is visible on the current screen, gently light up its crystal spotlight ring
  useEffect(() => {
    if (!isVisible || !currentStop.sectionId || activeTab !== 'scenes') return;
    const el = document.getElementById(currentStop.sectionId);
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const isNearViewport = rect.bottom > 80 && rect.top < window.innerHeight - 80;
    if (isNearViewport) {
      clearAllSpotlights();
      el.setAttribute('data-gemipulse-spotlight', 'true');
      const clearTimer = window.setTimeout(() => {
        el.removeAttribute('data-gemipulse-spotlight');
      }, 4200);
      return () => {
        window.clearTimeout(clearTimer);
        el.removeAttribute('data-gemipulse-spotlight');
      };
    }
  }, [activeTab, currentStop.sectionId, isVisible, safeStopIdx]);

  useEffect(() => {
    return () => clearAllSpotlights();
  }, []);

  const handleWalkToStop = useCallback(
    (stop: GemiTourStop, idx: number) => {
      onStopChange(idx);
      setShowBubble(true);

      if (stop.tab && stop.tab !== activeTab) {
        onNavigateTab(stop.tab);
        if (stop.sectionId) {
          window.setTimeout(() => {
            highlightSectionById(stop.sectionId!, true);
          }, 220);
        } else {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }
        return;
      }

      if (stop.sectionId) {
        const found = highlightSectionById(stop.sectionId, true);
        if (!found && stop.tab) {
          onNavigateTab(stop.tab);
        }
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    },
    [activeTab, onNavigateTab, onStopChange],
  );

  const handleNextStop = useCallback(() => {
    const nextIdx = (safeStopIdx + 1) % GEMI_TOUR_STOPS.length;
    handleWalkToStop(GEMI_TOUR_STOPS[nextIdx], nextIdx);
  }, [handleWalkToStop, safeStopIdx]);

  if (!isVisible) return null;

  // Keep speech bubble on the inside of the screen regardless of whether Gemi is left or right
  const bubbleAlignRight = xPct > 50;

  return (
    <div
      aria-label="GemiPulse walking site demonstrator"
      className="fixed inset-x-0 bottom-[max(0.5rem,env(safe-area-inset-bottom))] z-[38] pointer-events-none select-none overflow-visible"
    >
      {/* Traveling Full-Body Character Container */}
      <div
        style={{
          left: `${xPct}%`,
          transition: 'left 1.85s cubic-bezier(0.25, 0.8, 0.35, 1)',
        }}
        className="relative w-fit pointer-events-auto"
      >
        {/* Floating Live Demonstration Speech Bubble */}
        {showBubble && !isChatOpen && (
          <div
            className={`absolute bottom-[118px] sm:bottom-[138px] w-[260px] sm:w-[300px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#051d1a]/95 backdrop-blur-md border-2 border-[#00F5D4]/80 p-3 text-white shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(0,245,212,0.28)] ${
              bubbleAlignRight ? 'right-0' : 'left-0'
            }`}
          >
            {/* Header Strip */}
            <div className="flex items-center justify-between gap-2 mb-1.5">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#00F5D4] truncate">
                <Sparkles className="w-3 h-3 text-[#f5c542] shrink-0" />
                <span className="truncate">{currentStop.label}</span>
              </span>
              <div className="flex items-center gap-1 shrink-0">
                <button
                  type="button"
                  onClick={onToggleWalk}
                  title={isWalking ? 'Pause walking tour' : 'Resume walking tour'}
                  aria-label={isWalking ? 'Pause walking tour' : 'Resume walking tour'}
                  className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-[#f5c542] cursor-pointer"
                >
                  {isWalking ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                </button>
                <button
                  type="button"
                  onClick={() => setShowBubble(false)}
                  title="Collapse bubble (keep Gemi walking)"
                  aria-label="Collapse bubble"
                  className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/75 hover:text-white cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            </div>

            {/* Narration */}
            <p className="text-[11px] sm:text-xs text-teal-50 leading-snug mb-2.5">
              {currentStop.narration}
            </p>

            {/* Quick Action Bar */}
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleWalkToStop(currentStop, safeStopIdx)}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#00F5D4] to-[#2dd4bf] text-[#04140e] text-[10px] font-black cursor-pointer whitespace-nowrap"
              >
                <span>{currentStop.ctaLabel || 'Show Section'}</span>
              </button>

              <button
                type="button"
                onClick={handleNextStop}
                className="inline-flex items-center gap-0.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[10px] font-bold cursor-pointer whitespace-nowrap"
              >
                <span>Next</span>
                <ChevronRight className="w-3 h-3" />
              </button>

              <button
                type="button"
                onClick={() => onOpenChat()}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#ff2d55] to-amber-500 text-white text-[10px] font-black cursor-pointer whitespace-nowrap ml-auto"
              >
                <MessageCircle className="w-3 h-3" />
                <span>Ask Brain</span>
              </button>
            </div>

            {/* Speech Bubble Pointer Tail */}
            <div
              aria-hidden="true"
              className={`absolute -bottom-2 w-3.5 h-3.5 bg-[#051d1a] border-r-2 border-b-2 border-[#00F5D4]/80 rotate-45 ${
                bubbleAlignRight ? 'right-10' : 'left-10'
              }`}
            />
          </div>
        )}

        {/* Full-Body Animated Crystal DJ Girl Character */}
        <div className="relative flex flex-col items-center">
          {/* Small Dismiss X on Hover/Corner */}
          <button
            type="button"
            onClick={onHide}
            title="Hide walking GemiPulse (re-open anytime from GemiPulse AI)"
            aria-label="Hide walking GemiPulse"
            className="absolute -top-1 -right-2 z-20 w-5 h-5 rounded-full bg-black/80 hover:bg-red-600 text-white border border-white/30 flex items-center justify-center cursor-pointer shadow-md"
          >
            <X className="w-2.5 h-2.5" />
          </button>

          <button
            type="button"
            onClick={() => {
              if (!showBubble) {
                setShowBubble(true);
              } else {
                onOpenChat(`Tell me deeply about ${currentStop.label} on BezzlePulse.`);
              }
            }}
            aria-label={`GemiPulse walking guide — tap to inspect ${currentStop.label} or ask anything`}
            title={`GemiPulse: ${currentStop.label} (Tap to ask her anything!)`}
            className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
          >
            {/* Flip horizontally based on walk direction */}
            <div
              style={{
                transform: facing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
                transition: 'transform 220ms ease',
              }}
              className={
                pose === 'walking'
                  ? 'gemi-walker-bob relative w-[86px] h-[112px] sm:w-[98px] sm:h-[128px]'
                  : 'gemi-walker-idle relative w-[86px] h-[112px] sm:w-[98px] sm:h-[128px]'
              }
            >
              {/* Soft Ground Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-14 h-3 rounded-full bg-[#00F5D4]/45 blur-sm"
              />

              {/* Head: Real GemiPulse Crystal Girl DJ Portrait in Faceted Halo */}
              <div className="relative z-10 mx-auto w-[58px] h-[58px] sm:w-[66px] sm:h-[66px] rounded-full p-[2.5px] bg-gradient-to-tr from-[#00F5D4] via-[#f5c542] to-[#ff2d55] shadow-[0_0_20px_rgba(0,245,212,0.7)]">
                <div className="w-full h-full rounded-full overflow-hidden bg-[#062421] border-2 border-[#04140e]">
                  <img
                    src={GEMIPULSE_PORTRAIT}
                    alt="GemiPulse Crystal DJ Girl"
                    style={{ objectPosition: '64% 26%', transform: 'scale(1.95)' }}
                    className="w-full h-full object-cover"
                  />
                </div>
                <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#04140e] animate-pulse" />
              </div>

              {/* Animated Faceted Crystal Body, Arms & Walking Legs (SVG) */}
              <svg
                viewBox="0 0 90 78"
                aria-hidden="true"
                className="relative z-0 mx-auto -mt-2 w-[78px] h-[64px] sm:w-[88px] sm:h-[72px] overflow-visible drop-shadow-[0_6px_12px_rgba(0,245,212,0.45)]"
              >
                <defs>
                  <linearGradient id="gemiCrystalSuit" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#00F5D4" />
                    <stop offset="55%" stopColor="#0ea5e9" />
                    <stop offset="100%" stopColor="#14b8a6" />
                  </linearGradient>
                  <linearGradient id="gemiGoldTrim" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#fde047" />
                    <stop offset="100%" stopColor="#d97706" />
                  </linearGradient>
                </defs>

                {/* Back Leg */}
                <g className={pose === 'walking' ? 'gemi-leg-b' : ''}>
                  <path
                    d="M36 36 L43 36 L41 64 L32 64 Z"
                    fill="#0d9488"
                    stroke="#04140e"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Gold Boot */}
                  <path
                    d="M31 60 L42 60 L46 68 L30 68 Z"
                    fill="url(#gemiGoldTrim)"
                    stroke="#04140e"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Front Leg */}
                <g className={pose === 'walking' ? 'gemi-leg-a' : ''}>
                  <path
                    d="M46 36 L54 36 L56 64 L47 64 Z"
                    fill="url(#gemiCrystalSuit)"
                    stroke="#04140e"
                    strokeWidth="2.2"
                    strokeLinejoin="round"
                  />
                  {/* Gold Boot */}
                  <path
                    d="M46 60 L57 60 L62 68 L45 68 Z"
                    fill="url(#gemiGoldTrim)"
                    stroke="#04140e"
                    strokeWidth="2"
                    strokeLinejoin="round"
                  />
                </g>

                {/* Back Arm (Swings when walking) */}
                <g className={pose === 'walking' ? 'gemi-arm-b' : ''}>
                  <path
                    d="M30 12 L22 28 L27 31 L36 16 Z"
                    fill="#0d9488"
                    stroke="#04140e"
                    strokeWidth="2.1"
                    strokeLinejoin="round"
                  />
                  <circle cx="24" cy="30" r="3.6" fill="#00F5D4" stroke="#04140e" strokeWidth="1.6" />
                </g>

                {/* Crystal Torso & Skirt */}
                <path
                  d="M31 8 L59 8 L56 26 L62 39 L28 39 L34 26 Z"
                  fill="url(#gemiCrystalSuit)"
                  stroke="#04140e"
                  strokeWidth="2.3"
                  strokeLinejoin="round"
                />
                {/* Facet Spark Lines */}
                <path d="M45 8 L37 25 L53 25 Z" fill="rgba(255,255,255,0.28)" />
                {/* Gold Belt */}
                <path
                  d="M32 25 L58 25 L56 30 L34 30 Z"
                  fill="url(#gemiGoldTrim)"
                  stroke="#04140e"
                  strokeWidth="1.6"
                />
                {/* Diamond Necklace Gem */}
                <polygon
                  points="45,10 49,15 45,20 41,15"
                  fill="#fde047"
                  stroke="#04140e"
                  strokeWidth="1.4"
                />

                {/* Front Arm (Points upward/outward when demonstrating a section!) */}
                <g
                  className={
                    pose === 'pointing'
                      ? 'gemi-arm-point'
                      : pose === 'walking'
                        ? 'gemi-arm-a'
                        : ''
                  }
                >
                  {pose === 'pointing' ? (
                    <>
                      <path
                        d="M57 12 L76 0 L80 6 L60 19 Z"
                        fill="url(#gemiCrystalSuit)"
                        stroke="#04140e"
                        strokeWidth="2.1"
                        strokeLinejoin="round"
                      />
                      {/* Glowing Pointing Spark */}
                      <circle cx="81" cy="2" r="4.5" fill="#fde047" stroke="#04140e" strokeWidth="1.4" />
                      <circle cx="84" cy="-2" r="2.2" fill="#00F5D4" />
                    </>
                  ) : (
                    <>
                      <path
                        d="M58 12 L68 27 L63 31 L53 16 Z"
                        fill="url(#gemiCrystalSuit)"
                        stroke="#04140e"
                        strokeWidth="2.1"
                        strokeLinejoin="round"
                      />
                      <circle cx="66" cy="29" r="3.6" fill="#00F5D4" stroke="#04140e" strokeWidth="1.6" />
                    </>
                  )}
                </g>
              </svg>
            </div>

            {/* Compact Name Tag Badge */}
            <span className="mt-0.5 px-2 py-0.5 rounded-full bg-[#051d1a]/95 border border-[#00F5D4]/75 text-[10px] font-black text-[#00F5D4] shadow-md whitespace-nowrap">
              GemiPulse · {pose === 'walking' ? 'Walking' : 'Live Demo'}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
}
