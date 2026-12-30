import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Car,
  Disc3,
  Flame,
  Gamepad2,
  Grid3X3,
  HelpCircle,
  Layers,
  LayoutGrid,
  Loader2,
  Music2,
  Pause,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Star,
  Timer,
  Trophy,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';

type GameId =
  | 'gta'
  | 'riddim'
  | 'dominoes'
  | 'snake'
  | 'breakout'
  | 'memory'
  | 'pulse2048'
  | 'reflex'
  | 'trivia';
type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

interface ArcadeScores {
  gta: number;
  riddim: number;
  dominoesWins: number;
  snake: number;
  breakout: number;
  memoryBestMoves: number;
  pulse2048: number;
  reflex: number;
  trivia: number;
}

const STORAGE_KEY = 'bezzlepulse_arcade_scores_v1';

const DEFAULT_SCORES: ArcadeScores = {
  gta: 0,
  riddim: 0,
  dominoesWins: 0,
  snake: 0,
  breakout: 0,
  memoryBestMoves: 0,
  pulse2048: 0,
  reflex: 0,
  trivia: 0,
};

function loadScores(): ArcadeScores {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { ...DEFAULT_SCORES };
    const parsed = JSON.parse(raw) as Partial<ArcadeScores>;
    return {
      gta: Number(parsed.gta) || 0,
      riddim: Number(parsed.riddim) || 0,
      dominoesWins: Number(parsed.dominoesWins) || 0,
      snake: Number(parsed.snake) || 0,
      breakout: Number(parsed.breakout) || 0,
      memoryBestMoves: Number(parsed.memoryBestMoves) || 0,
      pulse2048: Number(parsed.pulse2048) || 0,
      reflex: Number(parsed.reflex) || 0,
      trivia: Number(parsed.trivia) || 0,
    };
  } catch {
    return { ...DEFAULT_SCORES };
  }
}

function saveScores(scores: ArcadeScores) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  } catch {
    // Ignore storage quota errors
  }
}

function useArcadeSfx(enabled: boolean) {
  const ctxRef = useRef<AudioContext | null>(null);

  const playTone = useCallback(
    (freq: number, duration = 0.09, type: OscillatorType = 'triangle', gainLevel = 0.12) => {
      if (!enabled) return;
      try {
        if (!ctxRef.current || ctxRef.current.state === 'closed') {
          const AudioCtx =
            window.AudioContext ||
            (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
          if (!AudioCtx) return;
          ctxRef.current = new AudioCtx();
        }
        const ctx = ctxRef.current;
        if (ctx.state === 'suspended') {
          void ctx.resume().catch(() => undefined);
        }
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, now);
        gain.gain.setValueAtTime(0.001, now);
        gain.gain.linearRampToValueAtTime(gainLevel, now + 0.01);
        gain.gain.exponentialRampToValueAtTime(0.001, now + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + duration + 0.02);
      } catch {
        // Non-fatal
      }
    },
    [enabled],
  );

  return useMemo(
    () => ({
      hit: (lane = 0) => playTone([220, 293.66, 369.99, 440][lane % 4], 0.11, 'triangle', 0.14),
      miss: () => playTone(110, 0.12, 'sawtooth', 0.07),
      score: () => {
        playTone(523.25, 0.08, 'sine', 0.12);
        window.setTimeout(() => playTone(659.25, 0.12, 'sine', 0.12), 65);
      },
      win: () => {
        playTone(523.25, 0.1, 'triangle', 0.14);
        window.setTimeout(() => playTone(659.25, 0.1, 'triangle', 0.14), 90);
        window.setTimeout(() => playTone(783.99, 0.22, 'triangle', 0.15), 180);
      },
      tap: () => playTone(320, 0.05, 'sine', 0.09),
      over: () => {
        playTone(220, 0.14, 'sawtooth', 0.09);
        window.setTimeout(() => playTone(164.81, 0.26, 'sawtooth', 0.09), 130);
      },
    }),
    [playTone],
  );
}

/* ============================================================================
 * 1. RIDDIM RUSH (4-Lane Rhythm Tapper)
 * ============================================================================ */
interface RiddimNote {
  id: number;
  lane: number;
  y: number; // 0..100 percent down track
  hit: boolean;
}

const LANE_KEYS = ['d', 'f', 'j', 'k'];
const LANE_LABELS = ['D', 'F', 'J', 'K'];
const LANE_COLORS = ['bg-emerald-400', 'bg-amber-400', 'bg-sky-400', 'bg-rose-400'];

function RiddimRushGame({
  bestScore,
  onNewBest,
  sfx,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [tempoBpm, setTempoBpm] = useState<number>(102);
  const [notes, setNotes] = useState<RiddimNote[]>([]);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lives, setLives] = useState(5);
  const [feedback, setFeedback] = useState('');
  const [activeLane, setActiveLane] = useState<number | null>(null);
  const nextIdRef = useRef(1);
  const notesRef = useRef<RiddimNote[]>([]);
  const scoreRef = useRef(0);
  const comboRef = useRef(0);
  const livesRef = useRef(5);
  const gameStateRef = useRef<GameState>('TITLE_MENU');

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  const finishGame = useCallback(() => {
    setGameState('GAME_OVER');
    gameStateRef.current = 'GAME_OVER';
    sfx.over();
    if (scoreRef.current > bestScore) {
      onNewBest(scoreRef.current);
    }
  }, [bestScore, onNewBest, sfx]);

  const startGame = () => {
    nextIdRef.current = 1;
    notesRef.current = [];
    scoreRef.current = 0;
    comboRef.current = 0;
    livesRef.current = 5;
    setNotes([]);
    setScore(0);
    setCombo(0);
    setMaxCombo(0);
    setLives(5);
    setFeedback('Hit pads as notes cross the amber line');
    setGameState('PLAYING');
    sfx.tap();
  };

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    let rafId = 0;
    let lastTs = performance.now();
    let spawnAcc = 0;
    const spawnMs = Math.max(300, Math.round(60_000 / tempoBpm));
    const speedPctPerSec = 42 + (tempoBpm - 90) * 0.65;

    const tick = (now: number) => {
      if (gameStateRef.current !== 'PLAYING') return;
      const dt = Math.min(0.05, (now - lastTs) / 1000);
      lastTs = now;
      spawnAcc += dt * 1000;

      let updated = notesRef.current.map((n) => ({
        ...n,
        y: n.y + speedPctPerSec * dt,
      }));

      if (spawnAcc >= spawnMs) {
        spawnAcc -= spawnMs;
        const lane = Math.floor(Math.random() * 4);
        updated.push({ id: nextIdRef.current++, lane, y: 0, hit: false });
      }

      let missedNow = 0;
      updated = updated.filter((n) => {
        if (!n.hit && n.y > 97) {
          missedNow += 1;
          return false;
        }
        return !n.hit && n.y <= 105;
      });

      if (missedNow > 0) {
        comboRef.current = 0;
        livesRef.current = Math.max(0, livesRef.current - missedNow);
        setCombo(0);
        setLives(livesRef.current);
        setFeedback('MISS');
        sfx.miss();
        if (livesRef.current <= 0) {
          notesRef.current = [];
          setNotes([]);
          finishGame();
          return;
        }
      }

      notesRef.current = updated;
      setNotes(updated);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [finishGame, gameState, sfx, tempoBpm]);

  const hitLane = useCallback(
    (lane: number) => {
      if (gameStateRef.current !== 'PLAYING') return;
      setActiveLane(lane);
      window.setTimeout(() => setActiveLane((cur) => (cur === lane ? null : cur)), 110);

      const candidates = notesRef.current
        .filter((n) => !n.hit && n.lane === lane && n.y >= 66 && n.y <= 97)
        .sort((a, b) => Math.abs(a.y - 84) - Math.abs(b.y - 84));

      const target = candidates[0];
      if (!target) {
        comboRef.current = 0;
        setCombo(0);
        setFeedback('EARLY / EMPTY');
        sfx.miss();
        return;
      }

      target.hit = true;
      notesRef.current = notesRef.current.filter((n) => n.id !== target.id);
      setNotes([...notesRef.current]);

      const dist = Math.abs(target.y - 84);
      const isPerfect = dist <= 7;
      comboRef.current += 1;
      const mult = Math.min(4, 1 + Math.floor(comboRef.current / 5));
      const pts = (isPerfect ? 100 : 50) * mult;
      scoreRef.current += pts;
      setScore(scoreRef.current);
      setCombo(comboRef.current);
      setMaxCombo((m) => Math.max(m, comboRef.current));
      setFeedback(isPerfect ? `PERFECT +${pts}` : `GOOD +${pts}`);
      sfx.hit(lane);
    },
    [sfx],
  );

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKey = (e: KeyboardEvent) => {
      const idx = LANE_KEYS.indexOf(e.key.toLowerCase());
      if (idx !== -1) {
        e.preventDefault();
        hitLane(idx);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState, hitLane]);

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="panel-watermark bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-6 sm:p-10 text-center space-y-6">
        <div className="max-w-lg mx-auto space-y-2">
          <p className="text-xs font-semibold text-amber-300">Rhythm Arcade · Keys D, F, J, K or Tap</p>
          <h2 className="font-display text-3xl font-bold tracking-tight">Riddim Rush</h2>
          <p className="text-sm text-emerald-100/80">
            Tap each falling beat pad as it crosses the amber bar to build combo multipliers. Miss five beats and the set ends.
          </p>
        </div>

        <div className="inline-flex items-center gap-1 p-1 bg-white/10 rounded-lg">
          {[
            { label: 'One-Drop (90 BPM)', bpm: 90 },
            { label: 'Dancehall (102 BPM)', bpm: 102 },
            { label: 'Bashment (118 BPM)', bpm: 118 },
          ].map((opt) => (
            <button
              key={opt.bpm}
              type="button"
              onClick={() => setTempoBpm(opt.bpm)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                tempoBpm === opt.bpm
                  ? 'bg-amber-400 text-[#1A0D02]'
                  : 'text-emerald-100 hover:bg-white/10'
              }`}
            >
              {opt.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-center gap-4 text-xs text-emerald-200/80 font-mono-num">
          <span>Best Score: {bestScore}</span>
        </div>

        <div>
          <button
            type="button"
            onClick={startGame}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm shadow-lg transition-colors cursor-pointer"
          >
            <Play className="w-4 h-4 fill-current" />
            Start Game
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="panel-watermark bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-4 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono-num">
        <div className="flex items-center gap-4">
          <span>Score: <strong className="text-amber-300">{score}</strong></span>
          <span>Combo: <strong className="text-emerald-300">{combo}x</strong></span>
          <span>Lives: <strong className={lives <= 2 ? 'text-rose-400' : 'text-white'}>{lives}/5</strong></span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-emerald-200/80">{feedback}</span>
          <button
            type="button"
            onClick={startGame}
            className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
          >
            Restart
          </button>
        </div>
      </div>

      <div className="relative h-[380px] sm:h-[420px] bg-[#04100E] rounded-xl border border-white/10 overflow-hidden grid grid-cols-4">
        {[0, 1, 2, 3].map((lane) => (
          <div key={lane} className="relative border-r border-white/10 last:border-r-0" />
        ))}

        {/* Hit line */}
        <div className="pointer-events-none absolute inset-x-0 top-[84%] h-1 bg-amber-400/90 shadow-[0_0_16px_rgba(251,191,36,0.7)]" />

        {/* Falling notes */}
        {notes.map((n) => (
          <div
            key={n.id}
            style={{
              left: `${n.lane * 25 + 2.5}%`,
              width: '20%',
              top: `${n.y}%`,
              transform: 'translateY(-50%)',
            }}
            className={`pointer-events-none absolute h-7 rounded-lg ${LANE_COLORS[n.lane]} shadow-md border border-white/40`}
          />
        ))}

        {/* Interactive pads */}
        <div className="absolute inset-x-0 bottom-2 grid grid-cols-4 gap-2 px-2">
          {[0, 1, 2, 3].map((lane) => (
            <button
              key={lane}
              type="button"
              onPointerDown={() => hitLane(lane)}
              className={`h-14 rounded-xl font-bold text-sm border transition-transform cursor-pointer select-none ${
                activeLane === lane
                  ? `${LANE_COLORS[lane]} text-black scale-95 border-white`
                  : 'bg-[#0D2B27] hover:bg-[#133D37] text-white border-white/20'
              }`}
            >
              {LANE_LABELS[lane]}
            </button>
          ))}
        </div>

        {gameState === 'GAME_OVER' && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-xs flex flex-col items-center justify-center gap-4 p-6 text-center">
            <p className="text-xs font-semibold text-amber-300">Set Finished</p>
            <h3 className="font-display text-3xl font-bold">Final Score: {score}</h3>
            <p className="text-xs text-emerald-100/80 font-mono-num">
              Max Combo: {maxCombo}x · Best: {Math.max(bestScore, score)}
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 2. YARD DOMINOES (Double-Six Draw Game vs Bot)
 * ============================================================================ */
interface Tile {
  id: string;
  a: number;
  b: number;
}

function makeDoubleSixSet(): Tile[] {
  const tiles: Tile[] = [];
  for (let i = 0; i <= 6; i++) {
    for (let j = i; j <= 6; j++) {
      tiles.push({ id: `${i}-${j}`, a: i, b: j });
    }
  }
  for (let i = tiles.length - 1; i > 0; i--) {
    const k = Math.floor(Math.random() * (i + 1));
    [tiles[i], tiles[k]] = [tiles[k], tiles[i]];
  }
  return tiles;
}

function canPlayOn(tile: Tile, left: number | null, right: number | null): 'left' | 'right' | 'both' | null {
  if (left === null || right === null) return 'both';
  const matchL = tile.a === left || tile.b === left;
  const matchR = tile.a === right || tile.b === right;
  if (matchL && matchR) return left === right ? 'left' : 'both';
  if (matchL) return 'left';
  if (matchR) return 'right';
  return null;
}

function DominoFace({ a, b, horizontal = false }: { a: number; b: number; horizontal?: boolean }) {
  return (
    <span
      className={`inline-flex ${
        horizontal ? 'flex-row w-14 h-7' : 'flex-col w-10 h-16'
      } items-center justify-around bg-[#FFFDF8] text-[#0B2523] rounded-md border border-[#C9C1B1] shadow-xs font-mono-num font-bold text-sm select-none`}
    >
      <span>{a}</span>
      <span className={`${horizontal ? 'w-px h-4' : 'h-px w-6'} bg-[#C9C1B1]`} />
      <span>{b}</span>
    </span>
  );
}

function YardDominoesGame({
  wins,
  onWin,
  sfx,
}: {
  wins: number;
  onWin: () => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [playerHand, setPlayerHand] = useState<Tile[]>([]);
  const [botHand, setBotHand] = useState<Tile[]>([]);
  const [boneyard, setBoneyard] = useState<Tile[]>([]);
  const [board, setBoard] = useState<Tile[]>([]);
  const [leftEnd, setLeftEnd] = useState<number | null>(null);
  const [rightEnd, setRightEnd] = useState<number | null>(null);
  const [turn, setTurn] = useState<'player' | 'bot'>('player');
  const [statusMsg, setStatusMsg] = useState('');
  const [winner, setWinner] = useState<'player' | 'bot' | 'draw' | null>(null);
  const [passes, setPasses] = useState(0);
  const botTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    };
  }, []);

  const startGame = () => {
    if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    const deck = makeDoubleSixSet();
    setPlayerHand(deck.slice(0, 7));
    setBotHand(deck.slice(7, 14));
    setBoneyard(deck.slice(14));
    setBoard([]);
    setLeftEnd(null);
    setRightEnd(null);
    setTurn('player');
    setPasses(0);
    setWinner(null);
    setStatusMsg('Your turn — click any domino to open the table.');
    setGameState('PLAYING');
    sfx.tap();
  };

  const endRound = useCallback(
    (result: 'player' | 'bot' | 'draw', msg: string) => {
      setWinner(result);
      setStatusMsg(msg);
      setGameState('GAME_OVER');
      if (result === 'player') {
        onWin();
        sfx.win();
      } else {
        sfx.over();
      }
    },
    [onWin, sfx],
  );

  const placeTile = useCallback(
    (tile: Tile, side: 'left' | 'right', who: 'player' | 'bot') => {
      let placed: Tile = tile;
      let nextL = leftEnd;
      let nextR = rightEnd;

      if (leftEnd === null || rightEnd === null) {
        nextL = tile.a;
        nextR = tile.b;
      } else if (side === 'left') {
        placed = tile.b === leftEnd ? tile : { ...tile, a: tile.b, b: tile.a };
        nextL = placed.a;
      } else {
        placed = tile.a === rightEnd ? tile : { ...tile, a: tile.b, b: tile.a };
        nextR = placed.b;
      }

      setBoard((prev) => (side === 'left' ? [placed, ...prev] : [...prev, placed]));
      setLeftEnd(nextL);
      setRightEnd(nextR);
      setPasses(0);
      sfx.hit(who === 'player' ? 1 : 0);

      if (who === 'player') {
        const nextHand = playerHand.filter((t) => t.id !== tile.id);
        setPlayerHand(nextHand);
        if (nextHand.length === 0) {
          endRound('player', 'Domino! You cleared your hand and won the round.');
          return;
        }
        setTurn('bot');
        setStatusMsg('Opponent is choosing a domino...');
      } else {
        const nextHand = botHand.filter((t) => t.id !== tile.id);
        setBotHand(nextHand);
        if (nextHand.length === 0) {
          endRound('bot', 'Opponent called Domino and won this round.');
          return;
        }
        setTurn('player');
        setStatusMsg(`Opponent played [${placed.a}|${placed.b}]. Your turn.`);
      }
    },
    [botHand, endRound, leftEnd, playerHand, rightEnd, sfx],
  );

  const resolveBlocked = useCallback(
    (pHand: Tile[], bHand: Tile[]) => {
      const pSum = pHand.reduce((s, t) => s + t.a + t.b, 0);
      const bSum = bHand.reduce((s, t) => s + t.a + t.b, 0);
      if (pSum < bSum) {
        endRound('player', `Blocked game — you win with lower count (${pSum} vs ${bSum})!`);
      } else if (bSum < pSum) {
        endRound('bot', `Blocked game — opponent wins (${bSum} vs ${pSum}).`);
      } else {
        endRound('draw', `Blocked game — tied at ${pSum} pips!`);
      }
    },
    [endRound],
  );

  // Automatic bot turn
  useEffect(() => {
    if (gameState !== 'PLAYING' || turn !== 'bot') return;
    botTimerRef.current = window.setTimeout(() => {
      const playable = botHand
        .map((t) => ({ tile: t, side: canPlayOn(t, leftEnd, rightEnd) }))
        .filter((x) => x.side !== null);

      if (playable.length > 0) {
        const best = playable.sort(
          (x, y) => y.tile.a + y.tile.b - (x.tile.a + x.tile.b),
        )[0];
        placeTile(best.tile, best.side === 'right' ? 'right' : 'left', 'bot');
        return;
      }

      if (boneyard.length > 0) {
        const [drawn, ...rest] = boneyard;
        setBotHand((prev) => [...prev, drawn]);
        setBoneyard(rest);
        setStatusMsg('Opponent drew from the boneyard.');
        return;
      }

      const nextPasses = passes + 1;
      setPasses(nextPasses);
      if (nextPasses >= 2) {
        resolveBlocked(playerHand, botHand);
      } else {
        setTurn('player');
        setStatusMsg('Opponent passed! Your turn.');
      }
    }, 650);
    return () => {
      if (botTimerRef.current) window.clearTimeout(botTimerRef.current);
    };
  }, [boneyard, botHand, gameState, leftEnd, passes, placeTile, playerHand, resolveBlocked, rightEnd, turn]);

  const handlePlayerDraw = () => {
    if (turn !== 'player' || gameState !== 'PLAYING') return;
    if (boneyard.length > 0) {
      const [drawn, ...rest] = boneyard;
      setPlayerHand((prev) => [...prev, drawn]);
      setBoneyard(rest);
      setStatusMsg(`Drew [${drawn.a}|${drawn.b}] from boneyard.`);
      sfx.tap();
    } else {
      const nextPasses = passes + 1;
      setPasses(nextPasses);
      if (nextPasses >= 2) {
        resolveBlocked(playerHand, botHand);
      } else {
        setTurn('bot');
        setStatusMsg('You passed. Opponent turn...');
      }
    }
  };

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="panel-watermark bg-[#0F5132] text-white rounded-2xl border border-[#8A5A32]/70 p-6 sm:p-10 text-center space-y-5">
        <div className="max-w-lg mx-auto space-y-2">
          <p className="text-xs font-semibold text-amber-200">Caribbean Table Classic · Double-Six Set</p>
          <h2 className="font-display text-3xl font-bold">Yard Dominoes</h2>
          <p className="text-sm text-emerald-50/85">
            Match open table ends to clear your hand before the opponent does. Valid tiles highlight automatically on your turn.
          </p>
        </div>
        <p className="text-xs font-mono-num text-amber-200">Rounds Won: {wins}</p>
        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          Start Match
        </button>
      </div>
    );
  }

  const playerHasMove = playerHand.some((t) => canPlayOn(t, leftEnd, rightEnd) !== null);

  return (
    <div className="panel-watermark bg-[#0F5132] text-white rounded-2xl border-4 border-[#5C3A21] p-4 sm:p-6 space-y-5 shadow-xl">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
        <span>Opponent Hand: <strong>{botHand.length}</strong> · Boneyard: <strong>{boneyard.length}</strong></span>
        <span>Wins: <strong className="text-amber-300">{wins}</strong></span>
        <button
          type="button"
          onClick={startGame}
          className="px-3 py-1.5 rounded-lg bg-black/30 hover:bg-black/45 text-xs font-semibold cursor-pointer"
        >
          New Match
        </button>
      </div>

      {/* Opponent face-down tiles */}
      <div className="flex items-center justify-center gap-1.5 min-h-[34px]">
        {botHand.map((t) => (
          <span
            key={t.id}
            className="w-6 h-9 rounded-sm bg-[#271C14] border border-amber-200/30 shadow-xs"
            aria-label="Opponent hidden domino"
          />
        ))}
      </div>

      {/* Center Table */}
      <div className="bg-[#0A3B24] border border-white/15 rounded-xl p-4 min-h-[120px] flex flex-col items-center justify-center gap-3">
        <p className="text-xs text-amber-200 font-medium text-center">{statusMsg}</p>
        {board.length > 0 ? (
          <div className="flex flex-wrap items-center justify-center gap-1.5 max-w-full">
            {board.slice(-14).map((t, idx) => (
              <DominoFace key={`${t.id}-${idx}`} a={t.a} b={t.b} horizontal />
            ))}
          </div>
        ) : (
          <p className="text-xs text-emerald-200/60">Table open — play any tile below to begin</p>
        )}
        {leftEnd !== null && rightEnd !== null && (
          <p className="text-[11px] font-mono-num text-emerald-100/80">
            Open Ends: Left <strong>{leftEnd}</strong> · Right <strong>{rightEnd}</strong>
          </p>
        )}
      </div>

      {/* Player Hand */}
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          {playerHand.map((tile) => {
            const fit = turn === 'player' && gameState === 'PLAYING' ? canPlayOn(tile, leftEnd, rightEnd) : null;
            return (
              <div key={tile.id} className="flex flex-col items-center gap-1">
                <button
                  type="button"
                  disabled={!fit}
                  onClick={() => fit && placeTile(tile, fit === 'right' ? 'right' : 'left', 'player')}
                  className={`p-1 rounded-lg transition-transform ${
                    fit
                      ? 'ring-2 ring-amber-400 hover:-translate-y-1 cursor-pointer'
                      : 'opacity-45 cursor-not-allowed'
                  }`}
                  aria-label={`Play domino ${tile.a}-${tile.b}`}
                >
                  <DominoFace a={tile.a} b={tile.b} />
                </button>
                {fit === 'both' && leftEnd !== null && leftEnd !== rightEnd && (
                  <button
                    type="button"
                    onClick={() => placeTile(tile, 'right', 'player')}
                    className="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-400 text-[#1A0D02] cursor-pointer"
                  >
                    Right →
                  </button>
                )}
              </div>
            );
          })}
        </div>

        <div className="flex items-center justify-center gap-3">
          {gameState === 'PLAYING' && turn === 'player' && !playerHasMove && (
            <button
              type="button"
              onClick={handlePlayerDraw}
              className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-bold cursor-pointer"
            >
              {boneyard.length > 0 ? 'Draw Domino' : 'Pass Turn'}
            </button>
          )}
          {gameState === 'GAME_OVER' && (
            <button
              type="button"
              onClick={startGame}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm cursor-pointer ${
                winner === 'player' ? 'bg-amber-400 text-[#1A0D02]' : 'bg-white text-[#0B2523]'
              }`}
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 3. KINGSTON SOUND SNAKE (Canvas Arcade)
 * ============================================================================ */
type Dir = 'UP' | 'DOWN' | 'LEFT' | 'RIGHT';
const GRID = 18;

function SoundSnakeGame({
  bestScore,
  onNewBest,
  sfx,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [paused, setPaused] = useState(false);

  const snakeRef = useRef<Array<{ x: number; y: number }>>([{ x: 9, y: 9 }]);
  const dirRef = useRef<Dir>('RIGHT');
  const nextDirRef = useRef<Dir>('RIGHT');
  const foodRef = useRef<{ x: number; y: number }>({ x: 13, y: 9 });
  const scoreRef = useRef(0);

  const spawnFood = (body: Array<{ x: number; y: number }>) => {
    for (let tries = 0; tries < 200; tries++) {
      const fx = Math.floor(Math.random() * GRID);
      const fy = Math.floor(Math.random() * GRID);
      if (!body.some((s) => s.x === fx && s.y === fy)) return { x: fx, y: fy };
    }
    return { x: 0, y: 0 };
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    const cell = canvas.width / GRID;

    ctx.fillStyle = '#061513';
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // Subtle speaker-grille grid
    ctx.strokeStyle = 'rgba(255,255,255,0.04)';
    for (let i = 0; i <= GRID; i++) {
      ctx.beginPath();
      ctx.moveTo(i * cell, 0);
      ctx.lineTo(i * cell, canvas.height);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0, i * cell);
      ctx.lineTo(canvas.width, i * cell);
      ctx.stroke();
    }

    // Golden vinyl food
    const f = foodRef.current;
    ctx.fillStyle = '#FBBF24';
    ctx.beginPath();
    ctx.arc(f.x * cell + cell / 2, f.y * cell + cell / 2, cell * 0.4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#061513';
    ctx.beginPath();
    ctx.arc(f.x * cell + cell / 2, f.y * cell + cell / 2, cell * 0.13, 0, Math.PI * 2);
    ctx.fill();

    // Snake body
    snakeRef.current.forEach((seg, idx) => {
      ctx.fillStyle = idx === 0 ? '#34D399' : '#0F766E';
      ctx.fillRect(seg.x * cell + 1.5, seg.y * cell + 1.5, cell - 3, cell - 3);
    });
  }, []);

  const startGame = () => {
    snakeRef.current = [{ x: 9, y: 9 }, { x: 8, y: 9 }, { x: 7, y: 9 }];
    dirRef.current = 'RIGHT';
    nextDirRef.current = 'RIGHT';
    foodRef.current = spawnFood(snakeRef.current);
    scoreRef.current = 0;
    setScore(0);
    setPaused(false);
    setGameState('PLAYING');
    sfx.tap();
  };

  const setDirection = useCallback((d: Dir) => {
    const opp: Record<Dir, Dir> = { UP: 'DOWN', DOWN: 'UP', LEFT: 'RIGHT', RIGHT: 'LEFT' };
    if (opp[d] !== dirRef.current) {
      nextDirRef.current = d;
    }
  }, []);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onKey = (e: KeyboardEvent) => {
      const k = e.key.toLowerCase();
      if (k === 'arrowup' || k === 'w') { e.preventDefault(); setDirection('UP'); }
      if (k === 'arrowdown' || k === 's') { e.preventDefault(); setDirection('DOWN'); }
      if (k === 'arrowleft' || k === 'a') { e.preventDefault(); setDirection('LEFT'); }
      if (k === 'arrowright' || k === 'd') { e.preventDefault(); setDirection('RIGHT'); }
      if (k === ' ') { e.preventDefault(); setPaused((p) => !p); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [gameState, setDirection]);

  useEffect(() => {
    if (gameState !== 'PLAYING' || paused) {
      draw();
      return;
    }
    const intervalMs = Math.max(78, 150 - Math.floor(scoreRef.current / 30) * 8);
    const id = window.setInterval(() => {
      dirRef.current = nextDirRef.current;
      const head = { ...snakeRef.current[0] };
      if (dirRef.current === 'UP') head.y -= 1;
      if (dirRef.current === 'DOWN') head.y += 1;
      if (dirRef.current === 'LEFT') head.x -= 1;
      if (dirRef.current === 'RIGHT') head.x += 1;

      const hitWall = head.x < 0 || head.y < 0 || head.x >= GRID || head.y >= GRID;
      const hitSelf = snakeRef.current.some((s) => s.x === head.x && s.y === head.y);
      if (hitWall || hitSelf) {
        setGameState('GAME_OVER');
        sfx.over();
        if (scoreRef.current > bestScore) onNewBest(scoreRef.current);
        return;
      }

      const nextBody = [head, ...snakeRef.current];
      if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
        scoreRef.current += 10;
        setScore(scoreRef.current);
        foodRef.current = spawnFood(nextBody);
        sfx.score();
      } else {
        nextBody.pop();
      }
      snakeRef.current = nextBody;
      draw();
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [bestScore, draw, gameState, onNewBest, paused, score, sfx]);

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="panel-watermark bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-6 sm:p-10 text-center space-y-5">
        <div className="max-w-lg mx-auto space-y-2">
          <p className="text-xs font-semibold text-emerald-300">Canvas Arcade · Arrow Keys / WASD / D-Pad</p>
          <h2 className="font-display text-3xl font-bold">Kingston Sound Snake</h2>
          <p className="text-sm text-emerald-100/80">
            Collect golden vinyl records to grow your sound system line without hitting the walls or crossing yourself.
          </p>
        </div>
        <p className="text-xs font-mono-num text-amber-300">Best Score: {bestScore}</p>
        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#03150E] font-bold text-sm cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          Start Game
        </button>
      </div>
    );
  }

  return (
    <div className="panel-watermark bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-4 sm:p-6 flex flex-col items-center gap-4">
      <div className="w-full max-w-[396px] flex items-center justify-between text-xs font-mono-num">
        <span>Score: <strong className="text-amber-300">{score}</strong></span>
        <span>Best: <strong className="text-emerald-300">{Math.max(bestScore, score)}</strong></span>
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 hover:bg-white/20 cursor-pointer"
        >
          {paused ? <Play className="w-3 h-3" /> : <Pause className="w-3 h-3" />}
          {paused ? 'Resume' : 'Pause'}
        </button>
      </div>

      <div className="relative">
        <canvas
          ref={canvasRef}
          width={360}
          height={360}
          className="w-[300px] h-[300px] sm:w-[360px] sm:h-[360px] rounded-xl border border-emerald-500/40 bg-[#061513]"
        />
        {gameState === 'GAME_OVER' && (
          <div className="absolute inset-0 bg-black/80 rounded-xl flex flex-col items-center justify-center gap-3 p-4 text-center">
            <h3 className="font-display text-2xl font-bold">Game Over</h3>
            <p className="text-xs font-mono-num text-amber-300">Score: {score}</p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-400 text-[#03150E] font-bold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              Play Again
            </button>
          </div>
        )}
      </div>

      {/* Touch D-Pad */}
      <div className="grid grid-cols-3 gap-2">
        <div />
        <button type="button" onPointerDown={() => setDirection('UP')} aria-label="Up" className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"><ArrowUp className="w-4 h-4" /></button>
        <div />
        <button type="button" onPointerDown={() => setDirection('LEFT')} aria-label="Left" className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"><ArrowLeft className="w-4 h-4" /></button>
        <button type="button" onPointerDown={() => setDirection('DOWN')} aria-label="Down" className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"><ArrowDown className="w-4 h-4" /></button>
        <button type="button" onPointerDown={() => setDirection('RIGHT')} aria-label="Right" className="w-11 h-11 rounded-lg bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"><ArrowRight className="w-4 h-4" /></button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 4. CULTURE TRIVIA BLITZ
 * ============================================================================ */
interface TriviaQ {
  q: string;
  options: string[];
  answer: number;
  note: string;
}

const TRIVIA_BANK: TriviaQ[] = [
  {
    q: 'Which classic 2002 riddim powered Sean Paul’s global smash "Get Busy"?',
    options: ['Diwali Riddim', 'Bogle Riddim', 'Sleng Teng', 'Real Rock'],
    answer: 0,
    note: 'Produced by Steven "Lenky" Marsden, Diwali became one of dancehall’s biggest global riddims.',
  },
  {
    q: 'Which Kingston sound system is famously known as "The Immortal"?',
    options: ['Stone Love', 'Passa Passa', 'Law Vybz', 'Heatwave'],
    answer: 0,
    note: 'Founded by Winston "Wee Pow" Powell in 1972, Stone Love is called The Immortal.',
  },
  {
    q: 'Who produced Head Concussion Records releases including "One Phone Call" & "Cya Defeat We"?',
    options: ['Rvssian', 'Di Genius', 'Equiknoxx', 'Buju Banton'],
    answer: 0,
    note: 'Tarik "Rvssian" Johnston founded Head Concussion Records in Kingston.',
  },
  {
    q: 'Which Jamaican artist won the Best Reggae Album Grammy in 2020 with the Rapture EP?',
    options: ['Koffee', 'Shenseea', 'Jada Kingdom', 'Sevana'],
    answer: 0,
    note: 'Koffee became the youngest and first female winner of the Best Reggae Album Grammy.',
  },
  {
    q: 'Which city hosts Reggae Sumfest every July?',
    options: ['Montego Bay', 'Port Antonio', 'Ocho Rios', 'Mandeville'],
    answer: 0,
    note: 'Reggae Sumfest brings international crowds to Catherine Hall in Montego Bay.',
  },
  {
    q: 'Which iconic artist is known by the moniker "Worl’ Boss"?',
    options: ['Vybz Kartel', 'Masicka', 'Popcaan', 'Bounty Killer'],
    answer: 0,
    note: 'Portmore icon Vybz Kartel shaped modern dancehall with hits like Fever and Clarks.',
  },
  {
    q: 'Which Jamaican dance crew popularized hits like "Goodas From Dem Born" & "Ravers"?',
    options: ['Ravers Clavers', 'Clinical Team', 'Black Eagles', 'Ghetto Legacy'],
    answer: 0,
    note: 'Led by Ding Dong, Ravers Clavers brought global spotlight to Kingston street dancing.',
  },
  {
    q: 'Who recorded the Grammy-winning anthem "Welcome to Jamrock"?',
    options: ['Damian Marley', 'Protoje', 'Chronixx', 'Skip Marley'],
    answer: 0,
    note: 'Damian "Jr. Gong" Marley released Welcome to Jamrock in 2005.',
  },
  {
    q: 'Which annual roots festival takes place in January across Jamaica?',
    options: ['Rebel Salute', 'Carnival Road March', 'Jazz & Blues', 'Dream Weekend'],
    answer: 0,
    note: 'Founded by Tony Rebel, Rebel Salute celebrates conscious roots reggae every January.',
  },
  {
    q: 'Who is the artist & entrepreneur leading the BezzlePulse entertainment ecosystem?',
    options: ['Trapaneur', 'RajahWild', 'Govana', 'Intence'],
    answer: 0,
    note: 'Rockcliffe Garth Pinnock (Trapaneur) leads BezzlePulse and OG Radio.',
  },
];

function CultureTriviaGame({
  bestScore,
  onNewBest,
  sfx,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [questions, setQuestions] = useState<TriviaQ[]>(TRIVIA_BANK);
  const [index, setIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);

  const startGame = () => {
    const shuffled = [...TRIVIA_BANK].sort(() => Math.random() - 0.5);
    setQuestions(shuffled);
    setIndex(0);
    setScore(0);
    setStreak(0);
    setPicked(null);
    setGameState('PLAYING');
    sfx.tap();
  };

  const current = questions[index];

  const handlePick = (optIdx: number) => {
    if (picked !== null || !current) return;
    setPicked(optIdx);
    if (optIdx === current.answer) {
      const nextStreak = streak + 1;
      const pts = 100 + (nextStreak - 1) * 25;
      setStreak(nextStreak);
      setScore((s) => s + pts);
      sfx.score();
    } else {
      setStreak(0);
      sfx.miss();
    }
  };

  const handleNext = () => {
    if (index + 1 >= questions.length) {
      setGameState('GAME_OVER');
      if (score > bestScore) onNewBest(score);
      sfx.win();
      return;
    }
    setIndex((i) => i + 1);
    setPicked(null);
    sfx.tap();
  };

  if (gameState === 'TITLE_MENU') {
    return (
      <div className="panel-watermark bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-6 sm:p-10 text-center space-y-5">
        <div className="max-w-lg mx-auto space-y-2">
          <p className="text-xs font-semibold text-amber-300">10-Question Challenge · Streak Bonuses</p>
          <h2 className="font-display text-3xl font-bold">Culture Trivia Blitz</h2>
          <p className="text-sm text-emerald-100/80">
            Test your knowledge of Jamaican dancehall, classic riddims, sound systems, festivals, and legendary dance crews.
          </p>
        </div>
        <p className="text-xs font-mono-num text-amber-300">Best Score: {bestScore}</p>
        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm cursor-pointer"
        >
          <Play className="w-4 h-4 fill-current" />
          Start Quiz
        </button>
      </div>
    );
  }

  if (gameState === 'GAME_OVER') {
    return (
      <div className="panel-watermark bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-8 text-center space-y-4">
        <Award className="w-10 h-10 text-amber-300 mx-auto" />
        <h3 className="font-display text-3xl font-bold">Final Score: {score}</h3>
        <p className="text-xs font-mono-num text-emerald-200/85">Best Score: {Math.max(bestScore, score)}</p>
        <button
          type="button"
          onClick={startGame}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          Play Again
        </button>
      </div>
    );
  }

  return (
    <div className="panel-watermark bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-5 sm:p-8 space-y-5">
      <div className="flex items-center justify-between text-xs font-mono-num text-emerald-200/85">
        <span>Question {index + 1}/{questions.length}</span>
        <span>Score: <strong className="text-amber-300">{score}</strong> · Streak: <strong>{streak}x</strong></span>
      </div>
      <h3 className="font-display text-xl sm:text-2xl font-bold leading-snug">{current.q}</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {current.options.map((opt, i) => {
          const isPicked = picked === i;
          const isRight = i === current.answer;
          let cls = 'bg-white/5 hover:bg-white/15 border-white/15 text-white';
          if (picked !== null) {
            if (isRight) cls = 'bg-emerald-500/30 border-emerald-400 text-emerald-100';
            else if (isPicked) cls = 'bg-rose-500/30 border-rose-400 text-rose-100';
            else cls = 'bg-white/5 border-white/10 text-white/50';
          }
          return (
            <button
              key={opt}
              type="button"
              disabled={picked !== null}
              onClick={() => handlePick(i)}
              className={`text-left px-4 py-3.5 rounded-xl border text-sm font-semibold transition-colors cursor-pointer disabled:cursor-default ${cls}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-3 border-t border-white/10">
          <p className="text-xs text-emerald-100/85">{current.note}</p>
          <button
            type="button"
            onClick={handleNext}
            className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer"
          >
            {index + 1 >= questions.length ? 'Finish Quiz' : 'Next Question →'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * 5. GTA: ISLAND VICE RUN (Highlighted + Kemikal "A Wah!" GTA Soundtrack)
 * ============================================================================ */
interface GtaObstacle {
  x: number;
  y: number;
  w: number;
  h: number;
  speed: number;
  kind: 'sedan' | 'taxi' | 'police';
  color: string;
}

interface GtaPickup {
  x: number;
  y: number;
  r: number;
  kind: 'cash' | 'vinyl';
}

function GtaIslandRunGame({
  bestScore,
  onNewBest,
  onGameEvent,
  sfx,
  onPlayGtaSoundtrack,
  isGtaTrackPlaying,
  isGtaTrackLoading,
  onOpenKemikalPage,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
  onGameEvent?: (gameId: string, eventType: 'start' | 'score', value?: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
  onPlayGtaSoundtrack?: () => void;
  isGtaTrackPlaying?: boolean;
  isGtaTrackLoading?: boolean;
  onOpenKemikalPage?: () => void;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [paused, setPaused] = useState(false);
  const [hud, setHud] = useState({ cash: 0, stars: 1, nitro: 100, mph: 78 });
  const [showOstVideo, setShowOstVideo] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const keysRef = useRef<Record<string, boolean>>({});
  const stateRef = useRef({
    playerX: 340,
    playerY: 325,
    playerW: 34,
    playerH: 58,
    cash: 0,
    stars: 1,
    nitro: 100,
    roadScroll: 0,
    spawnTimer: 0,
    pickupTimer: 0,
    obstacles: [] as GtaObstacle[],
    pickups: [] as GtaPickup[],
    invulnFrames: 0,
  });

  const bestRef = useRef(bestScore);
  bestRef.current = bestScore;

  const startGame = useCallback(() => {
    stateRef.current = {
      playerX: 340,
      playerY: 320,
      playerW: 34,
      playerH: 58,
      cash: 0,
      stars: 1,
      nitro: 100,
      roadScroll: 0,
      spawnTimer: 0,
      pickupTimer: 0,
      obstacles: [],
      pickups: [],
      invulnFrames: 40,
    };
    setHud({ cash: 0, stars: 1, nitro: 100, mph: 80 });
    setPaused(false);
    setGameState('PLAYING');
    sfx.tap();
    onGameEvent?.('gta', 'start', 0);
  }, [sfx, onGameEvent]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const onDown = (e: KeyboardEvent) => {
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', ' '].includes(e.key)) {
        e.preventDefault();
      }
      keysRef.current[e.key.toLowerCase()] = true;
    };
    const onUp = (e: KeyboardEvent) => {
      keysRef.current[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);
    return () => {
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
      keysRef.current = {};
    };
  }, [gameState]);

  useEffect(() => {
    if (gameState !== 'PLAYING' || paused) return;
    let animId = 0;
    let frameCount = 0;

    const LANE_X = [178, 254, 336, 418, 496];
    const CAR_COLORS = ['#38BDF8', '#E11D48', '#10B981', '#A855F7', '#F97316'];

    const loop = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        animId = requestAnimationFrame(loop);
        return;
      }

      const st = stateRef.current;
      const keys = keysRef.current;
      const boosting = Boolean(keys[' '] || keys['shift']) && st.nitro > 4;
      const baseSpeed = 4.2 + st.stars * 0.72 + (boosting ? 3.4 : 0);

      if (boosting) {
        st.nitro = Math.max(0, st.nitro - 0.65);
      } else {
        st.nitro = Math.min(100, st.nitro + 0.18);
      }

      const moveSpeed = boosting ? 7.2 : 5.4;
      if (keys['arrowleft'] || keys['a']) st.playerX -= moveSpeed;
      if (keys['arrowright'] || keys['d']) st.playerX += moveSpeed;
      if (keys['arrowup'] || keys['w']) st.playerY -= 3.8;
      if (keys['arrowdown'] || keys['s']) st.playerY += 3.8;

      st.playerX = Math.max(150, Math.min(536, st.playerX));
      st.playerY = Math.max(120, Math.min(344, st.playerY));
      st.roadScroll = (st.roadScroll + baseSpeed * 2.1) % 56;
      if (st.invulnFrames > 0) st.invulnFrames -= 1;

      st.spawnTimer += 1;
      const spawnCadence = Math.max(18, 42 - st.stars * 4);
      if (st.spawnTimer >= spawnCadence) {
        st.spawnTimer = 0;
        const laneX = LANE_X[Math.floor(Math.random() * LANE_X.length)];
        const isPolice = Math.random() < Math.min(0.45, 0.14 + st.stars * 0.06);
        const isTaxi = !isPolice && Math.random() < 0.35;
        st.obstacles.push({
          x: laneX,
          y: -76,
          w: isPolice ? 36 : 33,
          h: isPolice ? 60 : 54,
          speed: isPolice ? baseSpeed + 1.5 : baseSpeed * 0.74,
          kind: isPolice ? 'police' : isTaxi ? 'taxi' : 'sedan',
          color: isPolice
            ? '#0F172A'
            : isTaxi
              ? '#FACC15'
              : CAR_COLORS[Math.floor(Math.random() * CAR_COLORS.length)],
        });
      }

      st.pickupTimer += 1;
      if (st.pickupTimer >= 52) {
        st.pickupTimer = 0;
        const laneX = LANE_X[Math.floor(Math.random() * LANE_X.length)] + 16;
        const isVinyl = Math.random() < 0.36;
        st.pickups.push({
          x: laneX,
          y: -30,
          r: isVinyl ? 15 : 13,
          kind: isVinyl ? 'vinyl' : 'cash',
        });
      }

      // Move & collide obstacles
      let crashed = false;
      st.obstacles = st.obstacles.filter((obs) => {
        obs.y += obs.speed;
        const hitX = st.playerX < obs.x + obs.w - 4 && st.playerX + st.playerW > obs.x + 4;
        const hitY = st.playerY < obs.y + obs.h - 4 && st.playerY + st.playerH > obs.y + 4;
        if (hitX && hitY && st.invulnFrames === 0) {
          crashed = true;
        }
        return obs.y < canvas.height + 90;
      });

      // Collect cash & Kemikal A Wah! gold vinyls
      st.pickups = st.pickups.filter((pk) => {
        pk.y += baseSpeed * 0.92;
        const cx = st.playerX + st.playerW / 2;
        const cy = st.playerY + st.playerH / 2;
        const dist = Math.hypot(cx - pk.x, cy - pk.y);
        if (dist < pk.r + 22) {
          const bonus = pk.kind === 'vinyl' ? 500 : 250;
          st.cash += bonus;
          if (pk.kind === 'vinyl') {
            st.nitro = Math.min(100, st.nitro + 30);
            sfx.win();
          } else {
            sfx.score();
          }
          return false;
        }
        return pk.y < canvas.height + 40;
      });

      frameCount += 1;
      if (frameCount % 12 === 0) {
        st.cash += 25;
        st.stars = Math.min(5, 1 + Math.floor(st.cash / 2000));
        setHud({
          cash: st.cash,
          stars: st.stars,
          nitro: Math.round(st.nitro),
          mph: Math.round(74 + st.stars * 12 + (boosting ? 42 : 0)),
        });
      }

      // --- DRAW SCENE ---
      const w = canvas.width;
      const h = canvas.height;
      ctx.clearRect(0, 0, w, h);

      // Night ocean & palm shoulder backdrop
      const skyGrad = ctx.createLinearGradient(0, 0, w, 0);
      skyGrad.addColorStop(0, '#042F2E');
      skyGrad.addColorStop(0.18, '#0B2523');
      skyGrad.addColorStop(0.82, '#0B2523');
      skyGrad.addColorStop(1, '#1E1B4B');
      ctx.fillStyle = skyGrad;
      ctx.fillRect(0, 0, w, h);

      // Neon Vice Boulevard Asphalt
      ctx.fillStyle = '#181C24';
      ctx.fillRect(140, 0, 440, h);

      // Neon curbs
      ctx.fillStyle = '#00F5D4';
      ctx.fillRect(138, 0, 4, h);
      ctx.fillStyle = '#F59E0B';
      ctx.fillRect(578, 0, 4, h);

      // Palm trees scrolling along shoulders
      for (let py = (st.roadScroll * 2) % 140 - 140; py < h + 80; py += 140) {
        ctx.fillStyle = '#10B981';
        ctx.beginPath();
        ctx.arc(72, py + 40, 22, 0, Math.PI * 2);
        ctx.arc(648, py + 95, 22, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#F43F5E';
        ctx.fillRect(622, py + 24, 14, 24);
      }

      // Road lane stripes
      ctx.fillStyle = 'rgba(255,255,255,0.28)';
      for (let lx = 228; lx <= 500; lx += 88) {
        for (let y = st.roadScroll - 56; y < h; y += 56) {
          ctx.fillRect(lx, y, 4, 28);
        }
      }

      // Pickups
      for (const pk of st.pickups) {
        if (pk.kind === 'vinyl') {
          ctx.fillStyle = '#A3E635';
          ctx.beginPath();
          ctx.arc(pk.x, pk.y, pk.r, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = '#061105';
          ctx.beginPath();
          ctx.arc(pk.x, pk.y, 5, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillStyle = '#FBBF24';
          ctx.fillRect(pk.x - 11, pk.y - 8, 22, 16);
          ctx.fillStyle = '#1A0D02';
          ctx.font = 'bold 10px sans-serif';
          ctx.fillText('$', pk.x - 3, pk.y + 4);
        }
      }

      // Traffic & Police Cars
      for (const obs of st.obstacles) {
        ctx.fillStyle = obs.color;
        ctx.beginPath();
        ctx.roundRect(obs.x, obs.y, obs.w, obs.h, 7);
        ctx.fill();
        ctx.fillStyle = '#94A3B8';
        ctx.fillRect(obs.x + 5, obs.y + 12, obs.w - 10, 14);
        if (obs.kind === 'police') {
          const flash = Math.floor(frameCount / 6) % 2 === 0;
          ctx.fillStyle = flash ? '#EF4444' : '#3B82F6';
          ctx.fillRect(obs.x + 4, obs.y + obs.h * 0.45, obs.w / 2 - 4, 6);
          ctx.fillStyle = flash ? '#3B82F6' : '#EF4444';
          ctx.fillRect(obs.x + obs.w / 2, obs.y + obs.h * 0.45, obs.w / 2 - 4, 6);
        }
      }

      // Player Sunset Vice Coupe
      const px = st.playerX;
      const py = st.playerY;
      if (boosting) {
        ctx.fillStyle = 'rgba(0, 245, 212, 0.78)';
        ctx.beginPath();
        ctx.ellipse(px + 9, py + st.playerH + 9, 5, 11, 0, 0, Math.PI * 2);
        ctx.ellipse(px + st.playerW - 9, py + st.playerH + 9, 5, 11, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.fillStyle = st.invulnFrames % 4 > 1 ? '#FDE68A' : '#F59E0B';
      ctx.beginPath();
      ctx.roundRect(px, py, st.playerW, st.playerH, 8);
      ctx.fill();
      ctx.fillStyle = '#00F5D4';
      ctx.fillRect(px + st.playerW / 2 - 3, py + 4, 6, st.playerH - 8);
      ctx.fillStyle = '#0B2523';
      ctx.fillRect(px + 5, py + 14, st.playerW - 10, 15);

      if (crashed) {
        sfx.over();
        const finalCash = st.cash;
        if (finalCash > bestRef.current) {
          onNewBest(finalCash);
        }
        onGameEvent?.('gta', 'score', finalCash);
        setHud((hPrev) => ({ ...hPrev, cash: finalCash }));
        setGameState('GAME_OVER');
        return;
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [gameState, paused, sfx, onNewBest, onGameEvent]);

  return (
    <div className="space-y-4">
      {/* HIGHLIGHT BANNER: Kemikal — "A Wah!" Official GTA Online Soundtrack */}
      <div className="relative overflow-hidden rounded-2xl border-2 border-lime-400/75 bg-gradient-to-r from-[#0B1E08] via-[#13320D] to-[#081C1A] p-4 sm:p-5 text-white shadow-[0_0_32px_rgba(163,230,53,0.28)]">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-start sm:items-center gap-3.5">
            <img
              src="https://cdn-images.dzcdn.net/images/cover/7cfa09514d3bd639ece81ca06bc5a0e9/250x250-000000-80-0-0.jpg"
              alt="Kemikal — A Wah! GTA Online Soundtrack Artwork"
              className="w-16 h-16 rounded-xl object-cover border border-lime-400/60 shrink-0 shadow-md"
            />
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-lg bg-lime-400 text-[#071403] text-[10px] font-black uppercase tracking-wider">
                  <Sparkles className="w-3 h-3" />
                  GTA Soundtrack Highlight
                </span>
                <span className="text-[11px] font-semibold text-amber-300 flex items-center gap-1">
                  <Radio className="w-3.5 h-3.5" />
                  Still Slipping Los Santos Radio
                </span>
              </div>
              <h3 className="font-display text-lg sm:text-xl font-extrabold text-white">
                Kemikal — &ldquo;A Wah!&rdquo; (Official GTA Online OST)
              </h3>
              <p className="text-xs text-lime-100/80">
                Stream Jamaican star Kemikal&apos;s official Grand Theft Auto soundtrack while cruising Vice-Island Run (+$0.05 USDC Sound System drop).
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {onPlayGtaSoundtrack && (
              <button
                type="button"
                onClick={onPlayGtaSoundtrack}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-lime-400 hover:bg-lime-300 text-[#071403] text-xs font-extrabold cursor-pointer transition-colors whitespace-nowrap"
              >
                {isGtaTrackLoading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : isGtaTrackPlaying ? (
                  <Pause className="w-4 h-4" />
                ) : (
                  <Play className="w-4 h-4" />
                )}
                {isGtaTrackPlaying ? 'Pause “A Wah!”' : 'Play “A Wah!” Radio'}
              </button>
            )}
            <button
              type="button"
              onClick={() => setShowOstVideo((s) => !s)}
              className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold cursor-pointer whitespace-nowrap"
            >
              <Disc3 className="w-4 h-4 text-amber-300" />
              {showOstVideo ? 'Hide GTA Radio Clip' : 'Watch GTA OST Video'}
            </button>
            {onOpenKemikalPage && (
              <button
                type="button"
                onClick={onOpenKemikalPage}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                Kemikal Page
              </button>
            )}
          </div>
        </div>

        {showOstVideo && (
          <div className="mt-4 pt-4 border-t border-white/15 space-y-2">
            <div className="flex items-center justify-between text-xs text-lime-200">
              <span>Kemikal — &ldquo;A Wah!&rdquo; / GTA 5 Still Slipping Los Santos Radio FM</span>
              <button
                type="button"
                onClick={() => setShowOstVideo(false)}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/10 hover:bg-white/20 text-white cursor-pointer"
              >
                <X className="w-3.5 h-3.5" /> Close
              </button>
            </div>
            <div className="aspect-video max-h-[300px] w-full rounded-xl overflow-hidden bg-black border border-lime-400/40">
              <iframe
                title="Kemikal A Wah GTA Online Still Slipping Los Santos Radio"
                src="https://www.youtube.com/embed/nfl0Q1RYwzE?autoplay=1&rel=0"
                className="w-full h-full"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}
      </div>

      {/* Main GTA Game Stage */}
      <div className="bg-[#071419] text-white rounded-2xl border border-amber-400/40 overflow-hidden shadow-xl">
        <div className="px-4 py-3 bg-[#0B2228] border-b border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
          <div className="flex items-center gap-3 flex-wrap">
            <span className="font-display text-sm font-extrabold text-amber-300">
              GTA: Vice-Island Run
            </span>
            <span>
              Cash: <strong className="text-emerald-300">${hud.cash.toLocaleString()}</strong>
            </span>
            <span className="flex items-center gap-0.5 text-amber-300" aria-label={`Wanted ${hud.stars} stars`}>
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${i < hud.stars ? 'fill-amber-400 text-amber-400' : 'text-white/20'}`}
                />
              ))}
            </span>
            <span>Nitro: <strong className="text-cyan-300">{hud.nitro}%</strong></span>
            <span>Best: <strong className="text-lime-300">${bestScore.toLocaleString()}</strong></span>
          </div>

          {gameState === 'PLAYING' && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-xs font-semibold cursor-pointer"
            >
              {paused ? 'Resume' : 'Pause'}
            </button>
          )}
        </div>

        <div className="relative bg-black flex justify-center">
          <canvas
            ref={canvasRef}
            width={720}
            height={420}
            className="w-full max-w-[720px] aspect-[720/420] block"
          />

          {gameState === 'TITLE_MENU' && (
            <div className="absolute inset-0 bg-[#051014]/90 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-lime-400/20 border border-lime-400/50 text-lime-300 text-xs font-bold">
                <Car className="w-4 h-4" />
                Open Boulevard Pursuit · Sound System: Kemikal — &ldquo;A Wah!&rdquo;
              </div>
              <h3 className="font-display text-2xl sm:text-4xl font-extrabold text-white">
                GTA: Kingston &amp; Vice Run
              </h3>
              <p className="text-xs sm:text-sm text-emerald-100/80 max-w-md">
                Steer with Arrow Keys or WASD, hold Space for Nitro Boost, grab Gold Cash &amp; Kemikal Vinyls, and evade 5-star Police Interceptors.
              </p>
              <button
                type="button"
                onClick={startGame}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-extrabold text-sm cursor-pointer shadow-lg"
              >
                <Play className="w-4 h-4" />
                Hit the Road
              </button>
            </div>
          )}

          {gameState === 'GAME_OVER' && (
            <div className="absolute inset-0 bg-[#1B070B]/90 backdrop-blur-xs flex flex-col items-center justify-center text-center p-6 space-y-4">
              <ShieldAlert className="w-10 h-10 text-rose-400" />
              <h3 className="font-display text-3xl font-extrabold text-rose-300">BUSTED / WRECKED!</h3>
              <p className="text-lg font-mono-num">
                Heist Cash: <strong className="text-amber-300">${hud.cash.toLocaleString()}</strong> ·{' '}
                Best: <strong className="text-emerald-300">${Math.max(bestScore, hud.cash).toLocaleString()}</strong>
              </p>
              <button
                type="button"
                onClick={startGame}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-extrabold text-sm cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Play Again
              </button>
            </div>
          )}
        </div>

        {/* Touch & On-Screen Controls */}
        <div className="p-3 bg-[#091D23] border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onMouseDown={() => (keysRef.current['arrowleft'] = true)}
              onMouseUp={() => (keysRef.current['arrowleft'] = false)}
              onMouseLeave={() => (keysRef.current['arrowleft'] = false)}
              onTouchStart={(e) => {
                e.preventDefault();
                keysRef.current['arrowleft'] = true;
              }}
              onTouchEnd={() => (keysRef.current['arrowleft'] = false)}
              className="px-4 py-2.5 rounded-xl bg-white/10 active:bg-amber-400 active:text-black font-bold text-xs cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4 inline mr-1" /> Left
            </button>
            <button
              type="button"
              onMouseDown={() => (keysRef.current['arrowright'] = true)}
              onMouseUp={() => (keysRef.current['arrowright'] = false)}
              onMouseLeave={() => (keysRef.current['arrowright'] = false)}
              onTouchStart={(e) => {
                e.preventDefault();
                keysRef.current['arrowright'] = true;
              }}
              onTouchEnd={() => (keysRef.current['arrowright'] = false)}
              className="px-4 py-2.5 rounded-xl bg-white/10 active:bg-amber-400 active:text-black font-bold text-xs cursor-pointer"
            >
              Right <ArrowRight className="w-4 h-4 inline ml-1" />
            </button>
          </div>
          <button
            type="button"
            onMouseDown={() => (keysRef.current[' '] = true)}
            onMouseUp={() => (keysRef.current[' '] = false)}
            onMouseLeave={() => (keysRef.current[' '] = false)}
            onTouchStart={(e) => {
              e.preventDefault();
              keysRef.current[' '] = true;
            }}
            onTouchEnd={() => (keysRef.current[' '] = false)}
            className="px-5 py-2.5 rounded-xl bg-cyan-400 hover:bg-cyan-300 text-[#021C22] font-extrabold text-xs cursor-pointer"
          >
            <Flame className="w-4 h-4 inline mr-1" /> NITRO BOOST (Space)
          </button>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
 * 6. NEON BRICK BREAKER (Canvas Arcade)
 * ============================================================================ */
function NeonBrickBreakerGame({
  bestScore,
  onNewBest,
  onGameEvent,
  sfx,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
  onGameEvent?: (gameId: string, eventType: 'start' | 'score', value?: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const [gameState, setGameState] = useState<GameState>('TITLE_MENU');
  const [score, setScore] = useState(0);
  const [lives, setLives] = useState(3);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const bestRef = useRef(bestScore);
  bestRef.current = bestScore;

  const gameRef = useRef({
    paddleX: 270,
    ballX: 320,
    ballY: 310,
    dx: 3.4,
    dy: -3.8,
    score: 0,
    lives: 3,
    bricks: [] as { x: number; y: number; w: number; h: number; alive: boolean; color: string }[],
  });

  const buildBricks = () => {
    const colors = ['#10B981', '#84CC16', '#F59E0B', '#06B6D4', '#EC4899'];
    const list: { x: number; y: number; w: number; h: number; alive: boolean; color: string }[] = [];
    for (let r = 0; r < 5; r++) {
      for (let c = 0; c < 8; c++) {
        list.push({
          x: 24 + c * 75,
          y: 34 + r * 24,
          w: 66,
          h: 16,
          alive: true,
          color: colors[r % colors.length],
        });
      }
    }
    return list;
  };

  const startGame = useCallback(() => {
    gameRef.current = {
      paddleX: 270,
      ballX: 320,
      ballY: 310,
      dx: 3.6,
      dy: -3.8,
      score: 0,
      lives: 3,
      bricks: buildBricks(),
    };
    setScore(0);
    setLives(3);
    setGameState('PLAYING');
    sfx.tap();
    onGameEvent?.('breakout', 'start', 0);
  }, [sfx, onGameEvent]);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;
    const keys: Record<string, boolean> = {};
    const onDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') e.preventDefault();
      keys[e.key.toLowerCase()] = true;
    };
    const onUp = (e: KeyboardEvent) => {
      keys[e.key.toLowerCase()] = false;
    };
    window.addEventListener('keydown', onDown);
    window.addEventListener('keyup', onUp);

    let animId = 0;
    const loop = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (!canvas || !ctx) {
        animId = requestAnimationFrame(loop);
        return;
      }
      const g = gameRef.current;
      if (keys['arrowleft'] || keys['a']) g.paddleX -= 7;
      if (keys['arrowright'] || keys['d']) g.paddleX += 7;
      g.paddleX = Math.max(0, Math.min(canvas.width - 104, g.paddleX));

      g.ballX += g.dx;
      g.ballY += g.dy;

      if (g.ballX < 8 || g.ballX > canvas.width - 8) g.dx *= -1;
      if (g.ballY < 8) g.dy *= -1;

      // Paddle bounce
      if (
        g.ballY >= canvas.height - 28 &&
        g.ballY <= canvas.height - 14 &&
        g.ballX >= g.paddleX &&
        g.ballX <= g.paddleX + 104 &&
        g.dy > 0
      ) {
        const hitOffset = (g.ballX - (g.paddleX + 52)) / 52;
        g.dx = hitOffset * 5.2;
        g.dy = -Math.abs(g.dy);
        sfx.hit(1);
      }

      // Brick collisions
      for (const b of g.bricks) {
        if (!b.alive) continue;
        if (g.ballX > b.x && g.ballX < b.x + b.w && g.ballY > b.y && g.ballY < b.y + b.h) {
          b.alive = false;
          g.dy *= -1;
          g.score += 25;
          setScore(g.score);
          sfx.score();
          break;
        }
      }

      // Wave clear respawn
      if (g.bricks.every((b) => !b.alive)) {
        g.bricks = buildBricks();
        g.dy = Math.sign(g.dy) * Math.min(6, Math.abs(g.dy) + 0.5);
        sfx.win();
      }

      // Bottom miss
      if (g.ballY > canvas.height + 10) {
        g.lives -= 1;
        setLives(g.lives);
        if (g.lives <= 0) {
          sfx.over();
          if (g.score > bestRef.current) onNewBest(g.score);
          onGameEvent?.('breakout', 'score', g.score);
          setGameState('GAME_OVER');
          return;
        }
        sfx.miss();
        g.ballX = g.paddleX + 52;
        g.ballY = canvas.height - 40;
        g.dy = -Math.abs(g.dy);
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#071A18';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      for (const b of g.bricks) {
        if (!b.alive) continue;
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.roundRect(b.x, b.y, b.w, b.h, 4);
        ctx.fill();
      }

      ctx.fillStyle = '#00F5D4';
      ctx.beginPath();
      ctx.roundRect(g.paddleX, canvas.height - 22, 104, 12, 6);
      ctx.fill();

      ctx.fillStyle = '#FBBF24';
      ctx.beginPath();
      ctx.arc(g.ballX, g.ballY, 8, 0, Math.PI * 2);
      ctx.fill();

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('keydown', onDown);
      window.removeEventListener('keyup', onUp);
    };
  }, [gameState, sfx, onNewBest, onGameEvent]);

  return (
    <div className="bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 overflow-hidden shadow-lg">
      <div className="px-4 py-3 bg-[#0B2523] border-b border-white/10 flex items-center justify-between text-xs font-mono-num">
        <span>Neon Brick Breaker</span>
        <div className="flex items-center gap-4">
          <span>Lives: <strong className="text-rose-300">{lives}</strong></span>
          <span>Score: <strong className="text-amber-300">{score}</strong></span>
          <span>Best: <strong className="text-emerald-300">{Math.max(bestScore, score)}</strong></span>
        </div>
      </div>

      <div className="relative flex justify-center bg-[#04110F]">
        <canvas
          ref={canvasRef}
          width={640}
          height={380}
          onMouseMove={(e) => {
            if (gameState !== 'PLAYING' || !canvasRef.current) return;
            const rect = canvasRef.current.getBoundingClientRect();
            const relX = ((e.clientX - rect.left) / rect.width) * 640;
            gameRef.current.paddleX = Math.max(0, Math.min(640 - 104, relX - 52));
          }}
          onTouchMove={(e) => {
            if (gameState !== 'PLAYING' || !canvasRef.current || !e.touches[0]) return;
            const rect = canvasRef.current.getBoundingClientRect();
            const relX = ((e.touches[0].clientX - rect.left) / rect.width) * 640;
            gameRef.current.paddleX = Math.max(0, Math.min(640 - 104, relX - 52));
          }}
          className="w-full max-w-[640px] aspect-[640/380] block touch-none"
        />

        {gameState === 'TITLE_MENU' && (
          <div className="absolute inset-0 bg-[#071A18]/90 flex flex-col items-center justify-center p-6 text-center space-y-4">
            <Layers className="w-10 h-10 text-emerald-300" />
            <h3 className="font-display text-2xl font-bold">Neon Brick Breaker</h3>
            <p className="text-xs text-emerald-100/80 max-w-sm">
              Move your paddle with Mouse, Touch, or Arrow Keys to clear endless neon brick waves.
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm cursor-pointer"
            >
              <Play className="w-4 h-4" /> Start Breaker
            </button>
          </div>
        )}

        {gameState === 'GAME_OVER' && (
          <div className="absolute inset-0 bg-[#1B070B]/90 flex flex-col items-center justify-center p-6 text-center space-y-4">
            <h3 className="font-display text-2xl font-extrabold text-amber-300">Wave Ended!</h3>
            <p className="text-sm font-mono-num">
              Final Score: <strong>{score}</strong> · Best: <strong>{Math.max(bestScore, score)}</strong>
            </p>
            <button
              type="button"
              onClick={startGame}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" /> Play Again
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ============================================================================
 * 7. DANCEHALL MEMORY MATCH (4x4 Flip Concentration)
 * ============================================================================ */
const MEMORY_TOKENS = [
  'A Wah!',
  'Kingston',
  'Vinyl',
  'Dubplate',
  'Vice GT',
  'Negril',
  'Sub-Bass',
  'Crown',
];

function DancehallMemoryGame({
  bestMoves,
  onNewBestMoves,
  onGameEvent,
  sfx,
}: {
  bestMoves: number;
  onNewBestMoves: (moves: number) => void;
  onGameEvent?: (gameId: string, eventType: 'start' | 'score', value?: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const makeDeck = () =>
    [...MEMORY_TOKENS, ...MEMORY_TOKENS]
      .sort(() => Math.random() - 0.5)
      .map((label, idx) => ({ id: idx, label, matched: false }));

  const [cards, setCards] = useState(makeDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const resetDeck = () => {
    setCards(makeDeck());
    setFlipped([]);
    setMoves(0);
    setWon(false);
    sfx.tap();
    onGameEvent?.('memory', 'start', 0);
  };

  const handleFlip = (index: number) => {
    if (won || flipped.length >= 2 || flipped.includes(index) || cards[index].matched) return;
    const nextFlipped = [...flipped, index];
    setFlipped(nextFlipped);
    sfx.tap();

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [a, b] = nextFlipped;
      if (cards[a].label === cards[b].label) {
        sfx.score();
        const updated = cards.map((c, idx) =>
          idx === a || idx === b ? { ...c, matched: true } : c,
        );
        setCards(updated);
        setFlipped([]);
        if (updated.every((c) => c.matched)) {
          sfx.win();
          setWon(true);
          if (bestMoves === 0 || nextMoves < bestMoves) {
            onNewBestMoves(nextMoves);
          }
          onGameEvent?.('memory', 'score', nextMoves);
        }
      } else {
        window.setTimeout(() => setFlipped([]), 620);
      }
    }
  };

  return (
    <div className="bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
        <span className="font-display text-base font-bold text-amber-300">Dancehall Memory Match</span>
        <div className="flex items-center gap-4">
          <span>Pairs: <strong className="text-emerald-300">{cards.filter((c) => c.matched).length / 2}/8</strong></span>
          <span>Moves: <strong>{moves}</strong></span>
          <span>Best: <strong className="text-amber-300">{bestMoves > 0 ? `${bestMoves} moves` : '—'}</strong></span>
          <button
            type="button"
            onClick={resetDeck}
            className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold cursor-pointer"
          >
            New Shuffle
          </button>
        </div>
      </div>

      {won && (
        <div className="p-3 rounded-xl bg-emerald-500/20 border border-emerald-400 text-xs sm:text-sm font-semibold text-emerald-200 flex items-center justify-between">
          <span>Set Cleared in {moves} moves!</span>
          <button
            type="button"
            onClick={resetDeck}
            className="px-3 py-1 rounded-lg bg-emerald-400 text-[#041C14] font-bold cursor-pointer"
          >
            Play Again
          </button>
        </div>
      )}

      <div className="grid grid-cols-4 gap-2.5 max-w-md mx-auto">
        {cards.map((card, i) => {
          const isOpen = flipped.includes(i) || card.matched;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(i)}
              className={`aspect-square rounded-xl border text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center p-2 text-center ${
                card.matched
                  ? 'bg-emerald-500/25 border-emerald-400 text-emerald-200'
                  : isOpen
                    ? 'bg-amber-400 text-[#1A0D02] border-amber-300'
                    : 'bg-[#0F312D] hover:bg-[#14443F] border-white/15 text-emerald-200/70'
              }`}
            >
              {isOpen ? card.label : '?'}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ============================================================================
 * 8. 2048 YARD MERGE (4x4 Tile Puzzle)
 * ============================================================================ */
function Pulse2048Game({
  bestScore,
  onNewBest,
  onGameEvent,
  sfx,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
  onGameEvent?: (gameId: string, eventType: 'start' | 'score', value?: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const spawnTile = (board: number[][]) => {
    const empty: [number, number][] = [];
    for (let r = 0; r < 4; r++) {
      for (let c = 0; c < 4; c++) {
        if (board[r][c] === 0) empty.push([r, c]);
      }
    }
    if (!empty.length) return board;
    const [rr, cc] = empty[Math.floor(Math.random() * empty.length)];
    const copy = board.map((row) => [...row]);
    copy[rr][cc] = Math.random() < 0.85 ? 2 : 4;
    return copy;
  };

  const initBoard = () => {
    let b = Array.from({ length: 4 }, () => [0, 0, 0, 0]);
    b = spawnTile(b);
    b = spawnTile(b);
    return b;
  };

  const [board, setBoard] = useState<number[][]>(initBoard);
  const [score, setScore] = useState(0);

  const reset = () => {
    setBoard(initBoard());
    setScore(0);
    sfx.tap();
    onGameEvent?.('pulse2048', 'start', 0);
  };

  const slideLine = (line: number[]) => {
    const nums = line.filter((n) => n !== 0);
    const out: number[] = [];
    let gained = 0;
    for (let i = 0; i < nums.length; i++) {
      if (i + 1 < nums.length && nums[i] === nums[i + 1]) {
        const merged = nums[i] * 2;
        out.push(merged);
        gained += merged;
        i += 1;
      } else {
        out.push(nums[i]);
      }
    }
    while (out.length < 4) out.push(0);
    return { out, gained };
  };

  const move = useCallback(
    (dir: 'left' | 'right' | 'up' | 'down') => {
      let moved = false;
      let totalGained = 0;
      const next = Array.from({ length: 4 }, () => [0, 0, 0, 0]);

      for (let i = 0; i < 4; i++) {
        const raw: number[] = [];
        for (let j = 0; j < 4; j++) {
          if (dir === 'left') raw.push(board[i][j]);
          if (dir === 'right') raw.push(board[i][3 - j]);
          if (dir === 'up') raw.push(board[j][i]);
          if (dir === 'down') raw.push(board[3 - j][i]);
        }
        const { out, gained } = slideLine(raw);
        totalGained += gained;
        for (let j = 0; j < 4; j++) {
          const val = out[j];
          if (dir === 'left') {
            next[i][j] = val;
            if (board[i][j] !== val) moved = true;
          } else if (dir === 'right') {
            next[i][3 - j] = val;
            if (board[i][3 - j] !== val) moved = true;
          } else if (dir === 'up') {
            next[j][i] = val;
            if (board[j][i] !== val) moved = true;
          } else {
            next[3 - j][i] = val;
            if (board[3 - j][i] !== val) moved = true;
          }
        }
      }

      if (!moved) return;
      const spawned = spawnTile(next);
      setBoard(spawned);
      const nextScore = score + totalGained;
      setScore(nextScore);
      if (totalGained > 0) sfx.score();
      else sfx.tap();
      if (nextScore > bestScore) {
        onNewBest(nextScore);
        onGameEvent?.('pulse2048', 'score', nextScore);
      }
    },
    [board, score, bestScore, onNewBest, onGameEvent, sfx],
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); move('left'); }
      if (e.key === 'ArrowRight') { e.preventDefault(); move('right'); }
      if (e.key === 'ArrowUp') { e.preventDefault(); move('up'); }
      if (e.key === 'ArrowDown') { e.preventDefault(); move('down'); }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move]);

  return (
    <div className="bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-5 sm:p-6 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
        <span className="font-display text-base font-bold text-amber-300">2048 Yard Merge</span>
        <div className="flex items-center gap-4">
          <span>Score: <strong className="text-emerald-300">{score}</strong></span>
          <span>Best: <strong className="text-amber-300">{Math.max(bestScore, score)}</strong></span>
          <button
            type="button"
            onClick={reset}
            className="px-3 py-1.5 rounded-lg bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold cursor-pointer"
          >
            New Board
          </button>
        </div>
      </div>

      <div className="max-w-xs mx-auto grid grid-cols-4 gap-2 bg-[#04110F] p-3 rounded-2xl border border-white/10">
        {board.flatMap((row, r) =>
          row.map((val, c) => (
            <div
              key={`${r}-${c}`}
              className={`aspect-square rounded-xl flex items-center justify-center font-mono-num font-extrabold text-base sm:text-lg border ${
                val === 0
                  ? 'bg-white/5 border-white/5 text-transparent'
                  : val >= 128
                    ? 'bg-amber-400 text-[#1A0D02] border-amber-300'
                    : val >= 16
                      ? 'bg-emerald-500 text-white border-emerald-300'
                      : 'bg-[#12423D] text-emerald-100 border-emerald-500/40'
              }`}
            >
              {val || 0}
            </div>
          )),
        )}
      </div>

      <div className="flex items-center justify-center gap-2">
        <button type="button" onClick={() => move('left')} className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer" aria-label="Left"><ArrowLeft className="w-4 h-4" /></button>
        <button type="button" onClick={() => move('up')} className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer" aria-label="Up"><ArrowUp className="w-4 h-4" /></button>
        <button type="button" onClick={() => move('down')} className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer" aria-label="Down"><ArrowDown className="w-4 h-4" /></button>
        <button type="button" onClick={() => move('right')} className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 cursor-pointer" aria-label="Right"><ArrowRight className="w-4 h-4" /></button>
      </div>
    </div>
  );
}

/* ============================================================================
 * 9. SOUNDCLASH REFLEX (3x3 Lightning DJ Pad Challenge)
 * ============================================================================ */
function SoundclashReflexGame({
  bestScore,
  onNewBest,
  onGameEvent,
  sfx,
}: {
  bestScore: number;
  onNewBest: (score: number) => void;
  onGameEvent?: (gameId: string, eventType: 'start' | 'score', value?: number) => void;
  sfx: ReturnType<typeof useArcadeSfx>;
}) {
  const [running, setRunning] = useState(false);
  const [timeLeft, setTimeLeft] = useState(30);
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);
  const [activePad, setActivePad] = useState(0);
  const bestRef = useRef(bestScore);
  bestRef.current = bestScore;

  const startRound = () => {
    setScore(0);
    setCombo(0);
    setTimeLeft(30);
    setActivePad(Math.floor(Math.random() * 9));
    setRunning(true);
    sfx.tap();
    onGameEvent?.('reflex', 'start', 0);
  };

  useEffect(() => {
    if (!running) return;
    const t = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          sfx.win();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(t);
  }, [running, sfx]);

  useEffect(() => {
    if (!running && timeLeft === 0 && score > 0) {
      if (score > bestRef.current) onNewBest(score);
      onGameEvent?.('reflex', 'score', score);
    }
  }, [running, timeLeft, score, onNewBest, onGameEvent]);

  const hitPad = (idx: number) => {
    if (!running) return;
    if (idx === activePad) {
      const nextCombo = combo + 1;
      const pts = 10 + Math.min(25, nextCombo * 2);
      setCombo(nextCombo);
      setScore((s) => s + pts);
      setActivePad((prev) => {
        let next = Math.floor(Math.random() * 9);
        if (next === prev) next = (prev + 1) % 9;
        return next;
      });
      sfx.hit(idx);
    } else {
      setCombo(0);
      sfx.miss();
    }
  };

  return (
    <div className="bg-[#071A18] text-white rounded-2xl border border-emerald-500/30 p-5 sm:p-6 space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono-num">
        <span className="font-display text-base font-bold text-amber-300">Soundclash Reflex</span>
        <div className="flex items-center gap-4">
          <span className="inline-flex items-center gap-1"><Timer className="w-3.5 h-3.5 text-cyan-300" /> {timeLeft}s</span>
          <span>Combo: <strong className="text-emerald-300">{combo}x</strong></span>
          <span>Score: <strong className="text-amber-300">{score}</strong></span>
          <span>Best: <strong>{Math.max(bestScore, score)}</strong></span>
        </div>
      </div>

      <div className="max-w-xs mx-auto grid grid-cols-3 gap-3">
        {Array.from({ length: 9 }).map((_, idx) => {
          const lit = running && activePad === idx;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => hitPad(idx)}
              className={`aspect-square rounded-2xl border font-extrabold text-sm transition-all cursor-pointer flex flex-col items-center justify-center gap-1 ${
                lit
                  ? 'bg-gradient-to-br from-lime-400 to-amber-400 text-[#071403] border-white scale-105 shadow-[0_0_24px_rgba(163,230,53,0.75)]'
                  : 'bg-[#0C2B27] hover:bg-[#123D37] border-white/15 text-emerald-200/70'
              }`}
            >
              <Zap className={`w-5 h-5 ${lit ? 'fill-[#071403]' : 'opacity-40'}`} />
              <span>PAD {idx + 1}</span>
            </button>
          );
        })}
      </div>

      {!running && (
        <div className="text-center">
          <button
            type="button"
            onClick={startRound}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] font-bold text-sm cursor-pointer"
          >
            <Play className="w-4 h-4" />
            {timeLeft === 0 ? 'Play 30s Again' : 'Start 30s Reflex'}
          </button>
        </div>
      )}
    </div>
  );
}

/* ============================================================================
 * MAIN ARCADE HUB
 * ============================================================================ */
export interface GamesArcadeHubProps {
  onBackToHome?: () => void;
  onPlayGtaSoundtrack?: () => void;
  isGtaTrackPlaying?: boolean;
  isGtaTrackLoading?: boolean;
  onOpenKemikalPage?: () => void;
  onGameEvent?: (gameId: string, eventType: 'start' | 'score', value?: number) => void;
}

export function GamesArcadeHub({
  onBackToHome,
  onPlayGtaSoundtrack,
  isGtaTrackPlaying = false,
  isGtaTrackLoading = false,
  onOpenKemikalPage,
  onGameEvent,
}: GamesArcadeHubProps) {
  const [selectedGame, setSelectedGame] = useState<GameId>('gta');
  const [soundOn, setSoundOn] = useState(true);
  const [scores, setScores] = useState<ArcadeScores>(() => loadScores());
  const sfx = useArcadeSfx(soundOn);

  const updateScore = useCallback((patch: Partial<ArcadeScores>) => {
    setScores((prev) => {
      const next = { ...prev, ...patch };
      saveScores(next);
      return next;
    });
  }, []);

  const games: Array<{
    id: GameId;
    title: string;
    subtitle: string;
    stat: string;
    badge?: string;
    icon: typeof Music2;
  }> = [
    {
      id: 'gta',
      title: 'GTA: Vice-Island Run',
      subtitle: 'Kemikal "A Wah!" GTA Soundtrack',
      stat: `Best $${scores.gta.toLocaleString()}`,
      badge: 'FEATURED OST',
      icon: Car,
    },
    {
      id: 'riddim',
      title: 'Riddim Rush',
      subtitle: '4-lane rhythm tapper',
      stat: `Best ${scores.riddim}`,
      icon: Music2,
    },
    {
      id: 'dominoes',
      title: 'Yard Dominoes',
      subtitle: 'Double-six table vs bot',
      stat: `${scores.dominoesWins} wins`,
      icon: LayoutGrid,
    },
    {
      id: 'snake',
      title: 'Sound Snake',
      subtitle: 'Classic vinyl canvas arcade',
      stat: `Best ${scores.snake}`,
      icon: Gamepad2,
    },
    {
      id: 'breakout',
      title: 'Neon Brick Breaker',
      subtitle: 'Canvas paddle & wave smash',
      stat: `Best ${scores.breakout}`,
      icon: Layers,
    },
    {
      id: 'memory',
      title: 'Dancehall Memory Match',
      subtitle: '4×4 concentration card flip',
      stat: scores.memoryBestMoves ? `Best ${scores.memoryBestMoves} moves` : '0/8 pairs',
      icon: Grid3X3,
    },
    {
      id: 'pulse2048',
      title: '2048 Yard Merge',
      subtitle: '4×4 sliding tile puzzle',
      stat: `Best ${scores.pulse2048}`,
      icon: Sparkles,
    },
    {
      id: 'reflex',
      title: 'Soundclash Reflex',
      subtitle: '30-sec DJ pad blitz',
      stat: `Best ${scores.reflex}`,
      icon: Zap,
    },
    {
      id: 'trivia',
      title: 'Culture Trivia',
      subtitle: '10-question island quiz',
      stat: `Best ${scores.trivia}`,
      icon: HelpCircle,
    },
  ];

  const totalBestPoints =
    scores.gta +
    scores.riddim +
    scores.snake +
    scores.breakout +
    scores.pulse2048 +
    scores.reflex +
    scores.trivia;

  return (
    <section className="space-y-6" aria-label="BezzlePulse Games Arcade">
      {/* Arcade Header */}
      <div className="panel-watermark bg-gradient-to-br from-[#071A18] via-[#0B2523] to-[#113B37] border border-white/10 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-amber-300">
            BezzlePulse Arcade · 9 Instant Browser Games · Featured Kemikal GTA OST
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            GTA &amp; Games Arcade
          </h1>
          <p className="text-sm text-emerald-100/80 max-w-2xl">
            Play Grand Theft Auto: Vice-Island Run with Kemikal&apos;s official GTA Online soundtrack (&ldquo;A Wah!&rdquo;) highlighted, plus 8 more instant browser games.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-num flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-300" />
            <span>Total Best: <strong className="text-amber-300">{totalBestPoints.toLocaleString()}</strong></span>
          </div>
          <button
            type="button"
            onClick={() => setSoundOn((s) => !s)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-emerald-300" /> : <VolumeX className="w-4 h-4 text-white/60" />}
            {soundOn ? 'SFX On' : 'SFX Off'}
          </button>
          {onBackToHome && (
            <button
              type="button"
              onClick={onBackToHome}
              className="px-3.5 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-bold cursor-pointer whitespace-nowrap"
            >
              Live Feeds
            </button>
          )}
        </div>
      </div>

      {/* Featured Action-Adventure In Development: DARK: Bloodline 777 (ARUENGO Originals) */}
      <div className="rounded-3xl border border-amber-400/40 bg-gradient-to-br from-[#070B12] via-[#0B1726] to-[#0B2523] p-5 sm:p-6 text-white shadow-xl grid grid-cols-1 lg:grid-cols-12 gap-5 items-center">
        <div className="lg:col-span-3 flex justify-center">
          <img
            src="/assets/aistudio/IMG-20261230-WA0020_c8a5fa32.jpg"
            alt="DARK: Bloodline 777 development build first look screenshot"
            referrerPolicy="no-referrer"
            className="h-56 w-auto rounded-2xl border border-sky-400/40 object-contain bg-[#060C16]"
          />
        </div>
        <div className="lg:col-span-9 space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs text-amber-300 font-semibold">
            <span>ARUENGO Originals · In Development</span>
            <span aria-hidden="true">·</span>
            <span>Orize’n Global</span>
            <span aria-hidden="true">·</span>
            <span>Kingston, Jamaica · Dec 30, 2026</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-extrabold text-white tracking-tight [text-wrap:balance]">
            DARK: Bloodline 777 — “Same blood, same purpose. 777.”
          </h2>
          <p className="text-sm text-slate-200 leading-relaxed max-w-3xl">
            Led by Rockcliffe Pinnock (<strong className="text-white">Trapaneur</strong> — The Opportunity Architect), <em>DARK — From Darkness Comes Light</em> brings Jamaican-inspired characters, dialogue, vehicle exploration, an in-game radio, and Mission 03 (<strong className="text-amber-300">Bloodline 777</strong>: <strong className="text-white">EFF</strong> meets brother <strong className="text-white">Ugly Head</strong> / Bishmeezy) into a browser action-adventure experience.
          </p>
          <div className="flex flex-wrap items-center gap-2.5 pt-1">
            {onBackToHome && (
              <button
                type="button"
                onClick={() => {
                  onBackToHome();
                  window.setTimeout(() => {
                    document.getElementById('dark-bloodline-777')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 120);
                }}
                className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#071426] text-xs font-extrabold cursor-pointer whitespace-nowrap transition-colors"
              >
                Watch ARUENGO 777 &amp; Full Release
              </button>
            )}
            <a
              href="https://orizenglobal.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold whitespace-nowrap transition-colors"
            >
              orizenglobal.com
            </a>
            <a
              href="https://trapaneur.com"
              target="_blank"
              rel="noopener noreferrer"
              className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold whitespace-nowrap transition-colors"
            >
              trapaneur.com
            </a>
            <a
              href="mailto:aru@orizenglobal.com?subject=DARK%3A%20Bloodline%20777%20Playtest%20Enquiry"
              className="px-4 py-2 rounded-xl bg-sky-400/20 hover:bg-sky-400/30 border border-sky-300/40 text-sky-100 text-xs font-semibold whitespace-nowrap transition-colors"
            >
              Playtest / Media: aru@orizenglobal.com
            </a>
          </div>
        </div>
      </div>

      {/* 3x3 Balanced Game Selector Grid (9 Playable Games) */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {games.map((g) => {
          const Icon = g.icon;
          const active = selectedGame === g.id;
          const isFeaturedGta = g.id === 'gta';
          return (
            <button
              key={g.id}
              type="button"
              onClick={() => {
                setSelectedGame(g.id);
                sfx.tap();
              }}
              className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex items-start justify-between gap-3 ${
                active
                  ? isFeaturedGta
                    ? 'bg-gradient-to-br from-[#0E2608] to-[#0B2523] border-lime-400 text-white shadow-[0_0_24px_rgba(163,230,53,0.28)]'
                    : 'bg-[#0B2523] border-amber-400 text-white shadow-md'
                  : isFeaturedGta
                    ? 'bg-lime-50 border-lime-500 text-[#0B2523] hover:border-lime-600'
                    : 'bg-white border-[#E3DAC9] text-[#0B2523] hover:border-[#0F766E]'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <div className="flex items-center gap-2 flex-wrap">
                  <p className="font-display text-base font-bold truncate">{g.title}</p>
                  {g.badge && (
                    <span className="px-2 py-0.5 rounded-md bg-lime-400 text-[#071403] text-[10px] font-black tracking-wider uppercase">
                      {g.badge}
                    </span>
                  )}
                </div>
                <p className={`text-xs truncate ${active ? 'text-emerald-200/85' : 'text-[#526562]'}`}>
                  {g.subtitle}
                </p>
                <p className={`text-xs font-mono-num pt-1 ${active ? 'text-amber-300' : 'text-[#0F766E]'}`}>
                  {g.stat}
                </p>
              </div>
              <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-lime-300' : 'text-[#0F766E]'}`} />
            </button>
          );
        })}
      </div>

      {/* Active Game Viewport */}
      {selectedGame === 'gta' && (
        <GtaIslandRunGame
          bestScore={scores.gta}
          onNewBest={(v) => updateScore({ gta: v })}
          onGameEvent={onGameEvent}
          sfx={sfx}
          onPlayGtaSoundtrack={onPlayGtaSoundtrack}
          isGtaTrackPlaying={isGtaTrackPlaying}
          isGtaTrackLoading={isGtaTrackLoading}
          onOpenKemikalPage={onOpenKemikalPage}
        />
      )}
      {selectedGame === 'riddim' && (
        <RiddimRushGame
          bestScore={scores.riddim}
          onNewBest={(v) => {
            updateScore({ riddim: v });
            onGameEvent?.('riddim', 'score', v);
          }}
          sfx={sfx}
        />
      )}
      {selectedGame === 'dominoes' && (
        <YardDominoesGame
          wins={scores.dominoesWins}
          onWin={() => {
            updateScore({ dominoesWins: scores.dominoesWins + 1 });
            onGameEvent?.('dominoes', 'score', scores.dominoesWins + 1);
          }}
          sfx={sfx}
        />
      )}
      {selectedGame === 'snake' && (
        <SoundSnakeGame
          bestScore={scores.snake}
          onNewBest={(v) => {
            updateScore({ snake: v });
            onGameEvent?.('snake', 'score', v);
          }}
          sfx={sfx}
        />
      )}
      {selectedGame === 'breakout' && (
        <NeonBrickBreakerGame
          bestScore={scores.breakout}
          onNewBest={(v) => updateScore({ breakout: v })}
          onGameEvent={onGameEvent}
          sfx={sfx}
        />
      )}
      {selectedGame === 'memory' && (
        <DancehallMemoryGame
          bestMoves={scores.memoryBestMoves}
          onNewBestMoves={(v) => updateScore({ memoryBestMoves: v })}
          onGameEvent={onGameEvent}
          sfx={sfx}
        />
      )}
      {selectedGame === 'pulse2048' && (
        <Pulse2048Game
          bestScore={scores.pulse2048}
          onNewBest={(v) => updateScore({ pulse2048: v })}
          onGameEvent={onGameEvent}
          sfx={sfx}
        />
      )}
      {selectedGame === 'reflex' && (
        <SoundclashReflexGame
          bestScore={scores.reflex}
          onNewBest={(v) => updateScore({ reflex: v })}
          onGameEvent={onGameEvent}
          sfx={sfx}
        />
      )}
      {selectedGame === 'trivia' && (
        <CultureTriviaGame
          bestScore={scores.trivia}
          onNewBest={(v) => {
            updateScore({ trivia: v });
            onGameEvent?.('trivia', 'score', v);
          }}
          sfx={sfx}
        />
      )}
    </section>
  );
}
