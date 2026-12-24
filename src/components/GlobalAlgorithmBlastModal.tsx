import { useState } from 'react';
import { Check, Copy, Share2, X } from 'lucide-react';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface GlobalAlgorithmBlastModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function GlobalAlgorithmBlastModal({
  isOpen,
  onClose,
  onToast,
  onTrackAnalytics,
}: GlobalAlgorithmBlastModalProps) {
  const [shareCount, setShareCount] = useState<number>(0);
  const [copiedLink, setCopiedLink] = useState<boolean>(false);

  if (!isOpen) return null;

  const shareUrl =
    typeof window !== 'undefined' ? window.location.href : 'https://bezzlepulse.tech';

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setShareCount((n) => n + 1);
      onToast?.('Link copied! Paste it into WhatsApp, Instagram, TikTok, or any group chat.');
      onTrackAnalytics?.('global_blast_copy', 'Copied share link', 1);
      window.setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      onToast?.('Copy failed — please copy the address bar URL manually.');
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Share BezzlePulse Worldwide"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-fadeIn"
    >
      <div className="relative w-full max-w-xl overflow-hidden rounded-3xl border-2 border-[#ff2d55]/60 bg-gradient-to-br from-[#070707] via-[#111] to-[#0B2523] p-6 sm:p-8 text-white shadow-[0_0_60px_rgba(255,45,85,0.28)]">
        <TropicalLeafCorners variant="dark" size="md" />

        <div className="relative z-10 space-y-6">
          <div className="flex items-center justify-between gap-3 border-b border-white/12 pb-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <Share2 className="w-5 h-5 text-[#ff2d55] shrink-0" />
              <OrizenGlobalLogo size="xs" />
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                Share &amp; Blast Live
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close share modal"
              title="Close"
              className="w-10 h-10 rounded-xl bg-white/10 hover:bg-[#ff2d55] border border-white/20 flex items-center justify-center text-white transition-colors cursor-pointer shrink-0"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-2 text-center">
            <h4 className="font-display text-xl sm:text-2xl font-bold text-white">
              Blast BezzlePulse &amp; Orize&apos;n Global on Real Platforms
            </h4>
            <p className="text-xs sm:text-sm text-white/75 max-w-md mx-auto leading-relaxed">
              Every button below opens a real share sheet on WhatsApp, X, Facebook, Telegram, or copies your direct link. No fake counters or simulated impressions.
            </p>
          </div>

          <div className="rounded-2xl bg-black/50 border border-white/10 p-4 space-y-3">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#f5c542] text-center">
              Choose a Platform to Share Now
            </p>
            <UniversalShareBar
              title="BezzlePulse & Orize’n Global — Music, Radio, TV & Community"
              variant="dark"
              showPulseLogoBtn
              onToast={onToast}
              onShare={(platform) => {
                setShareCount((n) => n + 1);
                onTrackAnalytics?.('global_blast_share', `Shared via ${platform}`, 1);
              }}
              className="justify-center"
            />
          </div>

          <div className="flex items-center gap-2 rounded-xl bg-black/60 border border-white/15 p-2">
            <span className="flex-1 text-xs font-mono text-white/80 truncate px-2">
              {shareUrl}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#f5c542] text-black text-xs font-black hover:brightness-105 cursor-pointer shrink-0"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Copied' : 'Copy Link'}</span>
            </button>
          </div>

          {shareCount > 0 && (
            <p className="text-center text-xs text-emerald-400 font-semibold">
              {shareCount} real share {shareCount === 1 ? 'action' : 'actions'} launched this session.
            </p>
          )}

          <div className="pt-2 border-t border-white/10">
            <button
              type="button"
              onClick={onClose}
              className="w-full py-3 px-4 rounded-2xl bg-[#ff2d55] hover:brightness-110 text-white font-black text-xs sm:text-sm transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <X className="w-4 h-4 stroke-[2.5]" />
              <span>Done &amp; Return to BezzlePulse</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
