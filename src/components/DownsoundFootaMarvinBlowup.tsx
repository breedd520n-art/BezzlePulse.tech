import { useState } from 'react';
import {
  Disc3,
  ExternalLink,
  Flame,
  Mic2,
  Play,
  Scale,
  Share2,
  Sparkles,
  Tv,
  Youtube,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const SUMFEST_URL = 'https://reggaesumfest.com/';
const CITIZEN_RIGHTS_JA_URL = 'https://www.youtube.com/@CitizenRightsJamaica';
const ONSTAGE_TV_URL = 'https://www.youtube.com/@OnstageTVJamaica';
const THE_FIX_JA_URL = 'https://www.youtube.com/@TheFixJA';

interface VerifiedSpotlightClip {
  id: string;
  section: 'downsound' | 'foota' | 'marvin';
  title: string;
  channel: string;
  note: string;
}

const DOWNSOUND_FOOTA_CLIPS: VerifiedSpotlightClip[] = [
  {
    id: 'bsC-wegam9I',
    section: 'downsound',
    title: 'Joe Bogdanovich & Skatta Talk Music Industry, Sumfest & Loyalty',
    channel: 'Q MDON',
    note: 'DownSound & Reggae Sumfest',
  },
  {
    id: 'PeA8JJNzHvE',
    section: 'downsound',
    title: 'Skatta Burrell & Joe Bogdanovich Industry Debate — The Fix Podcast',
    channel: 'The Fix (@TheFixJA)',
    note: 'Industry Debate',
  },
  {
    id: 'CVATuEqPA7o',
    section: 'foota',
    title: "Foota Hype On: Joe's Sumfest, Bounty & Who Is Hot",
    channel: 'Onstage TV',
    note: 'Selector Commentary',
  },
  {
    id: 'bGE3fWoU-zY',
    section: 'foota',
    title: 'Foota Hype — State of Dancehall, Spice, Popcaan & Koffee (EP10)',
    channel: 'Round Da Way Podcast',
    note: 'Full Podcast',
  },
];

const MARVIN_POLITICS_CLIPS: VerifiedSpotlightClip[] = [
  {
    id: 'KSA0Sno5tgw',
    section: 'marvin',
    title: "From Struggle to Advocacy: Marvin 'Likkle Fyah' Edgar",
    channel: "Let's Talk Podcast (@LetsTalkPodcastJA)",
    note: 'Profile & Background',
  },
  {
    id: 'JgNEOuywmnY',
    section: 'marvin',
    title: 'Marvin & the PNP Panel Debate',
    channel: 'Citizen Rights Jamaica',
    note: 'Political Debate',
  },
  {
    id: 'pkeInqH9qKc',
    section: 'marvin',
    title: "They Took The Keys BACK: Marvin vs Government — Who's Lying?",
    channel: 'Taylad (@TaylaFeed)',
    note: 'Scrutiny & Pushback',
  },
  {
    id: 'qV5wxjz9iug',
    section: 'marvin',
    title: 'Jamaica Politics & Public Accountability Commentary',
    channel: 'Citizen Rights Jamaica',
    note: 'Civic Channel Clip',
  },
];

interface DownsoundFootaMarvinBlowupProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimBonus: () => void;
  onToast: (msg: string) => void;
}

export function DownsoundFootaMarvinBlowup({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimBonus,
  onToast,
}: DownsoundFootaMarvinBlowupProps) {
  const [entClip, setEntClip] = useState<VerifiedSpotlightClip>(
    DOWNSOUND_FOOTA_CLIPS[0],
  );
  const [entPlaying, setEntPlaying] = useState(false);

  const [polClip, setPolClip] = useState<VerifiedSpotlightClip>(
    MARVIN_POLITICS_CLIPS[0],
  );
  const [polPlaying, setPolPlaying] = useState(false);

  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=downsound-foota-marvin`;
    const result = await sharePulsingLogoLink(
      url,
      'JAMAICA CULTURE & CIVIC TALK: DownSound Entertainment (Joe Bogdanovich & Skatta Burrell · Reggae Sumfest), Foota Hype commentary & balanced debate on Marvin "Likkle Fyah" Edgar (Citizen Rights Jamaica) — live on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared DownSound, Skatta, Foota Hype & Marvin spotlight!'
        : 'Spotlight link copied!',
    );
  };

  return (
    <div
      id="downsound-foota-marvin-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="DownSound Joe Bogdanovich, Skatta Burrell, Foota Hype, and Marvin Likkle Fyah Edgar Spotlight"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-amber-400/75 bg-gradient-to-br from-[#1f1606] via-[#10141c] to-[#0a1f16] text-white shadow-[0_24px_70px_-20px_rgba(245,197,66,0.34)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Mic2 className="w-4 h-4 text-emerald-400" />
                Jamaica Entertainment &amp; Civic Talk
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">
                Sumfest · Selectors · Public Debate
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              DownSound, Skatta,{' '}
              <span className="text-[#f5c542]">Foota Hype &amp; Marvin</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              Industry voices steering <strong className="text-white">Reggae Sumfest</strong> in Montego Bay —{' '}
              <strong className="text-[#f5c542]">Joe Bogdanovich</strong> &amp;{' '}
              <strong className="text-white">Cordell &ldquo;Skatta&rdquo; Burrell</strong> — alongside selector/commentator{' '}
              <strong className="text-emerald-300">Foota Hype</strong> and a balanced look at civic commentator{' '}
              <strong className="text-white">Marvin &ldquo;Likkle Fyah&rdquo; Edgar</strong> (<em>Citizen Rights Jamaica</em>).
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
              {bonusClaimed ? 'Culture Bonus Claimed!' : 'Claim +30 BP Bonus'}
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

        {/* Two Balanced Columns: Entertainment Industry Left + Civic/Political Debate Right */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6 items-stretch">
          {/* LEFT: DownSound (Joe Bogdanovich & Skatta Burrell) + Foota Hype */}
          <article className="rounded-2xl bg-black/60 border border-[#f5c542]/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                  <Disc3 className="w-4 h-4 text-amber-400" />
                  DownSound · Skatta · Foota Hype
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#f5c542]/20 text-[#fde047] border border-[#f5c542]/40">
                  Reggae Sumfest 2025–2026
                </span>
              </div>
              <h3 className="text-xl font-black text-white">
                Joe Bogdanovich, Skatta Burrell &amp; Foota Hype
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                <strong className="text-white">DownSound Entertainment</strong> CEO{' '}
                <strong className="text-[#f5c542]">Joe Bogdanovich</strong> and Festival Director/A&amp;R{' '}
                <strong className="text-white">Cordell &ldquo;Skatta&rdquo; Burrell</strong> lead Montego Bay’s flagship{' '}
                <strong className="text-emerald-300">Reggae Sumfest</strong> (featuring Magnum title sponsorship, reggae-legend tributes, and major 2025–2026 bookings including Vybz Kartel &amp; Mavado), while outspoken selector{' '}
                <strong className="text-white">Foota Hype</strong> delivers live industry reviews and dancehall debates across <em>Onstage TV</em> and podcasts.
              </p>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
              {entPlaying ? (
                <iframe
                  key={entClip.id}
                  src={`https://www.youtube.com/embed/${entClip.id}?autoplay=1&rel=0`}
                  title={entClip.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setEntPlaying(true)}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${entClip.id}/hqdefault.jpg`}
                    alt={entClip.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-14 h-14 rounded-full bg-amber-500 text-[#071c14] flex items-center justify-center shadow-xl">
                      <Play className="w-6 h-6 fill-[#071c14] ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-[11px] font-black text-center max-w-full truncate">
                      Tap to Play · {entClip.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {DOWNSOUND_FOOTA_CLIPS.map((clip) => {
                const active = clip.id === entClip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      setEntClip(clip);
                      setEntPlaying(true);
                    }}
                    className={`text-left px-3 py-2 rounded-xl border text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f5c542] bg-[#f5c542]/15 text-[#f5c542]'
                        : 'border-white/15 bg-white/5 hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <p className="font-black truncate flex items-center gap-1">
                      <Play className="w-3 h-3 shrink-0 fill-current" />
                      {clip.title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {clip.channel} · {clip.note}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={SUMFEST_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                Sumfest
              </a>
              <a
                href={ONSTAGE_TV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                Onstage TV
              </a>
              <a
                href={THE_FIX_JA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-bold flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                The Fix JA
              </a>
            </div>
          </article>

          {/* RIGHT: Marvin "Likkle Fyah" Edgar — Balanced Jamaica Political Debate */}
          <article className="rounded-2xl bg-black/60 border border-emerald-400/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-emerald-300">
                  <Scale className="w-4 h-4 text-[#f5c542]" />
                  Jamaica Civic &amp; Political Talk
                </span>
                <span className="text-[10px] font-black px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-200 border border-emerald-400/40">
                  Multiple Perspectives
                </span>
              </div>
              <h3 className="text-xl font-black text-white">
                Marvin &ldquo;Likkle Fyah&rdquo; Edgar &mdash; Public Debate
              </h3>
              <p className="text-xs text-slate-300 leading-relaxed">
                Operating platforms including <strong className="text-white">Citizen Rights Jamaica</strong>, Marvin Edgar comments on governance, policing, housing handovers, and both the <strong className="text-white">JLP</strong> and <strong className="text-white">PNP</strong>. Coverage is polarized across Jamaican online media:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px]">
                <div className="rounded-xl bg-emerald-950/50 border border-emerald-400/25 p-2.5 text-emerald-100/90">
                  <strong className="text-emerald-300 block mb-0.5">
                    Supporters’ View
                  </strong>
                  Outlets such as <em>Let&apos;s Talk Podcast</em> and his channel audience describe him as a civic advocate pressing officials for transparency and citizen accountability.
                </div>
                <div className="rounded-xl bg-slate-900/70 border border-white/15 p-2.5 text-slate-200/90">
                  <strong className="text-amber-300 block mb-0.5">
                    Critics’ View
                  </strong>
                  Competing commentary channels (such as <em>Taylad</em>) challenge the accuracy of several viral housing/key-handover claims and urge independent verification from official sources.
                </div>
              </div>
            </div>

            <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
              {polPlaying ? (
                <iframe
                  key={polClip.id}
                  src={`https://www.youtube.com/embed/${polClip.id}?autoplay=1&rel=0`}
                  title={polClip.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              ) : (
                <button
                  type="button"
                  onClick={() => setPolPlaying(true)}
                  className="group relative w-full h-full block cursor-pointer"
                >
                  <img
                    src={`https://i.ytimg.com/vi/${polClip.id}/hqdefault.jpg`}
                    alt={polClip.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2 px-3">
                    <span className="w-14 h-14 rounded-full bg-emerald-500 text-[#051a12] flex items-center justify-center shadow-xl">
                      <Play className="w-6 h-6 fill-[#051a12] ml-0.5" />
                    </span>
                    <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-[11px] font-black text-center max-w-full truncate">
                      Tap to Play · {polClip.title}
                    </span>
                  </div>
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {MARVIN_POLITICS_CLIPS.map((clip) => {
                const active = clip.id === polClip.id;
                return (
                  <button
                    key={clip.id}
                    type="button"
                    onClick={() => {
                      setPolClip(clip);
                      setPolPlaying(true);
                    }}
                    className={`text-left px-3 py-2 rounded-xl border text-[11px] transition-colors cursor-pointer ${
                      active
                        ? 'border-[#f5c542] bg-[#f5c542]/15 text-[#f5c542]'
                        : 'border-white/15 bg-white/5 hover:bg-white/10 text-slate-200'
                    }`}
                  >
                    <p className="font-black truncate flex items-center gap-1">
                      <Play className="w-3 h-3 shrink-0 fill-current" />
                      {clip.title}
                    </p>
                    <p className="text-[10px] text-slate-400 truncate">
                      {clip.channel} · {clip.note}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <a
                href={CITIZEN_RIGHTS_JA_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                Citizen Rights
              </a>
              <button
                type="button"
                onClick={onOpenViralHub}
                className="py-2.5 px-2 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <Tv className="w-3.5 h-3.5 shrink-0" />
                Viral Hub
              </button>
              <button
                type="button"
                onClick={() => void handleShare()}
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-bold flex items-center justify-center gap-1 whitespace-nowrap cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                Share
              </button>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
