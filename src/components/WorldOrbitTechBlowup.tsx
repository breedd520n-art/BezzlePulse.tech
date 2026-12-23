import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  Cloud,
  CloudLightning,
  CloudRain,
  CloudSnow,
  Cpu,
  Droplets,
  ExternalLink,
  Flame,
  Globe,
  Moon,
  Newspaper,
  RefreshCw,
  Rocket,
  Search,
  Share2,
  Sparkles,
  Sun,
  TrendingUp,
  Wind,
  Zap,
} from 'lucide-react';
import type { LiveNewsRssItem } from '../hooks/useRealtimePulse';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface WeatherCity {
  name: string;
  region: string;
  tempC: number;
  tempF: number;
  humidityPct: number;
  windKmh: number;
  weatherCode: number;
  condition: string;
  isDay: boolean;
}

interface BulletinItem {
  id: string;
  group: 'Elon & SpaceX' | 'Silicon Valley & Chips' | 'World Headlines';
  tag: string;
  title: string;
  summary: string;
  metric: string;
}

const TECH_WORLD_BULLETINS: BulletinItem[] = [
  {
    id: 'tesla-spacex-merger-ended',
    group: 'Elon & SpaceX',
    tag: 'DEC 7, 2026 · MARKETS',
    title: 'Tesla & SpaceX Mega-Merger Talks Collapse Over Valuation',
    summary:
      'Special independent committees ended talks without a deal after balking at pricing and dilution. Tesla (TSLA) stands alone on ~480K projected Q4 deliveries, 1.7M+ FSD subscribers, Robotaxi & Optimus — while SpaceX (SPCX) + xAI keep accelerating Starship and orbital AI compute.',
    metric: 'TSLA · SPCX',
  },
  {
    id: 'spacex-xai-starmind',
    group: 'Elon & SpaceX',
    tag: 'SPACEX · ORBITAL AI',
    title: 'SpaceX Starmind + Starship Push Compute Into Orbit',
    summary:
      'Following its alignment with xAI and FCC filings for orbital compute constellations under Starmind, SpaceX is betting Starship’s reusable heavy-lift economics will make space the lowest-cost home for massive AI clusters. Musk also received lock-up waivers to donate SpaceX shares to family/youth trust accounts.',
    metric: 'STARMIND',
  },
  {
    id: 'ai-chips-pullback',
    group: 'Silicon Valley & Chips',
    tag: 'SEMICONDUCTORS · STOCKS',
    title: 'AI Chip Stocks Reset After Autumn Surge — Strong YTD',
    summary:
      'After towering 2026 rallies, AMD, Micron, Marvell, and Intel saw 35–50% pullbacks from October highs as Wall Street shifts from pure GPU-count hype to rack-scale energy efficiency, cooling cost, and sustainable AI capex.',
    metric: 'NVDA · AMD · MU',
  },
  {
    id: 'intel-china-nvidia-stalls',
    group: 'Silicon Valley & Chips',
    tag: 'SILICON VALLEY · TRADE',
    title: 'Intel Pitches China AI Chips While Nvidia Hits Export Hurdles',
    summary:
      'With U.S. export rules slowing high-end Nvidia shipments, Intel lined up commitments for its upcoming Crescent Island / GPU D-Series (built on TSMC N3P) priced around $8K–$11K. TSMC continues fabricating ~90% of the world’s leading AI processors, while AMD, Nvidia & Arm project a $200B+ server CPU market by 2030.',
    metric: 'TSMC 90% SHARE',
  },
  {
    id: 'world-un-middle-east',
    group: 'World Headlines',
    tag: 'WORLD · UN WIRE',
    title: 'UN Urges $4.6B Aid Appeal & Monitors Regional Security',
    summary:
      'The United Nations stressed an urgent $4.6B humanitarian appeal for Gaza and the West Bank while rights groups flag rising executions in Iran and Security Council nuclear monitoring continues.',
    metric: '$4.6B APPEAL',
  },
  {
    id: 'world-ukraine-food',
    group: 'World Headlines',
    tag: 'WORLD · ECONOMY',
    title: 'Ukraine Receives Final €8.4B EU Tranche; El Niño Food Watch',
    summary:
      'Ukraine closed out its €8.4B EU defense loan tranche while expanding domestic drone output. Separately, the World Bank & FAO warn that despite slightly softer baseline prices, food affordability remains strained by conflict and active El Niño impacts across Sudan, South Sudan & Yemen.',
    metric: '€8.4B · FAO',
  },
];

const ORBITAL_PIONEERS = [
  {
    name: 'SpaceX · Starmind',
    role: 'Starship Heavy-Lift & Orbital Fleet',
    detail:
      'FCC filings for massive orbital AI constellations integrated with xAI and optical Starlink crosslinks.',
    accent: 'border-sky-400/50 text-sky-300',
  },
  {
    name: 'NVIDIA · Kyber Galaxy',
    role: 'Space Computing Platform',
    detail:
      'Built with SpaceX: Vera Rubin rack density (72 GPUs / 36 CPUs) packed into 1/3 Earth-rack size with radiation hardening.',
    accent: 'border-emerald-400/50 text-emerald-300',
  },
  {
    name: 'Starcloud · Starcloud-1',
    role: 'H100 GPUs in Low Earth Orbit',
    detail:
      'Early LEO prototype testing real AI training & inference powered by continuous orbital sunlight.',
    accent: 'border-amber-400/50 text-amber-300',
  },
  {
    name: 'Google · Project Suncatcher',
    role: 'Orbital TPU Laser Clusters',
    detail:
      'Launched with Planet Labs on a SpaceX rideshare to run orbital AI inference linked by optical lasers.',
    accent: 'border-violet-400/50 text-violet-300',
  },
];

function WeatherIcon({ code, isDay }: { code: number; isDay: boolean }) {
  if (code >= 95) return <CloudLightning className="w-5 h-5 text-amber-300 shrink-0" />;
  if (code >= 71 && code <= 86) return <CloudSnow className="w-5 h-5 text-sky-200 shrink-0" />;
  if ((code >= 51 && code <= 67) || (code >= 80 && code <= 82))
    return <CloudRain className="w-5 h-5 text-sky-300 shrink-0" />;
  if (code === 0)
    return isDay ? (
      <Sun className="w-5 h-5 text-amber-300 shrink-0" />
    ) : (
      <Moon className="w-5 h-5 text-indigo-200 shrink-0" />
    );
  return <Cloud className="w-5 h-5 text-slate-300 shrink-0" />;
}

interface WorldOrbitTechBlowupProps {
  liveNews?: LiveNewsRssItem[];
  onOpenNewsHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimGlobalTechBonus: () => void;
  onToast: (msg: string) => void;
}

export function WorldOrbitTechBlowup({
  liveNews = [],
  onOpenNewsHub,
  onTriggerGlobalBlast,
  onClaimGlobalTechBonus,
  onToast,
}: WorldOrbitTechBlowupProps) {
  const [weatherCities, setWeatherCities] = useState<WeatherCity[]>([]);
  const [weatherLoading, setWeatherLoading] = useState<boolean>(true);
  const [useFahrenheit, setUseFahrenheit] = useState<boolean>(false);
  const [cityInput, setCityInput] = useState<string>('');
  const [searchingCity, setSearchingCity] = useState<boolean>(false);
  const [customCityWeather, setCustomCityWeather] = useState<WeatherCity | null>(null);

  const [bulletinFilter, setBulletinFilter] = useState<
    'All' | 'Elon & SpaceX' | 'Silicon Valley & Chips' | 'World Headlines'
  >('All');
  const [newsFilter, setNewsFilter] = useState<'All' | 'Space & Tech' | 'World' | 'Jamaica'>('All');
  const [bonusClaimed, setBonusClaimed] = useState<boolean>(false);

  const loadWeather = useCallback(async () => {
    setWeatherLoading(true);
    try {
      const res = await fetch('/api/realtime/weather');
      if (!res.ok) throw new Error('Weather API failed');
      const data = (await res.json()) as { items?: WeatherCity[] };
      if (Array.isArray(data.items) && data.items.length > 0) {
        setWeatherCities(data.items);
      }
    } catch {
      // Keep previous data silently if offline
    } finally {
      setWeatherLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadWeather();
  }, [loadWeather]);

  const handleCitySearch = async (e: FormEvent) => {
    e.preventDefault();
    const q = cityInput.trim();
    if (!q) return;
    setSearchingCity(true);
    try {
      const res = await fetch(`/api/realtime/weather?city=${encodeURIComponent(q)}`);
      if (!res.ok) throw new Error('City lookup failed');
      const data = (await res.json()) as { items?: WeatherCity[] };
      const match = data.items?.[0] ?? null;
      if (match) {
        setCustomCityWeather(match);
        onToast(`Live weather loaded for ${match.name}, ${match.region}!`);
      } else {
        onToast(`Could not find weather for "${q}". Try another city.`);
      }
    } catch {
      onToast('Weather lookup temporarily unavailable.');
    } finally {
      setSearchingCity(false);
    }
  };

  const filteredBulletins = useMemo(() => {
    if (bulletinFilter === 'All') return TECH_WORLD_BULLETINS;
    return TECH_WORLD_BULLETINS.filter((b) => b.group === bulletinFilter);
  }, [bulletinFilter]);

  const filteredLiveNews = useMemo(() => {
    return liveNews
      .filter((item) => {
        const src = `${item.source} ${item.title}`.toLowerCase();
        if (newsFilter === 'Space & Tech') {
          return (
            src.includes('techcrunch') ||
            src.includes('space.com') ||
            src.includes('bbc technology') ||
            src.includes('spacex') ||
            src.includes('ai') ||
            src.includes('chip') ||
            src.includes('nvidia')
          );
        }
        if (newsFilter === 'World') {
          return src.includes('bbc world') || src.includes('bbc americas');
        }
        if (newsFilter === 'Jamaica') {
          return item.category === 'Jamaica & Diaspora' || item.category === 'Football & Reggae Boyz';
        }
        return true;
      })
      .slice(0, 12);
  }, [liveNews, newsFilter]);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=world-orbit-ai-feed`;
    const result = await sharePulsingLogoLink(
      url,
      'WORLD FEED, LIVE WEATHER & ORBITAL AI BLOW-UP: Moving AI computers to space with 24/7 solar power & vacuum radiative cooling (SpaceX Starmind, NVIDIA Kyber Galaxy, Starcloud, Google Suncatcher), plus Elon Musk, Silicon Valley semiconductors & global news live on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared World News & Orbital AI Blow-Up!'
        : 'World News & Orbital AI link copied!',
    );
  };

  return (
    <div
      id="world-orbit-tech-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-sky-400/75 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Global World News, Live Weather, Silicon Valley Semiconductors and Orbital AI Computing Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-sky-400/80 bg-gradient-to-br from-[#050d1d] via-[#071a2f] to-[#0b1224] text-white shadow-[0_24px_80px_-20px_rgba(56,189,248,0.4)] p-5 sm:p-8 lg:p-10 space-y-8"
      >
        {/* Top Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-sky-300">
                <Rocket className="w-4 h-4" />
                Orbital AI Computing · Solar &amp; Space Cooling Blow-Up
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-amber-300">World Feed · Live Weather · Tech &amp; Chips</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              World Wire, Weather &amp;{' '}
              <span className="text-sky-300">Computers in Space</span>
            </h2>
            <p className="text-xs sm:text-sm text-sky-100/85 leading-relaxed">
              Live global headlines from BBC World, Space.com, TechCrunch &amp; Jamaica, real-time worldwide weather, Elon Musk / SpaceX / Tesla &amp; semiconductor bulletins — and the big shift moving <strong className="text-amber-300">AI data centers into orbit</strong> with nonstop solar power and deep-space vacuum cooling.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimGlobalTechBonus();
                } else {
                  onOpenNewsHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Global Bonus Claimed!' : 'Claim +30 BP World Bonus'}
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-sky-400 via-cyan-300 to-amber-300 hover:brightness-105 text-[#061524] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#061524]" />
              Blast Orbital AI
            </button>
          </div>
        </div>

        {/* PART 1: Moving AI Computers to Space (The Big Movement) */}
        <div className="rounded-2xl border border-sky-400/45 bg-black/50 p-4 sm:p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="space-y-1">
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-amber-300 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Feature Transformation · Why Silicon Valley Is Going Orbital
              </p>
              <h3 className="font-display text-xl sm:text-2xl font-black text-white">
                Moving AI Supercomputers to Space: 24/7 Solar Power &amp; Vacuum Cooling
              </h3>
            </div>
            <button
              type="button"
              onClick={() => void handleShare()}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-400 text-[#061524] text-xs font-black cursor-pointer hover:brightness-105"
            >
              <Share2 className="w-3.5 h-3.5" />
              Share Story
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5 text-xs">
            <div className="rounded-xl bg-[#0c2038] border border-amber-300/35 p-4 space-y-1.5">
              <p className="font-black text-amber-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Sun className="w-4 h-4" />
                Continuous Orbital Solar
              </p>
              <p className="text-slate-200 leading-relaxed">
                In dawn-dusk sun-synchronous orbit, solar arrays capture unfiltered sunlight around the clock — no clouds, no night cycles, far more energy per panel than on Earth’s power-constrained grids.
              </p>
            </div>

            <div className="rounded-xl bg-[#0c2038] border border-cyan-300/35 p-4 space-y-1.5">
              <p className="font-black text-cyan-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Wind className="w-4 h-4" />
                Vacuum Radiative Cooling
              </p>
              <p className="text-slate-200 leading-relaxed">
                Earth data centers burn huge electricity and fresh water on AC cooling. In space’s vacuum, closed liquid loops pump heat out to deployable <strong className="text-white">infrared radiators</strong> facing deep space — shedding heat with zero water waste.
              </p>
            </div>

            <div className="rounded-xl bg-[#0c2038] border border-emerald-300/35 p-4 space-y-1.5">
              <p className="font-black text-emerald-300 flex items-center gap-1.5 uppercase tracking-wider">
                <Cpu className="w-4 h-4" />
                Real Challenges Ahead
              </p>
              <p className="text-slate-200 leading-relaxed">
                Launch mass cost stays high until heavy reuse scales, cosmic rays demand radiation-hardened chips &amp; error correction, and high-speed space-to-ground traffic depends on optical laser crosslinks (Starlink-class networks).
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {ORBITAL_PIONEERS.map((p) => (
              <div
                key={p.name}
                className={`rounded-xl border bg-black/55 p-3.5 space-y-1 ${p.accent}`}
              >
                <p className="text-xs font-black text-white">{p.name}</p>
                <p className="text-[10px] font-bold uppercase tracking-wider">{p.role}</p>
                <p className="text-[11px] text-slate-300 leading-snug pt-0.5">{p.detail}</p>
              </div>
            ))}
          </div>
        </div>

        {/* PART 2: Live Worldwide Weather + City Search */}
        <div className="rounded-2xl border border-white/15 bg-black/45 p-4 sm:p-6 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <p className="text-[11px] font-black uppercase tracking-[0.16em] text-sky-300 flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5" />
                Live Global Weather (Open-Meteo Real-Time)
              </p>
              <h3 className="text-lg font-black text-white">
                Jamaica, Silicon Valley &amp; Major World Hubs
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <form onSubmit={(e) => void handleCitySearch(e)} className="flex items-center gap-1.5">
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  placeholder="Check any city..."
                  className="w-36 sm:w-44 rounded-xl bg-white/10 border border-white/20 px-3 py-1.5 text-xs text-white placeholder:text-slate-400 focus:outline-none focus:border-sky-400"
                />
                <button
                  type="submit"
                  disabled={searchingCity}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-[#061524] text-xs font-black cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" />
                  Go
                </button>
              </form>

              <button
                type="button"
                onClick={() => setUseFahrenheit((f) => !f)}
                className="px-3 py-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-xs font-bold text-white cursor-pointer"
              >
                {useFahrenheit ? '°F / Switch °C' : '°C / Switch °F'}
              </button>

              <button
                type="button"
                onClick={() => void loadWeather()}
                aria-label="Refresh weather"
                className="p-1.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-sky-300 cursor-pointer"
              >
                <RefreshCw className={`w-4 h-4 ${weatherLoading ? 'animate-spin' : ''}`} />
              </button>
            </div>
          </div>

          {customCityWeather && (
            <div className="rounded-xl border border-amber-300/60 bg-amber-500/10 p-3 flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2.5">
                <WeatherIcon code={customCityWeather.weatherCode} isDay={customCityWeather.isDay} />
                <div>
                  <span className="font-black text-white">
                    {customCityWeather.name}, {customCityWeather.region}
                  </span>
                  <span className="text-amber-200 ml-2">{customCityWeather.condition}</span>
                </div>
              </div>
              <div className="flex items-center gap-4 font-mono">
                <span className="text-base font-black text-amber-300">
                  {useFahrenheit ? `${customCityWeather.tempF}°F` : `${customCityWeather.tempC}°C`}
                </span>
                <span className="text-slate-200 flex items-center gap-1">
                  <Droplets className="w-3.5 h-3.5 text-sky-300" />
                  {customCityWeather.humidityPct}%
                </span>
                <span className="text-slate-200 flex items-center gap-1">
                  <Wind className="w-3.5 h-3.5 text-emerald-300" />
                  {customCityWeather.windKmh} km/h
                </span>
              </div>
            </div>
          )}

          {weatherCities.length === 0 ? (
            <p className="text-xs text-slate-300 py-2">
              {weatherLoading ? 'Loading live global temperatures...' : 'Weather temporarily syncing — click refresh.'}
            </p>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {weatherCities.map((city) => (
                <div
                  key={city.name}
                  className="rounded-xl border border-white/12 bg-white/5 p-3 space-y-1.5"
                >
                  <div className="flex items-center justify-between gap-1">
                    <div className="min-w-0">
                      <p className="text-xs font-black text-white truncate">{city.name}</p>
                      <p className="text-[10px] text-slate-400 truncate">{city.region}</p>
                    </div>
                    <WeatherIcon code={city.weatherCode} isDay={city.isDay} />
                  </div>
                  <div className="flex items-baseline justify-between gap-1">
                    <span className="text-xl font-black font-mono text-sky-200">
                      {useFahrenheit ? `${city.tempF}°F` : `${city.tempC}°C`}
                    </span>
                    <span className="text-[10px] font-bold text-amber-200 truncate">
                      {city.condition}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-[10px] text-slate-300 font-mono">
                    <span>{city.humidityPct}% RH</span>
                    <span>{city.windKmh} km/h</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* PART 3: Elon Musk, Silicon Valley, Chips & World Bulletins */}
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-amber-300" />
              Global Bulletins: Elon Musk, Silicon Valley, Chips &amp; Stocks
            </h3>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(['All', 'Elon & SpaceX', 'Silicon Valley & Chips', 'World Headlines'] as const).map(
                (tab) => (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setBulletinFilter(tab)}
                    className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                      bulletinFilter === tab
                        ? 'bg-sky-400 text-[#061524]'
                        : 'bg-white/10 text-slate-200 hover:bg-white/20'
                    }`}
                  >
                    {tab}
                  </button>
                ),
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredBulletins.map((b) => (
              <article
                key={b.id}
                className="rounded-2xl border border-white/15 bg-black/45 p-4 space-y-2 flex flex-col justify-between"
              >
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-black uppercase tracking-wider">
                    <span className="text-sky-300">{b.tag}</span>
                    <span className="font-mono text-amber-300 shrink-0">{b.metric}</span>
                  </div>
                  <h4 className="text-sm font-black text-white leading-snug">{b.title}</h4>
                  <p className="text-xs text-slate-300 leading-relaxed">{b.summary}</p>
                </div>
                <span className="text-[10px] font-bold text-emerald-300 pt-1">{b.group}</span>
              </article>
            ))}
          </div>
        </div>

        {/* PART 4: Live Global RSS Feed */}
        <div className="space-y-4 pt-2 border-t border-white/12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-lg font-black text-white flex items-center gap-2">
              <Newspaper className="w-5 h-5 text-emerald-400" />
              Live Worldwide RSS Feed ({liveNews.length} Stories Synced)
            </h3>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(['All', 'Space & Tech', 'World', 'Jamaica'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setNewsFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    newsFilter === cat
                      ? 'bg-emerald-500 text-[#041b11]'
                      : 'bg-white/10 text-slate-200 hover:bg-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <button
                type="button"
                onClick={onOpenNewsHub}
                className="px-3 py-1.5 rounded-xl bg-amber-400 text-[#071c14] text-[11px] font-black whitespace-nowrap cursor-pointer hover:brightness-105"
              >
                Full News Hub ↗
              </button>
            </div>
          </div>

          {filteredLiveNews.length === 0 ? (
            <p className="text-xs text-slate-300 py-3">
              Live global feeds are syncing (BBC World, TechCrunch, Space.com, Jamaica Observer &amp; Gleaner)...
            </p>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {filteredLiveNews.map((item) => (
                <a
                  key={item.id}
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-white/12 bg-white/5 hover:bg-white/10 hover:border-sky-400/50 p-3.5 flex flex-col justify-between gap-2 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2 text-[10px] font-bold">
                      <span className="text-sky-300 truncate">
                        {item.source.replace(' · Live RSS', '')}
                      </span>
                      <span className="text-slate-400 font-mono shrink-0">
                        {item.publishedAtLabel.replace(' · Live RSS', '')}
                      </span>
                    </div>
                    <h4 className="text-xs font-extrabold text-white group-hover:text-amber-300 line-clamp-2 leading-snug">
                      {item.title}
                    </h4>
                  </div>
                  <div className="flex items-center justify-between text-[10px] text-emerald-300 font-bold pt-1">
                    <span>Read Live Story</span>
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </div>
                </a>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
