import { useEffect, useState } from 'react';
import { Newspaper, TrendingUp, Globe, Radio } from 'lucide-react';

interface NewsItem {
  id: string;
  category: 'Jamaica' | 'Diaspora' | 'Markets' | 'World' | 'Culture';
  text: string;
  time: string;
}

const LIVE_NEWS_ITEMS: NewsItem[] = [
  {
    id: 'n-og-radio',
    category: 'Culture',
    text: "OG RADIO LIVE 24/7 ON FRONT PAGE: Stream Trapaneur, Niarbym, Yungg Muta, Triple D Lava Dan, Rod Pinnock & Kemikal on Orize'n Global & earn +$0.05 USDC royalties per play + every 30s airtime!",
    time: 'ON AIR',
  },
  {
    id: 'n0',
    category: 'Culture',
    text: "SQUASH & CHRONIC LAW UPDATES: Squash passes 800M+ YouTube views & drops 'Shame On You (FDO)' after returning to Jamaica · Chronic Law 'Fi the Streets' & 'Badness Upgrade 2.0' (20M+ views) lead 1Law updates!",
    time: 'LIVE',
  },
  {
    id: 'n1',
    category: 'Jamaica',
    text: "VIRAL SURGE & CLASSROOM 002: Bishmeezy, Trapaneur (Orize'n Global), Short Ghad & Money Pallet surge alongside King Swagah, Squash & Chronic Law!",
    time: 'Live',
  },
  {
    id: 'n2',
    category: 'Culture',
    text: 'FIRE MIXTAPE ICONS: CD Banging · DJ Kenny (MixFix 2026) · DJ Don Kingston · DJ Fire Chief · DJ Treasure · DJ Karim · DJ Frass · ZJ Liquid · DJ Energy & BUGGYLAW!',
    time: 'Updated',
  },
  {
    id: 'n2b',
    category: 'Culture',
    text: 'DANCEHALL CREWS SURGE: Skully · Skankaz (Overload, Cleanstep, Smashing, Venom) · Colo Colo · Clinical Team (Conical Team) · Xclusiv / Xqlusiv · Ghetto Legacy · Rifical Team & DFT Skankers!',
    time: 'LIVE',
  },
  {
    id: 'n2c',
    category: 'Culture',
    text: 'DJ SHAWN 13 & AUTO-VIRAL RADAR: Boasy Tuesdays & Rags 2 Riches Sets Live + Periodic Auto-Discovery Engine Finding Fresh Exciting Virals Every 45 Seconds!',
    time: 'AUTO LIVE',
  },
  {
    id: 'n2d',
    category: 'Markets',
    text: 'OFFICIAL SPONSORS (@NerdRus Benable Trading Brokers & Apps): BlackBull Markets · Exness · PU Prime · LivvFX · Bybit · Binance · BloFin · CEX.IO · Lune.fi · Smart Tracker V8!',
    time: 'SPONSORS',
  },
  {
    id: 'n3',
    category: 'Markets',
    text: 'BTC $94,820 (+3.4%) · ETH $3,450 (+2.1%) · JMD/USD Exchange Rate: $156.50 · Base USDC Yield: 5.4% APY.',
    time: 'Live',
  },
  {
    id: 'n4',
    category: 'Diaspora',
    text: 'Miami & London diaspora communities launch BezzlePulse watch parties for live Negril sunset streams.',
    time: '15m ago',
  },
  {
    id: 'n5',
    category: 'World',
    text: 'Global streaming royalties exceed $125,000 USDC distributed via BezzlePulse 50/50 Creator Pool.',
    time: '22m ago',
  },
  {
    id: 'n6',
    category: 'Jamaica',
    text: 'Montego Bay Hip Strip nightlife surges with record tourist arrivals and live catamaran parties.',
    time: '30m ago',
  },
];

export function LiveNewsTicker() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % LIVE_NEWS_ITEMS.length);
    }, 5500);
    return () => clearInterval(timer);
  }, []);

  const current = LIVE_NEWS_ITEMS[currentIndex];

  return (
    <div className="relative z-20 bg-gradient-to-r from-[#031513] via-[#072622] to-[#041512] text-white border-b border-emerald-500/20 px-4 py-2.5 shadow-sm">
      <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping" />
          <span className="w-2 h-2 -ml-3.5 rounded-full bg-amber-400" />
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">
            <Radio className="w-3 h-3 text-amber-400 animate-pulse" />
            LIVE NEWS &amp; MARKETS
          </span>
        </div>

        <div className="flex-1 overflow-hidden flex items-center gap-3 text-xs">
          <span className="font-bold text-emerald-300 shrink-0">
            [{current.category}]
          </span>
          <p className="truncate text-emerald-100 font-medium transition-all duration-300">
            {current.text}
          </p>
          <span className="text-[10px] text-emerald-300/70 font-mono-num ml-auto shrink-0">
            {current.time}
          </span>
        </div>

        <div className="hidden lg:flex items-center gap-3 text-[11px] font-mono-num text-emerald-200/90 shrink-0 pl-4 border-l border-white/10">
          <span className="flex items-center gap-1">
            <TrendingUp className="w-3 h-3 text-emerald-400" />
            BTC: $94,820
          </span>
          <span className="flex items-center gap-1">
            <Globe className="w-3 h-3 text-amber-400" />
            JMD: $156.50
          </span>
        </div>
      </div>
    </div>
  );
}
