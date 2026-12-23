import { useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  Award,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Headphones,
  Info,
  MapPin,
  Maximize2,
  Mic,
  Mic2,
  Music,
  Music2,
  Pause,
  Phone,
  Play,
  Radio,
  RotateCcw,
  Send,
  Share2,
  Sparkles,
  Square,
  ThumbsUp,
  TrendingUp,
  Upload,
  UserCheck,
  Users,
  Volume2,
  VolumeX,
  X,
  Zap,
} from 'lucide-react';
import type {
  ArtistAudition,
  AuditionStatus,
  NavTab,
  VocalAuditionStyle,
} from '../types';
import ownaGunCampaignBanner from '../assets/images/owna_gun_campaign_banner_1797775292029.jpg';
import { TropicalLeafCorners } from './TropicalLeafCorners';

interface OwnaGunTalentSearchPlatformProps {
  onNavigateTab: (tab: NavTab) => void;
  auditions: ArtistAudition[];
  onAddAudition: (
    audition: Omit<ArtistAudition, 'id' | 'createdAt' | 'updatedAt' | 'votesCount'>,
  ) => Promise<void> | void;
  onVoteAudition: (id: string) => Promise<void> | void;
  onToast: (msg: string) => void;
  targetSlotNumber?: number | null;
  onClearTargetSlot?: () => void;
  isAuditionModalOpen?: boolean;
  onCloseAuditionModal?: () => void;
}

const DEFAULT_SLOTS = [
  { slot: 1, title: 'Lead Hardcore Dancehall Hook / Feature', defaultGenre: 'Hardcore Dancehall' },
  { slot: 2, title: 'Melodic Singjay Verse / Chorus', defaultGenre: 'Singjay' },
  { slot: 3, title: 'Kingston Sound System Toasting', defaultGenre: 'Hardcore Dancehall' },
  { slot: 4, title: 'Trap Dancehall Modern Wave', defaultGenre: 'Trap Dancehall' },
  { slot: 5, title: 'Female Vocalist / Singjay Showcase', defaultGenre: 'Singjay' },
  { slot: 6, title: 'Conscious Reggae / Island Reality', defaultGenre: 'Conscious Reggae' },
  { slot: 7, title: 'Diaspora Special (NYC / London / Miami / Toronto)', defaultGenre: 'Rap / Melodic' },
  { slot: 8, title: 'Fast-Flow Deejay Rapid Fire', defaultGenre: 'Hardcore Dancehall' },
  { slot: 9, title: 'Party & Gyal Anthem Verse', defaultGenre: 'Hardcore Dancehall' },
  { slot: 10, title: 'Outro Cypher / Sound Clash Dubplate', defaultGenre: 'Hardcore Dancehall' },
];

const JAMAICAN_PARISHES = [
  'Kingston & St. Andrew, Jamaica',
  'St. Thomas, Jamaica (Bezzle Ent Home)',
  'St. Catherine & Portmore, Jamaica',
  'Montego Bay & St. James, Jamaica',
  'Ocho Rios & St. Ann, Jamaica',
  'Portland, Jamaica',
  'Manchester & Mandeville, Jamaica',
  'Clarendon & May Pen, Jamaica',
  'Westmoreland & Negril, Jamaica',
  'Miami / South Florida, USA',
  'New York (Brooklyn / Bronx / Queens), USA',
  'London / Birmingham, UK',
  'Toronto, Canada',
  'Other Global Diaspora',
];

export function OwnaGunTalentSearchPlatform({
  onNavigateTab,
  auditions,
  onAddAudition,
  onVoteAudition,
  onToast,
  targetSlotNumber,
  onClearTargetSlot,
  isAuditionModalOpen = false,
  onCloseAuditionModal,
}: OwnaGunTalentSearchPlatformProps) {
  const [isPlayingBeat, setIsPlayingBeat] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [activeTab, setActiveTab] = useState<'slots' | 'submissions' | 'specs'>('slots');
  const [isModalOpen, setIsModalOpen] = useState(isAuditionModalOpen);
  const [selectedSlot, setSelectedSlot] = useState<number>(targetSlotNumber || 1);
  const [isPosterZoomOpen, setIsPosterZoomOpen] = useState(false);
  const [bannerImgError, setBannerImgError] = useState(false);
  const [posterImgError, setPosterImgError] = useState(false);

  // Form inputs
  const [artistName, setArtistName] = useState('');
  const [stageName, setStageName] = useState('');
  const [contactPhone, setContactPhone] = useState('+1 (876) ');
  const [location, setLocation] = useState(JAMAICAN_PARISHES[0]);
  const [vocalStyle, setVocalStyle] = useState<VocalAuditionStyle>('Hardcore Dancehall');
  const [trackTitle, setTrackTitle] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [pitchNotes, setPitchNotes] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  // In-browser Audio Voice Recorder State
  const [isRecording, setIsRecording] = useState(false);
  const [recordingSeconds, setRecordingSeconds] = useState(0);
  const [recordedAudioUrl, setRecordedAudioUrl] = useState<string | null>(null);
  const [uploadedFileName, setUploadedFileName] = useState<string | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const recordTimerRef = useRef<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const modalFileInputRef = useRef<HTMLInputElement | null>(null);

  const videoRef = useRef<HTMLVideoElement | null>(null);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadedFileName(file.name);
    const reader = new FileReader();
    reader.onloadend = () => {
      const dataUrl = reader.result as string;
      setRecordedAudioUrl(dataUrl);
      setDemoUrl(dataUrl);
      onToast(`Audio demo "${file.name}" loaded ready to submit!`);
    };
    reader.readAsDataURL(file);
    setIsModalOpen(true);
  };

  useEffect(() => {
    if (isAuditionModalOpen) {
      setIsModalOpen(true);
      if (targetSlotNumber) {
        setSelectedSlot(targetSlotNumber);
      }
    }
  }, [isAuditionModalOpen, targetSlotNumber]);

  const toggleVideoPlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current
        .play()
        .then(() => setIsPlayingBeat(true))
        .catch(() => {});
    } else {
      videoRef.current.pause();
      setIsPlayingBeat(false);
    }
  };

  const toggleMute = () => {
    if (!videoRef.current) return;
    videoRef.current.muted = !videoRef.current.muted;
    setIsMuted(videoRef.current.muted);
  };

  // Start in-browser voice demo recording
  const startRecording = async () => {
    try {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        onToast('Voice recording is not supported on this browser. Please paste a demo URL.');
        return;
      }
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      audioChunksRef.current = [];
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;

      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          audioChunksRef.current.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunksRef.current, { type: 'audio/webm' });
        const reader = new FileReader();
        reader.readAsDataURL(audioBlob);
        reader.onloadend = () => {
          const base64Data = reader.result as string;
          // Store data URL as demo URL if length allows, or create local object URL
          setRecordedAudioUrl(base64Data);
          setDemoUrl(base64Data);
        };
        // Stop all audio tracks
        stream.getTracks().forEach((track) => track.stop());
      };

      mediaRecorder.start(250);
      setIsRecording(true);
      setRecordingSeconds(0);

      recordTimerRef.current = window.setInterval(() => {
        setRecordingSeconds((prev) => {
          if (prev >= 60) {
            stopRecording();
            return 60;
          }
          return prev + 1;
        });
      }, 1000);
    } catch {
      onToast('Microphone permission denied. You can paste an audio/video link below instead.');
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== 'inactive') {
      mediaRecorderRef.current.stop();
    }
    if (recordTimerRef.current) {
      clearInterval(recordTimerRef.current);
      recordTimerRef.current = null;
    }
    setIsRecording(false);
  };

  const resetRecording = () => {
    stopRecording();
    setRecordedAudioUrl(null);
    setDemoUrl('');
    setRecordingSeconds(0);
  };

  const handleOpenSlotAudition = (slotNum: number) => {
    setSelectedSlot(slotNum);
    const slotData = DEFAULT_SLOTS.find((s) => s.slot === slotNum);
    if (slotData) {
      setVocalStyle(slotData.defaultGenre as VocalAuditionStyle);
    }
    setIsModalOpen(true);
  };

  const handleSubmitAudition = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!stageName.trim()) {
      onToast('Please enter your Artist / Stage Name.');
      return;
    }
    if (!contactPhone.trim() || contactPhone.trim().length < 6) {
      onToast('Please provide your WhatsApp or phone number so producers can reach you.');
      return;
    }
    if (!trackTitle.trim()) {
      onToast('Please provide a proposed song title or concept.');
      return;
    }
    if (!demoUrl.trim()) {
      onToast('Please record a voice demo or paste an audio link.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onAddAudition({
        slotNumber: selectedSlot,
        artistName: artistName.trim() || stageName.trim(),
        stageName: stageName.trim(),
        contactPhone: contactPhone.trim(),
        location,
        vocalStyle,
        trackTitle: trackTitle.trim(),
        demoUrl: demoUrl.trim(),
        pitchNotes: pitchNotes.trim() || 'Ready to voice Owna Gun Riddim!',
        status: 'Audition Received',
        submittedBy: 'artist',
      });

      onToast(`🔥 Audition submitted for Slot #${selectedSlot}! DJ Fresh Air & Bezzle Bezzle Ent will review your demo.`);
      setIsModalOpen(false);
      onCloseAuditionModal?.();
      onClearTargetSlot?.();

      // Reset form
      setArtistName('');
      setStageName('');
      setTrackTitle('');
      setDemoUrl('');
      setRecordedAudioUrl(null);
      setPitchNotes('');
    } catch {
      onToast('Unable to submit demo right now. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleShareCampaign = () => {
    const url = window.location.href;
    const shareText =
      '🔥 10 ARTIST TALENT SEARCH: Audition now for Owna Gun Riddim produced by DJ Fresh Air & Bezzle Bezzle Ent! Submit your demo:';
    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      navigator.share({ title: 'Owna Gun Riddim Talent Search', text: shareText, url }).catch(() => {});
    } else {
      try {
        void navigator.clipboard?.writeText(`${shareText} ${url}`).catch(() => undefined);
      } catch {
        // Clipboard unavailable
      }
      onToast('Campaign link copied! Share on WhatsApp & Socials.');
    }
  };

  // Group auditions by slot
  const slotAuditionMap = new Map<number, ArtistAudition[]>();
  for (const aud of auditions) {
    const list = slotAuditionMap.get(aud.slotNumber) || [];
    list.push(aud);
    slotAuditionMap.set(aud.slotNumber, list);
  }

  return (
    <div className="relative">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        id="owna-gun-talent-search"
        aria-label="Owna Gun Riddim Talent Search Platform"
        className="modern-shell relative overflow-hidden bg-[#050C0B] text-white"
      >
      {/* BIG FULL-BLEED CINEMATIC CAMPAIGN HERO BANNER WITH HUGE OFFICIAL POSTER JPEG */}
      <div className="relative overflow-hidden border-b border-white/10">
        {!bannerImgError ? (
          <img
            src={ownaGunCampaignBanner}
            alt="Owna Gun Riddim sound system concert backdrop over Kingston at night"
            referrerPolicy="no-referrer"
            onError={() => setBannerImgError(true)}
            className="absolute inset-0 w-full h-full object-cover object-center scale-[1.01]"
          />
        ) : (
          <div className="absolute inset-0 bg-gradient-to-br from-[#06221E] via-[#071821] to-[#1A1205]" />
        )}
        {/* Measured scrims keeping artwork vivid while ensuring >= 4.5:1 text contrast */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#041210]/92 via-[#041210]/74 to-[#041210]/88"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#051412] via-transparent to-[#041210]/55"
        />

        <div className="relative z-10 p-5 sm:p-8 lg:p-11 grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
          {/* LEFT: HUGE OFFICIAL OWNA GUN RIDDIM CAMPAIGN POSTER JPEG */}
          <div className="lg:col-span-5 flex flex-col items-center gap-3">
            <button
              type="button"
              onClick={() => setIsPosterZoomOpen(true)}
              aria-label="Open full-size Owna Gun Riddim campaign poster JPEG"
              className="group relative w-full max-w-[440px] aspect-square rounded-2xl overflow-hidden ring-1 ring-white/15 bg-black shadow-[0_28px_70px_-14px_rgba(0,0,0,0.88),0_0_48px_-14px_rgba(245,158,11,0.3)] cursor-pointer transition-transform duration-200 hover:scale-[1.015] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-amber-400"
            >
              {!posterImgError ? (
                <img
                  src="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                  alt="Official Owna Gun Riddim campaign poster produced by DJ Fresh Air and Bezzle Bezzle Ent"
                  referrerPolicy="no-referrer"
                  onError={() => setPosterImgError(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#07231F] to-[#1A1204] p-6 text-center">
                  <Flame className="w-12 h-12 text-amber-400 mb-3" />
                  <p className="font-display text-2xl font-bold text-white">Owna Gun Riddim</p>
                  <p className="text-xs text-amber-300 mt-1">DJ Fresh Air · Bezzle Bezzle Ent</p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/85 via-black/35 to-transparent flex items-center justify-between opacity-95 group-hover:opacity-100 transition-opacity">
                <span className="text-xs font-medium text-amber-200">
                  Official Campaign Poster JPEG
                </span>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-white">
                  <Maximize2 className="w-3.5 h-3.5" />
                  Full View
                </span>
              </div>
            </button>

            <div className="w-full max-w-[440px] flex items-center justify-between gap-3 px-1">
              <a
                href="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                download="Owna_Gun_Riddim_DJ_Fresh_Air_Poster.jpg"
                onClick={() => onToast('Downloading official Owna Gun Riddim poster JPEG...')}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4 cursor-pointer whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5" />
                Save Poster JPEG
              </a>
              <span className="text-xs text-white/65 tabular-nums whitespace-nowrap">
                10 Open Spots · 105 BPM
              </span>
            </div>
          </div>

          {/* RIGHT: EDITORIAL PROMOTION HEADLINE, DJ FRESH AIR LOCKUP & PRIMARY ACTIONS */}
          <div className="lg:col-span-7 space-y-6">
            {/* Producer Lockup */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  onNavigateTab('freshair');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                title="Open DJ Fresh Air dedicated page"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl overflow-hidden bg-black border border-sky-400/60 shadow-[0_0_24px_rgba(56,189,248,0.28)] cursor-pointer transition-transform duration-200 hover:scale-105 shrink-0"
              >
                <img
                  src="/assets/aistudio/IMG-20261220-WA0008_50e2814d.jpg"
                  alt="DJ Fresh Air Official Logo"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-contain p-1.5"
                />
              </button>
              <div className="space-y-1 min-w-0">
                <p className="text-xs font-medium text-amber-300">
                  Worldwide Talent Search · Jamaica &amp; Diaspora
                </p>
                <p className="text-sm sm:text-base font-semibold text-white">
                  DJ Fresh Air <span className="text-white/45 font-normal">×</span> Bezzle Bezzle Ent
                </p>
                <button
                  type="button"
                  onClick={() => {
                    onNavigateTab('freshair');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-sky-300 hover:text-sky-200 underline underline-offset-4 cursor-pointer whitespace-nowrap"
                >
                  Open DJ Fresh Air Page
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Dominant Display Headline */}
            <div className="space-y-3">
              <h2 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-bold text-white tracking-tight leading-[1.06] text-balance">
                Owna Gun Riddim
              </h2>
              <p className="text-base sm:text-lg font-medium text-amber-200/95 max-w-2xl text-balance">
                10-Artist Collab Campaign — Calling Dancehall, Singjay, Reggae &amp; Rap Vocalists
              </p>
              <p className="text-sm sm:text-[15px] text-[#DCEAE6] leading-relaxed max-w-2xl">
                We are selecting 10 artists from Jamaica and across the Diaspora to voice official releases on the heavyweight Owna Gun Riddim produced by DJ Fresh Air and Bezzle Bezzle Ent. Download the riddim beat, record or upload your 16-bar demo, and claim one of the 10 open spots.
              </p>
            </div>

            {/* Clean Unboxed Specs Row (tabular numerals, hairline divider) */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-y border-white/12 py-3.5 text-xs sm:text-sm text-white/85 tabular-nums">
              <span>
                <strong className="text-amber-300 font-semibold">10</strong> Artist Slots Open
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>
                <strong className="text-white font-semibold">105 BPM</strong> Hardcore Dancehall
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>
                <strong className="text-teal-300 font-semibold">F# Minor</strong>
              </span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span>Global Release &amp; USDC Royalties</span>
            </div>

            {/* Clean Single-Row Action Group */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  setSelectedSlot(1);
                  setIsModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071A18] font-bold text-sm transition-colors shadow-[0_8px_28px_rgba(245,158,11,0.35)] cursor-pointer whitespace-nowrap"
              >
                <Mic className="w-4 h-4" />
                Submit 16-Bar Demo
              </button>

              <a
                href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
                download="Owna_Gun_Riddim_DJ_Fresh_Air_Demo_Beat.mp4"
                onClick={() => onToast('Downloading Owna Gun Riddim Demo Pack...')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/18 text-white border border-white/25 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Download className="w-4 h-4 text-teal-300" />
                Download Riddims Demo
              </a>

              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/18 text-white border border-amber-300/40 font-semibold text-sm transition-colors cursor-pointer whitespace-nowrap"
              >
                <Upload className="w-4 h-4 text-amber-300" />
                Upload Demo
              </button>

              <button
                type="button"
                onClick={handleShareCampaign}
                className="inline-flex items-center gap-1.5 px-4 py-3 rounded-xl text-white/80 hover:text-white hover:bg-white/10 font-medium text-sm transition-colors cursor-pointer whitespace-nowrap"
                title="Share campaign"
              >
                <Share2 className="w-4 h-4" />
                Share
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* LOWER WORKSPACE: Video Beat Player, Slots Board, Auditions Wall & Specs */}
      <div className="p-4 sm:p-7 lg:p-9 space-y-8">

      {/* CENTER MEDIA PLAYER: Video & Beat Audio Station with Interactive Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left 7 cols: Video Beat Player & Visualizer */}
        <div className="lg:col-span-7 flex flex-col justify-between bg-black/75 rounded-2xl border border-[#00F5D4]/40 p-3 sm:p-5 shadow-[0_0_30px_rgba(0,245,212,0.15)] relative overflow-hidden space-y-4">
          <div className="relative aspect-video w-full rounded-xl overflow-hidden bg-black border border-white/10 group">
            <video
              ref={videoRef}
              src="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
              poster="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
              loop
              playsInline
              preload="metadata"
              onPlay={() => setIsPlayingBeat(true)}
              onPause={() => setIsPlayingBeat(false)}
              className="w-full h-full object-contain"
            />

            {/* Overlay Play/Pause Big Button */}
            <button
              type="button"
              onClick={toggleVideoPlayback}
              aria-label={isPlayingBeat ? 'Pause Owna Gun Riddim Video' : 'Play Owna Gun Riddim Video'}
              className="absolute inset-0 flex items-center justify-center bg-black/30 hover:bg-black/20 transition-colors cursor-pointer group-hover:opacity-100"
            >
              <div
                className={`w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center transition-all ${
                  isPlayingBeat
                    ? 'bg-black/60 text-[#00F5D4] opacity-0 group-hover:opacity-100'
                    : 'bg-[#D97706]/90 text-white shadow-[0_0_30px_rgba(245,158,11,0.8)] scale-105'
                }`}
              >
                {isPlayingBeat ? (
                  <Pause className="w-8 h-8 fill-current" />
                ) : (
                  <Play className="w-8 h-8 fill-current ml-1" />
                )}
              </div>
            </button>

            {/* Bottom Floating Control Bar */}
            <div className="absolute inset-x-0 bottom-0 p-3 bg-gradient-to-t from-black/90 via-black/60 to-transparent flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={toggleVideoPlayback}
                  className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white cursor-pointer"
                >
                  {isPlayingBeat ? (
                    <Pause className="w-4 h-4 fill-current" />
                  ) : (
                    <Play className="w-4 h-4 fill-current" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={toggleMute}
                  className="p-1.5 rounded-lg bg-white/20 hover:bg-white/30 text-white cursor-pointer"
                >
                  {isMuted ? (
                    <VolumeX className="w-4 h-4 text-red-400" />
                  ) : (
                    <Volume2 className="w-4 h-4 text-[#00F5D4]" />
                  )}
                </button>
                <span className="text-xs font-mono text-amber-200">
                  {isPlayingBeat ? 'Playing · 105 BPM Hard Dancehall' : 'Owna Gun Riddim · Official Beat'}
                </span>
              </div>

              <a
                href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
                download="Owna_Gun_Riddim_DJ_Fresh_Air_Demo_Beat.mp4"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-bold transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Save Beat Clip</span>
              </a>
            </div>
          </div>

          {/* Riddim Beat Details Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center">
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="text-[10px] uppercase font-bold text-teal-300">Tempo / BPM</p>
              <p className="text-sm font-bold text-white">105 BPM</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="text-[10px] uppercase font-bold text-amber-300">Genre</p>
              <p className="text-sm font-bold text-white">Dancehall Banger</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="text-[10px] uppercase font-bold text-teal-300">Slots Open</p>
              <p className="text-sm font-bold text-[#F59E0B]">10 Artists</p>
            </div>
            <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
              <p className="text-[10px] uppercase font-bold text-amber-300">Producers</p>
              <p className="text-sm font-bold text-white truncate">Fresh Air x Bezzle</p>
            </div>
          </div>
        </div>

        {/* Right 5 cols: Quick Audition Call-to-Action & Fast Submission Box */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-gradient-to-br from-[#0F302B] via-[#0B2521] to-[#081B18] rounded-2xl border-2 border-[#F59E0B]/50 p-5 sm:p-6 space-y-4 shadow-xl">
          <div className="space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <Mic2 className="w-4 h-4 text-amber-400" />
                Artist Auditions Desk
              </span>
              <span className="text-xs font-bold text-emerald-400 bg-emerald-500/20 px-2.5 py-0.5 rounded-full border border-emerald-500/40">
                ● 10 Slots Open
              </span>
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-white">
              Want to be 1 of the 10 Artists on this Riddim?
            </h3>

            <p className="text-xs sm:text-sm text-[#CBE3DE] leading-relaxed">
              Drop a 16-bar verse or chorus demo right now. You can record directly using your phone or laptop microphone, or paste a link to your music.
            </p>
          </div>

          <div className="space-y-3 pt-2">
            <button
              type="button"
              onClick={() => {
                setSelectedSlot(1);
                setIsModalOpen(true);
              }}
              className="w-full p-4 rounded-xl bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] hover:brightness-110 text-black font-extrabold text-sm sm:text-base flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(245,158,11,0.5)] cursor-pointer transition-all active:scale-98"
            >
              <Mic className="w-5 h-5 fill-black" />
              <span>Submit Your 16-Bar Demo (Audition Now)</span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onNavigateTab('freshair');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="flex-1 p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
              >
                <Headphones className="w-3.5 h-3.5 text-[#00F5D4]" />
                <span>DJ Fresh Air Hub</span>
              </button>

              <button
                type="button"
                onClick={handleShareCampaign}
                className="p-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                title="Share Talent Search on WhatsApp"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-300" />
                <span>Share</span>
              </button>
            </div>
          </div>

          {/* Quick Perks Strip */}
          <div className="border-t border-white/10 pt-3 text-xs text-white/70 space-y-1">
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Global digital distribution to Spotify, Apple &amp; YouTube</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Web3 USDC streaming royalties directly to your wallet</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Featured spotlight on BezzlePulse TV &amp; Sound System</span>
            </div>
          </div>
        </div>
      </div>

      {/* PROMINENT ARTIST ACTION BAR: DOWNLOAD RIDDIMS DEMO & UPLOAD DEMO */}
      <div className="relative rounded-3xl bg-gradient-to-r from-[#041E1A] via-[#08302A] to-[#120F04] border-2 border-[#F59E0B] p-4 sm:p-6 flex flex-col md:flex-row items-center justify-between gap-5 shadow-[0_0_35px_rgba(245,158,11,0.3)]">
        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-[#F59E0B] to-[#D97706] text-black flex items-center justify-center font-black shrink-0 shadow-[0_0_20px_rgba(245,158,11,0.6)]">
            <Download className="w-7 h-7 stroke-[2.5]" />
          </div>
          <div className="space-y-0.5">
            <div className="flex items-center gap-2">
              <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-[#00F5D4] text-black">
                Artist Studio Toolset
              </span>
              <span className="text-xs font-bold text-amber-300">Owna Gun Riddim (105 BPM)</span>
            </div>
            <h4 className="font-display text-lg sm:text-xl font-bold text-white">
              Download Riddim Beat &amp; Upload Your Vocal Demo
            </h4>
            <p className="text-xs text-[#CBE3DE] max-w-xl">
              Grab the official riddim demo clip to practice and write your 16 bars, then upload your audio file or vocal recording directly to DJ Fresh Air &amp; Bezzle Bezzle Ent!
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto shrink-0 justify-end">
          {/* Download Riddim Button with Prominent Download Icon */}
          <a
            href="/assets/aistudio/VID-20261220-WA0007_de1c6fa3.mp4"
            download="Owna_Gun_Riddim_DJ_Fresh_Air_Demo_Beat.mp4"
            onClick={() => onToast('Downloading Owna Gun Riddim Demo Pack...')}
            className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-2xl bg-black/80 hover:bg-black text-[#00F5D4] hover:text-white border-2 border-[#00F5D4] text-xs sm:text-sm font-black transition-all shadow-[0_0_20px_rgba(0,245,212,0.4)] cursor-pointer active:scale-95"
            title="Download the Owna Gun Riddim video & audio demo file"
          >
            <Download className="w-4 h-4 stroke-[2.5]" />
            <span>Download Riddims Demo</span>
          </a>

          {/* Upload Demo Button with Prominent Upload Icon */}
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="flex-1 md:flex-initial inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] hover:brightness-110 text-black text-xs sm:text-sm font-black transition-all shadow-[0_0_28px_rgba(245,158,11,0.7)] cursor-pointer active:scale-95"
            title="Upload your MP3, WAV or vocal demo file"
          >
            <Upload className="w-4 h-4 stroke-[2.5]" />
            <span>Upload Artist Demo</span>
          </button>
          <input
            ref={fileInputRef}
            type="file"
            accept="audio/*,video/*"
            className="hidden"
            onChange={handleFileUpload}
          />
        </div>
      </div>

      {/* TABS NAVIGATION: 10 Slots Board / Community Auditions / Riddim Specs */}
      <div className="border-b border-white/15">
        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setActiveTab('slots')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'slots'
                ? 'border-[#00F5D4] text-[#00F5D4]'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Award className="w-4 h-4" />
            <span>The 10 Artist Slots Tracker</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-[#00F5D4]/20 text-[#00F5D4]">
              10 Spots
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('submissions')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'submissions'
                ? 'border-[#F59E0B] text-[#F59E0B]'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Users className="w-4 h-4" />
            <span>Auditions Wall</span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300">
              {auditions.length} Demos
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveTab('specs')}
            className={`pb-3 text-sm font-bold border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'specs'
                ? 'border-white text-white'
                : 'border-transparent text-white/60 hover:text-white'
            }`}
          >
            <Info className="w-4 h-4" />
            <span>Production Specs &amp; Rules</span>
          </button>
        </div>
      </div>

      {/* TAB CONTENT: 10 Slots Board */}
      {activeTab === 'slots' && (
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 bg-black/40 p-3.5 rounded-2xl border border-white/10">
            <div>
              <p className="text-sm font-bold text-white">
                Official Roster: 10 Open Demo Slots for Owna Gun Riddim
              </p>
              <p className="text-xs text-[#CBE3DE]">
                Select any slot below to claim your spot or submit your demo directly to the producers.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedSlot(1);
                setIsModalOpen(true);
              }}
              className="px-4 py-2 rounded-xl bg-[#F59E0B] text-black font-bold text-xs hover:brightness-110 cursor-pointer whitespace-nowrap shrink-0"
            >
              Audition for Any Open Slot
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {DEFAULT_SLOTS.map((slotItem) => {
              const slotAuds = slotAuditionMap.get(slotItem.slot) || [];
              const confirmedAud = slotAuds.find((a) => a.status === 'Confirmed on Riddim');
              const topAud = slotAuds[0];

              return (
                <div
                  key={slotItem.slot}
                  className={`relative rounded-2xl p-4 flex flex-col justify-between border transition-all ${
                    confirmedAud
                      ? 'bg-emerald-950/40 border-emerald-500/50 shadow-[0_0_20px_rgba(16,185,129,0.2)]'
                      : slotAuds.length > 0
                        ? 'bg-amber-950/30 border-amber-500/40'
                        : 'bg-black/50 border-white/12 hover:border-[#00F5D4]/60'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="w-7 h-7 rounded-xl bg-gradient-to-br from-[#D97706] to-[#F59E0B] text-black font-black text-xs flex items-center justify-center shadow-xs">
                        #{slotItem.slot}
                      </span>
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          confirmedAud
                            ? 'bg-emerald-500 text-black font-extrabold'
                            : slotAuds.length > 0
                              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                              : 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                        }`}
                      >
                        {confirmedAud
                          ? 'Slot Confirmed'
                          : slotAuds.length > 0
                            ? `${slotAuds.length} Demo(s)`
                            : 'Open for Demo'}
                      </span>
                    </div>

                    <div>
                      <p className="text-xs font-bold text-white line-clamp-2">
                        {slotItem.title}
                      </p>
                      <p className="text-[11px] text-[#00F5D4] mt-0.5 font-medium">
                        Target Style: {slotItem.defaultGenre}
                      </p>
                    </div>

                    {/* If an audition is submitted */}
                    {topAud && (
                      <div className="mt-2 p-2 rounded-xl bg-white/[0.05] border border-white/10 space-y-1">
                        <p className="text-[10px] text-white/60 uppercase font-semibold">
                          Latest Audition:
                        </p>
                        <p className="text-xs font-bold text-amber-300 truncate">
                          {topAud.stageName}
                        </p>
                        <p className="text-[10px] text-white/70 truncate">
                          &ldquo;{topAud.trackTitle}&rdquo; · {topAud.location}
                        </p>
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenSlotAudition(slotItem.slot)}
                    className="mt-3.5 w-full py-2 px-3 rounded-xl bg-white/10 hover:bg-[#F59E0B] hover:text-black text-white text-xs font-bold transition-all border border-white/15 cursor-pointer flex items-center justify-center gap-1 active:scale-95"
                  >
                    <Mic className="w-3 h-3" />
                    <span>Claim Slot #{slotItem.slot}</span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB CONTENT: Auditions Wall */}
      {activeTab === 'submissions' && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm font-bold text-white">
              Submitted Artist Demos ({auditions.length})
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedSlot(1);
                setIsModalOpen(true);
              }}
              className="px-3.5 py-1.5 rounded-xl bg-[#F59E0B] text-black font-bold text-xs hover:brightness-110 cursor-pointer"
            >
              + Submit New Demo
            </button>
          </div>

          {auditions.length === 0 ? (
            <div className="p-8 text-center bg-black/40 rounded-2xl border border-white/10 space-y-3">
              <Mic2 className="w-10 h-10 text-amber-400 mx-auto" />
              <p className="text-base font-bold text-white">Be the First Artist to Drop a Demo!</p>
              <p className="text-xs text-white/70 max-w-md mx-auto">
                No auditions have been posted yet. Grab Slot #1 on Owna Gun Riddim right now and showcase your flow to DJ Fresh Air &amp; Bezzle Bezzle Ent.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedSlot(1);
                  setIsModalOpen(true);
                }}
                className="px-5 py-2.5 bg-[#F59E0B] text-black font-bold rounded-xl text-xs hover:brightness-110 cursor-pointer"
              >
                Submit Demo for Slot #1
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {auditions.map((aud) => (
                <div
                  key={aud.id}
                  className="rounded-2xl bg-black/60 border border-white/12 p-4 space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="px-2 py-0.5 rounded-md text-[10px] font-bold bg-[#D97706] text-black">
                        Slot #{aud.slotNumber}
                      </span>
                      <span className="text-[10px] font-bold px-2 py-0.5 rounded-md bg-teal-500/20 text-[#00F5D4] border border-teal-500/30">
                        {aud.status}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-display text-base font-bold text-white truncate">
                        {aud.stageName}
                      </h4>
                      <p className="text-xs text-amber-300 font-semibold truncate">
                        &ldquo;{aud.trackTitle}&rdquo;
                      </p>
                    </div>

                    <div className="text-[11px] text-white/70 space-y-0.5">
                      <p className="flex items-center gap-1 text-teal-300">
                        <MapPin className="w-3 h-3" />
                        <span>{aud.location}</span>
                      </p>
                      <p className="flex items-center gap-1 text-amber-200">
                        <Music className="w-3 h-3" />
                        <span>{aud.vocalStyle}</span>
                      </p>
                    </div>

                    {aud.pitchNotes && (
                      <p className="text-xs text-white/80 bg-white/[0.04] p-2 rounded-lg line-clamp-3 italic">
                        &ldquo;{aud.pitchNotes}&rdquo;
                      </p>
                    )}
                  </div>

                  {/* Audio player / Demo Link */}
                  <div className="space-y-2 pt-2 border-t border-white/10">
                    {aud.demoUrl.startsWith('data:audio') ? (
                      <audio controls src={aud.demoUrl} className="w-full h-8" />
                    ) : (
                      <a
                        href={aud.demoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 w-full py-1.5 rounded-lg bg-teal-500/20 text-[#00F5D4] hover:bg-teal-500/30 text-xs font-semibold"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Listen to Audition Link</span>
                      </a>
                    )}

                    <div className="flex items-center justify-between text-xs pt-1">
                      <button
                        type="button"
                        onClick={() => onVoteAudition(aud.id)}
                        className="inline-flex items-center gap-1 text-amber-300 hover:text-amber-200 font-bold cursor-pointer"
                      >
                        <ThumbsUp className="w-3.5 h-3.5" />
                        <span>{aud.votesCount} Upvotes</span>
                      </button>

                      <span className="text-[10px] text-white/40">Verified Audition</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* TAB CONTENT: Production Specs & Rules */}
      {activeTab === 'specs' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs leading-relaxed">
          <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
            <h4 className="font-bold text-amber-300 text-sm flex items-center gap-1.5">
              <Zap className="w-4 h-4 text-amber-400" />
              Rhythm Specifications
            </h4>
            <ul className="space-y-1 text-white/80">
              <li><strong>Track Title:</strong> Owna Gun Riddim</li>
              <li><strong>Producers:</strong> DJ Fresh Air &amp; Bezzle Bezzle Ent</li>
              <li><strong>Tempo:</strong> 105 BPM Hard Dancehall</li>
              <li><strong>Format:</strong> High-Resolution 24-bit WAV &amp; MP3</li>
              <li><strong>Key / Scale:</strong> F# Minor</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
            <h4 className="font-bold text-teal-300 text-sm flex items-center gap-1.5">
              <UserCheck className="w-4 h-4 text-[#00F5D4]" />
              Artist Eligibility
            </h4>
            <ul className="space-y-1 text-white/80">
              <li>Open to all emerging &amp; established vocalists</li>
              <li>Singjays, Deejays, Rap &amp; Roots artists</li>
              <li>Jamaica-wide &amp; worldwide Diaspora welcome</li>
              <li>Must deliver clean or explicit mastered vocal stems if selected</li>
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-black/50 border border-white/10 space-y-2">
            <h4 className="font-bold text-amber-300 text-sm flex items-center gap-1.5">
              <Award className="w-4 h-4 text-amber-400" />
              Release &amp; Payouts
            </h4>
            <ul className="space-y-1 text-white/80">
              <li>Official digital streaming on Spotify &amp; Apple Music</li>
              <li>BezzlePulse Web3 USDC streaming royalties (+5¢/stream)</li>
              <li>Official Sound System clash &amp; radio rotation in Jamaica</li>
              <li>Featured on BezzlePulse TV &amp; YouTube channels</li>
            </ul>
          </div>
        </div>
      )}

      {/* AUDITION SUBMISSION MODAL */}
      {isModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Submit Artist Demo for Owna Gun Riddim"
          onClick={() => {
            setIsModalOpen(false);
            onCloseAuditionModal?.();
          }}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-3 sm:p-5 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-xl rounded-3xl border-2 border-[#F59E0B]/70 bg-gradient-to-b from-[#0B2522] via-[#071B18] to-[#040E0C] text-white p-5 sm:p-7 shadow-[0_24px_80px_rgba(0,0,0,0.9),0_0_40px_rgba(245,158,11,0.3)] space-y-5 my-auto max-h-[92vh] overflow-y-auto"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#D97706] to-[#F59E0B] text-black flex items-center justify-center font-black">
                  #{selectedSlot}
                </div>
                <div>
                  <h3 className="font-display text-lg sm:text-xl font-bold text-white">
                    Submit Demo for Slot #{selectedSlot}
                  </h3>
                  <p className="text-xs text-[#00F5D4]">
                    Owna Gun Riddim · DJ Fresh Air &amp; Bezzle Bezzle Ent
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  setIsModalOpen(false);
                  onCloseAuditionModal?.();
                }}
                className="w-8 h-8 rounded-xl bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Submission Form */}
            <form onSubmit={handleSubmitAudition} className="space-y-4 text-xs">
              {/* Slot selector */}
              <div>
                <label className="block text-white/80 font-bold mb-1">
                  Target Slot Number (1 to 10):
                </label>
                <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                  {DEFAULT_SLOTS.map((s) => (
                    <button
                      key={s.slot}
                      type="button"
                      onClick={() => {
                        setSelectedSlot(s.slot);
                        setVocalStyle(s.defaultGenre as VocalAuditionStyle);
                      }}
                      className={`p-2 rounded-lg font-black text-xs border transition-all cursor-pointer ${
                        selectedSlot === s.slot
                          ? 'bg-[#F59E0B] text-black border-[#F59E0B] shadow-sm'
                          : 'bg-black/40 text-white/80 border-white/10 hover:border-white/30'
                      }`}
                    >
                      #{s.slot}
                    </button>
                  ))}
                </div>
              </div>

              {/* Stage Name & Real/Artist Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/80 font-bold mb-1">
                    Stage Name <span className="text-amber-400">*</span>:
                  </label>
                  <input
                    type="text"
                    required
                    value={stageName}
                    onChange={(e) => setStageName(e.target.value)}
                    placeholder="e.g. Popcaan, Skillibeng, Shenseea"
                    className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/15 focus:border-[#00F5D4] text-white outline-none"
                  />
                </div>

                <div>
                  <label className="block text-white/80 font-bold mb-1">
                    WhatsApp / Phone <span className="text-amber-400">*</span>:
                  </label>
                  <input
                    type="text"
                    required
                    value={contactPhone}
                    onChange={(e) => setContactPhone(e.target.value)}
                    placeholder="+1 (876) 555-0199"
                    className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/15 focus:border-[#00F5D4] text-white outline-none"
                  />
                </div>
              </div>

              {/* Location & Vocal Style */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-white/80 font-bold mb-1">
                    Parish / Location:
                  </label>
                  <select
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/15 focus:border-[#00F5D4] text-white outline-none"
                  >
                    {JAMAICAN_PARISHES.map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-white/80 font-bold mb-1">
                    Vocal Style:
                  </label>
                  <select
                    value={vocalStyle}
                    onChange={(e) => setVocalStyle(e.target.value as VocalAuditionStyle)}
                    className="w-full px-3 py-2.5 rounded-xl bg-black/80 border border-white/15 focus:border-[#00F5D4] text-white outline-none"
                  >
                    <option value="Hardcore Dancehall">Hardcore Dancehall</option>
                    <option value="Singjay">Singjay / Melodic</option>
                    <option value="Trap Dancehall">Trap Dancehall</option>
                    <option value="Conscious Reggae">Conscious Reggae</option>
                    <option value="Rap / Melodic">Rap / Melodic</option>
                  </select>
                </div>
              </div>

              {/* Track Title */}
              <div>
                <label className="block text-white/80 font-bold mb-1">
                  Proposed Song / Verse Title <span className="text-amber-400">*</span>:
                </label>
                <input
                  type="text"
                  required
                  value={trackTitle}
                  onChange={(e) => setTrackTitle(e.target.value)}
                  placeholder="e.g. Real Badman, Fresh Air Anthem, Gyal Season"
                  className="w-full px-3 py-2.5 rounded-xl bg-black/60 border border-white/15 focus:border-[#00F5D4] text-white outline-none"
                />
              </div>

              {/* Audition Demo Audio: Option A (Live Microphone Voice Note) or Option B (Audio Link) */}
              <div className="p-3.5 rounded-2xl bg-black/50 border border-amber-500/30 space-y-3">
                <div className="flex items-center justify-between">
                  <p className="font-bold text-amber-300 flex items-center gap-1.5">
                    <Mic className="w-4 h-4 text-amber-400" />
                    Audition Voice Note or Audio Link <span className="text-amber-400">*</span>
                  </p>
                  <span className="text-[10px] text-white/60">Choose Option A or B</span>
                </div>

                {/* Option A: Direct In-Browser Microphone Recording */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-white/10 space-y-2">
                  <p className="text-[11px] font-semibold text-white flex items-center justify-between">
                    <span>Option A: Record Direct Vocal Demo</span>
                    {recordingSeconds > 0 && (
                      <span className="font-mono text-red-400 font-bold animate-pulse">
                        ● 00:{recordingSeconds < 10 ? `0${recordingSeconds}` : recordingSeconds} / 01:00
                      </span>
                    )}
                  </p>

                  <div className="flex items-center gap-2">
                    {!isRecording ? (
                      <button
                        type="button"
                        onClick={startRecording}
                        className="flex-1 py-2 px-3 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Mic className="w-3.5 h-3.5" />
                        <span>{recordedAudioUrl ? 'Re-record Vocal' : 'Start Mic Recording'}</span>
                      </button>
                    ) : (
                      <button
                        type="button"
                        onClick={stopRecording}
                        className="flex-1 py-2 px-3 rounded-xl bg-amber-500 hover:bg-amber-600 text-black font-extrabold text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer animate-pulse"
                      >
                        <Square className="w-3.5 h-3.5 fill-current" />
                        <span>Stop Recording</span>
                      </button>
                    )}

                    {recordedAudioUrl && (
                      <button
                        type="button"
                        onClick={resetRecording}
                        className="py-2 px-3 rounded-xl bg-white/10 hover:bg-white/20 text-white/80 cursor-pointer"
                        title="Discard recording"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                    )}
                  </div>

                  {recordedAudioUrl && (
                    <div className="pt-1">
                      <audio controls src={recordedAudioUrl} className="w-full h-8" />
                      <p className="text-[10px] text-emerald-300 mt-1 flex items-center gap-1">
                        <Check className="w-3 h-3 text-emerald-400" />
                        Vocal recording captured and ready to submit!
                      </p>
                    </div>
                  )}
                </div>

                {/* Option C: Direct File Upload with Upload Icon */}
                <div className="p-3 rounded-xl bg-white/[0.04] border border-teal-500/30 space-y-2">
                  <div className="flex items-center justify-between">
                    <p className="text-[11px] font-bold text-teal-300 flex items-center gap-1.5">
                      <Upload className="w-3.5 h-3.5 text-[#00F5D4]" />
                      <span>Option B: Upload Audio File (MP3, WAV, M4A, Voice Note)</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => modalFileInputRef.current?.click()}
                      className="py-2 px-4 rounded-xl bg-[#00F5D4] hover:bg-[#00D1B5] text-[#071A18] font-bold text-xs flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                    >
                      <Upload className="w-3.5 h-3.5" />
                      <span>Choose Audio File to Upload</span>
                    </button>
                    <input
                      ref={modalFileInputRef}
                      type="file"
                      accept="audio/*,video/*"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                    {uploadedFileName && (
                      <span className="text-xs text-amber-300 font-semibold truncate flex items-center gap-1">
                        <Check className="w-3.5 h-3.5 text-emerald-400" />
                        {uploadedFileName}
                      </span>
                    )}
                  </div>
                </div>

                {/* Option C: Audio Link / Cloud Upload */}
                <div className="space-y-1">
                  <p className="text-[11px] font-semibold text-white/80">
                    Option C: Or Paste Demo Link (YouTube, SoundCloud, TikTok, Instagram, Audiomack, Drive):
                  </p>
                  <input
                    type="text"
                    value={demoUrl.startsWith('data:audio') ? '' : demoUrl}
                    onChange={(e) => {
                      setRecordedAudioUrl(null);
                      setUploadedFileName(null);
                      setDemoUrl(e.target.value);
                    }}
                    placeholder="https://soundcloud.com/... or https://youtube.com/..."
                    className="w-full px-3 py-2 rounded-xl bg-black/70 border border-white/15 focus:border-[#00F5D4] text-white outline-none"
                  />
                </div>
              </div>

              {/* Message to Producers */}
              <div>
                <label className="block text-white/80 font-bold mb-1">
                  Message / Lyrics Preview (Optional):
                </label>
                <textarea
                  rows={2}
                  value={pitchNotes}
                  onChange={(e) => setPitchNotes(e.target.value)}
                  placeholder="Drop a few bars of your lyrics or message for DJ Fresh Air & Bezzle Bezzle Ent..."
                  className="w-full px-3 py-2 rounded-xl bg-black/60 border border-white/15 focus:border-[#00F5D4] text-white outline-none"
                />
              </div>

              {/* Submit Button */}
              <div className="pt-2 border-t border-white/10 flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsModalOpen(false);
                    onCloseAuditionModal?.();
                  }}
                  className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold cursor-pointer"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 py-3 px-5 rounded-xl bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#D97706] hover:brightness-110 text-black font-extrabold text-sm flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(245,158,11,0.5)] cursor-pointer disabled:opacity-50"
                >
                  <Send className="w-4 h-4 fill-black" />
                  <span>{isSubmitting ? 'Submitting Demo...' : `Submit Audition for Slot #${selectedSlot}`}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FULL-SIZE CAMPAIGN POSTER JPEG LIGHTBOX */}
      {isPosterZoomOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Full-size Owna Gun Riddim Campaign Poster"
          onClick={() => setIsPosterZoomOpen(false)}
          className="fixed inset-0 z-50 bg-black/92 backdrop-blur-md flex items-center justify-center p-4 sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-2xl w-full space-y-4 flex flex-col items-center"
          >
            <button
              type="button"
              onClick={() => setIsPosterZoomOpen(false)}
              aria-label="Close full-size poster"
              className="self-end w-10 h-10 rounded-full bg-white/12 hover:bg-white/22 text-white flex items-center justify-center cursor-pointer transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
              alt="Owna Gun Riddim official campaign poster full size"
              referrerPolicy="no-referrer"
              className="w-full max-h-[75vh] object-contain rounded-2xl border border-amber-400/50 shadow-2xl"
            />
            <div className="flex flex-wrap items-center justify-center gap-3">
              <a
                href="/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg"
                download="Owna_Gun_Riddim_DJ_Fresh_Air_Poster.jpg"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071A18] font-bold text-sm transition-colors cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download Official Poster JPEG
              </a>
              <button
                type="button"
                onClick={() => {
                  setIsPosterZoomOpen(false);
                  setIsModalOpen(true);
                }}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white/12 hover:bg-white/20 text-white font-semibold text-sm transition-colors cursor-pointer"
              >
                <Mic className="w-4 h-4 text-amber-300" />
                Submit Your Demo
              </button>
            </div>
          </div>
        </div>
      )}
      </div>
      </section>
    </div>
  );
}
