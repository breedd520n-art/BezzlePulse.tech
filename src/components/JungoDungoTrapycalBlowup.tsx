import { useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Flame,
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

const TRAPYCAL_VEVO_URL = 'https://www.youtube.com/@trapycalvevo2043';
const TRAPYCAL_TV_URL = 'https://www.youtube.com/@trapycaltv9131';
const TRAPYCAL_GLORY_APPLE_URL =
  'https://music.apple.com/us/album/glory/6791734413?i=6791734601&uo=4';
const JUNGO_CHANNEL_URL = 'https://www.youtube.com/@jungobossofficial8110';
const DIZZLE_JA_URL = 'https://www.youtube.com/@Dizzleja';

interface VerifiedClip {
  id: string;
  title: string;
  channel: string;
  tag: string;
}

const TRAPYCAL_VIDEOS: VerifiedClip[] = [
  {
    id: 'lSGMHhiwbz8',
    title: 'I-Octane, Trapycal — "Glory" (Official Audio)',
    channel: 'TrapycalVEVO',
    tag: '2026 Collab · ft. I-Octane & Deano Deann',
  },
  {
    id: '9fMiMla4My8',
    title: 'Trapycal — "Smile Tears" (Official Video)',
    channel: 'TrapycalVEVO',
    tag: 'Official Music Video',
  },
  {
    id: '-nD-kM6qPms',
    title: 'Trapycal, DJ Treasure — "Jah" (Official Audio)',
    channel: 'TrapycalVEVO',
    tag: 'Official Audio',
  },
  {
    id: '9632m-B9QTU',
    title: 'Trapycal — "Bumpa Shake" (Official Music Video)',
    channel: 'TrapycalVEVO',
    tag: 'Official Music Video',
  },
  {
    id: 'cVy8srIhJf8',
    title: 'Trapycal — "Peace Inna Bull Bay" ft. D’Tall Boss',
    channel: 'TrapycalVEVO',
    tag: 'Bull Bay Anthem',
  },
  {
    id: 'b3LqOFeQBek',
    title: 'Trapycal — "Money Tree Remix Promo" (#drift riddim)',
    channel: 'Trapycal TV',
    tag: 'Money Tree Remix',
  },
];

const JUNGO_VIDEOS: VerifiedClip[] = [
  {
    id: 'ra9uXzXHWBI',
    title: 'JUNGO DUNGO — "Gyal Wine Up" (Soca Dance)',
    channel: 'Yawd Boss Movement',
    tag: 'Dance & Energy',
  },
  {
    id: 'WsLkBTVMl_4',
    title: 'JUNGO DUNGO Boss Review — Ermack 300 Song Village',
    channel: 'Dizzle JA',
    tag: '300 Family Link',
  },
  {
    id: 'jx25zbcm3CM',
    title: 'Juggz Lawd & Dizzle JA 300 @ All White Poolparty (ft. Bish Meezy & Jungo Dungo)',
    channel: 'Dizzle JA',
    tag: 'Live Poolparty',
  },
  {
    id: 'H-KrZAUxEvQ',
    title: 'Real Talk — Jungo Dungo Boss',
    channel: 'Jungo Boss Official',
    tag: 'Official Channel',
  },
  {
    id: 'rhwrk6u2fos',
    title: 'Real Talk — "Nothing Like a Real Mother"',
    channel: 'Jungo Boss Official',
    tag: 'Official Channel',
  },
  {
    id: '0OUgJI6VrZc',
    title: 'Jungo Boss Official — Talking About Shaggy',
    channel: 'Jungo Boss Official',
    tag: 'Viral Commentary',
  },
];

interface JungoDungoTrapycalBlowupProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimDualBonus: () => void;
  onToast: (msg: string) => void;
}

export function JungoDungoTrapycalBlowup({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimDualBonus,
  onToast,
}: JungoDungoTrapycalBlowupProps) {
  const [trapycalActive, setTrapycalActive] = useState<VerifiedClip>(
    TRAPYCAL_VIDEOS[0],
  );
  const [trapycalPlaying, setTrapycalPlaying] = useState(false);

  const [jungoActive, setJungoActive] = useState<VerifiedClip>(JUNGO_VIDEOS[0]);
  const [jungoPlaying, setJungoPlaying] = useState(false);

  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=jungo-dungo-trapycal`;
    const result = await sharePulsingLogoLink(
      url,
      'DOUBLE BLOW-UP ON BEZZLEPULSE! Stream Trapycal × I-Octane — "GLORY" (2026) on TrapycalVEVO & catch Jungo Dungo Boss (@jungobossofficial8110) with the Dizzle JA / Bish Meezy 300 family!',
    );
    onToast(
      result === 'shared'
        ? 'Shared Jungo Dungo & Trapycal × I-Octane blow-up!'
        : 'Jungo Dungo & Trapycal spotlight link copied!',
    );
  };

  return (
    <div
      id="jungo-dungo-trapycal-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Jungo Dungo Boss and Trapycal featuring I-Octane Glory Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#0c1f1a] via-[#141118] to-[#261209] text-white shadow-[0_24px_70px_-20px_rgba(245,197,66,0.36)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Sparkles className="w-4 h-4 text-emerald-400" />
                Double Artist Blow-Up
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">
                TrapycalVEVO × I-Octane &amp; Jungo Boss Official
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Jungo Dungo &amp;{' '}
              <span className="text-[#f5c542]">Trapycal</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              Found both! <strong className="text-white">Trapycal</strong> teamed up with{' '}
              <strong className="text-[#f5c542]">I-Octane &amp; Deano Deann</strong> on the 2026 collab single{' '}
              <strong className="text-emerald-300">&ldquo;GLORY&rdquo;</strong> (plus his Money Tree Remix!), and{' '}
              <strong className="text-white">Jungo Dungo Boss</strong> (`@jungobossofficial8110`) links right into the{' '}
              <strong className="text-[#f5c542]">Dizzle JA, Ermack &amp; Bish Meezy 300</strong> movement.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimDualBonus();
                } else {
                  onOpenViralHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed
                ? 'Dual Bonus Claimed!'
                : 'Claim +30 BP Dual Bonus'}
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Both Worldwide
            </button>
          </div>
        </div>

        {/* Side-by-Side Verified Blow-Up Columns */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
          {/* LEFT: TRAPYCAL (TrapycalVEVO) x I-OCTANE — "GLORY" */}
          <article className="rounded-2xl bg-black/60 border border-emerald-400/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-emerald-300">
                  <Disc3 className="w-4 h-4 text-[#f5c542]" />
                  Trapycal · @trapycalvevo2043
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
                  2026 I-Octane Collab
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Trapycal × I-Octane &mdash; &ldquo;GLORY&rdquo;
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Verified official collaboration between <strong className="text-white">I-Octane, Trapycal &amp; Deano Deann</strong>, released on Apple Music (2026) and <strong className="text-white">TrapycalVEVO</strong> — alongside Trapycal’s Bull Bay visuals, DJ Treasure collab &ldquo;Jah&rdquo;, and a Money Tree Remix promo!
              </p>
            </div>

            {/* Click-to-Load Player */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
              {trapycalPlaying ? (
                <iframe
                  key={trapycalActive.id}
                  src={`https://www.youtube.com/embed/${trapycalActive.id}?autoplay=1&rel=0`}
                  title={trapycalActive.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setTrapycalPlaying(true)}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${trapycalActive.id}/hqdefault.jpg`}
                    alt={trapycalActive.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-14 h-14 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-xl">
                      <Play className="w-6 h-6 fill-white ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-[11px] font-black text-center max-w-full truncate">
                      Tap to Play · {trapycalActive.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Video Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {TRAPYCAL_VIDEOS.map((vid) => {
                const active = vid.id === trapycalActive.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setTrapycalActive(vid);
                      setTrapycalPlaying(true);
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
                      {vid.channel} · {vid.tag}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Official Links */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={TRAPYCAL_GLORY_APPLE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Music2 className="w-3.5 h-3.5 shrink-0" />
                GLORY (Apple)
              </a>
              <a
                href={TRAPYCAL_VEVO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                TrapycalVEVO
              </a>
              <a
                href={TRAPYCAL_TV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-bold flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                Trapycal TV
              </a>
            </div>
          </article>

          {/* RIGHT: JUNGO DUNGO BOSS (Jungo Boss Official) */}
          <article className="rounded-2xl bg-black/60 border border-[#f5c542]/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  Jungo Dungo · @jungobossofficial8110
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#f5c542]/20 text-[#fde047] border border-[#f5c542]/40">
                  300 Family &amp; Real Talk
                </span>
              </div>
              <h3 className="text-xl sm:text-2xl font-black text-white">
                Jungo Dungo Boss &mdash; Live &amp; Real Talk
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Straight from <strong className="text-white">Jungo Boss Official</strong> &amp; the <strong className="text-[#f5c542]">Dizzle JA / Ermack / Bish Meezy 300</strong> crew — featuring &ldquo;Gyal Wine Up&rdquo;, live All White Poolparty footage, music reviews, and viral real-talk clips now blown up worldwide!
              </p>
            </div>

            {/* Click-to-Load Player */}
            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
              {jungoPlaying ? (
                <iframe
                  key={jungoActive.id}
                  src={`https://www.youtube.com/embed/${jungoActive.id}?autoplay=1&rel=0`}
                  title={jungoActive.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setJungoPlaying(true)}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${jungoActive.id}/hqdefault.jpg`}
                    alt={jungoActive.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-14 h-14 rounded-full bg-amber-500 text-[#071c14] flex items-center justify-center shadow-xl">
                      <Play className="w-6 h-6 fill-[#071c14] ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-[11px] font-black text-center max-w-full truncate">
                      Tap to Play · {jungoActive.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            {/* Video Switcher */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {JUNGO_VIDEOS.map((vid) => {
                const active = vid.id === jungoActive.id;
                return (
                  <button
                    key={vid.id}
                    type="button"
                    onClick={() => {
                      setJungoActive(vid);
                      setJungoPlaying(true);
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
                      {vid.channel} · {vid.tag}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Official Links */}
            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={JUNGO_CHANNEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                Jungo Boss
              </a>
              <a
                href={DIZZLE_JA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                Dizzle JA
              </a>
              <button
                type="button"
                onClick={() => void handleShare()}
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-bold flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                Share Both
              </button>
            </div>
          </article>
        </div>

        {/* Footer Quick Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4 text-xs text-slate-300">
          <span>
            Also linked to <strong className="text-white">DJ Rella &amp; Fire Flames ft. Trapical — &ldquo;Tun Tun Wasp&rdquo;</strong> &amp; <strong className="text-[#f5c542]">Stone Love / Jungu Dungo</strong> inside the Selectors Showcase.
          </span>
          <button
            type="button"
            onClick={onOpenViralHub}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black cursor-pointer whitespace-nowrap"
          >
            <Tv className="w-3.5 h-3.5 shrink-0" />
            Open Viral Videos Hub
          </button>
        </div>
      </section>
    </div>
  );
}
