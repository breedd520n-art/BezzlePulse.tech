import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react';
import {
  AlertTriangle,
  Award,
  Check,
  CheckCircle2,
  Compass,
  Download,
  Edit3,
  Flame,
  ImagePlus,
  KeyRound,
  Lock,
  MessageCircle,
  Mic2,
  Music2,
  Pause,
  Phone,
  Play,
  Radio,
  RefreshCw,
  Send,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Trash2,
  Unlock,
  Upload,
  X,
  Zap,
} from 'lucide-react';
import type {
  ArtistAudition,
  FreshAirRiddimGenre,
  FreshAirRiddimUpload,
  NavTab,
  SoundtrackItem,
} from '../types';
import ownaGunCampaignBanner from '../assets/images/owna_gun_campaign_banner_1797775292029.jpg';
import { compressImageToDataUrl, formatTimeAgo } from '../utils/imageUpload';
import {
  formatMbSize,
  INLINE_RIDDIM_MAX_BYTES,
  isChunkedRiddimUrl,
  loadChunkedRiddimObjectUrl,
  MAX_RIDDIM_UPLOAD_BYTES,
  RIDDIM_CHUNK_RAW_BYTES,
  verifyChunkedRiddimExists,
} from '../utils/riddimChunkStorage';
import { TropicalLeafCorners } from './TropicalLeafCorners';

export interface CreateFreshAirRiddimPayload {
  title: string;
  genre: FreshAirRiddimGenre;
  bpm: number;
  musicalKey: string;
  mediaUrl: string;
  mediaKind: 'audio' | 'video';
  mediaFile?: File;
  coverUrl: string;
  coverPosition?: 'top' | 'center' | 'bottom';
  coverFit?: 'cover' | 'contain';
  description: string;
  onUploadProgress?: (uploadedChunks: number, totalChunks: number) => void;
}

export interface UpdateFreshAirRiddimPayload {
  title: string;
  genre: FreshAirRiddimGenre;
  bpm: number;
  musicalKey: string;
  mediaUrl?: string;
  mediaKind?: 'audio' | 'video';
  coverUrl: string;
  coverPosition: 'top' | 'center' | 'bottom';
  coverFit: 'cover' | 'contain';
  description: string;
}

interface DjFreshAirHubProps {
  onNavigateTab: (tab: NavTab) => void;
  onOpenAuditionModal: (slotNumber?: number) => void;
  auditions: ArtistAudition[];
  onToast: (msg: string) => void;
  isFounderVerified?: boolean;
  signedInVerifiedEmail?: string | null;
  djFreshAirAuthorizedEmail?: string;
  isAuthorizedDjFreshAir?: boolean;
  uploadedRiddims?: FreshAirRiddimUpload[];
  onSaveProducerEmail?: (email: string) => Promise<void>;
  onUploadRiddim?: (payload: CreateFreshAirRiddimPayload) => Promise<void>;
  onUpdateRiddim?: (riddimId: string, payload: UpdateFreshAirRiddimPayload) => Promise<void>;
  onDeleteRiddim?: (riddimId: string) => Promise<void>;
  onIncrementRiddimPlay?: (riddimId: string) => void;
  onOpenSignIn?: () => void;
  onAddTrackToSoundSystem?: (track: SoundtrackItem) => void;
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
    coverUrl: ownaGunCampaignBanner,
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

const RIDDIM_GENRES: FreshAirRiddimGenre[] = [
  'Hardcore Dancehall',
  'Trap Dancehall',
  'Sound Clash Dubplate',
  'One Drop Roots',
  'Bashment / Soca',
  '808 Instrumental',
];

function isSafeHttpsOrDataMedia(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('data:audio/') || trimmed.startsWith('data:video/') || trimmed.startsWith('data:image/')) {
    return true;
  }
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

const DEFAULT_FRESH_AIR_COVER = '/assets/aistudio/IMG-20261220-WA0002_71015b13.jpg';
const SPVZO_FALLBACK_COVER = '/assets/aistudio/IMG-20261222-WA0012_4b26bd8c.jpg';

function isFreshAirLogoUrl(url?: string): boolean {
  return Boolean(url && url.includes('IMG-20261220-WA0008_50e2814d'));
}

function getRiddimFallbackCover(title?: string): string {
  if (title && /\bsp[av]z+o\b/i.test(title)) {
    return SPVZO_FALLBACK_COVER;
  }
  return DEFAULT_FRESH_AIR_COVER;
}

function getCoverAlignClass(
  position: 'top' | 'center' | 'bottom' = 'center',
  fit: 'cover' | 'contain' = 'contain',
): string {
  const fitClass = fit === 'cover' ? 'object-cover' : 'object-contain bg-[#031411]';
  const posClass =
    position === 'top'
      ? 'object-top'
      : position === 'bottom'
        ? 'object-bottom'
        : 'object-center';
  return `${fitClass} ${posClass}`;
}

/**
 * Grabs a real compressed JPEG thumbnail frame from an uploaded video file
 * so every DJ Fresh Air video upload automatically displays a crisp thumbnail.
 */
function captureVideoThumbnailDataUrl(file: File): Promise<string | null> {
  return new Promise((resolve) => {
    const objectUrl = URL.createObjectURL(file);
    const video = document.createElement('video');
    let settled = false;
    const finish = (result: string | null) => {
      if (settled) return;
      settled = true;
      URL.revokeObjectURL(objectUrl);
      video.removeAttribute('src');
      resolve(result);
    };

    const timeout = window.setTimeout(() => finish(null), 5000);
    video.muted = true;
    video.playsInline = true;
    video.preload = 'metadata';

    video.onloadedmetadata = () => {
      const targetTime = Number.isFinite(video.duration) && video.duration > 1 ? Math.min(1, video.duration / 3) : 0;
      video.currentTime = targetTime;
    };

    video.onseeked = () => {
      window.clearTimeout(timeout);
      try {
        const vw = video.videoWidth || 640;
        const vh = video.videoHeight || 360;
        const maxW = 640;
        const scale = Math.min(1, maxW / vw);
        const canvas = document.createElement('canvas');
        canvas.width = Math.max(1, Math.round(vw * scale));
        canvas.height = Math.max(1, Math.round(vh * scale));
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          finish(null);
          return;
        }
        ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.72);
        finish(dataUrl.length <= 65000 ? dataUrl : null);
      } catch {
        finish(null);
      }
    };

    video.onerror = () => {
      window.clearTimeout(timeout);
      finish(null);
    };

    video.src = objectUrl;
  });
}

function probeMediaElementLoad(
  url: string,
  kind: 'audio' | 'video',
): Promise<{ ok: boolean; reason?: string }> {
  return new Promise((resolve) => {
    if (!url || !isSafeHttpsOrDataMedia(url)) {
      resolve({ ok: false, reason: 'Invalid or empty media link.' });
      return;
    }
    const el = document.createElement(kind === 'video' ? 'video' : 'audio');
    let settled = false;
    const finish = (res: { ok: boolean; reason?: string }) => {
      if (settled) return;
      settled = true;
      window.clearTimeout(timer);
      el.onloadedmetadata = null;
      el.oncanplay = null;
      el.onerror = null;
      el.removeAttribute('src');
      el.load();
      resolve(res);
    };

    const timer = window.setTimeout(
      () => finish({ ok: false, reason: 'Timed out loading media stream (broken link or blocked).' }),
      6500,
    );

    el.preload = 'metadata';
    el.muted = true;
    el.onloadedmetadata = () => finish({ ok: true });
    el.oncanplay = () => finish({ ok: true });
    el.onerror = () =>
      finish({ ok: false, reason: 'File or stream failed to load (missing, deleted, or unsupported format).' });
    el.src = url;
  });
}

function readFileAsDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read selected file.'));
      }
    };
    reader.onerror = () => reject(new Error('Unable to read selected file.'));
    reader.readAsDataURL(file);
  });
}

export function DjFreshAirHub({
  onNavigateTab: _onNavigateTab,
  onOpenAuditionModal,
  auditions: _auditions,
  onToast,
  isFounderVerified = false,
  signedInVerifiedEmail = null,
  djFreshAirAuthorizedEmail = '',
  isAuthorizedDjFreshAir = false,
  uploadedRiddims = [],
  onSaveProducerEmail,
  onUploadRiddim,
  onUpdateRiddim,
  onDeleteRiddim,
  onIncrementRiddimPlay,
  onOpenSignIn,
  onAddTrackToSoundSystem,
}: DjFreshAirHubProps) {
  const [isPlayingRiddim, setIsPlayingRiddim] = useState(false);
  const [activeReleaseTab, setActiveReleaseTab] = useState<
    'featured' | 'upload' | 'discography' | 'booking' | 'bio'
  >('featured');

  // Founder Email Lock Config State
  const [producerEmailInput, setProducerEmailInput] = useState(
    djFreshAirAuthorizedEmail || '',
  );
  const [isSavingEmail, setIsSavingEmail] = useState(false);

  useEffect(() => {
    if (djFreshAirAuthorizedEmail) {
      setProducerEmailInput(djFreshAirAuthorizedEmail);
    }
  }, [djFreshAirAuthorizedEmail]);

  // Exclusive DJ Fresh Air Riddim Upload State
  const [riddimTitle, setRiddimTitle] = useState('');
  const [riddimGenre, setRiddimGenre] =
    useState<FreshAirRiddimGenre>('Hardcore Dancehall');
  const [riddimBpm, setRiddimBpm] = useState(105);
  const [riddimKey, setRiddimKey] = useState('F# Minor');
  const [riddimDescription, setRiddimDescription] = useState('');
  const [riddimMediaUrl, setRiddimMediaUrl] = useState('');
  const [riddimMediaKind, setRiddimMediaKind] = useState<'audio' | 'video'>('audio');
  const [pendingMediaFile, setPendingMediaFile] = useState<File | null>(null);
  const [riddimCoverUrl, setRiddimCoverUrl] = useState('');
  const [riddimCoverPosition, setRiddimCoverPosition] = useState<'top' | 'center' | 'bottom'>('center');
  const [riddimCoverFit, setRiddimCoverFit] = useState<'cover' | 'contain'>('contain');
  const [mediaFileName, setMediaFileName] = useState('');
  const [isProcessingMedia, setIsProcessingMedia] = useState(false);
  const [isUploadingRiddim, setIsUploadingRiddim] = useState(false);
  const [uploadProgress, setUploadProgress] = useState<{ current: number; total: number } | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);
  const [playingUploadId, setPlayingUploadId] = useState<string | null>(null);
  const [resolvedChunkUrls, setResolvedChunkUrls] = useState<Record<string, string>>({});
  const [loadingChunkProgress, setLoadingChunkProgress] = useState<
    Record<string, { loaded: number; total: number }>
  >({});
  const [chunkLoadErrors, setChunkLoadErrors] = useState<Record<string, string>>({});
  const [mediaHealth, setMediaHealth] = useState<
    Record<string, { status: 'checking' | 'working' | 'broken'; reason?: string }>
  >({});
  const [isCheckingAll, setIsCheckingAll] = useState(false);
  const [confirmDeleteBroken, setConfirmDeleteBroken] = useState(false);
  const [isDeletingBroken, setIsDeletingBroken] = useState(false);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [brokenCoverIds, setBrokenCoverIds] = useState<Record<string, boolean>>({});
  const [isCapturingThumb, setIsCapturingThumb] = useState(false);
  const [vaultFilter, setVaultFilter] = useState<'all' | 'working' | 'broken' | 'audio' | 'video'>('all');

  // Edit / Adjust Modal State
  const [editingRiddim, setEditingRiddim] = useState<FreshAirRiddimUpload | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editGenre, setEditGenre] = useState<FreshAirRiddimGenre>('Hardcore Dancehall');
  const [editBpm, setEditBpm] = useState(105);
  const [editKey, setEditKey] = useState('F# Minor');
  const [editDescription, setEditDescription] = useState('');
  const [editMediaUrl, setEditMediaUrl] = useState('');
  const [editCoverUrl, setEditCoverUrl] = useState('');
  const [editCoverPosition, setEditCoverPosition] = useState<'top' | 'center' | 'bottom'>('center');
  const [editCoverFit, setEditCoverFit] = useState<'cover' | 'contain'>('cover');
  const [editError, setEditError] = useState<string | null>(null);
  const [isSavingEdit, setIsSavingEdit] = useState(false);
  const [confirmDeleteInEditor, setConfirmDeleteInEditor] = useState(false);

  // Booking Form State
  const [bookingName, setBookingName] = useState('');
  const [bookingContact, setBookingContact] = useState('');
  const [bookingType, setBookingType] = useState('Dubplate Special');
  const [bookingMessage, setBookingMessage] = useState('');
  const [isSubmittingBooking, setIsSubmittingBooking] = useState(false);

  const handleSaveProducerEmailSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!onSaveProducerEmail) return;
    const cleaned = producerEmailInput.trim().toLowerCase();
    if (!/^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/.test(cleaned)) {
      onToast('Enter a valid email address for DJ Fresh Air (e.g. djfreshair@gmail.com).');
      return;
    }
    setIsSavingEmail(true);
    try {
      await onSaveProducerEmail(cleaned);
    } finally {
      setIsSavingEmail(false);
    }
  };

  const handlePickRiddimMediaFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    const isAudio =
      file.type.startsWith('audio/') ||
      /\.(mp3|wav|m4a|ogg|aac)$/i.test(file.name);
    const isVideo =
      file.type.startsWith('video/') || /\.(mp4|webm|mov)$/i.test(file.name);
    if (!isAudio && !isVideo) {
      setUploadError('Choose an MP3, WAV, M4A, OGG audio file or MP4/WebM beat video.');
      e.target.value = '';
      return;
    }
    if (file.size > MAX_RIDDIM_UPLOAD_BYTES) {
      setUploadError(
        `This file is ${formatMbSize(file.size)}. Direct cloud-synced uploads support files up to 10 MB — compress your file under 10 MB or paste a direct https:// stream URL below.`,
      );
      e.target.value = '';
      return;
    }

    if (file.size > INLINE_RIDDIM_MAX_BYTES) {
      // Chunked cloud upload (450 KB to 10 MB) — keeps mobile RAM low and bypasses Firestore 1 MiB doc limit
      setPendingMediaFile(file);
      setRiddimMediaUrl('');
      setRiddimMediaKind(isVideo ? 'video' : 'audio');
      setMediaFileName(file.name);
      if (!riddimTitle.trim()) {
        setRiddimTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 90));
      }
      if (isVideo && !riddimCoverUrl) {
        setIsCapturingThumb(true);
        void captureVideoThumbnailDataUrl(file).then((thumb) => {
          if (thumb) setRiddimCoverUrl(thumb);
          setIsCapturingThumb(false);
        });
      }
      e.target.value = '';
      return;
    }

    setIsProcessingMedia(true);
    try {
      const encoded = await readFileAsDataUrl(file);
      if (encoded.length > 670000) {
        // Fallback smoothly to chunked upload if base64 overhead pushed it near single-doc limit
        setPendingMediaFile(file);
        setRiddimMediaUrl('');
      } else {
        setPendingMediaFile(null);
        setRiddimMediaUrl(encoded);
      }
      setRiddimMediaKind(isVideo ? 'video' : 'audio');
      setMediaFileName(file.name);
      if (!riddimTitle.trim()) {
        setRiddimTitle(file.name.replace(/\.[^/.]+$/, '').replace(/[_-]+/g, ' ').slice(0, 90));
      }
      if (isVideo && !riddimCoverUrl) {
        setIsCapturingThumb(true);
        void captureVideoThumbnailDataUrl(file).then((thumb) => {
          if (thumb) setRiddimCoverUrl(thumb);
          setIsCapturingThumb(false);
        });
      }
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to read media file.');
    } finally {
      setIsProcessingMedia(false);
      e.target.value = '';
    }
  };

  const handlePickCoverArt = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError(null);
    try {
      const compressed = await compressImageToDataUrl(file, 640, 0.72, 58000);
      setRiddimCoverUrl(compressed);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Unable to process cover image.');
    } finally {
      e.target.value = '';
    }
  };

  const handlePublishRiddim = async (e: FormEvent) => {
    e.preventDefault();
    setUploadError(null);
    if (!isAuthorizedDjFreshAir || !onUploadRiddim) {
      setUploadError('Only DJ Fresh Air signed in with his verified producer email can upload riddims.');
      return;
    }
    if (riddimTitle.trim().length < 2) {
      setUploadError('Enter a riddim title.');
      return;
    }
    if (!pendingMediaFile && !isSafeHttpsOrDataMedia(riddimMediaUrl)) {
      setUploadError('Upload an MP3/WAV/MP4 file (up to 10 MB) or paste a valid https:// audio/video URL.');
      return;
    }
    const safeBpm = Math.max(50, Math.min(220, Math.round(Number(riddimBpm) || 105)));

    setIsUploadingRiddim(true);
    setUploadProgress(
      pendingMediaFile
        ? { current: 0, total: Math.ceil(pendingMediaFile.size / RIDDIM_CHUNK_RAW_BYTES) }
        : null,
    );
    try {
      const safeCoverUrl = riddimCoverUrl.trim();
      if (safeCoverUrl.startsWith('data:') && safeCoverUrl.length > 69000) {
        setUploadError('Cover artwork is too large — pick a smaller image.');
        setIsUploadingRiddim(false);
        setUploadProgress(null);
        return;
      }
      await onUploadRiddim({
        title: riddimTitle.trim().slice(0, 100),
        genre: riddimGenre,
        bpm: safeBpm,
        musicalKey: riddimKey.trim().slice(0, 24) || 'C Minor',
        mediaUrl: pendingMediaFile ? '' : riddimMediaUrl.trim(),
        mediaKind: riddimMediaKind,
        mediaFile: pendingMediaFile || undefined,
        coverUrl: safeCoverUrl.startsWith('data:') ? safeCoverUrl : safeCoverUrl.slice(0, 68000),
        coverPosition: riddimCoverPosition,
        coverFit: riddimCoverFit,
        description: riddimDescription.trim().slice(0, 600),
        onUploadProgress: (current, total) => setUploadProgress({ current, total }),
      });
      setRiddimTitle('');
      setRiddimDescription('');
      setRiddimMediaUrl('');
      setPendingMediaFile(null);
      setRiddimCoverUrl('');
      setRiddimCoverPosition('center');
      setRiddimCoverFit('contain');
      setMediaFileName('');
    } catch (err) {
      setUploadError(
        err instanceof Error ? err.message : 'Could not publish riddim. Verify producer email authorization.',
      );
    } finally {
      setIsUploadingRiddim(false);
      setUploadProgress(null);
    }
  };

  const resolvePlayableMediaUrl = async (
    item: FreshAirRiddimUpload,
  ): Promise<string | null> => {
    if (!item.isChunked && !isChunkedRiddimUrl(item.mediaUrl)) {
      return item.mediaUrl;
    }
    if (resolvedChunkUrls[item.id]) {
      return resolvedChunkUrls[item.id];
    }
    setChunkLoadErrors((prev) => {
      const next = { ...prev };
      delete next[item.id];
      return next;
    });
    const expected = item.chunkCount || 1;
    setLoadingChunkProgress((prev) => ({
      ...prev,
      [item.id]: { loaded: 0, total: expected },
    }));
    try {
      const url = await loadChunkedRiddimObjectUrl({
        riddimId: item.id,
        mimeType:
          item.mediaMimeType || (item.mediaKind === 'video' ? 'video/mp4' : 'audio/mpeg'),
        fallbackKind: item.mediaKind,
        expectedChunks: expected,
        onProgress: (loaded, total) =>
          setLoadingChunkProgress((prev) => ({ ...prev, [item.id]: { loaded, total } })),
      });
      setResolvedChunkUrls((prev) => ({ ...prev, [item.id]: url }));
      setMediaHealth((prev) => ({ ...prev, [item.id]: { status: 'working' } }));
      return url;
    } catch (err) {
      const msg = err instanceof Error ? err.message : 'Failed to load studio master.';
      setChunkLoadErrors((prev) => ({ ...prev, [item.id]: msg }));
      setMediaHealth((prev) => ({ ...prev, [item.id]: { status: 'broken', reason: msg } }));
      onToast(msg);
      return null;
    } finally {
      setLoadingChunkProgress((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
    }
  };

  const handleCheckAllUploads = async () => {
    if (uploadedRiddims.length === 0 || isCheckingAll) return;
    setIsCheckingAll(true);
    setConfirmDeleteBroken(false);

    const pendingMap: Record<string, { status: 'checking' }> = {};
    for (const item of uploadedRiddims) {
      pendingMap[item.id] = { status: 'checking' };
    }
    setMediaHealth((prev) => ({ ...prev, ...pendingMap }));

    let workingCount = 0;
    let brokenCount = 0;

    await Promise.all(
      uploadedRiddims.map(async (item) => {
        const isChunked = Boolean(item.isChunked || isChunkedRiddimUrl(item.mediaUrl));
        let res: { ok: boolean; reason?: string };

        if (isChunked) {
          res = await verifyChunkedRiddimExists(item.id);
        } else {
          res = await probeMediaElementLoad(item.mediaUrl, item.mediaKind);
        }

        if (res.ok) {
          workingCount += 1;
          setMediaHealth((prev) => ({ ...prev, [item.id]: { status: 'working' } }));
        } else {
          brokenCount += 1;
          setMediaHealth((prev) => ({
            ...prev,
            [item.id]: { status: 'broken', reason: res.reason || 'Upload did not load.' },
          }));
        }
      }),
    );

    setIsCheckingAll(false);
    onToast(
      brokenCount > 0
        ? `Check complete: ${workingCount} working, ${brokenCount} broken upload(s) ready to delete.`
        : `All ${workingCount} upload(s) checked out working!`,
    );
  };

  const brokenUploadIds = uploadedRiddims
    .filter((item) => mediaHealth[item.id]?.status === 'broken' || Boolean(chunkLoadErrors[item.id]))
    .map((item) => item.id);

  const workingUploadCount = uploadedRiddims.filter(
    (item) => mediaHealth[item.id]?.status === 'working',
  ).length;

  const handleCheckSingleUpload = async (item: FreshAirRiddimUpload) => {
    setMediaHealth((prev) => ({ ...prev, [item.id]: { status: 'checking' } }));
    const isChunked = Boolean(item.isChunked || isChunkedRiddimUrl(item.mediaUrl));
    const res = isChunked
      ? await verifyChunkedRiddimExists(item.id)
      : await probeMediaElementLoad(item.mediaUrl, item.mediaKind);

    if (res.ok) {
      setChunkLoadErrors((prev) => {
        const next = { ...prev };
        delete next[item.id];
        return next;
      });
      setMediaHealth((prev) => ({ ...prev, [item.id]: { status: 'working' } }));
      onToast(`"${item.title}" is working and ready to play!`);
    } else {
      setMediaHealth((prev) => ({
        ...prev,
        [item.id]: { status: 'broken', reason: res.reason || 'Upload did not load.' },
      }));
      onToast(`"${item.title}" looks broken: ${res.reason || 'failed to load.'}`);
    }
  };

  const openEditModal = (item: FreshAirRiddimUpload) => {
    setEditingRiddim(item);
    setEditTitle(item.title);
    setEditGenre(item.genre);
    setEditBpm(item.bpm);
    setEditKey(item.musicalKey);
    setEditDescription(item.description || '');
    setEditMediaUrl(
      item.isChunked || isChunkedRiddimUrl(item.mediaUrl) ? '' : item.mediaUrl,
    );
    setEditCoverUrl(isFreshAirLogoUrl(item.coverUrl) ? '' : item.coverUrl || '');
    setEditCoverPosition(item.coverPosition || 'center');
    setEditCoverFit(item.coverFit || 'contain');
    setEditError(null);
    setConfirmDeleteInEditor(false);
  };

  const handlePickEditCoverFile = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setEditError(null);
    try {
      const compressed = await compressImageToDataUrl(file, 640, 0.72, 58000);
      setEditCoverUrl(compressed);
    } catch (err) {
      setEditError(err instanceof Error ? err.message : 'Unable to process cover image.');
    } finally {
      e.target.value = '';
    }
  };

  const handleSaveEdit = async (e: FormEvent) => {
    e.preventDefault();
    if (!editingRiddim || !onUpdateRiddim) return;
    setEditError(null);
    if (editTitle.trim().length < 2) {
      setEditError('Enter a riddim title (at least 2 characters).');
      return;
    }
    const isChunked = Boolean(
      editingRiddim.isChunked || isChunkedRiddimUrl(editingRiddim.mediaUrl),
    );
    if (!isChunked && editMediaUrl.trim() && !isSafeHttpsOrDataMedia(editMediaUrl.trim())) {
      setEditError('Enter a valid https:// audio/video URL (or keep the current file).');
      return;
    }
    const trimmedEditCover = editCoverUrl.trim();
    if (trimmedEditCover && !isSafeHttpsOrDataMedia(trimmedEditCover)) {
      setEditError('Enter a valid https:// image URL or upload a cover file.');
      return;
    }
    if (trimmedEditCover.startsWith('data:') && trimmedEditCover.length > 69000) {
      setEditError('Cover artwork is too large — please choose a smaller image.');
      return;
    }

    setIsSavingEdit(true);
    try {
      await onUpdateRiddim(editingRiddim.id, {
        title: editTitle.trim().slice(0, 100),
        genre: editGenre,
        bpm: Math.max(50, Math.min(220, Math.round(Number(editBpm) || 105))),
        musicalKey: editKey.trim().slice(0, 24) || 'C Minor',
        mediaUrl: !isChunked && editMediaUrl.trim() ? editMediaUrl.trim() : undefined,
        mediaKind:
          !isChunked && editMediaUrl.trim()
            ? /\.(mp4|webm|mov)/i.test(editMediaUrl.trim())
              ? 'video'
              : editingRiddim.mediaKind
            : undefined,
        coverUrl: trimmedEditCover.startsWith('data:')
          ? trimmedEditCover
          : trimmedEditCover.slice(0, 68000),
        coverPosition: editCoverPosition,
        coverFit: editCoverFit,
        description: editDescription.trim().slice(0, 600),
      });
      setBrokenCoverIds((prev) => {
        const next = { ...prev };
        delete next[editingRiddim.id];
        return next;
      });
      setEditingRiddim(null);
    } catch (err) {
      setEditError(
        err instanceof Error ? err.message : 'Could not save edits. Check sign-in permissions.',
      );
    } finally {
      setIsSavingEdit(false);
    }
  };

  const handleConfirmSingleDelete = async (riddimId: string) => {
    if (!onDeleteRiddim || deletingId) return;
    setDeletingId(riddimId);
    try {
      await onDeleteRiddim(riddimId);
      setConfirmDeleteId(null);
      if (editingRiddim?.id === riddimId) {
        setEditingRiddim(null);
        setConfirmDeleteInEditor(false);
      }
    } finally {
      setDeletingId(null);
    }
  };

  const handleDeleteAllBroken = async () => {
    if (!onDeleteRiddim || brokenUploadIds.length === 0 || isDeletingBroken) return;
    setIsDeletingBroken(true);
    let removed = 0;
    for (const id of brokenUploadIds) {
      try {
        await onDeleteRiddim(id);
        removed += 1;
      } catch {
        // continue deleting remaining broken uploads
      }
    }
    setIsDeletingBroken(false);
    setConfirmDeleteBroken(false);
    onToast(`Deleted ${removed} broken upload(s) from DJ Fresh Air vault.`);
  };

  const filteredUploadedRiddims = uploadedRiddims.filter((item) => {
    if (vaultFilter === 'all') return true;
    const health = mediaHealth[item.id];
    const isBroken = health?.status === 'broken' || Boolean(chunkLoadErrors[item.id]);
    const isWorking = health?.status === 'working' && !isBroken;
    if (vaultFilter === 'broken') return isBroken;
    if (vaultFilter === 'working') return isWorking;
    if (vaultFilter === 'audio') return item.mediaKind === 'audio';
    if (vaultFilter === 'video') return item.mediaKind === 'video';
    return true;
  });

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

          {/* Right: DJ Fresh Air Bio & Clean Actions (cover arts unobstructed on left) */}
          <div className="lg:col-span-7 space-y-5 text-left">
            <div className="space-y-1">
              <p className="text-xs font-medium text-sky-300">
                Official Producer · Kingston &amp; St. Thomas, Jamaica
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white tracking-tight leading-[1.04]">
                DJ Fresh Air
              </h1>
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

              <button
                type="button"
                onClick={() => {
                  setActiveReleaseTab('upload');
                  window.setTimeout(() => {
                    document
                      .getElementById('freshair-exclusive-upload-studio')
                      ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                  }, 60);
                }}
                className={`inline-flex items-center gap-2 px-5 py-3 rounded-xl font-bold text-sm transition-colors cursor-pointer whitespace-nowrap border ${
                  isAuthorizedDjFreshAir
                    ? 'bg-emerald-400 hover:bg-emerald-300 text-[#031F1B] border-emerald-200 shadow-[0_0_20px_rgba(52,211,153,0.4)]'
                    : 'bg-white/10 hover:bg-white/20 text-emerald-100 border-emerald-400/45'
                }`}
              >
                {isAuthorizedDjFreshAir ? (
                  <Unlock className="w-4 h-4" />
                ) : (
                  <Lock className="w-4 h-4 text-amber-300" />
                )}
                Producer Riddim Upload
              </button>

              <a
                href="https://wa.me/?text=Hello%20DJ%20Fresh%20Air%20and%20Bezzle%20Bezzle%20Ent,%20I%20am%20interested%20in%20Owna%20Gun%20Riddim%20demo%20or%20dubplate%20booking"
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
          onClick={() => setActiveReleaseTab('upload')}
          className={`px-4 py-2 rounded-xl text-sm font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
            activeReleaseTab === 'upload'
              ? 'bg-gradient-to-r from-[#0B2523] to-[#0F766E] text-white shadow-sm'
              : 'bg-emerald-50 text-emerald-950 border border-emerald-300/80 hover:bg-emerald-100'
          }`}
        >
          {isAuthorizedDjFreshAir ? (
            <Unlock className="w-4 h-4 text-emerald-400" />
          ) : (
            <Lock className="w-4 h-4 text-amber-600" />
          )}
          <span>DJ Fresh Air Riddim Vault &amp; Upload</span>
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
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-stretch">
          {FRESH_AIR_RELEASES.map((rel) => (
            <div
              key={rel.id}
              className="modern-light-card p-4 sm:p-5 flex flex-col justify-between h-full border border-slate-200/80 hover:border-amber-400/70 transition-colors"
            >
              <div className="space-y-3.5">
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[#031411] ring-1 ring-slate-900/10">
                  <img
                    src={rel.coverUrl}
                    alt={rel.title}
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = DEFAULT_FRESH_AIR_COVER;
                    }}
                    className="w-full h-full object-contain bg-[#031411]"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-bold uppercase tracking-wider text-[#0F766E]">
                    <span>
                      {rel.genre} · {rel.bpm} BPM
                    </span>
                    <span className="text-[#0B2523] font-mono-num">{rel.year}</span>
                  </div>
                  <h4 className="font-display text-lg font-bold text-[#0B2523] leading-snug line-clamp-2">
                    {rel.title}
                  </h4>
                  <p className="text-xs text-[#526562]">{rel.credits}</p>
                </div>

                <p className="text-xs text-[#425754] leading-relaxed">
                  {rel.description}
                </p>
              </div>

              <div className="pt-3.5 mt-4 border-t border-slate-200/80 flex items-center justify-between gap-2">
                <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200 truncate">
                  {rel.status}
                </span>

                <button
                  type="button"
                  onClick={() => onOpenAuditionModal()}
                  className="px-3.5 py-1.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-bold transition-colors cursor-pointer shrink-0"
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
          <div className="modern-light-shell relative p-6 sm:p-9 grid grid-cols-1 lg:grid-cols-12 gap-7 items-center">
            <div className="lg:col-span-7 space-y-4">
              <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#0B2523]">
                Biography: DJ Fresh Air &amp; The Bezzle Bezzle Sound
              </h3>

              <p className="text-sm text-[#425754] leading-relaxed">
                Rooted in the vibrant musical soil of Jamaica, <strong>DJ Fresh Air</strong> emerged from the grassroots sound system tradition, where selector timing, bass calibration, and crowd energy rule supreme.
              </p>

              <p className="text-sm text-[#425754] leading-relaxed">
                Known for his signature blend of thunderous 808 kicks, sharp dancehall snares, and dubwise textures, DJ Fresh Air has collaborated with top-tier selectors and producers across Kingston and St. Thomas.
                In 2026, he partnered with <strong>Bezzle Bezzle Ent AI</strong> to launch the ground-breaking <em>Owna Gun Riddim</em> 10-artist campaign and starred in the animated <strong>Yard Kings (Aruengo Original)</strong> series.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-stone-200 text-xs">
                <div>
                  <p className="font-bold text-[#0B2523]">Production Headquarters:</p>
                  <p className="text-[#526562]">Kingston &amp; St. Thomas, Jamaica</p>
                </div>
                <div>
                  <p className="font-bold text-[#0B2523]">Collab Label &amp; Series:</p>
                  <p className="text-[#526562]">Bezzle Bezzle Ent · Yard Kings / OG Circle</p>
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

            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-slate-300/80 bg-[#051412] shadow-lg">
                <img
                  src="/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg"
                  alt="Yard Kings: DJ Fresh Air — Cartoon Persona (Aruengo Original)"
                  referrerPolicy="no-referrer"
                  className="w-full h-auto object-contain"
                />
                <div className="p-3 bg-[#061816] text-white flex items-center justify-between gap-2 text-xs">
                  <span className="font-bold text-amber-300">Yard Kings · Cartoon Persona</span>
                  <a
                    href="/assets/aistudio/IMG-20261223-WA0022_068a758d.jpg"
                    download="Yard-Kings-DJ-Fresh-Air-Cartoon-Persona.jpg"
                    className="text-emerald-300 hover:underline font-semibold"
                  >
                    Save Sheet
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* DEDICATED DJ FRESH AIR EXCLUSIVE RIDDIM UPLOAD STUDIO & PUBLIC RIDDIM DROPS */}
      <section
        id="freshair-exclusive-upload-studio"
        className={`relative scroll-mt-24 ${
          activeReleaseTab === 'upload' ? 'ring-2 ring-emerald-400/60 rounded-3xl' : ''
        }`}
      >
        <TropicalLeafCorners variant="dark" size="lg" edges />
        <div className="modern-shell p-5 sm:p-8 bg-gradient-to-br from-[#041D1A] via-[#062722] to-[#0B1C19] text-white border border-emerald-400/35 shadow-[0_24px_60px_-16px_rgba(0,0,0,0.65)] space-y-6">
          {/* Section Header */}
          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-xl bg-amber-400/15 border border-amber-400/40 text-amber-200 text-xs font-extrabold uppercase tracking-wider">
                {isAuthorizedDjFreshAir ? (
                  <ShieldCheck className="w-4 h-4 text-emerald-300" />
                ) : (
                  <Lock className="w-4 h-4 text-amber-300" />
                )}
                DJ Fresh Air Exclusive Studio · Verified Email Lock
              </div>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white">
                DJ Fresh Air Riddim Vault &amp; Producer Upload Area
              </h2>
              <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl">
                Dedicated studio dropbox where DJ Fresh Air uploads his official riddims from his own verified email account. Public visitors can stream and download his uploaded riddims below, while uploads are locked strictly to his email.
              </p>
            </div>

            {!isAuthorizedDjFreshAir && onOpenSignIn && (
              <button
                type="button"
                onClick={onOpenSignIn}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 to-yellow-300 text-[#061816] text-xs font-black shadow-lg hover:brightness-105 cursor-pointer shrink-0"
              >
                <KeyRound className="w-4 h-4" />
                Producer Sign In (DJ Fresh Air Only)
              </button>
            )}
          </div>

          {/* FOUNDER-ONLY PRODUCER EMAIL LOCK CONTROL (Visible strictly to verified Founder Admin) */}
          {isFounderVerified && onSaveProducerEmail && (
            <form
              onSubmit={(e) => void handleSaveProducerEmailSubmit(e)}
              className="relative z-10 p-4 rounded-2xl bg-amber-500/10 border border-amber-400/45 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-extrabold text-amber-200">
                  <ShieldCheck className="w-4 h-4 text-amber-300" />
                  <span>Founder Control: Assign DJ Fresh Air&apos;s Authorized Upload Email</span>
                </div>
                {djFreshAirAuthorizedEmail && (
                  <span className="px-2.5 py-0.5 rounded-lg bg-emerald-500/20 border border-emerald-400/40 text-emerald-200 text-[11px] font-mono-num">
                    Active Lock: {djFreshAirAuthorizedEmail}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-amber-100/85">
                Only the verified Google email saved here is allowed by database security rules to upload or remove riddims in DJ Fresh Air&apos;s studio. No other user can upload.
              </p>
              <div className="flex flex-col sm:flex-row gap-2.5">
                <input
                  type="email"
                  required
                  value={producerEmailInput}
                  onChange={(e) => setProducerEmailInput(e.target.value)}
                  placeholder="Enter DJ Fresh Air's Google email (e.g. djfreshair...@gmail.com)"
                  className="flex-1 px-3.5 py-2 rounded-xl bg-black/40 border border-amber-300/35 text-xs text-white placeholder:text-white/45 focus:outline-none focus:border-amber-300"
                />
                <button
                  type="submit"
                  disabled={isSavingEmail}
                  className="px-4 py-2 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#061816] text-xs font-black cursor-pointer disabled:opacity-60 whitespace-nowrap"
                >
                  {isSavingEmail ? 'Saving Lock...' : 'Save Authorized Email'}
                </button>
              </div>
            </form>
          )}

          {/* EMAIL ACCESS STATUS & EXCLUSIVE UPLOADER FORM */}
          <div className="relative z-10">
            {isAuthorizedDjFreshAir ? (
              <form
                onSubmit={(e) => void handlePublishRiddim(e)}
                className="p-5 sm:p-6 rounded-3xl bg-gradient-to-br from-[#083129] via-[#05231E] to-[#081F1B] border-2 border-emerald-400/60 shadow-[0_0_32px_rgba(16,185,129,0.2)] space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-emerald-300 text-sm font-extrabold">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>Producer Studio Unlocked ({signedInVerifiedEmail})</span>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-emerald-400/20 border border-emerald-300/40 text-[11px] font-bold text-emerald-200">
                    DJ Fresh Air Official Uploader
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                      Riddim Title *
                    </label>
                    <input
                      type="text"
                      required
                      maxLength={100}
                      value={riddimTitle}
                      onChange={(e) => setRiddimTitle(e.target.value)}
                      placeholder="e.g. St. Thomas Street Riddim 2026"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/20 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                      Genre / Vibe
                    </label>
                    <select
                      value={riddimGenre}
                      onChange={(e) => setRiddimGenre(e.target.value as FreshAirRiddimGenre)}
                      className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/20 text-sm text-white focus:outline-none focus:border-emerald-400"
                    >
                      {RIDDIM_GENRES.map((g) => (
                        <option key={g} value={g} className="bg-[#05231E] text-white">
                          {g}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                        BPM
                      </label>
                      <input
                        type="number"
                        min={50}
                        max={220}
                        value={riddimBpm}
                        onChange={(e) => setRiddimBpm(Number(e.target.value) || 105)}
                        className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/20 text-sm font-mono-num text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                        Key
                      </label>
                      <input
                        type="text"
                        maxLength={24}
                        value={riddimKey}
                        onChange={(e) => setRiddimKey(e.target.value)}
                        placeholder="F# Min"
                        className="w-full px-3 py-2.5 rounded-xl bg-black/40 border border-white/20 text-sm text-white focus:outline-none focus:border-emerald-400"
                      />
                    </div>
                  </div>
                </div>

                {/* Audio/Video File Picker + Direct URL */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-4 rounded-2xl bg-black/30 border border-white/15">
                  <div className="lg:col-span-7 space-y-2">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-100">
                        Upload Riddim Audio/MP4 (up to 10 MB) or Direct Stream URL *
                      </span>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#061816] text-xs font-black cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        {isProcessingMedia ? 'Preparing...' : 'Choose MP3 / MP4'}
                        <input
                          type="file"
                          accept="audio/*,video/mp4,video/webm"
                          className="hidden"
                          onChange={(e) => void handlePickRiddimMediaFile(e)}
                        />
                      </label>
                    </div>
                    <input
                      type="url"
                      value={
                        pendingMediaFile || riddimMediaUrl.startsWith('data:')
                          ? ''
                          : riddimMediaUrl
                      }
                      onChange={(e) => {
                        const val = e.target.value;
                        setPendingMediaFile(null);
                        setRiddimMediaUrl(val);
                        setRiddimMediaKind(/\.(mp4|webm|mov)/i.test(val) ? 'video' : 'audio');
                        setMediaFileName('');
                      }}
                      placeholder={
                        pendingMediaFile
                          ? `Ready: ${pendingMediaFile.name} (${formatMbSize(pendingMediaFile.size)} · Cloud Chunked) ✓`
                          : riddimMediaUrl.startsWith('data:')
                            ? `File ready: ${mediaFileName || 'Riddim audio/clip'} ✓`
                            : 'Or paste direct https:// MP3, WAV, or MP4 riddim link'
                      }
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white placeholder:text-emerald-200/70 focus:outline-none focus:border-emerald-400"
                    />
                    {pendingMediaFile && (
                      <div className="flex items-center justify-between gap-2 text-[11px] text-emerald-300 font-semibold">
                        <span className="truncate">
                          Selected: {pendingMediaFile.name} ({formatMbSize(pendingMediaFile.size)})
                        </span>
                        <button
                          type="button"
                          onClick={() => {
                            setPendingMediaFile(null);
                            setMediaFileName('');
                          }}
                          className="text-rose-300 hover:text-rose-200 underline cursor-pointer shrink-0"
                        >
                          Clear
                        </button>
                      </div>
                    )}
                  </div>

                  <div className="lg:col-span-5 space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-emerald-100">
                        Aligned Thumbnail Preview (16:9)
                      </span>
                      <label className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold cursor-pointer">
                        <ImagePlus className="w-3.5 h-3.5 text-[#00F5D4]" />
                        {isCapturingThumb
                          ? 'Capturing...'
                          : riddimCoverUrl
                            ? 'Change Cover'
                            : 'Pick Cover'}
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => void handlePickCoverArt(e)}
                        />
                      </label>
                    </div>

                    <div className="rounded-xl overflow-hidden bg-[#031411] border border-white/15">
                      <div className="relative aspect-video w-full overflow-hidden">
                        <img
                          src={
                            riddimCoverUrl && !isFreshAirLogoUrl(riddimCoverUrl)
                              ? riddimCoverUrl
                              : DEFAULT_FRESH_AIR_COVER
                          }
                          alt="Upload cover art preview"
                          onError={(e) => {
                            (e.currentTarget as HTMLImageElement).src = DEFAULT_FRESH_AIR_COVER;
                          }}
                          className={`w-full h-full ${getCoverAlignClass(riddimCoverPosition, riddimCoverFit)}`}
                        />
                      </div>
                      <div className="px-2.5 py-1.5 bg-black/70 border-t border-white/10 flex items-center justify-between text-[10px]">
                        <span className="font-bold text-emerald-200 truncate">
                          {isCapturingThumb
                            ? 'Grabbing video frame...'
                            : riddimCoverUrl
                              ? 'Custom / Auto Cover Art'
                              : 'Owna Gun Cover Art'}
                        </span>
                        {riddimCoverUrl && (
                          <button
                            type="button"
                            onClick={() => setRiddimCoverUrl('')}
                            className="text-amber-300 hover:underline font-bold cursor-pointer shrink-0 ml-2"
                          >
                            Reset
                          </button>
                        )}
                      </div>

                      <div className="px-2.5 py-2 bg-black/55 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[10px]">
                        <div className="inline-flex items-center gap-1">
                          <span className="text-white/55 font-semibold mr-0.5">Align:</span>
                          {(['top', 'center', 'bottom'] as const).map((pos) => (
                            <button
                              key={pos}
                              type="button"
                              onClick={() => setRiddimCoverPosition(pos)}
                              className={`px-2 py-0.5 rounded-md font-bold capitalize cursor-pointer ${
                                riddimCoverPosition === pos
                                  ? 'bg-amber-400 text-[#061816]'
                                  : 'bg-white/10 text-white/80 hover:bg-white/20'
                              }`}
                            >
                              {pos}
                            </button>
                          ))}
                        </div>
                        <div className="inline-flex items-center gap-1">
                          <span className="text-white/55 font-semibold mr-0.5">Fit:</span>
                          {(['cover', 'contain'] as const).map((fit) => (
                            <button
                              key={fit}
                              type="button"
                              onClick={() => setRiddimCoverFit(fit)}
                              className={`px-2 py-0.5 rounded-md font-bold cursor-pointer ${
                                riddimCoverFit === fit
                                  ? 'bg-emerald-400 text-[#061816]'
                                  : 'bg-white/10 text-white/80 hover:bg-white/20'
                              }`}
                            >
                              {fit === 'cover' ? 'Fill' : 'Full'}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <input
                      type="text"
                      maxLength={600}
                      value={riddimDescription}
                      onChange={(e) => setRiddimDescription(e.target.value)}
                      placeholder="Short note (stems info, tempo vibe, vocalist call...)"
                      className="w-full px-3 py-2 rounded-xl bg-black/40 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                {uploadProgress && uploadProgress.total > 0 && (
                  <div className="space-y-1.5 p-3 rounded-xl bg-emerald-950/60 border border-emerald-400/40">
                    <div className="flex items-center justify-between text-xs font-bold text-emerald-200">
                      <span>
                        Uploading studio master ({uploadProgress.current} / {uploadProgress.total}{' '}
                        segments)...
                      </span>
                      <span className="font-mono">
                        {Math.round((uploadProgress.current / uploadProgress.total) * 100)}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-black/50 overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 transition-all duration-300"
                        style={{
                          width: `${Math.max(4, Math.round((uploadProgress.current / uploadProgress.total) * 100))}%`,
                        }}
                      />
                    </div>
                  </div>
                )}

                {uploadError && (
                  <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-xs font-semibold text-rose-100">
                    {uploadError}
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    type="submit"
                    disabled={isUploadingRiddim || isProcessingMedia}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 text-[#041816] text-sm font-black shadow-lg hover:brightness-105 cursor-pointer disabled:opacity-60"
                  >
                    <Upload className="w-4 h-4" />
                    {isUploadingRiddim
                      ? uploadProgress
                        ? `Uploading ${uploadProgress.current}/${uploadProgress.total}...`
                        : 'Publishing Riddim...'
                      : 'Publish Riddim Live'}
                  </button>
                </div>
              </form>
            ) : (
              <div className="p-5 sm:p-6 rounded-2xl bg-black/40 border border-amber-400/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div className="w-11 h-11 rounded-2xl bg-amber-400/15 border border-amber-300/40 flex items-center justify-center shrink-0">
                    {signedInVerifiedEmail ? (
                      <ShieldAlert className="w-5 h-5 text-amber-300" />
                    ) : (
                      <Lock className="w-5 h-5 text-amber-300" />
                    )}
                  </div>
                  <div className="space-y-1">
                    <h3 className="text-sm sm:text-base font-extrabold text-white">
                      {signedInVerifiedEmail
                        ? 'Upload Area Restricted to DJ Fresh Air'
                        : 'DJ Fresh Air Exclusive Upload Lock'}
                    </h3>
                    <p className="text-xs text-emerald-100/80 max-w-xl">
                      {signedInVerifiedEmail
                        ? `Signed in as ${signedInVerifiedEmail}. Only DJ Fresh Air's authorized verified email can upload riddims here.`
                        : 'No public uploads are allowed. DJ Fresh Air must sign in with his verified Google email to unlock the riddim uploader.'}
                    </p>
                  </div>
                </div>

                {onOpenSignIn && (
                  <button
                    type="button"
                    onClick={onOpenSignIn}
                    className="px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#061816] text-xs font-black cursor-pointer shrink-0 whitespace-nowrap"
                  >
                    {signedInVerifiedEmail ? 'Switch Account' : 'Sign In with Email'}
                  </button>
                )}
              </div>
            )}
          </div>

          {/* PUBLIC SHOWCASE OF DJ FRESH AIR'S UPLOADED RIDDIMS */}
          <div className="relative z-10 space-y-4 pt-3 border-t border-white/10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="space-y-0.5">
                <h3 className="text-base sm:text-lg font-extrabold text-amber-300 flex items-center gap-2">
                  <Music2 className="w-4 h-4" />
                  Riddim Vault ({uploadedRiddims.length})
                </h3>
                <p className="text-[11px] font-semibold text-white/75">
                  Aligned 16:9 thumbnails on all uploads
                  {(workingUploadCount > 0 || brokenUploadIds.length > 0) && (
                    <>
                      {' · '}
                      <span className="text-emerald-300">{workingUploadCount} working</span>
                      {brokenUploadIds.length > 0 && (
                        <>
                          {' · '}
                          <span className="text-rose-300">
                            {brokenUploadIds.length} broken
                          </span>
                        </>
                      )}
                    </>
                  )}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {uploadedRiddims.length > 0 && (
                  <button
                    type="button"
                    disabled={isCheckingAll}
                    onClick={() => void handleCheckAllUploads()}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/30 border border-emerald-400/45 text-emerald-100 text-xs font-bold cursor-pointer disabled:opacity-60 transition-colors"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isCheckingAll ? 'animate-spin' : ''}`} />
                    {isCheckingAll ? 'Checking Uploads...' : 'Check All Uploads'}
                  </button>
                )}

                {(isAuthorizedDjFreshAir || isFounderVerified) &&
                  onDeleteRiddim &&
                  brokenUploadIds.length > 0 &&
                  (!confirmDeleteBroken ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteBroken(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-600/90 hover:bg-rose-600 text-white text-xs font-black cursor-pointer shadow-sm"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete Broken ({brokenUploadIds.length})
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={isDeletingBroken}
                        onClick={() => void handleDeleteAllBroken()}
                        className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer disabled:opacity-60"
                      >
                        {isDeletingBroken
                          ? 'Deleting...'
                          : `Confirm Delete ${brokenUploadIds.length}`}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteBroken(false)}
                        className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  ))}
              </div>
            </div>

            {/* Filter Strip */}
            {uploadedRiddims.length > 0 && (
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: 'all', label: `All (${uploadedRiddims.length})` },
                    { id: 'working', label: `Working (${workingUploadCount})` },
                    { id: 'broken', label: `Broken (${brokenUploadIds.length})` },
                    {
                      id: 'audio',
                      label: `Audio (${uploadedRiddims.filter((r) => r.mediaKind === 'audio').length})`,
                    },
                    {
                      id: 'video',
                      label: `Video (${uploadedRiddims.filter((r) => r.mediaKind === 'video').length})`,
                    },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setVaultFilter(tab.id)}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-bold transition-colors cursor-pointer border ${
                      vaultFilter === tab.id
                        ? tab.id === 'broken'
                          ? 'bg-rose-600 text-white border-rose-400'
                          : 'bg-amber-400 text-[#061816] border-amber-300'
                        : 'bg-white/5 text-white/75 border-white/10 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            )}

            {uploadedRiddims.length === 0 ? (
              <div className="p-6 rounded-2xl bg-black/25 border border-white/10 text-xs text-emerald-100/75 text-center">
                No extra studio riddims uploaded yet — DJ Fresh Air&apos;s featured Owna Gun Riddim is streaming above!
              </div>
            ) : filteredUploadedRiddims.length === 0 ? (
              <div className="p-6 rounded-2xl bg-black/25 border border-white/10 text-xs text-emerald-100/75 text-center">
                No uploads match the selected filter.{' '}
                <button
                  type="button"
                  onClick={() => setVaultFilter('all')}
                  className="text-amber-300 font-bold underline cursor-pointer ml-1"
                >
                  Show all
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-stretch">
                {filteredUploadedRiddims.map((item) => {
                  const isChunked = Boolean(item.isChunked || isChunkedRiddimUrl(item.mediaUrl));
                  const playableUrl = isChunked
                    ? resolvedChunkUrls[item.id] || ''
                    : item.mediaUrl;
                  const chunkProgress = loadingChunkProgress[item.id];
                  const chunkErr = chunkLoadErrors[item.id];
                  const health = mediaHealth[item.id];
                  const isBroken = health?.status === 'broken' || Boolean(chunkErr);
                  const isWorking = health?.status === 'working' && !isBroken;
                  const isChecking = health?.status === 'checking';
                  const canManage = isAuthorizedDjFreshAir || isFounderVerified;
                  const hasCustomCover = Boolean(
                    item.coverUrl &&
                      !isFreshAirLogoUrl(item.coverUrl) &&
                      isSafeHttpsOrDataMedia(item.coverUrl),
                  );
                  const fallbackCover = getRiddimFallbackCover(item.title);
                  const effectiveCover =
                    !brokenCoverIds[item.id] && hasCustomCover
                      ? item.coverUrl
                      : fallbackCover;
                  const coverClass = getCoverAlignClass(
                    item.coverPosition || 'center',
                    'contain',
                  );

                  return (
                    <article
                      key={item.id}
                      className={`rounded-2xl overflow-hidden bg-[#051814]/90 border flex flex-col h-full transition-colors ${
                        isBroken
                          ? 'border-rose-400/75 shadow-[0_0_24px_rgba(244,63,94,0.16)]'
                          : 'border-white/12 hover:border-emerald-400/50'
                      }`}
                    >
                      {/* Full-Visibility Song Cover Art Stage (Uploaded Artwork Priority, No Logo) */}
                      <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#03120f] border-b border-white/10">
                        {item.mediaKind === 'video' && playableUrl ? (
                          <video
                            src={playableUrl}
                            poster={effectiveCover}
                            controls
                            playsInline
                            autoPlay={isChunked}
                            preload="metadata"
                            className={`w-full h-full bg-black ${coverClass}`}
                          />
                        ) : (
                          <img
                            key={effectiveCover}
                            src={effectiveCover}
                            alt={`${item.title} cover art`}
                            referrerPolicy="no-referrer"
                            onError={() =>
                              setBrokenCoverIds((prev) => ({ ...prev, [item.id]: true }))
                            }
                            className={`w-full h-full ${coverClass}`}
                          />
                        )}
                      </div>

                      <div className="p-3.5 space-y-2">
                        <div className="min-w-0 flex-1 space-y-1">
                          <div className="flex items-start justify-between gap-2">
                            <div className="min-w-0">
                              <div className="flex flex-wrap items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                                <span>
                                  {item.mediaKind === 'video' ? 'VIDEO' : 'AUDIO'} · {item.genre} · {item.bpm} BPM
                                </span>
                                {isChecking && (
                                  <span className="inline-flex items-center gap-1 text-amber-300">
                                    <RefreshCw className="w-2.5 h-2.5 animate-spin" />
                                    Checking
                                  </span>
                                )}
                                {isBroken && (
                                  <span className="inline-flex items-center gap-1 text-rose-300">
                                    <AlertTriangle className="w-2.5 h-2.5" />
                                    Broken
                                  </span>
                                )}
                                {isWorking && (
                                  <span className="inline-flex items-center gap-1 text-emerald-300">
                                    <CheckCircle2 className="w-2.5 h-2.5" />
                                    Ready
                                  </span>
                                )}
                              </div>
                              <h4 className="text-sm sm:text-base font-extrabold text-white leading-snug line-clamp-1">
                                {item.title}
                              </h4>
                              <p className="text-[11px] text-amber-200/85 tabular-nums">
                                Key: {item.musicalKey} · {item.playsCount} plays · {formatTimeAgo(item.createdAt)}
                              </p>
                            </div>
                            <button
                              type="button"
                              disabled={isChecking}
                              onClick={() => void handleCheckSingleUpload(item)}
                              title="Check if this upload plays properly"
                              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/8 hover:bg-white/15 border border-white/10 text-[10px] font-bold text-white/80 hover:text-white cursor-pointer shrink-0 disabled:opacity-60"
                            >
                              <RefreshCw className={`w-3 h-3 ${isChecking ? 'animate-spin' : ''}`} />
                              Check
                            </button>
                          </div>

                          {item.description && (
                            <p className="text-xs text-emerald-100/75 leading-relaxed line-clamp-2">
                              {item.description}
                            </p>
                          )}

                          {isChunked && !playableUrl && (
                            <button
                              type="button"
                              disabled={Boolean(chunkProgress)}
                              onClick={() => void resolvePlayableMediaUrl(item)}
                              className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-400 to-amber-300 text-[#041816] text-xs font-black hover:brightness-105 cursor-pointer disabled:opacity-70 shadow-sm mt-1"
                            >
                              <Play className="w-3.5 h-3.5 fill-current" />
                              {chunkProgress
                                ? `Loading (${chunkProgress.loaded}/${chunkProgress.total})...`
                                : `Load & Play Master${item.mediaFileSize ? ` (${formatMbSize(item.mediaFileSize)})` : ''}`}
                            </button>
                          )}
                        </div>
                      </div>

                      <div className="px-3.5 pb-3.5 space-y-2 flex-1 flex flex-col justify-between">
                        {isBroken && (
                          <p className="text-[11px] font-semibold text-rose-200 bg-rose-500/18 border border-rose-400/40 rounded-xl px-3 py-1.5">
                            {chunkErr || health?.reason || 'This upload failed to load or play.'}
                          </p>
                        )}

                        {chunkProgress && (
                          <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                            <div
                              className="h-full bg-emerald-400 transition-all duration-200"
                              style={{
                                width: `${Math.max(5, Math.round((chunkProgress.loaded / Math.max(1, chunkProgress.total)) * 100))}%`,
                              }}
                            />
                          </div>
                        )}

                        {item.mediaKind === 'audio' && (!isChunked || playableUrl) && (
                          <audio
                            src={playableUrl}
                            controls
                            autoPlay={isChunked}
                            preload="metadata"
                            onLoadedMetadata={() =>
                              setMediaHealth((prev) => ({
                                ...prev,
                                [item.id]: { status: 'working' },
                              }))
                            }
                            onCanPlay={() =>
                              setMediaHealth((prev) => ({
                                ...prev,
                                [item.id]: { status: 'working' },
                              }))
                            }
                            onError={() =>
                              setMediaHealth((prev) => ({
                                ...prev,
                                [item.id]: {
                                  status: 'broken',
                                  reason: 'Audio failed to load or play (missing or unsupported link).',
                                },
                              }))
                            }
                            onPlay={() => {
                              setPlayingUploadId(item.id);
                              onIncrementRiddimPlay?.(item.id);
                            }}
                            className="w-full h-9"
                          />
                        )}

                        {/* Aligned Action Footer */}
                        <div className="mt-auto pt-2.5 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              onClick={async () => {
                                const url = await resolvePlayableMediaUrl(item);
                                if (!url) return;
                                const ext = item.mediaMimeType?.includes('wav')
                                  ? '.wav'
                                  : item.mediaMimeType?.includes('mp4') || item.mediaKind === 'video'
                                    ? '.mp4'
                                    : item.mediaMimeType?.includes('m4a')
                                      ? '.m4a'
                                      : '.mp3';
                                const link = document.createElement('a');
                                link.href = url;
                                link.download = `${item.title.replace(/\s+/g, '_')}_DJ_Fresh_Air${ext}`;
                                document.body.appendChild(link);
                                link.click();
                                link.remove();
                                onToast(`Downloading ${item.title}...`);
                              }}
                              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer"
                            >
                              <Download className="w-3.5 h-3.5 text-[#00F5D4]" />
                              Save
                            </button>
                            {onAddTrackToSoundSystem && (
                              <button
                                type="button"
                                onClick={async () => {
                                  const url = await resolvePlayableMediaUrl(item);
                                  if (!url) return;
                                  onAddTrackToSoundSystem({
                                    id: `freshair-drop-${item.id}`,
                                    artist: 'DJ Fresh Air',
                                    title: item.title,
                                    parishOrCity: 'Kingston & St. Thomas, Jamaica',
                                    genre: item.genre,
                                    musicCategory:
                                      item.genre === 'One Drop Roots' ? 'reggae' : 'dancehall',
                                    bpm: item.bpm,
                                    riddimStyle: 'dancehall_bounce',
                                    featuredSpot: true,
                                    pairedEnvironment: 'both',
                                    vibeNote: item.description || 'Official DJ Fresh Air studio riddim upload.',
                                    listenUrl: url,
                                    customAudioUrl: url,
                                    artworkUrl: effectiveCover,
                                  });
                                  onToast(`Added "${item.title}" to Sound System deck!`);
                                }}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-bold cursor-pointer ${
                                  playingUploadId === item.id
                                    ? 'bg-amber-400 text-[#061816]'
                                    : 'bg-emerald-500/18 hover:bg-emerald-500/30 text-emerald-100'
                                }`}
                              >
                                <Radio className="w-3.5 h-3.5" />
                                Deck
                              </button>
                            )}
                          </div>

                          {canManage && (
                            <div className="flex flex-wrap items-center gap-1.5">
                              {onUpdateRiddim && (
                                <button
                                  type="button"
                                  onClick={() => openEditModal(item)}
                                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/35 border border-amber-300/45 text-amber-200 font-bold cursor-pointer"
                                >
                                  {hasCustomCover ? (
                                    <>
                                      <Edit3 className="w-3.5 h-3.5" />
                                      Edit
                                    </>
                                  ) : (
                                    <>
                                      <ImagePlus className="w-3.5 h-3.5" />
                                      Upload Artwork
                                    </>
                                  )}
                                </button>
                              )}

                              {onDeleteRiddim &&
                                (confirmDeleteId === item.id ? (
                                  <div className="inline-flex items-center gap-1">
                                    <button
                                      type="button"
                                      disabled={deletingId === item.id}
                                      onClick={() => void handleConfirmSingleDelete(item.id)}
                                      className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-black cursor-pointer disabled:opacity-60"
                                    >
                                      <Check className="w-3.5 h-3.5" />
                                      {deletingId === item.id ? '...' : 'Confirm'}
                                    </button>
                                    <button
                                      type="button"
                                      onClick={() => setConfirmDeleteId(null)}
                                      className="px-2 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white font-bold cursor-pointer"
                                    >
                                      No
                                    </button>
                                  </div>
                                ) : (
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteId(item.id)}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-bold cursor-pointer ${
                                      isBroken
                                        ? 'bg-rose-600 hover:bg-rose-500 text-white shadow-sm'
                                        : 'bg-rose-500/18 hover:bg-rose-500/30 text-rose-200'
                                    }`}
                                  >
                                    <Trash2 className="w-3.5 h-3.5" />
                                    {isBroken ? 'Delete Broken' : 'Delete'}
                                  </button>
                                ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* EDIT & ADJUST RIDDIM MODAL (Title, Metadata, Thumbnail Alignment, Media URL & Delete) */}
      {editingRiddim && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-3 sm:p-5"
          role="dialog"
          aria-modal="true"
          aria-labelledby="freshair-edit-modal-title"
          onClick={() => {
            if (!isSavingEdit && !deletingId) setEditingRiddim(null);
          }}
        >
          <form
            onSubmit={(e) => void handleSaveEdit(e)}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl bg-[#051a16] border border-emerald-400/45 shadow-2xl text-white"
          >
            <div className="sticky top-0 z-10 flex items-center justify-between gap-3 px-5 py-4 bg-[#051a16]/95 backdrop-blur-sm border-b border-white/10">
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-amber-400/20 border border-amber-300/45 flex items-center justify-center shrink-0">
                  <SlidersHorizontal className="w-4 h-4 text-amber-300" />
                </div>
                <div className="min-w-0">
                  <h3
                    id="freshair-edit-modal-title"
                    className="text-sm sm:text-base font-extrabold text-white truncate"
                  >
                    Edit &amp; Adjust Fresh Air Upload
                  </h3>
                  <p className="text-[11px] text-emerald-200/75 truncate">
                    Update details, swap cover, align thumbnail, or delete this riddim
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Close editor"
                onClick={() => setEditingRiddim(null)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-4">
              {/* Live 16:9 Aligned Thumbnail Preview + Adjustment Controls */}
              <div className="rounded-2xl overflow-hidden bg-black/50 border border-white/12">
                <div className="relative aspect-video w-full overflow-hidden bg-[#03120f]">
                  <img
                    src={
                      editCoverUrl && !isFreshAirLogoUrl(editCoverUrl) && isSafeHttpsOrDataMedia(editCoverUrl)
                        ? editCoverUrl
                        : DEFAULT_FRESH_AIR_COVER
                    }
                    alt="Cover art adjustment preview"
                    onError={(e) => {
                      (e.currentTarget as HTMLImageElement).src = DEFAULT_FRESH_AIR_COVER;
                    }}
                    className={`w-full h-full ${getCoverAlignClass(editCoverPosition, editCoverFit)}`}
                  />
                </div>

                <div className="p-3.5 bg-[#041411] border-t border-white/10 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-white/65 mr-1">
                        Alignment:
                      </span>
                      {(['top', 'center', 'bottom'] as const).map((pos) => (
                        <button
                          key={pos}
                          type="button"
                          onClick={() => setEditCoverPosition(pos)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold capitalize cursor-pointer ${
                            editCoverPosition === pos
                              ? 'bg-amber-400 text-[#061816]'
                              : 'bg-white/10 text-white/80 hover:bg-white/20'
                          }`}
                        >
                          {pos}
                        </button>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="text-[11px] font-bold text-white/65 mr-1">Fit:</span>
                      {(['cover', 'contain'] as const).map((fit) => (
                        <button
                          key={fit}
                          type="button"
                          onClick={() => setEditCoverFit(fit)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                            editCoverFit === fit
                              ? 'bg-emerald-400 text-[#061816]'
                              : 'bg-white/10 text-white/80 hover:bg-white/20'
                          }`}
                        >
                          {fit === 'cover' ? 'Fill Frame' : 'Show Full'}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      value={editCoverUrl.startsWith('data:') ? '' : editCoverUrl}
                      onChange={(e) => setEditCoverUrl(e.target.value)}
                      placeholder={
                        editCoverUrl.startsWith('data:')
                          ? 'Custom uploaded thumbnail active (paste URL to replace)'
                          : 'Paste https:// cover image URL (optional)'
                      }
                      className="flex-1 px-3 py-2 rounded-xl bg-black/45 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                    />
                    <label className="inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/12 hover:bg-white/20 text-xs font-bold text-white cursor-pointer shrink-0">
                      <ImagePlus className="w-3.5 h-3.5 text-[#00F5D4]" />
                      Upload Cover
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => void handlePickEditCoverFile(e)}
                      />
                    </label>
                    {editCoverUrl && (
                      <button
                        type="button"
                        onClick={() => setEditCoverUrl('')}
                        className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-xs font-bold text-amber-300 cursor-pointer shrink-0"
                      >
                        Default
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Metadata Fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                    Title *
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={100}
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/15 text-sm text-white focus:outline-none focus:border-emerald-400"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                    Genre
                  </label>
                  <select
                    value={editGenre}
                    onChange={(e) => setEditGenre(e.target.value as FreshAirRiddimGenre)}
                    className="w-full px-3 py-2.5 rounded-xl bg-black/45 border border-white/15 text-sm text-white focus:outline-none focus:border-emerald-400"
                  >
                    {RIDDIM_GENRES.map((g) => (
                      <option key={g} value={g} className="bg-[#05231E] text-white">
                        {g}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                      BPM
                    </label>
                    <input
                      type="number"
                      min={50}
                      max={220}
                      value={editBpm}
                      onChange={(e) => setEditBpm(Number(e.target.value) || 105)}
                      className="w-full px-3 py-2.5 rounded-xl bg-black/45 border border-white/15 text-sm font-mono-num text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                      Key
                    </label>
                    <input
                      type="text"
                      maxLength={24}
                      value={editKey}
                      onChange={(e) => setEditKey(e.target.value)}
                      className="w-full px-3 py-2.5 rounded-xl bg-black/45 border border-white/15 text-sm text-white focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                    Description / Studio Notes
                  </label>
                  <textarea
                    rows={3}
                    maxLength={600}
                    value={editDescription}
                    onChange={(e) => setEditDescription(e.target.value)}
                    placeholder="Add riddim notes, credits, stems info, or artist call..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                  />
                </div>

                {!(editingRiddim.isChunked || isChunkedRiddimUrl(editingRiddim.mediaUrl)) ? (
                  <div className="sm:col-span-2">
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-emerald-200/80 mb-1">
                      Media Stream Link (fix broken URL if needed)
                    </label>
                    <input
                      type="text"
                      value={editMediaUrl.startsWith('data:') ? '' : editMediaUrl}
                      onChange={(e) => setEditMediaUrl(e.target.value)}
                      placeholder={
                        editMediaUrl.startsWith('data:')
                          ? 'Embedded audio/video stored directly (paste https:// URL to replace)'
                          : 'https://... direct MP3, WAV, or MP4 URL'
                      }
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/45 border border-white/15 text-xs text-white placeholder:text-white/40 focus:outline-none focus:border-emerald-400"
                    />
                  </div>
                ) : (
                  <div className="sm:col-span-2 px-3.5 py-2.5 rounded-xl bg-emerald-500/12 border border-emerald-400/30 text-[11px] text-emerald-100">
                    Cloud-chunked studio master ({editingRiddim.chunkCount || 1} segments) is stored safely. Metadata, thumbnail, and framing updates keep your audio/video intact.
                  </div>
                )}
              </div>

              {editError && (
                <div className="p-3 rounded-xl bg-rose-500/20 border border-rose-400/50 text-xs font-semibold text-rose-100">
                  {editError}
                </div>
              )}

              {/* Footer Actions: Delete (Left) + Cancel & Save (Right) */}
              <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2">
                {onDeleteRiddim ? (
                  !confirmDeleteInEditor ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteInEditor(true)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-rose-500/20 hover:bg-rose-500/35 border border-rose-400/40 text-rose-200 text-xs font-bold cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      Delete Upload
                    </button>
                  ) : (
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={deletingId === editingRiddim.id}
                        onClick={() => void handleConfirmSingleDelete(editingRiddim.id)}
                        className="px-3.5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white text-xs font-black cursor-pointer disabled:opacity-60"
                      >
                        {deletingId === editingRiddim.id ? 'Deleting...' : 'Confirm Delete'}
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteInEditor(false)}
                        className="px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  )
                ) : (
                  <span />
                )}

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setEditingRiddim(null)}
                    className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={isSavingEdit}
                    className="inline-flex items-center gap-1.5 px-5 py-2 rounded-xl bg-gradient-to-r from-amber-400 to-emerald-400 text-[#041816] text-xs font-black hover:brightness-105 cursor-pointer disabled:opacity-60"
                  >
                    <Check className="w-3.5 h-3.5" />
                    {isSavingEdit ? 'Saving...' : 'Save Adjustments'}
                  </button>
                </div>
              </div>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
