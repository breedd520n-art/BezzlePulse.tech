import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Download,
  Flame,
  Headphones,
  Mic2,
  Music2,
  Pause,
  Play,
  Sparkles,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import type { NavTab } from '../types';

interface TalentSearchBannerProps {
  onNavigateTab: (tab: NavTab) => void;
  onOpenAuditionModal: (slotNumber?: number) => void;
}

export function TalentSearchBanner({
  onNavigateTab,
  onOpenAuditionModal,
}: TalentSearchBannerProps) {
  const [isDismissed, setIsDismissed] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  if (isDismissed) return null;

  const toggleRiddimAudio = () => {
    const audioEl = document.getElementById(
      'global-owna-gun-audio',
    ) as HTMLAudioElement | null;
    if (!audioEl) return;

    if (isPlayingAudio) {
      audioEl.pause();
      setIsPlayingAudio(false);
    } else {
      audioEl
        .play()
        .then(() => setIsPlayingAudio(true))
        .catch(() => {
          // User interaction required
        });
    }
  };

  const toggleMute = () => {
    const audioEl = document.getElementById(
      'global-owna-gun-audio',
    ) as HTMLAudioElement | null;
    if (!audioEl) return;
    audioEl.muted = !audioEl.muted;
    setIsMuted(audioEl.muted);
  };

  return (
    <div
      role="region"
      aria-label="DJ Fresh Air x Bezzle Bezzle Ent Artist Talent Search Campaign"
      className="relative z-20 w-full bg-gradient-to-r from-[#041513] via-[#0A2622] to-[#120D04] border-b-2 border-[#F59E0B]/60 text-white shadow-[0_4px_24px_rgba(245,158,11,0.25)]"
    >
      {/* Hidden audio element for instant riddim preview */}
      <audio
        id="global-owna-gun-audio"
        src="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
        loop
        preload="metadata"
        onPlay={() => setIsPlayingAudio(true)}
        onPause={() => setIsPlayingAudio(false)}
      />

      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 py-2 sm:py-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Animated Badge, Artwork & Campaign Tagline */}
          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
            {/* Pulsing Artwork / Logo Thumbnail */}
            <button
              type="button"
              onClick={() => {
                onNavigateTab('freshair');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              title="View DJ Fresh Air Official Page"
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-xl overflow-hidden border border-[#F59E0B] shadow-[0_0_12px_rgba(245,158,11,0.5)] shrink-0 group cursor-pointer transition-transform hover:scale-105"
            >
              <img
                src="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                alt="Owna Gun Riddim Artwork"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-[#00F5D4]/10 group-hover:bg-transparent transition-colors" />
            </button>

            {/* Campaign Headline & Producers */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] font-black uppercase tracking-wider bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-black shadow-xs animate-pulse">
                  <Flame className="w-3 h-3 text-red-950 fill-red-950" />
                  10 Artist Search
                </span>
                <span className="text-[11px] sm:text-xs font-bold text-[#FDE68A] uppercase tracking-wide truncate">
                  Owna Gun Riddim
                </span>
                <span className="hidden md:inline text-white/40">·</span>
                <span className="hidden md:inline text-xs text-[#99F6E4] font-medium">
                  Produced by DJ Fresh Air &amp; Bezzle Bezzle Ent
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-white/80 truncate">
                Searching for 10 artists to voice &amp; feature on the official collab riddim!
              </p>
            </div>
          </div>

          {/* Right: Riddim Audio Control & Direct Action CTAs */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 ml-auto">
            {/* Beat Audio Player Button */}
            <button
              type="button"
              onClick={toggleRiddimAudio}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                isPlayingAudio
                  ? 'bg-[#00F5D4] text-[#071A18] border-[#00F5D4] shadow-[0_0_15px_rgba(0,245,212,0.6)] animate-pulse'
                  : 'bg-black/50 hover:bg-black/80 text-amber-300 border-amber-400/40'
              }`}
              title={isPlayingAudio ? 'Pause Owna Gun Riddim' : 'Listen to Owna Gun Riddim Beat'}
            >
              {isPlayingAudio ? (
                <>
                  <Pause className="w-3.5 h-3.5 fill-current" />
                  <span className="hidden sm:inline">Playing Beat</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current text-amber-400" />
                  <span className="hidden sm:inline">Play Riddim</span>
                </>
              )}
            </button>

            {isPlayingAudio && (
              <button
                type="button"
                onClick={toggleMute}
                aria-label={isMuted ? 'Unmute Riddim' : 'Mute Riddim'}
                className="p-1.5 rounded-lg bg-black/40 hover:bg-black/70 text-white/80 cursor-pointer"
              >
                {isMuted ? (
                  <VolumeX className="w-3.5 h-3.5 text-red-400" />
                ) : (
                  <Volume2 className="w-3.5 h-3.5 text-teal-300" />
                )}
              </button>
            )}

            {/* Download Riddim Button with Icon */}
            <a
              href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
              download="Owna_Gun_Riddim_DJ_Fresh_Air_Demo_Beat.mp4"
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-black/60 hover:bg-black text-[#00F5D4] border border-[#00F5D4]/60 hover:border-[#00F5D4] text-xs font-bold transition-all cursor-pointer"
              title="Download Owna Gun Riddim Demo Beat"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Download Riddim</span>
            </a>

            {/* Direct Submit / Upload Demo Button with Icon */}
            <button
              type="button"
              onClick={() => onOpenAuditionModal()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] hover:brightness-110 text-black font-extrabold text-xs shadow-[0_0_18px_rgba(245,158,11,0.5)] cursor-pointer transition-all active:scale-95"
            >
              <Mic2 className="w-3.5 h-3.5 text-black" />
              <span>Upload Demo (10 Spots)</span>
            </button>

            {/* 85/15 Music Distribution Quick Button */}
            <button
              type="button"
              onClick={() => {
                onNavigateTab('distribution');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-[#ff2d55] to-[#f5c542] hover:brightness-110 text-white font-extrabold text-xs shadow-[0_0_18px_rgba(255,45,85,0.4)] cursor-pointer transition-all active:scale-95"
              title="Free Music Distribution (85% Artist / 15% Distribution)"
            >
              <span>💓 85/15 Distro</span>
            </button>

            {/* Dedicated DJ Fresh Air Tab Link */}
            <button
              type="button"
              onClick={() => {
                onNavigateTab('freshair');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="hidden lg:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-[#0F766E]/60 hover:bg-[#0F766E] border border-[#00F5D4]/50 text-white font-semibold text-xs transition-colors cursor-pointer"
            >
              <Headphones className="w-3.5 h-3.5 text-[#00F5D4]" />
              <span>DJ Fresh Air Page</span>
            </button>

            {/* Details toggle */}
            <button
              type="button"
              onClick={() => setIsExpanded(!isExpanded)}
              aria-label={isExpanded ? 'Collapse campaign details' : 'Expand campaign details'}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors cursor-pointer"
            >
              {isExpanded ? (
                <ChevronUp className="w-3.5 h-3.5" />
              ) : (
                <ChevronDown className="w-3.5 h-3.5" />
              )}
            </button>

            {/* Dismiss banner */}
            <button
              type="button"
              onClick={() => setIsDismissed(true)}
              aria-label="Dismiss campaign banner"
              className="p-1.5 rounded-lg hover:bg-white/10 text-white/50 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Expanded Drawer: Details on the 10 Demo Spots & Submission Guidelines */}
        {isExpanded && (
          <div className="mt-3 pt-3 border-t border-white/10 grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed animate-in fade-in duration-200">
            <div className="bg-black/40 p-3 rounded-xl border border-amber-500/20 space-y-1">
              <p className="font-bold text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                10 Demo Spots Open
              </p>
              <p className="text-white/80">
                DJ Fresh Air &amp; Bezzle Bezzle Ent are selecting 10 hot artists across Jamaica &amp; Diaspora to record official verses on Owna Gun Riddim.
              </p>
            </div>

            <div className="bg-black/40 p-3 rounded-xl border border-teal-500/20 space-y-1">
              <p className="font-bold text-teal-300 flex items-center gap-1.5">
                <Music2 className="w-3.5 h-3.5 text-[#00F5D4]" />
                Styles Welcomed
              </p>
              <p className="text-white/80">
                Hardcore Dancehall, Singjay, Trap Dancehall, Conscious Reggae, or Melodic Rap. 105 BPM heavyweight club &amp; sound system tempo.
              </p>
            </div>

            <div className="bg-black/40 p-3 rounded-xl border border-amber-500/20 flex flex-col justify-between gap-2">
              <div>
                <p className="font-bold text-amber-300">Worldwide Distribution &amp; Royalties</p>
                <p className="text-white/80">
                  Global release, official music video promotion, and Web3 USDC streaming rewards on BezzlePulse.
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onOpenAuditionModal()}
                  className="px-3 py-1.5 bg-[#F59E0B] text-black font-bold rounded-lg hover:brightness-110 cursor-pointer"
                >
                  Audition Now
                </button>
                <a
                  href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
                  download="Owna_Gun_Riddim_DJ_Fresh_Air_Preview.mp4"
                  className="inline-flex items-center gap-1 px-3 py-1.5 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg cursor-pointer"
                >
                  <Download className="w-3 h-3 text-[#00F5D4]" />
                  Download Beat
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
