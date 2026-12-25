import { useMemo, useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Flame,
  Music2,
  Play,
  Radio,
  Search,
  Sparkles,
  Tv,
  Users,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

type RosterFilter = 'all' | 'bezzle' | 'core' | 'heavyweights' | 'riddims';

interface BraggaArtistEntry {
  id: string;
  name: string;
  track: string;
  riddim: string;
  youtubeId: string;
  channelName: string;
  category: Exclude<RosterFilter, 'all'>;
  artistPlatformId?: 'bishmeezy' | 'prap-king' | 'money-pallet';
  tvCatalogId?: string;
}

const BRAGGA_ARTISTS: BraggaArtistEntry[] = [
  // BezzlePulse Crossover Stars
  {
    id: 'bish-meezy',
    name: 'Bish Meezy',
    track: 'Silhouette',
    riddim: 'Rich Faze Riddim (2026)',
    youtubeId: '9hrugGblpz0',
    channelName: 'Bish Meezy - Topic',
    category: 'bezzle',
    artistPlatformId: 'bishmeezy',
    tvCatalogId: 'tv-bp-rich-faze-riddim',
  },
  {
    id: 'prap-king',
    name: 'Prap King (× Tgad)',
    track: 'Murda Way / OLD & BAD',
    riddim: 'Bragga Phelps Records',
    youtubeId: 'VJn9SBnTJyk',
    channelName: 'PrapKingVEVO',
    category: 'bezzle',
    artistPlatformId: 'prap-king',
    tvCatalogId: 'tv-bp-prap-king-murda-way',
  },
  {
    id: 'money-pallet',
    name: 'Money Pallet',
    track: 'Spanish Gyal / Grimey Life',
    riddim: 'Rich Faze Riddim',
    youtubeId: 'DCbyc3BLwy4',
    channelName: 'MoneyPalletVEVO',
    category: 'bezzle',
    artistPlatformId: 'money-pallet',
    tvCatalogId: 'tv-bp-money-pallet-spanish-gyal',
  },
  {
    id: 'ashwell',
    name: 'Ashwell',
    track: 'Pablo / Rich Feva',
    riddim: 'Rich Faze Riddim',
    youtubeId: 'RiI-CSSM4Hc',
    channelName: 'AshwellVEVO',
    category: 'bezzle',
    tvCatalogId: 'tv-bp-ashwell-pablo',
  },

  // Heavyweights & Label Classics
  {
    id: 'chronic-law',
    name: 'Chronic Law',
    track: 'Nah Kill Up Mi Self',
    riddim: 'Bragga Phelps Records',
    youtubeId: 'QIjx2awQcR8',
    channelName: 'BraggaPhelpsTv',
    category: 'heavyweights',
    tvCatalogId: 'tv-bp-chronic-law-nah-kill',
  },
  {
    id: 'jahvillani',
    name: 'Jahvillani',
    track: 'Killing Disease',
    riddim: 'Rich Badness Riddim',
    youtubeId: 'XWBz0qIQnzU',
    channelName: 'BraggaPhelpsTv',
    category: 'heavyweights',
    tvCatalogId: 'tv-bp-jahvillani-killing-disease',
  },
  {
    id: 'bully-frass',
    name: 'Bully Frass',
    track: '6ix Side / Rip / Life Struggles',
    riddim: 'Rich Badness Riddim',
    youtubeId: 'KXC8u6YcP0o',
    channelName: 'BraggaPhelpsTv',
    category: 'heavyweights',
  },
  {
    id: 'jed-i',
    name: 'Jed-i',
    track: 'Organized Crime / 3 5 7',
    riddim: 'Rich Badness Riddim',
    youtubeId: 'uN7y3v-6PrA',
    channelName: 'BraggaPhelpsTv',
    category: 'heavyweights',
  },
  {
    id: '7lawd',
    name: '7Lawd',
    track: 'Silent Kill',
    riddim: 'Bragga Phelps Records',
    youtubeId: 'OCnQXVa5Y_4',
    channelName: 'Bragga Phelps Records',
    category: 'heavyweights',
  },
  {
    id: 'mad-dawg',
    name: 'Mad Dawg',
    track: 'Dawg Them A Howl',
    riddim: 'House A Riffle Riddim',
    youtubeId: 'McaH5_fEspY',
    channelName: 'BraggaPhelpsTv',
    category: 'heavyweights',
  },
  {
    id: 'dre-reality',
    name: 'Dre Reality',
    track: 'Believe',
    riddim: 'Story Tella Riddim',
    youtubeId: 'm3c3VE3tz0U',
    channelName: 'BraggaPhelpsTv',
    category: 'heavyweights',
  },

  // Core Recurring Roster
  {
    id: 'alex-mobsta',
    name: 'Alex Mobsta',
    track: 'Zombie Out / Bududup / Rich Gospel',
    riddim: 'Rich Faze · Darkness Riddim',
    youtubeId: 'NSgdGJpusg0',
    channelName: 'Bragga Phelps Records',
    category: 'core',
    tvCatalogId: 'tv-bp-alex-mobsta-zombie-out',
  },
  {
    id: 'ranico-197',
    name: 'Ranico 197',
    track: 'Sweet Stake / Tru Believer / Quick Chop',
    riddim: 'Bragga Phelps Records',
    youtubeId: 'MFX0frBzw1g',
    channelName: 'Bragga Phelps Records',
    category: 'core',
  },
  {
    id: 'penny-don',
    name: 'Penny Don',
    track: 'M.O.B / Darkness / Road Side',
    riddim: 'Compass · Rich Badness Riddim',
    youtubeId: 'ieSBheZZSmc',
    channelName: 'Bragga Phelps Records',
    category: 'core',
  },
  {
    id: 'eminoxx',
    name: 'Eminoxx',
    track: 'Dark Like Midnight / Now',
    riddim: 'Rich Badness · Rich Faze',
    youtubeId: 'SwcbThB-lX8',
    channelName: 'BraggaPhelpsTv',
    category: 'core',
  },
  {
    id: 'chriso',
    name: 'Chriso',
    track: 'Dem Want A Hype / Kill Him',
    riddim: 'Rich Badness · Soul Reepa',
    youtubeId: '2nFVElQgi8g',
    channelName: 'BraggaPhelpsTv',
    category: 'core',
  },
  {
    id: 'shabako',
    name: 'Shabako',
    track: 'Stronger / Benji Franklyn / Box & Tomb',
    riddim: 'Rich Faze · Soul Reepa',
    youtubeId: 'OjT0pcNTO88',
    channelName: 'Bragga Phelps Records',
    category: 'core',
  },
  {
    id: 'knibbz-mobsta',
    name: 'Knibbz Mobsta (× X-Sim)',
    track: 'Fright Night / Evil Head',
    riddim: 'Enemy Zone · Rich Faze',
    youtubeId: 'X7itUO65GvU',
    channelName: 'Bragga Phelps Records',
    category: 'core',
  },
  {
    id: 'shaqstar',
    name: 'ShaqStar',
    track: 'Cya Stop We / Beautiful Black Lady',
    riddim: 'Story Tella · Oh Fada Riddim',
    youtubeId: 'yLXy8QKhG08',
    channelName: 'BraggaPhelpsTv',
    category: 'core',
  },
  {
    id: 'shaekaneil',
    name: 'Shaekaneil',
    track: 'Nuff Sacrifice',
    riddim: 'Rich Faze Riddim',
    youtubeId: 'LaUSqULdeyo',
    channelName: 'Shaekaneil - Topic',
    category: 'core',
  },
  {
    id: 'hysin',
    name: 'Hysin',
    track: 'Work Hard Soon Fawud',
    riddim: 'Bragga Phelps Records',
    youtubeId: 'ui3IfmCdLmM',
    channelName: 'Bragga Phelps Records',
    category: 'core',
  },

  // Compass, Soul Reepa & Rich Badness Roster
  {
    id: 'baddaboy',
    name: 'Baddaboy',
    track: 'No Regrets / Fifth Third',
    riddim: 'Compass Riddim',
    youtubeId: 'XoBzBI658fk',
    channelName: 'Bragga Phelps Records',
    category: 'riddims',
  },
  {
    id: 'rsvn',
    name: 'RSVN',
    track: 'Demon Gyal / 1Mob',
    riddim: 'Compass Riddim',
    youtubeId: 'MeR67nbjN58',
    channelName: 'Bragga Phelps Records',
    category: 'riddims',
  },
  {
    id: 'zino',
    name: 'Zino',
    track: 'Migrain',
    riddim: 'Compass Riddim',
    youtubeId: 'vxc3PQlPLnE',
    channelName: 'Bragga Phelps Records',
    category: 'riddims',
  },
  {
    id: 'sas-elgringo',
    name: 'Sas Elgringo',
    track: 'Guzu / Pablo Escobar',
    riddim: 'Compass Riddim',
    youtubeId: '8zwz900JO-o',
    channelName: 'Bragga Phelps Records',
    category: 'riddims',
  },
  {
    id: 'tafari-mobsta',
    name: 'Tafari Mobsta',
    track: 'Mash Works / Ode to Wilwa',
    riddim: 'Soul Reepa Riddim',
    youtubeId: 'HC_4ax1V7hk',
    channelName: 'Tafari mobsta - Topic',
    category: 'riddims',
  },
  {
    id: 'wilwa',
    name: 'Wilwa',
    track: 'War / Bat Flya',
    riddim: 'Soul Reepa Riddim',
    youtubeId: 'RiP4ZFQrpA4',
    channelName: 'WilwaVEVO',
    category: 'riddims',
  },
  {
    id: 'trance-outlaw',
    name: 'Trance (Outlaw)',
    track: 'Do Di Dirt',
    riddim: 'Rich Badness Riddim',
    youtubeId: 'C8T5GBpbYMs',
    channelName: 'BraggaPhelpsTv',
    category: 'riddims',
  },
  {
    id: 'd-element',
    name: "D'Element",
    track: 'Born Evil',
    riddim: 'Rich Badness Riddim',
    youtubeId: 'GjFrIAgd8Vk',
    channelName: 'BraggaPhelpsTv',
    category: 'riddims',
  },
  {
    id: 'jonze-lmg',
    name: 'Jonze Lmg',
    track: 'Purge',
    riddim: 'Kill Shot Riddim',
    youtubeId: 'jYios81E6K4',
    channelName: 'BraggaPhelpsTv',
    category: 'riddims',
  },
  {
    id: 'adini',
    name: 'Adini',
    track: 'Tochnost',
    riddim: 'Rich Badness Riddim',
    youtubeId: 'DnjDE4blon0',
    channelName: 'BraggaPhelpsTv',
    category: 'riddims',
  },
  {
    id: 'travalaunch',
    name: 'Travalaunch',
    track: 'Nuh Tek Defeat',
    riddim: 'Rich Badness Riddim',
    youtubeId: 'UoB2ummo17Y',
    channelName: 'BraggaPhelpsTv',
    category: 'riddims',
  },
  {
    id: 'gilo-bamrush',
    name: 'Gilo Bamrush',
    track: 'Wileside Sitn',
    riddim: 'Rich Badness Riddim',
    youtubeId: '-8vgqjiMziY',
    channelName: 'BraggaPhelpsTv',
    category: 'riddims',
  },
  {
    id: '1fresh-boss',
    name: '1Fresh Boss',
    track: 'Hey Bragga',
    riddim: 'Bragga Phelps Records',
    youtubeId: '3g5J9cuuo1I',
    channelName: 'Bragga Phelps Records',
    category: 'riddims',
  },
];

const FEATURED_RIDDIMS = [
  { name: 'Rich Faze Riddim', youtubeId: 'IZc1klG4ajI', label: '14-Track 2026 Project' },
  { name: 'Enemy Zone Riddim Mix', youtubeId: 'zPvVABQetfo', label: 'Full Label Mix' },
  { name: 'Deep Side Riddim', youtubeId: 'qsTaGkcMKYw', label: 'Official Instrumental' },
  { name: 'March Wid It Riddim', youtubeId: '36fJv2L1xe4', label: 'Official Instrumental' },
  { name: 'Pain Riddim', youtubeId: 'gvUvMNchDNY', label: 'Topic Audio' },
  { name: 'Bududup Riddim', youtubeId: 'S8FA8LTrr4E', label: 'Topic Audio' },
];

interface BraggaPhelpsRecordsBlowupProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onTriggerGlobalBlast?: () => void;
  onOpenWatchTv?: (videoCatalogId: string) => void;
  onOpenArtistPlatform?: (artistId: 'bishmeezy' | 'prap-king' | 'money-pallet') => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

export function BraggaPhelpsRecordsBlowup({
  onToast,
  onTriggerGlobalBlast,
  onOpenWatchTv,
  onOpenArtistPlatform,
  onTrackAnalytics,
}: BraggaPhelpsRecordsBlowupProps) {
  const [filter, setFilter] = useState<RosterFilter>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeVideo, setActiveVideo] = useState<{
    youtubeId: string;
    title: string;
    subtitle: string;
    channelName: string;
    artistPlatformId?: 'bishmeezy' | 'prap-king' | 'money-pallet';
    tvCatalogId?: string;
  }>({
    youtubeId: 'QIjx2awQcR8',
    title: 'Chronic Law — Nah Kill Up Mi Self (Official Audio)',
    subtitle: 'Bragga Phelps Records · Produced by Leon "Bragga Phelps" Henriques',
    channelName: 'BraggaPhelpsTv',
    tvCatalogId: 'tv-bp-chronic-law-nah-kill',
  });

  const filteredArtists = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return BRAGGA_ARTISTS.filter((artist) => {
      if (filter !== 'all' && artist.category !== filter) return false;
      if (!q) return true;
      return (
        artist.name.toLowerCase().includes(q) ||
        artist.track.toLowerCase().includes(q) ||
        artist.riddim.toLowerCase().includes(q)
      );
    });
  }, [filter, searchQuery]);

  const handleSelectArtist = (artist: BraggaArtistEntry) => {
    setActiveVideo({
      youtubeId: artist.youtubeId,
      title: `${artist.name} — ${artist.track}`,
      subtitle: artist.riddim,
      channelName: artist.channelName,
      artistPlatformId: artist.artistPlatformId,
      tvCatalogId: artist.tvCatalogId,
    });
    document
      .getElementById('bragga-phelps-player-stage')
      ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  const handleBlowUpLabel = () => {
    onTrackAnalytics?.(
      'blowup_bragga_phelps_records_all_artists',
      'Blow Up Bragga Phelps Records & Full 34-Artist Roster Worldwide',
      BRAGGA_ARTISTS.length,
    );
    onToast(
      `Blasting Bragga Phelps Records & all ${BRAGGA_ARTISTS.length} verified artists worldwide across BezzlePulse!`,
      'success',
    );
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="bragga-phelps-records-blowup" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" edges />

      <section
        aria-labelledby="bragga-phelps-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border-2 border-amber-400/55 bg-gradient-to-br from-[#07110F] via-[#121614] to-[#1D0A06] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_80px_-20px_rgba(245,158,11,0.34)] space-y-7"
      >
        {/* Header */}
        <header className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-5 border-b border-white/15 pb-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2.5 text-xs font-extrabold uppercase tracking-[0.16em] text-amber-300">
              <OrizenGlobalLogo size="xs" jointLabel="Full Label Blow-Up" />
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-emerald-300">Leon &ldquo;Bragga Phelps&rdquo; Henriques</span>
              <span aria-hidden="true" className="text-white/35">·</span>
              <span className="text-rose-300">{BRAGGA_ARTISTS.length} Verified Artists</span>
            </div>

            <h2
              id="bragga-phelps-heading"
              className="font-display text-2xl sm:text-4xl lg:text-[2.7rem] font-black tracking-tight text-white leading-[1.07] [text-wrap:balance]"
            >
              Bragga Phelps Records — <span className="text-amber-300">Every Artist &amp; Riddim</span>
            </h2>

            <p className="text-sm sm:text-base text-emerald-50/85 leading-relaxed">
              Full verified roster from Jamaica&apos;s powerhouse dancehall label <strong className="text-white">Bragga Phelps Records (@BraggaPhelpsTv)</strong> — uniting BezzlePulse stars <strong className="text-amber-300">Bish Meezy, Prap King, Money Pallet &amp; Ashwell</strong> with <strong className="text-white">Chronic Law, Jahvillani, Alex Mobsta, Ranico 197, Penny Don, Eminoxx, Chriso, Shabako, Knibbz Mobsta, ShaqStar, Bully Frass</strong> and the full Compass, Soul Reepa, Rich Badness &amp; Rich Faze catalog.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={handleBlowUpLabel}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 hover:brightness-110 text-[#140702] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap transition-all"
            >
              <Zap className="w-4 h-4 fill-current shrink-0" />
              <span>Blow Up All {BRAGGA_ARTISTS.length} Artists</span>
            </button>
            <a
              href="https://www.youtube.com/@BraggaPhelpsTv"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold whitespace-nowrap transition-colors"
            >
              <Radio className="w-4 h-4 text-amber-300" />
              <span>@BraggaPhelpsTv</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </header>

        {/* Active Video Stage + Signature Riddims */}
        <div
          id="bragga-phelps-player-stage"
          className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch"
        >
          {/* Left: Featured HD Video Embed */}
          <div className="lg:col-span-8 rounded-2xl bg-black/55 border border-amber-400/40 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 shrink-0" />
                  <span>Now Playing · {activeVideo.subtitle}</span>
                </p>
                <h3 className="font-display text-lg sm:text-2xl font-extrabold text-white leading-snug">
                  {activeVideo.title}
                </h3>
                <p className="text-xs text-emerald-200/80">
                  Channel: <strong className="text-white">{activeVideo.channelName}</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {activeVideo.artistPlatformId && onOpenArtistPlatform && (
                  <button
                    type="button"
                    onClick={() => onOpenArtistPlatform(activeVideo.artistPlatformId!)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-400 hover:bg-emerald-300 text-[#051814] text-xs font-black cursor-pointer whitespace-nowrap"
                  >
                    <Users className="w-3.5 h-3.5" />
                    <span>Open Artist Hub</span>
                  </button>
                )}
                {activeVideo.tvCatalogId && onOpenWatchTv && (
                  <button
                    type="button"
                    onClick={() => onOpenWatchTv(activeVideo.tvCatalogId!)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                  >
                    <Tv className="w-3.5 h-3.5 text-amber-300" />
                    <span>Watch in TV</span>
                  </button>
                )}
                <a
                  href={`https://www.youtube.com/watch?v=${activeVideo.youtubeId}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold whitespace-nowrap"
                >
                  <span>YouTube</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

            <div className="aspect-video w-full rounded-2xl overflow-hidden bg-black border border-white/15 shadow-2xl">
              <iframe
                key={activeVideo.youtubeId}
                src={`https://www.youtube.com/embed/${activeVideo.youtubeId}?rel=0&modestbranding=1`}
                title={activeVideo.title}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full border-0"
              />
            </div>
          </div>

          {/* Right: Signature Label Riddims */}
          <aside className="lg:col-span-4 rounded-2xl bg-black/50 border border-emerald-400/35 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base sm:text-lg font-extrabold text-white flex items-center gap-2">
                  <Disc3 className="w-4 h-4 text-amber-300 shrink-0" />
                  <span>Signature Riddims</span>
                </h3>
                <span className="text-[11px] font-mono text-emerald-300">Tap to play</span>
              </div>

              <div className="space-y-2">
                {FEATURED_RIDDIMS.map((riddim) => {
                  const isActive = activeVideo.youtubeId === riddim.youtubeId;
                  return (
                    <button
                      key={riddim.youtubeId}
                      type="button"
                      onClick={() =>
                        setActiveVideo({
                          youtubeId: riddim.youtubeId,
                          title: `Bragga Phelps — ${riddim.name}`,
                          subtitle: riddim.label,
                          channelName: 'Bragga Phelps Records',
                        })
                      }
                      className={`w-full rounded-xl p-2.5 border text-left transition-all cursor-pointer flex items-center gap-3 ${
                        isActive
                          ? 'bg-amber-400/20 border-amber-400 text-white'
                          : 'bg-white/5 border-white/10 hover:bg-white/12 text-white/85'
                      }`}
                    >
                      <div className="w-16 h-10 rounded-lg overflow-hidden shrink-0 bg-black">
                        <HighResYtImage
                          src={`https://i.ytimg.com/vi/${riddim.youtubeId}/hqdefault.jpg`}
                          alt={riddim.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-bold truncate text-white">{riddim.name}</p>
                        <p className="text-[10px] text-amber-300 truncate">{riddim.label}</p>
                      </div>
                      <Play className="w-3.5 h-3.5 text-emerald-300 shrink-0 fill-current" />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-3 border-t border-white/10 text-[11px] text-emerald-100/75 space-y-2">
              <p>
                Official label archives: <strong className="text-white">Rich Faze · Rich Badness · Compass · Soul Reepa · Enemy Zone · Story Tella · House A Riffle · Kill Shot · Oh Fada · Pain</strong>
              </p>
              <a
                href="https://www.youtube.com/results?search_query=Bragga+Phelps+Records+Riddim"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-amber-300 hover:underline font-bold"
              >
                <span>Browse Full Catalog on YouTube</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </aside>
        </div>

        {/* Filter Bar & Search */}
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: 'all', label: `All Artists (${BRAGGA_ARTISTS.length})` },
                { id: 'bezzle', label: 'BezzlePulse Stars' },
                { id: 'heavyweights', label: 'Heavyweights' },
                { id: 'core', label: 'Core Roster' },
                { id: 'riddims', label: 'Compass · Soul Reepa · Rich Badness' },
              ] as const
            ).map((item) => {
              const active = filter === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFilter(item.id)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap transition-colors ${
                    active
                      ? 'bg-amber-400 text-[#0B1614]'
                      : 'bg-white/8 hover:bg-white/15 text-white/80 border border-white/10'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-white/45 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search artist, track, or riddim..."
              className="w-full pl-9 pr-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-amber-400"
            />
          </div>
        </div>

        {/* Full Verified Artist Grid */}
        <div className="relative z-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {filteredArtists.map((artist) => {
            const isPlaying = activeVideo.youtubeId === artist.youtubeId;
            return (
              <button
                key={artist.id}
                type="button"
                onClick={() => handleSelectArtist(artist)}
                className={`group rounded-2xl border p-3 text-left transition-all cursor-pointer flex flex-col gap-2.5 ${
                  isPlaying
                    ? 'bg-amber-400/18 border-amber-400 shadow-lg'
                    : 'bg-black/45 border-white/10 hover:border-emerald-400/50 hover:bg-white/8'
                }`}
              >
                <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black">
                  <HighResYtImage
                    src={`https://i.ytimg.com/vi/${artist.youtubeId}/hqdefault.jpg`}
                    alt={`${artist.name} — ${artist.track}`}
                    className="w-full h-full object-cover group-hover:scale-[1.04] transition-transform duration-300"
                  />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-black/80 text-amber-300 text-[10px] font-bold">
                    <Play className="w-2.5 h-2.5 fill-current" />
                    <span>{isPlaying ? 'Playing' : 'Play'}</span>
                  </span>
                </div>

                <div className="space-y-0.5 min-w-0">
                  <p className="font-display text-sm font-extrabold text-white truncate flex items-center gap-1.5">
                    <Music2 className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    <span className="truncate">{artist.name}</span>
                  </p>
                  <p className="text-xs text-emerald-200/90 truncate">{artist.track}</p>
                  <p className="text-[11px] text-white/60 truncate">{artist.riddim}</p>
                </div>
              </button>
            );
          })}
        </div>

        {filteredArtists.length === 0 && (
          <div className="relative z-10 rounded-2xl border border-dashed border-white/20 bg-black/40 p-8 text-center text-xs text-white/70">
            No matching Bragga Phelps Records artists found for &ldquo;{searchQuery}&rdquo;.
          </div>
        )}

        {/* Share Footer */}
        <div className="relative z-10 rounded-2xl bg-black/45 border border-white/12 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="text-xs text-emerald-100/85 flex items-center gap-2">
            <Flame className="w-4 h-4 text-amber-300 shrink-0" />
            <span>
              Share <strong className="text-white">Bragga Phelps Records — All {BRAGGA_ARTISTS.length} Artists &amp; Riddims</strong> worldwide
            </span>
          </div>
          <UniversalShareBar
            title="Bragga Phelps Records — Full Verified Artist Roster & Riddims"
            url="https://www.youtube.com/@BraggaPhelpsTv"
            text={`Blowing up Bragga Phelps Records (Leon "Bragga Phelps" Henriques) — Bish Meezy, Prap King, Money Pallet, Ashwell, Chronic Law, Jahvillani, Alex Mobsta, Ranico 197, Penny Don, Eminoxx, Chriso, Shabako & ${BRAGGA_ARTISTS.length} total artists!`}
            targetId="bragga-phelps-records-blowup"
            variant="compact-dark"
            showPulseLogoBtn
            onToast={onToast}
          />
        </div>
      </section>
    </div>
  );
}
