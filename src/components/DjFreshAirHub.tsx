import { useState } from 'react';
import {
  Award,
  Calendar,
  Check,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Headphones,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Mic2,
  Music,
  Music2,
  Pause,
  Phone,
  Play,
  Radio,
  Send,
  Share2,
  Sparkles,
  Tv,
  Upload,
  Volume2,
  VolumeX,
  Youtube,
  Zap,
} from 'lucide-react';
import type { ArtistAudition, NavTab } from '../types';
import ownaGunCampaignBanner from '../assets/images/owna_gun_campaign_banner_1797775292029.jpg';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface DjFreshAirHubProps {
  onNavigateTab: (tab: NavTab) => void;
  onOpenAuditionModal: (slotNumber?: number) => void;
  auditions: ArtistAudition[];
  onToast: (msg: string) => void;
}

const FRESH_AIR_RELEASES = [
  {
    id: 'owna-gun-riddim',
    title: 'Owna Gun Riddim (10-Artist Collab Edition)',
    year: '2026',
    genre: 'Hardcore Dancehall',
    bpm: 105,
    coverUrl: '/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg',
    videoUrl: '/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4',
    credits: 'Produced by DJ Fresh Air & Bezzle Bezzle Ent AI',
    status: 'Auditions Open · 10 Spots',
    description: 'Heavyweight bass-driven Dancehall rhythm featuring speaker-rattling kicks and authentic sound system energy.',
  },
  {
    id: 'fresh-air-dub-special',
    title: 'Fresh Air Sound System Dubplate Pack Vol. 1',
    year: '2025',
    genre: 'Sound Clash Dubplates',
    bpm: 102,
    coverUrl: '/assets/aistudio/IMG-20261220-WA0008_50e2814d.jpg',
    credits: 'DJ Fresh Air Studio Kingston',
    status: 'Official Sound System Release',
    description: 'Exclusive dubplate cuts voiced for Jamaican sound systems, clashing sounds, and road selectors worldwide.',
  },
  {
    id: 'st-thomas-roadrunner',
    title: 'St. Thomas Road Runner Riddim',
    year: '2025',
    genre: 'Trap Dancehall / 808s',
    bpm: 110,
    coverUrl: '/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg',
    credits: 'DJ Fresh Air x Bezzle Bezzle Ent',
    status: 'Streaming Everywhere',
    description: 'High-speed energetic rhythm dedicated to the eastern coast of Jamaica, uniting parish selectors and diaspora partygoers.',
  },
];

export function DjFreshAirHub({
  onNavigateTab,
  onOpenAuditionModal,
  auditions,
  onToast,
}: DjFreshAirHubProps) {
  const [isPlayingRiddim, setIsPlayingRiddim] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeReleaseTab, setActiveReleaseTab] = useState<'featured' | 'discography' | 'booking' | 'bio'>('featured');

  // Booking Form State
  const [bookingName, setBookingName] = useState('');
  const [bookingContact, setBookingContact] = useState('');
  const [bookingType, setBookingType] = useState('Dubplate Special');
  const [bookingMessage, setBookingMessage] = useState('');
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

  const toggleRiddimBeat = () => {
    const video = document.getElementById('freshair-owna-gun-video') as HTMLVideoElement | null;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setIsPlayingRiddim(true)).catch(() => {});
    } else {
      video.pause();
      setIsPlayingRiddim(false);
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingName.trim() || !bookingContact.trim()) {
      onToast('Please provide your name and contact details.');
      return;
    }
    setIsSubmittingBooking(true);
    setTimeout(() => {
      setIsSubmittingBooking(false);
      onToast(`Dubplate / Booking inquiry sent! DJ Fresh Air's management will message you directly.`);
      setBookingName('');
      setBookingContact('');
      setBookingMessage('');
    }, 800);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      {/* HERO SECTION: DJ FRESH AIR OFFICIAL BRANDING & BIG CAMPAIGN BANNER */}
      <div className="relative">
        <TropicalLeafCorners variant="dark" size="lg" edges />
        <section
          aria-label="DJ Fresh Air Producer Showcase"
          className="modern-shell relative overflow-hidden bg-[#051412] text-white"
        >
        <img
          src={ownaGunCampaignBanner}
          alt="DJ Fresh Air sound system concert stage over Kingston at night"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041210]/94 via-[#041210]/76 to-[#041210]/90"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051412] via-transparent to-[#041210]/55"
        />

        <div className="relative z-10 p-5 sm:p-8 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left: Big Owna Gun Riddim Official Poster JPEG */}
          <div className="lg:col-span-5 flex flex-col items-center gap-3">
            <div className="relative w-full max-w-[400px] aspect-square rounded-2xl overflow-hidden ring-1 ring-white/15 bg-black shadow-[0_24px_60px_-10px_rgba(0,0,0,0.85),0_0_36px_rgba(245,158,11,0.18)]">
              <img
                src="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                alt="Official Owna Gun Riddim poster produced by DJ Fresh Air and Bezzle Bezzle Ent"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="w-full max-w-[400px] flex items-center justify-between gap-2 px-1 text-xs">
              <a
                href="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                download="Owna_Gun_Riddim_DJ_Fresh_Air_Poster.jpg"
                onClick={() => onToast('Downloading Owna Gun Riddim poster JPEG...')}
                className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 font-semibold underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Save Poster JPEG
              </a>
              <span className="text-white/65 tabular-nums whitespace-nowrap">
                Official 2026 Release
              </span>
            </div>
          </div>

          {/* Right: DJ Fresh Air Official Logo, Bio & Clean Actions */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="flex flex-wrap items-center gap-4">
              <div className="w-18 h-18 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-black border border-sky-400/60 shadow-[0_0_24px_rgba(56,189,248,0.28)] shrink-0">
                <img
                  src="/assets/aistudio/IMG-20261220-WA0008_50e2814d.jpg"
                  alt="DJ Fresh Air Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain p-1.5"
                />
              </div>
              <div className="space-y-1">
                <p className="text-xs font-medium text-sky-300">
                  Official Producer · Kingston &amp; St. Thomas, Jamaica
                </p>
                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.04]">
                  DJ Fresh Air
                </h1>
              </div>
            </div>

            <p className="text-sm sm:text-base text-[#DCEAE6] leading-relaxed max-w-xl">
              The heavyweight sound creator behind the hardest club rhythms, sound clash dubplates, and authentic Jamaican anthems. Partnered with <strong className="text-amber-300">Bezzle Bezzle Ent AI</strong> on the lead 2026 collaboration rhythm: <strong className="text-white">Owna Gun Riddim</strong>.
            </p>

            {/* Unboxed Stats Strip */}
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-y border-white/[0.08] py-3.5 text-xs sm:text-sm text-white/85 tabular-nums">
              <span>
                <strong className="text-amber-300 font-semibold">10</strong> Artist Slots Open
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>
                <strong className="text-white font-semibold">105 BPM</strong> Riddim Tempo
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>
                <strong className="text-emerald-300 font-semibold">50/50</strong> USDC Streaming Split
              </span>
            </div>

            {/* Clean Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenAuditionModal()}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071A18] font-bold text-sm shadow-[0_8px_28px_rgba(245,158,11,0.35)] cursor-pointer transition-colors whitespace-nowrap"
              >
                <Mic2 className="w-4 h-4" />
                Audition for 10 Spots
              </button>

              <button
                type="button"
                onClick={toggleRiddimBeat}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-white/25 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                {isPlayingRiddim ? (
                  <>
                    <Pause className="w-4 h-4 fill-current text-teal-300" />
                    Pause Beat
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4 fill-current text-teal-300" />
                    Play Riddim
                  </>
                )}
              </button>

              <a
                href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
                download="Owna_Gun_Riddim_DJ_Fresh_Air_Demo_Beat.mp4"
                onClick={() => onToast('Downloading Owna Gun Riddim Demo Beat...')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/18 border border-amber-300/40 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-amber-300" />
                Download Riddim
              </a>

              <a
                href="https://wa.me/18765550199?text=Hello%20DJ%20Fresh%20Air%20and%20Bezzle%20Bezzle%20Ent,%20I%20am%20interested%20in%20Owna%20Gun%20Riddim%20demo%20or%20dubplate%20booking"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-600/85 hover:bg-emerald-600 text-white font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <MessageCircle className="w-4 h-4" />
                WhatsApp
              </a>
            </div>
          </div>
        </div>
        </section>
      </div>

      {/* NAVIGATION TABS FOR DJ FRESH AIR */}
      <div className="flex flex-wrap items-center gap-3 border-b border-black/10 pb-2">
        <button
          type="button"
          onClick={() => setActiveReleaseTab('featured')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeReleaseTab === 'featured'
              ? 'bg-[#0B2523] text-white shadow-xs'
              : 'bg-white text-[#425754] hover:bg-stone-100'
          }`}
        >
          <Flame className="w-4 h-4 text-amber-500" />
          <span>Owna Gun Riddim (Lead Collab)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveReleaseTab('discography')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeReleaseTab === 'discography'
              ? 'bg-[#0B2523] text-white shadow-xs'
              : 'bg-white text-[#425754] hover:bg-stone-100'
          }`}
        >
          <Music2 className="w-4 h-4 text-[#0F766E]" />
          <span>Riddims &amp; Dubplates Catalog</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveReleaseTab('booking')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeReleaseTab === 'booking'
              ? 'bg-[#0B2523] text-white shadow-xs'
              : 'bg-white text-[#425754] hover:bg-stone-100'
          }`}
        >
          <Phone className="w-4 h-4 text-emerald-600" />
          <span>Bookings &amp; Dubplates</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveReleaseTab('bio')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeReleaseTab === 'bio'
              ? 'bg-[#0B2523] text-white shadow-xs'
              : 'bg-white text-[#425754] hover:bg-stone-100'
          }`}
        >
          <Compass className="w-4 h-4 text-[#D97706]" />
          <span>About DJ Fresh Air</span>
        </button>
      </div>

      {/* TAB CONTENT: FEATURED OWNA GUN RIDDIM VIDEO & DEMO CENTER */}
      {activeReleaseTab === 'featured' && (
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 bg-gradient-to-br from-[#061B18] to-[#0B2A26] rounded-3xl p-5 sm:p-7 text-white border-2 border-[#F59E0B]/50 shadow-xl items-center">
            {/* Embedded Beat Video Station */}
            <div className="lg:col-span-7 space-y-4">
              <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-white/10 shadow-2xl">
                <video
                  id="freshair-owna-gun-video"
                  src="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
                  poster="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                  loop
                  playsInline
                  preload="metadata"
                  onPlay={() => setIsPlayingRiddim(true)}
                  onPause={() => setIsPlayingRiddim(false)}
                  className="w-full h-full object-contain"
                />

                <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 to-transparent flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={toggleRiddimBeat}
                      className="p-2 rounded-xl bg-[#D97706] text-black font-bold cursor-pointer"
                    >
                      {isPlayingRiddim ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current" />}
                    </button>
                    <span className="text-xs font-mono text-amber-200">
                      {isPlayingRiddim ? 'Streaming: Owna Gun Riddim (105 BPM)' : 'Tap to Play Beat'}
                    </span>
                  </div>

                  <a
                    href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
                    download="Owna_Gun_Riddim_Demo_Track.mp4"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/20 hover:bg-white/30 text-white text-xs font-bold cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5 text-[#00F5D4]" />
                    <span>Download Demo</span>
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between text-xs text-white/70 px-1">
                <span>Key: F# Minor · 105 BPM</span>
                <span>Producers: DJ Fresh Air &amp; Bezzle Bezzle Ent AI</span>
                <span>Location: Kingston &amp; St. Thomas, Jamaica</span>
              </div>
            </div>

            {/* Right: Lead Promotion & Audition Call */}
            <div className="lg:col-span-5 space-y-4">
              <div className="space-y-2">
                <span className="px-2.5 py-1 rounded-full text-xs font-black uppercase tracking-wider bg-gradient-to-r from-[#D97706] to-[#F59E0B] text-black inline-block">
                  Featured Project 2026
                </span>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-white">
                  Owna Gun Riddim
                </h3>
                <p className="text-xs text-amber-300 font-semibold">
                  Official 10-Artist Collaborative Album Release
                </p>
                <p className="text-xs sm:text-sm text-[#CBE3DE] leading-relaxed">
                  DJ Fresh Air is scouting for 10 artists with exceptional lyrics, unique flows, and authentic island delivery.
                  Selected artists receive full studio mix &amp; mastering, worldwide streaming distribution, and Web3 USDC royalties.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2.5 text-xs">
                <p className="font-bold text-[#00F5D4] flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#00F5D4]" />
                  What Producers Are Looking For:
                </p>
                <div className="space-y-1 text-white/80">
                  <p>• 16-bar verse or catchy dancehall chorus</p>
                  <p>• Clean sound recording or raw phone voice note</p>
                  <p>• Authentic style (Singjay, Deejay, Trap, Roots)</p>
                  <p>• Open to artists in Jamaica, USA, UK, Canada &amp; Caribbean</p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenAuditionModal()}
                className="w-full py-3.5 px-5 rounded-2xl bg-[#F59E0B] hover:brightness-110 text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(245,158,11,0.5)] cursor-pointer"
              >
                <Mic2 className="w-4 h-4 fill-black" />
                <span>Submit Your 16-Bar Audition Now</span>
              </button>

              {/* Explicit Download & Upload Action Buttons for Artists */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <a
                  href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
                  download="Owna_Gun_Riddim_DJ_Fresh_Air_Demo_Beat.mp4"
                  onClick={() => onToast('Downloading Owna Gun Riddim Demo Beat...')}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-black/80 hover:bg-black text-[#00F5D4] border border-[#00F5D4] text-xs font-bold transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  <Download className="w-4 h-4 stroke-[2.5]" />
                  <span>Download Riddim</span>
                </a>

                <button
                  type="button"
                  onClick={() => onOpenAuditionModal()}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#D97706] to-[#F59E0B] hover:brightness-110 text-black text-xs font-black transition-all cursor-pointer shadow-sm active:scale-95"
                >
                  <Upload className="w-4 h-4 stroke-[2.5]" />
                  <span>Upload Demo</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: RIDDIMS & DISCOGRAPHY */}
      {activeReleaseTab === 'discography' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {FRESH_AIR_RELEASES.map((rel) => (
            <div
              key={rel.id}
              className="modern-light-card p-5 space-y-4 flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-black ring-1 ring-slate-900/[0.07]">
                  <img
                    src={rel.coverUrl}
                    alt={rel.title}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full text-[10px] font-black uppercase tracking-wider bg-black/80 text-amber-300 backdrop-blur-xs border border-amber-300/40">
                    {rel.year}
                  </span>
                </div>

                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                    {rel.genre} · {rel.bpm} BPM
                  </span>
                  <h4 className="font-display text-lg font-bold text-[#0B2523] leading-tight">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-[#526562] mt-0.5">{rel.credits}</p>
                </div>

                <p className="text-xs text-[#425754] leading-relaxed">
                  {rel.description}
                </p>
              </div>

              <div className="pt-3 border-t border-stone-200 flex items-center justify-between">
                <span className="text-xs font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                  {rel.status}
                </span>

                <button
                  type="button"
                  onClick={() => onOpenAuditionModal()}
                  className="px-3 py-1.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer"
                >
                  Audition
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* TAB CONTENT: BOOKINGS & DUBPLATES */}
      {activeReleaseTab === 'booking' && (
        <div className="relative">
          <TropicalLeafCorners variant="light" size="md" edges />
          <div className="modern-light-shell relative grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 sm:p-9">
          <div className="lg:col-span-5 space-y-4">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-800 border border-amber-300">
              DJ Fresh Air Studio Bookings
            </span>
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523]">
              Request Dubplates, Riddim Licenses &amp; Live Selector Sets
            </h3>
            <p className="text-xs sm:text-sm text-[#425754] leading-relaxed">
              Available for custom Sound Clash dubplates, festival appearances, riddim stem licensing, and artist vocal sessions in Kingston or online.
            </p>

            <div className="space-y-2 pt-2 text-xs text-[#0B2523]">
              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50/90 border border-slate-200/80">
                <Sparkles className="w-4 h-4 text-[#D97706]" />
                <span>Custom Dubplates voiced in 48-72 hours</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50/90 border border-slate-200/80">
                <Radio className="w-4 h-4 text-[#0F766E]" />
                <span>Radio &amp; Sound System jingles</span>
              </div>
              <div className="flex items-center gap-2 p-3 rounded-xl bg-slate-50/90 border border-slate-200/80">
                <Zap className="w-4 h-4 text-emerald-600" />
                <span>Exclusive unreleased beats for serious projects</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form onSubmit={handleBookingSubmit} className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#0B2523] font-bold mb-1">Your Name / Sound System:</label>
                  <input
                    type="text"
                    required
                    value={bookingName}
                    onChange={(e) => setBookingName(e.target.value)}
                    placeholder="e.g. Bass Odyssey, Stone Love, Selector Kemar"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B2523] outline-none focus:border-[#0F766E]"
                  />
                </div>

                <div>
                  <label className="block text-[#0B2523] font-bold mb-1">WhatsApp / Email Contact:</label>
                  <input
                    type="text"
                    required
                    value={bookingContact}
                    onChange={(e) => setBookingContact(e.target.value)}
                    placeholder="+1 (876) ... or email"
                    className="w-full px-3 py-2.5 rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B2523] outline-none focus:border-[#0F766E]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#0B2523] font-bold mb-1">Booking Type:</label>
                <select
                  value={bookingType}
                  onChange={(e) => setBookingType(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B2523] outline-none focus:border-[#0F766E]"
                >
                  <option value="Dubplate Special">Custom Dubplate Special</option>
                  <option value="Riddim Licensing">Owna Gun Riddim Stems / License</option>
                  <option value="Live Event / Sound Clash">Live Event / Sound Clash DJ Set</option>
                  <option value="Artist Production Collab">Full Single Production Collab</option>
                </select>
              </div>

              <div>
                <label className="block text-[#0B2523] font-bold mb-1">Inquiry Details:</label>
                <textarea
                  rows={3}
                  value={bookingMessage}
                  onChange={(e) => setBookingMessage(e.target.value)}
                  placeholder="Tell DJ Fresh Air about your event date, artist, or production scope..."
                  className="w-full px-3 py-2.5 rounded-xl border border-slate-200/80 bg-slate-50 text-[#0B2523] outline-none focus:border-[#0F766E]"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmittingBooking}
                className="w-full py-3 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white font-bold text-xs transition-colors cursor-pointer flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                <span>{isSubmittingBooking ? 'Sending Booking...' : 'Send Dubplate & Booking Request'}</span>
              </button>
            </form>
          </div>
          </div>
        </div>
      )}

      {/* TAB CONTENT: ABOUT DJ FRESH AIR BIO */}
      {activeReleaseTab === 'bio' && (
        <div className="relative">
          <TropicalLeafCorners variant="light" size="md" edges />
          <div className="modern-light-shell relative p-6 sm:p-9 space-y-6">
          <div className="max-w-3xl space-y-4">
            <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523]">
              Biography: DJ Fresh Air &amp; The Bezzle Bezzle Sound
            </h3>

            <p className="text-sm text-[#425754] leading-relaxed">
              Rooted in the vibrant musical soil of Jamaica, <strong>DJ Fresh Air</strong> emerged from the grassroots sound system tradition, where selector timing, bass calibration, and crowd energy rule supreme.
            </p>

            <p className="text-sm text-[#425754] leading-relaxed">
              Known for his signature blend of thunderous 808 kicks, sharp dancehall snares, and dubwise textures, DJ Fresh Air has collaborated with top-tier selectors and producers across Kingston and St. Thomas.
              In 2026, he partnered with <strong>Bezzle Bezzle Ent AI</strong> to launch the ground-breaking <em>Owna Gun Riddim</em> 10-artist campaign, establishing a fair, decentralized platform where Jamaican artists retain streaming royalties and receive global exposure.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-200 text-xs">
              <div>
                <p className="font-bold text-[#0B2523]">Production Headquarters:</p>
                <p className="text-[#526562]">Kingston &amp; St. Thomas, Jamaica</p>
              </div>
              <div>
                <p className="font-bold text-[#0B2523]">Collab Label &amp; Web3 Platform:</p>
                <p className="text-[#526562]">Bezzle Bezzle Ent · BezzlePulse AI</p>
              </div>
              <div>
                <p className="font-bold text-[#0B2523]">Signature Sound:</p>
                <p className="text-[#526562]">Heavyweight Sound System Dancehall &amp; Dubplates</p>
              </div>
              <div>
                <p className="font-bold text-[#0B2523]">Distribution &amp; Royalties:</p>
                <p className="text-[#526562]">Web3 USDC Payouts + Worldwide Streaming</p>
              </div>
            </div>
          </div>
          </div>
        </div>
      )}
    </div>
  );
}
