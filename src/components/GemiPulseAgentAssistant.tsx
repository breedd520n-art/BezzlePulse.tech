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
  X,
} from 'lucide-react';
import type { NavTab } from '../types';
import { GemiPulseGalleryModal, GEMIPULSE_ARTWORKS } from './GemiPulseGalleryModal';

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
  sender: 'gemipulse' | 'visitor';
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

const DEEP_STARTER_PROMPTS = [
  'Explain how BezzlePulse 85/15 split compares to traditional labels',
  'Write me a viral Dancehall hook inspired by St. Thomas, Jamaica',
  'What is trending in Jamaican & global music right now?',
  'Give me a step-by-step growth plan to hit 100K streams on BezzlePulse',
  'How does the 6.38 Billion global blast reach system work?',
];

function renderFormattedInline(line: string, keyPrefix: string) {
  const parts = line.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={`${keyPrefix}-b-${idx}`} className="font-extrabold text-amber-200">
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={`${keyPrefix}-c-${idx}`}
          className="px-1.5 py-0.5 rounded bg-black/45 border border-emerald-400/30 text-[#00F5D4] text-[11px] font-mono"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    return <span key={`${keyPrefix}-t-${idx}`}>{part}</span>;
  });
}

function FormattedReply({ text }: { text: string }) {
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
              className="font-display text-xs sm:text-sm font-black text-[#00F5D4] pt-1"
            >
              {renderFormattedInline(line.replace(/^#{1,4}\s+/, ''), `hd-${idx}`)}
            </p>
          );
        }
        if (/^[-*•]\s+/.test(line)) {
          return (
            <div key={`bl-${idx}`} className="flex items-start gap-1.5 pl-1">
              <span className="text-[#f5c542] font-black mt-0.5 shrink-0">•</span>
              <span className="flex-1">
                {renderFormattedInline(line.replace(/^[-*•]\s+/, ''), `bl-${idx}`)}
              </span>
            </div>
          );
        }
        const numMatch = line.match(/^(\d+)[.)]\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={`nm-${idx}`} className="flex items-start gap-1.5 pl-1">
              <span className="text-[#00F5D4] font-mono font-bold text-[11px] mt-0.5 shrink-0">
                {numMatch[1]}.
              </span>
              <span className="flex-1">{renderFormattedInline(numMatch[2], `nm-${idx}`)}</span>
            </div>
          );
        }
        return <p key={`p-${idx}`}>{renderFormattedInline(rawLine, `p-${idx}`)}</p>;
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

  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-welcome',
      sender: 'gemipulse',
      text: "Hey! I'm **GemiPulse** — now running on my **full live AI brain with web search**. Ask me *anything at all*: deep BezzlePulse strategy, 85/15 royalties, songwriting, coding, science, business, live news, or Jamaican culture — and I'll walk around the page showing you live!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<ChatMessage[]>(messages);
  messagesRef.current = messages;

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen, isTyping]);

  const askGemiPulseBrain = useCallback(
    async (rawPrompt: string, appendUserMessage = true) => {
      const prompt = rawPrompt.trim();
      if (!prompt || isTyping) return;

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
        // Send bounded non-error conversation history for rich multi-turn memory
        const historyPayload = messagesRef.current
          .filter((m) => !m.isError && m.id !== 'msg-welcome')
          .slice(-10)
          .map((m) => ({
            sender: m.sender,
            text: m.text,
          }));

        const res = await fetch('/api/gemipulse/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            message: prompt,
            history: historyPayload,
            context: {
              activeTab: activeTab || 'scenes',
              currentStopTitle: currentStopTitle || '',
              currentStopDetail: currentStopDetail || '',
              pageTitle: typeof document !== 'undefined' ? document.title : 'BezzlePulse',
            },
          }),
        });

        const data = (await res.json().catch(() => ({}))) as {
          reply?: string;
          sources?: GroundedSource[];
          suggestedAction?: SuggestedAction;
          error?: string;
        };

        if (!res.ok || !data.reply) {
          throw new Error(data.error || 'Unable to reach GemiPulse AI brain right now.');
        }

        const botMsg: ChatMessage = {
          id: `gem_${Date.now()}`,
          sender: 'gemipulse',
          text: data.reply,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          sources: Array.isArray(data.sources) ? data.sources : [],
          suggestedAction: data.suggestedAction,
          showCartoonDownloads: wantsCartoonPics,
        };

        setMessages((prev) => [...prev, botMsg]);
      } catch (err) {
        const errText = err instanceof Error ? err.message : 'Something went wrong asking GemiPulse.';
        setMessages((prev) => [
          ...prev,
          {
            id: `err_${Date.now()}`,
            sender: 'gemipulse',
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

  // If the walking guide sends a contextual prompt, auto-ask her brain right away
  useEffect(() => {
    if (prefillPrompt && prefillPrompt.trim()) {
      const next = prefillPrompt.trim();
      onClearPrefill?.();
      void askGemiPulseBrain(next, true);
    }
  }, [prefillPrompt, onClearPrefill, askGemiPulseBrain]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    void askGemiPulseBrain(inputText, true);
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

  return (
    <>
      {/* Floating Agent Cartoon Selfie Avatar Button */}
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
            className="group relative flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-full bg-gradient-to-r from-[#ff2d55] via-rose-600 to-amber-500 hover:brightness-110 text-white font-black text-xs shadow-[0_0_24px_rgba(255,45,85,0.55)] border-2 border-amber-300 cursor-pointer transition-transform duration-100 hover:scale-105 active:scale-95 whitespace-nowrap"
            title="Ask GemiPulse anything — Full Live AI Brain"
          >
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00F5D4] animate-ping" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00F5D4]" />
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0">
              <img
                src={GEMIPULSE_AVATAR}
                alt="GemiPulse AI Brain"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="hidden sm:inline tracking-wide font-black">Ask GemiPulse</span>
          </button>
        )}
      </div>

      {/* Live Deep Brain Chat Panel */}
      {isOpen && (
        <div className="fixed bottom-20 right-3 sm:right-5 z-50 w-[94vw] sm:w-[440px] max-h-[82vh] rounded-3xl bg-[#0b2523] border-2 border-[#00F5D4]/70 shadow-[0_14px_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden text-white">
          {/* Header */}
          <div className="flex items-center justify-between px-3.5 py-3 bg-gradient-to-r from-[#051816] via-[#0b2523] to-[#051816] border-b border-emerald-500/35 gap-2">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-[#00F5D4] shadow-md shrink-0">
                <img
                  src={GEMIPULSE_AVATAR}
                  alt="GemiPulse AI Brain"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <h3 className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5 truncate">
                  <span>GemiPulse Brain</span>
                  <Brain className="w-3.5 h-3.5 text-[#00F5D4] shrink-0" />
                </h3>
                <p className="text-[10px] text-[#00F5D4] truncate">
                  Ask Anything · Live Web Search · Walking Host
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              {onToggleWalker && (
                <button
                  type="button"
                  onClick={onToggleWalker}
                  title={isWalkerVisible ? 'Hide walking GemiPulse' : 'Show walking GemiPulse'}
                  className={`px-2 py-1 rounded-xl text-[10px] font-black border flex items-center gap-1 cursor-pointer transition-all duration-100 active:scale-95 ${
                    isWalkerVisible
                      ? 'bg-[#00F5D4]/20 text-[#00F5D4] border-[#00F5D4]/50'
                      : 'bg-white/10 text-white/75 border-white/20'
                  }`}
                >
                  <Footprints className="w-3 h-3" />
                  <span className="hidden sm:inline">{isWalkerVisible ? 'Walking' : 'Walk'}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setIsGalleryOpen(true)}
                className="px-2 py-1 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 text-amber-300 text-[10px] font-black border border-amber-400/40 flex items-center gap-1 cursor-pointer"
                title="View & Download GemiPulse Cartoon Pictures"
              >
                <ImageIcon className="w-3 h-3" />
                <span className="hidden sm:inline">Pics</span>
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-gray-200 hover:text-white cursor-pointer"
                aria-label="Close GemiPulse Brain"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Current Page Context Bar */}
          {currentStopTitle && (
            <div className="px-3.5 py-1.5 bg-[#04140e] border-b border-emerald-500/20 flex items-center justify-between gap-2 text-[10px] text-emerald-200">
              <span className="inline-flex items-center gap-1.5 truncate">
                <Sparkles className="w-3 h-3 text-[#f5c542] shrink-0" />
                <span className="truncate">
                  Currently demoing: <strong className="text-white">{currentStopTitle}</strong>
                </span>
              </span>
              {onStartWalkingTour && (
                <button
                  type="button"
                  onClick={() => {
                    onStartWalkingTour();
                    setIsOpen(false);
                  }}
                  className="text-[#00F5D4] font-bold hover:underline whitespace-nowrap cursor-pointer shrink-0"
                >
                  Tour Page →
                </button>
              )}
            </div>
          )}

          {/* Chat Messages */}
          <div className="flex-1 p-3.5 overflow-y-auto space-y-3 max-h-[420px] min-h-[260px] bg-[#04140e]">
            {messages.map((msg) => {
              const isAgent = msg.sender === 'gemipulse';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAgent ? 'items-start' : 'items-end'}`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-300/80 mb-1 px-1">
                    {isAgent && (
                      <div className="w-4 h-4 rounded-full overflow-hidden border border-[#00F5D4] shrink-0">
                        <img src={GEMIPULSE_AVATAR} alt="Gemi" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <span>{isAgent ? 'GemiPulse Brain' : 'You'}</span>
                    <span>·</span>
                    <span>{msg.timestamp}</span>
                  </div>

                  <div
                    className={`max-w-[92%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-[13px] leading-relaxed shadow-sm ${
                      msg.isError
                        ? 'bg-red-950/85 border border-red-400/50 text-red-100 rounded-tl-sm'
                        : isAgent
                          ? 'bg-[#0e322e] border border-[#00F5D4]/30 text-white rounded-tl-sm'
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
                            onClick={() => void askGemiPulseBrain(msg.retryPrompt!, false)}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/15 hover:bg-white/25 text-white text-[11px] font-bold cursor-pointer"
                          >
                            <RefreshCw className="w-3 h-3" />
                            <span>Retry Question</span>
                          </button>
                        )}
                      </div>
                    ) : isAgent ? (
                      <FormattedReply text={msg.text} />
                    ) : (
                      <p>{msg.text}</p>
                    )}

                    {/* Action Button to Walk/Open Feature */}
                    {msg.suggestedAction && !msg.isError && (
                      <div className="mt-2.5 pt-2 border-t border-white/10">
                        <button
                          type="button"
                          onClick={() => handleRunSuggestedAction(msg.suggestedAction!)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#00F5D4] to-[#2dd4bf] text-[#04140e] text-[11px] font-black cursor-pointer shadow-sm"
                        >
                          <Navigation className="w-3 h-3" />
                          <span>{msg.suggestedAction.label}</span>
                        </button>
                      </div>
                    )}

                    {/* Grounded Live Web Search Citations */}
                    {msg.sources && msg.sources.length > 0 && (
                      <div className="mt-2.5 pt-2 border-t border-emerald-400/20 space-y-1">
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

                    {/* In-chat Cartoon Download Cards */}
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
              <div className="flex items-center gap-2 text-[#00F5D4] text-xs px-2 py-1">
                <Brain className="w-3.5 h-3.5 animate-pulse" />
                <span>GemiPulse is thinking deeply &amp; searching...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Smart Starter Prompts */}
          <div className="px-3 py-2 bg-[#061c18] border-t border-emerald-500/25 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
            {DEEP_STARTER_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                disabled={isTyping}
                onClick={() => void askGemiPulseBrain(q, true)}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-[#00F5D4]/20 border border-white/10 hover:border-[#00F5D4]/40 text-emerald-100 whitespace-nowrap cursor-pointer disabled:opacity-50"
              >
                {q.length > 34 ? `${q.slice(0, 32)}…` : q}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-[#071a17] border-t border-emerald-500/30 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              disabled={isTyping}
              placeholder="Ask GemiPulse literally anything..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#041210] border border-emerald-500/35 text-white text-xs sm:text-sm focus:outline-none focus:border-[#00F5D4] disabled:opacity-60"
            />
            <button
              type="submit"
              disabled={isTyping || !inputText.trim()}
              className="p-2.5 rounded-xl bg-gradient-to-r from-[#00F5D4] to-[#0F766E] hover:brightness-110 text-[#04140e] cursor-pointer shadow-md shrink-0 disabled:opacity-45"
              aria-label="Send message to GemiPulse"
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
