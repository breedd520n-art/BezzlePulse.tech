import { useState } from 'react';
import { Check, Copy, Mail, MessageSquare, QrCode, Share2 } from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';

export interface UniversalShareBarProps {
  title: string;
  url?: string;
  text?: string;
  imageUrl?: string;
  targetId?: string;
  variant?: 'light' | 'dark' | 'compact-light' | 'compact-dark';
  label?: string;
  showPulseLogoBtn?: boolean;
  onToast?: (msg: string) => void;
  onShare?: (platform: string) => void;
  className?: string;
}

export function buildShareUrl(rawUrl?: string, targetId?: string): string {
  const fallback =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}${
          targetId ? `?ref=BezzlePulse&item=${encodeURIComponent(targetId)}` : '?ref=BezzlePulse'
        }`
      : 'https://bezzlepulse.tech/?ref=BezzlePulse';

  const base = rawUrl && rawUrl.trim() ? rawUrl.trim() : fallback;
  try {
    const parsed = new URL(base);
    if (!parsed.searchParams.has('ref')) {
      parsed.searchParams.set('ref', 'BezzlePulse');
    }
    return parsed.toString();
  } catch {
    return base.includes('ref=')
      ? base
      : `${base}${base.includes('?') ? '&' : '?'}ref=BezzlePulse`;
  }
}

export function UniversalShareBar({
  title,
  url,
  text,
  imageUrl,
  targetId,
  variant = 'light',
  label,
  showPulseLogoBtn = false,
  onToast,
  onShare,
  className = '',
}: UniversalShareBarProps) {
  const [copied, setCopied] = useState(false);

  const resolvedUrl = buildShareUrl(url, targetId);
  const shareCopy = text ? `${title} — ${text}` : title;
  const encUrl = encodeURIComponent(resolvedUrl);
  const encText = encodeURIComponent(shareCopy);
  const encCombined = encodeURIComponent(`${shareCopy} ${resolvedUrl}`);
  const encMedia = imageUrl ? encodeURIComponent(imageUrl) : '';

  const isDark = variant === 'dark' || variant === 'compact-dark';
  const isCompact = variant === 'compact-light' || variant === 'compact-dark';

  const btnSize = isCompact ? 'w-7 h-7 rounded-lg' : 'w-8 h-8 rounded-xl';
  const iconSize = isCompact ? 'w-3.5 h-3.5' : 'w-4 h-4';

  const baseBtn = `inline-flex items-center justify-center ${btnSize} transition-transform duration-75 hover:scale-110 active:scale-90 cursor-pointer shrink-0 shadow-xs touch-manipulation select-none`;

  const copyToClipboard = (message: string, platform: string) => {
    try {
      void navigator.clipboard?.writeText(message).catch(() => undefined);
    } catch {
      // Clipboard unavailable
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
    onShare?.(platform);
  };

  const handleCopyLink = () => {
    copyToClipboard(resolvedUrl, 'copy');
    onToast?.(`Link copied for "${title}"`);
  };

  const handlePlatformCopyOnly = (platformName: string) => {
    copyToClipboard(`${shareCopy}\n${resolvedUrl}`, platformName.toLowerCase());
    onToast?.(`Copied "${title}" link — ready to paste & share on ${platformName}!`);
  };

  const handleNativeShare = async () => {
    onShare?.('native');
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share({
          title,
          text: shareCopy,
          url: resolvedUrl,
        });
        return;
      } catch {
        // User cancelled or blocked — fall back to clipboard copy
      }
    }
    copyToClipboard(resolvedUrl, 'copy');
    onToast?.(`Link copied for "${title}"`);
  };

  const handlePulseLogoShare = async () => {
    onShare?.('pulse_logo');
    const result = await sharePulsingLogoLink(resolvedUrl, title);
    if (result === 'shared') {
      onToast?.('Sent pulsing neon logo + link!');
    } else if (result === 'downloaded') {
      onToast?.('Pulsing neon logo saved & link copied!');
    } else {
      onToast?.(`Link copied for "${title}"`);
    }
  };

  const handleOpenQrCode = () => {
    onShare?.('qr');
    if (typeof window !== 'undefined') {
      window.dispatchEvent(
        new CustomEvent('bezzlepulse:open-qr', {
          detail: { title, url: resolvedUrl },
        }),
      );
    }
  };

  return (
    <div className={`flex flex-wrap items-center gap-1.5 ${className}`}>
      {label && (
        <span
          className={`text-[11px] font-bold uppercase tracking-wider mr-1 ${
            isDark ? 'text-teal-200/85' : 'text-[#526562]'
          }`}
        >
          {label}
        </span>
      )}

      {showPulseLogoBtn && (
        <button
          type="button"
          onClick={() => void handlePulseLogoShare()}
          title="Share with BezzlePulse Logo"
          aria-label={`Share ${title} with BezzlePulse logo`}
          className={`${baseBtn} rounded-full p-[2px] bg-gradient-to-tr from-[#d4a017] via-[#fde047] to-[#1db954] shadow-[0_0_12px_rgba(245,197,66,0.45)]`}
        >
          <img
            src="/assets/aistudio/logo_dd1cb3d5.png"
            alt="BezzlePulse Logo"
            className="w-full h-full rounded-full object-cover bg-[#0a1f14]"
          />
        </button>
      )}

      {/* WhatsApp */}
      <a
        href={`https://wa.me/?text=${encCombined}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('whatsapp')}
        title="Share on WhatsApp"
        aria-label={`Share ${title} on WhatsApp`}
        className={`${baseBtn} bg-[#25D366] text-white`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.87 9.87 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.85 9.85 0 0 0 12.04 2zm0 18.17h-.01a8.2 8.2 0 0 1-4.18-1.15l-.3-.18-3.11.82.83-3.03-.2-.31a8.22 8.22 0 0 1-1.26-4.41c0-4.54 3.7-8.24 8.24-8.24 2.2 0 4.27.86 5.82 2.42a8.2 8.2 0 0 1 2.41 5.83c0 4.54-3.7 8.25-8.24 8.25zm4.52-6.17c-.25-.12-1.47-.72-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.5.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.77-1.84-.2-.48-.41-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.23.25-.87.85-.87 2.07s.89 2.4 1.01 2.57c.12.17 1.75 2.67 4.24 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.29z" />
        </svg>
      </a>

      {/* Facebook */}
      <a
        href={`https://www.facebook.com/sharer/sharer.php?u=${encUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('facebook')}
        title="Share on Facebook"
        aria-label={`Share ${title} on Facebook`}
        className={`${baseBtn} bg-[#1877F2] text-white`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V4.9c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.3v3H10v8h3.5z" />
        </svg>
      </a>

      {/* X / Twitter */}
      <a
        href={`https://twitter.com/intent/tweet?text=${encText}&url=${encUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('x')}
        title="Share on X / Twitter"
        aria-label={`Share ${title} on X`}
        className={`${baseBtn} bg-black text-white border border-white/15`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      </a>

      {/* Telegram */}
      <a
        href={`https://t.me/share/url?url=${encUrl}&text=${encText}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('telegram')}
        title="Share on Telegram"
        aria-label={`Share ${title} on Telegram`}
        className={`${baseBtn} bg-[#229ED9] text-white`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M21.94 4.34a1 1 0 0 0-1.08-.17L2.64 11.6a1 1 0 0 0 .06 1.88l4.57 1.52 1.76 5.65a1 1 0 0 0 1.66.43l2.63-2.5 4.9 3.6a1 1 0 0 0 1.57-.6l3.2-15.9a1 1 0 0 0-.05-1.34zM9.2 14.3l8.6-5.3-6.6 6.8-.3 3.2-1.7-4.7z" />
        </svg>
      </a>

      {/* Instagram (Copies link + caption ready to post/story) */}
      <button
        type="button"
        onClick={() => handlePlatformCopyOnly('Instagram')}
        title="Copy link for Instagram"
        aria-label={`Copy ${title} link for Instagram`}
        className={`${baseBtn} bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={iconSize} aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
        </svg>
      </button>

      {/* TikTok (Copies link + caption ready to paste) */}
      <button
        type="button"
        onClick={() => handlePlatformCopyOnly('TikTok')}
        title="Copy link for TikTok"
        aria-label={`Copy ${title} link for TikTok`}
        className={`${baseBtn} bg-[#010101] text-white border border-cyan-400/50`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 1 1-2.59-2.59c.27 0 .53.04.77.12V9.79a5.7 5.7 0 0 0-.77-.05A5.68 5.68 0 1 0 15.54 15.4V9.01a7.34 7.34 0 0 0 4.3 1.38V7.3a4.28 4.28 0 0 1-3.24-1.48z" />
        </svg>
      </button>

      {/* Threads */}
      <a
        href={`https://www.threads.net/intent/post?text=${encCombined}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('threads')}
        title="Share on Threads"
        aria-label={`Share ${title} on Threads`}
        className={`${baseBtn} bg-[#101010] text-white border border-white/15`}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={iconSize} aria-hidden="true">
          <path d="M19 12a7 7 0 1 0-2.6 5.45" strokeLinecap="round" />
          <path d="M16 12c0 2.5-1.5 4-4 4a3 3 0 0 1 0-6c2.5 0 4 1 4 2.5 0 1.8-1 3-2.5 3" strokeLinecap="round" />
        </svg>
      </a>

      {/* Reddit */}
      <a
        href={`https://www.reddit.com/submit?url=${encUrl}&title=${encText}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('reddit')}
        title="Share on Reddit"
        aria-label={`Share ${title} on Reddit`}
        className={`${baseBtn} bg-[#FF4500] text-white`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M14.5 15.4a3.6 3.6 0 0 1-5 0 .6.6 0 1 0-.85.85 4.8 4.8 0 0 0 6.7 0 .6.6 0 0 0-.85-.85zM9.2 12.6a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2zm5.6 0a1.1 1.1 0 1 0 0-2.2 1.1 1.1 0 0 0 0 2.2zM22 12a2.2 2.2 0 0 0-3.7-1.6 10.6 10.6 0 0 0-5.7-1.8l1-4.6 3.2.7a1.5 1.5 0 1 0 .2-.9l-3.6-.8a.6.6 0 0 0-.7.5l-1.1 5.2a10.6 10.6 0 0 0-5.8 1.8A2.2 2.2 0 0 0 2 12a2.1 2.1 0 0 0 1 1.8v.4c0 3.2 4 5.8 9 5.8s9-2.6 9-5.8v-.4A2.1 2.1 0 0 0 22 12z" />
        </svg>
      </a>

      {/* Pinterest */}
      <a
        href={`https://pinterest.com/pin/create/button/?url=${encUrl}&description=${encText}${
          encMedia ? `&media=${encMedia}` : ''
        }`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('pinterest')}
        title="Pin on Pinterest"
        aria-label={`Share ${title} on Pinterest`}
        className={`${baseBtn} bg-[#E60023] text-white`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.6 19.3c0-.8 0-2 .3-2.9l1.4-6s-.3-.7-.3-1.7c0-1.6.9-2.8 2.1-2.8 1 0 1.5.7 1.5 1.6 0 1-.6 2.5-1 3.9-.3 1.1.6 2.1 1.7 2.1 2 0 3.6-2.1 3.6-5.2 0-2.7-1.9-4.6-4.7-4.6-3.2 0-5.1 2.4-5.1 4.9 0 1 .4 2 .8 2.6.1.1.1.2.1.3l-.3 1.3c-.1.2-.2.3-.4.2-1.5-.7-2.4-2.8-2.4-4.5 0-3.7 2.7-7 7.7-7 4 0 7.2 2.9 7.2 6.8 0 4-2.5 7.3-6.1 7.3-1.2 0-2.3-.6-2.7-1.3l-.7 2.8c-.3 1-.9 2.3-1.4 3.1A10 10 0 1 0 12 2z" />
        </svg>
      </a>

      {/* LinkedIn */}
      <a
        href={`https://www.linkedin.com/sharing/share-offsite/?url=${encUrl}`}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onShare?.('linkedin')}
        title="Share on LinkedIn"
        aria-label={`Share ${title} on LinkedIn`}
        className={`${baseBtn} bg-[#0A66C2] text-white`}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" className={iconSize} aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.96 1.96 0 1 0 0 3.92 1.96 1.96 0 0 0 0-3.92zM20.44 13.02c0-3.4-1.82-4.98-4.24-4.98-1.96 0-2.83 1.07-3.32 1.83V8.5H9.5c.04.93 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.26-.66.86-1.34 1.87-1.34 1.32 0 1.85 1 1.85 2.47v5.9H20.44v-6.48z" />
        </svg>
      </a>

      {/* Email */}
      <a
        href={`mailto:?subject=${encText}&body=${encCombined}`}
        onClick={() => onShare?.('email')}
        title="Share via Email"
        aria-label={`Share ${title} via Email`}
        className={`${baseBtn} ${
          isDark
            ? 'bg-white/15 hover:bg-white/25 text-white border border-white/15'
            : 'bg-[#FAF7F0] hover:bg-[#EFE7D6] text-[#0B2523] border border-[#E3DAC9]'
        }`}
      >
        <Mail className={iconSize} />
      </a>

      {/* SMS */}
      <a
        href={`sms:?&body=${encCombined}`}
        onClick={() => onShare?.('sms')}
        title="Share via SMS / Text"
        aria-label={`Share ${title} via SMS`}
        className={`${baseBtn} bg-[#0F766E] text-white`}
      >
        <MessageSquare className={iconSize} />
      </a>

      {/* Copy Link */}
      <button
        type="button"
        onClick={handleCopyLink}
        title={copied ? 'Copied!' : 'Copy Share Link'}
        aria-label={`Copy link for ${title}`}
        className={`${baseBtn} ${
          copied
            ? 'bg-emerald-500 text-white'
            : isDark
              ? 'bg-white/15 hover:bg-white/25 text-white border border-white/15'
              : 'bg-[#FAF7F0] hover:bg-[#EFE7D6] text-[#0B2523] border border-[#E3DAC9]'
        }`}
      >
        {copied ? <Check className={iconSize} /> : <Copy className={iconSize} />}
      </button>

      {/* Instant QR Code Generator */}
      <button
        type="button"
        onClick={handleOpenQrCode}
        title="Create QR Code for this link"
        aria-label={`Create QR code for ${title}`}
        className={`${baseBtn} ${
          isDark
            ? 'bg-emerald-500/20 hover:bg-emerald-500/35 text-emerald-200 border border-emerald-400/40'
            : 'bg-[#E9F5F2] hover:bg-[#D5ECE6] text-[#0B2523] border border-[#0F766E]/30'
        }`}
      >
        <QrCode className={iconSize} />
      </button>

      {/* Native Device Share */}
      <button
        type="button"
        onClick={() => void handleNativeShare()}
        title="More Share Options"
        aria-label={`More share options for ${title}`}
        className={`${baseBtn} ${
          isDark
            ? 'bg-amber-400/20 hover:bg-amber-400/35 text-amber-300 border border-amber-400/40'
            : 'bg-[#0B2523] hover:bg-[#0F766E] text-white'
        }`}
      >
        <Share2 className={iconSize} />
      </button>
    </div>
  );
}
