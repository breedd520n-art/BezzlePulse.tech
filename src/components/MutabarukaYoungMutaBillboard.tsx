import { useState } from 'react';
import {
  ArrowUpRight,
  Disc3,
  Flame,
  Mic2,
  Pause,
  Play,
  Radio,
  Tv,
  Zap,
} from 'lucide-react';
import type { SoundtrackItem } from '../types';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface MutabarukaYoungMutaBillboardProps {
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onPlayTrack: (track: SoundtrackItem) => void;
  onOpenMutabarukaPage: () => void;
  onOpenYoungMutaPage: () => void;
  onOpenTvShowcase?: () => void;
  onTriggerGlobalBlast?: () => void;
  onToast?: (msg: string) => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface LineageVideo {
  videoId: string;
  artist: 'Mutabaruka' | 'Young Muta (Yungg Muta)';
  title: string;
  tag: string;
  channelName: string;
  note: string;
}

const LINEAGE_VIDEOS: LineageVideo[] = [
  {
    videoId: 'Pn-f8PgLVjU',
    artist: 'Mutabaruka',
    title: 'Mutabaruka — "Dis Poem" (Def Poetry Iconic Performance)',
    tag: 'Dub Poetry Sovereign',
    channelName: 'Mutabaruka · Archive',
    note: 'Mutabaruka delivers his legendary anti-establishment manifesto uniting Kingston yard cadence, African consciousness, and lyrical fire.',
  },
  {
    videoId: '0S959lOZKDE',
    artist: 'Young Muta (Yungg Muta)',
    title: 'Yungg Muta & Imeru Tafari — "Feelings" (Official Video)',
    tag: 'Reggaeville Feature',
    channelName: 'Reggaeville',
    note: 'Grandson Young Muta (Tafari Campbell) steps forward on Reggaeville alongside Imeru Tafari, fusing roots meditation with modern youth energy.',
  },
  {
    videoId: 'V5CAA99rX_E',
    artist: 'Young Muta (Yungg Muta)',
    title: 'Yungg Muta — "Thank You Jah" (Official Music Video)',
    tag: 'YunggMutaVEVO',
    channelName: 'YunggMutaVEVO',
    note: 'From football pitches in St. Andrew to conscious Reggae visuals — Young Muta gives thanks on the mission carrying his grandfather’s torch.',
  },
  {
    videoId: 'Ga_cvOYgg3E',
    artist: 'Mutabaruka',
    title: 'Mutabaruka — "Every Time A Ear De Sound" (Alligator Classic)',
    tag: '1983 Check It! Era',
    channelName: 'Roots Dub Archive',
    note: 'Seminal 1983 roots-dub cornerstone defining how spoken-word truth moves atop heavyweight Jamaican basslines.',
  },
  {
    videoId: 'BgJtN-a_OkY',
    artist: 'Young Muta (Yungg Muta)',
    title: 'Yungg Muta — "H.I.M" (Official Lyric Video)',
    tag: 'Conscious Singjay',
    channelName: 'YunggMutaVEVO',
    note: 'Rastafari meditation, lineage acceptance, and disciplined lyrical craft representing Stony Hill & Red Hills worldwide.',
  },
  {
    videoId: 'OGBQ71FkYSA',
    artist: 'Mutabaruka',
    title: 'Mutabaruka — The Cutting Edge (IRIE FM Philosophy & Culture)',
    tag: 'Radio Icon',
    channelName: 'The Cutting Edge Archive',
    note: 'For decades, Mutabaruka’s voice on IRIE FM’s Cutting Edge shaped Caribbean and Pan-African discourse every week.',
  },
];

const JOURNEY_CHAPTERS = [
  {
    id: 'rae-town',
    era: 'Chapter 01 · Rae Town, Kingston · 1952–1983',
    heading: 'Allan Hope Becomes Mutabaruka — The Dub Poetry Pioneer',
    copy: 'Born in Rae Town, Kingston, Allan Hope adopted the Rwandan name Mutabaruka ("one who is always victorious") and revolutionized world poetry on "Check It!" (1983). With barefoot command and unshakable Pan-African truth, anthems like "Dis Poem", "Everytime I Hear de Sound", and "The People’s Court" turned spoken word into heavyweight reggae bass.',
  },
  {
    id: 'cutting-edge',
    era: 'Chapter 02 · IRIE FM · The Cutting Edge Voice',
    heading: 'Guiding Minds Across Jamaica & The Global Diaspora',
    copy: 'Beyond the studio, Mutabaruka anchored IRIE FM’s iconic late-night forum "The Cutting Edge" — bridging elders, scholars, musicians, and youth on history, Africa, liberation, and cultural pride for generations.',
  },
  {
    id: 'football-to-mic',
    era: 'Chapter 03 · Stony Hill & Red Hills, St. Andrew',
    heading: 'Grandson Young Muta (Yungg Muta): From Football Pitch to Mic',
    copy: 'Raised inside a powerhouse musical bloodline — grandson of Mutabaruka and veteran producer Charles Campbell — Tafari Campbell first chased glory on the football field with Cavalier FC, Real Mona FC, and Constant Spring FC before answering the deeper call to address world truths through conscious music.',
  },
  {
    id: 'torch-forward',
    era: 'Chapter 04 · Orize’n Global · Worldwide Rotation',
    heading: 'Two Generations, One Sound: "Omnipresent" to Worldwide Stages',
    copy: 'Now streaming on OG Radio with "Omnipresent" and lighting up YunggMutaVEVO and Reggaeville with "Thank You Jah", "Feelings" (with Imeru Tafari), and "H.I.M", Young Muta carries his grandfather’s prophetic discipline into a fresh modern singjay wave.',
  },
];

export function MutabarukaYoungMutaBillboard({
  tracks,
  activeTrackId,
  isTrackPlaying,
  onPlayTrack,
  onOpenMutabarukaPage,
  onOpenYoungMutaPage,
  onOpenTvShowcase,
  onTriggerGlobalBlast,
  onToast,
  onTrackAnalytics,
}: MutabarukaYoungMutaBillboardProps) {
  const [selectedVideo, setSelectedVideo] = useState<LineageVideo>(LINEAGE_VIDEOS[0]);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState<boolean>(false);
  const [activeChapterId, setActiveChapterId] = useState<string>(JOURNEY_CHAPTERS[2].id);

  const omnipresentTrack = tracks.find(
    (t) =>
      t.id === 'og-radio-yungg-muta-omnipresent' ||
      t.artist.toLowerCase().includes('yungg muta') ||
      t.artist.toLowerCase().includes('mutabaruka'),
  );
  const isAudioPlaying = Boolean(
    omnipresentTrack && activeTrackId === omnipresentTrack.id && isTrackPlaying,
  );
  const activeChapter =
    JOURNEY_CHAPTERS.find((c) => c.id === activeChapterId) || JOURNEY_CHAPTERS[0];

  const handleBlowUp = () => {
    onTrackAnalytics?.(
      'blowup_mutabaruka_young_muta',
      'Blow Up Mutabaruka & Grandson Young Muta Worldwide',
      1,
    );
    onToast?.(
      '🔥 Worldwide Blow-Up Activated for Mutabaruka & Grandson Young Muta (Yungg Muta)!',
    );
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="mutabaruka-young-muta-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-labelledby="mutabaruka-young-muta-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border border-amber-400/45 bg-gradient-to-br from-[#170C03] via-[#1C1408] to-[#041713] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_76px_-24px_rgba(24,14,3,0.92)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -right-28 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -left-28 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl"
        />

        <div className="relative z-10 space-y-7">
          {/* Header */}
          <header className="border-b border-white/12 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <OrizenGlobalLogo size="xs" jointLabel="OG Radio · Heritage" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-amber-300 flex items-center gap-1.5">
                  <Mic2 className="w-3.5 h-3.5 shrink-0" />
                  Generational Dub &amp; Roots Musical Journey
                </span>
              </div>

              <h2
                id="mutabaruka-young-muta-heading"
                className="font-display text-2xl sm:text-4xl lg:text-[2.65rem] font-extrabold text-white tracking-tight leading-[1.1] [text-wrap:balance]"
              >
                Mutabaruka &amp; Grandson Young Muta
              </h2>

              <p className="text-sm sm:text-base text-amber-50/85 leading-relaxed">
                From Rae Town’s pioneer of global dub poetry and{' '}
                <strong className="text-amber-300">IRIE FM’s The Cutting Edge</strong> to grandson{' '}
                <strong className="text-white">Young Muta (Yungg Muta)</strong> stepping off St.
                Andrew football pitches onto the conscious reggae stage — witness two generations
                carrying Jamaica’s prophetic voice worldwide.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {omnipresentTrack && (
                <button
                  type="button"
                  onClick={() => onPlayTrack(omnipresentTrack)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#031A14] font-extrabold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  {isAudioPlaying ? (
                    <Pause className="w-4 h-4 fill-current shrink-0" />
                  ) : (
                    <Play className="w-4 h-4 fill-current shrink-0" />
                  )}
                  {isAudioPlaying ? 'Pause “Omnipresent”' : 'Play “Omnipresent”'}
                </button>
              )}

              <button
                type="button"
                onClick={handleBlowUp}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 text-[#1A0D02] font-extrabold text-xs sm:text-sm hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shadow-[0_0_24px_rgba(245,158,11,0.45)]"
              >
                <Zap className="w-4 h-4 fill-current shrink-0" />
                Blow Up Both Worldwide
              </button>
            </div>
          </header>

          {/* Main Grid: Video Stage & Playlist + Musical Journey Chapters */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left: Video Stage & 6-Clip Selector */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-amber-400/40 bg-black shadow-2xl">
                {isPlayingEmbed ? (
                  <iframe
                    key={selectedVideo.videoId}
                    src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0&playsinline=1`}
                    title={selectedVideo.title}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setIsPlayingEmbed(true);
                      onTrackAnalytics?.(
                        `play_muta_lineage_${selectedVideo.videoId}`,
                        selectedVideo.title,
                        1,
                      );
                    }}
                    aria-label={`Play ${selectedVideo.title}`}
                    className="group relative w-full h-full block text-left cursor-pointer"
                  >
                    <HighResYtImage
                      src={`https://i.ytimg.com/vi/${selectedVideo.videoId}/hqdefault.jpg`}
                      alt={selectedVideo.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/15" />

                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-amber-400 group-hover:bg-amber-300 text-[#1A0D02] flex items-center justify-center shadow-[0_0_32px_rgba(245,158,11,0.6)] group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                      </span>
                    </span>

                    <div className="pointer-events-none absolute bottom-4 left-4 right-4 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-amber-300">
                        <span>{selectedVideo.artist}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-emerald-300">{selectedVideo.tag}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-white/75">{selectedVideo.channelName}</span>
                      </div>
                      <p className="font-display text-base sm:text-xl font-bold text-white leading-snug line-clamp-2">
                        {selectedVideo.title}
                      </p>
                      <p className="text-xs text-white/80 line-clamp-2">{selectedVideo.note}</p>
                    </div>
                  </button>
                )}
              </div>

              {/* Clip Selector Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {LINEAGE_VIDEOS.map((vid) => {
                  const active = vid.videoId === selectedVideo.videoId;
                  return (
                    <button
                      key={vid.videoId}
                      type="button"
                      onClick={() => {
                        setSelectedVideo(vid);
                        setIsPlayingEmbed(true);
                        onTrackAnalytics?.(`switch_muta_clip_${vid.videoId}`, vid.title, 1);
                      }}
                      className={`group text-left p-2.5 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                        active
                          ? 'bg-amber-400/20 border-amber-400 shadow-sm'
                          : 'bg-black/40 hover:bg-black/65 border-white/10'
                      }`}
                    >
                      <div className="relative w-16 h-11 rounded-lg overflow-hidden bg-black shrink-0 border border-white/10">
                        <HighResYtImage
                          src={`https://i.ytimg.com/vi/${vid.videoId}/hqdefault.jpg`}
                          alt={vid.title}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <Play className="w-3 h-3 text-white fill-white" />
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-[10px] font-bold uppercase tracking-wider text-amber-300 truncate">
                          {vid.artist}
                        </p>
                        <p className="text-xs font-semibold text-white line-clamp-2 leading-tight">
                          {vid.title}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Right: Musical Journey Timeline & Dedicated Page Links */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-black/40 p-5 sm:p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className="text-xs font-bold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                    <Disc3 className="w-4 h-4 shrink-0" />
                    The Musical Journey
                  </span>
                  <span className="text-[11px] font-mono text-emerald-300">Grandfather → Grandson</span>
                </div>

                {/* Chapter Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-2 gap-1.5 p-1 rounded-xl bg-white/8 border border-white/10">
                  {JOURNEY_CHAPTERS.map((ch, idx) => {
                    const active = ch.id === activeChapter.id;
                    const shortLabel =
                      idx === 0
                        ? '01. Check It! 1983'
                        : idx === 1
                          ? '02. Cutting Edge'
                          : idx === 2
                            ? '03. Young Muta'
                            : '04. Torch Forward';
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => setActiveChapterId(ch.id)}
                        className={`px-2.5 py-2 rounded-lg text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          active
                            ? 'bg-amber-400 text-[#1A0D02] font-bold shadow-sm'
                            : 'text-white/75 hover:text-white hover:bg-white/5'
                        }`}
                      >
                        {shortLabel}
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2 pt-1">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-emerald-300">
                    {activeChapter.era}
                  </p>
                  <h3 className="font-display text-xl font-bold text-white leading-snug">
                    {activeChapter.heading}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                    {activeChapter.copy}
                  </p>
                </div>

                <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="text-white/60">Elder Pioneer</span>
                    <span className="font-semibold text-amber-300 text-right">
                      Mutabaruka (Allan Hope · Rae Town)
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="text-white/60">Grandson Rising</span>
                    <span className="font-semibold text-emerald-300 text-right">
                      Young Muta / Yungg Muta (Tafari Campbell)
                    </span>
                  </div>
                  <div className="py-2 flex items-center justify-between gap-3">
                    <span className="text-white/60">Essential Works</span>
                    <span className="font-semibold text-white text-right">
                      Dis Poem · Cutting Edge · Omnipresent · Thank You Jah
                    </span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={onOpenMutabarukaPage}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-extrabold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <Flame className="w-3.5 h-3.5 shrink-0" />
                    Mutabaruka Hub
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenYoungMutaPage}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#031A14] text-xs font-extrabold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <Radio className="w-3.5 h-3.5 shrink-0" />
                    Young Muta Hub
                    <ArrowUpRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                </div>

                {onOpenTvShowcase && (
                  <button
                    type="button"
                    onClick={onOpenTvShowcase}
                    className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <Tv className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                    Watch Full Lineage on BezzlePulse TV
                  </button>
                )}
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <UniversalShareBar
              title="Mutabaruka & Grandson Young Muta (Yungg Muta) — Generational Musical Journey on BezzlePulse"
              text="From Rae Town dub poetry ('Dis Poem' & IRIE FM Cutting Edge) to grandson Young Muta ('Omnipresent' & 'Thank You Jah') — experience the Mutabaruka family legacy!"
              imageUrl="https://orizenglobal.com/assets/images/releases/yungg-muta-omnipresent-cover.png"
              targetId="mutabaruka-young-muta-billboard"
              variant="dark"
              label="Share Mutabaruka × Young Muta"
              showPulseLogoBtn
              onToast={onToast}
              onShare={(platform) =>
                onTrackAnalytics?.('share_mutabaruka_young_muta', `Shared on ${platform}`, 1)
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
