import { useEffect, useState } from 'react';

interface StartupSplashScreenProps {
  onComplete: () => void;
}

const STARTUP_VIDEO_URL = '/assets/aistudio/logo_neon_pulse_be1c2833.mp4';
const STARTUP_POSTER_URL = '/assets/aistudio/logo_share_card.png';

export function StartupSplashScreen({ onComplete }: StartupSplashScreenProps) {
  const [fadingOut, setFadingOut] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  const dismiss = () => {
    setFadingOut(true);
  };

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const conn = (
      navigator as Navigator & {
        connection?: { saveData?: boolean; effectiveType?: string };
      }
    ).connection;
    const isSlowOrSaveData = Boolean(
      conn?.saveData || /^(slow-2g|2g|3g)$/i.test(conn?.effectiveType || ''),
    );
    if (mq?.matches || isSlowOrSaveData) {
      setPrefersReducedMotion(true);
    }

    // Hard safety auto-dismiss so startup always transitions swiftly across all devices
    const autoTimer = window.setTimeout(() => {
      setFadingOut(true);
    }, mq?.matches || isSlowOrSaveData ? 900 : 2200);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape' || event.key === 'Enter' || event.key === ' ') {
        setFadingOut(true);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearTimeout(autoTimer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    if (!fadingOut) return;
    const finishTimer = window.setTimeout(() => {
      onComplete();
    }, 360);
    return () => window.clearTimeout(finishTimer);
  }, [fadingOut, onComplete]);

  return (
    <div
      role="button"
      tabIndex={0}
      aria-label="Skip BezzlePulse startup intro"
      onClick={dismiss}
      className={`fixed inset-0 min-h-[100dvh] z-[100] flex flex-col items-center justify-center bg-[#04140e] text-white select-none cursor-pointer transition-opacity duration-350 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <div className="relative flex flex-col items-center justify-center px-6">
        <div className="relative w-[min(76vw,340px)] h-[min(76vw,340px)] rounded-full overflow-hidden flex items-center justify-center shadow-[0_0_80px_rgba(0,245,212,0.28)]">
          {!videoFailed && !prefersReducedMotion ? (
            <video
              src={STARTUP_VIDEO_URL}
              poster={STARTUP_POSTER_URL}
              autoPlay
              muted
              playsInline
              preload="metadata"
              onEnded={dismiss}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <img
              src={STARTUP_POSTER_URL}
              alt="BezzlePulse AI emblem"
              className="w-full h-full object-contain bg-[#04140e]"
            />
          )}
        </div>

        <p className="mt-5 font-black text-2xl sm:text-3xl tracking-[0.06em] text-[#f5c542] leading-none">
          BEZZLE<span className="text-white">PULSE</span>
        </p>
        <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-emerald-200/85 font-semibold">
          Jamaica &amp; Diaspora Hub
        </p>
        <p className="mt-5 text-[11px] text-white/50">Tap anywhere to enter</p>
      </div>
    </div>
  );
}
