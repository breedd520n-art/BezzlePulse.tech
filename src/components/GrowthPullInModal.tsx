import { useEffect, useState } from 'react';
import {
  Bell,
  Check,
  Copy,
  Crown,
  Flame,
  Heart,
  Share2,
  Smartphone,
  X,
  Zap,
} from 'lucide-react';

interface GrowthPullInModalProps {
  isOpen: boolean;
  referredBy: string | null;
  browserPermission: NotificationPermission | 'unsupported';
  onClose: () => void;
  onJoinAndEarn: () => void;
  onAllowPush: () => void | Promise<void>;
  onInstallApp: () => void;
  onOpenGlobalBlast: () => void;
  onToast: (msg: string) => void;
}

export function GrowthPullInModal({
  isOpen,
  referredBy,
  browserPermission,
  onClose,
  onJoinAndEarn,
  onAllowPush,
  onInstallApp,
  onOpenGlobalBlast,
  onToast,
}: GrowthPullInModalProps) {
  const [copiedRef, setCopiedRef] = useState(false);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const shareOrigin =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://bezzlepulse.tech';
  const referralUrl = `${shareOrigin}?ref=OrizenGlobal`;
  const waShareHref = `https://wa.me/?text=${encodeURIComponent(
    `Orize'n Global — What's Happening Right Now | BezzlePulse Music, Movies, Fashion, Trade & Earn! Join free: ${referralUrl}`,
  )}`;

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard?.writeText(referralUrl);
      setCopiedRef(true);
      onToast('Copied your Orize’n Global referral invite link!');
      window.setTimeout(() => setCopiedRef(false), 2200);
    } catch {
      onToast(`Share link: ${referralUrl}`);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="growth-pullin-title"
      className="fixed inset-0 z-[9990] flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="relative w-full max-w-md bg-[#070707] text-white border-2 border-[#f5c542] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 shadow-[0_24px_80px_rgba(245,197,66,0.3)] space-y-4">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close Growth Pull-In prompt"
          className="absolute right-4 top-4 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-center space-y-1.5 pt-1">
          <div className="w-12 h-12 rounded-2xl mx-auto bg-gradient-to-br from-[#ff2d55] to-[#f5c542] flex items-center justify-center shadow-lg">
            <Heart className="w-6 h-6 text-white fill-white" />
          </div>
          <p className="text-[11px] font-black uppercase tracking-[0.18em] text-[#ff2d55]">
            Live Diaspora Pull-In Engine
          </p>
          <h2
            id="growth-pullin-title"
            className="font-display text-2xl font-black tracking-tight text-[#f5c542]"
          >
            ORIZE&apos;N GLOBAL
          </h2>
          <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
            What&apos;s Happening Right Now · Music · Movies · Fashion · Trade · Listen &amp; Earn.{' '}
            <strong className="text-white">Join free. Get paid to scroll.</strong>
          </p>
          {referredBy && (
            <p className="text-[11px] font-bold text-emerald-300">
              Invited via referral code: <span className="font-mono">{referredBy}</span>
            </p>
          )}
        </div>

        <div className="space-y-2.5">
          <button
            type="button"
            onClick={onJoinAndEarn}
            className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-[#f5c542] hover:brightness-105 text-black text-sm font-black transition-all cursor-pointer shadow-md"
          >
            <Crown className="w-4 h-4" />
            <span>JOIN &amp; EARN NOW</span>
          </button>

          <button
            type="button"
            onClick={() => void onAllowPush()}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#ff2d55] hover:brightness-110 text-white text-xs sm:text-sm font-black transition-all cursor-pointer"
          >
            <Bell className="w-4 h-4" />
            <span>
              {browserPermission === 'granted'
                ? 'PHONE POP-UPS ACTIVE'
                : 'ALLOW POP-UPS ON MY PHONE'}
            </span>
          </button>

          <button
            type="button"
            onClick={onInstallApp}
            className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-[#1db954] hover:brightness-110 text-black text-xs sm:text-sm font-black transition-all cursor-pointer"
          >
            <Smartphone className="w-4 h-4" />
            <span>INSTALL APP</span>
          </button>

          <div className="grid grid-cols-2 gap-2">
            <a
              href={waShareHref}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => onToast('Opening WhatsApp invite blast...')}
              className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[#111] hover:bg-white/10 border border-white/20 text-white text-xs font-extrabold transition-colors whitespace-nowrap"
            >
              <Share2 className="w-3.5 h-3.5 text-[#1db954]" />
              <span>WhatsApp Blast</span>
            </a>

            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenGlobalBlast();
              }}
              className="inline-flex items-center justify-center gap-1.5 py-3 px-3 rounded-2xl bg-[#111] hover:bg-white/10 border border-[#f5c542]/45 text-[#f5c542] text-xs font-extrabold transition-colors cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-3.5 h-3.5 fill-[#f5c542]" />
              <span>Social Blast</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => void handleCopyInvite()}
            className="w-full inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-white/5 hover:bg-white/10 border border-white/12 text-white/85 text-xs font-semibold transition-colors cursor-pointer"
          >
            {copiedRef ? (
              <Check className="w-3.5 h-3.5 text-emerald-300" />
            ) : (
              <Copy className="w-3.5 h-3.5 text-[#f5c542]" />
            )}
            <span>
              {copiedRef ? 'Copied Referral Invite Link!' : 'Copy Referral Invite (?ref=OrizenGlobal)'}
            </span>
          </button>
        </div>

        <div className="text-center space-y-1.5 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="text-xs font-semibold text-white/70 hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Maybe later
          </button>
          <p className="text-[11px] text-white/50 flex items-center justify-center gap-1">
            <Flame className="w-3 h-3 text-[#f5c542]" />
            <span>Created by Bishmeezy Bezzle Bezzle · Bezzle Bezzle Ent. &copy; 2026</span>
          </p>
        </div>
      </div>
    </div>
  );
}
