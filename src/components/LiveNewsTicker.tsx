import { useEffect, useMemo, useState } from 'react';
import { Globe, Radio, TrendingDown, TrendingUp } from 'lucide-react';
import type { LiveMarketsData, LiveNewsRssItem } from '../hooks/useRealtimePulse';

interface TickerItem {
  id: string;
  category: 'Jamaica' | 'Diaspora' | 'Markets' | 'World' | 'Culture';
  text: string;
  time: string;
}

interface LiveNewsTickerProps {
  markets?: LiveMarketsData | null;
  liveNews?: LiveNewsRssItem[];
  activeUsersCount?: number;
  isSseConnected?: boolean;
}

const CORE_PLATFORM_UPDATES: TickerItem[] = [
  {
    id: 'n-bezzlewave-2027-web3-blowup',
    category: 'Culture',
    text: 'BEZZLEPULSE PRESENTS: BEZZLE WAVE — ENGAGE · EARN · 2027 WEB3! Watch vertical Jamaican Waves, remix riddims, earn BP on every Like (+2), Comment (+5), Share (+5), Tip (+10) & Remix (+25) with 70/30 creator payouts!',
    time: '2027 WEB3',
  },
  {
    id: 'n-nora-vs-aru-ep-002',
    category: 'Culture',
    text: 'OUT NOW ON YOUTUBE SHORTS — @OGCircleOriginals drops "Nora vs ARU Ep. 002: A Who Tief Mi Name? 😂 | Meet Meta Trap 🇯🇲" (Yard Kings · Episode 002 · 777)! Watch & blast live on BezzlePulse!',
    time: 'YT SHORTS',
  },
  {
    id: 'n-dark-bloodline-777-press-release',
    category: 'Culture',
    text: 'KINGSTON PRESS RELEASE (DEC 30, 2026): ARUENGO Originals & Orize’n Global unveil DARK: Bloodline 777 led by Trapaneur — first-look Mission 03 unites EFF & brother Ugly Head (Bishmeezy): "Same blood, same purpose. 777." Watch ARUENGO 777 live now!',
    time: 'PRESS WIRE',
  },
  {
    id: 'n-troy-brown-swagdad-blowup-2026',
    category: 'Culture',
    text: 'WORLDWIDE BLOW-UP: TROY BROWN "SWAGDAD" — TikTok dancer spotlight now live on BezzlePulse! View HD photos, launch one-tap TikTok / YouTube / IG / FB dance searches, pin his official clip & blast worldwide!',
    time: 'BLOW-UP',
  },
  {
    id: 'n-yard-kings-originals-premiere-2026',
    category: 'Culture',
    text: 'YARD KINGS × ARUENGO BLOW-UP LIVE: Watch "Di Kartel Chase (Part 1)" (Trapaneur ft. Vybz Kartel & Yungg Muta), Singer J "Christmas Voice Note" ("Can\'t Stop Me Now"), "DJ January Mix" (Living It Up Riddim) + real TCL Smart TV footage of BezzlePulse × Smart Tracker V8!',
    time: 'PREMIERE',
  },
  {
    id: 'n-sting-holiday-events-2026',
    category: 'Jamaica',
    text: 'STING & HOLIDAY EVENTS 2026–2027: Boxing Day Sting archive clashes + 16 island-wide events — Hills Fest, White Diamonds Negril, Retrology, Skinz, Euphoria NYE, Geejam Forward!, Frenchmen Climax, Xodus WET, Chug It, Accompong Maroon Fest & Rebel Salute!',
    time: 'HOLIDAY GUIDE',
  },
  {
    id: 'n-dj-khaled-jamaica-blowup',
    category: 'Culture',
    text: 'WE THE BEST × JAMAICA: DJ Khaled’s island legacy — "You Remind Me" (2025 · Vybz Kartel, Buju Banton, Bounty Killer, Mavado, RoryStoneLove), "TSKMN" (ft. Skillibeng, Capleton & Sizzla), "Where You Come From" & "Holy Mountain" live on BezzlePulse!',
    time: 'WE THE BEST',
  },
  {
    id: 'n-downsound-foota-marvin',
    category: 'Jamaica',
    text: 'CULTURE & CIVIC TALK: DownSound Entertainment (Joe Bogdanovich & Skatta Burrell · Reggae Sumfest), Foota Hype commentary (Onstage TV) & multi-perspective coverage of Marvin "Likkle Fyah" Edgar (Citizen Rights Jamaica / Taylad) live on BezzlePulse.',
    time: 'JA TALK',
  },
  {
    id: 'n-gaza-the-sun-blowup',
    category: 'Culture',
    text: 'EVERYTHING GAZA BLOW-UP: VYBZ KARTEL drops "THE SUN" (Dec 18, 2026 · 16 tracks) featuring "EVERY SEASON" w/ LIKKLE VYBZ (26K+ reel likes!), "TRIP TO THE MOON" w/ LIKKLE ADDI, plus 8 official Gaza VEVO videos live on BezzlePulse!',
    time: 'GAZA LIVE',
  },
  {
    id: 'n-dangel-korra-obidi-hwt',
    category: 'Culture',
    text: 'VIRAL HALF WAY TREE BLOW-UP: D’ANGEL (Michelle Downer) & KORRA OBIDI shut down the Half Way Tree Transport Centre with a Quick African Dance Class — 207K+ Facebook likes & 2026 traffic-stop video live on BezzlePulse!',
    time: '207K VIRAL',
  },
  {
    id: 'n-dizzle-ja-memories-events',
    category: 'Culture',
    text: 'DIZZLE JA · MEMORIES & EVENTS: From Yallahs & Morant Bay High (St. Thomas) to La-Fam Entertainment JA, #1 iTunes Reggae, cancer recovery story & LA event series (Public Park Pop-Up Tour, Pool Party Sundayz, My Time Now Fest) — live updates at dizzlejamusic.com/events!',
    time: 'LA-FAM LIVE',
  },
  {
    id: 'n-prapking-crew-blowup',
    category: 'Culture',
    text: '6-ARTIST CREW BLOW-UP: PRAP KING (PrapKingVEVO) headlines alongside HOWIE D, MONEY PALLET, SHORT GHAD, VYBRANT & TRIPLE D LAVA DON — watch official videos, Spin Time, Di Endz, Street Safety, Reason, Holding On & Believe in Yourself EP live!',
    time: 'CREW BLOW-UP',
  },
  {
    id: 'n-jungo-dungo-trapycal-blowup',
    category: 'Culture',
    text: 'DOUBLE BLOW-UP LIVE: TRAPYCAL (@trapycalvevo2043) × I-OCTANE & DEANO DEANN — "GLORY" (2026) + Trapycal Money Tree Remix & JUNGO DUNGO BOSS (@jungobossofficial8110 · Dizzle JA / 300 Crew) now blowing up on BezzlePulse!',
    time: 'FOUND & LIVE',
  },
  {
    id: 'n-real-i-octane-blowup',
    category: 'Culture',
    text: 'REAL I-OCTANE (@realioctane) WORLDWIDE BLOW-UP: Conquer The Globe boss from Sandy Bay, Clarendon — stream #1 Apple Music debut "God & I" (2025) & watch "Lose A Friend", "My Life", "Puff It", "L.O.V.E. Y.O.U." & "Buss A Blank" live on BezzlePulse!',
    time: 'BLOW-UP',
  },
  {
    id: 'n-bezzlepulse-brand-new-flow-money-tree-promo',
    category: 'Culture',
    text: 'NEW PROMO VIDEOS LIVE: Watch & download BOTH vertical HD BezzlePulse reels soundtracked by Dizzle JA & Bish Meezy — "Brand New Flow" & "Money Tree" right on the front page & Viral Videos Hub!',
    time: 'NEW REELS',
  },
  {
    id: 'n-king-swagah-music-for-life-whatsapp',
    category: 'Culture',
    text: 'KING SWAGAH ENTERTAINMENT (((( MUSIC FOR LIFE )))): Calling all talented artists & creators! Join & share the official WhatsApp team family group right inside the King Swagah Spotlight!',
    time: 'JOIN FAMILY',
  },
  {
    id: 'n-shaatyaad-footwear-blowup',
    category: 'Culture',
    text: 'SHAATYAAD & RASTA CROCHET CLUB (TIK TOK LIVE 3PM–5PM): All 12 handcrafted Jamaican crochet shoes by Clarendon artisan Shaat Yaad — Yaad Step High-Tops & Low-Tops, Fire Roots, Rebel Camo & Roots Burlap ($150–$200) live on front page & Fashion Hub!',
    time: 'HANDMADE JA',
  },
  {
    id: 'n-world-orbit-ai-blowup',
    category: 'World',
    text: 'ORBITAL AI & WORLD WIRE: Moving AI supercomputers to space (SpaceX Starmind, NVIDIA Kyber Galaxy, Starcloud & Google Suncatcher) with 24/7 solar & vacuum cooling — plus Elon Musk, Tesla/SpaceX, TSMC/Intel/AMD chips & live global weather!',
    time: 'ORBITAL AI',
  },
  {
    id: 'n-bugle-apex-movement',
    category: 'Culture',
    text: 'BUGLE × APEX & THE MOVEMENT: Stream the Grammy-nominated 16-track Apex album ("Thank You Lord" ft. Buju Banton & Damian Marley, "Patience, God & Time", "Hopes" ft. Capleton) + watch Apex Live reviving free live reggae across Kingston communities!',
    time: 'APEX LIVE',
  },
  {
    id: 'n-fyah-flames-king-selassie',
    category: 'Culture',
    text: 'ROYAL BLOW-UP · JAH RASTAFARI: Honoring Richardo Reynolds aka Fyahflamez (Bugle), Holy Emmanuel I, King Selassie I & Queen Omega I — "Be humble, gentle & patient in love. We are all star children of this universe."',
    time: 'SELASSIE I',
  },
  {
    id: 'n-surprise-live-dj-edge105',
    category: 'Culture',
    text: 'SURPRISE SUPERSTAR BLOW-UP LIVE: Straight from The Edge 105 FM studio (Kingston, Jamaica) — watch the red-room DJ session on the front page, Holiday Pop-Up & Viral Videos Hub + listen live at edge105.com!',
    time: 'LIVE NOW',
  },
  {
    id: 'n-bishmeezy-superstar-blowup',
    category: 'Culture',
    text: 'BISHMEEZY OUT NOW!!! & ROLE OUT...!!!! SUPERSTAR PREMIERE — Stream both Bezzle Bezzle ENT videos all day on the front page, Holiday Pop-Up, TV & Artist Hub! Promo Code 2CA6D7PELB ($6 OFF)!',
    time: 'SUPERSTAR',
  },
  {
    id: 'n-holiday-special-2026',
    category: 'Culture',
    text: 'BEZZLEPULSE HOLIDAY SPECIAL 2026: 2X Scroll & Earn Everywhere (+20 BP / +$0.02 per scroll), Live Notification Alerts & Holiday Ad Pop-Up (+25 BP / +$0.03) now live across EVERY page!',
    time: 'HOLIDAY 2X',
  },
  {
    id: 'n-holiday-og-christmas',
    category: 'Culture',
    text: 'OG CHRISTMAS 2026 × DJ FRESH AIR: Stream festive reggae & dancehall dubplates 24/7 + click Notification Bell & Holiday Pop-Up to stack instant USDC bonuses!',
    time: 'OG XMAS',
  },
  {
    id: 'n-smart-tracker-v8-blowup',
    category: 'Markets',
    text: 'PINNED · SMART TRACKER V8: Open smarttrackerv8.com/?tab=tracker&ref=ST-PLGRPB-JOX2 (Ref: ST-PLGRPB-JOX2) pinned globally across BezzlePulse — live market signals, passive income, funding & fleet tracking!',
    time: 'PINNED V8',
  },
  {
    id: 'n-live2lead-jamaica-blowup',
    category: 'Culture',
    text: 'LIVE2LEAD JAMAICA VIDEO FOUND & BLOWING UP: Watch verified Live2LeadJamaica & John Maxwell Laws of Leadership highlights + Spvzo & Trapaneur "Wicked And Bad" + L.I.V & Fyahflamez QR Passes!',
    time: 'BLOW-UP',
  },
  {
    id: 'n-bskleton-mind-highlight',
    category: 'Culture',
    text: 'HIGHLIGHTED REEL — BSKLETON MIND: "My kindness is a choice, not a weakness — and I don’t explain myself twice." (3.3K Likes · 1.1K Shares · 653 Saves) spotlighted live on BezzlePulse!',
    time: 'HIGHLIGHT',
  },
  {
    id: 'n-zidan-xqlusiv-blowup',
    category: 'Culture',
    text: 'FOUND & BLOWN UP — ZIDAN XQLUSIV DANCER (Xckusiv / Xclusiv, St. Thomas, Jamaica): "FREE FLOW" (Hits Not Myths) + "The Type of Vibes We Need for 2027" viral reels + 10 verified Xqlusiv Dance Crew performances live now on BezzlePulse!',
    time: 'ST. THOMAS',
  },
  {
    id: 'n-active-dancers-blowup',
    category: 'Culture',
    text: 'FOUND & BLOWN UP — ACTIVE DANCERS (Lionel, Gary & Christopher Esty): The Viral Dancing Rastas from Gibbs Hill, St. Mary, Jamaica performing "CRUSH DEM" (#FullyActive · 42K Likes) live now on BezzlePulse!',
    time: 'VIRAL TRIO',
  },
  {
    id: 'n-bragga-phelps-records-roster',
    category: 'Culture',
    text: 'BRAGGA PHELPS RECORDS FULL ROSTER BLOW-UP (34 ARTISTS): Bish Meezy, Prap King, Money Pallet, Ashwell, Chronic Law, Jahvillani, Alex Mobsta, Ranico 197, Penny Don, Eminoxx, Chriso, Shabako, Knibbz Mobsta, ShaqStar & more live now!',
    time: '34 ARTISTS',
  },
  {
    id: 'n-mutabaruka-young-muta',
    category: 'Culture',
    text: "MUSICAL LINEAGE BLOW-UP: Legendary dub poet MUTABARUKA ('Dis Poem' · Cutting Edge) & grandson YOUNG MUTA ('Omnipresent' · 'Thank You Jah' · 'Feelings') featured with full story, videos & OG Radio rotation!",
    time: 'LINEAGE',
  },
  {
    id: 'n-holness-grange-traore',
    category: 'World',
    text: "JAMAICA × PAN-AFRICA WIRE: PM Andrew Holness, Culture & Sport Minister Hon. Olivia 'Babsy' Grange & Capt. Ibrahim Traoré (Burkina Faso agricultural sovereignty & youth speeches) live on BezzlePulse!",
    time: 'SUMMIT',
  },
  {
    id: 'n-aruengo-neura-legacy',
    category: 'Culture',
    text: "BezzlePulse: Meet ARU — The Face of ARUENGO! 'Neura was the beginning. ARUENGO is the evolution. BezzlePulse — We Create Opportunity' (orizenglobal.com)!",
    time: 'PREMIERE',
  },
  {
    id: 'n-pulse-doc-14-shots',
    category: 'Culture',
    text: "PULSE DOCUMENTARY & VIRAL NEWS TV: '14 Shots and Back!!!' — Jamaican artist Spvzo / Spazzo shares his heart-touching survival & music story from Franklyn Town, Kingston (BezzlePulse TV)!",
    time: 'HEADLINE',
  },
  {
    id: 'n-kemikal-blowup',
    category: 'Culture',
    text: "KEMIKAL WORLDWIDE BLOW-UP: Stream 'Rattatat', 'A Wah!' (GTA Online Still Slipping Los Santos), 'Dallaz' & 'Not A Program' now across Viral Hub, BezzlePulse TV & AI Magazine!",
    time: 'VIRAL',
  },
  {
    id: 'n-king-swagah-blowup',
    category: 'Culture',
    text: "KING SWAGAH WORLDWIDE BLOW-UP: Stream @KingSwagahVEVO 'Harder', 'Journey', 'Not Giving Up!' & 'Ghetto Stars' across BezzlePulse TV, Viral Hub & AI Magazine!",
    time: 'VIRAL',
  },
  {
    id: 'n-og-radio',
    category: 'Culture',
    text: "OG RADIO LIVE 24/7: Stream Niarbym, Trapaneur, Yungg Muta, Triple D Lava Dan, Rod Pinnock & Kemikal on BezzlePulse & earn +$0.05 USDC royalties per play + every 30s airtime!",
    time: 'ON AIR',
  },
  {
    id: 'n0',
    category: 'Culture',
    text: "DANCEHALL SPOTLIGHT: Squash 'Shame On You (FDO)' & Chronic Law 'Fi the Streets' / 'Badness Upgrade 2.0' alongside Bishmeezy, Trapaneur, Short Ghad & Money Pallet!",
    time: 'LIVE',
  },
  {
    id: 'n2c',
    category: 'Culture',
    text: 'DJ SHAWN 13 & FIRE MIXTAPE ICONS: Boasy Tuesdays & Rags 2 Riches + CD Banging, DJ Kenny, DJ Don Kingston, DJ Fire Chief & Auto-Viral Discovery Radar!',
    time: 'LIVE',
  },
  {
    id: 'n2d',
    category: 'Markets',
    text: 'OFFICIAL SPONSORS (@NerdRus Benable Trading Brokers & Apps): BlackBull Markets · Exness · PU Prime · LivvFX · Bybit · Binance · BloFin · CEX.IO · Lune.fi · Smart Tracker V8!',
    time: 'VERIFIED',
  },
];

export function LiveNewsTicker({
  markets = null,
  liveNews = [],
  activeUsersCount = 1,
  isSseConnected = false,
}: LiveNewsTickerProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  const tickerItems = useMemo<TickerItem[]>(() => {
    const items: TickerItem[] = [];

    if (markets && markets.btcUsd > 0) {
      const btcSign = markets.btc24hPct >= 0 ? '+' : '';
      const ethSign = markets.eth24hPct >= 0 ? '+' : '';
      const solSign = markets.sol24hPct >= 0 ? '+' : '';
      items.push({
        id: 'live-markets-line',
        category: 'Markets',
        text: `LIVE MARKETS (${markets.source}): BTC $${markets.btcUsd.toLocaleString()} (${btcSign}${markets.btc24hPct}%) · ETH $${markets.ethUsd.toLocaleString()} (${ethSign}${markets.eth24hPct}%) · SOL $${markets.solUsd.toLocaleString()} (${solSign}${markets.sol24hPct}%) · USD/JMD J$${markets.jmdPerUsd.toFixed(2)}`,
        time: 'REAL-TIME',
      });
    }

    // Interleave real RSS news items with core platform & station dispatches
    const maxLen = Math.max(liveNews.length, CORE_PLATFORM_UPDATES.length);
    for (let i = 0; i < maxLen; i++) {
      if (liveNews[i]) {
        const rss = liveNews[i];
        items.push({
          id: rss.id,
          category:
            rss.category === 'World & Markets'
              ? 'World'
              : rss.category === 'Football & Reggae Boyz'
                ? 'Jamaica'
                : 'Jamaica',
          text: `${rss.source.replace(' · Live RSS', '').toUpperCase()}: ${rss.title}`,
          time: rss.publishedAtLabel.replace(' · Live RSS', ''),
        });
      }
      if (CORE_PLATFORM_UPDATES[i]) {
        items.push(CORE_PLATFORM_UPDATES[i]);
      }
    }

    return items.length > 0 ? items : CORE_PLATFORM_UPDATES;
  }, [markets, liveNews]);

  useEffect(() => {
    setCurrentIndex((prev) => prev % Math.max(1, tickerItems.length));
  }, [tickerItems.length]);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % Math.max(1, tickerItems.length));
    }, 5500);
    return () => window.clearInterval(timer);
  }, [tickerItems.length]);

  const current = tickerItems[currentIndex] || CORE_PLATFORM_UPDATES[0];
  const btcPositive = (markets?.btc24hPct ?? 0) >= 0;

  return (
    <div className="relative z-20 bg-gradient-to-r from-[#031513] via-[#072622] to-[#041512] text-white border-b border-emerald-500/20 px-4 py-2.5 shadow-sm">
      <div className="max-w-[1360px] mx-auto flex items-center justify-between gap-4">
        <div className="flex items-center gap-2 shrink-0">
          <span
            className={`w-2 h-2 rounded-full ${isSseConnected ? 'bg-emerald-400 animate-ping' : 'bg-amber-400 animate-ping'}`}
          />
          <span
            className={`w-2 h-2 -ml-3.5 rounded-full ${isSseConnected ? 'bg-emerald-400' : 'bg-amber-400'}`}
          />
          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-400/20 text-amber-300 border border-amber-400/40">
            <Radio className="w-3 h-3 text-amber-400 animate-pulse" />
            {isSseConnected ? 'LIVE STREAM SYNC' : 'LIVE NEWS & MARKETS'}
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
            {btcPositive ? (
              <TrendingUp className="w-3 h-3 text-emerald-400" />
            ) : (
              <TrendingDown className="w-3 h-3 text-rose-400" />
            )}
            {markets && markets.btcUsd > 0
              ? `BTC: $${markets.btcUsd.toLocaleString()} (${btcPositive ? '+' : ''}${markets.btc24hPct}%)`
              : 'BTC: Syncing...'}
          </span>
          <span className="flex items-center gap-1">
            <Globe className="w-3 h-3 text-amber-400" />
            {markets && markets.jmdPerUsd > 0
              ? `JMD: $${markets.jmdPerUsd.toFixed(2)}`
              : 'JMD: Syncing...'}
          </span>
          <span className="text-[10px] text-emerald-300/80">
            {activeUsersCount} Live
          </span>
        </div>
      </div>
    </div>
  );
}
