import { useState } from 'react';
import {
  Crown,
  Disc3,
  ExternalLink,
  Flame,
  Globe,
  Music2,
  Play,
  Share2,
  Sparkles,
  Tv,
  Youtube,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const KHALED_VEVO_URL = 'https://www.youtube.com/@DJKhaledVEVO';
const KHALED_YOU_REMIND_ME_APPLE =
  'https://music.apple.com/us/album/you-remind-me-feat-vybz-kartel-buju-banton-bounty-killer/1836100180';

interface KhaledJamaicaVideo {
  id: string;
  title: string;
  album: string;
  year: string;
  lineup: string;
}

const KHALED_JAMAICA_VIDEOS: KhaledJamaicaVideo[] = [
  {
    id: 'GwWQxLA03yw',
    title: 'You Remind Me (Official Video)',
    album: 'Aalam of God',
    year: '2025',
    lineup: 'Vybz Kartel, Buju Banton, Bounty Killer, Mavado, RoryStoneLove & Kaylan',
  },
  {
    id: 'XLH7ZuhEgE4',
    title: 'These Streets Know My Name (TSKMN)',
    album: 'God Did',
    year: '2022',
    lineup: 'Skillibeng, Buju Banton, Capleton, Bounty Killer & Sizzla',
  },
  {
    id: 't1fqh_gmcDU',
    title: 'Where You Come From (Official Video)',
    album: 'Khaled Khaled',
    year: '2021',
    lineup: 'Buju Banton, Capleton & Bounty Killer',
  },
  {
    id: 'LJvwEuMHero',
    title: 'Holy Mountain (Official Video)',
    album: 'Father of Asahd',
    year: '2019',
    lineup: 'Buju Banton, Sizzla, Mavado & 070 Shake (August Town, JA)',
  },
  {
    id: '7kiYtFblFUo',
    title: 'DJ Khaled Talks Mavado (We The Best)',
    album: 'Onstage TV Interview',
    year: 'Classic',
    lineup: 'Onstage TV (@OnstageTVJamaica) · Brotherhood w/ Mavado',
  },
];

const JAMAICA_CONNECTIONS_TIMELINE = [
  {
    era: 'Early Selector Roots',
    title: 'Sound System Culture & Mavado',
    note: 'Built deep ties to Jamaica from his early DJ/selector days — forming a longtime brotherhood with Mavado across projects starting from Kiss the Ring & Suffering from Success.',
  },
  {
    era: '2019 · Father of Asahd',
    title: 'Holy Mountain (August Town)',
    note: 'Shot partly in Sizzla’s home community of August Town, uniting Buju Banton, Sizzla, Mavado & 070 Shake — plus Buju’s solo appearance on “Holy Ground”.',
  },
  {
    era: '2021–2022 · Khaled Khaled & God Did',
    title: 'The Blessing Behind “Aalam of God”',
    note: 'When Khaled brought his infant son Aalam to Jamaica, Buju Banton famously blessed him as “a lamb of God.” Khaled also united Skillibeng, Buju, Capleton, Bounty & Sizzla on “TSKMN”.',
  },
  {
    era: 'Aug 2025 · Aalam of God',
    title: '“You Remind Me” All-Star Anthem',
    note: 'Released Aug 28, 2025 uniting Vybz Kartel, Buju Banton, Bounty Killer, Mavado, RoryStoneLove & Kaylan Arnold on one historic track bridging Miami & Kingston.',
  },
];

interface DjKhaledJamaicaBlowupProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimBonus: () => void;
  onToast: (msg: string) => void;
}

export function DjKhaledJamaicaBlowup({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimBonus,
  onToast,
}: DjKhaledJamaicaBlowupProps) {
  const [selected, setSelected] = useState<KhaledJamaicaVideo>(
    KHALED_JAMAICA_VIDEOS[0],
  );
  const [isPlaying, setIsPlaying] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=dj-khaled-jamaica`;
    const result = await sharePulsingLogoLink(
      url,
      'WE THE BEST × JAMAICA! Explore DJ Khaled’s legendary Jamaican connections — "You Remind Me" (2025 w/ Vybz Kartel, Buju, Bounty, Mavado & RoryStoneLove), "TSKMN", "Where You Come From" & "Holy Mountain" live on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared DJ Khaled × Jamaica worldwide blow-up!'
        : 'DJ Khaled × Jamaica link copied!',
    );
  };

  return (
    <div
      id="dj-khaled-jamaica-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="DJ Khaled and His Jamaican Connections Worldwide Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#062316] via-[#13110b] to-[#2b1a04] text-white shadow-[0_24px_70px_-20px_rgba(245,197,66,0.42)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Crown className="w-4 h-4 text-emerald-400" />
                We The Best × Jamaica
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300 inline-flex items-center gap-1">
                <Globe className="w-3.5 h-3.5" />
                Miami ↔ Kingston Sound System Bridge
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              DJ Khaled &amp;{' '}
              <span className="text-[#f5c542]">Jamaica Legends</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              From early selector days and August Town shoots to{' '}
              <strong className="text-white">&ldquo;You Remind Me&rdquo; (2025)</strong>{' '}
              with <strong className="text-[#f5c542]">Vybz Kartel, Buju Banton, Bounty Killer, Mavado &amp; RoryStoneLove</strong> — celebrating every era where DJ Khaled brought Jamaica’s icons straight to global hip-hop albums.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimBonus();
                } else {
                  onOpenViralHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed
                ? 'We The Best Bonus Claimed!'
                : 'Claim +30 BP Khaled Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Worldwide
            </button>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Left: Official VEVO Player & Switcher */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4 rounded-2xl bg-black/65 border border-[#f5c542]/45 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                <Disc3 className="w-4 h-4 text-emerald-400" />
                {selected.album} ({selected.year})
              </span>
              <button
                type="button"
                onClick={() => void handleShare()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer hover:brightness-105"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share
              </button>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
              {isPlaying ? (
                <iframe
                  key={selected.id}
                  src={`https://www.youtube.com/embed/${selected.id}?autoplay=1&rel=0`}
                  title={`DJ Khaled — ${selected.title}`}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${selected.id}/hqdefault.jpg`}
                    alt={`DJ Khaled — ${selected.title}`}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-16 h-16 rounded-full bg-red-600 text-white flex items-center justify-center shadow-xl">
                      <Play className="w-7 h-7 fill-white ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-black text-center max-w-full truncate">
                      Tap to Play · {selected.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            <p className="text-[11px] text-emerald-200/90 font-semibold">
              Featuring: <span className="text-white">{selected.lineup}</span>
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {KHALED_JAMAICA_VIDEOS.map((vid) => {
                const active = vid.id === selected.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setSelected(vid);
                      setIsPlaying(true);
                    }}
                    className={`text-left px-3 py-2 rounded-xl border text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f5c542] bg-[#f5c542]/15 text-[#f5c542]'
                        : 'border-white/15 bg-white/5 hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <p className="font-black truncate flex items-center gap-1">
                      <Play className="w-3 h-3 shrink-0 fill-current" />
                      {vid.title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {vid.album} · {vid.year}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Story Timeline & Links */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="space-y-2.5">
              {JAMAICA_CONNECTIONS_TIMELINE.map((item) => (
                <div
                  key={item.era}
                  className="rounded-2xl bg-black/50 border border-white/15 p-3.5 space-y-1"
                >
                  <p className="text-[10px] font-black uppercase tracking-[0.14em] text-[#f5c542] flex items-center gap-1">
                    <Sparkles className="w-3 h-3 text-emerald-400" />
                    {item.era}
                  </p>
                  <h3 className="text-sm font-black text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-slate-300 leading-relaxed">
                    {item.note}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[#101c17] border border-emerald-400/35 p-4 space-y-3">
              <p className="text-[11px] font-black uppercase tracking-wider text-emerald-300">
                Official DJ Khaled × Jamaica Links
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href={KHALED_VEVO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Youtube className="w-3.5 h-3.5 shrink-0" />
                  DJKhaledVEVO
                </a>
                <a
                  href={KHALED_YOU_REMIND_ME_APPLE}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
                >
                  <Music2 className="w-3.5 h-3.5 shrink-0" />
                  You Remind Me
                  <ExternalLink className="w-3 h-3 shrink-0" />
                </a>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={onOpenViralHub}
                  className="py-2 px-3 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Tv className="w-3.5 h-3.5 shrink-0" />
                  Viral Videos
                </button>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  Share Story
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
