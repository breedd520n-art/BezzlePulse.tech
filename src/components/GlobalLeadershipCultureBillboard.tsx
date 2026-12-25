import { useState } from 'react';
import {
  Award,
  Flame,
  Globe,
  Landmark,
  Newspaper,
  Play,
  Sparkles,
  Tv,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { OrizenGlobalLogo } from './OrizenGlobalLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';

interface GlobalLeadershipCultureBillboardProps {
  onToast?: (msg: string) => void;
  onOpenNewsHub?: () => void;
  onOpenLeaderTv?: (videoId: string) => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface LeaderVideo {
  videoId: string;
  title: string;
  channelName: string;
  durationLabel: string;
}

interface LeaderProfile {
  id: 'holness' | 'grange' | 'traore' | 'live2lead';
  name: string;
  shortTitle: string;
  office: string;
  nation: string;
  headline: string;
  summary: string;
  keyPillars: Array<{ label: string; value: string }>;
  accentClass: string;
  tvCatalogId: string;
  videos: LeaderVideo[];
}

const LEADER_PROFILES: LeaderProfile[] = [
  {
    id: 'holness',
    name: 'Most Hon. Dr. Andrew Holness',
    shortTitle: 'PM Jamaica',
    office: 'Prime Minister of Jamaica · ON, PC, MP',
    nation: 'Kingston, Jamaica',
    headline: 'Building a Resilient, Modern & Globally Connected Jamaica',
    summary:
      'Leading Jamaica’s macroeconomic turnaround, major highway & national infrastructure expansion, youth digital skills, and proud representation across CARICOM and the United Nations — championing peace, productivity, and global Jamaican excellence.',
    keyPillars: [
      { label: 'National Vision', value: 'Economic Growth · Infrastructure · Digital Transformation' },
      { label: 'Global Voice', value: 'UN General Assembly · CARICOM & Diaspora Partnership' },
      { label: 'Island Pride', value: 'Independence & Emancipation National Addresses' },
    ],
    accentClass: 'text-emerald-300',
    tvCatalogId: 'tv-yt-pm-holness-jamaica',
    videos: [
      {
        videoId: 'MzwSMtlUCWM',
        title: 'Prime Minister Andrew Holness — Independence Message',
        channelName: 'Andrew Michael Holness /JM',
        durationLabel: 'Official Address',
      },
      {
        videoId: 'EfWxmERROfU',
        title: 'Prime Minister Andrew Holness — Emancipation Day Message',
        channelName: 'Andrew Michael Holness /JM',
        durationLabel: 'National Message',
      },
      {
        videoId: 'FyPcdRYJJYY',
        title: 'Prime Minister Dr. Andrew Holness at the UN General Assembly',
        channelName: 'Jamaica Information Service',
        durationLabel: 'Global Summit',
      },
      {
        videoId: 'NGxrTZ58Jo8',
        title: 'PM Andrew Holness Keynote — Opening Ceremony of Expo Jamaica',
        channelName: 'Jamaica Information Service',
        durationLabel: 'Expo Keynote',
      },
    ],
  },
  {
    id: 'grange',
    name: 'Hon. Olivia “Babsy” Grange',
    shortTitle: 'Babsy Grange',
    office: 'Minister of Culture, Gender, Entertainment & Sport · OJ, CD, MP',
    nation: 'Kingston, Jamaica',
    headline: 'Championing Reggae, Dancehall, Heritage & World-Beating Sport',
    summary:
      'From pioneering Jamaican music management to stewarding UNESCO Reggae heritage, Reggae Month, Reggae Sumfest growth, cultural industries protection, and world-champion Jamaican athletes & Sunshine Girls — Olivia "Babsy" Grange keeps Jamaica’s culture shining worldwide.',
    keyPillars: [
      { label: 'Culture & Music', value: 'UNESCO Reggae Heritage · Reggae Month · Entertainment Industry' },
      { label: 'Sports Excellence', value: 'Sunshine Girls · Track & Field · Athlete Welfare Fund' },
      { label: 'Roots Legacy', value: 'Artist Mentor · Specs/Shang Pioneer · Nation Builder' },
    ],
    accentClass: 'text-amber-300',
    tvCatalogId: 'tv-yt-babsy-grange-culture',
    videos: [
      {
        videoId: '32XovboK1WY',
        title: 'Minister Olivia "Babsy" Grange Speaks on Growth of Reggae Sumfest',
        channelName: 'Jamaica Cultural Broadcast',
        durationLabel: 'Culture Feature',
      },
      {
        videoId: 'I7Sg3wdacLM',
        title: 'Hon. Olivia "Babsy" Grange with the Sunshine Girls & PM Andrew Holness',
        channelName: 'Sports & Culture Wire',
        durationLabel: 'National Pride',
      },
      {
        videoId: 'NYfWtqQ60Og',
        title: 'Hon. Olivia "Babsy" Grange Live at Reggae Sumfest',
        channelName: 'Sunsplash Media',
        durationLabel: 'Festival Stage',
      },
      {
        videoId: '_d6YMBxxq84',
        title: 'Minister Olivia Babsy Grange — TVJ Entertainment Report Interview',
        channelName: 'Television Jamaica',
        durationLabel: 'Full Interview',
      },
    ],
  },
  {
    id: 'traore',
    name: 'Capt. Ibrahim Traoré',
    shortTitle: 'Capt. Ibrahim Traoré',
    office: 'President of Burkina Faso · Pan-African Revolutionary Leader',
    nation: 'Ouagadougou, Burkina Faso · Africa',
    headline: 'Sovereignty, Agriculture, Youth Science & Pan-African Dignity',
    summary:
      'Capturing the imagination of youth across Africa, Jamaica, and the global Diaspora, Captain Ibrahim Traoré leads Burkina Faso’s drive for agricultural self-sufficiency, local resource beneficiation, grassroots industrialization, and fearless African unity.',
    keyPillars: [
      { label: 'Food Sovereignty', value: 'Modern Mechanized Farming & Domestic Agro-Industry' },
      { label: 'Youth & Engineering', value: 'Empowering Young Builders, Scientists & Inventors' },
      { label: 'Pan-African Unity', value: 'Resource Sovereignty · Sankara Heritage · Self-Reliance' },
    ],
    accentClass: 'text-rose-300',
    tvCatalogId: 'tv-yt-ibrahim-traore-africa',
    videos: [
      {
        videoId: 'ihEd_AaK4VA',
        title: 'Ibrahim Traoré’s Bold Stand — A Message Africa Needs to Hear (English)',
        channelName: 'Voices of Africa',
        durationLabel: 'Translated Speech',
      },
      {
        videoId: 'vmmhNBjwBaU',
        title: 'The Vision of Captain Ibrahim Traoré — Young Leader of Burkina Faso',
        channelName: 'Infographics Africa',
        durationLabel: 'Speech Analysis',
      },
      {
        videoId: 'PmklPKIKu8w',
        title: 'From Struggle to Strength: Captain Ibrahim Traoré’s Burkina Faso',
        channelName: 'Love Africa',
        durationLabel: 'Documentary',
      },
      {
        videoId: 'WzXzQ5LZz6w',
        title: 'Ibrahim Traoré Launches Training Programs for Modern Agricultural Tech',
        channelName: 'Agriculture & Development',
        durationLabel: 'Agro Vision',
      },
    ],
  },
  {
    id: 'live2lead',
    name: 'Live2Lead Jamaica Summit',
    shortTitle: 'Live2Lead Jamaica',
    office: 'John Maxwell Leadership Simulcast · Kingston & Resort Series',
    nation: 'Jamaica · Worldwide Simulcast',
    headline: 'Developing World-Class Leaders Across Jamaica & the Diaspora',
    summary:
      'Connecting Jamaican executives, entrepreneurs, creatives, and community builders with Maxwell Leadership laws of growth — spotlighting verified Live2Lead Jamaica video reels and keynote highlights.',
    keyPillars: [
      { label: 'Maxwell Principles', value: 'Laws of Leadership · Growth & Legacy Building' },
      { label: 'Jamaica Network', value: 'Island Business Leaders · Resort & Executive Summits' },
      { label: 'Verified Media', value: 'Live2LeadJamaica Official Channel & TrailBlazers TV' },
    ],
    accentClass: 'text-sky-300',
    tvCatalogId: 'tv-live2lead-jamaica-official',
    videos: [
      {
        videoId: '-yumDfmNf-Q',
        title: 'Live2Lead Jamaica — Official Event Video',
        channelName: 'Live2LeadJamaica 🇯🇲',
        durationLabel: 'Official Reel',
      },
      {
        videoId: 'wyKMCnHyyWY',
        title: 'Laws of Leadership · Live2Lead John Maxwell Inspiring Leaders',
        channelName: 'The TrailBlazers with Tamara McKayle TV',
        durationLabel: 'Leadership Highlight',
      },
      {
        videoId: 'eXN20DLUkCA',
        title: 'Why Most Leaders Fail (And How to Avoid It) · Dr. Stephen Crawford & Erica McKenzie',
        channelName: 'Live2Lead TV',
        durationLabel: 'Keynote Session',
      },
    ],
  },
];

export function GlobalLeadershipCultureBillboard({
  onToast,
  onOpenNewsHub,
  onOpenLeaderTv,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: GlobalLeadershipCultureBillboardProps) {
  const [activeLeaderId, setActiveLeaderId] = useState<LeaderProfile['id']>('holness');
  const [activeVideoIdx, setActiveVideoIdx] = useState<number>(0);
  const [isPlayingEmbed, setIsPlayingEmbed] = useState<boolean>(false);

  const activeLeader =
    LEADER_PROFILES.find((l) => l.id === activeLeaderId) || LEADER_PROFILES[0];
  const activeVideo = activeLeader.videos[activeVideoIdx] || activeLeader.videos[0];

  const handleSelectLeader = (id: LeaderProfile['id']) => {
    setActiveLeaderId(id);
    setActiveVideoIdx(0);
    setIsPlayingEmbed(false);
  };

  const handleBlowUp = () => {
    onTrackAnalytics?.(
      'blowup_jamaica_pan_africa_leadership',
      'Blow Up PM Holness, Babsy Grange & Capt. Ibrahim Traoré Worldwide',
      1,
    );
    onToast?.(
      '🌍 Worldwide Spotlight Live: PM Andrew Holness, Hon. Olivia "Babsy" Grange & Capt. Ibrahim Traoré!',
    );
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="jamaica-pan-african-leadership-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-labelledby="jamaica-africa-leadership-heading"
        className="modern-shell relative overflow-hidden rounded-3xl border border-emerald-400/45 bg-gradient-to-br from-[#061812] via-[#0B231A] to-[#1A1003] text-white p-5 sm:p-8 lg:p-10 shadow-[0_28px_76px_-24px_rgba(4,24,18,0.92)]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-28 -left-28 w-80 h-80 rounded-full bg-emerald-500/15 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-28 w-80 h-80 rounded-full bg-amber-500/15 blur-3xl"
        />

        <div className="relative z-10 space-y-7">
          {/* Header */}
          <header className="border-b border-white/12 pb-6 flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <div className="flex flex-wrap items-center gap-3">
                <OrizenGlobalLogo size="xs" jointLabel="World & Culture Summit" />
                <span className="text-xs font-semibold uppercase tracking-[0.18em] text-emerald-300 flex items-center gap-1.5">
                  <Landmark className="w-3.5 h-3.5 shrink-0" />
                  Jamaica × Burkina Faso · Pan-African Leadership Wire
                </span>
              </div>

              <h2
                id="jamaica-africa-leadership-heading"
                className="font-display text-2xl sm:text-4xl lg:text-[2.55rem] font-extrabold text-white tracking-tight leading-[1.1] [text-wrap:balance]"
              >
                PM Andrew Holness · Babsy Grange · Capt. Ibrahim Traoré
              </h2>

              <p className="text-sm sm:text-base text-emerald-50/85 leading-relaxed">
                Spotlighting Jamaican national governance &amp; cultural stewardship alongside
                Burkina Faso’s transformative Pan-African movement — uniting diaspora pride,
                Reggae &amp; sports diplomacy, youth innovation, and self-reliance.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              {onOpenNewsHub && (
                <button
                  type="button"
                  onClick={onOpenNewsHub}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#061812] hover:bg-emerald-100 font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Newspaper className="w-4 h-4 shrink-0" />
                  Full News Dossier
                </button>
              )}

              <button
                type="button"
                onClick={handleBlowUp}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-emerald-400 via-amber-400 to-rose-500 text-[#071A10] font-extrabold text-xs sm:text-sm hover:brightness-110 transition-all cursor-pointer whitespace-nowrap shadow-[0_0_24px_rgba(52,211,153,0.45)]"
              >
                <Zap className="w-4 h-4 fill-current shrink-0" />
                Blow Up Leaders Worldwide
              </button>
            </div>
          </header>

          {/* 4-Leader / Summit Selector Tabs */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {LEADER_PROFILES.map((leader) => {
              const active = leader.id === activeLeader.id;
              return (
                <button
                  key={leader.id}
                  type="button"
                  onClick={() => handleSelectLeader(leader.id)}
                  className={`text-left p-4 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between gap-2 ${
                    active
                      ? 'bg-white/12 border-amber-400 shadow-[0_12px_30px_-10px_rgba(245,158,11,0.45)]'
                      : 'bg-black/35 hover:bg-black/55 border-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-[11px] font-bold uppercase tracking-wider ${leader.accentClass}`}>
                      {leader.nation}
                    </span>
                    {active && (
                      <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded bg-amber-400 text-[#1A0D02] font-bold">
                        Active
                      </span>
                    )}
                  </div>
                  <div>
                    <h3 className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                      {leader.name}
                    </h3>
                    <p className="text-xs text-white/70 line-clamp-1">{leader.office}</p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Main Split Feature: Video Player + Dossier */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
            {/* Left: Video Player & Clips */}
            <div className="lg:col-span-7 flex flex-col justify-between gap-4">
              <div className="relative aspect-video w-full rounded-2xl overflow-hidden border border-emerald-400/40 bg-black shadow-2xl">
                {isPlayingEmbed ? (
                  <iframe
                    key={activeVideo.videoId}
                    src={`https://www.youtube.com/embed/${activeVideo.videoId}?autoplay=1&rel=0&playsinline=1`}
                    title={activeVideo.title}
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
                        `play_leader_${activeLeader.id}_${activeVideo.videoId}`,
                        activeVideo.title,
                        1,
                      );
                    }}
                    aria-label={`Play ${activeVideo.title}`}
                    className="group relative w-full h-full block text-left cursor-pointer"
                  >
                    <HighResYtImage
                      src={`https://i.ytimg.com/vi/${activeVideo.videoId}/hqdefault.jpg`}
                      alt={activeVideo.title}
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-500"
                    />
                    <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/15" />

                    <span className="absolute inset-0 flex items-center justify-center">
                      <span className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-emerald-400 group-hover:bg-emerald-300 text-[#051C14] flex items-center justify-center shadow-[0_0_32px_rgba(52,211,153,0.55)] group-hover:scale-110 transition-transform">
                        <Play className="w-7 h-7 sm:w-8 sm:h-8 ml-1 fill-current" />
                      </span>
                    </span>

                    <div className="pointer-events-none absolute bottom-4 left-4 right-4 space-y-1">
                      <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-emerald-300">
                        <span>{activeLeader.shortTitle}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-amber-300">{activeVideo.durationLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span className="text-white/75">{activeVideo.channelName}</span>
                      </div>
                      <p className="font-display text-base sm:text-xl font-bold text-white leading-snug line-clamp-2">
                        {activeVideo.title}
                      </p>
                    </div>
                  </button>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {activeLeader.videos.map((vid, idx) => {
                  const selected = idx === activeVideoIdx;
                  return (
                    <button
                      key={vid.videoId}
                      type="button"
                      onClick={() => {
                        setActiveVideoIdx(idx);
                        setIsPlayingEmbed(true);
                      }}
                      className={`group flex items-center gap-2.5 p-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                        selected
                          ? 'bg-emerald-400/20 border-emerald-400 shadow-sm'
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
                          {vid.durationLabel}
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

            {/* Right: Leader Profile Dossier & Global Actions */}
            <div className="lg:col-span-5 flex flex-col justify-between gap-5 rounded-2xl border border-white/12 bg-black/40 p-5 sm:p-6">
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <span className={`text-xs font-bold uppercase tracking-wider flex items-center gap-1.5 ${activeLeader.accentClass}`}>
                    <Award className="w-4 h-4 shrink-0" />
                    Official Spotlight Dossier
                  </span>
                  <span className="text-[11px] font-mono text-white/65">{activeLeader.nation}</span>
                </div>

                <div className="space-y-2">
                  <p className="text-xs font-semibold text-amber-300">{activeLeader.office}</p>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-white leading-snug">
                    {activeLeader.headline}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/85 leading-relaxed">
                    {activeLeader.summary}
                  </p>
                </div>

                <div className="divide-y divide-white/10 border-y border-white/10 text-xs">
                  {activeLeader.keyPillars.map((pillar) => (
                    <div key={pillar.label} className="py-2.5 flex items-start justify-between gap-3">
                      <span className="text-white/60 shrink-0">{pillar.label}</span>
                      <span className="font-semibold text-white text-right">{pillar.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                {onOpenLeaderTv && (
                  <button
                    type="button"
                    onClick={() => onOpenLeaderTv(activeLeader.tvCatalogId)}
                    className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-extrabold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <Tv className="w-3.5 h-3.5 shrink-0" />
                    Watch on BezzlePulse TV
                  </button>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleBlowUp}
                    className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-emerald-400 hover:bg-emerald-300 text-[#051C14] text-xs font-extrabold cursor-pointer whitespace-nowrap transition-colors"
                  >
                    <Flame className="w-3.5 h-3.5 shrink-0" />
                    Blast Worldwide
                  </button>

                  {onOpenNewsHub && (
                    <button
                      type="button"
                      onClick={onOpenNewsHub}
                      className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold cursor-pointer whitespace-nowrap transition-colors"
                    >
                      <Globe className="w-3.5 h-3.5 text-emerald-300 shrink-0" />
                      News &amp; World Hub
                    </button>
                  )}
                </div>

                <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-start gap-2.5 text-xs text-white/80">
                  <Sparkles className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
                  <span>
                    Quick Switch:{' '}
                    <button
                      type="button"
                      onClick={() => handleSelectLeader('holness')}
                      className="underline hover:text-emerald-300 font-semibold cursor-pointer"
                    >
                      PM Andrew Holness
                    </button>
                    {' · '}
                    <button
                      type="button"
                      onClick={() => handleSelectLeader('grange')}
                      className="underline hover:text-amber-300 font-semibold cursor-pointer"
                    >
                      Babsy Grange
                    </button>
                    {' · '}
                    <button
                      type="button"
                      onClick={() => handleSelectLeader('traore')}
                      className="underline hover:text-rose-300 font-semibold cursor-pointer"
                    >
                      Capt. Ibrahim Traoré
                    </button>
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-white/10">
            <UniversalShareBar
              title="PM Andrew Holness · Hon. Olivia 'Babsy' Grange · Capt. Ibrahim Traoré — Jamaica & Pan-African Spotlight"
              text="Spotlight on Jamaica’s Prime Minister Andrew Holness, Culture Minister Olivia 'Babsy' Grange, and Burkina Faso’s Pan-African visionary Capt. Ibrahim Traoré on BezzlePulse!"
              imageUrl={`https://i.ytimg.com/vi/${activeVideo.videoId}/hqdefault.jpg`}
              targetId="jamaica-pan-african-leadership-billboard"
              variant="dark"
              label="Share Jamaica & Africa Leadership Spotlight"
              showPulseLogoBtn
              onToast={onToast}
              onShare={(platform) =>
                onTrackAnalytics?.('share_jamaica_africa_leadership', `Shared on ${platform}`, 1)
              }
            />
          </div>
        </div>
      </section>
    </div>
  );
}
