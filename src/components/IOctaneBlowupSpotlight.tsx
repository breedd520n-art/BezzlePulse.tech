import { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Crown,
  Disc3,
  ExternalLink,
  Flame,
  Instagram,
  MapPin,
  Music2,
  Play,
  Share2,
  Tv,
  Youtube,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const IOCTANE_PHOTO = '/assets/aistudio/FB_IMG_1798111721489_ce197ae6.jpg';
const IOCTANE_YOUTUBE_CHANNEL = 'https://www.youtube.com/@IOctaneOfficial';
const IOCTANE_INSTAGRAM = 'https://www.instagram.com/realioctane/';
const IOCTANE_APPLE_ARTIST =
  'https://music.apple.com/us/artist/i-octane/274294781?uo=4';
const IOCTANE_GOD_AND_I_URL =
  'https://music.apple.com/us/album/god-i/1804750025?uo=4';

interface VerifiedVideo {
  id: string;
  title: string;
  subtitle: string;
  year: string;
}

const VERIFIED_VIDEOS: VerifiedVideo[] = [
  {
    id: 'lSGMHhiwbz8',
    title: 'Glory (ft. Trapycal)',
    subtitle: 'Official Audio · TrapycalVEVO & Deano Deann',
    year: '2026',
  },
  {
    id: 'CDK3k9nS92w',
    title: 'Lose A Friend',
    subtitle: 'Official Video · Classic Anthem',
    year: '2009',
  },
  {
    id: 'SUL0r9ndWNQ',
    title: 'My Life',
    subtitle: 'Official Video · Conquer The Globe',
    year: '2014',
  },
  {
    id: 'lrlH8aJrApA',
    title: 'Puff It',
    subtitle: 'Official Video · @IOctaneOfficial',
    year: 'Classic',
  },
  {
    id: 'tPT5_VkQpeA',
    title: 'L.O.V.E. Y.O.U.',
    subtitle: 'Official HD Video · Crying to the Nation',
    year: '2012',
  },
  {
    id: 'g_zZ2-mQf5M',
    title: 'Buss A Blank',
    subtitle: 'Official Music Video HD',
    year: 'Classic',
  },
  {
    id: '1Ck0nfGD6zE',
    title: 'Topic of the Day',
    subtitle: 'Faithful Riddim',
    year: 'Classic',
  },
];

interface AlbumEntry {
  title: string;
  year: string;
  tracks: number;
  note: string;
  url: string;
}

const VERIFIED_ALBUMS: AlbumEntry[] = [
  {
    title: 'God & I',
    year: '2025',
    tracks: 15,
    note: '#1 Apple Music Reggae/Dancehall Debut · Conquer The Globe',
    url: 'https://music.apple.com/us/album/god-i/1804750025?uo=4',
  },
  {
    title: 'Dancehall Gift',
    year: '2023',
    tracks: 10,
    note: 'High-Energy Dancehall Project',
    url: 'https://music.apple.com/us/album/dancehall-gift/1692659438?uo=4',
  },
  {
    title: 'I Am Great',
    year: '2022',
    tracks: 15,
    note: 'Conquer The Globe / Troyton Music',
    url: 'https://music.apple.com/us/album/i-am-great/1612509521?uo=4',
  },
  {
    title: 'Love & Life',
    year: '2018',
    tracks: 19,
    note: 'Billboard Reggae Top Charting LP',
    url: 'https://music.apple.com/us/album/love-life/1693406694?uo=4',
  },
  {
    title: 'My Journey',
    year: '2014',
    tracks: 16,
    note: 'Produced by DJ Frass · Tad’s Records',
    url: 'https://music.apple.com/us/album/my-journey/824954945?uo=4',
  },
  {
    title: 'Crying to the Nation',
    year: '2012',
    tracks: 16,
    note: 'Iconic Debut Studio Album · VP Records',
    url: 'https://music.apple.com/us/album/crying-to-the-nation/498839931?uo=4',
  },
];

const GOD_AND_I_TRACKS: { num: number; title: string; duration: string }[] = [
  { num: 1, title: 'GOD & I', duration: '3:53' },
  { num: 2, title: 'Thankful', duration: '3:07' },
  { num: 3, title: 'Certified Hustler', duration: '2:45' },
  { num: 4, title: 'Constant War', duration: '3:29' },
  { num: 5, title: 'Nothing Without You', duration: '2:51' },
  { num: 6, title: 'Life is a Blessing (feat. Vershon)', duration: '3:09' },
  { num: 7, title: 'Perception', duration: '3:17' },
  { num: 8, title: 'Breath In My Lungs', duration: '3:18' },
  { num: 9, title: 'Opportunist (feat. Shane-O)', duration: '3:42' },
  { num: 10, title: 'Walk With A Chip', duration: '2:36' },
  { num: 11, title: 'Powerful Story', duration: '3:30' },
  { num: 12, title: 'This Love', duration: '3:11' },
  { num: 13, title: 'Love Me More', duration: '3:07' },
  { num: 14, title: 'Success', duration: '2:57' },
  { num: 15, title: 'People Hype', duration: '2:46' },
];

interface IOctaneBlowupSpotlightProps {
  onOpenViralHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimIOctaneBonus: () => void;
  onToast: (msg: string) => void;
}

export function IOctaneBlowupSpotlight({
  onOpenViralHub,
  onTriggerGlobalBlast,
  onClaimIOctaneBonus,
  onToast,
}: IOctaneBlowupSpotlightProps) {
  const [selectedVideo, setSelectedVideo] = useState<VerifiedVideo>(
    VERIFIED_VIDEOS[0],
  );
  const [embedActive, setEmbedActive] = useState(false);
  const [showTracklist, setShowTracklist] = useState(false);
  const [bonusClaimed, setBonusClaimed] = useState(false);

  const handleSelectVideo = (video: VerifiedVideo) => {
    setSelectedVideo(video);
    setEmbedActive(true);
  };

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=real-i-octane`;
    const result = await sharePulsingLogoLink(
      url,
      'REAL I-OCTANE (@realioctane) WORLDWIDE BLOW-UP! Conquer The Globe boss from Sandy Bay, Clarendon — stream "God & I" (2025) & watch his classic official videos now on BezzlePulse!',
    );
    onToast(
      result === 'shared'
        ? 'Shared Real I-Octane (@realioctane) worldwide blow-up!'
        : 'I-Octane spotlight link copied!',
    );
  };

  return (
    <div
      id="real-i-octane-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/70 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Real I-Octane Worldwide Artist Blow-Up — Conquer The Globe Productions"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#23101d] via-[#120e16] to-[#1a1308] text-white shadow-[0_24px_70px_-20px_rgba(244,114,182,0.38)] p-5 sm:p-8 lg:p-10 space-y-6"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Crown className="w-4 h-4 text-pink-400" />
                Real I-Octane Worldwide Blow-Up
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-pink-300 inline-flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5" />
                Sandy Bay, Clarendon · Conquer The Globe
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.05]">
              I-Octane —{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#f5c542] via-pink-300 to-[#f5c542]">
                God &amp; I · Conquer The Globe
              </span>
            </h2>
            <p className="text-xs sm:text-sm text-rose-100/85 leading-relaxed">
              Celebrating <strong className="text-white">Byiome Muir</strong>, known worldwide as{' '}
              <strong className="text-[#f5c542]">I-Octane (@realioctane)</strong> — Jamaican reggae &amp; dancehall hitmaker, independent label boss of{' '}
              <strong className="text-pink-300">Conquer The Globe Productions</strong>, and creator of the #1 Apple Music Reggae/Dancehall album{' '}
              <strong className="text-white">God &amp; I (2025)</strong>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimIOctaneBonus();
                } else {
                  onOpenViralHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed
                ? 'I-Octane Bonus Claimed!'
                : 'Claim +30 BP Octane Bonus'}
            </button>

            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Him Worldwide
            </button>
          </div>
        </div>

        {/* Main Grid: Portrait Left + Video Stage & Details Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Portrait Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            <div className="relative rounded-2xl overflow-hidden border-2 border-pink-400/50 bg-black flex-1 min-h-[380px] sm:min-h-[460px]">
              <img
                src={IOCTANE_PHOTO}
                alt="I-Octane (@realioctane) wearing a studded black jacket, tie, sunglasses, gold watches, and rhinestone pink denim"
                className="w-full h-full object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/15 to-transparent" />
              <div className="absolute bottom-0 inset-x-0 p-4 sm:p-5 space-y-1.5">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded bg-[#f5c542] text-[#071c14] text-[10px] font-black uppercase tracking-wider">
                  @realioctane · Official Portrait
                </span>
                <p className="text-lg sm:text-xl font-black text-white leading-tight">
                  Byiome &ldquo;I-Octane&rdquo; Muir
                </p>
                <p className="text-xs text-pink-200/95">
                  Sandy Bay, Clarendon, Jamaica · Conquer The Globe Productions
                </p>
              </div>
            </div>

            {/* Official Profile Links */}
            <div className="grid grid-cols-3 gap-2">
              <a
                href={IOCTANE_YOUTUBE_CHANNEL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-red-600/90 hover:bg-red-500 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Youtube className="w-3.5 h-3.5 shrink-0" />
                YouTube
              </a>
              <a
                href={IOCTANE_INSTAGRAM}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-gradient-to-r from-pink-600 to-amber-500 hover:brightness-110 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Instagram className="w-3.5 h-3.5 shrink-0" />
                Instagram
              </a>
              <a
                href={IOCTANE_APPLE_ARTIST}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-black flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Music2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                Apple Music
              </a>
            </div>
          </div>

          {/* Video & Catalog Column */}
          <div className="lg:col-span-7 flex flex-col justify-between gap-4">
            {/* Click-to-Load Smart TV-Safe Official Video Player */}
            <div className="rounded-2xl bg-black/65 border border-[#f5c542]/45 p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                  <Disc3 className="w-4 h-4 text-pink-400" />
                  {selectedVideo.title} ({selectedVideo.year})
                </span>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer hover:brightness-105"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  Share Spotlight
                </button>
              </div>

              <div className="relative aspect-video rounded-xl overflow-hidden bg-black border border-white/15">
                {embedActive ? (
                  <iframe
                    key={selectedVideo.id}
                    src={`https://www.youtube.com/embed/${selectedVideo.id}?autoplay=1&rel=0`}
                    title={`I-Octane — ${selectedVideo.title}`}
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full border-0"
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => setEmbedActive(true)}
                    className="group relative w-full h-full block cursor-pointer"
                  >
                    <img
                      src={`https://i.ytimg.com/vi/${selectedVideo.id}/hqdefault.jpg`}
                      alt={`Play I-Octane — ${selectedVideo.title}`}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/45 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center gap-2">
                      <span className="w-16 h-16 rounded-full bg-red-600/95 text-white flex items-center justify-center shadow-xl">
                        <Play className="w-7 h-7 fill-white ml-0.5" />
                      </span>
                      <span className="px-3 py-1 rounded-lg bg-black/75 text-white text-xs font-black">
                        Tap to Play · {selectedVideo.title}
                      </span>
                    </div>
                  </button>
                )}
              </div>

              {/* 6-Track Official Video Switcher */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {VERIFIED_VIDEOS.map((vid) => {
                  const active = vid.id === selectedVideo.id;
                  return (
                    <button
                      key={vid.id}
                      type="button"
                      onClick={() => handleSelectVideo(vid)}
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
                        {vid.year} · Official Video
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Stats + God & I Album Feature */}
            <div className="rounded-2xl bg-[#101218] border border-pink-400/35 p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-3 gap-2 text-center border-b border-white/10 pb-3">
                <div>
                  <p className="text-xs sm:text-sm font-black text-[#f5c542]">
                    6+ Albums
                  </p>
                  <p className="text-[10px] text-slate-300">Studio Catalog</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-black text-pink-300">
                    #1 Debut
                  </p>
                  <p className="text-[10px] text-slate-300">God &amp; I (2025)</p>
                </div>
                <div>
                  <p className="text-xs sm:text-sm font-black text-emerald-300">
                    +30 BP
                  </p>
                  <p className="text-[10px] text-slate-300">Fan Bonus</p>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2">
                <a
                  href={IOCTANE_GOD_AND_I_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-pink-600 via-rose-500 to-amber-500 hover:brightness-110 text-white text-xs font-black shadow-md"
                >
                  <Music2 className="w-4 h-4 shrink-0" />
                  Stream &ldquo;God &amp; I&rdquo; (2025 · 15 Tracks)
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setShowTracklist((s) => !s)}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-[11px] font-black cursor-pointer"
                  >
                    {showTracklist ? (
                      <>
                        Hide Tracklist
                        <ChevronUp className="w-3.5 h-3.5" />
                      </>
                    ) : (
                      <>
                        15-Track List
                        <ChevronDown className="w-3.5 h-3.5" />
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={onOpenViralHub}
                    className="inline-flex items-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600/90 hover:bg-emerald-500 text-white text-[11px] font-black cursor-pointer"
                  >
                    <Tv className="w-3.5 h-3.5 shrink-0" />
                    Viral Hub
                  </button>
                </div>
              </div>

              {showTracklist && (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-1.5 pt-2 border-t border-white/10">
                  {GOD_AND_I_TRACKS.map((track) => (
                    <a
                      key={track.num}
                      href={IOCTANE_GOD_AND_I_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[11px] transition-colors"
                    >
                      <span className="truncate text-slate-100 font-semibold">
                        <span className="text-[#f5c542] font-black mr-1.5">
                          {track.num}.
                        </span>
                        {track.title}
                      </span>
                      <span className="text-slate-400 shrink-0">
                        {track.duration}
                      </span>
                    </a>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Verified Discography Strip */}
        <div className="space-y-3 border-t border-white/15 pt-5">
          <p className="text-xs font-black uppercase tracking-[0.16em] text-[#f5c542]">
            Verified Studio Discography · Apple Music
          </p>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-2.5">
            {VERIFIED_ALBUMS.map((album) => (
              <a
                key={album.title}
                href={album.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group rounded-xl bg-black/50 hover:bg-white/10 border border-white/15 hover:border-[#f5c542]/60 p-3 flex flex-col justify-between gap-1.5 transition-colors"
              >
                <div>
                  <p className="text-[10px] font-black text-pink-300 uppercase tracking-wider">
                    {album.year} · {album.tracks} Tracks
                  </p>
                  <p className="text-xs font-black text-white group-hover:text-[#f5c542] leading-snug mt-0.5">
                    {album.title}
                  </p>
                </div>
                <p className="text-[10px] text-slate-400 line-clamp-2">
                  {album.note}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
