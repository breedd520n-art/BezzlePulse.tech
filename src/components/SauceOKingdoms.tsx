import { useEffect, useState } from 'react';
import { applyTheme } from '../sauce-o';

interface SauceOKingdomsProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

const SKIN_COLORS = [
  'red',
  'gold',
  'green',
  '#00cfff',
  'purple',
  'orange',
  'pink',
  'lime',
  'blue',
  'white',
  'black',
  'brown',
  'cyan',
  'magenta',
  'yellow',
  'teal',
  'navy',
  'maroon',
  'olive',
  'coral',
  'violet',
  'turquoise',
  'crimson',
  'silver',
];

const TOTAL_PAGES = 10;

function formatMoney(n: number): string {
  return `$${n.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
}

export function SauceOLogo({ compact = false }: { compact?: boolean }) {
  return (
    <div
      className={`inline-flex items-start justify-center select-none font-black tracking-tight leading-none ${
        compact ? 'text-2xl sm:text-3xl' : 'text-[40px] sm:text-[54px]'
      }`}
      aria-label="SAUCE.O"
    >
      {/* SAUCE with thick red line underneath */}
      <span className="relative inline-block text-white pb-2 sm:pb-2.5 drop-shadow-[0_4px_0_#dc2626]">
        SAUCE
        <span
          aria-hidden="true"
          className="absolute left-0 right-0 bottom-0 h-[5px] sm:h-[7px] rounded-full bg-gradient-to-r from-[#dc2626] via-[#ff1f1f] to-[#b91c1c] shadow-[0_2px_12px_rgba(239,68,68,0.85)]"
        />
      </span>

      {/* Red dot + dripping red O */}
      <span className="relative inline-flex flex-col items-center ml-0.5">
        <span className="inline-flex items-baseline leading-none text-[#ff1f1f] drop-shadow-[0_4px_0_#7f1d1d]">
          <span className="text-[0.65em] mr-[1px]">.</span>
          <span className="relative inline-block">O</span>
        </span>
        {/* Dripping sauce SVG right below the red O */}
        <svg
          viewBox="0 0 64 38"
          className={
            compact
              ? 'w-7 h-5 -mt-1.5 ml-1.5 overflow-visible'
              : 'w-12 h-8 sm:w-14 sm:h-9 -mt-2 ml-2.5 overflow-visible'
          }
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="sauceRedDripGrad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#ff2e2e" />
              <stop offset="55%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
          </defs>
          {/* Main pool rim under O */}
          <path
            d="M4,4 C14,0 50,0 60,4 C60,8 50,10 47,16 C45,20 45,28 40,28 C35,28 35,17 31,14 C27,11 25,19 24,29 C23,35 19,38 15,35 C11,32 13,22 10,15 C7,9 4,8 4,4 Z"
            fill="url(#sauceRedDripGrad)"
            className="sauce-drip-drop"
          />
          {/* Small falling drop */}
          <ellipse
            cx="40"
            cy="34"
            rx="3.2"
            ry="4"
            fill="#ff2e2e"
            className="sauce-drip-drop-delay"
          />
          {/* Gloss highlight */}
          <path
            d="M17,18 C16.5,23 16,27 17.5,30"
            stroke="rgba(255,255,255,0.45)"
            strokeWidth="2"
            strokeLinecap="round"
            fill="none"
          />
          <circle cx="38.5" cy="18" r="1.4" fill="rgba(255,255,255,0.5)" />
        </svg>
      </span>
    </div>
  );
}

export function SauceOKingdoms({ onToast }: SauceOKingdomsProps) {
  const [page, setPage] = useState<number>(0);
  const [selectedSkin, setSelectedSkin] = useState<string>(() => {
    try {
      return localStorage.getItem('sauceSkin') || 'red';
    } catch {
      return 'red';
    }
  });
  const [metaMsg, setMetaMsg] = useState<string>('Active inna di world movement');
  const [metaActive, setMetaActive] = useState<boolean>(false);
  const [joinMsg, setJoinMsg] = useState<string>('Slot open fi worldwide players');
  const [payMethod, setPayMethod] = useState<string>('Card Payment Slot');
  const [amountInput, setAmountInput] = useState<string>(() => {
    try {
      return localStorage.getItem('sauceAmount') || '100';
    } catch {
      return '100';
    }
  });
  const [rateInput, setRateInput] = useState<string>('5');
  const [balance, setBalance] = useState<number>(12888);
  const [payMsg, setPayMsg] = useState<string>('Payment flow ready fi integrate');
  const [traffic, setTraffic] = useState<string>('Social Media Traffic');
  const [poolStats, setPoolStats] = useState({
    creator: 0,
    pool: 0,
    people: 0,
    interest: 0,
  });
  const [poolMsg, setPoolMsg] = useState<string>('Everything installed, automatic');
  const [shieldMsg, setShieldMsg] = useState<string>(
    '🛡️ Shield ON: no right-click, no copy, no decode shortcut',
  );

  useEffect(() => {
    try {
      const saved = localStorage.getItem('sauceSkin');
      if (saved) setSelectedSkin(saved);
    } catch {
      // ignore storage errors
    }
  }, []);

  const go = (nextPage: number) => {
    setPage((nextPage + TOTAL_PAGES) % TOTAL_PAGES);
  };

  const handleSelectSkin = (color: string) => {
    setSelectedSkin(color);
    try {
      localStorage.setItem('sauceSkin', color);
    } catch {
      // ignore storage errors
    }
    onToast(`👑 SAUCE.O Skin: ${color.toUpperCase()}`, 'success');
  };

  const handleMetaAction = (label: string) => {
    setMetaMsg(label);
    setMetaActive(true);
    window.setTimeout(() => setMetaActive(false), 260);
  };

  const handleJoin = () => {
    setJoinMsg('✅ ACCESS GRANTED, YUH INNA DI GAME');
    onToast('ACCESS GRANTED — Yuh inna di SAUCE.O Kingdom!', 'success');
  };

  const handlePay = () => {
    const a = Number(amountInput) || 0;
    const r = Number(rateInput) || 0;
    const interest = a * (r / 100);
    setBalance((prev) => prev + a + interest);
    try {
      localStorage.setItem('sauceAmount', String(a));
      localStorage.setItem('sauceInterest', String(interest));
    } catch {
      // ignore storage errors
    }
    setPayMsg(
      `✅ ${payMethod}: ${formatMoney(a)} + interest ${formatMoney(interest)} run to pool`,
    );
  };

  const handleCollect = () => {
    setPayMsg(`🏦 COLLECT: ${formatMoney(balance)} ready fi payout slot`);
  };

  const handleRunPool = () => {
    let a = Number(amountInput) || 100;
    let savedInterest = a * ((Number(rateInput) || 5) / 100);
    try {
      const storedAmount = localStorage.getItem('sauceAmount');
      const storedInterest = localStorage.getItem('sauceInterest');
      if (storedAmount !== null) a = Number(storedAmount) || a;
      if (storedInterest !== null) savedInterest = Number(storedInterest) || savedInterest;
    } catch {
      // ignore storage errors
    }
    const total = a + savedInterest;
    setPoolStats({
      creator: total * 0.5,
      pool: total * 0.3,
      people: total * 0.2,
      interest: savedInterest,
    });
    setPoolMsg(`✅ ${traffic} → money run to pool, yuh touch nothing`);
  };

  const handleShareGame = () => {
    const txt = '🔥 SAUCE.O KINGDOMS OF JAMAICA IS LIVE! Choose yuh skin an play now 👑🇯🇲';
    const url = typeof window !== 'undefined' ? window.location.href : 'https://bezzlepulse.tech/';
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      navigator
        .share({ title: 'SAUCE.O Kingdoms', text: txt, url })
        .catch(() => {
          setShieldMsg('✅ Advertise text ready fi post pon social');
        });
    } else if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(`${txt} ${url}`).then(
        () => {
          setShieldMsg('✅ Advertise text copy, ready fi post pon social');
          onToast('Copied SAUCE.O Kingdoms share text!', 'success');
        },
        () => {
          setShieldMsg('✅ Advertise text ready fi post pon social');
        },
      );
    } else {
      setShieldMsg('✅ Advertise text ready fi post pon social');
    }
  };

  const handleApplySkinGlobal = () => {
    const isLight = ['white', 'yellow', 'silver', 'lime', 'cyan', '#00cfff'].includes(
      selectedSkin.toLowerCase(),
    );
    applyTheme(
      {
        id: `sauce-skin-${selectedSkin.replace('#', '')}`,
        name: `SAUCE.O ${selectedSkin.toUpperCase()} Skin`,
        main: selectedSkin,
        dark: isLight ? '#111111' : '#090909',
        accent: '#ff1f1f',
        description: `Applied directly from SAUCE.O Kingdoms (${selectedSkin}).`,
      },
      true,
    );
    onToast(`Applied ${selectedSkin.toUpperCase()} skin to BezzlePulse!`, 'success');
  };

  const pageNumLabel = `${page + 1 < 10 ? '0' : ''}${page + 1} / ${TOTAL_PAGES}`;

  return (
    <section
      id="sauce-o-kingdoms-feed"
      aria-label="SAUCE.O Kingdoms of Jamaica"
      className="relative rounded-3xl overflow-hidden border-2 border-red-600 shadow-[0_24px_70px_-20px_rgba(220,38,38,0.55)] text-white text-center transition-colors duration-300"
      style={{
        backgroundColor: selectedSkin,
      }}
    >
      {/* Subtle dark readability scrim so any of the 24 skins looks crisp */}
      <div className="relative bg-black/45 px-4 sm:px-6 pt-6 pb-7 space-y-5">
        {/* Top Feed Badge */}
        <div className="flex flex-wrap items-center justify-center gap-2 text-[11px] font-black uppercase tracking-[0.16em]">
          <span className="px-3 py-1 rounded-full bg-red-600 text-white shadow-sm">
            📌 Featured in Feed
          </span>
          <span className="px-3 py-1 rounded-full bg-black/75 border border-red-500/70 text-white/95">
            🛡️ Shield ON · Original Game
          </span>
        </div>

        {/* Dripping Red O Logo with Red Line Under SAUCE */}
        <div className="flex flex-col items-center gap-1">
          <SauceOLogo />
          <p className="text-xs sm:text-sm font-black uppercase tracking-[0.2em] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
            Kingdoms of Jamaica
          </p>
        </div>

        {/* Active Page Card */}
        <div className="mx-auto max-w-[560px] bg-[#141414]/94 border-2 border-red-600 rounded-[20px] p-5 sm:p-6 shadow-[0_12px_40px_rgba(0,0,0,0.65)] space-y-4">
          {page === 0 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">👑 KING STORY</h2>
              <p className="text-sm text-white/85">Choose skin, it stay inna di game</p>
              <div className="flex flex-wrap items-center justify-center gap-2 py-1">
                {SKIN_COLORS.map((color) => {
                  const isActive = selectedSkin === color;
                  return (
                    <button
                      key={color}
                      type="button"
                      onClick={() => handleSelectSkin(color)}
                      title={`${color.toUpperCase()} skin`}
                      aria-label={`Select ${color} skin`}
                      className={`w-11 h-11 sm:w-12 sm:h-12 rounded-full border-[3px] cursor-pointer transition-transform hover:scale-110 ${
                        isActive
                          ? 'border-white ring-2 ring-red-500 scale-110'
                          : 'border-white/90'
                      }`}
                      style={{ backgroundColor: color }}
                    />
                  );
                })}
              </div>
              <h3 className="text-base sm:text-lg font-black tracking-wide text-white">
                {selectedSkin.toUpperCase()} SKIN
              </h3>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => go(1)}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
                >
                  ▶ START STORY GAME
                </button>
                <button
                  type="button"
                  onClick={handleApplySkinGlobal}
                  className="bg-[#222] hover:bg-[#333] text-white border border-red-500/80 px-4 py-3 rounded-full font-bold text-xs cursor-pointer transition-colors"
                >
                  🎨 Use Skin App-Wide
                </button>
              </div>
            </>
          )}

          {page === 1 && (
            <>
              <div
                className="text-[84px] sm:text-[100px] leading-none transition-transform duration-200 inline-block"
                style={{ transform: metaActive ? 'scale(1.16)' : 'scale(1)' }}
              >
                👑🧑🏾‍🦱
              </div>
              <h2 className="text-xl sm:text-2xl font-black text-white">META INNA DI GAME</h2>
              <p className="text-sm sm:text-base font-bold text-amber-300">{metaMsg}</p>
              <div className="flex flex-wrap items-center justify-center gap-2.5">
                <button
                  type="button"
                  onClick={() => handleMetaAction('🦘 JUMP!')}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-6 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
                >
                  JUMP
                </button>
                <button
                  type="button"
                  onClick={() => handleMetaAction('🔥 SAUCE POWER!')}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-6 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
                >
                  SAUCE
                </button>
              </div>
            </>
          )}

          {page === 2 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">🏰 KINGDOMS OF JAMAICA</h2>
              <div className="text-[84px] sm:text-[100px] leading-none">👑🧑🏾‍🦱</div>
              <h3 className="text-lg font-black text-amber-300">META: ENTER THE KINGDOM</h3>
              <p className="text-sm text-white/90">Mi live inna di game, part a di movement.</p>
              <button
                type="button"
                onClick={() => go(3)}
                className="bg-red-600 hover:bg-red-500 text-white border-0 px-6 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
              >
                ENTER ▶
              </button>
            </>
          )}

          {page === 3 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">🌅 CHAPTER 02</h2>
              <div className="text-[84px] sm:text-[100px] leading-none">👑🧑🏾‍🦱</div>
              <h3 className="text-lg font-black text-amber-300">SUNSET AT DI WHARF</h3>
              <p className="text-sm text-white/90">Movie scene inna di game.</p>
              <button
                type="button"
                onClick={() => go(4)}
                className="bg-red-600 hover:bg-red-500 text-white border-0 px-6 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
              >
                NEXT ▶
              </button>
            </>
          )}

          {page === 4 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">🎮 FULL GAME LIST</h2>
              <div className="space-y-2 text-sm sm:text-base font-bold text-white/95">
                {[
                  { label: '👑 King Story', target: 0 },
                  { label: '🏰 Kingdoms of Jamaica', target: 2 },
                  { label: '🌅 Sunset At Di Wharf', target: 3 },
                  { label: '🔥 Sauce Arena', target: 1 },
                  { label: '🏁 Yard Kings Racing', target: 5 },
                ].map((item) => (
                  <button
                    key={item.label}
                    type="button"
                    onClick={() => go(item.target)}
                    className="w-full py-2.5 px-4 rounded-xl bg-white/8 hover:bg-red-600/35 border border-white/15 hover:border-red-500 text-white font-bold transition-colors cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </>
          )}

          {page === 5 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">🌍 WORLDWIDE PLAYING</h2>
              <div className="text-[84px] sm:text-[100px] leading-none">👑🧑🏾‍🦱</div>
              <p className="text-sm sm:text-base font-semibold text-white/90">
                🇯🇲 Jamaica • 🇺🇸 USA • 🇬🇧 UK • 🌍 Worldwide
              </p>
              <p className="text-base sm:text-lg text-white">
                <b className="text-[#00ff88]">12,888</b> people playing now
              </p>
            </>
          )}

          {page === 6 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">📱 SOCIAL ACCESS SLOT</h2>
              <p className="text-sm text-white/85">People get access an play di game</p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handleJoin}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-4 py-3 rounded-full font-black text-xs sm:text-sm cursor-pointer transition-transform active:scale-95"
                >
                  ▶ JOIN GAME
                </button>
                <button
                  type="button"
                  onClick={handleJoin}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-4 py-3 rounded-full font-black text-xs sm:text-sm cursor-pointer transition-transform active:scale-95"
                >
                  👥 INVITE FRIENDS
                </button>
                <button
                  type="button"
                  onClick={handleJoin}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-4 py-3 rounded-full font-black text-xs sm:text-sm cursor-pointer transition-transform active:scale-95"
                >
                  🔗 SHARE PON SOCIAL
                </button>
              </div>
              <p className="text-sm font-bold text-[#00ff88]">{joinMsg}</p>
            </>
          )}

          {page === 7 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                💰 PAYMENT + COLLECT MONEY
              </h2>
              <p className="text-xs sm:text-sm text-white/80">Space fi integrate payment system</p>
              <div className="space-y-2.5 max-w-sm mx-auto">
                <select
                  value={payMethod}
                  onChange={(e) => setPayMethod(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-white text-black font-semibold text-sm border-0"
                >
                  <option>Card Payment Slot</option>
                  <option>PayPal Slot</option>
                  <option>Bank Transfer Slot</option>
                  <option>Mobile Money Slot</option>
                </select>
                <input
                  type="number"
                  value={amountInput}
                  onChange={(e) => setAmountInput(e.target.value)}
                  placeholder="Amount"
                  className="w-full px-3.5 py-3 rounded-xl bg-white text-black font-semibold text-sm border-0"
                />
                <input
                  type="number"
                  value={rateInput}
                  onChange={(e) => setRateInput(e.target.value)}
                  placeholder="Interest %"
                  className="w-full px-3.5 py-3 rounded-xl bg-white text-black font-semibold text-sm border-0"
                />
              </div>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={handlePay}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
                >
                  💳 PAY NOW
                </button>
                <button
                  type="button"
                  onClick={handleCollect}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
                >
                  🏦 COLLECT MONEY
                </button>
              </div>
              <p className="text-3xl sm:text-[34px] text-[#00ff88] font-black font-mono-num">
                {formatMoney(balance)}
              </p>
              <p className="text-xs sm:text-sm text-white/85">{payMsg}</p>
            </>
          )}

          {page === 8 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">👑 ROYALTIES POOL FLOW</h2>
              <p className="text-xs sm:text-sm text-white/80">🚦 Traffic Source</p>
              <div className="max-w-sm mx-auto">
                <select
                  value={traffic}
                  onChange={(e) => setTraffic(e.target.value)}
                  className="w-full px-3.5 py-3 rounded-xl bg-white text-black font-semibold text-sm border-0"
                >
                  <option>Social Media Traffic</option>
                  <option>Game Players Traffic</option>
                  <option>Share Link Traffic</option>
                  <option>Worldwide Traffic</option>
                </select>
              </div>
              <p className="text-xs sm:text-sm text-white/90">
                👥 People pay → 💰 Money run to pool automatic
              </p>
              <p className="text-xs text-white/75">Yuh touch nothing, system split it:</p>
              <div className="grid grid-cols-2 gap-2 text-xs sm:text-sm bg-black/50 rounded-2xl p-3 border border-white/10">
                <div>
                  👑 Creator Royalties: <b className="text-[#00ff88]">{formatMoney(poolStats.creator)}</b>
                </div>
                <div>
                  🏊 Pool: <b className="text-[#00ff88]">{formatMoney(poolStats.pool)}</b>
                </div>
                <div>
                  👥 People / Players: <b className="text-[#00ff88]">{formatMoney(poolStats.people)}</b>
                </div>
                <div>
                  📈 Interest: <b className="text-amber-300">{formatMoney(poolStats.interest)}</b>
                </div>
              </div>
              <button
                type="button"
                onClick={handleRunPool}
                className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
              >
                ▶ RUN ROYALTIES FLOW
              </button>
              <p className="text-xs sm:text-sm text-white/85">{poolMsg}</p>
            </>
          )}

          {page === 9 && (
            <>
              <h2 className="text-xl sm:text-2xl font-black text-white">
                🛡️ SAUCE.O SHIELD + ADVERTISE
              </h2>
              <div className="py-1">
                <SauceOLogo compact />
              </div>
              <p className="text-sm sm:text-base font-black text-amber-300">
                🔥 SAUCE.O KINGDOMS OF JAMAICA IS LIVE!
              </p>
              <p className="text-xs sm:text-sm text-white/90">
                Choose yuh skin, start di King Story, Meta active inna di game, worldwide people playing now.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => go(6)}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-3 rounded-full font-black text-xs sm:text-sm cursor-pointer transition-transform active:scale-95"
                >
                  ▶ PEOPLE PLAY NOW
                </button>
                <button
                  type="button"
                  onClick={handleShareGame}
                  className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-3 rounded-full font-black text-xs sm:text-sm cursor-pointer transition-transform active:scale-95"
                >
                  🔗 ADVERTISE / SHARE GAME
                </button>
              </div>
              <p className="text-xs sm:text-sm font-bold text-[#00ff88]">{shieldMsg}</p>
              <p className="text-xs text-white/70">© SAUCE.O Original Game. No copying mi idea.</p>
              <button
                type="button"
                onClick={() => go(0)}
                className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-3 rounded-full font-black text-sm cursor-pointer transition-transform active:scale-95"
              >
                ↺ PLAY AGAIN
              </button>
            </>
          )}
        </div>

        {/* Navigation Footer: BACK / 01 / 10 / NEXT */}
        <div className="flex items-center justify-center gap-3 flex-wrap">
          <button
            type="button"
            onClick={() => go(page - 1)}
            className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-2.5 rounded-full font-black text-xs sm:text-sm cursor-pointer transition-transform active:scale-95 shadow-md"
          >
            ◀ BACK
          </button>
          <span className="px-4 py-2 rounded-full bg-black/75 border border-white/25 font-mono font-black text-sm text-white">
            {pageNumLabel}
          </span>
          <button
            type="button"
            onClick={() => go(page + 1)}
            className="bg-red-600 hover:bg-red-500 text-white border-0 px-5 py-2.5 rounded-full font-black text-xs sm:text-sm cursor-pointer transition-transform active:scale-95 shadow-md"
          >
            NEXT ▶
          </button>
        </div>

        {/* Quick chapter dots */}
        <div className="flex items-center justify-center gap-1.5 flex-wrap" aria-label="Chapter jump">
          {Array.from({ length: TOTAL_PAGES }).map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => go(idx)}
              aria-label={`Go to page ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer border-0 ${
                idx === page ? 'w-6 bg-red-500' : 'w-2 bg-white/40 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
