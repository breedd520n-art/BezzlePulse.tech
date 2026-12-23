import { useEffect, useState } from 'react';
import {
  Check,
  Copy,
  Download,
  ExternalLink,
  Share2,
  Smartphone,
  Sparkles,
  X,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface PwaInstallModalProps {
  isOpen: boolean;
  onClose: () => void;
  installPromptEvent: BeforeInstallPromptEvent | null;
  onToast?: (msg: string) => void;
}

export function PwaInstallModal({
  isOpen,
  onClose,
  installPromptEvent,
  onToast,
}: PwaInstallModalProps) {
  const [copiedLink, setCopiedLink] = useState(false);
  const [isIOS, setIsIOS] = useState(false);
  const [isStandalone, setIsStandalone] = useState(false);
  const [downloadingClip, setDownloadingClip] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const ua = window.navigator.userAgent.toLowerCase();
    const isIOSDevice = /iphone|ipad|ipod/.test(ua) && !('MSStream' in window);
    setIsIOS(isIOSDevice);

    const standalone =
      Boolean(window.matchMedia?.('(display-mode: standalone)').matches) ||
      Boolean((window.navigator as unknown as { standalone?: boolean }).standalone);
    setIsStandalone(standalone);
  }, []);

  if (!isOpen) return null;

  const handleNativeInstall = async () => {
    if (installPromptEvent) {
      try {
        await installPromptEvent.prompt();
        const choice = await installPromptEvent.userChoice;
        if (choice.outcome === 'accepted') {
          onToast?.('🎉 BezzlePulse app installed to your home screen!');
          onClose();
        }
      } catch {
        onToast?.('Please follow your browser prompt to install.');
      }
    } else if (isIOS) {
      onToast?.('Follow the 3 quick steps below to add to your iPhone home screen.');
    } else {
      onToast?.('Tap your browser menu (⋮) and tap "Install App" or "Add to Home Screen".');
    }
  };

  const handleCopyLink = () => {
    const url = window.location.origin || 'https://bezzlepulse.tech';
    if (navigator.clipboard?.writeText) {
      navigator.clipboard
        .writeText(url)
        .then(() => {
          setCopiedLink(true);
          onToast?.('App link copied to clipboard.');
          setTimeout(() => setCopiedLink(false), 2400);
        })
        .catch(() => {
          onToast?.(`Copy link manually: ${url}`);
        });
    } else {
      onToast?.(`Share link: ${url}`);
    }
  };

  const handleDownloadGlowingClip = async () => {
    setDownloadingClip(true);
    try {
      const res = await sharePulsingLogoLink(
        window.location.origin || 'https://bezzlepulse.tech',
        'BezzlePulse — Tropical Live Events, Sound Systems & TV',
      );
      if (res === 'shared') {
        onToast?.('Glowing logo clip shared.');
      } else {
        onToast?.('Glowing logo video clip downloaded to your device!');
      }
    } catch {
      // Direct download fallback
      const link = document.createElement('a');
      link.href = '/assets/aistudio/logo_neon_pulse.mp4';
      link.download = 'BezzlePulse_Glowing_Emblem.mp4';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      onToast?.('Glowing logo clip downloaded to your device!');
    } finally {
      setDownloadingClip(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Download and Install BezzlePulse App"
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-lg rounded-3xl border border-[#0F766E]/40 bg-gradient-to-b from-[#08201D] via-[#051614] to-[#030E0C] text-white p-5 sm:p-7 shadow-[0_24px_70px_rgba(0,0,0,0.9),0_0_40px_rgba(15,118,110,0.35)] space-y-6"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-[#D97706]/20 border border-[#D97706]/40 flex items-center justify-center text-[#F59E0B]">
              <Smartphone className="w-4 h-4" />
            </div>
            <div>
              <h3 className="font-display text-lg sm:text-xl font-bold text-white leading-tight">
                Download &amp; Install BezzlePulse
              </h3>
              <p className="text-xs text-emerald-200/80">
                Install as a native standalone app on your phone
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close download modal"
            className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Featured Glowing App Logo Preview */}
        <div className="relative rounded-2xl border border-emerald-500/30 bg-black/50 p-4 sm:p-5 flex flex-col sm:flex-row items-center gap-5 overflow-hidden">
          {/* Pulsing Neon Halo + Animated Glowing App Emblem */}
          <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0 flex items-center justify-center">
            <div
              aria-hidden="true"
              className="bezzle-neon-ring pointer-events-none absolute -inset-2 rounded-full blur-md opacity-90"
            />
            <div
              aria-hidden="true"
              className="bezzle-neon-emblem pointer-events-none absolute inset-0 rounded-full border-2 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.95)_50%,rgba(0,245,212,0.3)_85%,transparent_100%)]"
            />
            <img
              src="/assets/aistudio/logo_neon_pulse.gif"
              alt="BezzlePulse Glowing App Logo"
              className="relative z-10 w-20 h-20 sm:w-24 sm:h-24 rounded-2xl object-cover shadow-[0_0_24px_rgba(0,245,212,0.6)]"
            />
          </div>

          <div className="space-y-1.5 text-center sm:text-left flex-1 min-w-0">
            <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-[#D97706] text-black">
                Official PWA Mobile App
              </span>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Pulsing Neon Emblem
              </span>
            </div>
            <p className="font-display text-base sm:text-lg font-bold text-white">
              BezzlePulse on Your Home Screen
            </p>
            <p className="text-xs text-[#CBE3DE] leading-relaxed">
              Opens full-screen like a native app with zero browser bars, instant Jamaican Sound System streaming, and live feeds.
            </p>
          </div>
        </div>

        {/* Dynamic Installation Section */}
        <div className="space-y-3">
          {isStandalone ? (
            <div className="p-3.5 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-200 text-xs flex items-center gap-2.5">
              <Check className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>
                <strong>BezzlePulse is already installed</strong> and running in standalone app mode!
              </span>
            </div>
          ) : installPromptEvent ? (
            /* Android / Chromium 1-Tap Native Install */
            <button
              type="button"
              onClick={handleNativeInstall}
              className="w-full p-3.5 rounded-2xl bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] hover:brightness-110 text-[#071A18] font-bold text-sm flex items-center justify-center gap-2 shadow-[0_0_24px_rgba(245,158,11,0.4)] cursor-pointer transition-all active:scale-[0.99]"
            >
              <Download className="w-4 h-4 stroke-[2.5]" />
              Install BezzlePulse App (1-Tap)
            </button>
          ) : isIOS ? (
            /* iPhone / iPad Safari Guided Steps */
            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/12 space-y-3">
              <p className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-amber-400" />
                iPhone / iPad Installation Steps:
              </p>
              <ol className="text-xs text-[#E3DAC9] space-y-2 leading-relaxed">
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-400/20 text-amber-300 font-bold flex items-center justify-center shrink-0 mt-0.5">
                    1
                  </span>
                  <span>
                    In Safari, tap the <strong>Share</strong> button (box with an arrow pointing up <span className="text-amber-300">⎋</span>) at the bottom of your screen.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-400/20 text-amber-300 font-bold flex items-center justify-center shrink-0 mt-0.5">
                    2
                  </span>
                  <span>
                    Scroll down and tap <strong>&ldquo;Add to Home Screen&rdquo;</strong> (with the plus <span className="text-amber-300">➕</span> icon).
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-5 h-5 rounded-full bg-amber-400/20 text-amber-300 font-bold flex items-center justify-center shrink-0 mt-0.5">
                    3
                  </span>
                  <span>
                    Tap <strong>&ldquo;Add&rdquo;</strong> in the top-right corner. The glowing BezzlePulse logo will appear as an app on your phone!
                  </span>
                </li>
              </ol>
            </div>
          ) : (
            /* Android / Desktop Browser Instructions */
            <div className="p-4 rounded-2xl bg-white/[0.05] border border-white/12 space-y-2.5">
              <p className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
                <Smartphone className="w-3.5 h-3.5 text-emerald-400" />
                How to Install on Android / Chrome:
              </p>
              <p className="text-xs text-[#E3DAC9] leading-relaxed">
                Tap the three dots (<strong>⋮</strong>) in the top-right of your browser and select <strong>&ldquo;Install App&rdquo;</strong> or <strong>&ldquo;Add to Home screen&rdquo;</strong>.
              </p>
            </div>
          )}
        </div>

        {/* Quick Actions: Direct Glowing Media Downloads & Share Link */}
        <div className="pt-3 border-t border-white/10 space-y-2.5">
          <p className="text-xs font-semibold text-[#FDE68A] flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            Download Glowing Logo Media to Phone:
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
            {/* Download Animated GIF */}
            <a
              href="/assets/aistudio/logo_neon_pulse.gif"
              download="BezzlePulse_Glowing_Logo.gif"
              onClick={() => onToast?.('Glowing GIF downloaded!')}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#00F5D4]" />
              Save Glowing .GIF
            </a>

            {/* Download HD MP4 Video Clip */}
            <button
              type="button"
              onClick={handleDownloadGlowingClip}
              disabled={downloadingClip}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              {downloadingClip ? 'Preparing...' : 'Save Glowing .MP4'}
            </button>

            {/* Copy Mobile Link */}
            <button
              type="button"
              onClick={handleCopyLink}
              className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold text-center flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-400" />
                  Link Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-teal-300" />
                  Copy App Link
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
