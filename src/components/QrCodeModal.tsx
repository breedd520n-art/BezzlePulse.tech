import { useEffect, useRef, useState } from 'react';
import QRCode from 'qrcode';
import {
  Check,
  Copy,
  Download,
  Link2,
  QrCode,
  Share2,
  Sparkles,
  X,
} from 'lucide-react';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialUrl?: string;
  initialTitle?: string;
  onToast?: (msg: string) => void;
}

interface QrPreset {
  id: string;
  label: string;
  title: string;
  path: string;
}

const QR_PRESETS: QrPreset[] = [
  {
    id: 'home',
    label: 'BezzlePulse Home',
    title: 'BezzlePulse — Jamaica & Diaspora Hub',
    path: '/',
  },
  {
    id: 'bishmeezy',
    label: 'Bishmeezy Artist',
    title: 'Bishmeezy · Bezzle Bezzle ENT.',
    path: '/?artist=bishmeezy',
  },
  {
    id: 'freshair',
    label: 'DJ Fresh Air · Owna Gun',
    title: 'DJ Fresh Air · 10-Artist Talent Search',
    path: '/?tab=freshair',
  },
  {
    id: 'tv',
    label: 'BezzlePulse TV',
    title: 'BezzlePulse TV & Movies',
    path: '/?tab=tv',
  },
  {
    id: 'shorts',
    label: 'PulseReels',
    title: 'PulseReels · Watch & Earn',
    path: '/?tab=shorts',
  },
  {
    id: 'fashion',
    label: 'Fashion & Merch',
    title: 'BezzlePulse Fashion Hub & Merch',
    path: '/?tab=fashion',
  },
];

export function QrCodeModal({
  isOpen,
  onClose,
  initialUrl,
  initialTitle,
  onToast,
}: QrCodeModalProps) {
  const defaultOrigin =
    typeof window !== 'undefined' && window.location.origin
      ? window.location.origin
      : 'https://bezzlepulse.tech';

  const [targetValue, setTargetValue] = useState(
    initialUrl || `${defaultOrigin}/`,
  );
  const [labelTitle, setLabelTitle] = useState(
    initialTitle || 'BezzlePulse — Jamaica & Diaspora Hub',
  );
  const [brandedCard, setBrandedCard] = useState(true);
  const [includeCenterLogo, setIncludeCenterLogo] = useState(true);
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState<string | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const origin =
      typeof window !== 'undefined' && window.location.origin
        ? window.location.origin
        : 'https://bezzlepulse.tech';
    if (initialUrl && initialUrl.trim()) {
      setTargetValue(initialUrl.trim());
    } else {
      setTargetValue(`${origin}/`);
    }
    setLabelTitle(
      initialTitle?.trim() || 'BezzlePulse — Jamaica & Diaspora Hub',
    );
  }, [isOpen, initialUrl, initialTitle]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) return;
    let cancelled = false;
    const payload = targetValue.trim() || 'https://bezzlepulse.tech/';

    const renderQr = async () => {
      try {
        setQrError(null);
        const qrCanvas = document.createElement('canvas');
        await QRCode.toCanvas(qrCanvas, payload, {
          width: 440,
          margin: 3,
          errorCorrectionLevel: includeCenterLogo ? 'H' : 'M',
          color: {
            dark: '#071A18',
            light: '#FFFFFF',
          },
        });

        if (cancelled) return;

        // Draw optional BezzlePulse center emblem onto QR canvas
        if (includeCenterLogo) {
          const qrCtx = qrCanvas.getContext('2d');
          if (qrCtx) {
            await new Promise<void>((resolve) => {
              const img = new Image();
              img.crossOrigin = 'anonymous';
              img.onload = () => {
                const badgeSize = 94;
                const cx = qrCanvas.width / 2;
                const cy = qrCanvas.height / 2;
                qrCtx.save();
                qrCtx.fillStyle = '#FFFFFF';
                qrCtx.beginPath();
                qrCtx.arc(cx, cy, badgeSize / 2 + 8, 0, Math.PI * 2);
                qrCtx.fill();

                qrCtx.beginPath();
                qrCtx.arc(cx, cy, badgeSize / 2, 0, Math.PI * 2);
                qrCtx.clip();
                qrCtx.drawImage(
                  img,
                  cx - badgeSize / 2,
                  cy - badgeSize / 2,
                  badgeSize,
                  badgeSize,
                );
                qrCtx.restore();
                resolve();
              };
              img.onerror = () => resolve();
              img.src = '/favicon-192.png';
            });
          }
        }

        if (cancelled) return;

        const outCanvas = canvasRef.current;
        if (!outCanvas) return;
        const ctx = outCanvas.getContext('2d');
        if (!ctx) return;

        if (brandedCard) {
          outCanvas.width = 560;
          outCanvas.height = 670;

          // Emerald-black backdrop
          const grad = ctx.createLinearGradient(0, 0, 560, 670);
          grad.addColorStop(0, '#04140e');
          grad.addColorStop(0.55, '#0a271c');
          grad.addColorStop(1, '#051510');
          ctx.fillStyle = grad;
          ctx.fillRect(0, 0, 560, 670);

          // Gold border frame
          ctx.strokeStyle = '#f5c542';
          ctx.lineWidth = 6;
          ctx.strokeRect(14, 14, 532, 642);

          // Header brand text
          ctx.fillStyle = '#f5c542';
          ctx.font = '900 28px system-ui, -apple-system, sans-serif';
          ctx.textAlign = 'center';
          ctx.fillText('BEZZLEPULSE QR PASS', 280, 60);

          ctx.fillStyle = '#99f6e4';
          ctx.font = '600 13px system-ui, -apple-system, sans-serif';
          ctx.fillText('SCAN WITH PHONE CAMERA · JAMAICA & DIASPORA HUB', 280, 84);

          // White rounded QR container
          ctx.fillStyle = '#FFFFFF';
          ctx.beginPath();
          ctx.roundRect(50, 102, 460, 460, 22);
          ctx.fill();

          ctx.drawImage(qrCanvas, 60, 112, 440, 440);

          // Title & URL footer
          const cleanTitle =
            labelTitle.length > 42 ? `${labelTitle.slice(0, 39)}...` : labelTitle;
          ctx.fillStyle = '#FFFFFF';
          ctx.font = '700 18px system-ui, -apple-system, sans-serif';
          ctx.fillText(cleanTitle, 280, 598);

          const cleanUrl =
            payload.length > 54 ? `${payload.slice(0, 51)}...` : payload;
          ctx.fillStyle = '#f5c542';
          ctx.font = '500 13px monospace';
          ctx.fillText(cleanUrl, 280, 628);
        } else {
          outCanvas.width = 480;
          outCanvas.height = 480;
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(0, 0, 480, 480);
          ctx.drawImage(qrCanvas, 20, 20, 440, 440);
        }

        setQrDataUrl(outCanvas.toDataURL('image/png'));
      } catch {
        if (!cancelled) {
          setQrError('Unable to generate QR code for this text. Try a shorter URL or message.');
        }
      }
    };

    void renderQr();
    return () => {
      cancelled = true;
    };
  }, [isOpen, targetValue, labelTitle, brandedCard, includeCenterLogo]);

  if (!isOpen) return null;

  const handleDownloadPng = () => {
    if (!qrDataUrl) return;
    const link = document.createElement('a');
    const slug = labelTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 32);
    link.href = qrDataUrl;
    link.download = `bezzlepulse-qr-${slug || 'code'}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onToast?.('QR Code PNG downloaded!');
  };

  const handleCopyTarget = async () => {
    try {
      await navigator.clipboard?.writeText(targetValue);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
      onToast?.('QR destination link copied!');
    } catch {
      onToast?.('Unable to copy link automatically.');
    }
  };

  const handleShareQrImage = async () => {
    const payload = targetValue.trim() || 'https://bezzlepulse.tech/';
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function' && qrDataUrl) {
      try {
        const res = await fetch(qrDataUrl);
        const blob = await res.blob();
        const file = new File([blob], 'bezzlepulse-qr-code.png', {
          type: 'image/png',
        });
        const navWithFiles = navigator as Navigator & {
          canShare?: (data: ShareData) => boolean;
        };
        if (
          typeof navWithFiles.canShare === 'function' &&
          navWithFiles.canShare({ files: [file] })
        ) {
          await navigator.share({
            title: labelTitle,
            text: `${labelTitle} — ${payload}`,
            files: [file],
          });
          return;
        }
        await navigator.share({
          title: labelTitle,
          text: labelTitle,
          url: payload,
        });
        return;
      } catch {
        // Fallback to download
      }
    }
    handleDownloadPng();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-5"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-xl max-h-[90dvh] overflow-y-auto rounded-3xl border border-[#f5c542]/45 bg-gradient-to-b from-[#071F18] via-[#061813] to-[#040E0B] text-white shadow-[0_24px_80px_rgba(0,0,0,0.9)]"
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 border-b border-white/10 bg-[#071F18]/95 backdrop-blur-md">
          <div className="flex items-center gap-2.5 min-w-0">
            <span className="w-9 h-9 rounded-xl bg-[#f5c542]/15 border border-[#f5c542]/45 text-[#f5c542] flex items-center justify-center shrink-0">
              <QrCode className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <h2 id="qr-modal-title" className="text-base sm:text-lg font-extrabold text-white truncate">
                BezzlePulse QR Code Studio
              </h2>
              <p className="text-[11px] text-emerald-200/80 truncate">
                Instant scannable QR for flyers, TVs, events &amp; sharing
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close QR Code Studio"
            className="w-9 h-9 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          {/* Live Preview Canvas */}
          <div className="flex flex-col items-center justify-center gap-3">
            <div className="p-2 rounded-2xl bg-black/40 border border-white/15 shadow-2xl max-w-[300px] sm:max-w-[330px] w-full flex items-center justify-center">
              <canvas
                ref={canvasRef}
                className="w-full h-auto rounded-xl block"
                aria-label={`Scannable QR code for ${labelTitle}`}
              />
            </div>

            {qrError && (
              <p className="text-xs text-rose-300 text-center">{qrError}</p>
            )}
          </div>

          {/* Style Options */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setBrandedCard((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                brandedCard
                  ? 'bg-[#f5c542] text-[#071A18] border-[#f5c542]'
                  : 'bg-white/10 text-white border-white/15 hover:bg-white/20'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              {brandedCard ? 'Branded Card ON' : 'Clean QR Only'}
            </button>

            <button
              type="button"
              onClick={() => setIncludeCenterLogo((prev) => !prev)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                includeCenterLogo
                  ? 'bg-emerald-500/20 text-emerald-200 border-emerald-400/50'
                  : 'bg-white/10 text-white/75 border-white/15 hover:bg-white/20'
              }`}
            >
              {includeCenterLogo ? 'Center Logo ON' : 'Center Logo OFF'}
            </button>
          </div>

          {/* Quick Presets */}
          <div className="space-y-2">
            <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/80">
              Quick Presets
            </p>
            <div className="flex flex-wrap gap-1.5">
              {QR_PRESETS.map((preset) => {
                const origin =
                  typeof window !== 'undefined' && window.location.origin
                    ? window.location.origin
                    : 'https://bezzlepulse.tech';
                const fullUrl = `${origin}${preset.path}`;
                const active = targetValue === fullUrl;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => {
                      setTargetValue(fullUrl);
                      setLabelTitle(preset.title);
                    }}
                    className={`px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition-colors cursor-pointer ${
                      active
                        ? 'bg-[#f5c542] text-[#071A18] border-[#f5c542] font-bold'
                        : 'bg-white/8 hover:bg-white/15 text-emerald-100 border-white/10'
                    }`}
                  >
                    {preset.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Editable Link / Text & Card Label */}
          <div className="space-y-3">
            <label className="block space-y-1">
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 flex items-center gap-1.5">
                <Link2 className="w-3.5 h-3.5 text-[#f5c542]" />
                QR Destination URL or Custom Text
              </span>
              <input
                type="text"
                value={targetValue}
                onChange={(e) => setTargetValue(e.target.value)}
                placeholder="https://bezzlepulse.tech/..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#f5c542]"
              />
            </label>

            {brandedCard && (
              <label className="block space-y-1">
                <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-200/80">
                  Card Caption
                </span>
                <input
                  type="text"
                  maxLength={64}
                  value={labelTitle}
                  onChange={(e) => setLabelTitle(e.target.value)}
                  placeholder="BezzlePulse — Jamaica & Diaspora Hub"
                  className="w-full px-3.5 py-2 rounded-xl bg-black/50 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-[#f5c542]"
                />
              </label>
            )}
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-1">
            <button
              type="button"
              onClick={handleDownloadPng}
              disabled={!qrDataUrl}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#f5c542] hover:brightness-105 text-[#071A18] text-xs sm:text-sm font-black shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Download className="w-4 h-4" />
              Download PNG
            </button>

            <button
              type="button"
              onClick={() => void handleShareQrImage()}
              disabled={!qrDataUrl}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-[#04140e] text-xs sm:text-sm font-black shadow-lg cursor-pointer disabled:opacity-50"
            >
              <Share2 className="w-4 h-4" />
              Share QR
            </button>

            <button
              type="button"
              onClick={() => void handleCopyTarget()}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs sm:text-sm font-bold cursor-pointer"
            >
              {copied ? (
                <Check className="w-4 h-4 text-emerald-400" />
              ) : (
                <Copy className="w-4 h-4 text-[#f5c542]" />
              )}
              {copied ? 'Copied Link' : 'Copy Link'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
