import { useState } from 'react';
import {
  Check,
  Copy,
  Disc3,
  ExternalLink,
  Flame,
  Globe,
  Instagram,
  MessageCircle,
  Pause,
  Play,
  Share2,
  ShoppingBag,
  Sparkles,
  X,
  Zap,
} from 'lucide-react';
import { HighResYtImage } from './HighResYtImage';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { UniversalShareBar } from './UniversalShareBar';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import type { SoundtrackItem } from '../types';

const KING_SWAGAH_WHATSAPP_INVITE =
  'https://chat.whatsapp.com/Fr0TLrJnL8W5yqVKr8TjN4?s=cl&p=a&iam=2';

interface KingSwagahBillboardProps {
  onToast?: (msg: string) => void;
  onPlayTrack: (track: SoundtrackItem) => void;
  onOpenKingSwagahPage: () => void;
  onTriggerGlobalBlast?: () => void;
  tracks: SoundtrackItem[];
  activeTrackId: string | null;
  isTrackPlaying: boolean;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

const KING_SWAGAH_VIDEOS = [
  {
    videoId: 'e0yY51RzudU',
    title: 'King Swagah — Harder (Official Music Video)',
    subtitle: 'KingSwagahVEVO · Flagship Anthem',
  },
  {
    videoId: 'DvDTDyMs7No',
    title: 'King Swagah — Journey (Official Music Video)',
    subtitle: 'KingSwagahVEVO · St. Mary Roots',
  },
  {
    videoId: 'ROu_bK7b4x8',
    title: 'King Swagah — Not Giving Up [Official HD]',
    subtitle: 'Akam Entertainment · Inspirational Smash',
  },
  {
    videoId: '5PQDY5pa57s',
    title: 'King Swagah — Ghetto Stars',
    subtitle: 'Prod. J Sharp · Empowerment Visual',
  },
];

const KING_SWAGAH_PHOTOS = [
  {
    url: 'https://static.wixstatic.com/media/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg/v1/fit/w_2500,h_1330,al_c/978aa7_c549381032794e738b7786e7734cac2d~mv2_d_4267_2842_s_4_2.jpg',
    alt: 'King Swagah official wide stage portrait',
  },
  {
    url: 'https://static.wixstatic.com/media/978aa7_12e3210201ba4d9e8dca8c2d045c0127~mv2.jpeg/v1/fill/w_804,h_802,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/PHOTO-2026-11-20-20-05-15.jpeg',
    alt: 'King Swagah studio & press portrait',
  },
  {
    url: 'https://static.wixstatic.com/media/978aa7_169e7f29ab194a218c9399b1f0418814~mv2.jpeg/v1/fill/w_804,h_802,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/PHOTO-2026-11-15-21-51-10.jpeg',
    alt: 'King Swagah tailored fashion & music shoot',
  },
];

export function KingSwagahBillboard({
  onToast,
  onPlayTrack,
  onOpenKingSwagahPage,
  onTriggerGlobalBlast,
  tracks,
  activeTrackId,
  isTrackPlaying,
  onTrackAnalytics,
}: KingSwagahBillboardProps) {
  const [selectedVideo, setSelectedVideo] = useState<(typeof KING_SWAGAH_VIDEOS)[number] | null>(
    null,
  );
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [inviteCopied, setInviteCopied] = useState(false);

  const handleCopyInvite = async () => {
    try {
      await navigator.clipboard?.writeText(
        `KING SWAGAH ENTERTAINMENT (((( MUSIC FOR LIFE )))) — Join our WhatsApp family for talented artists & creators: ${KING_SWAGAH_WHATSAPP_INVITE}`,
      );
      setInviteCopied(true);
      onToast?.('Copied King Swagah WhatsApp group invite link!');
      window.setTimeout(() => setInviteCopied(false), 2400);
    } catch {
      onToast?.(KING_SWAGAH_WHATSAPP_INVITE);
    }
  };

  const handleShareInvite = async () => {
    const result = await sharePulsingLogoLink(
      KING_SWAGAH_WHATSAPP_INVITE,
      'KING SWAGAH ENTERTAINMENT (((( MUSIC FOR LIFE )))) — Awesome team family! Calling all talented people out there to join the WhatsApp group:',
    );
    onToast?.(
      result === 'shared'
        ? 'Shared King Swagah Entertainment WhatsApp invite!'
        : 'Invite link copied to share!',
    );
  };

  const swagahTracks = tracks.filter(
    (t) =>
      t.artist.toLowerCase().includes('king swagah') ||
      t.id.startsWith('king-swagah-'),
  );

  const leadTrack = swagahTracks[0] || {
    id: 'king-swagah-harder',
    artist: 'King Swagah',
    title: 'Harder',
    parishOrCity: 'St. Mary / Ocho Rios, Jamaica · Florida',
    genre: 'Conscious Dancehall & Reggae · KingSwagahVEVO',
    musicCategory: 'dancehall' as const,
    bpm: 96,
    riddimStyle: 'dancehall_bounce' as const,
    featuredSpot: true,
    pairedEnvironment: 'both' as const,
    vibeNote:
      'Official KingSwagahVEVO anthem "Harder" — uplifting resilience & tailored Jamaican swagger.',
    listenUrl: 'https://www.youtube.com/watch?v=e0yY51RzudU',
    artworkUrl: 'https://i.ytimg.com/vi/e0yY51RzudU/hqdefault.jpg',
  };

  const isLeadPlaying = activeTrackId === leadTrack.id && isTrackPlaying;

  const handleBlowUpWorldwide = () => {
    onTrackAnalytics?.('billboard_blowup_king_swagah', 'King Swagah Global Viral Blast', 1);
    onToast?.('🚀 Blasting King Swagah (@KingSwagahVEVO) worldwide across BezzlePulse!');
    onTriggerGlobalBlast?.();
  };

  return (
    <div id="king-swagah-billboard" className="relative scroll-mt-24">
      <TropicalLeafCorners variant="dark" size="lg" />
      <section
        aria-label="King Swagah Viral Pulse Billboard Spotlight"
        className="panel-watermark relative overflow-hidden rounded-3xl border border-amber-400/60 bg-gradient-to-br from-[#1B1004] via-[#2B1705] to-[#081512] text-white p-6 sm:p-10 shadow-[0_24px_80px_-20px_rgba(245,158,11,0.45)]"
      >
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Hero Portrait + Official Press Stills */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-4">
            <div className="group relative w-full aspect-[4/3] rounded-2xl overflow-hidden border border-amber-400/50 bg-black shadow-2xl">
              {!heroImgFailed ? (
                <img
                  src={KING_SWAGAH_PHOTOS[0].url}
                  alt={KING_SWAGAH_PHOTOS[0].alt}
                  referrerPolicy="no-referrer"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-amber-600 via-[#1B1004] to-emerald-900" />
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent" />

              <div className="absolute inset-0 flex items-center justify-center">
                <button
                  type="button"
                  onClick={() => setSelectedVideo(KING_SWAGAH_VIDEOS[0])}
                  aria-label="Watch King Swagah Harder official video"
                  className="w-16 h-16 rounded-full bg-amber-400 hover:bg-amber-300 text-[#1A0D02] flex items-center justify-center shadow-[0_0_36px_rgba(245,158,11,0.7)] transition-transform hover:scale-110 cursor-pointer"
                >
                  <Play className="w-7 h-7 ml-0.5 fill-current" />
                </button>
              </div>

              <div className="pointer-events-none absolute bottom-3.5 left-4 right-4 space-y-0.5">
                <p className="text-xs font-medium text-amber-300">
                  Elvis Paisley · @KingSwagahVEVO · @kingswagah1
                </p>
                <p className="font-display text-lg font-bold text-white leading-tight">
                  St. Mary &amp; Ocho Rios, Jamaica · South Florida
                </p>
              </div>
            </div>

            {/* Verified Press Photos & Merch Strip */}
            <div className="grid grid-cols-3 gap-2.5">
              {KING_SWAGAH_PHOTOS.map((photo, idx) => (
                <a
                  key={photo.url}
                  href="https://www.kingswagahmusic.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative aspect-square rounded-xl overflow-hidden border border-white/15 bg-black hover:border-amber-400/70 transition-colors"
                  title={photo.alt}
                >
                  <img
                    src={photo.url}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  />
                  <span className="pointer-events-none absolute bottom-1 right-1.5 text-[10px] font-mono text-white/80 bg-black/70 px-1.5 py-0.5 rounded">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </div>
          </div>

          {/* Right Column: Editorial Feature, Playable Audio, VEVO Visuals, & Viral Blast */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-5">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-amber-300">
                <span>Pulse Billboard Spotlight</span>
                <span aria-hidden="true">·</span>
                <span>KingSwagahVEVO</span>
                <span aria-hidden="true">·</span>
                <span>kingswagahmusic.com</span>
              </div>

              <h2 className="font-display text-3xl sm:text-5xl font-black text-white tracking-tight text-balance leading-none">
                King Swagah
              </h2>

              <p className="font-display text-lg sm:text-xl font-bold text-amber-300">
                &ldquo;Harder&rdquo; · &ldquo;Journey&rdquo; · &ldquo;Not Giving Up!&rdquo; · &ldquo;Ghetto Stars&rdquo;
              </p>

              <p className="text-sm text-white/85 leading-relaxed max-w-2xl">
                St. Mary &amp; Ocho Rios sound-system descendant Elvis Paisley brings conscious, uplifting Reggae and Dancehall to the main stage — shaped by his father&rsquo;s sound system and Jack Ruby&rsquo;s musical legacy, with official VEVO videos and worldwide streaming momentum.
              </p>
            </div>

            {/* Playable Track Quick-Select Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(swagahTracks.length > 0 ? swagahTracks.slice(0, 4) : [leadTrack]).map((trk) => {
                const active = activeTrackId === trk.id && isTrackPlaying;
                return (
                  <button
                    key={trk.id}
                    type="button"
                    onClick={() => {
                      onPlayTrack(trk);
                      onTrackAnalytics?.('king_swagah_play_track', `Played King Swagah - ${trk.title}`, 1);
                    }}
                    className={`text-left p-3 rounded-xl border transition-all cursor-pointer flex items-center gap-2.5 ${
                      active
                        ? 'bg-amber-400 text-[#1A0D02] border-amber-300 shadow-lg'
                        : 'bg-black/45 hover:bg-black/70 text-white border-white/15'
                    }`}
                  >
                    {active ? (
                      <Pause className="w-4 h-4 shrink-0" />
                    ) : (
                      <Disc3 className="w-4 h-4 shrink-0 text-amber-300" />
                    )}
                    <div className="min-w-0">
                      <p className="text-xs font-bold truncate">{trk.title}</p>
                      <p
                        className={`text-[10px] truncate ${
                          active ? 'text-[#1A0D02]/80' : 'text-white/65'
                        }`}
                      >
                        {active ? 'Playing Live' : 'Play Track'}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Verified Music Videos Strip */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {KING_SWAGAH_VIDEOS.map((vid) => (
                <button
                  key={vid.videoId}
                  type="button"
                  onClick={() => setSelectedVideo(vid)}
                  className="group text-left rounded-xl overflow-hidden bg-black/50 border border-white/15 hover:border-amber-400/70 transition-all cursor-pointer"
                >
                  <div className="relative aspect-[16/9] bg-black overflow-hidden">
                    <HighResYtImage
                      src={`https://i.ytimg.com/vi/${vid.videoId}/maxresdefault.jpg`}
                      alt={vid.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-black/25 group-hover:bg-black/40 transition-colors">
                      <span className="w-8 h-8 rounded-full bg-amber-400 text-[#1A0D02] flex items-center justify-center shadow">
                        <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />
                      </span>
                    </span>
                  </div>
                  <p className="p-2 text-[11px] font-semibold text-white line-clamp-1">
                    {vid.title.replace('King Swagah — ', '')}
                  </p>
                </button>
              ))}
            </div>

            {/* Primary Viral & Hub Actions */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={handleBlowUpWorldwide}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 via-orange-400 to-rose-500 text-[#1A0D02] font-black text-xs sm:text-sm shadow-[0_0_24px_rgba(245,158,11,0.5)] hover:brightness-110 transition-all cursor-pointer whitespace-nowrap"
              >
                <Zap className="w-4 h-4 fill-current shrink-0" />
                Blow Up King Swagah Globally
              </button>

              <button
                type="button"
                onClick={() => {
                  onPlayTrack(leadTrack);
                  onTrackAnalytics?.('billboard_play_king_swagah', 'Played King Swagah Harder', 1);
                }}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#1A0D02] hover:bg-amber-200 font-bold text-xs sm:text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {isLeadPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-current" />}
                {isLeadPlaying ? 'Pause Harder' : 'Play "Harder"'}
              </button>

              <button
                type="button"
                onClick={onOpenKingSwagahPage}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer whitespace-nowrap"
              >
                <Sparkles className="w-4 h-4 text-amber-300 shrink-0" />
                Full Artist Hub
              </button>
            </div>

            {/* King Swagah Entertainment — ((( MUSIC FOR LIFE ))) WhatsApp Group Invite */}
            <div className="rounded-2xl border border-emerald-400/55 bg-gradient-to-r from-[#062e1e] via-[#0b3d28] to-[#0a231b] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-1 min-w-0">
                <p className="text-[11px] font-black uppercase tracking-[0.14em] text-emerald-300 flex items-center gap-1.5">
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  King Swagah Entertainment · ((( Music For Life )))
                </p>
                <p className="text-xs text-emerald-50/90 leading-snug">
                  Calling all talented artists, producers &amp; creators out there — join the awesome team family on WhatsApp and help share this invite!
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <a
                  href={KING_SWAGAH_WHATSAPP_INVITE}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() =>
                    onTrackAnalytics?.('king_swagah_whatsapp_join', 'Joined Music For Life WhatsApp', 1)
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#25D366] hover:bg-[#1ebe5a] text-[#052312] text-xs font-black shadow-md whitespace-nowrap"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  Join WhatsApp
                  <ExternalLink className="w-3 h-3" />
                </a>
                <button
                  type="button"
                  onClick={() => void handleShareInvite()}
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#1A0D02] text-xs font-black cursor-pointer whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share Invite
                </button>
                <button
                  type="button"
                  onClick={() => void handleCopyInvite()}
                  className="inline-flex items-center gap-1 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer whitespace-nowrap"
                >
                  {inviteCopied ? <Check className="w-3.5 h-3.5 text-emerald-300" /> : <Copy className="w-3.5 h-3.5" />}
                  {inviteCopied ? 'Copied!' : 'Copy'}
                </button>
              </div>
            </div>

            {/* Official Links & Universal Share Bar */}
            <div className="space-y-3 pt-2 border-t border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href="https://www.kingswagahmusic.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 hover:bg-black/80 border border-white/15 text-xs font-medium text-white/90 whitespace-nowrap"
                >
                  <Globe className="w-3.5 h-3.5 text-amber-300" />
                  kingswagahmusic.com
                </a>
                <a
                  href="https://orizen-global-app.skcorock.chatgpt.site/college/classroom-002?utm_source=chatgpt.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-teal-400/20 hover:bg-teal-400/35 border border-teal-400/50 text-xs font-semibold text-teal-200 whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-teal-300" />
                  Orize’n College · Classroom 002
                </a>
                <a
                  href="https://www.kingswagah.com/category/all-products"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 hover:bg-black/80 border border-white/15 text-xs font-medium text-white/90 whitespace-nowrap"
                >
                  <ShoppingBag className="w-3.5 h-3.5 text-emerald-300" />
                  Harder Merch Store
                </a>
                <a
                  href="https://www.instagram.com/kingswagah1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 hover:bg-black/80 border border-white/15 text-xs font-medium text-white/90 whitespace-nowrap"
                >
                  <Instagram className="w-3.5 h-3.5 text-rose-300" />
                  @kingswagah1
                </a>
                <a
                  href="https://open.spotify.com/artist/2SQOhyZDKeUmVJyKroisEj"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 hover:bg-black/80 border border-white/15 text-xs font-medium text-white/90 whitespace-nowrap"
                >
                  <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
                  Spotify
                </a>
                <a
                  href="https://music.apple.com/us/artist/king-swagah/312464334"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/50 hover:bg-black/80 border border-white/15 text-xs font-medium text-white/90 whitespace-nowrap"
                >
                  <Flame className="w-3.5 h-3.5 text-rose-400" />
                  Apple Music
                </a>
              </div>

              <UniversalShareBar
                title="King Swagah — Harder, Journey & Not Giving Up! (Viral Pulse Billboard)"
                url="https://bezzlepulse.tech/?artist=king-swagah&ref=BezzlePulse"
                text="Discover & stream St. Mary / Ocho Rios Reggae & Dancehall artist King Swagah (@KingSwagahVEVO) on BezzlePulse!"
                imageUrl={KING_SWAGAH_PHOTOS[0].url}
                targetId="king-swagah-billboard"
                variant="compact-dark"
                label="Share King Swagah Everywhere"
                showPulseLogoBtn
                onToast={onToast}
                onShare={(platform) =>
                  onTrackAnalytics?.('king_swagah_share', `Shared King Swagah on ${platform}`, 1)
                }
              />
            </div>
          </div>
        </div>

        {/* Inline VEVO Video Modal */}
        {selectedVideo && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedVideo.title}
            onClick={() => setSelectedVideo(null)}
            className="fixed inset-0 z-50 bg-black/88 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-4xl bg-[#0C0904] border border-amber-400/40 rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between gap-3 px-4 py-3 border-b border-white/10">
                <div className="min-w-0">
                  <p className="text-sm font-bold text-white truncate">{selectedVideo.title}</p>
                  <p className="text-xs text-amber-300 truncate">{selectedVideo.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedVideo(null)}
                  aria-label="Close King Swagah video"
                  className="w-9 h-9 rounded-lg bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <div className="aspect-[16/9] bg-black">
                <iframe
                  src={`https://www.youtube.com/embed/${selectedVideo.videoId}?autoplay=1&rel=0&modestbranding=1&playsinline=1&vq=hd1080&hd=1`}
                  title={selectedVideo.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                  className="w-full h-full border-0"
                />
              </div>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}
