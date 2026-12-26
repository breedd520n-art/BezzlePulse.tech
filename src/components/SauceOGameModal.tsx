import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, Copy, Flame, Gamepad2, Palette, Play, RotateCcw, Trophy, X } from 'lucide-react';
import { applyTheme } from '../sauce-o';
import type { NavTab } from '../types';

interface SauceOGameModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenOtherGames: (tab: NavTab) => void;
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

interface FallingFry {
  x: number;
  y: number;
  speed: number;
}

interface CatchPop {
  x: number;
  y: number;
  life: number;
}

const CANVAS_WIDTH = 400;
const CANVAS_HEIGHT = 420;
const GAME_DURATION_SECONDS = 30;
const BURGER_MIN_X = 6;
const BURGER_MAX_X = CANVAS_WIDTH - 60;
const HIGH_SCORE_KEY = 'sauce_o_high_score_v1';

const SAUCE_O_THEME = {
  id: 'sauce-o-fire',
  name: 'SAUCE.O Fire Orange',
  main: '#ff6a00',
  dark: '#c24100',
  accent: '#ffd166',
  description: 'Signature Sauce.O orange & ember dark palette.',
};

export function SauceOGameModal({
  isOpen,
  onClose,
  onOpenOtherGames,
  onToast,
}: SauceOGameModalProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rafRef = useRef<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const playingRef = useRef<boolean>(false);
  const burgerXRef = useRef<number>(170);
  const friesRef = useRef<FallingFry[]>([]);
  const popsRef = useRef<CatchPop[]>([]);
  const scoreRef = useRef<number>(0);

  const [score, setScore] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(GAME_DURATION_SECONDS);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [isGameOver, setIsGameOver] = useState<boolean>(false);
  const [highScore, setHighScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem(HIGH_SCORE_KEY) || 0) || 0;
    } catch {
      return 0;
    }
  });
  const [copiedRef, setCopiedRef] = useState<boolean>(false);
  const [showExtNote, setShowExtNote] = useState<boolean>(false);

  // Automatic referral code detection
  const referralCode = (() => {
    if (typeof window === 'undefined') return 'KING';
    return (new URLSearchParams(window.location.search).get('ref') || 'KING').trim() || 'KING';
  })();

  const referralLink = (() => {
    if (typeof window === 'undefined') return `https://bezzlepulse.tech/?ref=${encodeURIComponent(referralCode)}`;
    const base = window.location.href.split('?')[0].split('#')[0];
    return `${base}?ref=${encodeURIComponent(referralCode)}`;
  })();

  const stopLoops = useCallback(() => {
    playingRef.current = false;
    if (timerRef.current !== null) {
      window.clearInterval(timerRef.current);
      timerRef.current = null;
    }
    if (rafRef.current !== null) {
      window.cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
  }, []);

  const drawScene = useCallback((ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Clean bright game backdrop with subtle bottom rail
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    ctx.fillStyle = 'rgba(255, 106, 0, 0.08)';
    ctx.fillRect(0, CANVAS_HEIGHT - 56, CANVAS_WIDTH, 56);

    // Draw falling fries
    ctx.font = '44px Arial, sans-serif';
    ctx.textBaseline = 'alphabetic';
    for (const f of friesRef.current) {
      ctx.fillText('🍟', f.x, f.y);
    }

    // Draw burger player
    ctx.font = '52px Arial, sans-serif';
    ctx.fillText('🍔', burgerXRef.current, 405);

    // Draw catch popups
    for (const p of popsRef.current) {
      ctx.save();
      ctx.globalAlpha = Math.max(0, p.life / 20);
      ctx.font = '900 18px Arial, sans-serif';
      ctx.fillStyle = '#ff6a00';
      ctx.fillText('+10', p.x, p.y);
      ctx.restore();
    }
  }, []);

  const renderLoop = useCallback(() => {
    if (!playingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    if (Math.random() < 0.04) {
      friesRef.current.push({
        x: Math.random() * (CANVAS_WIDTH - 48),
        y: 0,
        speed: 3.6 + Math.random() * 1.4,
      });
    }

    const bx = burgerXRef.current;
    const nextFries: FallingFry[] = [];
    for (const f of friesRef.current) {
      f.y += f.speed;
      if (f.y > 356 && f.y < 410 && f.x > bx - 22 && f.x < bx + 56) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        popsRef.current.push({ x: bx + 12, y: 350, life: 20 });
        continue;
      }
      if (f.y < CANVAS_HEIGHT + 30) {
        nextFries.push(f);
      }
    }
    friesRef.current = nextFries;

    popsRef.current = popsRef.current
      .map((p) => ({ ...p, y: p.y - 1.5, life: p.life - 1 }))
      .filter((p) => p.life > 0);

    drawScene(ctx);
    rafRef.current = window.requestAnimationFrame(renderLoop);
  }, [drawScene]);

  const startGame = useCallback(() => {
    stopLoops();
    scoreRef.current = 0;
    friesRef.current = [];
    popsRef.current = [];
    burgerXRef.current = 170;
    playingRef.current = true;
    setScore(0);
    setTimeLeft(GAME_DURATION_SECONDS);
    setIsGameOver(false);
    setIsPlaying(true);

    timerRef.current = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          stopLoops();
          setIsPlaying(false);
          setIsGameOver(true);
          const finalScore = scoreRef.current;
          setHighScore((prevBest) => {
            const nextBest = Math.max(prevBest, finalScore);
            try {
              localStorage.setItem(HIGH_SCORE_KEY, String(nextBest));
            } catch {
              // ignore storage errors
            }
            return nextBest;
          });
          onToast(`Game done King 👑 Score: ${finalScore}`, 'success');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    rafRef.current = window.requestAnimationFrame(renderLoop);
  }, [onToast, renderLoop, stopLoops]);

  // Draw initial idle frame when opened & clean up when closed
  useEffect(() => {
    if (!isOpen) {
      stopLoops();
      setIsPlaying(false);
      return;
    }

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (ctx) {
      drawScene(ctx);
    }

    const handleKey = (e: KeyboardEvent) => {
      if (!playingRef.current) return;
      if (e.key === 'ArrowLeft' || e.key.toLowerCase() === 'a') {
        e.preventDefault();
        burgerXRef.current = Math.max(BURGER_MIN_X, burgerXRef.current - 28);
      } else if (e.key === 'ArrowRight' || e.key.toLowerCase() === 'd') {
        e.preventDefault();
        burgerXRef.current = Math.min(BURGER_MAX_X, burgerXRef.current + 28);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => {
      window.removeEventListener('keydown', handleKey);
      stopLoops();
    };
  }, [drawScene, isOpen, stopLoops]);

  if (!isOpen) return null;

  const handlePointerMove = (clientX: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    if (rect.width <= 0) return;
    const rawX = (clientX - rect.left) * (CANVAS_WIDTH / rect.width) - 28;
    burgerXRef.current = Math.max(BURGER_MIN_X, Math.min(BURGER_MAX_X, rawX));
    if (!playingRef.current) {
      const ctx = canvas.getContext('2d');
      if (ctx) drawScene(ctx);
    }
  };

  const handleCopyRef = () => {
    navigator.clipboard?.writeText(referralLink).then(
      () => {
        setCopiedRef(true);
        onToast(`Copied SAUCE.O referral link (?ref=${referralCode})!`, 'success');
        window.setTimeout(() => setCopiedRef(false), 2400);
      },
      () => {
        onToast(`Referral Link: ${referralLink}`, 'info');
      },
    );
  };

  const handleApplySauceTheme = () => {
    applyTheme(SAUCE_O_THEME, true);
    onToast('Applied SAUCE.O Fire Orange (#ff6a00) theme!', 'success');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-black/85 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="SAUCE.O Game & Feed"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-[480px] max-h-[94vh] flex flex-col bg-[#181818] text-white rounded-3xl overflow-hidden border-2 border-[#ff6a00] shadow-[0_24px_80px_rgba(255,106,0,0.35)]"
      >
        {/* SAUCE PINNED TOP - OBVIOUS */}
        <div className="relative bg-[#ff6a00] px-4 py-3.5 text-center border-b-4 border-white shrink-0">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close SAUCE.O"
            className="absolute top-3 right-3 p-1.5 rounded-full bg-[#111]/80 hover:bg-[#111] text-white border border-white/60 cursor-pointer transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

          <h2 className="m-0 text-2xl sm:text-[32px] font-black tracking-wider text-white leading-tight drop-shadow-sm">
            🔥 SAUCE.O 👑
          </h2>
          <p className="mt-1 mb-2.5 text-xs sm:text-sm font-bold text-white/95">
            Taste The Future • 50/50 Fair &amp; Clean
          </p>

          <div className="flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-1.5 bg-[#111] hover:bg-black text-white border-2 border-white px-3.5 py-2 rounded-full text-xs sm:text-sm font-black cursor-pointer transition-transform active:scale-95"
            >
              <Play className="w-3.5 h-3.5 fill-white shrink-0" />
              <span>SAUCE.O GAME</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setShowExtNote(true);
                onToast('Extension choice King — plug in side, core separate!', 'info');
              }}
              className="inline-flex items-center gap-1.5 bg-[#111] hover:bg-black text-white border-2 border-white px-3.5 py-2 rounded-full text-xs sm:text-sm font-black cursor-pointer transition-transform active:scale-95"
            >
              <Gamepad2 className="w-3.5 h-3.5 shrink-0" />
              <span>OTHER GAMES</span>
            </button>
          </div>
        </div>

        {/* Scrollable Feed Body */}
        <div className="flex-1 overflow-y-auto p-3.5 space-y-3.5">
          {showExtNote && (
            <div className="rounded-2xl bg-[#222] border-2 border-[#ff6a00] p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
              <div className="text-xs text-white/90">
                <strong className="text-[#ffd166]">Extension choice King:</strong> Core SAUCE.O stays separate — other games plug in beside it.
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenOtherGames('arcade');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="shrink-0 px-3 py-1.5 rounded-full bg-[#ff6a00] hover:bg-[#e55f00] text-white text-xs font-black cursor-pointer"
              >
                Open GTA &amp; Arcade
              </button>
            </div>
          )}

          {/* Game Card */}
          <div className="bg-[#222] border-2 border-[#ff6a00] rounded-[18px] p-3.5 space-y-2.5">
            <div className="flex items-center justify-between gap-2 text-base sm:text-lg font-black">
              <span className="font-mono-num">
                Score: {score} | Time: {timeLeft}
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-black px-2.5 py-1 rounded-full bg-[#111] text-[#ffd166] border border-[#ff6a00]/60">
                <Trophy className="w-3.5 h-3.5 shrink-0" />
                Best: {highScore}
              </span>
            </div>

            <p className="text-center text-xs sm:text-sm font-semibold text-white/90">
              Move di burger 🍔 Catch di fries 🍟
            </p>

            <div className="relative rounded-[14px] overflow-hidden border border-white/20 bg-white">
              <canvas
                ref={canvasRef}
                width={CANVAS_WIDTH}
                height={CANVAS_HEIGHT}
                onPointerMove={(e) => handlePointerMove(e.clientX)}
                onPointerDown={(e) => handlePointerMove(e.clientX)}
                className="block w-full h-auto bg-white touch-none select-none cursor-ew-resize"
              />

              {isGameOver && (
                <div className="absolute inset-0 bg-black/75 flex flex-col items-center justify-center p-4 text-center gap-3">
                  <div className="text-2xl font-black text-[#ffd166]">
                    Game done King 👑
                  </div>
                  <div className="text-lg font-black text-white">
                    Score: {score}
                  </div>
                  <div className="text-xs font-bold text-white/80">
                    High Score: {highScore}
                  </div>
                  <button
                    type="button"
                    onClick={startGame}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#ff6a00] hover:bg-[#e55f00] text-white text-sm font-black cursor-pointer shadow-lg"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>PLAY AGAIN KING</span>
                  </button>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={startGame}
              className="w-full inline-flex items-center justify-center gap-2 bg-[#ff6a00] hover:bg-[#e55f00] active:scale-[0.99] text-white border-0 py-3.5 px-4 rounded-full text-base sm:text-lg font-black cursor-pointer shadow-md transition-all"
            >
              <Play className="w-5 h-5 fill-white shrink-0" />
              <span>{isPlaying ? 'RESTART GAME' : 'PLAY NOW KING'}</span>
            </button>
          </div>

          {/* SAUCE.O Feed & Automatic Referral Card */}
          <div className="bg-[#222] border-2 border-[#ff6a00] rounded-[18px] p-3.5 space-y-2.5">
            <h3 className="text-sm sm:text-base font-black flex items-center gap-1.5 text-white">
              <Flame className="w-4 h-4 text-[#ff6a00] shrink-0" />
              <span>📰 SAUCE.O FEED</span>
            </h3>
            <p className="text-xs sm:text-sm text-white/90 leading-relaxed">
              👑 King system live. Our ting separate, extension plug in side. Referral flow automatic, 50/50 fair.
            </p>
            <div className="rounded-xl bg-[#141414] border border-white/10 p-2.5 text-xs space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-bold text-[#ffd166]">
                  Referral: {referralCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyRef}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#ff6a00] hover:bg-[#e55f00] text-white text-[11px] font-black cursor-pointer"
                >
                  {copiedRef ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                  <span>{copiedRef ? 'Copied!' : 'Copy Link'}</span>
                </button>
              </div>
              <div className="font-mono text-[11px] text-white/75 break-all">
                Link: {referralLink}
              </div>
            </div>

            <button
              type="button"
              onClick={handleApplySauceTheme}
              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full bg-[#111] hover:bg-black text-[#ffd166] border border-[#ff6a00]/70 text-xs font-bold cursor-pointer transition-colors"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>Use SAUCE.O Fire Orange Theme (#ff6a00)</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
