import React, { useEffect, useRef, useState } from 'react';
import { Calendar, CheckCircle2, HeartPulse, Pause, Play, RotateCcw } from 'lucide-react';

function playTone(freq: number, durationMs = 70, enabled = false) {
  if (!enabled || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0.05, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + durationMs / 1000);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + durationMs / 1000);
  } catch {
    // Ignore audio context restrictions
  }
}

function readStoredNumber(key: string): number | null {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const num = Number(raw);
    return Number.isFinite(num) ? num : null;
  } catch {
    return null;
  }
}

/* 1. Archery Game */
const ArcheryDemo: React.FC<{ soundEnabled?: boolean }> = ({ soundEnabled = false }) => {
  const [targetPos, setTargetPos] = useState({ x: 50, y: 50 });
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => readStoredNumber('vw-archery-best') ?? 0);
  const [arrows, setArrows] = useState(0);
  const [lastHit, setLastHit] = useState('Click the moving target to shoot');

  useEffect(() => {
    const id = window.setInterval(() => {
      setTargetPos({
        x: 20 + Math.random() * 60,
        y: 25 + Math.random() * 50,
      });
    }, 1150);
    return () => window.clearInterval(id);
  }, []);

  const handleShoot = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = ((e.clientX - rect.left) / rect.width) * 100;
    const clickY = ((e.clientY - rect.top) / rect.height) * 100;
    const dist = Math.hypot(clickX - targetPos.x, clickY - targetPos.y);

    setArrows((a) => a + 1);
    let gained = 0;
    if (dist <= 4.5) {
      gained = 100;
      setLastHit('Bullseye! +100 pts');
      playTone(880, 90, soundEnabled);
    } else if (dist <= 9) {
      gained = 50;
      setLastHit('Inner ring hit! +50 pts');
      playTone(640, 75, soundEnabled);
    } else if (dist <= 14) {
      gained = 20;
      setLastHit('Outer ring hit! +20 pts');
      playTone(480, 65, soundEnabled);
    } else {
      setLastHit('Missed target (+0 pts)');
      playTone(220, 60, soundEnabled);
    }

    if (gained > 0) {
      setScore((prev) => {
        const next = prev + gained;
        if (next > bestScore) {
          setBestScore(next);
          try {
            window.localStorage.setItem('vw-archery-best', String(next));
          } catch {
            // Ignore storage errors
          }
        }
        return next;
      });
    }
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="font-mono tabular-nums text-[#141418] dark:text-[#F4F3F0]">
          Score: <strong>{score}</strong> · Shots: <strong>{arrows}</strong> ·{' '}
          <span className="text-[#6D54D6] dark:text-[#B8A9FF]">Best: {bestScore}</span>
        </div>
        <div className="text-[#6D54D6] dark:text-[#B8A9FF] font-medium">{lastHit}</div>
        <button
          type="button"
          onClick={() => {
            setScore(0);
            setArrows(0);
            setLastHit('Reset complete');
          }}
          className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 text-xs hover:bg-black/5 dark:hover:bg-white/5"
        >
          Reset
        </button>
      </div>
      <div
        onClick={handleShoot}
        role="button"
        tabIndex={0}
        aria-label="Archery target range"
        className="relative h-56 rounded-xl border border-black/10 dark:border-white/12 bg-[#14141B] overflow-hidden cursor-crosshair select-none"
      >
        <div
          style={{ left: `${targetPos.x}%`, top: `${targetPos.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 transition-all duration-500 ease-out w-20 h-20 rounded-full bg-white flex items-center justify-center shadow-lg"
        >
          <div className="w-12 h-12 rounded-full bg-[#6D54D6] flex items-center justify-center">
            <div className="w-5 h-5 rounded-full bg-[#F4F3F0]" />
          </div>
        </div>
      </div>
    </div>
  );
};

/* 2. Tic-Tac-Toe */
const TicTacToeDemo: React.FC<{ soundEnabled?: boolean }> = ({ soundEnabled = false }) => {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [xNext, setXNext] = useState(true);
  const [tally, setTally] = useState<{ x: number; o: number; draws: number }>(() => {
    try {
      const raw = window.localStorage.getItem('vw-ttt-tally');
      if (raw) return JSON.parse(raw) as { x: number; o: number; draws: number };
    } catch {
      // Ignore storage error
    }
    return { x: 0, o: 0, draws: 0 };
  });

  const lines = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6],
  ];
  let winner: string | null = null;
  for (const [a, b, c] of lines) {
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      winner = board[a];
      break;
    }
  }
  const isDraw = !winner && board.every(Boolean);

  const handleCell = (i: number) => {
    if (board[i] || winner) return;
    const next = [...board];
    const mark = xNext ? 'X' : 'O';
    next[i] = mark;
    setBoard(next);
    setXNext(!xNext);
    playTone(xNext ? 520 : 420, 50, soundEnabled);

    let nextWinner: string | null = null;
    for (const [a, b, c] of lines) {
      if (next[a] && next[a] === next[b] && next[a] === next[c]) {
        nextWinner = next[a];
        break;
      }
    }
    const nextDraw = !nextWinner && next.every(Boolean);
    if (nextWinner || nextDraw) {
      playTone(nextWinner ? 760 : 340, 110, soundEnabled);
      setTally((prev) => {
        const updated = {
          x: prev.x + (nextWinner === 'X' ? 1 : 0),
          o: prev.o + (nextWinner === 'O' ? 1 : 0),
          draws: prev.draws + (nextDraw ? 1 : 0),
        };
        try {
          window.localStorage.setItem('vw-ttt-tally', JSON.stringify(updated));
        } catch {
          // Ignore storage error
        }
        return updated;
      });
    }
  };

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2 w-full max-w-xs text-xs">
        <span className="font-medium text-[#141418] dark:text-[#F4F3F0]">
          {winner
            ? `Winner: Player ${winner}`
            : isDraw
            ? 'Match Draw'
            : `Next Turn: ${xNext ? 'X' : 'O'}`}
        </span>
        <span className="font-mono tabular-nums text-[11px] text-[#6B6B7A] dark:text-[#9190A3]">
          X:{tally.x} · O:{tally.o} · D:{tally.draws}
        </span>
        <button
          type="button"
          onClick={() => {
            setBoard(Array(9).fill(null));
            setXNext(true);
          }}
          className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15 hover:bg-black/5 dark:hover:bg-white/5"
        >
          New Game
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 w-56">
        {board.map((cell, idx) => (
          <button
            key={idx}
            type="button"
            onClick={() => handleCell(idx)}
            className="h-16 rounded-xl border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] font-display font-bold text-2xl text-[#6D54D6] dark:text-[#B8A9FF] hover:border-[#6D54D6] transition-colors"
          >
            {cell}
          </button>
        ))}
      </div>
    </div>
  );
};

/* 3. Traffic Signaling System */
const TrafficSignalDemo: React.FC = () => {
  const [phase, setPhase] = useState<'red' | 'green' | 'yellow'>('red');
  const [secondsLeft, setSecondsLeft] = useState(5);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev > 1) return prev - 1;
        setPhase((current) => {
          if (current === 'red') return 'green';
          if (current === 'green') return 'yellow';
          return 'red';
        });
        return phase === 'green' ? 3 : 5;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [running, phase]);

  const selectPhase = (next: 'red' | 'yellow' | 'green') => {
    setPhase(next);
    setSecondsLeft(next === 'yellow' ? 3 : 5);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
      <div className="p-4 rounded-2xl bg-[#141418] border border-white/10 flex flex-col gap-3">
        <div
          className={`w-11 h-11 rounded-full border border-white/10 transition-opacity ${
            phase === 'red' ? 'bg-red-500 opacity-100' : 'bg-red-500/20 opacity-40'
          }`}
          aria-label="Red light"
        />
        <div
          className={`w-11 h-11 rounded-full border border-white/10 transition-opacity ${
            phase === 'yellow' ? 'bg-amber-400 opacity-100' : 'bg-amber-400/20 opacity-40'
          }`}
          aria-label="Yellow light"
        />
        <div
          className={`w-11 h-11 rounded-full border border-white/10 transition-opacity ${
            phase === 'green' ? 'bg-emerald-500 opacity-100' : 'bg-emerald-500/20 opacity-40'
          }`}
          aria-label="Green light"
        />
      </div>

      <div className="space-y-3 text-center sm:text-left">
        <div className="text-sm font-medium text-[#141418] dark:text-[#F4F3F0]">
          Active Phase: <span className="uppercase font-mono">{phase}</span> ({secondsLeft}s)
        </div>
        <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
          <button
            type="button"
            onClick={() => setRunning((r) => !r)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]"
          >
            {running ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
            <span>{running ? 'Pause' : 'Resume'}</span>
          </button>
          {(['red', 'yellow', 'green'] as const).map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => selectPhase(p)}
              className="px-3 py-1.5 text-xs font-medium rounded-lg border border-black/12 dark:border-white/14 capitalize"
            >
              {p}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

/* 4. Salary Calculator */
const SalaryCalculatorDemo: React.FC = () => {
  const [basic, setBasic] = useState(40000);
  const [hra, setHra] = useState(12000);
  const [allowances, setAllowances] = useState(5000);
  const [deductionRate, setDeductionRate] = useState(12);

  const gross = basic + hra + allowances;
  const deduction = Math.round((gross * deductionRate) / 100);
  const net = Math.max(0, gross - deduction);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
      <div className="space-y-2.5">
        <label className="block">
          <span className="text-[#52525E] dark:text-[#A4A3B3]">Basic Pay (INR)</span>
          <input
            type="number"
            min={0}
            value={basic}
            onChange={(e) => setBasic(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
          />
        </label>
        <label className="block">
          <span className="text-[#52525E] dark:text-[#A4A3B3]">HRA (INR)</span>
          <input
            type="number"
            min={0}
            value={hra}
            onChange={(e) => setHra(Math.max(0, Number(e.target.value) || 0))}
            className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
          />
        </label>
        <div className="grid grid-cols-2 gap-2">
          <label className="block">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">Allowances</span>
            <input
              type="number"
              min={0}
              value={allowances}
              onChange={(e) => setAllowances(Math.max(0, Number(e.target.value) || 0))}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
            />
          </label>
          <label className="block">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">Deduction %</span>
            <input
              type="number"
              min={0}
              max={50}
              value={deductionRate}
              onChange={(e) =>
                setDeductionRate(Math.min(50, Math.max(0, Number(e.target.value) || 0)))
              }
              className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
            />
          </label>
        </div>
      </div>

      <div className="p-4 rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] flex flex-col justify-between gap-2 tabular-nums">
        <div className="flex justify-between">
          <span className="text-[#52525E] dark:text-[#A4A3B3]">Monthly Gross</span>
          <span className="font-mono font-medium">₹{gross.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#52525E] dark:text-[#A4A3B3]">Deductions ({deductionRate}%)</span>
          <span className="font-mono text-red-500">-₹{deduction.toLocaleString()}</span>
        </div>
        <div className="pt-2 border-t border-black/8 dark:border-white/10 flex justify-between text-sm font-semibold">
          <span>Net Monthly</span>
          <span className="font-mono text-[#6D54D6] dark:text-[#B8A9FF]">
            ₹{net.toLocaleString()}
          </span>
        </div>
        <div className="flex justify-between text-[#6B6B7A] dark:text-[#9190A3]">
          <span>Annual Net</span>
          <span className="font-mono">₹{(net * 12).toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

/* 5. Image Matching Application */
const SYMBOLS = ['◆', '▲', '●', '★', '■', '✦'];
const ImageMatchingDemo: React.FC<{ soundEnabled?: boolean }> = ({ soundEnabled = false }) => {
  const createDeck = () =>
    [...SYMBOLS, ...SYMBOLS]
      .sort(() => Math.random() - 0.5)
      .map((symbol, id) => ({ id, symbol, matched: false }));

  const [cards, setCards] = useState(createDeck);
  const [flipped, setFlipped] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [bestMoves, setBestMoves] = useState<number | null>(() => readStoredNumber('vw-memory-best'));
  const [locked, setLocked] = useState(false);

  const handleFlip = (idx: number) => {
    if (locked || flipped.includes(idx) || cards[idx].matched) return;
    playTone(460, 45, soundEnabled);
    const nextFlipped = [...flipped, idx];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const nextMoves = moves + 1;
      setMoves(nextMoves);
      const [first, second] = nextFlipped;
      if (cards[first].symbol === cards[second].symbol) {
        playTone(720, 80, soundEnabled);
        const updatedCards = cards.map((c, i) =>
          i === first || i === second ? { ...c, matched: true } : c
        );
        setCards(updatedCards);
        setFlipped([]);

        if (updatedCards.every((c) => c.matched)) {
          if (bestMoves === null || nextMoves < bestMoves) {
            setBestMoves(nextMoves);
            try {
              window.localStorage.setItem('vw-memory-best', String(nextMoves));
            } catch {
              // Ignore storage error
            }
          }
        }
      } else {
        setLocked(true);
        window.setTimeout(() => {
          setFlipped([]);
          setLocked(false);
        }, 650);
      }
    }
  };

  const matchedCount = cards.filter((c) => c.matched).length / 2;

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <span className="font-mono tabular-nums">
          Pairs: {matchedCount}/{SYMBOLS.length} · Moves: {moves}
          {bestMoves !== null && (
            <span className="text-[#6D54D6] dark:text-[#B8A9FF]"> · Best: {bestMoves}</span>
          )}
        </span>
        <button
          type="button"
          onClick={() => {
            setCards(createDeck());
            setFlipped([]);
            setMoves(0);
            setLocked(false);
          }}
          className="px-2.5 py-1 rounded-lg border border-black/10 dark:border-white/15"
        >
          Shuffle
        </button>
      </div>
      <div className="grid grid-cols-4 gap-2 max-w-xs mx-auto">
        {cards.map((card, idx) => {
          const revealed = card.matched || flipped.includes(idx);
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleFlip(idx)}
              className={`h-12 rounded-xl border text-lg font-bold transition-colors ${
                revealed
                  ? 'border-[#6D54D6] dark:border-[#B8A9FF] bg-[#6D54D6]/12 dark:bg-[#B8A9FF]/15 text-[#6D54D6] dark:text-[#B8A9FF]'
                  : 'border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] text-transparent'
              }`}
            >
              {revealed ? card.symbol : '?'}
            </button>
          );
        })}
      </div>
    </div>
  );
};

/* 6. Lucky Wheel */
const WHEEL_ITEMS = ['React', 'Node.js', 'TypeScript', 'MongoDB', 'Tailwind', 'Gemini AI'];
const LuckyWheelDemo: React.FC<{ soundEnabled?: boolean }> = ({ soundEnabled = false }) => {
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState('Spin to select a stack topic');
  const [spinning, setSpinning] = useState(false);

  const spin = () => {
    if (spinning) return;
    setSpinning(true);
    playTone(540, 75, soundEnabled);
    const extra = 1080 + Math.floor(Math.random() * 360);
    const nextRot = rotation + extra;
    setRotation(nextRot);
    window.setTimeout(() => {
      const normalized = (360 - (nextRot % 360)) % 360;
      const idx = Math.floor(normalized / (360 / WHEEL_ITEMS.length)) % WHEEL_ITEMS.length;
      setResult(`Selected: ${WHEEL_ITEMS[idx]}`);
      setSpinning(false);
      playTone(820, 100, soundEnabled);
    }, 1800);
  };

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
      <div className="relative w-40 h-40">
        <div
          aria-hidden="true"
          className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 w-0 h-0 border-l-[7px] border-r-[7px] border-t-[12px] border-l-transparent border-r-transparent border-t-[#6D54D6] dark:border-t-[#B8A9FF]"
        />
        <svg
          viewBox="0 0 100 100"
          style={{
            transform: `rotate(${rotation}deg)`,
            transition: 'transform 1.8s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
          className="w-full h-full rounded-full border border-black/15 dark:border-white/15"
        >
          {WHEEL_ITEMS.map((label, i) => {
            const angle = (360 / WHEEL_ITEMS.length) * i;
            const fill = i % 2 === 0 ? '#6D54D6' : '#262633';
            const rad1 = ((angle - 90) * Math.PI) / 180;
            const rad2 = ((angle + 60 - 90) * Math.PI) / 180;
            const x1 = 50 + 50 * Math.cos(rad1);
            const y1 = 50 + 50 * Math.sin(rad1);
            const x2 = 50 + 50 * Math.cos(rad2);
            const y2 = 50 + 50 * Math.sin(rad2);
            return (
              <g key={label}>
                <path d={`M50,50 L${x1},${y1} A50,50 0 0,1 ${x2},${y2} Z`} fill={fill} />
              </g>
            );
          })}
          <circle cx="50" cy="50" r="10" fill="#F4F3F0" />
        </svg>
      </div>

      <div className="space-y-3 text-center sm:text-left">
        <div className="text-sm font-medium text-[#141418] dark:text-[#F4F3F0]">{result}</div>
        <button
          type="button"
          onClick={spin}
          disabled={spinning}
          className="px-4 py-2 text-xs font-semibold rounded-xl bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F] disabled:opacity-50"
        >
          {spinning ? 'Spinning...' : 'Spin Wheel'}
        </button>
      </div>
    </div>
  );
};

/* 7. Order Billing System */
const MENU_ITEMS = [
  { id: 'ui', name: 'UI Component Pack', price: 299 },
  { id: 'api', name: 'REST API Starter', price: 499 },
  { id: 'audit', name: 'Accessibility Check', price: 199 },
];
const OrderBillingDemo: React.FC = () => {
  const [qty, setQty] = useState<Record<string, number>>({ ui: 1, api: 0, audit: 1 });
  const subtotal = MENU_ITEMS.reduce((sum, item) => sum + item.price * (qty[item.id] || 0), 0);
  const tax = Math.round(subtotal * 0.18);
  const total = subtotal + tax;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
      <div className="space-y-2">
        {MENU_ITEMS.map((item) => (
          <div
            key={item.id}
            className="flex items-center justify-between p-2.5 rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922]"
          >
            <div>
              <div className="font-medium text-[#141418] dark:text-[#F4F3F0]">{item.name}</div>
              <div className="font-mono text-[#6B6B7A] dark:text-[#9190A3]">₹{item.price}</div>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <button
                type="button"
                onClick={() =>
                  setQty((q) => ({ ...q, [item.id]: Math.max(0, (q[item.id] || 0) - 1) }))
                }
                className="w-6 h-6 rounded border border-black/15 dark:border-white/15"
              >
                -
              </button>
              <span className="w-4 text-center font-mono">{qty[item.id] || 0}</span>
              <button
                type="button"
                onClick={() => setQty((q) => ({ ...q, [item.id]: (q[item.id] || 0) + 1 }))}
                className="w-6 h-6 rounded border border-black/15 dark:border-white/15"
              >
                +
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] space-y-2 tabular-nums">
        <div className="font-semibold text-sm mb-2">Invoice Summary</div>
        <div className="flex justify-between">
          <span className="text-[#52525E] dark:text-[#A4A3B3]">Subtotal</span>
          <span className="font-mono">₹{subtotal}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[#52525E] dark:text-[#A4A3B3]">GST (18%)</span>
          <span className="font-mono">₹{tax}</span>
        </div>
        <div className="pt-2 border-t border-black/8 dark:border-white/10 flex justify-between font-semibold text-sm">
          <span>Grand Total</span>
          <span className="font-mono text-[#6D54D6] dark:text-[#B8A9FF]">₹{total}</span>
        </div>
      </div>
    </div>
  );
};

/* 8. Countdown Timer */
const CountdownTimerDemo: React.FC = () => {
  const [seconds, setSeconds] = useState(60);
  const [active, setActive] = useState(false);
  const initialRef = useRef(60);

  useEffect(() => {
    if (!active || seconds <= 0) {
      if (seconds === 0) setActive(false);
      return;
    }
    const id = window.setInterval(() => setSeconds((s) => Math.max(0, s - 1)), 1000);
    return () => window.clearInterval(id);
  }, [active, seconds]);

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0');
  const secs = String(seconds % 60).padStart(2, '0');

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="font-mono text-4xl font-bold tabular-nums text-[#141418] dark:text-[#F4F3F0]">
        {mins}:{secs}
      </div>
      <div className="flex flex-wrap gap-2">
        {[30, 60, 180].map((preset) => (
          <button
            key={preset}
            type="button"
            onClick={() => {
              initialRef.current = preset;
              setSeconds(preset);
              setActive(false);
            }}
            className="px-3 py-1 text-xs rounded-lg border border-black/12 dark:border-white/14"
          >
            {preset}s
          </button>
        ))}
        <button
          type="button"
          onClick={() => setActive((a) => !a)}
          className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-medium rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]"
        >
          {active ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          <span>{active ? 'Pause' : 'Start'}</span>
        </button>
        <button
          type="button"
          onClick={() => {
            setActive(false);
            setSeconds(initialRef.current);
          }}
          className="inline-flex items-center gap-1 px-3 py-1 text-xs rounded-lg border border-black/12 dark:border-white/14"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>
    </div>
  );
};

/* 9. Purified Water Ordering System */
const WaterOrderingDemo: React.FC = () => {
  const [size, setSize] = useState<'20L Jar' | '10L Dispenser' | '1L Pack (12)'>('20L Jar');
  const [count, setCount] = useState(2);
  const [slot, setSlot] = useState('Morning (8 AM – 11 AM)');
  const [booked, setBooked] = useState(false);

  const unitPrice = size === '20L Jar' ? 40 : size === '10L Dispenser' ? 25 : 180;

  return (
    <div className="space-y-3 text-xs">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {(['20L Jar', '10L Dispenser', '1L Pack (12)'] as const).map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => {
              setSize(option);
              setBooked(false);
            }}
            className={`p-2.5 rounded-xl border text-left transition-colors ${
              size === option
                ? 'border-[#6D54D6] dark:border-[#B8A9FF] bg-[#6D54D6]/10 dark:bg-[#B8A9FF]/12 font-medium'
                : 'border-black/10 dark:border-white/12 bg-white dark:bg-[#191922]'
            }`}
          >
            {option}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <div className="flex items-center gap-2">
          <span>Quantity:</span>
          <button
            type="button"
            onClick={() => {
              setCount((c) => Math.max(1, c - 1));
              setBooked(false);
            }}
            className="w-6 h-6 rounded border border-black/15 dark:border-white/15"
          >
            -
          </button>
          <span className="font-mono tabular-nums">{count}</span>
          <button
            type="button"
            onClick={() => {
              setCount((c) => c + 1);
              setBooked(false);
            }}
            className="w-6 h-6 rounded border border-black/15 dark:border-white/15"
          >
            +
          </button>
        </div>

        <select
          value={slot}
          onChange={(e) => {
            setSlot(e.target.value);
            setBooked(false);
          }}
          aria-label="Delivery slot"
          className="px-2.5 py-1.5 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922]"
        >
          <option>Morning (8 AM – 11 AM)</option>
          <option>Afternoon (12 PM – 4 PM)</option>
          <option>Evening (5 PM – 8 PM)</option>
        </select>

        <button
          type="button"
          onClick={() => setBooked(true)}
          className="px-3.5 py-1.5 rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F] font-medium"
        >
          Book ₹{unitPrice * count}
        </button>
      </div>

      {booked && (
        <div className="p-2.5 rounded-lg bg-[#6D54D6]/10 dark:bg-[#B8A9FF]/12 text-[#6D54D6] dark:text-[#B8A9FF] font-medium">
          Order queued: {count} × {size} scheduled for {slot} (Total ₹{unitPrice * count}).
        </div>
      )}
    </div>
  );
};

/* Featured Project Live Previews */
export const PulseCheckMiniPreview: React.FC = () => {
  const [weight, setWeight] = useState(58);
  const [heightCm, setHeightCm] = useState(165);
  const [systolic, setSystolic] = useState(118);
  const [diastolic, setDiastolic] = useState(76);

  const heightM = Math.max(1, heightCm) / 100;
  const bmi = Number((weight / (heightM * heightM)).toFixed(1));
  const bmiStatus =
    bmi < 18.5 ? 'Underweight' : bmi < 25 ? 'Healthy range' : bmi < 30 ? 'Overweight' : 'Obese';

  const bpStatus =
    systolic < 120 && diastolic < 80
      ? 'Normal BP'
      : systolic < 130 && diastolic < 80
      ? 'Elevated'
      : 'Check with doctor';

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
      <div className="space-y-3">
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">Weight (kg)</span>
            <input
              type="number"
              min={25}
              max={200}
              value={weight}
              onChange={(e) => setWeight(Math.max(25, Number(e.target.value) || 25))}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
            />
          </label>
          <label className="block">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">Height (cm)</span>
            <input
              type="number"
              min={100}
              max={230}
              value={heightCm}
              onChange={(e) => setHeightCm(Math.max(100, Number(e.target.value) || 100))}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
            />
          </label>
        </div>
        <div className="grid grid-cols-2 gap-2.5">
          <label className="block">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">Systolic (mmHg)</span>
            <input
              type="number"
              min={70}
              max={220}
              value={systolic}
              onChange={(e) => setSystolic(Math.max(70, Number(e.target.value) || 70))}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
            />
          </label>
          <label className="block">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">Diastolic (mmHg)</span>
            <input
              type="number"
              min={40}
              max={140}
              value={diastolic}
              onChange={(e) => setDiastolic(Math.max(40, Number(e.target.value) || 40))}
              className="mt-1 w-full px-3 py-2 rounded-lg border border-black/12 dark:border-white/14 bg-white dark:bg-[#191922] tabular-nums"
            />
          </label>
        </div>
      </div>

      <div className="p-4 rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] flex flex-col justify-between gap-3">
        <div className="flex items-center gap-2 text-[#6D54D6] dark:text-[#B8A9FF] font-semibold">
          <HeartPulse className="w-4 h-4" />
          <span>Live Vitals Summary</span>
        </div>
        <div className="space-y-2 tabular-nums">
          <div className="flex items-center justify-between">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">BMI Score</span>
            <span className="font-mono font-semibold text-sm">
              {bmi} · <span className="text-[#6D54D6] dark:text-[#B8A9FF]">{bmiStatus}</span>
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-[#52525E] dark:text-[#A4A3B3]">Blood Pressure</span>
            <span className="font-mono font-semibold text-sm">
              {systolic}/{diastolic} ·{' '}
              <span className="text-emerald-600 dark:text-emerald-400">{bpStatus}</span>
            </span>
          </div>
        </div>
        <p className="text-[11px] text-[#6B6B7A] dark:text-[#9190A3]">
          Interactive preview showing how PulseCheck formats ranges cleanly.
        </p>
      </div>
    </div>
  );
};

export const EliteCareMiniPreview: React.FC = () => {
  const [role, setRole] = useState<'Patient' | 'Doctor'>('Patient');
  const [slot, setSlot] = useState('10:30 AM');
  const [confirmed, setConfirmed] = useState(false);

  return (
    <div className="space-y-3 text-xs">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex p-0.5 rounded-lg border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922]">
          {(['Patient', 'Doctor'] as const).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => {
                setRole(r);
                setConfirmed(false);
              }}
              className={`px-3 py-1 rounded-md font-medium transition-colors ${
                role === r
                  ? 'bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F]'
                  : 'text-[#52525E] dark:text-[#A4A3B3]'
              }`}
            >
              {r} View
            </button>
          ))}
        </div>
        <span className="text-[11px] text-[#6B6B7A] dark:text-[#9190A3]">
          Sample role-based UI preview
        </span>
      </div>

      {role === 'Patient' ? (
        <div className="p-4 rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] space-y-3">
          <div className="font-medium text-[#141418] dark:text-[#F4F3F0] flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#6D54D6] dark:text-[#B8A9FF]" />
            <span>Quick Appointment Slot</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {['10:30 AM', '12:00 PM', '04:15 PM', '06:00 PM'].map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => {
                  setSlot(s);
                  setConfirmed(false);
                }}
                className={`px-3 py-1.5 rounded-lg border transition-colors ${
                  slot === s
                    ? 'border-[#6D54D6] dark:border-[#B8A9FF] bg-[#6D54D6]/10 dark:bg-[#B8A9FF]/12 font-medium'
                    : 'border-black/10 dark:border-white/12'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex items-center justify-between gap-2 pt-1">
            <button
              type="button"
              onClick={() => setConfirmed(true)}
              className="px-3.5 py-1.5 rounded-lg bg-[#6D54D6] text-white dark:bg-[#B8A9FF] dark:text-[#0B0B0F] font-medium"
            >
              Preview Booking
            </button>
            {confirmed && (
              <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400 font-medium">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Slot {slot} queued</span>
              </span>
            )}
          </div>
        </div>
      ) : (
        <div className="p-4 rounded-xl border border-black/10 dark:border-white/12 bg-white dark:bg-[#191922] space-y-2">
          <div className="font-medium text-[#141418] dark:text-[#F4F3F0]">
            Clinician Queue Preview
          </div>
          <div className="flex justify-between py-1.5 border-b border-black/6 dark:border-white/8">
            <span>Selected Slot: {slot}</span>
            <span className="text-[#6D54D6] dark:text-[#B8A9FF] font-mono">Lab Report Ready</span>
          </div>
          <p className="text-[11px] text-[#6B6B7A] dark:text-[#9190A3]">
            Doctors review scheduled slots, uploaded lab summaries, and urgent flags in one view.
          </p>
        </div>
      )}
    </div>
  );
};

export const InteractiveMiniDemo: React.FC<{
  demoId: NonNullable<import('../config/portfolioConfig').ProjectItem['interactiveDemoId']>;
  soundEnabled?: boolean;
}> = ({ demoId, soundEnabled = false }) => {
  switch (demoId) {
    case 'archery':
      return <ArcheryDemo soundEnabled={soundEnabled} />;
    case 'tic-tac-toe':
      return <TicTacToeDemo soundEnabled={soundEnabled} />;
    case 'traffic-signal':
      return <TrafficSignalDemo />;
    case 'salary-calculator':
      return <SalaryCalculatorDemo />;
    case 'image-matching':
      return <ImageMatchingDemo soundEnabled={soundEnabled} />;
    case 'lucky-wheel':
      return <LuckyWheelDemo soundEnabled={soundEnabled} />;
    case 'order-billing':
      return <OrderBillingDemo />;
    case 'countdown-timer':
      return <CountdownTimerDemo />;
    case 'water-ordering':
      return <WaterOrderingDemo />;
  }
};
