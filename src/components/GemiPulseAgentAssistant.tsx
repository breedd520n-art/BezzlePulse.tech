import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Brain,
  Download,
  ExternalLink,
  Footprints,
  Globe,
  Image as ImageIcon,
  Navigation,
  RefreshCw,
  Send,
  Sparkles,
  Square,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { NavTab } from '../types';
import { GemiPulseGalleryModal, GEMIPULSE_ARTWORKS } from './GemiPulseGalleryModal';
import {
  getActiveSpeechId,
  speakHostText,
  stopHostSpeech,
  type HostSpeaker,
} from '../utils/hostVoice';

interface GroundedSource {
  title: string;
  url: string;
}

interface SuggestedAction {
  label: string;
  type: 'tab' | 'section' | 'gallery' | 'theme' | 'tour';
  target: string;
}

interface ChatMessage {
  id: string;
  sender: 'gemipulse' | 'aru' | 'visitor';
  speaker?: HostSpeaker;
  text: string;
  timestamp: string;
  sources?: GroundedSource[];
  suggestedAction?: SuggestedAction;
  showCartoonDownloads?: boolean;
  isError?: boolean;
  retryPrompt?: string;
}

interface GemiPulseAgentAssistantProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onOpenDistribution: () => void;
  onOpenScrollFeed: () => void;
  onOpenReferrals?: () => void;
  onOpenThemeSelector?: () => void;
  onNavigateTab?: (tab: NavTab) => void;
  onWalkToSection?: (sectionId: string, tab?: NavTab) => void;
  onStartWalkingTour?: () => void;
  isWalkerVisible?: boolean;
  onToggleWalker?: () => void;
  isAruWalkerVisible?: boolean;
  onToggleAruWalker?: () => void;
  activeSpeaker?: HostSpeaker;
  onSpeakerChange?: (speaker: HostSpeaker) => void;
  activeTab?: NavTab;
  currentStopTitle?: string;
  currentStopDetail?: string;
  isOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  prefillPrompt?: string | null;
  onClearPrefill?: () => void;
  embeddedInDock?: boolean;
}

const GEMIPULSE_AVATAR = '/assets/gemipulse/gemipulse_girl_cartoon.jpg';
const ARU_AVATAR = '/assets/aru_avatar.jpg';

const GEMI_STARTER_PROMPTS = [
  'Explain how BezzlePulse 85/15 split compares to traditional labels',
  'Write me a viral Dancehall hook inspired by St. Thomas, Jamaica',
  'What is trending in Jamaican & global music right now?',
  'Give me a step-by-step growth plan to hit 100K streams on BezzlePulse',
  'How does the 6.38 Billion global blast reach system work?',
];

const ARU_STARTER_PROMPTS = [
  'Tell me about DARK: Bloodline 777 & ARUENGO 777',
  'Tell me the ARUENGO story & 5 management pillars',
  'Build a brand & marketing launch plan for my release',
  'How can creators turn ideas into steady income?',
  'How do referrals & partner credits build passive income?',
];

function renderFormattedInline(line: string, keyPrefix: string, isAru: boolean) {
  const parts = line.split(/(\*\*[^*]+\*\*|\*[^*\n]+\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong
          key={`${keyPrefix}-b-${idx}`}
          className={isAru ? 'font-extrabold text-[#f5c542]' : 'font-extrabold text-amber-200'}
        >
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('*') && part.endsWith('*') && part.length > 2) {
      return (
        <em key={`${keyPrefix}-i-${idx}`} className="italic text-white/95">
          {part.slice(1, -1)}
        </em>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className={`px-1.5 py-0.5 rounded bg-black/45 text-[11px] font-mono ${
            isAru
              ? 'border border-[#f5c542]/40 text-sky-300'
              : 'border border-emerald-400/30 text-[#00F5D4]'
          }`}
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

function FormattedReply({ text, isAru = false }: { text: string; isAru?: boolean }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5 break-words">
      {lines.map((rawLine, idx) => {
        const line = rawLine.trim();
        if (!line) {
          return <div key={`sp-${idx}`} className="h-1" />;
        }
        if (/^#{1,4}\s+/.test(line)) {
          return (
            <p
              key={`hd-${idx}`}
              className={`font-display text-xs sm:text-sm font-black pt-1 ${
                isAru ? 'text-[#f5c542]' : 'text-[#00F5D4]'
              }`}
            >
              {renderFormattedInline(line.replace(/^#{1,4}\s+/, ''), `hd-${idx}`, isAru)}
            </p>
          );
        }
        if (/^[-*•]\s+/.test(line)) {
          return (
            <div key={`bl-${idx}`} className="flex items-start gap-1.5 pl-1">
              <span className={`${isAru ? 'text-sky-400' : 'text-[#f5c542]'} font-black mt-0.5 shrink-0`}>•</span>
              <span className="flex-1">
                {renderFormattedInline(line.replace(/^[-*•]\s+/, ''), `bl-${idx}`, isAru)}
              </span>
            </div>
          );
        }
        const numMatch = line.match(/^(\d+)[.)]\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={`nm-${idx}`} className="flex items-start gap-1.5 pl-1">
              <span
                className={`font-mono font-bold text-[11px] mt-0.5 shrink-0 ${
                  isAru ? 'text-[#f5c542]' : 'text-[#00F5D4]'
                }`}
              >
                {numMatch[1]}.
              </span>
              <span className="flex-1">{renderFormattedInline(numMatch[2], `nm-${idx}`, isAru)}</span>
            </div>
          );
        }
        return <p key={`p-${idx}`}>{renderFormattedInline(rawLine, `p-${idx}`, isAru)}</p>;
      })}
    </div>
  );
}

export function GemiPulseAgentAssistant({
  onToast,
  onOpenDistribution,
  onOpenScrollFeed,
  onOpenReferrals,
  onOpenThemeSelector,
  onNavigateTab,
  onWalkToSection,
  onStartWalkingTour,
  isWalkerVisible = true,
  onToggleWalker,
  isAruWalkerVisible = true,
  onToggleAruWalker,
  activeSpeaker: controlledSpeaker,
  onSpeakerChange,
  activeTab,
  currentStopTitle,
  currentStopDetail,
  isOpen: controlledOpen,
  onOpenChange,
  prefillPrompt,
  onClearPrefill,
  embeddedInDock = false,
}: GemiPulseAgentAssistantProps) {
  const [internalOpen, setInternalOpen] = useState(false);
  const isOpen = controlledOpen !== undefined ? controlledOpen : internalOpen;
  const setIsOpen = useCallback(
    (next: boolean) => {
      if (onOpenChange) onOpenChange(next);
      else setInternalOpen(next);
    },
    [onOpenChange],
  );

  const [internalSpeaker, setInternalSpeaker] = useState<HostSpeaker>('gemipulse');
  const activeSpeaker = controlledSpeaker ?? internalSpeaker;
  const setActiveSpeaker = useCallback(
    (next: HostSpeaker) => {
      if (onSpeakerChange) onSpeakerChange(next);
      else setInternalSpeaker(next);
    },
    [onSpeakerChange],
  );

  const [autoSpeak, setAutoSpeak] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'gemipulse',
      speaker: 'gemipulse',
      text: "Hey! I'm **GemiPulse** — and my co-host **ARU** (Face of ARUENGO) is walking the page with me! Switch hosts up top anytime, tap **Talk** to hear our real voices, or ask us *anything in the world*.",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  messagesRef.current = messages;
  const activeSpeakerRef = useRef<HostSpeaker>(activeSpeaker);
  activeSpeakerRef.current = activeSpeaker;
  const autoSpeakRef = useRef<boolean>(autoSpeak);
  autoSpeakRef.current = autoSpeak;

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping]);

  // Keep per-message audio icon synced
  useEffect(() => {
    const id = window.setInterval(() => {
      const current = getActiveSpeechId();
      if (!current || !current.startsWith('chat-')) {
        setSpeakingMsgId(null);
      } else {
        setSpeakingMsgId(current.replace(/^chat-/, ''));
      }
    }, 350);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    return () => stopHostSpeech();
  }, []);

  const handleToggleSpeakMessage = useCallback(
    (msg: ChatMessage) => {
      const speechId = `chat-${msg.id}`;
      if (speakingMsgId === msg.id && getActiveSpeechId() === speechId) {
        stopHostSpeech();
        setSpeakingMsgId(null);
        return;
      }
      const speaker: HostSpeaker = msg.speaker || (msg.sender === 'aru' ? 'aru' : 'gemipulse');
      setSpeakingMsgId(msg.id);
      void speakHostText({
        text: msg.text,
        speaker,
        id: speechId,
        onStart: () => setSpeakingMsgId(msg.id),
        onEnd: () => setSpeakingMsgId((prev) => (prev === msg.id ? null : prev)),
        onError: (err) => {
          setSpeakingMsgId(null);
          onToast(err, 'info');
        },
      });
    },
    [onToast, speakingMsgId],
  );

  const askHostBrain = useCallback(
    async (rawPrompt: string, appendUserMessage = true, overrideSpeaker?: HostSpeaker) => {
      const prompt = rawPrompt.trim();
      if (!prompt || isTyping) return;

      const speaker = overrideSpeaker || activeSpeakerRef.current;
      const timeNow = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const wantsCartoonPics = /\b(cartoon|pic|picture|download.*art|gallery|wallpaper)\b/i.test(prompt);

      if (appendUserMessage) {
        const userMsg: ChatMessage = {
          id: `vis_${Date.now()}`,
          sender: 'visitor',
          text: prompt,
          timestamp: timeNow,
        };
        setMessages((prev) => [...prev, userMsg]);
        setInputText('');
      }

      setIsTyping(true);

      try {
        const historyPayload = messagesRef.current
          .filter((m) => !m.isError && m.id !== 'msg-welcome')
          .slice(-10)
          .map((m) => ({
            sender: m.sender === 'visitor' ? 'visitor' : 'gemipulse',
            text: m.text,
          }));

        const res = await fetch('/api/gemipulse/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: prompt,
            speaker,
            history: historyPayload,
            context: {
              activeTab: activeTab || 'scenes',
              currentStopTitle: currentStopTitle || '',
              currentStopDetail: currentStopDetail || '',
              pageTitle: typeof document !== 'undefined' ? document.title : 'BezzlePulse',
            },
          }),
        });

        const contentType = res.headers.get('content-type') || '';
        const data = contentType.includes('application/json')
          ? ((await res.json().catch(() => ({}))) as {
              reply?: string;
              sources?: GroundedSource[];
              suggestedAction?: SuggestedAction;
              error?: string;
            })
          : {};

        if (!res.ok || !data.reply) {
          const fallbackMsg =
            res.status === 404
              ? `${speaker === 'aru' ? 'ARU' : 'GemiPulse'}'s live server route isn't deployed yet on this domain. Publish/redeploy to activate live replies.`
              : `Unable to reach ${speaker === 'aru' ? 'ARU' : 'GemiPulse'} right now (HTTP ${res.status}).`;
          throw new Error(data.error || fallbackMsg);
        }

        const msgId = `${speaker}_${Date.now()}`;
        const botMsg: ChatMessage = {
          id: msgId,
          sender: speaker,
          speaker,
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: Array.isArray(data.sources) ? data.sources : [],
          suggestedAction: data.suggestedAction,
          showCartoonDownloads: speaker === 'gemipulse' && wantsCartoonPics,
        };

        setMessages((prev) => [...prev, botMsg]);

        if (autoSpeakRef.current) {
          setSpeakingMsgId(msgId);
          void speakHostText({
            text: data.reply,
            speaker,
            id: `chat-${msgId}`,
            onStart: () => setSpeakingMsgId(msgId),
            onEnd: () => setSpeakingMsgId((prev) => (prev === msgId ? null : prev)),
          });
        }
      } catch (err) {
        const errText =
          err instanceof Error
            ? err.message
            : `Something went wrong asking ${speaker === 'aru' ? 'ARU' : 'GemiPulse'}.`;
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            sender: speaker,
            speaker,
            text: errText,
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            isError: true,
            retryPrompt: prompt,
          },
        ]);
        onToast(errText, 'error');
      } finally {
        setIsTyping(false);
      }
    },
    [activeTab, currentStopDetail, currentStopTitle, isTyping, onToast],
  );

  // Auto-ask when a walking host sends a contextual prompt
  useEffect(() => {
    if (prefillPrompt && prefillPrompt.trim()) {
      const next = prefillPrompt.trim();
      onClearPrefill?.();
      void askHostBrain(next, true, activeSpeakerRef.current);
    }
  }, [prefillPrompt, onClearPrefill, askHostBrain]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    void askHostBrain(inputText, true);
  };

  const handleSwitchSpeaker = (next: HostSpeaker) => {
    if (next === activeSpeaker) return;
    setActiveSpeaker(next);
    stopHostSpeech();
    setSpeakingMsgId(null);
    const introKey = `intro-${next}`;
    if (!messagesRef.current.some((m) => m.id === introKey)) {
      const introText =
        next === 'aru'
          ? "Hi, I'm **ARU** — the face of **ARUENGO** (*We Create Opportunity*). I'm connected and ready! Ask me about brand building, creator income, strategy, BezzlePulse, or anything on your mind."
          : "Back with you — **GemiPulse** live on the decks! Ask me anything or tap Talk to hear me speak.";
      setMessages((prev) => [
        ...prev,
        {
          id: introKey,
          sender: next,
          speaker: next,
          text: introText,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
      if (autoSpeakRef.current) {
        void speakHostText({
          text: introText,
          speaker: next,
          id: `chat-${introKey}`,
          onStart: () => setSpeakingMsgId(introKey),
          onEnd: () => setSpeakingMsgId((prev) => (prev === introKey ? null : prev)),
        });
      }
    }
  };

  const handleRunSuggestedAction = (action: SuggestedAction) => {
    if (action.type === 'gallery') {
      setIsGalleryOpen(true);
      return;
    }
    if (action.type === 'theme') {
      onOpenThemeSelector?.();
      setIsOpen(false);
      return;
    }
    if (action.type === 'tour') {
      onStartWalkingTour?.();
      setIsOpen(false);
      return;
    }
    if (action.type === 'section') {
      if (onWalkToSection) {
        onWalkToSection(action.target, 'scenes');
      } else {
        document.getElementById(action.target)?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
      setIsOpen(false);
      return;
    }
    if (action.type === 'tab') {
      if (action.target === 'distribution') onOpenDistribution();
      else if (action.target === 'scrollfeed') onOpenScrollFeed();
      else if (action.target === 'referrals' && onOpenReferrals) onOpenReferrals();
      else onNavigateTab?.(action.target as NavTab);
      setIsOpen(false);
    }
  };

  const isAruActive = activeSpeaker === 'aru';
  const starterPrompts = isAruActive ? ARU_STARTER_PROMPTS : GEMI_STARTER_PROMPTS;

  return (
    <>
      {/* Floating Dual-Host Launcher Button */}
      <div
        className={
          embeddedInDock
            ? 'flex flex-col items-end pointer-events-auto'
            : 'fixed bottom-28 right-3 sm:right-5 z-40 flex flex-col items-end gap-2 pointer-events-auto'
        }
      >
        {!isOpen && (
          <button
            type="button"
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center gap-1.5 p-1.5 sm:px-3 sm:py-2 rounded-full bg-gradient-to-r from-[#ff2d55] via-rose-600 to-amber-500 hover:brightness-110 text-white font-black text-xs shadow-[0_0_24px_rgba(255,45,85,0.55)] border-2 border-amber-300 cursor-pointer transition-transform duration-100 hover:scale-105 active:scale-95 whitespace-nowrap"
            title="Talk to GemiPulse & ARU — Full Live AI Brain + Voice"
          >
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00F5D4] animate-ping" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00F5D4]" />
            <div className="flex -space-x-2.5 shrink-0">
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#00F5D4] shadow-md z-10">
                <img src={GEMIPULSE_AVATAR} alt="GemiPulse" className="w-full h-full object-cover" />
              </div>
              <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#f5c542] shadow-md">
                <img src={ARU_AVATAR} alt="ARU" className="w-full h-full object-cover object-top" />
              </div>
            </div>
            <span className="hidden sm:inline tracking-wide font-black pl-0.5">Gemi &amp; ARU</span>
          </button>
        )}
      </div>

      {/* Live Dual-Host Brain & Voice Chat Panel */}
      {isOpen && (
        <div
          className={`fixed inset-x-2.5 sm:inset-x-auto sm:right-5 top-[max(0.5rem,env(safe-area-inset-top))] sm:top-auto bottom-[max(0.75rem,env(safe-area-inset-bottom))] sm:bottom-20 z-50 sm:w-[448px] sm:h-[min(82dvh,680px)] rounded-3xl shadow-[0_14px_60px_rgba(0,0,0,0.88)] flex flex-col overflow-hidden text-white border-2 ${
            isAruActive ? 'bg-[#0a1630] border-[#f5c542]/80' : 'bg-[#0b2523] border-[#00F5D4]/75'
          }`}
        >
          {/* Header */}
          <div
            className={`flex items-center justify-between px-3.5 py-2.5 border-b gap-2 ${
              isAruActive
                ? 'bg-gradient-to-r from-[#060e21] via-[#0e2047] to-[#060e21] border-[#f5c542]/35'
                : 'bg-gradient-to-r from-[#051816] via-[#0b2523] to-[#051816] border-emerald-500/35'
            }`}
          >
            <div className="flex items-center gap-2.5 min-w-0">
              <div
                className={`w-10 h-10 rounded-2xl overflow-hidden border-2 shadow-md shrink-0 ${
                  isAruActive ? 'border-[#f5c542]' : 'border-[#00F5D4]'
                }`}
              >
                <img
                  src={isAruActive ? ARU_AVATAR : GEMIPULSE_AVATAR}
                  alt={isAruActive ? 'ARU — Face of ARUENGO' : 'GemiPulse AI Brain'}
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5 truncate">
                  <span>{isAruActive ? 'ARU · ARUENGO' : 'GemiPulse Brain'}</span>
                  <Brain
                    className={`w-3.5 h-3.5 shrink-0 ${isAruActive ? 'text-[#f5c542]' : 'text-[#00F5D4]'}`}
                  />
                </h3>
                <p className={`text-[10px] truncate ${isAruActive ? 'text-[#f5c542]' : 'text-[#00F5D4]'}`}>
                  {isAruActive
                    ? 'We Create Opportunity · Live Voice & Web'
                    : 'Ask Anything · Live Voice & Web Search'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {/* Auto-Talk Voice Toggle */}
              <button
                type="button"
                onClick={() => {
                  const next = !autoSpeak;
                  setAutoSpeak(next);
                  if (!next) {
                    stopHostSpeech();
                    setSpeakingMsgId(null);
                  } else {
                    onToast(
                      `Auto-voice ON — ${isAruActive ? 'ARU' : 'GemiPulse'} will speak every reply!`,
                      'success',
                    );
                  }
                }}
                title={autoSpeak ? 'Auto-voice ON (tap to mute)' : 'Turn ON auto-voice replies'}
                aria-label={autoSpeak ? 'Mute auto voice' : 'Enable auto voice'}
                className={`px-2 py-1 rounded-xl text-[10px] font-black border flex items-center gap-1 cursor-pointer ${
                  autoSpeak
                    ? 'bg-amber-400 text-[#081226] border-amber-300'
                    : 'bg-white/10 text-white/80 border-white/20 hover:bg-white/20'
                }`}
              >
                {autoSpeak ? <Volume2 className="w-3 h-3" /> : <VolumeX className="w-3 h-3" />}
                <span className="hidden sm:inline">{autoSpeak ? 'Voice' : 'Mute'}</span>
              </button>

              <button
                type="button"
                onClick={() => setIsGalleryOpen(true)}
                className="px-2 py-1 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 text-amber-300 text-[10px] font-black border border-amber-400/40 flex items-center gap-1 cursor-pointer"
                title="View & Download GemiPulse Cartoon Pictures"
              >
                <ImageIcon className="w-3 h-3" />
              </button>
              <button
                type="button"
                onClick={() => {
                  stopHostSpeech();
                  setIsOpen(false);
                }}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white cursor-pointer"
                aria-label="Close AI Host Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Host Switcher + Walk Toggles Bar */}
          <div className="px-3 py-2 bg-black/35 border-b border-white/10 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleSwitchSpeaker('gemipulse')}
                className={`inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
                  !isAruActive
                    ? 'bg-[#00F5D4]/20 border-[#00F5D4] text-[#00F5D4] shadow-[0_0_12px_rgba(0,245,212,0.3)]'
                    : 'bg-white/5 border-white/15 text-white/75 hover:bg-white/10'
                }`}
              >
                <img
                  src={GEMIPULSE_AVATAR}
                  alt="GemiPulse"
                  className="w-5 h-5 rounded-full object-cover border border-[#00F5D4]"
                />
                <span>GemiPulse</span>
              </button>

              <button
                type="button"
                onClick={() => handleSwitchSpeaker('aru')}
                className={`inline-flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full text-[11px] font-black border cursor-pointer ${
                  isAruActive
                    ? 'bg-[#f5c542]/20 border-[#f5c542] text-[#f5c542] shadow-[0_0_12px_rgba(245,197,66,0.3)]'
                    : 'bg-white/5 border-white/15 text-white/75 hover:bg-white/10'
                }`}
              >
                <img
                  src={ARU_AVATAR}
                  alt="ARU"
                  className="w-5 h-5 rounded-full object-cover object-top border border-[#f5c542]"
                />
                <span>ARU</span>
              </button>
            </div>

            <div className="flex items-center gap-1">
              {onToggleWalker && (
                <button
                  type="button"
                  onClick={onToggleWalker}
                  title={isWalkerVisible ? 'Hide walking GemiPulse' : 'Show walking GemiPulse'}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border inline-flex items-center gap-1 cursor-pointer ${
                    isWalkerVisible
                      ? 'bg-[#00F5D4]/15 text-[#00F5D4] border-[#00F5D4]/40'
                      : 'bg-white/5 text-white/60 border-white/15'
                  }`}
                >
                  <Footprints className="w-3 h-3" />
                  <span>Gemi</span>
                </button>
              )}
              {onToggleAruWalker && (
                <button
                  type="button"
                  onClick={onToggleAruWalker}
                  title={isAruWalkerVisible ? 'Hide walking ARU' : 'Show walking ARU'}
                  className={`px-2 py-1 rounded-lg text-[10px] font-bold border inline-flex items-center gap-1 cursor-pointer ${
                    isAruWalkerVisible
                      ? 'bg-[#f5c542]/15 text-[#f5c542] border-[#f5c542]/45'
                      : 'bg-white/5 text-white/60 border-white/15'
                  }`}
                >
                  <Footprints className="w-3 h-3" />
                  <span>ARU</span>
                </button>
              )}
            </div>
          </div>

          {/* Current Page Context Bar */}
          {currentStopTitle && (
            <div className="px-3.5 py-1.5 bg-black/45 border-b border-white/10 flex items-center justify-between gap-2 text-[10px] text-emerald-200">
              <span className="inline-flex items-center gap-1.5 truncate">
                <Sparkles className="w-3 h-3 text-[#f5c542] shrink-0" />
                <span className="truncate">
                  Live stop: <strong className="text-white">{currentStopTitle}</strong>
                </span>
              </span>
              {onStartWalkingTour && (
                <button
                  type="button"
                  onClick={() => {
                    onStartWalkingTour();
                    setIsOpen(false);
                  }}
                  className={`font-bold hover:underline whitespace-nowrap cursor-pointer shrink-0 ${
                    isAruActive ? 'text-[#f5c542]' : 'text-[#00F5D4]'
                  }`}
                >
                  Tour Page →
                </button>
              )}
            </div>
          )}

          {/* Chat Messages */}
          <div
            className={`flex-1 min-h-0 p-3.5 overflow-y-auto space-y-3 ${
              isAruActive ? 'bg-[#050c1d]' : 'bg-[#04140e]'
            }`}
          >
            {messages.map((msg) => {
              const isAgent = msg.sender !== 'visitor';
              const msgIsAru = msg.speaker === 'aru' || msg.sender === 'aru';
              const isSpeakingThis = speakingMsgId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAgent ? 'items-start' : 'items-end'}`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-white/70 mb-1 px-1">
                    {isAgent && (
                      <div
                        className={`w-4 h-4 rounded-full overflow-hidden border shrink-0 ${
                          msgIsAru ? 'border-[#f5c542]' : 'border-[#00F5D4]'
                        }`}
                      >
                        <img
                          src={msgIsAru ? ARU_AVATAR : GEMIPULSE_AVATAR}
                          alt={msgIsAru ? 'ARU' : 'Gemi'}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                    )}
                    <span className={msgIsAru ? 'text-[#f5c542] font-bold' : isAgent ? 'text-[#00F5D4] font-bold' : ''}>
                      {isAgent ? (msgIsAru ? 'ARU · ARUENGO' : 'GemiPulse Brain') : 'You'}
                    </span>
                    <span>·</span>
                    <span>{msg.timestamp}</span>
                    {isAgent && !msg.isError && (
                      <button
                        type="button"
                        onClick={() => handleToggleSpeakMessage(msg)}
                        title={isSpeakingThis ? 'Stop speaking' : `Hear ${msgIsAru ? 'ARU' : 'GemiPulse'} speak this reply`}
                        className={`ml-1 inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md border text-[9px] font-black cursor-pointer ${
                          isSpeakingThis
                            ? msgIsAru
                              ? 'bg-[#f5c542] text-[#081226] border-[#f5c542] animate-pulse'
                              : 'bg-[#00F5D4] text-[#04140e] border-[#00F5D4] animate-pulse'
                            : 'bg-white/10 hover:bg-white/20 text-white/85 border-white/15'
                        }`}
                      >
                        {isSpeakingThis ? (
                          <Square className="w-2.5 h-2.5 fill-current" />
                        ) : (
                          <Volume2 className="w-2.5 h-2.5" />
                        )}
                        <span>{isSpeakingThis ? 'Stop' : 'Talk'}</span>
                      </button>
                    )}
                  </div>

                  <div
                    className={`max-w-[92%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-sm ${
                      msg.isError
                        ? 'bg-red-950/85 border border-red-400/50 text-red-100 rounded-tl-sm'
                        : isAgent
                          ? msgIsAru
                            ? 'bg-[#10244d] border border-[#f5c542]/40 text-white rounded-tl-sm'
                            : 'bg-[#0e322e] border border-[#00F5D4]/30 text-white rounded-tl-sm'
                          : 'bg-gradient-to-r from-[#ff2d55] to-rose-600 text-white rounded-tr-sm font-medium'
                    }`}
                  >
                    {msg.isError ? (
                      <div className="space-y-2">
                        <p className="flex items-start gap-1.5">
                          <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" />
                          <span>{msg.text}</span>
                        </p>
                        {msg.retryPrompt && (
                          <button
                            type="button"
                            onClick={() => void askHostBrain(msg.retryPrompt!, false, msg.speaker)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Retry Question</span>
                          </button>
                        )}
                      </div>
                    ) : isAgent ? (
                      <FormattedReply text={msg.text} isAru={msgIsAru} />
                    ) : (
                      <p>{msg.text}</p>
                    )}

                    {msg.suggestedAction && !msg.isError && (
                      <div className="mt-2.5 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => handleRunSuggestedAction(msg.suggestedAction!)}
                          className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-[11px] font-black cursor-pointer shadow-sm ${
                            msgIsAru
                              ? 'bg-gradient-to-r from-[#f5c542] to-amber-500 text-[#081226]'
                              : 'bg-gradient-to-r from-[#00F5D4] to-[#2dd4bf] text-[#04140e]'
                          }`}
                        >
                          <Navigation className="w-3 h-3" />
                          <span>{msg.suggestedAction.label}</span>
                        </button>
                      </div>
                    )}

                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-white/15 space-y-1">
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                          <Globe className="w-3 h-3" />
                          <span>Live Sources</span>
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {msg.sources.map((src) => (
                            <a
                              key={src.url}
                              href={src.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-black/45 hover:bg-black/70 border border-emerald-400/30 text-[10px] text-[#00F5D4] max-w-full truncate"
                            >
                              <span className="truncate max-w-[160px]">{src.title}</span>
                              <ExternalLink className="w-2.5 h-2.5 shrink-0" />
                            </a>
                          ))}
                        </div>
                      </div>
                    )}

                    {msg.showCartoonDownloads && (
                      <div className="mt-3 pt-3 border-t border-emerald-400/25 space-y-2.5">
                        <div className="grid grid-cols-2 gap-2">
                          {GEMIPULSE_ARTWORKS.slice(0, 2).map((art) => (
                            <div
                              key={art.id}
                              className="rounded-xl overflow-hidden bg-black/60 border border-white/15 p-2 flex flex-col justify-between"
                            >
                              <div className="aspect-[4/3] rounded-lg overflow-hidden bg-black/80 mb-1.5">
                                <img
                                  src={art.src}
                                  alt={art.title}
                                  className="w-full h-full object-cover"
                                />
                              </div>
                              <p className="text-[10px] font-bold text-white truncate mb-1.5">
                                {art.title.replace('GemiPulse — ', '')}
                              </p>
                              <a
                                href={art.src}
                                download={art.filename}
                                onClick={() => onToast(`Downloading ${art.title}!`, 'success')}
                                className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-[#00F5D4] text-[#04140e] text-[10px] font-black cursor-pointer"
                              >
                                <Download className="w-3 h-3" />
                                <span>Download</span>
                              </a>
                            </div>
                          ))}
                        </div>
                        <button
                          type="button"
                          onClick={() => setIsGalleryOpen(true)}
                          className="w-full py-2 px-3 rounded-xl bg-amber-400/20 hover:bg-amber-400/30 text-amber-300 text-xs font-black border border-amber-400/40 cursor-pointer flex items-center justify-center gap-1.5"
                        >
                          <ImageIcon className="w-3.5 h-3.5" />
                          <span>Open Full HD Gallery (All 3 Pics)</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {isTyping && (
              <div
                className={`flex items-center gap-2 text-xs px-2 py-1 ${
                  isAruActive ? 'text-[#f5c542]' : 'text-[#00F5D4]'
                }`}
              >
                <Brain className="w-3.5 h-3.5 animate-pulse" />
                <span>
                  {isAruActive
                    ? 'ARU is thinking & preparing her answer...'
                    : 'GemiPulse is thinking deeply & searching...'}
                </span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Starter Prompts */}
          <div className="px-3 py-2 bg-black/40 border-t border-white/10 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
            {starterPrompts.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isTyping}
                onClick={() => void askHostBrain(q, true)}
                className={`px-2.5 py-1 rounded-lg border whitespace-nowrap cursor-pointer disabled:opacity-50 ${
                  isAruActive
                    ? 'bg-white/10 hover:bg-[#f5c542]/20 border-white/10 hover:border-[#f5c542]/45 text-amber-50'
                    : 'bg-white/10 hover:bg-[#00F5D4]/20 border-white/10 hover:border-[#00F5D4]/40 text-emerald-100'
                }`}
              >
                {q.length > 34 ? `${q.slice(0, 32)}…` : q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-black/50 border-t border-white/15 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              placeholder={
                isAruActive
                  ? 'Ask ARU anything about strategy, ARUENGO, or life...'
                  : 'Ask GemiPulse literally anything...'
              }
              className={`flex-1 px-3.5 py-2.5 rounded-xl bg-black/50 border text-white text-xs sm:text-sm focus:outline-none disabled:opacity-60 ${
                isAruActive
                  ? 'border-[#f5c542]/40 focus:border-[#f5c542]'
                  : 'border-emerald-500/35 focus:border-[#00F5D4]'
              }`}
            />
            <button
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className={`p-2.5 rounded-xl hover:brightness-110 cursor-pointer shadow-md shrink-0 disabled:opacity-45 ${
                isAruActive
                  ? 'bg-gradient-to-r from-[#f5c542] to-amber-500 text-[#081226]'
                  : 'bg-gradient-to-r from-[#00F5D4] to-[#0F766E] text-[#04140e]'
              }`}
              aria-label={`Send message to ${isAruActive ? 'ARU' : 'GemiPulse'}`}
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Full HD Cartoon Gallery Modal */}
      <GemiPulseGalleryModal
        isOpen={isGalleryOpen}
        onClose={() => setIsGalleryOpen(false)}
        onToast={onToast}
      />
    </>
  );
}
