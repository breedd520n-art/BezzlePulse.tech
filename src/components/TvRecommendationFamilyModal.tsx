import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  Maximize2,
  Sparkles,
  Star,
  Tv,
  X,
  Zap,
} from 'lucide-react';

interface TvRecommendationFamilyModalProps {
  isOpen: boolean;
  onClose: () => void;
  onInstallApp?: () => void;
  onToast: (msg: string) => void;
}

export const TvRecommendationFamilyModal: React.FC<TvRecommendationFamilyModalProps> = ({
  isOpen,
  onClose,
  onInstallApp,
  onToast,
}) => {
  const [copied, setCopied] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  if (!isOpen) return null;

  const handleCopyTvUrl = async () => {
    try {
      const url = window.location.origin;
      await navigator.clipboard.writeText(url);
      setCopied(true);
      onToast('TV URL copied! You can type or paste this into your TV browser address bar.');
      setTimeout(() => setCopied(false), 2400);
    } catch {
      onToast('URL: https://bezzlepulse.tech');
    }
  };

  const handleToggleFullscreen = () => {
    try {
      if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().then(() => {
          setIsFullscreen(true);
          onToast('TV Cinema Fullscreen Mode activated!');
        });
      } else {
        document.exitFullscreen().then(() => {
          setIsFullscreen(false);
          onToast('Exited TV Fullscreen.');
        });
      }
    } catch {
      onToast('Press F11 or TV remote options to toggle Fullscreen.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="tv-family-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 bg-black/80 backdrop-blur-md overflow-y-auto"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-4xl rounded-3xl bg-gradient-to-b from-[#0a271c] via-[#051811] to-[#020b08] border-2 border-[#f5c542] shadow-[0_25px_80px_rgba(245,197,66,0.35)] text-white overflow-hidden p-5 sm:p-7 space-y-6">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full bg-[#f5c542] text-[#0a1f14] text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-sm">
                <Star className="w-3 h-3 fill-[#0a1f14]" />
                Smart TV Family Network
              </span>
              <span className="text-xs text-emerald-300 font-semibold">
                TCL · Android TV · Samsung · LG · FireTV
              </span>
            </div>
            <h2 id="tv-family-title" className="text-xl sm:text-2xl font-black text-white tracking-tight">
              Pin BezzlePulse to Your Smart TV Browser
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80">
              Your logo &amp; TV cards are published on your site so anyone can bookmark BezzlePulse right beside YouTube, Netflix, Google &amp; Facebook in their own TV browser.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close TV Family modal"
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer transition-colors shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* TV RECOMMENDATION SHELF PREVIEW (Replicating user's TV screen) */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#f5c542] flex items-center gap-1.5">
              <Tv className="w-3.5 h-3.5" />
              Smart TV Browser · Recommendation Shelf Preview
            </span>
            <span className="text-[11px] text-white/60">
              Your TV Home Speed Dial
            </span>
          </div>

          <div className="rounded-2xl bg-[#09151f] border border-white/15 p-4 sm:p-5 shadow-inner space-y-3">
            {/* TV Browser Top Mock Bar */}
            <div className="flex items-center justify-between gap-2 text-[11px] text-white/50 border-b border-white/10 pb-2.5">
              <div className="flex items-center gap-2 flex-1 max-w-md bg-black/40 px-3 py-1.5 rounded-lg border border-white/10 text-white/80 font-mono text-[11px] truncate">
                <span className="text-[#f5c542]">https://</span>bezzlepulse.tech
              </div>
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-[#f5c542] text-black font-black text-[10px] animate-pulse flex items-center gap-1">
                  <Star className="w-3 h-3 fill-black" />
                  ⭐ Press Star to Bookmark
                </span>
              </div>
            </div>

            {/* Recommendation Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 pt-1">
              {/* YouTube */}
              <div className="rounded-xl bg-white text-black p-3 flex flex-col items-center justify-center min-h-[90px] shadow-md border border-neutral-200 opacity-90">
                <div className="flex items-center gap-1 font-black text-sm tracking-tight text-neutral-900">
                  <span className="w-6 h-4.5 rounded-md bg-red-600 flex items-center justify-center text-white text-[9px] font-bold">
                    ▶
                  </span>
                  YouTube
                </div>
                <span className="text-[10px] text-neutral-500 font-medium mt-1">Video</span>
              </div>

              {/* Netflix */}
              <div className="rounded-xl bg-[#0a0a0a] text-red-600 p-3 flex flex-col items-center justify-center min-h-[90px] shadow-md border border-neutral-800 opacity-90">
                <span className="font-black text-base tracking-widest text-[#e50914]">
                  NETFLIX
                </span>
                <span className="text-[10px] text-neutral-400 font-medium mt-1">Movies</span>
              </div>

              {/* BEZZLEPULSE — HIGHLIGHTED IN THE FAMILY */}
              <div className="relative rounded-xl bg-gradient-to-br from-[#041610] via-[#092e1e] to-[#041610] border-2 border-[#f5c542] p-3 flex flex-col items-center justify-center min-h-[90px] shadow-[0_0_24px_rgba(245,197,66,0.6)] ring-2 ring-[#f5c542]/50 scale-105 z-10">
                <div className="absolute -top-2.5 px-2 py-0.5 rounded-full bg-[#f5c542] text-[#0a1f14] text-[9px] font-black uppercase tracking-wider shadow-sm flex items-center gap-0.5">
                  <Sparkles className="w-2.5 h-2.5" />
                  YOUR TV NETWORK
                </div>
                <div className="flex items-center gap-1.5">
                  <img
                    src="/favicon-48.png"
                    alt="BezzlePulse"
                    className="w-5 h-5 rounded-full"
                  />
                  <span className="font-black text-xs sm:text-sm tracking-tight text-[#f5c542]">
                    BEZZLEPULSE
                  </span>
                </div>
                <span className="text-[9px] text-emerald-300 font-bold mt-1">
                  TV &amp; Sound System
                </span>
              </div>

              {/* Google */}
              <div className="rounded-xl bg-white text-black p-3 flex flex-col items-center justify-center min-h-[90px] shadow-md border border-neutral-200 opacity-90">
                <div className="w-7 h-7 rounded-full bg-neutral-100 flex items-center justify-center text-sm font-black text-blue-600">
                  G
                </div>
                <span className="text-[10px] text-neutral-600 font-medium mt-1">Google</span>
              </div>

              {/* Facebook */}
              <div className="hidden lg:flex rounded-xl bg-[#1877f2] text-white p-3 flex-col items-center justify-center min-h-[90px] shadow-md opacity-90">
                <span className="font-black text-base">facebook</span>
                <span className="text-[10px] text-white/80 font-medium mt-1">Social</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-STEP REMOTE GUIDE TO ADD BEZZLEPULSE TO TV RECOMMENDATIONS */}
        <div className="space-y-3">
          <h3 className="text-sm font-black text-[#f5c542] uppercase tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4" />
            3 Easy Steps to Pin BezzlePulse Beside YouTube &amp; Netflix
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
            <div className="p-3.5 rounded-2xl bg-white/6 border border-white/10 space-y-1.5">
              <span className="inline-flex w-6 h-6 rounded-full bg-[#f5c542] text-[#0a1f14] font-black items-center justify-center text-xs">
                1
              </span>
              <p className="font-bold text-white">Press ▲ Up on Your TV Remote</p>
              <p className="text-white/70 text-[11px] leading-relaxed">
                Move focus to the top toolbar of your Smart TV browser (TCL, Android TV, or Web TV).
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/6 border border-white/10 space-y-1.5">
              <span className="inline-flex w-6 h-6 rounded-full bg-[#f5c542] text-[#0a1f14] font-black items-center justify-center text-xs">
                2
              </span>
              <p className="font-bold text-white">Click the ⭐ Star (Favorites) Icon</p>
              <p className="text-white/70 text-[11px] leading-relaxed">
                Click the Star or Menu icon right beside the URL bar to bookmark BezzlePulse.
              </p>
            </div>

            <div className="p-3.5 rounded-2xl bg-white/6 border border-white/10 space-y-1.5">
              <span className="inline-flex w-6 h-6 rounded-full bg-[#f5c542] text-[#0a1f14] font-black items-center justify-center text-xs">
                3
              </span>
              <p className="font-bold text-white">Select &quot;Add to Speed Dial / Home&quot;</p>
              <p className="text-white/70 text-[11px] leading-relaxed">
                BezzlePulse will now be saved in that Recommendation row every time you open your TV!
              </p>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={handleCopyTvUrl}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white text-xs font-bold transition-all cursor-pointer border border-white/20"
            >
              {copied ? <Check className="w-4 h-4 text-[#1db954]" /> : <Copy className="w-4 h-4 text-[#f5c542]" />}
              <span>{copied ? 'TV Address Copied!' : 'Copy TV Web Address'}</span>
            </button>

            {onInstallApp && (
              <button
                type="button"
                onClick={onInstallApp}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#f5c542] hover:bg-[#ffd700] text-[#0a1f14] text-xs font-black transition-all cursor-pointer shadow-md"
              >
                <Tv className="w-4 h-4" />
                <span>Install App on TV</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleToggleFullscreen}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-700/80 hover:bg-emerald-600 text-white text-xs font-bold transition-all cursor-pointer"
            >
              <Maximize2 className="w-4 h-4 text-[#f5c542]" />
              <span>{isFullscreen ? 'Exit Fullscreen' : 'Cinema Fullscreen Mode'}</span>
            </button>
          </div>

          <a
            href="/assets/tv-recommendation-card.png"
            target="_blank"
            rel="noopener noreferrer"
            download="bezzlepulse-tv-card.png"
            className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 hover:text-[#f5c542] transition-colors"
          >
            <span>View TV Banner Card (1280x720)</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </div>
  );
};
