import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Check,
  Copy,
  Film,
  Image as ImageIcon,
  Link2,
  Pause,
  Play,
  RotateCcw,
  Share2,
  Volume2,
  VolumeX,
} from 'lucide-react';
import adRooftopFb from '../assets/images/pulse_ad_rooftop_fb_1797791667471.jpg';
import adIgReels from '../assets/images/pulse_ad_ig_reels_1797791667814.jpg';
import adSoundSystem from '../assets/images/pulse_ad_sound_system_1797791670282.jpg';
import adCreatorPromo from '../assets/images/pulse_ad_creator_promo_1797791668833.jpg';
import { TropicalLeafCorners } from './TropicalLeafCorners';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';

interface PulseCommercialsStudioProps {
  onToast?: (msg: string) => void;
}

type AdAspect = '16:9' | '9:16';
type AdFilter = 'all' | '16:9' | '9:16';

interface AdSceneFrame {
  imageUrl: string;
  caption: string;
  subline: string;
}

interface SocialAdCampaign {
  id: string;
  title: string;
  platformSummary: string;
  aspect: AdAspect;
  defaultHeadline: string;
  defaultTagline: string;
  defaultCta: string;
  socialCaption: string;
  scenes: AdSceneFrame[];
}

const AD_CAMPAIGNS: SocialAdCampaign[] = [
  {
    id: 'fb-rooftop-anthem',
    title: 'Kingston Rooftop & Crowd Party',
    platformSummary: 'Facebook Feed · YouTube · X Widescreen (16:9)',
    aspect: '16:9',
    defaultHeadline: 'Feel the Island Pulse Live Worldwide',
    defaultTagline:
      'Jamaica’s live parties, DJs, TikTok fraternity, and streaming royalties in one tropical hub.',
    defaultCta: 'Join BezzlePulse Now',
    socialCaption:
      'Kingston to the diaspora — catch live sound system sessions, TikTok fraternity battles, and Dancehall premieres all in one place on BezzlePulse. Share free or boost to The Pulse today! https://bezzlepulse.tech #BezzlePulse #Jamaica #Dancehall #DiasporaLive',
    scenes: [
      {
        imageUrl: adRooftopFb,
        caption: 'Kingston Rooftop Sessions',
        subline: 'Sunset vibes overlooking the Caribbean Sea',
      },
      {
        imageUrl: adSoundSystem,
        caption: 'Live Selectors & Sound Systems',
        subline: 'Selectors, dancers & real crowd energy',
      },
      {
        imageUrl: adIgReels,
        caption: 'Jamaica & Diaspora Connected',
        subline: 'Share free, discover talent & earn rewards',
      },
    ],
  },
  {
    id: 'ig-reels-boardwalk',
    title: 'Creators & Boardwalk Crowd',
    platformSummary: 'Instagram Reels · TikTok · FB Stories (9:16)',
    aspect: '9:16',
    defaultHeadline: 'Everybody Talking About The Pulse',
    defaultTagline:
      'Dancers, selectors, creators, and live beach feeds shining every single night.',
    defaultCta: 'Tap Link · Go Live',
    socialCaption:
      'From coastal boardwalk cyphers to studio premieres — tag your crew and pull up to BezzlePulse! Post your moment free or glow up on The Pulse. https://bezzlepulse.tech #BezzlePulse #InstagramReels #JamaicanCreators #IslandVibes',
    scenes: [
      {
        imageUrl: adIgReels,
        caption: 'Island Creators & Dancers',
        subline: 'Real energy from coast to coast',
      },
      {
        imageUrl: adCreatorPromo,
        caption: 'Voices & Riddims Rising',
        subline: 'Owna Gun Riddim · Fresh music daily',
      },
      {
        imageUrl: adRooftopFb,
        caption: 'Pull Up Tonight',
        subline: 'Streaming live on BezzlePulse',
      },
    ],
  },
  {
    id: 'fb-sound-system-drop',
    title: 'Sound System & Riddim Drop',
    platformSummary: 'Facebook Video · Watch · Community Promo (16:9)',
    aspect: '16:9',
    defaultHeadline: 'Turn Up the Sound System Everywhere',
    defaultTagline:
      'Stream DJ Fresh Air riddims, vote in the 10-Artist Talent Search, and lock in live.',
    defaultCta: 'Stream & Vote Live',
    socialCaption:
      'Heavy basslines, authentic Jamaican sound system culture, and brand-new Owna Gun Riddim drops live on BezzlePulse! Come support rising stars and share your track free. https://bezzlepulse.tech #SoundSystem #OwnaGunRiddim #BezzlePulse #DancehallCulture',
    scenes: [
      {
        imageUrl: adSoundSystem,
        caption: 'Street Sound System Culture',
        subline: 'Speaker boxes stacked high for the crowd',
      },
      {
        imageUrl: adCreatorPromo,
        caption: '10-Artist Talent Search',
        subline: 'New voices dropping on Owna Gun Riddim',
      },
      {
        imageUrl: adRooftopFb,
        caption: 'Every Friday & Weekend',
        subline: 'Tune in live on BezzlePulse.tech',
      },
    ],
  },
  {
    id: 'ig-story-creator-rewards',
    title: 'Post Free or Shine on The Pulse',
    platformSummary: 'Instagram Stories · WhatsApp Status · Shorts (9:16)',
    aspect: '9:16',
    defaultHeadline: 'Share Free · Or Boost on The Pulse',
    defaultTagline:
      'Drop flyers, music links, or promos free anytime — or spotlight on The Pulse with coins or wallet.',
    defaultCta: 'Post on BezzlePulse',
    socialCaption:
      'Got an event, track, or shoutout? Post it FREE in Share & Post on BezzlePulse — or upgrade to The Pulse spotlight with coins, card, or wallet! https://bezzlepulse.tech #BezzlePulse #Promo #JamaicaMusic #CommunityHub',
    scenes: [
      {
        imageUrl: adCreatorPromo,
        caption: 'Promote Your Craft',
        subline: 'Artists, promoters & events welcome',
      },
      {
        imageUrl: adRooftopFb,
        caption: 'Spotlight Your Flyer Live',
        subline: 'Free Posts $0 · Optional Paid Pulse',
      },
      {
        imageUrl: adIgReels,
        caption: 'Earn While You Stream',
        subline: 'Real tropical community rewards',
      },
    ],
  },
];

function loadImageElement(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Unable to load ${src}`));
    img.src = src;
  });
}

function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasW: number,
  canvasH: number,
  zoom: number,
  panX: number,
) {
  const imgRatio = img.width / Math.max(1, img.height);
  const canvasRatio = canvasW / Math.max(1, canvasH);
  let drawW = canvasW;
  let drawH = canvasH;
  if (imgRatio > canvasRatio) {
    drawH = canvasH * zoom;
    drawW = drawH * imgRatio;
  } else {
    drawW = canvasW * zoom;
    drawH = drawW / imgRatio;
  }
  const offsetX = (canvasW - drawW) / 2 + panX;
  const offsetY = (canvasH - drawH) / 2;
  ctx.drawImage(img, offsetX, offsetY, drawW, drawH);
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (ctx.measureText(candidate).width <= maxWidth) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function paintAdCanvasFrame(params: {
  ctx: CanvasRenderingContext2D;
  width: number;
  height: number;
  img: HTMLImageElement;
  logoImg: HTMLImageElement | null;
  headline: string;
  tagline: string;
  cta: string;
  sceneCaption: string;
  sceneSubline: string;
  progress01: number;
  sceneLocal01: number;
  aspect: AdAspect;
}) {
  const {
    ctx,
    width,
    height,
    img,
    logoImg,
    headline,
    tagline,
    cta,
    sceneCaption,
    sceneSubline,
    progress01,
    sceneLocal01,
    aspect,
  } = params;

  ctx.clearRect(0, 0, width, height);
  ctx.fillStyle = '#041a18';
  ctx.fillRect(0, 0, width, height);

  // Subtle Ken Burns zoom & drift
  const zoom = 1.04 + sceneLocal01 * 0.08;
  const panX = Math.sin(progress01 * Math.PI * 2) * 14;
  drawCoverImage(ctx, img, width, height, zoom, panX);

  // Measured readability scrims (top + bottom)
  const topGrad = ctx.createLinearGradient(0, 0, 0, height * 0.35);
  topGrad.addColorStop(0, 'rgba(3, 18, 16, 0.82)');
  topGrad.addColorStop(1, 'rgba(3, 18, 16, 0)');
  ctx.fillStyle = topGrad;
  ctx.fillRect(0, 0, width, height * 0.35);

  const botGrad = ctx.createLinearGradient(0, height * 0.38, 0, height);
  botGrad.addColorStop(0, 'rgba(3, 18, 16, 0)');
  botGrad.addColorStop(0.5, 'rgba(3, 18, 16, 0.68)');
  botGrad.addColorStop(1, 'rgba(2, 12, 11, 0.94)');
  ctx.fillStyle = botGrad;
  ctx.fillRect(0, height * 0.38, width, height * 0.62);

  // Inner subtle frame
  const pad = aspect === '16:9' ? 44 : 40;
  ctx.strokeStyle = 'rgba(94, 234, 212, 0.32)';
  ctx.lineWidth = 2;
  ctx.strokeRect(18, 18, width - 36, height - 36);

  // Brand lockup top-left
  let brandOffsetX = pad;
  if (logoImg) {
    const logoSize = aspect === '16:9' ? 56 : 60;
    ctx.save();
    ctx.beginPath();
    ctx.arc(pad + logoSize / 2, pad + logoSize / 2, logoSize / 2, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
    ctx.fill();
    ctx.clip();
    ctx.drawImage(logoImg, pad + 3, pad + 3, logoSize - 6, logoSize - 6);
    ctx.restore();
    brandOffsetX = pad + logoSize + 14;
  }

  ctx.fillStyle = '#00F5D4';
  ctx.font = `700 ${aspect === '16:9' ? 18 : 20}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText('BEZZLEPULSE', brandOffsetX, pad + 24);

  ctx.fillStyle = 'rgba(250, 247, 240, 0.84)';
  ctx.font = `500 ${aspect === '16:9' ? 14 : 15}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText('Jamaica & Diaspora Live', brandOffsetX, pad + 46);

  // Animated soundwave bars top-right
  const bars = 9;
  const barW = 5;
  const barGap = 5;
  const startBarsX = width - pad - bars * (barW + barGap);
  for (let i = 0; i < bars; i++) {
    const barH =
      10 + Math.abs(Math.sin(progress01 * Math.PI * 10 + i * 0.7)) * 22;
    ctx.fillStyle = i % 2 === 0 ? '#00F5D4' : '#F59E0B';
    ctx.fillRect(
      startBarsX + i * (barW + barGap),
      pad + 34 - barH,
      barW,
      barH,
    );
  }

  // Bottom typography block
  const maxTextW = width - pad * 2;
  const ctaH = aspect === '16:9' ? 46 : 52;
  const ctaY = height - pad - ctaH;

  // Scene kicker
  ctx.fillStyle = '#FCD34D';
  ctx.font = `600 ${aspect === '16:9' ? 16 : 18}px "Plus Jakarta Sans", system-ui, sans-serif`;
  ctx.fillText(`${sceneCaption}  ·  ${sceneSubline}`, pad, ctaY - (aspect === '16:9' ? 158 : 196));

  // Main headline
  const headFontSize = aspect === '16:9' ? 42 : 46;
  ctx.font = `700 ${headFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const headLines = wrapCanvasText(ctx, headline, maxTextW).slice(0, 2);
  ctx.fillStyle = '#FFFFFF';
  headLines.forEach((line, idx) => {
    ctx.fillText(
      line,
      pad,
      ctaY - (aspect === '16:9' ? 104 : 138) + idx * (headFontSize + 6),
    );
  });

  // Sub-tagline
  const tagFontSize = aspect === '16:9' ? 19 : 21;
  ctx.font = `400 ${tagFontSize}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const tagLines = wrapCanvasText(ctx, tagline, maxTextW).slice(0, 2);
  ctx.fillStyle = 'rgba(232, 246, 243, 0.9)';
  tagLines.forEach((line, idx) => {
    ctx.fillText(
      line,
      pad,
      ctaY - (aspect === '16:9' ? 42 : 60) + idx * (tagFontSize + 6),
    );
  });

  // Primary CTA button badge
  ctx.font = `700 ${aspect === '16:9' ? 17 : 19}px "Plus Jakarta Sans", system-ui, sans-serif`;
  const ctaWidth = Math.min(maxTextW, ctx.measureText(cta).width + 48);
  ctx.fillStyle = '#F59E0B';
  ctx.beginPath();
  ctx.roundRect(pad, ctaY, ctaWidth, ctaH, 10);
  ctx.fill();

  ctx.fillStyle = '#041406';
  ctx.fillText(cta, pad + 24, ctaY + ctaH / 2 + 6);

  // Subtle URL bottom-right
  ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
  ctx.font = `600 ${aspect === '16:9' ? 16 : 18}px "JetBrains Mono", monospace`;
  const urlLabel = 'bezzlepulse.tech';
  const urlW = ctx.measureText(urlLabel).width;
  ctx.fillText(urlLabel, width - pad - urlW, ctaY + ctaH / 2 + 6);
}

export function PulseCommercialsStudio({ onToast }: PulseCommercialsStudioProps) {
  const [filterAspect, setFilterAspect] = useState<AdFilter>('all');
  const [selectedId, setSelectedId] = useState<string>(() => {
    if (typeof window === 'undefined') return AD_CAMPAIGNS[0].id;
    const adParam = new URLSearchParams(window.location.search).get('ad');
    return AD_CAMPAIGNS.some((c) => c.id === adParam)
      ? (adParam as string)
      : AD_CAMPAIGNS[0].id;
  });
  const [sceneIndex, setSceneIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [copiedLinkId, setCopiedLinkId] = useState<string | null>(null);
  const [isExportingVideo, setIsExportingVideo] = useState(false);
  const [exportProgressPct, setExportProgressPct] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const adParam = new URLSearchParams(window.location.search).get('ad');
    if (adParam && AD_CAMPAIGNS.some((c) => c.id === adParam)) {
      window.setTimeout(() => {
        document
          .getElementById('pulse-commercials-studio')
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 280);
    }
  }, []);

  const selectedCampaign = useMemo(
    () => AD_CAMPAIGNS.find((c) => c.id === selectedId) || AD_CAMPAIGNS[0],
    [selectedId],
  );

  const [customHeadlines, setCustomHeadlines] = useState<Record<string, string>>({});
  const [customTaglines, setCustomTaglines] = useState<Record<string, string>>({});
  const [customCtas, setCustomCtas] = useState<Record<string, string>>({});

  const activeHeadline =
    customHeadlines[selectedCampaign.id] ?? selectedCampaign.defaultHeadline;
  const activeTagline =
    customTaglines[selectedCampaign.id] ?? selectedCampaign.defaultTagline;
  const activeCta =
    customCtas[selectedCampaign.id] ?? selectedCampaign.defaultCta;

  const filteredCampaigns = useMemo(() => {
    if (filterAspect === 'all') return AD_CAMPAIGNS;
    return AD_CAMPAIGNS.filter((c) => c.aspect === filterAspect);
  }, [filterAspect]);

  // Auto-advance storyboard slides during live preview
  useEffect(() => {
    if (!isPlaying || isHovered || isExportingVideo) return;
    const timer = window.setInterval(() => {
      setSceneIndex((prev) => (prev + 1) % selectedCampaign.scenes.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [isPlaying, isHovered, isExportingVideo, selectedCampaign.scenes.length]);

  useEffect(() => {
    setSceneIndex(0);
  }, [selectedCampaign.id]);

  // Optional subtle Web Audio island groove preview when sound is toggled on
  const previewAudioCtxRef = useRef<AudioContext | null>(null);
  useEffect(() => {
    if (!soundEnabled || !isPlaying) {
      if (previewAudioCtxRef.current) {
        void previewAudioCtxRef.current.close().catch(() => {});
        previewAudioCtxRef.current = null;
      }
      return;
    }

    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext })
        .webkitAudioContext;
    if (!AudioCtx) return;

    const ctx = new AudioCtx();
    previewAudioCtxRef.current = ctx;

    const notes = [98, 110, 130.81, 98, 82.41, 98, 146.83, 130.81];
    let step = 0;
    const playStep = () => {
      if (ctx.state === 'closed') return;
      const now = ctx.currentTime;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(notes[step % notes.length], now);
      gain.gain.setValueAtTime(0.001, now);
      gain.gain.exponentialRampToValueAtTime(0.11, now + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.44);
      step += 1;
    };

    playStep();
    const beatTimer = window.setInterval(playStep, 480);

    return () => {
      window.clearInterval(beatTimer);
      void ctx.close().catch(() => {});
      previewAudioCtxRef.current = null;
    };
  }, [soundEnabled, isPlaying]);

  const currentScene =
    selectedCampaign.scenes[sceneIndex % selectedCampaign.scenes.length] ||
    selectedCampaign.scenes[0];

  const handleCopyCaption = async (campaign: SocialAdCampaign) => {
    try {
      await navigator.clipboard?.writeText(campaign.socialCaption);
      setCopiedId(campaign.id);
      window.setTimeout(() => setCopiedId(null), 2200);
      onToast?.(`Copied Facebook/Instagram caption & hashtags for "${campaign.title}".`);
    } catch {
      onToast?.('Select the caption text directly to copy on this device.');
    }
  };

  const handleDownloadPosterImage = async () => {
    try {
      const width = selectedCampaign.aspect === '16:9' ? 1280 : 720;
      const height = selectedCampaign.aspect === '16:9' ? 720 : 1280;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('Canvas unavailable');

      const [img, logoImg] = await Promise.all([
        loadImageElement(currentScene.imageUrl),
        loadImageElement('/assets/aistudio/logo_dd1cb3d5.png').catch(() => null),
      ]);

      paintAdCanvasFrame({
        ctx,
        width,
        height,
        img,
        logoImg,
        headline: activeHeadline,
        tagline: activeTagline,
        cta: activeCta,
        sceneCaption: currentScene.caption,
        sceneSubline: currentScene.subline,
        progress01: 0.35,
        sceneLocal01: 0.45,
        aspect: selectedCampaign.aspect,
      });

      const blob = await new Promise<Blob | null>((resolve) =>
        canvas.toBlob(resolve, 'image/png', 0.95),
      );
      if (!blob) throw new Error('Unable to encode image');

      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BezzlePulse_${selectedCampaign.id}_${selectedCampaign.aspect.replace(':', 'x')}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 4000);
      onToast?.('Downloaded HD Ad Poster ready for Facebook & Instagram.');
    } catch {
      onToast?.('Could not export poster image in this browser.');
    }
  };

  const handleExportMotionVideoAd = async () => {
    if (isExportingVideo) return;
    if (typeof MediaRecorder === 'undefined') {
      onToast?.(
        'Video recording is not supported on this browser; downloading HD Ad Poster instead.',
      );
      await handleDownloadPosterImage();
      return;
    }

    setIsExportingVideo(true);
    setExportProgressPct(4);

    let audioCtx: AudioContext | null = null;
    try {
      const width = selectedCampaign.aspect === '16:9' ? 1280 : 720;
      const height = selectedCampaign.aspect === '16:9' ? 720 : 1280;
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) throw new Error('2D context unavailable');

      const loadedScenes = await Promise.all(
        selectedCampaign.scenes.map((s) => loadImageElement(s.imageUrl)),
      );
      const logoImg = await loadImageElement('/assets/aistudio/logo_dd1cb3d5.png').catch(
        () => null,
      );

      const canvasStream = canvas.captureStream(30);
      const combinedTracks: MediaStreamTrack[] = [...canvasStream.getVideoTracks()];

      // Synthesize a clean reggae bass groove track inside the exported video
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext?: typeof AudioContext })
          .webkitAudioContext;
      if (AudioCtx) {
        audioCtx = new AudioCtx();
        const dest = audioCtx.createMediaStreamDestination();
        const bassPattern = [98, 110, 130.81, 98, 82.41, 98, 146.83, 130.81];
        const totalBeats = 18;
        for (let b = 0; b < totalBeats; b++) {
          const t = audioCtx.currentTime + b * 0.5;
          const osc = audioCtx.createOscillator();
          const g = audioCtx.createGain();
          osc.type = 'triangle';
          osc.frequency.setValueAtTime(bassPattern[b % bassPattern.length], t);
          g.gain.setValueAtTime(0.001, t);
          g.gain.exponentialRampToValueAtTime(0.18, t + 0.04);
          g.gain.exponentialRampToValueAtTime(0.001, t + 0.44);
          osc.connect(g);
          g.connect(dest);
          osc.start(t);
          osc.stop(t + 0.46);
        }
        const audioTrack = dest.stream.getAudioTracks()[0];
        if (audioTrack) combinedTracks.push(audioTrack);
      }

      const mixedStream = new MediaStream(combinedTracks);
      const mimeCandidates = [
        'video/mp4;codecs=avc1.42E01E,mp4a.40.2',
        'video/mp4',
        'video/webm;codecs=vp9,opus',
        'video/webm;codecs=vp8,opus',
        'video/webm',
      ];
      const chosenMime =
        mimeCandidates.find((m) => MediaRecorder.isTypeSupported(m)) || '';
      const recorder = chosenMime
        ? new MediaRecorder(mixedStream, {
            mimeType: chosenMime,
            videoBitsPerSecond: 3_500_000,
          })
        : new MediaRecorder(mixedStream);

      const chunks: BlobPart[] = [];
      recorder.ondataavailable = (ev) => {
        if (ev.data && ev.data.size > 0) chunks.push(ev.data);
      };

      const recordingDone = new Promise<Blob>((resolve, reject) => {
        recorder.onerror = () => reject(new Error('Recording failed'));
        recorder.onstop = () => {
          const outType = chosenMime || 'video/webm';
          resolve(new Blob(chunks, { type: outType }));
        };
      });

      const durationMs = 9000;
      const startTime = performance.now();
      recorder.start(250);

      await new Promise<void>((resolveLoop) => {
        const stepFrame = () => {
          const elapsed = performance.now() - startTime;
          const progress01 = Math.min(1, elapsed / durationMs);
          setExportProgressPct(Math.max(8, Math.round(progress01 * 98)));

          const count = selectedCampaign.scenes.length;
          const sceneIdx = Math.min(count - 1, Math.floor(progress01 * count));
          const local01 = (progress01 * count) % 1;
          const sceneMeta = selectedCampaign.scenes[sceneIdx];

          paintAdCanvasFrame({
            ctx,
            width,
            height,
            img: loadedScenes[sceneIdx],
            logoImg,
            headline: activeHeadline,
            tagline: activeTagline,
            cta: activeCta,
            sceneCaption: sceneMeta.caption,
            sceneSubline: sceneMeta.subline,
            progress01,
            sceneLocal01: local01,
            aspect: selectedCampaign.aspect,
          });

          if (elapsed < durationMs) {
            requestAnimationFrame(stepFrame);
          } else {
            resolveLoop();
          }
        };
        requestAnimationFrame(stepFrame);
      });

      recorder.stop();
      const videoBlob = await recordingDone;
      const isMp4 = (chosenMime || '').includes('mp4');
      const ext = isMp4 ? 'mp4' : 'webm';
      const url = URL.createObjectURL(videoBlob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `BezzlePulse_${selectedCampaign.id}_${selectedCampaign.aspect.replace(':', 'x')}.${ext}`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.setTimeout(() => URL.revokeObjectURL(url), 6000);
      setExportProgressPct(100);
      onToast?.(
        `Video ad exported (${ext.toUpperCase()}) with music groove — ready to post on Facebook & Instagram!`,
      );
    } catch {
      onToast?.('Video encoding paused on this browser; downloading HD Poster card instead.');
      await handleDownloadPosterImage();
    } finally {
      if (audioCtx) {
        void audioCtx.close().catch(() => {});
      }
      window.setTimeout(() => {
        setIsExportingVideo(false);
        setExportProgressPct(0);
      }, 600);
    }
  };

  return (
    <div id="pulse-commercials-studio" className="relative">
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="BezzlePulse Commercials & Social Ads Studio"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="panel-watermark modern-shell relative overflow-hidden bg-[#041917] text-white p-5 sm:p-8 space-y-6"
      >
        {/* Header Bar */}
        <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2 text-xs text-teal-200 font-medium">
              <span>Social Commercials Studio</span>
              <span aria-hidden="true">·</span>
              <span>Facebook, Instagram Reels &amp; TikTok</span>
              <span aria-hidden="true">·</span>
              <span>Auto-Updating Ads</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white text-balance">
              Ready-to-Post BezzlePulse Commercials &amp; Social Ads
            </h2>
            <p className="text-xs sm:text-sm text-emerald-100/80 max-w-2xl leading-relaxed">
              Preview multi-scene motion commercials with island music, customize your headline, export high-res video or HD poster cards, and copy ready captions for every social feed.
            </p>
          </div>

          {/* Aspect Ratio Segmented Filter */}
          <div className="flex items-center gap-1 p-1 rounded-xl bg-black/45 border border-white/15 self-start lg:self-auto shrink-0">
            {(
              [
                { id: 'all', label: 'All Cuts (4)' },
                { id: '16:9', label: 'Facebook 16:9' },
                { id: '9:16', label: 'Instagram 9:16' },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setFilterAspect(opt.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  filterAspect === opt.id
                    ? 'bg-[#00F5D4] text-[#041816]'
                    : 'text-white/80 hover:text-white hover:bg-white/10'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 2-Column Studio Grid */}
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* LEFT: Campaign Selector & Custom Ad Text */}
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2.5">
              {filteredCampaigns.map((camp) => {
                const active = camp.id === selectedCampaign.id;
                return (
                  <button
                    key={camp.id}
                    type="button"
                    onClick={() => setSelectedId(camp.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center gap-3.5 ${
                      active
                        ? 'bg-emerald-950/85 border-[#00F5D4]/65 shadow-[0_12px_32px_-12px_rgba(0,245,212,0.35)]'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10'
                    }`}
                  >
                    <img
                      src={camp.scenes[0].imageUrl}
                      alt={camp.title}
                      referrerPolicy="no-referrer"
                      className="w-16 h-16 rounded-xl object-cover shrink-0 border border-white/15"
                    />
                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-sm font-bold text-white truncate">
                        {camp.title}
                      </p>
                      <p className="text-xs text-teal-200/80 truncate">
                        {camp.platformSummary}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Editable Ad Overlay Controls */}
            <div className="rounded-2xl bg-black/35 border border-white/10 p-4 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <p className="text-xs font-semibold text-amber-300">
                  Customize Ad Headline &amp; Call-to-Action
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setCustomHeadlines((prev) => {
                      const next = { ...prev };
                      delete next[selectedCampaign.id];
                      return next;
                    });
                    setCustomTaglines((prev) => {
                      const next = { ...prev };
                      delete next[selectedCampaign.id];
                      return next;
                    });
                    setCustomCtas((prev) => {
                      const next = { ...prev };
                      delete next[selectedCampaign.id];
                      return next;
                    });
                  }}
                  className="inline-flex items-center gap-1 text-[11px] text-white/70 hover:text-white cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  Reset
                </button>
              </div>

              <label className="block space-y-1">
                <span className="text-[11px] text-white/70">Headline</span>
                <input
                  type="text"
                  maxLength={65}
                  value={activeHeadline}
                  onChange={(e) =>
                    setCustomHeadlines((prev) => ({
                      ...prev,
                      [selectedCampaign.id]: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white focus:outline-none focus:border-[#00F5D4]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[11px] text-white/70">Sub-headline</span>
                <input
                  type="text"
                  maxLength={120}
                  value={activeTagline}
                  onChange={(e) =>
                    setCustomTaglines((prev) => ({
                      ...prev,
                      [selectedCampaign.id]: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white focus:outline-none focus:border-[#00F5D4]"
                />
              </label>

              <label className="block space-y-1">
                <span className="text-[11px] text-white/70">Button CTA</span>
                <input
                  type="text"
                  maxLength={32}
                  value={activeCta}
                  onChange={(e) =>
                    setCustomCtas((prev) => ({
                      ...prev,
                      [selectedCampaign.id]: e.target.value,
                    }))
                  }
                  className="w-full px-3 py-2 rounded-xl bg-black/50 border border-white/15 text-xs text-white focus:outline-none focus:border-[#00F5D4]"
                />
              </label>
            </div>
          </div>

          {/* RIGHT: Interactive Animated Commercial Preview & Social Export Actions */}
          <div className="lg:col-span-7 space-y-4">
            {/* Stage Container */}
            <div className="flex justify-center rounded-2xl bg-black/45 border border-white/10 p-3 sm:p-5">
              <div
                className={`relative overflow-hidden rounded-2xl bg-[#041816] border border-teal-300/30 shadow-2xl w-full ${
                  selectedCampaign.aspect === '16:9'
                    ? 'aspect-[16/9]'
                    : 'aspect-[9/16] max-w-[340px]'
                }`}
              >
                <img
                  key={currentScene.imageUrl}
                  src={currentScene.imageUrl}
                  alt={currentScene.caption}
                  referrerPolicy="no-referrer"
                  className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ${
                    isPlaying ? 'scene-live-motion' : ''
                  }`}
                />
                <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/80 via-black/35 to-transparent" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-60 bg-gradient-to-t from-black/95 via-black/55 to-transparent" />

                {/* Top Brand Overlay */}
                <div className="absolute top-3.5 inset-x-4 flex items-center justify-between gap-2 z-10">
                  <div className="flex items-center gap-2 min-w-0">
                    <img
                      src="/assets/aistudio/logo_dd1cb3d5.png"
                      alt="BezzlePulse Logo"
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full bg-white p-0.5 object-contain shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-bold text-[#00F5D4] tracking-wide truncate">
                        BEZZLEPULSE
                      </p>
                      <p className="text-[10px] text-white/80 truncate">
                        Jamaica &amp; Diaspora Live
                      </p>
                    </div>
                  </div>

                  {/* Sound & Play Controls */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => setSoundEnabled((v) => !v)}
                      aria-label={soundEnabled ? 'Mute ad beat' : 'Play ad beat'}
                      className="w-8 h-8 rounded-full bg-black/65 hover:bg-black border border-white/20 text-white flex items-center justify-center cursor-pointer"
                    >
                      {soundEnabled ? (
                        <Volume2 className="w-3.5 h-3.5 text-[#00F5D4]" />
                      ) : (
                        <VolumeX className="w-3.5 h-3.5 text-white/75" />
                      )}
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsPlaying((v) => !v)}
                      aria-label={isPlaying ? 'Pause preview' : 'Play preview'}
                      className="w-8 h-8 rounded-full bg-black/65 hover:bg-black border border-white/20 text-white flex items-center justify-center cursor-pointer"
                    >
                      {isPlaying ? (
                        <Pause className="w-3.5 h-3.5" />
                      ) : (
                        <Play className="w-3.5 h-3.5 ml-0.5" />
                      )}
                    </button>
                  </div>
                </div>

                {/* Bottom Ad Copy & CTA */}
                <div className="absolute bottom-4 inset-x-4 sm:inset-x-6 space-y-2 z-10 text-left">
                  <p className="text-[11px] font-semibold text-amber-300 truncate">
                    {currentScene.caption} · {currentScene.subline}
                  </p>
                  <h3 className="font-display text-lg sm:text-2xl font-bold text-white leading-tight text-balance">
                    {activeHeadline}
                  </h3>
                  <p className="text-xs text-emerald-100/90 line-clamp-2 max-w-xl">
                    {activeTagline}
                  </p>
                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                    <span className="inline-flex items-center px-3.5 py-1.5 rounded-lg bg-amber-400 text-[#041406] text-xs font-bold whitespace-nowrap">
                      {activeCta}
                    </span>
                    <span className="font-mono-num text-[11px] text-white/85">
                      bezzlepulse.tech
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Scene Timeline Strip */}
            <div className="grid grid-cols-3 gap-2.5">
              {selectedCampaign.scenes.map((sc, idx) => {
                const isCur = idx === sceneIndex % selectedCampaign.scenes.length;
                return (
                  <button
                    key={sc.caption}
                    type="button"
                    onClick={() => setSceneIndex(idx)}
                    className={`group text-left rounded-xl overflow-hidden border transition-all cursor-pointer p-1.5 flex items-center gap-2 ${
                      isCur
                        ? 'bg-emerald-950/80 border-[#00F5D4]/60'
                        : 'bg-white/[0.04] hover:bg-white/[0.08] border-white/10'
                    }`}
                  >
                    <img
                      src={sc.imageUrl}
                      alt={sc.caption}
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-lg object-cover shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold text-white truncate">
                        0{idx + 1}. {sc.caption}
                      </p>
                      <p className="text-[10px] text-white/60 truncate">
                        {sc.subline}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Export & Social Share Actions */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                disabled={isExportingVideo}
                onClick={() => void handleExportMotionVideoAd()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-[#041406] text-xs font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer disabled:opacity-70"
              >
                <Film className="w-4 h-4" />
                {isExportingVideo
                  ? `Rendering Video Ad (${exportProgressPct}%)…`
                  : `Download Video Ad (${selectedCampaign.aspect})`}
              </button>

              <button
                type="button"
                onClick={() => void handleDownloadPosterImage()}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#00F5D4]/15 hover:bg-[#00F5D4]/25 border border-[#00F5D4]/50 text-[#8CFFEC] text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ImageIcon className="w-4 h-4" />
                Download HD Poster (.png)
              </button>

              <button
                type="button"
                onClick={() => void handleCopyCaption(selectedCampaign)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedId === selectedCampaign.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                ) : (
                  <Copy className="w-3.5 h-3.5" />
                )}
                {copiedId === selectedCampaign.id ? 'Caption Copied' : 'Copy FB / IG Caption'}
              </button>

              <button
                type="button"
                onClick={() => {
                  const directUrl =
                    typeof window !== 'undefined'
                      ? `${window.location.origin}/?ad=${encodeURIComponent(selectedCampaign.id)}#pulse-commercials-studio`
                      : `https://bezzlepulse.tech/?ad=${encodeURIComponent(selectedCampaign.id)}#pulse-commercials-studio`;
                  void navigator.clipboard?.writeText(directUrl);
                  setCopiedLinkId(selectedCampaign.id);
                  window.setTimeout(() => setCopiedLinkId(null), 2200);
                  onToast?.(`Copied direct link for "${selectedCampaign.title}".`);
                }}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {copiedLinkId === selectedCampaign.id ? (
                  <Check className="w-3.5 h-3.5 text-emerald-300" />
                ) : (
                  <Link2 className="w-3.5 h-3.5 text-[#00F5D4]" />
                )}
                {copiedLinkId === selectedCampaign.id ? 'Link Copied' : 'Copy Ad Link'}
              </button>

              <button
                type="button"
                onClick={() =>
                  void sharePulsingLogoLink(
                    typeof window !== 'undefined'
                      ? `${window.location.origin}/?ad=${encodeURIComponent(selectedCampaign.id)}#pulse-commercials-studio`
                      : `https://bezzlepulse.tech/?ad=${encodeURIComponent(selectedCampaign.id)}#pulse-commercials-studio`,
                    `BezzlePulse Commercial — ${selectedCampaign.title}`,
                  ).then(() =>
                    onToast?.('Shared BezzlePulse commercial with pulsing emblem!'),
                  )
                }
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/15 text-white text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Share2 className="w-3.5 h-3.5 text-amber-300" />
                Share Everywhere
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
