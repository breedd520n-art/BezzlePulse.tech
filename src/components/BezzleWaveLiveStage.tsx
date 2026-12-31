import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Camera,
  CameraOff,
  Crown,
  Eye,
  RefreshCw,
  Share2,
  X,
} from 'lucide-react';

interface GiftPopItem {
  id: string;
  emoji: string;
  name: string;
  bp: number;
}

interface BezzleWaveLiveStageProps {
  fallbackPosterUrl?: string;
  creatorName?: string;
  onGift: (name: string, bp: number) => void;
  onToast: (msg: string) => void;
  onClose?: () => void;
}

const GIFT_ITEMS = [
  { emoji: '🌹', name: 'Rose', bp: 10, variant: 'teal' as const },
  { emoji: '👑', name: 'Crown', bp: 100, variant: 'gold' as const },
  { emoji: '🌊', name: 'Wave', bp: 500, variant: 'teal' as const },
];

export function BezzleWaveLiveStage({
  fallbackPosterUrl = '/assets/aistudio/logo_neon_pulse.gif',
  creatorName = 'Bezzle Pulse',
  onGift,
  onToast,
  onClose,
}: BezzleWaveLiveStageProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('user');
  const [cameraActive, setCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [viewerCount, setViewerCount] = useState(12400);
  const [giftPops, setGiftPops] = useState<GiftPopItem[]>([]);

  const stopCamera = useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    if (videoRef.current) {
      videoRef.current.srcObject = null;
    }
    setCameraActive(false);
  }, []);

  const startCamera = useCallback(
    async (mode: 'user' | 'environment') => {
      stopCamera();
      setCameraError(null);

      if (
        typeof navigator === 'undefined' ||
        !navigator.mediaDevices ||
        !navigator.mediaDevices.getUserMedia
      ) {
        setCameraError('Camera unavailable on this browser — showing studio stage.');
        return;
      }

      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: mode },
          audio: false,
        });
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => {
            // Autoplay fallback handled by muted playsInline
          });
        }
        setCameraActive(true);
      } catch {
        setCameraError('Allow camera access to go live — tap Camera to retry.');
        setCameraActive(false);
      }
    },
    [stopCamera],
  );

  // Start camera on mount and clean up tracks on unmount
  useEffect(() => {
    void startCamera(facingMode);
    return () => {
      stopCamera();
    };
  }, [facingMode, startCamera, stopCamera]);

  // Live viewer count fluctuation matching the BezzleWave Live room spec
  useEffect(() => {
    const timer = window.setInterval(() => {
      setViewerCount(12400 + Math.floor(Math.random() * 300));
    }, 3000);
    return () => window.clearInterval(timer);
  }, []);

  const handleGiftClick = (emoji: string, name: string, bp: number) => {
    const id = `gift-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
    setGiftPops((prev) => [...prev.slice(-4), { id, emoji, name, bp }]);
    onGift(`${emoji} ${name}`, bp);

    window.setTimeout(() => {
      setGiftPops((prev) => prev.filter((item) => item.id !== id));
    }, 5500);
  };

  const handleShareLive = async () => {
    const shareUrl =
      typeof window !== 'undefined' ? window.location.href : 'https://bezzlepulse.tech/';
    const shareData = {
      title: 'BezzleWave Live',
      text: 'Watch mi live pon BezzleWave 🌊',
      url: shareUrl,
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
        onToast('Shared BezzleWave Live! 🌊');
        return;
      }
    } catch {
      // User dismissed native share sheet — fallback not needed
      return;
    }

    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        onToast('Link copied fi share 🌊');
        return;
      }
    } catch {
      // Ignore clipboard permission errors
    }
    onToast('Link copied fi share 🌊');
  };

  const handleToggleCamera = () => {
    if (cameraActive) {
      stopCamera();
    } else {
      void startCamera(facingMode);
    }
  };

  const handleFlipCamera = () => {
    setFacingMode((prev) => (prev === 'user' ? 'environment' : 'user'));
  };

  return (
    <div className="mx-auto max-w-md space-y-3">
      <div className="relative rounded-[18px] overflow-hidden bg-black border border-cyan-400/40 shadow-[0_0_50px_-10px_rgba(254,44,85,0.42)] aspect-[9/15] max-h-[680px] w-full">
        {/* Live Camera Video */}
        <video
          ref={videoRef}
          autoPlay
          muted
          playsInline
          className={`absolute inset-0 w-full h-full object-cover bg-black transition-opacity duration-300 ${
            facingMode === 'user' ? '-scale-x-100' : ''
          } ${cameraActive ? 'opacity-100' : 'opacity-0'}`}
        />

        {/* Fallback Stage Visual while Camera is Off / Denied */}
        {!cameraActive && (
          <div className="absolute inset-0 bg-[#05080F]">
            <img
              src={fallbackPosterUrl}
              alt="BezzleWave Live stage"
              className="w-full h-full object-cover opacity-55"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/75 flex flex-col items-center justify-center p-6 text-center gap-3">
              <span className="w-16 h-16 rounded-full bg-[#fe2c55]/20 border border-[#fe2c55]/60 flex items-center justify-center">
                <CameraOff className="w-7 h-7 text-rose-300" />
              </span>
              <p className="text-sm font-black text-white">
                {cameraError || 'Camera is paused'}
              </p>
              <button
                type="button"
                onClick={() => void startCamera(facingMode)}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#00F5D4] text-[#041513] text-xs font-black shadow-lg hover:brightness-110 transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                Enable Camera
              </button>
            </div>
          </div>
        )}

        {/* Subtle Top/Bottom Readability Vignettes */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/75 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-black/85 to-transparent" />

        {/* TOP BAR */}
        <div className="absolute top-[10px] left-[10px] right-[10px] z-20 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 bg-black/65 backdrop-blur-md px-3 py-1.5 rounded-[20px] text-xs font-extrabold text-white border border-white/10 truncate max-w-[44%]">
            <Crown className="w-3.5 h-3.5 text-amber-300 shrink-0" />
            <span className="truncate">{creatorName}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 bg-[#fe2c55] px-3 py-1.5 rounded-[20px] text-[11px] font-black tracking-wide text-white shadow-[0_0_16px_rgba(254,44,85,0.65)] shrink-0">
            <span className="w-2 h-2 rounded-full bg-white animate-pulse" />
            LIVE
          </span>

          <span className="inline-flex items-center gap-1 bg-black/65 backdrop-blur-md px-3 py-1.5 rounded-[20px] text-xs font-bold text-white border border-white/10 tabular-nums shrink-0">
            <Eye className="w-3.5 h-3.5 text-cyan-300 shrink-0" />
            <b>{viewerCount.toLocaleString()}</b>
          </span>
        </div>

        {/* Camera Controls Row under Top Bar */}
        <div className="absolute top-[52px] right-[10px] z-20 flex items-center gap-1.5">
          <button
            type="button"
            onClick={handleToggleCamera}
            aria-label={cameraActive ? 'Turn camera off' : 'Turn camera on'}
            className="w-8 h-8 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-black/85 cursor-pointer"
            title={cameraActive ? 'Camera Off' : 'Camera On'}
          >
            {cameraActive ? <Camera className="w-3.5 h-3.5 text-emerald-300" /> : <CameraOff className="w-3.5 h-3.5 text-rose-300" />}
          </button>
          <button
            type="button"
            onClick={handleFlipCamera}
            aria-label="Flip camera"
            className="w-8 h-8 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-black/85 cursor-pointer"
            title="Flip Camera"
          >
            <RefreshCw className="w-3.5 h-3.5 text-cyan-300" />
          </button>
          {onClose && (
            <button
              type="button"
              onClick={() => {
                stopCamera();
                onClose();
              }}
              aria-label="Exit Live"
              className="w-8 h-8 rounded-full bg-black/65 backdrop-blur-md border border-white/15 flex items-center justify-center text-white hover:bg-rose-600/80 cursor-pointer"
              title="Leave Live"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Bottom-Left Gift Pop Feed (#giftPop) */}
        <div
          id="giftPop"
          aria-live="polite"
          className="pointer-events-none absolute left-[14px] bottom-[14px] z-20 flex flex-col gap-1.5 max-w-[58%] text-left"
        >
          {giftPops.map((item) => (
            <p
              key={item.id}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md border border-amber-300/45 text-xs font-extrabold text-white shadow-lg animate-pulse"
            >
              <span>🎁</span>
              <span className="truncate">
                {item.emoji} {item.name}
              </span>
              <span className="text-amber-300 whitespace-nowrap">+{item.bp} BP</span>
            </p>
          ))}
        </div>

        {/* Right-Side Share + Gifts Rail */}
        <div className="absolute right-[10px] bottom-[14px] z-20 grid gap-[10px]">
          <button
            type="button"
            onClick={() => void handleShareLive()}
            className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-2xl bg-black/75 backdrop-blur-md border border-white/25 text-xs font-black text-white shadow-lg hover:bg-white/15 active:scale-95 transition-all cursor-pointer whitespace-nowrap"
          >
            <Share2 className="w-3.5 h-3.5 text-cyan-300" />
            Share
          </button>

          {GIFT_ITEMS.map((gift) => (
            <button
              key={gift.name}
              type="button"
              onClick={() => handleGiftClick(gift.emoji, gift.name, gift.bp)}
              className={`inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-2xl text-xs font-black shadow-lg active:scale-95 transition-all cursor-pointer whitespace-nowrap border ${
                gift.variant === 'teal'
                  ? 'bg-[#00F5D4] text-[#041A16] border-[#7CFCEB] shadow-[0_0_20px_rgba(0,245,212,0.4)] hover:brightness-110'
                  : 'bg-gradient-to-r from-amber-300 to-yellow-500 text-[#1A1100] border-amber-200 shadow-[0_0_20px_rgba(245,197,66,0.45)] hover:brightness-110'
              }`}
            >
              <span>{gift.emoji}</span>
              <span>{gift.bp} BP</span>
            </button>
          ))}
        </div>
      </div>

      {/* Quick Caption Under Stage */}
      <div className="flex items-center justify-between gap-2 px-2 text-[11px] text-white/70">
        <span>Tap Rose, Crown, or Wave to send live BP gifts</span>
        <span className="text-emerald-300 font-bold shrink-0">70/30 Split</span>
      </div>
    </div>
  );
}
