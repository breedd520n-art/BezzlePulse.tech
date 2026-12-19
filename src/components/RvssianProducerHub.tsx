import { Disc3, Award, Sliders, Volume2, ShieldCheck, Play, Zap } from 'lucide-react';
import type { SoundtrackItem } from '../types';

interface RvssianProducerHubProps {
  onPlayTrack: (track: SoundtrackItem) => void;
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onToast: (msg: string) => void;
}

export const PRODUCER_FEATURED_TRACKS: SoundtrackItem[] = [
  {
    id: 'bragga-phelps-rise-collab',
    artist: 'Bishmeezy & Marshanz (Prod. by Bragga Phelps)',
    title: 'Rise (Bragga Phelps Beat Maker Masterclass)',
    parishOrCity: 'Kingston / St. Elizabeth, Jamaica',
    genre: 'Dancehall / Reggae Producer Masterpiece',
    musicCategory: 'dancehall',
    bpm: 98,
    riddimStyle: 'trap_yard',
    featuredSpot: true,
    pairedEnvironment: 'both',
    vibeNote: 'High-energy production by Bragga Phelps featuring powerful vocal harmonies with Marshanz and Bishmeezy.',
    listenUrl: 'https://www.youtube.com/results?search_query=Bragga+Phelps+Marshanz+Bishmeezy+Rise',
  },
  {
    id: 'rvssian-life-sweet',
    artist: 'Vybz Kartel (Prod. by Rvssian)',
    title: 'Life Sweet (Head Concussion Records)',
    parishOrCity: 'Kingston / Head Concussion',
    genre: 'Dancehall Producer Masterpiece',
    musicCategory: 'dancehall',
    bpm: 102,
    riddimStyle: 'dancehall_bounce',
    featuredSpot: true,
    pairedEnvironment: 'both',
    vibeNote: 'Legendary Head Concussion production by Rvssian shaping global Dancehall history.',
    listenUrl: 'https://www.youtube.com/results?search_query=Vybz+Kartel+Life+Sweet+Rvssian',
  },
  {
    id: 'rvssian-clarks',
    artist: 'Vybz Kartel ft. Popcaan & Gaza Indu (Prod. by Rvssian)',
    title: 'Clarks (Head Concussion Records)',
    parishOrCity: 'Kingston / Head Concussion',
    genre: 'Dancehall Anthem',
    musicCategory: 'dancehall',
    bpm: 104,
    riddimStyle: 'bashment_pulse',
    featuredSpot: true,
    pairedEnvironment: 'urban',
    vibeNote: 'One of the biggest Dancehall anthems of the decade, engineered and produced by Rvssian.',
    listenUrl: 'https://www.youtube.com/results?search_query=Vybz+Kartel+Clarks+Rvssian',
  },
];

export function RvssianProducerHub({
  onPlayTrack,
  activeTrackId,
  isTrackPlaying,
  onToast,
}: RvssianProducerHubProps) {
  return (
    <section className="bg-gradient-to-br from-[#061C19] via-[#0A2E29] to-[#041412] border border-emerald-500/30 rounded-3xl p-6 sm:p-8 text-white shadow-xl space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-white/10 pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 animate-pulse" />
            <p className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
              <Award className="w-3.5 h-3.5 text-amber-400" />
              Master Producers &amp; Beat Makers · Bragga Phelps &amp; Rvssian
            </p>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Bragga Phelps, Marshanz &amp; Rvssian Hit Catalog
          </h2>
          <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
            Highlighting top-tier Jamaican beat makers and producers <strong className="text-white">Bragga Phelps</strong> (collaborating with Marshanz &amp; Bishmeezy on the anthem &ldquo;Rise&rdquo;) alongside legendary <strong className="text-white">Rvssian</strong> (Head Concussion).
          </p>
        </div>

        <div className="flex items-center gap-2 px-4 py-2 bg-black/40 border border-amber-400/30 rounded-2xl shrink-0">
          <Zap className="w-4 h-4 text-amber-400" />
          <span className="text-xs font-mono-num font-bold text-amber-300">
            Jamaica Producer Power Grid
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {PRODUCER_FEATURED_TRACKS.map((track) => {
          const active = activeTrackId === track.id && isTrackPlaying;
          const isBragga = track.id.includes('bragga');
          return (
            <div
              key={track.id}
              className={`border rounded-2xl p-4 flex flex-col justify-between gap-4 group transition-all ${
                isBragga
                  ? 'bg-gradient-to-br from-emerald-950/90 to-black border-amber-400/60 shadow-lg'
                  : 'bg-black/50 border-emerald-500/20 hover:border-amber-400'
              }`}
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold ${
                      isBragga ? 'bg-amber-400 text-black' : 'bg-amber-500 text-black'
                    }`}
                  >
                    {isBragga ? 'Bragga Phelps & Marshanz' : 'Rvssian Prod'}
                  </span>
                  <span className="text-[11px] font-mono-num text-emerald-300">
                    {track.bpm} BPM
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-white group-hover:text-amber-300 transition-colors">
                  {track.title}
                </h3>
                <p className="text-xs text-emerald-100/70">
                  {track.artist}
                </p>
                <p className="text-[11px] text-emerald-200/90 italic bg-white/5 p-2 rounded-xl">
                  {track.vibeNote}
                </p>
              </div>

              <div className="pt-2 flex items-center justify-between border-t border-white/10">
                <span className="text-[10px] text-amber-300 font-bold">
                  +$0.05 USDC / stream
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onPlayTrack(track);
                    onToast(`Playing producer master: ${track.title}`);
                  }}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    active
                      ? 'bg-amber-500 text-black'
                      : 'bg-emerald-600 hover:bg-emerald-500 text-white'
                  }`}
                >
                  <Play className={`w-3.5 h-3.5 ${active ? 'fill-black' : 'fill-white'}`} />
                  {active ? 'Playing' : 'Play Track'}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
