import { useState, useRef, useEffect } from 'react';
import { Bot, Download, Image as ImageIcon, MessageCircle, Send, Sparkles, X, Zap } from 'lucide-react';
import { GemiPulseGalleryModal, GEMIPULSE_ARTWORKS } from './GemiPulseGalleryModal';

interface ChatMessage {
  id: string;
  sender: 'gemipulse' | 'visitor';
  text: string;
  timestamp: string;
  showCartoonDownloads?: boolean;
}

interface GemiPulseAgentAssistantProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onOpenDistribution: () => void;
  onOpenScrollFeed: () => void;
  onOpenReferrals?: () => void;
  onOpenThemeSelector?: () => void;
  embeddedInDock?: boolean;
}

const GEMIPULSE_AVATAR = '/assets/gemipulse/gemipulse_girl_cartoon.jpg';

export function GemiPulseAgentAssistant({
  onToast,
  onOpenDistribution,
  onOpenScrollFeed,
  onOpenReferrals,
  onOpenThemeSelector,
  embeddedInDock = false,
}: GemiPulseAgentAssistantProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'gemipulse',
      text: "👋 Hey everyone! I'm GemiPulse — your live AI agent & host here on BezzlePulse. Want to download my official Cartoon Pictures, submit music with our 85/15 split, join Referral Programs, or explore 24 custom themes? Ask me anything!",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const visitorText = inputText.trim();
    const userMsg: ChatMessage = {
      id: `vis_${Date.now()}`,
      sender: 'visitor',
      text: visitorText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    window.setTimeout(() => {
      let replyText = "I'm GemiPulse! I'm here 24/7 keeping BezzlePulse running on autopilot. Check out our cartoon downloads, 85/15 music distribution, Referral Programs, or tap the scroll feed to watch live!";
      let showCartoonDownloads = false;
      const lower = visitorText.toLowerCase();

      if (
        lower.includes('cartoon') ||
        lower.includes('pic') ||
        lower.includes('picture') ||
        lower.includes('download') ||
        lower.includes('photo') ||
        lower.includes('image') ||
        lower.includes('where is')
      ) {
        replyText = "🎨 Here are my official HD cartoon pictures! You can download the Crystal Girl Cartoon DJ and Jimmy GemiPulse Robot DJ right below in full high resolution:";
        showCartoonDownloads = true;
      } else if (lower.includes('refer') || lower.includes('invite') || lower.includes('affiliate') || lower.includes('bonus')) {
        replyText = "🎁 Our Referral Programs pay you +$0.50 to +$1.25 USD per verified friend plus 5% partner credits on Distribution artists you refer! Open the '🎁 Referrals' tab to grab your custom code and share link.";
      } else if (lower.includes('distribut') || lower.includes('upload') || lower.includes('split') || lower.includes('music')) {
        replyText = "🎵 Our 85/15 & 90/10 Music Distribution is free upfront for artists! You keep the lion's share of royalties straight to your payout handle. Tap the '💓 85/15 Distro' button above to upload instantly!";
      } else if (lower.includes('theme') || lower.includes('color') || lower.includes('sauce')) {
        replyText = "🎨 BezzlePulse features 24 extra Caribbean & Web3 themes built with startSauceO()! Tap '🎨 24 Themes' in my header or top bar to switch colors anytime.";
      } else if (lower.includes('radio') || lower.includes('play') || lower.includes('sound')) {
        replyText = "📻 OG Radio is streaming 24/7 right here on BezzlePulse! Tap 'OG Radio' in the top navigation bar for 1-click instant playback.";
      } else if (lower.includes('shuttle') || lower.includes('drive') || lower.includes('ride')) {
        replyText = "🚖 Looking for transport? Check out our Island Shuttles & inDrive ride booking tabs in the menu to book airport transfers and party runs securely!";
      } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('hey')) {
        replyText = "Hey there! Welcome to BezzlePulse. What can GemiPulse help you discover, earn, or distribute today? ✨";
      }

      const botMsg: ChatMessage = {
        id: `gem_${Date.now()}`,
        sender: 'gemipulse',
        text: replyText,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        showCartoonDownloads,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 600);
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
            className="group relative flex items-center gap-2 p-1.5 sm:px-3 sm:py-2 rounded-full bg-gradient-to-r from-[#ff2d55] via-rose-600 to-amber-500 hover:brightness-110 text-white font-black text-xs shadow-[0_0_24px_rgba(255,45,85,0.55)] border-2 border-amber-300 cursor-pointer transition-transform hover:scale-105 whitespace-nowrap"
            title="Chat live with GemiPulse — Your AI Agent"
          >
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 animate-ping" />
            <span className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400" />
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0">
              <img
                src={GEMIPULSE_AVATAR}
                alt="GemiPulse AI Agent"
                className="w-full h-full object-cover"
              />
            </div>
            <span className="hidden sm:inline tracking-wide font-black">GemiPulse AI</span>
          </button>
        )}
      </div>

      {/* Live Agent Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-3 sm:right-5 z-50 w-[92vw] sm:w-[400px] max-h-[85vh] rounded-3xl bg-[#0b2523] border-2 border-emerald-400/60 shadow-[0_10px_50px_rgba(0,0,0,0.8)] flex flex-col overflow-hidden text-white animate-in slide-in-from-bottom-5 duration-300">
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-[#071916] via-[#0b2523] to-[#071916] border-b border-emerald-500/30">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl overflow-hidden border-2 border-amber-300 shadow-md shrink-0">
                <img
                  src={GEMIPULSE_AVATAR}
                  alt="GemiPulse AI Agent"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <h3 className="text-xs sm:text-sm font-black text-white flex items-center gap-1.5">
                  <span>GemiPulse AI Agent</span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </h3>
                <p className="text-[10px] text-emerald-300">Public AI Host · Online 24/7</p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setIsGalleryOpen(true)}
                className="px-2.5 py-1 rounded-xl bg-amber-400/20 hover:bg-amber-400/35 text-amber-300 text-[11px] font-black border border-amber-400/40 flex items-center gap-1 transition-colors cursor-pointer"
                title="View & Download GemiPulse Cartoon Pictures"
              >
                <ImageIcon className="w-3.5 h-3.5" />
                <span>Cartoon Pics</span>
              </button>
              {onOpenThemeSelector && (
                <button
                  type="button"
                  onClick={() => {
                    onOpenThemeSelector();
                    setIsOpen(false);
                  }}
                  className="px-2 py-1 rounded-xl bg-emerald-400/20 hover:bg-emerald-400/30 text-emerald-300 text-[11px] font-bold border border-emerald-400/40 hidden sm:flex items-center gap-1 transition-colors cursor-pointer"
                  title="Open 24-Color Themes"
                >
                  <span>🎨 Themes</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  onOpenDistribution();
                  setIsOpen(false);
                }}
                className="px-2.5 py-1 rounded-xl bg-[#ff2d55]/20 hover:bg-[#ff2d55]/30 text-[#ff2d55] text-[11px] font-bold border border-[#ff2d55]/40 transition-colors"
                title="Open 85/15 Music Distribution"
              >
                💓 Distro
              </button>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 text-gray-300 hover:text-white transition-colors cursor-pointer"
                aria-label="Close Agent Chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Chat Message Scroll Area */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3 max-h-[380px] min-h-[260px] bg-[#04140e]">
            {messages.map((msg) => {
              const isAgent = msg.sender === 'gemipulse';
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAgent ? 'items-start' : 'items-end'}`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] text-emerald-300/80 mb-1 px-1">
                    {isAgent && (
                      <div className="w-4 h-4 rounded-full overflow-hidden border border-amber-300 shrink-0">
                        <img src={GEMIPULSE_AVATAR} alt="Gemi" className="w-full h-full object-cover" />
                      </div>
                    )}
                    <span>{isAgent ? 'GemiPulse AI' : 'You'}</span>
                    <span>·</span>
                    <span>{msg.timestamp}</span>
                  </div>
                  <div
                    className={`max-w-[88%] px-3.5 py-2.5 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-sm ${
                      isAgent
                        ? 'bg-[#0f3530] border border-emerald-500/30 text-white rounded-tl-sm'
                        : 'bg-gradient-to-r from-[#ff2d55] to-rose-600 text-white rounded-tr-sm font-medium'
                    }`}
                  >
                    <p>{msg.text}</p>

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
                                className="inline-flex items-center justify-center gap-1 py-1.5 px-2 rounded-lg bg-[#00F5D4] hover:bg-[#00F5D4]/90 text-[#04140e] text-[10px] font-black cursor-pointer shadow-sm"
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
                          <span>Open Full HD Cartoon Gallery (All 3 Pics)</span>
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
            {isTyping && (
              <div className="flex items-center gap-2 text-emerald-300 text-xs italic px-2 py-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.2s]" />
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce [animation-delay:0.4s]" />
                <span>GemiPulse is typing...</span>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          {/* Quick Prompts Bar */}
          <div className="px-3 py-2 bg-[#061c18] border-t border-emerald-500/25 flex items-center gap-1.5 overflow-x-auto no-scrollbar text-[11px]">
            <button
              type="button"
              onClick={() => setIsGalleryOpen(true)}
              className="px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/35 text-amber-300 font-bold border border-amber-400/40 whitespace-nowrap cursor-pointer transition-colors flex items-center gap-1"
            >
              <ImageIcon className="w-3 h-3" />
              <span>Download Cartoon Pic</span>
            </button>
            <button
              type="button"
              onClick={() => setInputText('How do I download your cartoon pictures?')}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-200 whitespace-nowrap cursor-pointer transition-colors"
            >
              🖼️ Cartoon Pics
            </button>
            <button
              type="button"
              onClick={() => setInputText('How do I upload music for free?')}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-200 whitespace-nowrap cursor-pointer transition-colors"
            >
              🎵 Free Music Upload
            </button>
            <button
              type="button"
              onClick={() => setInputText('Tell me about the 85/15 split')}
              className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-200 whitespace-nowrap cursor-pointer transition-colors"
            >
              💰 85/15 Split
            </button>
            {onOpenThemeSelector && (
              <button
                type="button"
                onClick={() => {
                  onOpenThemeSelector();
                  setIsOpen(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-emerald-200 whitespace-nowrap cursor-pointer transition-colors"
              >
                🎨 24 Themes
              </button>
            )}
            {onOpenReferrals && (
              <button
                type="button"
                onClick={() => {
                  onOpenReferrals();
                  setIsOpen(false);
                }}
                className="px-2.5 py-1 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 text-amber-200 border border-amber-400/30 whitespace-nowrap cursor-pointer transition-colors font-semibold"
              >
                🎁 Referral Programs
              </button>
            )}
          </div>

          {/* Input Form */}
          <form onSubmit={handleSend} className="p-3 bg-[#071a17] border-t border-emerald-500/30 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder="Ask GemiPulse or request cartoon pics..."
              className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#041210] border border-emerald-500/30 text-white text-xs sm:text-sm focus:outline-none focus:border-emerald-400"
            />
            <button
              type="submit"
              className="p-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-[#0F766E] hover:brightness-110 text-white cursor-pointer shadow-md transition-transform active:scale-95 shrink-0"
              aria-label="Send message"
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
