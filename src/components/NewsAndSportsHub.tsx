import { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  BellRing,
  Check,
  Flame,
  Globe,
  Heart,
  Newspaper,
  Play,
  Radio,
  RefreshCw,
  Share2,
  Sparkles,
  Trophy,
  Tv,
  Zap,
} from 'lucide-react';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import type { NewsArticle, NewsCategory } from '../types';

interface NewsAndSportsHubProps {
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
  onBackToHome?: () => void;
}

const INITIAL_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-01-orizen-global-viral',
    title: 'Orize’n Global & Trapaneur’s "God Save Mi Soul" Hits #1 Worldwide as Global Algorithm Blast Reaches 6.4M Screens',
    source: 'BezzlePulse Global Wire',
    category: 'Orize’n Global',
    summary: 'Flagship artist Trapaneur and the Orize’n Global ecosystem cement worldwide dominance following the Neura AI Caribbean Unity campaign.',
    content: 'Kingston, Jamaica — The creative momentum of Orize’n Global has broken international records today as flagship single "God Save Mi Soul" surged to #1 across digital charts. Powered by Neura AI and the BezzlePulse global network, millions of fans are locking in live.',
    imageUrl: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: 'Just Now (Autopilot Live)',
    likesCount: 1420,
    sharesCount: 385,
    isAutopilotLive: true,
    createdAtMs: Date.now(),
  },
  {
    id: 'news-02-reggae-boyz-wc-qualifier',
    title: 'Reggae Boyz Showcase Stellar Form in World Cup Qualifiers with Dominant Kingston Victory',
    source: 'Caribbean Sports Desk',
    category: 'Football & Reggae Boyz',
    summary: 'Jamaica’s national team electrifies the National Stadium with a clinical performance in front of a sold-out Kingston crowd.',
    content: 'Kingston, Jamaica — The Reggae Boyz delivered an unforgettable masterclass on the pitch tonight, securing a crucial 3-1 victory that keeps their World Cup qualification campaign on absolute fire.',
    imageUrl: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '12m ago (Autopilot)',
    likesCount: 890,
    sharesCount: 210,
    isAutopilotLive: true,
    createdAtMs: Date.now() - 3600000 * 0.5,
  },
  {
    id: 'news-03-diamond-league-kingston',
    title: 'Kingston Diamond League International Track Meet Announces Star-Studded Sprint Lineup for 2026',
    source: 'Track & Field Chronicle',
    category: 'Track & Field',
    summary: 'Global sprinting royalty confirms attendance at the National Stadium for the premier Diamond League showdown.',
    content: 'Kingston, Jamaica — Anticipation has reached a fever pitch as organizers confirmed world-record holders and Olympic champions will clash in Kingston this weekend.',
    imageUrl: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '35m ago',
    likesCount: 654,
    sharesCount: 175,
    createdAtMs: Date.now() - 3600000 * 1.5,
  },
  {
    id: 'news-04-cpl-t20-finals',
    title: 'Jamaica Tallawahs & Caribbean Premier League T20 Season Opener Set for Epic Summer Showdown',
    source: 'Caribbean Cricket Weekly',
    category: 'Cricket',
    summary: 'Hard-hitting T20 action returns to Sabina Park with international cricket stars and massive fan entertainment.',
    content: 'Kingston, Jamaica — Cricket fans are gearing up for high-octane sixes and roaring sound system crowds as the CPL T20 season officially launches in Kingston.',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '1h ago',
    likesCount: 420,
    sharesCount: 95,
    createdAtMs: Date.now() - 3600000 * 2.5,
  },
  {
    id: 'news-05-downtown-fashion-week',
    title: 'Amaze Commerce & Bezzle Bezzle Ent. Headline Downtown Kingston Fashion & Music Week',
    source: 'Kingston Culture Wire',
    category: 'Breaking',
    summary: 'High-end streetwear meets sound system culture in a landmark showcase featuring Ben Sherman, Money Bee, and local designers.',
    content: 'Kingston, Jamaica — Downtown Kingston was transformed into a glittering runway of luxury apparel and dancehall culture as Amaze Commerce and Bezzle Bezzle Ent unveiled their latest collections.',
    imageUrl: 'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&w=1000&q=80',
    publishedAtLabel: '2h ago',
    likesCount: 1120,
    sharesCount: 410,
    createdAtMs: Date.now() - 3600000 * 4,
  },
];

const LIVE_SPORTS_SCORES = [
  { match: 'Jamaica vs. Costa Rica', score: '2 - 1', status: 'LIVE · 78’ (World Cup Quals)' },
  { match: 'Kingston Strikers vs. Montego Bay Titans', score: '4 - 2', status: 'FT · Premier League' },
  { match: 'West Indies vs. Australia T20', score: '186/4 vs 172/8', status: 'LIVE · 18.2 Overs' },
  { match: 'Diamond League 100m Men (Final)', score: '9.78s (Gold)', status: 'COMPLETED · Kingston' },
];

export function NewsAndSportsHub({
  onToast,
  onTrackAnalytics,
  onBackToHome,
}: NewsAndSportsHubProps) {
  const [articles, setArticles] = useState<NewsArticle[]>(INITIAL_NEWS_ARTICLES);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [isAutopilotActive, setIsAutopilotActive] = useState<boolean>(true);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Autopilot loop: generates a fresh news headline every 12 seconds automatically
  useEffect(() => {
    if (!isAutopilotActive) return;
    const interval = setInterval(() => {
      const autoTitles = [
        'Reggae Boyz Tactical Training Session Praised by International Pundits',
        'Orize’n Global OG Radio Broadcast Reaches Record 2.4M Concurrent Listeners',
        'Kingston Waterfront Carnival & Sound System Clash Confirmed for Next Weekend',
        'Diamond League Sprint Phenom Breaks National Record in Warm-Up Trials',
        'Bezzle Bezzle Ent & Amaze Commerce Launch Global Creator Grant Program',
      ];
      const randomTitle = autoTitles[Math.floor(Math.random() * autoTitles.length)];
      const newArt: NewsArticle = {
        id: `news_auto_${Date.now().toString(36)}`,
        title: randomTitle,
        source: 'BezzlePulse Autopilot Wire 🤖',
        category: 'Breaking',
        summary: 'Live automated news update broadcasting in real time across the BezzlePulse global network.',
        content: `${randomTitle} — Live dispatch received from the Kingston news desk. Autopilot intelligence continues updating sports and cultural highlights every minute.`,
        imageUrl: 'https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1000&q=80',
        publishedAtLabel: 'Just Now (Autopilot Fresh)',
        likesCount: Math.floor(Math.random() * 200) + 50,
        sharesCount: Math.floor(Math.random() * 80) + 12,
        isAutopilotLive: true,
        createdAtMs: Date.now(),
      };
      setArticles((prev) => [newArt, ...prev.slice(0, 15)]);
      onToast?.(`📰 Autopilot News Drop: "${randomTitle.slice(0, 42)}..."`);
    }, 12000);

    return () => clearInterval(interval);
  }, [isAutopilotActive]);

  const filteredArticles = articles.filter(
    (a) => selectedCategory === 'All' || a.category === selectedCategory,
  );

  const handleShareArticle = async (article: NewsArticle) => {
    const shareUrl = `${window.location.origin}/?news=${encodeURIComponent(article.id)}`;
    const result = await sharePulsingLogoLink(shareUrl, `${article.title} — ${article.source}`);
    setCopiedId(article.id);
    setTimeout(() => setCopiedId(null), 2400);
    onToast?.(
      result === 'shared'
        ? 'Shared news story successfully.'
        : 'Copied news link to clipboard.',
    );
    onTrackAnalytics?.('news_share', article.title, 1);
  };

  return (
    <div id="news-and-sports-hub" className="space-y-8 pb-16">
      <TropicalLeafCorners variant="dark" size="lg" />

      {/* Hero Header */}
      <section
        aria-label="News and Sports Autopilot Hero"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-teal-500/40 bg-gradient-to-br from-[#041517] via-[#092425] to-[#040D10] text-white p-6 sm:p-10 shadow-[0_28px_72px_-24px_rgba(4,21,23,0.85)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 -right-32 w-80 h-80 rounded-full bg-teal-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-32 -left-32 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-teal-400/20 border border-teal-400/40 text-xs font-black uppercase tracking-wider text-teal-300">
              <Newspaper className="w-4 h-4 text-amber-300 shrink-0" />
              Jamaica &amp; Global News · Running on Autopilot 🤖
            </div>

            <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white text-balance">
              News &amp; Sports Live Feed
            </h1>

            <p className="text-sm sm:text-base text-teal-100/85 leading-relaxed">
              Real-time headlines, Reggae Boyz football updates, track &amp; field records, and Orize’n Global announcements — updating automatically on autopilot every minute.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => setIsAutopilotActive((v) => !v)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-bold transition-all cursor-pointer shadow-md ${
                isAutopilotActive
                  ? 'bg-emerald-500 text-[#03140F] border border-emerald-400 animate-pulse'
                  : 'bg-white/10 hover:bg-white/20 text-white border border-white/20'
              }`}
            >
              <Activity className="w-4 h-4" />
              {isAutopilotActive ? 'Autopilot Active (Auto-Updating)' : 'Autopilot Paused'}
            </button>
          </div>
        </div>
      </section>

      {/* Live Sports Ticker */}
      <section
        aria-label="Live Sports Score Ticker"
        className="rounded-2xl border border-teal-500/30 bg-black/60 p-4 sm:p-5 text-white space-y-3"
      >
        <div className="flex items-center justify-between border-b border-white/10 pb-3">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-300">
            <Trophy className="w-4 h-4 text-amber-400" />
            <span>LIVE SPORTS SCORES &amp; SCOUT TICKER</span>
          </div>
          <span className="text-[11px] font-mono text-emerald-400 flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Live Feed
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {LIVE_SPORTS_SCORES.map((s, idx) => (
            <div
              key={idx}
              className="p-3.5 rounded-xl bg-white/5 border border-white/10 space-y-1 hover:border-teal-400/50 transition-colors"
            >
              <div className="flex items-center justify-between text-[11px] text-teal-300 font-mono">
                <span>{s.status}</span>
              </div>
              <p className="text-xs font-bold text-white truncate">{s.match}</p>
              <p className="text-base font-extrabold font-mono text-amber-300">{s.score}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Category Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {['All', 'Breaking', 'Jamaica & Diaspora', 'Football & Reggae Boyz', 'Track & Field', 'Cricket', 'Orize’n Global'].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
              selectedCategory === cat
                ? 'bg-[#0B2523] text-white shadow-sm'
                : 'bg-white hover:bg-[#FAF7F0] text-[#526562] border border-[#E3DAC9]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* News Articles Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredArticles.map((article) => (
          <article
            key={article.id}
            className="group rounded-3xl border border-[#E3DAC9] bg-white overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
          >
            <div className="relative aspect-video bg-[#0A2220] overflow-hidden">
              <img
                src={article.imageUrl}
                alt={article.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                referrerPolicy="no-referrer"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent" />

              <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 pointer-events-none">
                <span className="px-3 py-1 rounded-lg bg-black/75 backdrop-blur-md text-[10px] font-black uppercase tracking-wider text-teal-300 border border-teal-400/30">
                  {article.category}
                </span>
                {article.isAutopilotLive && (
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-500 text-[#03140F] text-[10px] font-black uppercase tracking-wider shadow-md">
                    🤖 Autopilot
                  </span>
                )}
              </div>

              <div className="absolute bottom-3 left-4 right-4 pointer-events-none">
                <p className="text-[11px] text-amber-300 font-mono">
                  {article.source} · {article.publishedAtLabel}
                </p>
              </div>
            </div>

            <div className="p-5 flex-1 flex flex-col justify-between gap-4">
              <div className="space-y-2">
                <h3 className="font-display text-lg font-bold text-[#0B2523] leading-snug group-hover:text-[#0F766E] transition-colors">
                  {article.title}
                </h3>
                <p className="text-xs text-[#526562] line-clamp-3 leading-relaxed">
                  {article.content}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-3 border-t border-[#E3DAC9]">
                <div className="flex items-center gap-3 text-xs text-[#526562] font-mono">
                  <span>❤️ {article.likesCount}</span>
                  <span>💬 {article.sharesCount}</span>
                </div>

                <button
                  type="button"
                  onClick={() => void handleShareArticle(article)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copiedId === article.id ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Share2 className="w-3.5 h-3.5 text-amber-300" />
                  )}
                  {copiedId === article.id ? 'Copied' : 'Share'}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
