import { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronRight,
  MessageCircle,
  Pause,
  Play,
  Sparkles,
  Square,
  Volume2,
  X,
} from 'lucide-react';
import type { NavTab } from '../types';
import {
  getActiveSpeechId,
  speakHostText,
  stopHostSpeech,
  type HostSpeaker,
} from '../utils/hostVoice';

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
      "I'm GemiPulse! Walking you through BezzlePulse live — tap Talk to hear my real voice, or Ask Brain for anything in the world.",
    tab: 'scenes',
    xPct: 8,
    ctaLabel: 'Show Me Zidan',
  },
  {
    id: 'bezzlewave-2027-blowup',
    label: 'BeZzle Wave · 2027 Web3',
    narration:
      "BezzlePulse Presents BeZzle Wave — Engage, Earn, 2027 Web3! Watch Waves, remix riddims, earn BP on every interaction, and keep 70 percent creator payouts!",
    sectionId: 'bezzlewave-2027-blowup',
    tab: 'scenes',
    xPct: 14,
    ctaLabel: 'Launch Wave',
  },
  {
    id: 'nora-vs-aru-ep-002',
    label: 'Nora vs ARU · Ep. 002',
    narration:
      "Blowing up worldwide from OG Circle Originals: Nora vs ARU Episode 002 — 'A Who Tief Mi Name? Meet Meta Trap'! Watch the live YouTube Short right here on Yard Kings 777.",
    sectionId: 'nora-vs-aru-ep-002',
    tab: 'scenes',
    xPct: 20,
    ctaLabel: 'Watch Ep. 002',
  },
  {
    id: 'zidan-xqlusiv-blowup',
    label: 'Zidan Xqlusiv · FREE FLOW',
    narration:
      "Here's Zidan Xqlusiv Dancer (Xckusiv) from St. Thomas! 'FREE FLOW' (Hits Not Myths) and '2027 Vibes' dual reels with 10 verified HD videos are blowing up worldwide.",
    sectionId: 'zidan-xqlusiv-blowup',
    tab: 'scenes',
    xPct: 26,
    ctaLabel: 'Jump to Video',
  },
  {
    id: 'bskleton-mind-highlight',
    label: 'Bskleton Mind Highlight',
    narration:
      '"My kindness is a choice, not a weakness — explain myself twice." Live HD mindset videos are front and center with 3.3K likes.',
    sectionId: 'bskleton-mind-highlight',
    tab: 'scenes',
    xPct: 48,
    ctaLabel: 'Jump to Highlight',
  },
  {
    id: 'active-dancers-blowup',
    label: 'Active Dancers · CRUSH DEM',
    narration:
      'Meet the Esty brothers — Jamaica\'s Viral Dancing Rastas! Watch all 6 HD "CRUSH DEM" #FullyActive routines live right here.',
    sectionId: 'active-dancers-blowup',
    tab: 'scenes',
    xPct: 18,
    ctaLabel: 'Watch CRUSH DEM',
  },
  {
    id: 'god-save-mi-soul-billboard',
    label: 'Niarbym · God Save My Soul',
    narration:
      'Stream Niarbym on the Won\'t Let Go Riddim cleanly inside BezzlePulse and earn +$0.05 USDC royalties per play!',
    sectionId: 'god-save-mi-soul-billboard',
    tab: 'scenes',
    xPct: 38,
    ctaLabel: 'Stream Track',
  },
  {
    id: 'og-radio-live-station',
    label: 'OG Radio 24/7 Live',
    narration:
      'Non-stop Clean & Reggae/Dancehall rotation spinning 24/7 — tap OG Radio up top for instant 1-click live playback.',
    sectionId: 'og-radio-live-station',
    tab: 'scenes',
    xPct: 58,
    ctaLabel: 'Tune In Live',
  },
  {
    id: 'share-and-pulse-hub',
    label: '6.38B Global Blast Hub',
    narration:
      'Blast music & reels toward 6.38 Billion connected people across 195 countries — all blast records save live to Traffic & Data.',
    sectionId: 'share-and-pulse-hub',
    tab: 'scenes',
    xPct: 14,
    ctaLabel: 'Open Blast Hub',
  },
  {
    id: 'bragga-phelps-records-blowup',
    label: 'Bragga Phelps · 34+ Artists',
    narration:
      'Full 34+ artist roster including Bish Meezy ("Silhouette" on Rich Faze Riddim), Prap King, Money Pallet, Ashwell & more!',
    sectionId: 'bragga-phelps-records-blowup',
    tab: 'scenes',
    xPct: 32,
    ctaLabel: 'See Full Roster',
  },
  {
    id: 'distribution',
    label: '85/15 Free Music Distro',
    narration:
      'Upload tracks free upfront and keep 85%–90% of your royalties — global DSP delivery + automatic ISRC codes!',
    tab: 'distribution',
    xPct: 50,
    ctaLabel: 'Open 85/15 Distro',
  },
  {
    id: 'referrals',
    label: 'Referral Rewards & Payouts',
    narration:
      'Invite friends for +$0.50 to +$1.25 USD each plus 5% partner credits on artists you bring to BezzlePulse!',
    tab: 'referrals',
    xPct: 22,
    ctaLabel: 'Open Referrals',
  },
];

export const ARU_TOUR_STOPS: GemiTourStop[] = [
  {
    id: 'dark-bloodline-777',
    label: 'DARK: Bloodline 777 · ARUENGO 777',
    narration:
      "Breaking from Kingston: ARUENGO Originals just unveiled DARK: Bloodline 777 led by Trapaneur — EFF & Ugly Head! Accountability, transparency, and opportunity. Same blood, same purpose. 777!",
    sectionId: 'dark-bloodline-777',
    tab: 'scenes',
    xPct: 62,
    ctaLabel: 'See Bloodline 777',
  },
  {
    id: 'aruengo-neura-legacy',
    label: 'ARU · Face of ARUENGO',
    narration:
      "Hey, I'm ARU — the face of ARUENGO 777. We create opportunity! I'm ready to connect, walk this page with you, and talk strategy live.",
    sectionId: 'aruengo-neura-legacy',
    tab: 'scenes',
    xPct: 68,
    ctaLabel: 'Meet ARUENGO',
  },
  {
    id: 'aru-global-blast',
    label: 'ARU · 6.38B Opportunity',
    narration:
      'Global reach means real opportunity. From Jamaica to 195 countries, BezzlePulse gives creators a direct line to 6.38 Billion connected people.',
    sectionId: 'share-and-pulse-hub',
    tab: 'scenes',
    xPct: 52,
    ctaLabel: 'Open Blast Hub',
  },
  {
    id: 'aru-roster',
    label: 'ARU · Bragga Phelps Legacy',
    narration:
      '34+ voices standing strong under Bragga Phelps Records and BezzlePulse. Every creator deserves ownership and real income.',
    sectionId: 'bragga-phelps-records-blowup',
    tab: 'scenes',
    xPct: 66,
    ctaLabel: 'See Roster',
  },
  {
    id: 'aru-distribution',
    label: 'ARU · Own 85%–90% Split',
    narration:
      'Why give away your masters? Upload free on BezzlePulse Distribution and keep 85% to 90% of every global stream.',
    tab: 'distribution',
    xPct: 44,
    ctaLabel: 'Open Distro',
  },
  {
    id: 'aru-marketplace',
    label: 'ARU · Creator Marketplace',
    narration:
      'Turn talent into steady income inside the Marketplace — promo packages, brand deals, beats, and direct creator services.',
    tab: 'marketplace',
    xPct: 62,
    ctaLabel: 'Open Market',
  },
  {
    id: 'aru-referrals',
    label: 'ARU · Partner Credits',
    narration:
      'Build your own network! Share BezzlePulse and earn referral rewards plus 5% partner credits on artists you empower.',
    tab: 'referrals',
    xPct: 56,
    ctaLabel: 'Open Referrals',
  },
  {
    id: 'aru-analytics',
    label: 'ARU · Live Traffic Data',
    narration:
      'Every campaign needs real proof. Track verified clicks, countries, and blast performance right inside Traffic & Data.',
    tab: 'analytics',
    xPct: 70,
    ctaLabel: 'View Analytics',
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
  onOpenChat: (prefillPrompt?: string, speaker?: HostSpeaker) => void;
  onNavigateTab: (tab: NavTab) => void;
  isAruVisible?: boolean;
  isAruWalking?: boolean;
  aruStopIndex?: number;
  onAruStopChange?: (idx: number) => void;
  onToggleAruWalk?: () => void;
  onHideAru?: () => void;
  onToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

const GEMIPULSE_PORTRAIT = '/assets/gemipulse/gemipulse_girl_cartoon.jpg';
const ARU_PORTRAIT = '/assets/aru_avatar.jpg';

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
  isAruVisible = true,
  isAruWalking = true,
  aruStopIndex = 0,
  onAruStopChange,
  onToggleAruWalk,
  onHideAru,
  onToast,
}: GemiPulseWalkerGuideProps) {
  const safeGemiIdx =
    ((stopIndex % GEMI_TOUR_STOPS.length) + GEMI_TOUR_STOPS.length) % GEMI_TOUR_STOPS.length;
  const safeAruIdx =
    ((aruStopIndex % ARU_TOUR_STOPS.length) + ARU_TOUR_STOPS.length) % ARU_TOUR_STOPS.length;

  const gemiStop = GEMI_TOUR_STOPS[safeGemiIdx];
  const aruStop = ARU_TOUR_STOPS[safeAruIdx];

  const [gemiXPct, setGemiXPct] = useState<number>(gemiStop.xPct);
  const [gemiFacing, setGemiFacing] = useState<'right' | 'left'>('right');
  const [gemiPose, setGemiPose] = useState<'walking' | 'pointing' | 'idle'>('pointing');
  const prevGemiXRef = useRef<number>(gemiStop.xPct);

  const [aruXPct, setAruXPct] = useState<number>(aruStop.xPct);
  const [aruFacing, setAruFacing] = useState<'right' | 'left'>('left');
  const [aruPose, setAruPose] = useState<'walking' | 'pointing' | 'idle'>('pointing');
  const prevAruXRef = useRef<number>(aruStop.xPct);

  // Only show one expanded bubble at a time so the two hosts never overlap text
  const [openBubble, setOpenBubble] = useState<HostSpeaker | null>('gemipulse');
  const [speakingHost, setSpeakingHost] = useState<HostSpeaker | null>(null);

  // Move GemiPulse smoothly toward her active stop
  useEffect(() => {
    if (!isVisible) return;
    const targetX = gemiStop.xPct;
    const delta = targetX - prevGemiXRef.current;

    if (Math.abs(delta) >= 1) {
      setGemiFacing(delta >= 0 ? 'right' : 'left');
      setGemiPose('walking');
      setGemiXPct(targetX);
      prevGemiXRef.current = targetX;

      const arriveTimer = window.setTimeout(() => {
        setGemiPose(isWalking ? 'pointing' : 'idle');
      }, 1900);
      return () => window.clearTimeout(arriveTimer);
    }
    setGemiPose(isWalking ? 'pointing' : 'idle');
  }, [gemiStop.xPct, isVisible, isWalking, safeGemiIdx]);

  // Move ARU smoothly toward her active stop
  useEffect(() => {
    if (!isAruVisible) return;
    const targetX = aruStop.xPct;
    const delta = targetX - prevAruXRef.current;

    if (Math.abs(delta) >= 1) {
      setAruFacing(delta >= 0 ? 'right' : 'left');
      setAruPose('walking');
      setAruXPct(targetX);
      prevAruXRef.current = targetX;

      const arriveTimer = window.setTimeout(() => {
        setAruPose(isAruWalking ? 'pointing' : 'idle');
      }, 1900);
      return () => window.clearTimeout(arriveTimer);
    }
    setAruPose(isAruWalking ? 'pointing' : 'idle');
  }, [aruStop.xPct, isAruVisible, isAruWalking, safeAruIdx]);

  // Auto-cycle GemiPulse walking along her stops
  useEffect(() => {
    if (!isVisible || !isWalking || isChatOpen) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      onStopChange((safeGemiIdx + 1) % GEMI_TOUR_STOPS.length);
    }, 9500);
    return () => window.clearInterval(interval);
  }, [isVisible, isWalking, isChatOpen, safeGemiIdx, onStopChange]);

  // Auto-cycle ARU walking along her stops (offset timing so they feel alive independently)
  useEffect(() => {
    if (!isAruVisible || !isAruWalking || isChatOpen || !onAruStopChange) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      onAruStopChange((safeAruIdx + 1) % ARU_TOUR_STOPS.length);
    }, 11500);
    return () => window.clearInterval(interval);
  }, [isAruVisible, isAruWalking, isChatOpen, safeAruIdx, onAruStopChange]);

  // Gently light up the section GemiPulse is pointing at when visible on screen
  useEffect(() => {
    if (!isVisible || !gemiStop.sectionId || activeTab !== 'scenes') return;
    const el = document.getElementById(gemiStop.sectionId);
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
  }, [activeTab, gemiStop.sectionId, isVisible, safeGemiIdx]);

  // Ensure openBubble stays valid if one host is hidden
  useEffect(() => {
    if (openBubble === 'gemipulse' && !isVisible) {
      setOpenBubble(isAruVisible ? 'aru' : null);
    } else if (openBubble === 'aru' && !isAruVisible) {
      setOpenBubble(isVisible ? 'gemipulse' : null);
    }
  }, [isVisible, isAruVisible, openBubble]);

  // Poll speech status lightly to keep icon synced when chat starts/stops audio
  useEffect(() => {
    const id = window.setInterval(() => {
      const current = getActiveSpeechId();
      if (!current) {
        setSpeakingHost(null);
      } else if (current.startsWith('walker-aru')) {
        setSpeakingHost('aru');
      } else if (current.startsWith('walker-gemipulse')) {
        setSpeakingHost('gemipulse');
      } else {
        setSpeakingHost(null);
      }
    }, 350);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => {
      clearAllSpotlights();
      stopHostSpeech();
    };
  }, []);

  const handleWalkToStop = useCallback(
    (speaker: HostSpeaker, stop: GemiTourStop, idx: number) => {
      if (speaker === 'gemipulse') {
        onStopChange(idx);
      } else {
        onAruStopChange?.(idx);
      }
      setOpenBubble(speaker);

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
    [activeTab, onAruStopChange, onNavigateTab, onStopChange],
  );

  const handleToggleSpeak = useCallback(
    (speaker: HostSpeaker, stop: GemiTourStop) => {
      const targetId = `walker-${speaker}-${stop.id}`;
      if (speakingHost === speaker && getActiveSpeechId() === targetId) {
        stopHostSpeech();
        setSpeakingHost(null);
        return;
      }
      setSpeakingHost(speaker);
      void speakHostText({
        text: stop.narration,
        speaker,
        id: targetId,
        onStart: () => setSpeakingHost(speaker),
        onEnd: () => setSpeakingHost((prev) => (prev === speaker ? null : prev)),
        onError: (msg) => {
          setSpeakingHost(null);
          onToast?.(msg, 'info');
        },
      });
    },
    [onToast, speakingHost],
  );

  if (!isVisible && !isAruVisible) return null;

  const gemiBubbleAlignRight = gemiXPct > 48;
  const aruBubbleAlignRight = aruXPct > 42;

  return (
    <div
      aria-label="BezzlePulse walking AI hosts"
      className={`fixed inset-x-0 bottom-[max(0.5rem,env(safe-area-inset-bottom))] h-[142px] sm:h-[158px] z-[38] pointer-events-none select-none overflow-visible transition-opacity duration-150 ${
        isChatOpen ? 'opacity-0 invisible' : 'opacity-100 visible'
      }`}
    >
      {/* ===================== GEMIPULSE (Crystal DJ Walking Host) ===================== */}
      {isVisible && (
        <div
          style={{
            left: `${gemiXPct}%`,
            transition: 'left 1.85s cubic-bezier(0.25, 0.8, 0.35, 1)',
          }}
          className="absolute bottom-0 w-fit pointer-events-auto"
        >
          {openBubble === 'gemipulse' && !isChatOpen && (
            <div
              className={`absolute bottom-[120px] sm:bottom-[140px] w-[264px] sm:w-[305px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#051d1a]/95 backdrop-blur-md border-2 border-[#00F5D4]/80 p-3 text-white shadow-[0_12px_36px_rgba(0,0,0,0.65),0_0_24px_rgba(0,245,212,0.28)] z-30 ${
                gemiBubbleAlignRight ? 'right-0' : 'left-0'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#00F5D4] truncate">
                  <Sparkles className="w-3 h-3 text-[#f5c542] shrink-0" />
                  <span className="truncate">{gemiStop.label}</span>
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleSpeak('gemipulse', gemiStop)}
                    title={speakingHost === 'gemipulse' ? 'Stop GemiPulse voice' : 'Hear GemiPulse talk'}
                    aria-label={speakingHost === 'gemipulse' ? 'Stop GemiPulse voice' : 'Hear GemiPulse talk'}
                    className={`px-1.5 py-1 rounded-lg border text-[10px] font-black inline-flex items-center gap-0.5 cursor-pointer ${
                      speakingHost === 'gemipulse'
                        ? 'bg-[#00F5D4] text-[#04140e] border-[#00F5D4] animate-pulse'
                        : 'bg-white/10 hover:bg-white/20 text-[#00F5D4] border-[#00F5D4]/35'
                    }`}
                  >
                    {speakingHost === 'gemipulse' ? (
                      <Square className="w-2.5 h-2.5 fill-current" />
                    ) : (
                      <Volume2 className="w-3 h-3" />
                    )}
                    <span>{speakingHost === 'gemipulse' ? 'Stop' : 'Talk'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={onToggleWalk}
                    title={isWalking ? 'Pause walking' : 'Resume walking'}
                    aria-label={isWalking ? 'Pause walking' : 'Resume walking'}
                    className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-[#f5c542] cursor-pointer"
                  >
                    {isWalking ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpenBubble(null)}
                    title="Collapse bubble"
                    aria-label="Collapse bubble"
                    className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/75 hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <p className="text-[11px] sm:text-xs text-teal-50 leading-snug mb-2.5">
                {gemiStop.narration}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleWalkToStop('gemipulse', gemiStop, safeGemiIdx)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#00F5D4] to-[#2dd4bf] text-[#04140e] text-[10px] font-black cursor-pointer whitespace-nowrap"
                >
                  <span>{gemiStop.ctaLabel || 'Show Section'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleWalkToStop(
                      'gemipulse',
                      GEMI_TOUR_STOPS[(safeGemiIdx + 1) % GEMI_TOUR_STOPS.length],
                      (safeGemiIdx + 1) % GEMI_TOUR_STOPS.length,
                    )
                  }
                  className="inline-flex items-center gap-0.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[10px] font-bold cursor-pointer whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3 h-3" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChat(undefined, 'gemipulse')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#ff2d55] to-amber-500 text-white text-[10px] font-black cursor-pointer whitespace-nowrap ml-auto"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>Ask Brain</span>
                </button>
              </div>

              <div
                aria-hidden="true"
                className={`absolute -bottom-2 w-3.5 h-3.5 bg-[#051d1a] border-r-2 border-b-2 border-[#00F5D4]/80 rotate-45 ${
                  gemiBubbleAlignRight ? 'right-10' : 'left-10'
                }`}
              />
            </div>
          )}

          <div className="relative flex flex-col items-center">
            <button
              type="button"
              onClick={onHide}
              title="Hide walking GemiPulse"
              aria-label="Hide walking GemiPulse"
              className="absolute -top-1 -right-2 z-20 w-5 h-5 rounded-full bg-black/80 hover:bg-red-600 text-white border border-white/30 flex items-center justify-center cursor-pointer shadow-md"
            >
              <X className="w-2.5 h-2.5" />
            </button>

            <button
              type="button"
              onClick={() => {
                if (openBubble !== 'gemipulse') {
                  setOpenBubble('gemipulse');
                } else {
                  onOpenChat(`Tell me deeply about ${gemiStop.label} on BezzlePulse.`, 'gemipulse');
                }
              }}
              aria-label={`GemiPulse walking guide — tap to talk or ask about ${gemiStop.label}`}
              title={`GemiPulse: ${gemiStop.label}`}
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
            >
              <div
                style={{
                  transform: gemiFacing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
                  transition: 'transform 220ms ease',
                }}
                className={
                  gemiPose === 'walking'
                    ? 'gemi-walker-bob relative w-[82px] h-[108px] sm:w-[96px] sm:h-[126px]'
                    : 'gemi-walker-idle relative w-[82px] h-[108px] sm:w-[96px] sm:h-[126px]'
                }
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-14 h-3 rounded-full bg-[#00F5D4]/45 blur-sm"
                />

                <div
                  className={`relative z-10 mx-auto w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] rounded-full p-[2.5px] bg-gradient-to-tr from-[#00F5D4] via-[#f5c542] to-[#ff2d55] ${
                    speakingHost === 'gemipulse'
                      ? 'shadow-[0_0_28px_rgba(0,245,212,1)] scale-105 transition-transform'
                      : 'shadow-[0_0_20px_rgba(0,245,212,0.7)]'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#062421] border-2 border-[#04140e]">
                    <img
                      src={GEMIPULSE_PORTRAIT}
                      alt="GemiPulse Crystal DJ Girl"
                      style={{ objectPosition: '64% 26%', transform: 'scale(1.95)' }}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span
                    className={`absolute top-0 right-0 w-3 h-3 rounded-full border-2 border-[#04140e] ${
                      speakingHost === 'gemipulse' ? 'bg-[#00F5D4] animate-ping' : 'bg-emerald-400 animate-pulse'
                    }`}
                  />
                </div>

                <svg
                  viewBox="0 0 90 78"
                  aria-hidden="true"
                  className="relative z-0 mx-auto -mt-2 w-[74px] h-[60px] sm:w-[86px] sm:h-[70px] overflow-visible drop-shadow-[0_6px_12px_rgba(0,245,212,0.45)]"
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
                  <g className={gemiPose === 'walking' ? 'gemi-leg-b' : ''}>
                    <path d="M36 36 L43 36 L41 64 L32 64 Z" fill="#0d9488" stroke="#04140e" strokeWidth="2.2" strokeLinejoin="round" />
                    <path d="M31 60 L42 60 L46 68 L30 68 Z" fill="url(#gemiGoldTrim)" stroke="#04140e" strokeWidth="2" strokeLinejoin="round" />
                  </g>
                  <g className={gemiPose === 'walking' ? 'gemi-leg-a' : ''}>
                    <path d="M46 36 L54 36 L56 64 L47 64 Z" fill="url(#gemiCrystalSuit)" stroke="#04140e" strokeWidth="2.2" strokeLinejoin="round" />
                    <path d="M46 60 L57 60 L62 68 L45 68 Z" fill="url(#gemiGoldTrim)" stroke="#04140e" strokeWidth="2" strokeLinejoin="round" />
                  </g>
                  <g className={gemiPose === 'walking' ? 'gemi-arm-b' : ''}>
                    <path d="M30 12 L22 28 L27 31 L36 16 Z" fill="#0d9488" stroke="#04140e" strokeWidth="2.1" strokeLinejoin="round" />
                    <circle cx="24" cy="30" r="3.6" fill="#00F5D4" stroke="#04140e" strokeWidth="1.6" />
                  </g>
                  <path d="M31 8 L59 8 L56 26 L62 39 L28 39 L34 26 Z" fill="url(#gemiCrystalSuit)" stroke="#04140e" strokeWidth="2.3" strokeLinejoin="round" />
                  <path d="M45 8 L37 25 L53 25 Z" fill="rgba(255,255,255,0.28)" />
                  <path d="M32 25 L58 25 L56 30 L34 30 Z" fill="url(#gemiGoldTrim)" stroke="#04140e" strokeWidth="1.6" />
                  <polygon points="45,10 49,15 45,20 41,15" fill="#fde047" stroke="#04140e" strokeWidth="1.4" />
                  <g className={gemiPose === 'pointing' ? 'gemi-arm-point' : gemiPose === 'walking' ? 'gemi-arm-a' : ''}>
                    {gemiPose === 'pointing' ? (
                      <>
                        <path d="M57 12 L76 0 L80 6 L60 19 Z" fill="url(#gemiCrystalSuit)" stroke="#04140e" strokeWidth="2.1" strokeLinejoin="round" />
                        <circle cx="81" cy="2" r="4.5" fill="#fde047" stroke="#04140e" strokeWidth="1.4" />
                        <circle cx="84" cy="-2" r="2.2" fill="#00F5D4" />
                      </>
                    ) : (
                      <>
                        <path d="M58 12 L68 27 L63 31 L53 16 Z" fill="url(#gemiCrystalSuit)" stroke="#04140e" strokeWidth="2.1" strokeLinejoin="round" />
                        <circle cx="66" cy="29" r="3.6" fill="#00F5D4" stroke="#04140e" strokeWidth="1.6" />
                      </>
                    )}
                  </g>
                </svg>
              </div>

              <span className="mt-0.5 px-2 py-0.5 rounded-full bg-[#051d1a]/95 border border-[#00F5D4]/75 text-[10px] font-black text-[#00F5D4] shadow-md whitespace-nowrap">
                GemiPulse · {speakingHost === 'gemipulse' ? 'Speaking' : gemiPose === 'walking' ? 'Walking' : 'Live'}
              </span>
            </button>
          </div>
        </div>
      )}

      {/* ===================== ARU (Face of ARUENGO Walking Host) ===================== */}
      {isAruVisible && (
        <div
          style={{
            left: `${aruXPct}%`,
            transition: 'left 2.1s cubic-bezier(0.25, 0.8, 0.35, 1)',
          }}
          className="absolute bottom-0 w-fit pointer-events-auto"
        >
          {openBubble === 'aru' && !isChatOpen && (
            <div
              className={`absolute bottom-[120px] sm:bottom-[140px] w-[264px] sm:w-[305px] max-w-[calc(100vw-2rem)] rounded-2xl bg-[#0a1630]/95 backdrop-blur-md border-2 border-[#f5c542]/85 p-3 text-white shadow-[0_12px_36px_rgba(0,0,0,0.7),0_0_24px_rgba(245,197,66,0.28)] z-30 ${
                aruBubbleAlignRight ? 'right-0' : 'left-0'
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-[#f5c542] truncate">
                  <Sparkles className="w-3 h-3 text-sky-400 shrink-0" />
                  <span className="truncate">{aruStop.label}</span>
                </span>
                <div className="flex items-center gap-1 shrink-0">
                  <button
                    type="button"
                    onClick={() => handleToggleSpeak('aru', aruStop)}
                    title={speakingHost === 'aru' ? 'Stop ARU voice' : 'Hear ARU talk'}
                    aria-label={speakingHost === 'aru' ? 'Stop ARU voice' : 'Hear ARU talk'}
                    className={`px-1.5 py-1 rounded-lg border text-[10px] font-black inline-flex items-center gap-0.5 cursor-pointer ${
                      speakingHost === 'aru'
                        ? 'bg-[#f5c542] text-[#081226] border-[#f5c542] animate-pulse'
                        : 'bg-white/10 hover:bg-white/20 text-[#f5c542] border-[#f5c542]/40'
                    }`}
                  >
                    {speakingHost === 'aru' ? (
                      <Square className="w-2.5 h-2.5 fill-current" />
                    ) : (
                      <Volume2 className="w-3 h-3" />
                    )}
                    <span>{speakingHost === 'aru' ? 'Stop' : 'Talk'}</span>
                  </button>
                  {onToggleAruWalk && (
                    <button
                      type="button"
                      onClick={onToggleAruWalk}
                      title={isAruWalking ? 'Pause ARU walking' : 'Resume ARU walking'}
                      aria-label={isAruWalking ? 'Pause ARU walking' : 'Resume ARU walking'}
                      className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-sky-300 cursor-pointer"
                    >
                      {isAruWalking ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 fill-current" />}
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpenBubble(null)}
                    title="Collapse bubble"
                    aria-label="Collapse bubble"
                    className="p-1 rounded-lg bg-white/10 hover:bg-white/20 text-white/75 hover:text-white cursor-pointer"
                  >
                    <X className="w-3 h-3" />
                  </button>
                </div>
              </div>

              <p className="text-[11px] sm:text-xs text-slate-100 leading-snug mb-2.5">
                {aruStop.narration}
              </p>

              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => handleWalkToStop('aru', aruStop, safeAruIdx)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#f5c542] to-amber-500 text-[#081226] text-[10px] font-black cursor-pointer whitespace-nowrap"
                >
                  <span>{aruStop.ctaLabel || 'Show Section'}</span>
                </button>

                <button
                  type="button"
                  onClick={() =>
                    handleWalkToStop(
                      'aru',
                      ARU_TOUR_STOPS[(safeAruIdx + 1) % ARU_TOUR_STOPS.length],
                      (safeAruIdx + 1) % ARU_TOUR_STOPS.length,
                    )
                  }
                  className="inline-flex items-center gap-0.5 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[10px] font-bold cursor-pointer whitespace-nowrap"
                >
                  <span>Next</span>
                  <ChevronRight className="w-3 h-3" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenChat(undefined, 'aru')}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-gradient-to-r from-[#2563eb] to-sky-500 text-white text-[10px] font-black cursor-pointer whitespace-nowrap ml-auto"
                >
                  <MessageCircle className="w-3 h-3" />
                  <span>Connect w/ ARU</span>
                </button>
              </div>

              <div
                aria-hidden="true"
                className={`absolute -bottom-2 w-3.5 h-3.5 bg-[#0a1630] border-r-2 border-b-2 border-[#f5c542]/85 rotate-45 ${
                  aruBubbleAlignRight ? 'right-10' : 'left-10'
                }`}
              />
            </div>
          )}

          <div className="relative flex flex-col items-center">
            {onHideAru && (
              <button
                type="button"
                onClick={onHideAru}
                title="Hide walking ARU"
                aria-label="Hide walking ARU"
                className="absolute -top-1 -right-2 z-20 w-5 h-5 rounded-full bg-black/80 hover:bg-red-600 text-white border border-white/30 flex items-center justify-center cursor-pointer shadow-md"
              >
                <X className="w-2.5 h-2.5" />
              </button>
            )}

            <button
              type="button"
              onClick={() => {
                if (openBubble !== 'aru') {
                  setOpenBubble('aru');
                } else {
                  onOpenChat(`ARU, tell me about ${aruStop.label} and how we create opportunity!`, 'aru');
                }
              }}
              aria-label={`ARU walking host — tap to connect or hear about ${aruStop.label}`}
              title={`ARU · ARUENGO: ${aruStop.label}`}
              className="group relative flex flex-col items-center cursor-pointer focus:outline-none"
            >
              <div
                style={{
                  transform: aruFacing === 'left' ? 'scaleX(-1)' : 'scaleX(1)',
                  transition: 'transform 220ms ease',
                }}
                className={
                  aruPose === 'walking'
                    ? 'gemi-walker-bob relative w-[82px] h-[108px] sm:w-[96px] sm:h-[126px]'
                    : 'gemi-walker-idle relative w-[82px] h-[108px] sm:w-[96px] sm:h-[126px]'
                }
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-1 left-1/2 -translate-x-1/2 w-14 h-3 rounded-full bg-[#f5c542]/45 blur-sm"
                />

                {/* Head: Real ARU Portrait in Navy/Gold ARUENGO Halo */}
                <div
                  className={`relative z-10 mx-auto w-[54px] h-[54px] sm:w-[64px] sm:h-[64px] rounded-full p-[2.5px] bg-gradient-to-tr from-[#f5c542] via-[#2563eb] to-[#fde047] ${
                    speakingHost === 'aru'
                      ? 'shadow-[0_0_28px_rgba(245,197,66,1)] scale-105 transition-transform'
                      : 'shadow-[0_0_20px_rgba(37,99,235,0.75)]'
                  }`}
                >
                  <div className="w-full h-full rounded-full overflow-hidden bg-[#0a1630] border-2 border-[#081226]">
                    <img
                      src={ARU_PORTRAIT}
                      alt="ARU — Face of ARUENGO"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <span
                    className={`absolute top-0 right-0 w-3 h-3 rounded-full border-2 border-[#081226] ${
                      speakingHost === 'aru' ? 'bg-[#f5c542] animate-ping' : 'bg-sky-400 animate-pulse'
                    }`}
                  />
                </div>

                {/* Animated Tailored Navy & Gold Executive Blazer Body (SVG) */}
                <svg
                  viewBox="0 0 90 78"
                  aria-hidden="true"
                  className="relative z-0 mx-auto -mt-2 w-[74px] h-[60px] sm:w-[86px] sm:h-[70px] overflow-visible drop-shadow-[0_6px_12px_rgba(37,99,235,0.5)]"
                >
                  <defs>
                    <linearGradient id="aruNavySuit" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#1e3a8a" />
                      <stop offset="60%" stopColor="#0f2147" />
                      <stop offset="100%" stopColor="#0a1630" />
                    </linearGradient>
                    <linearGradient id="aruGoldAccent" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0%" stopColor="#fde047" />
                      <stop offset="100%" stopColor="#d97706" />
                    </linearGradient>
                  </defs>

                  {/* Back Leg */}
                  <g className={aruPose === 'walking' ? 'gemi-leg-b' : ''}>
                    <path d="M36 37 L43 37 L41 64 L33 64 Z" fill="#0f2147" stroke="#040b18" strokeWidth="2.1" strokeLinejoin="round" />
                    <path d="M31 60 L42 60 L46 68 L30 68 Z" fill="url(#aruGoldAccent)" stroke="#040b18" strokeWidth="1.9" strokeLinejoin="round" />
                  </g>

                  {/* Front Leg */}
                  <g className={aruPose === 'walking' ? 'gemi-leg-a' : ''}>
                    <path d="M46 37 L54 37 L56 64 L47 64 Z" fill="url(#aruNavySuit)" stroke="#040b18" strokeWidth="2.1" strokeLinejoin="round" />
                    <path d="M46 60 L57 60 L62 68 L45 68 Z" fill="url(#aruGoldAccent)" stroke="#040b18" strokeWidth="1.9" strokeLinejoin="round" />
                  </g>

                  {/* Back Arm */}
                  <g className={aruPose === 'walking' ? 'gemi-arm-b' : ''}>
                    <path d="M30 12 L22 28 L27 31 L36 16 Z" fill="#0f2147" stroke="#040b18" strokeWidth="2.1" strokeLinejoin="round" />
                    <circle cx="24" cy="30" r="3.4" fill="#f5c542" stroke="#040b18" strokeWidth="1.4" />
                  </g>

                  {/* Tailored Navy Blazer Torso */}
                  <path d="M30 8 L60 8 L56 27 L61 39 L29 39 L34 27 Z" fill="url(#aruNavySuit)" stroke="#040b18" strokeWidth="2.3" strokeLinejoin="round" />
                  {/* Crisp White Inner Shirt V-Neck */}
                  <polygon points="45,8 39,8 45,25 51,8" fill="#f8fafc" stroke="#040b18" strokeWidth="1.2" />
                  {/* Gold Lapel Trim */}
                  <path d="M38 9 L45 25 L52 9" fill="none" stroke="#f5c542" strokeWidth="2.1" strokeLinejoin="round" />
                  {/* Gold Belt & Blazer Buttons */}
                  <path d="M33 26 L57 26 L56 30 L34 30 Z" fill="url(#aruGoldAccent)" stroke="#040b18" strokeWidth="1.5" />
                  <circle cx="45" cy="34" r="1.8" fill="#fde047" />
                  {/* Royal Blue Pocket Square */}
                  <polygon points="51,16 55,14 55,18" fill="#38bdf8" />

                  {/* Front Arm (Points with golden spark!) */}
                  <g className={aruPose === 'pointing' ? 'gemi-arm-point' : aruPose === 'walking' ? 'gemi-arm-a' : ''}>
                    {aruPose === 'pointing' ? (
                      <>
                        <path d="M57 12 L76 0 L80 6 L60 19 Z" fill="url(#aruNavySuit)" stroke="#040b18" strokeWidth="2.1" strokeLinejoin="round" />
                        {/* Royal Blue Cuff */}
                        <path d="M72 2 L77 -1 L80 4 L75 7 Z" fill="#2563eb" stroke="#040b18" strokeWidth="1.4" />
                        <circle cx="81" cy="2" r="4.3" fill="#fde047" stroke="#040b18" strokeWidth="1.4" />
                        <circle cx="84" cy="-2" r="2" fill="#38bdf8" />
                      </>
                    ) : (
                      <>
                        <path d="M58 12 L68 27 L63 31 L53 16 Z" fill="url(#aruNavySuit)" stroke="#040b18" strokeWidth="2.1" strokeLinejoin="round" />
                        <circle cx="66" cy="29" r="3.4" fill="#f5c542" stroke="#040b18" strokeWidth="1.4" />
                      </>
                    )}
                  </g>
                </svg>
              </div>

              <span className="mt-0.5 px-2 py-0.5 rounded-full bg-[#0a1630]/95 border border-[#f5c542]/80 text-[10px] font-black text-[#f5c542] shadow-md whitespace-nowrap">
                ARU · {speakingHost === 'aru' ? 'Speaking' : aruPose === 'walking' ? 'Walking' : 'ARUENGO'}
              </span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
