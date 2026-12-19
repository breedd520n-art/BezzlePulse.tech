import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Award,
  Gamepad2,
  HelpCircle,
  LayoutGrid,
  Music2,
  Pause,
  Play,
  RotateCcw,
  Trophy,
  Volume2,
  VolumeX,
} from 'lucide-react';

type GameId = 'riddim' | 'dominoes' | 'snake' | 'trivia';
type GameState = 'TITLE_MENU' | 'PLAYING' | 'GAME_OVER';

interface ArcadeScores {
  riddim: number;
  dominoesWins: number;
  snake: number;
  trivia: number;
}

const STORAGE_KEY = 'bezzlepulse_arcade_scores_v1';

function loadScores(): ArcadeScores {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { riddim: 0, dominoesWins: 0, snake: 0, trivia: 0 };
    const parsed = JSON.parse(raw) as Partial<ArcadeScores>;
    return {
      riddim: Number(parsed.riddim) || 0,
      dominoesWins: Number(parsed.dominoesWins) || 0,
      snake: Number(parsed.snake) || 0,
      trivia: Number(parsed.trivia) || 0,
    };
  } catch {
    return { riddim: 0, dominoesWins: 0, snake: 0, trivia: 0 };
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
    q: 'Who is the artist & entrepreneur leading the Orize’n Global entertainment ecosystem?',
    options: ['Trapaneur', 'RajahWild', 'Govana', 'Intence'],
    answer: 0,
    note: 'Rockcliffe Garth Pinnock (Trapaneur) leads Orize’n Global and OG Radio.',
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
 * MAIN ARCADE HUB
 * ============================================================================ */
export function GamesArcadeHub({ onBackToHome }: { onBackToHome?: () => void }) {
  const [selectedGame, setSelectedGame] = useState<GameId>('riddim');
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
    icon: typeof Music2;
  }> = [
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
      id: 'trivia',
      title: 'Culture Trivia',
      subtitle: '10-question island quiz',
      stat: `Best ${scores.trivia}`,
      icon: HelpCircle,
    },
  ];

  return (
    <section className="space-y-6" aria-label="BezzlePulse Games Arcade">
      {/* Arcade Header */}
      <div className="panel-watermark bg-gradient-to-br from-[#071A18] via-[#0B2523] to-[#113B37] border border-white/10 rounded-3xl p-6 sm:p-8 text-white shadow-xl flex flex-col md:flex-row md:items-center justify-between gap-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold text-amber-300">BezzlePulse Arcade · Instant Browser Play</p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">Games Arcade</h1>
          <p className="text-sm text-emerald-100/80 max-w-xl">
            Four playable island &amp; sound-system games with local high-score tracking and optional arcade sound effects.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <div className="px-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-xs font-mono-num flex items-center gap-2">
            <Trophy className="w-4 h-4 text-amber-300" />
            <span>Total Best: <strong className="text-amber-300">{scores.riddim + scores.snake + scores.trivia}</strong></span>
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

      {/* Game Selector Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {games.map((g) => {
          const Icon = g.icon;
          const active = selectedGame === g.id;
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
                  ? 'bg-[#0B2523] border-amber-400 text-white shadow-md'
                  : 'bg-white border-[#E3DAC9] text-[#0B2523] hover:border-[#0F766E]'
              }`}
            >
              <div className="space-y-1 min-w-0">
                <p className="font-display text-base font-bold truncate">{g.title}</p>
                <p className={`text-xs truncate ${active ? 'text-emerald-200/80' : 'text-[#526562]'}`}>
                  {g.subtitle}
                </p>
                <p className={`text-xs font-mono-num pt-1 ${active ? 'text-amber-300' : 'text-[#0F766E]'}`}>
                  {g.stat}
                </p>
              </div>
              <Icon className={`w-5 h-5 shrink-0 ${active ? 'text-amber-300' : 'text-[#0F766E]'}`} />
            </button>
          );
        })}
      </div>

      {/* Active Game Viewport */}
      {selectedGame === 'riddim' && (
        <RiddimRushGame
          bestScore={scores.riddim}
          onNewBest={(v) => updateScore({ riddim: v })}
          sfx={sfx}
        />
      )}
      {selectedGame === 'dominoes' && (
        <YardDominoesGame
          wins={scores.dominoesWins}
          onWin={() => updateScore({ dominoesWins: scores.dominoesWins + 1 })}
          sfx={sfx}
        />
      )}
      {selectedGame === 'snake' && (
        <SoundSnakeGame
          bestScore={scores.snake}
          onNewBest={(v) => updateScore({ snake: v })}
          sfx={sfx}
        />
      )}
      {selectedGame === 'trivia' && (
        <CultureTriviaGame
          bestScore={scores.trivia}
          onNewBest={(v) => updateScore({ trivia: v })}
          sfx={sfx}
        />
      )}
    </section>
  );
}
