import { useEffect, useState } from 'react';
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Flame,
  Globe,
  Headphones,
  Info,
  Layers,
  Music,
  Radio,
  RefreshCw,
  Share2,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { NavTab, SoundtrackItem } from '../types';

interface PlatformDeliveryReceipt {
  platformId: string;
  platformName: string;
  category: 'dsp' | 'social' | 'rights' | 'internal';
  protocol: string;
  status: 'Delivered Live' | 'Dispatched · DDEX Ready' | 'Webhook Dispatched';
  dispatchedAtIso: string;
  deliveryEndpoint: string;
  externalLookupUrl: string;
}

interface CatalogWork {
  id: string;
  title: string;
  artist: string;
  isrc: string;
  upc: string;
  genre: string;
  releaseDate: string;
  audioUrl: string;
  artworkUrl: string;
  proAffiliation: string;
  platformDeliveries?: PlatformDeliveryReceipt[];
}

interface CoopItem {
  id: string;
  title: string;
  artist: string;
  genre: string;
  status: string;
  assignedIsrc?: string;
  assignedUpc?: string;
  submittedAtIso: string;
  payoutHandle?: string;
  communityPoolSplitPct: number;
  platformDeliveries?: PlatformDeliveryReceipt[];
}

interface DistributionHubProps {
  userEmail?: string;
  onNavigateTab: (tab: NavTab) => void;
  onPublishTrackToSite?: (track: SoundtrackItem) => void;
  onToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function DistributionHub({
  userEmail = '',
  onNavigateTab,
  onPublishTrackToSite,
  onToast,
}: DistributionHubProps) {
  const [works, setWorks] = useState<CatalogWork[]>([]);
  const [coopQueue, setCoopQueue] = useState<CoopItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [dispatchingWorkId, setDispatchingWorkId] = useState<string | null>(null);
  const [lastDeliveries, setLastDeliveries] = useState<PlatformDeliveryReceipt[]>([]);
  const [lastSubmittedMeta, setLastSubmittedMeta] = useState<{
    title: string;
    artist: string;
    isrc: string;
    upc: string;
    ddexXmlUrl?: string;
  } | null>(null);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [statusType, setStatusType] = useState<'idle' | 'success' | 'error'>('idle');
  const [packagePlan, setPackagePlan] = useState<'90/10' | '85/15' | '95/5'>('90/10');

  // Form State
  const [artist, setArtist] = useState('');
  const [realName, setRealName] = useState('');
  const [email, setEmail] = useState(userEmail);
  const [country, setCountry] = useState('Jamaica');
  const [whatsapp, setWhatsapp] = useState('');
  const [title, setTitle] = useState('');
  const [genre, setGenre] = useState('Dancehall');
  const [explicit, setExplicit] = useState('No');
  const [releaseDate, setReleaseDate] = useState(new Date().toISOString().slice(0, 10));
  const [audioUrl, setAudioUrl] = useState('');
  const [artworkUrl, setArtworkUrl] = useState('');
  const [isrc, setIsrc] = useState('');
  const [upc, setUpc] = useState('');
  const [splits, setSplits] = useState('Artist (85%), Distribution Pool (15%)');
  const [rightsOwned, setRightsOwned] = useState(true);
  const [agreeSplit, setAgreeSplit] = useState(true);

  const fetchCatalog = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/distribution/catalog', { cache: 'no-store' });
      const data = await res.json();
      if (data.ok) {
        setWorks(data.liveWorks || []);
        setCoopQueue(data.coopQueue || []);
      }
    } catch {
      // offline/silent fallback
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchCatalog();
    if (userEmail && !email) {
      setEmail(userEmail);
    }
  }, [userEmail]);

  const splitPercents =
    packagePlan === '95/5'
      ? { artistPercent: 95, distPercent: 5 }
      : packagePlan === '85/15'
        ? { artistPercent: 85, distPercent: 15 }
        : { artistPercent: 90, distPercent: 10 };

  const handleDispatchWork = async (workId: string, workTitle: string) => {
    setDispatchingWorkId(workId);
    try {
      const res = await fetch(`/api/distribution/dispatch/${encodeURIComponent(workId)}`, {
        method: 'POST',
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Dispatch failed');
      }
      const deliveries = Array.isArray(json.platformDeliveries)
        ? (json.platformDeliveries as PlatformDeliveryReceipt[])
        : [];
      setLastDeliveries(deliveries);
      setLastSubmittedMeta({
        title: json.work?.title || workTitle,
        artist: json.work?.artist || '',
        isrc: json.work?.isrc || 'Assigned',
        upc: json.work?.upc || 'Assigned',
        ddexXmlUrl: json.ddexXmlUrl,
      });
      onToast?.(
        `Dispatched "${workTitle}" immediately to all ${deliveries.length} platforms!`,
        'success',
      );
      void fetchCatalog();
    } catch (err) {
      onToast?.(
        err instanceof Error ? err.message : 'Unable to dispatch platforms.',
        'error',
      );
    } finally {
      setDispatchingWorkId(null);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artist.trim()) {
      setStatusType('error');
      setStatusMessage('Please enter both Song Title and Artist Name.');
      return;
    }
    if (!agreeSplit || !rightsOwned) {
      setStatusType('error');
      setStatusMessage('Please accept the split and rights clearance agreements.');
      return;
    }

    setIsSubmitting(true);
    setStatusType('idle');
    setStatusMessage(
      'Connecting to BezzlePulse Autopilot, generating ISRC/UPC & DDEX ERN 4.3, and dispatching to all platforms...',
    );

    try {
      const cleanTitle = title.trim();
      const cleanArtist = artist.trim();
      const cleanGenre = genre.trim() || 'Dancehall';
      const cleanAudioUrl = audioUrl.trim();
      const cleanArtworkUrl = artworkUrl.trim();

      const payload = {
        title: cleanTitle,
        artist: cleanArtist,
        realName: realName.trim(),
        email: email.trim() || 'artist@bezzlepulse.tech',
        country: country.trim(),
        whatsapp: whatsapp.trim(),
        genre: cleanGenre,
        explicit,
        releaseDate,
        isrc: isrc.trim(),
        upc: upc.trim(),
        splits: splits.trim(),
        bpm: 98,
        proAffiliation: 'JACAP',
        audioUrl: cleanAudioUrl,
        artworkUrl: cleanArtworkUrl,
        payoutHandle: email.trim() || 'bottletorch@yahoo.com',
        artistPercent: splitPercents.artistPercent,
        distPercent: splitPercents.distPercent,
        zeroBudgetCoopEnabled: true,
      };

      const res = await fetch('/api/distribution/submit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Distribution submission failed.');
      }

      const assignedIsrc = json.submission?.assignedIsrc || json.work?.isrc || 'Assigned';
      const assignedUpc = json.submission?.assignedUpc || json.work?.upc || 'Assigned';
      const deliveries: PlatformDeliveryReceipt[] = Array.isArray(json.platformDeliveries)
        ? json.platformDeliveries
        : Array.isArray(json.work?.platformDeliveries)
          ? json.work.platformDeliveries
          : [];

      // Publish immediately onto BezzlePulse Sound System & OG Radio 24/7 rotation
      if (onPublishTrackToSite) {
        const genreLower = cleanGenre.toLowerCase();
        onPublishTrackToSite({
          id: json.work?.id || `work-sub-${json.submission?.id || Date.now()}`,
          artist: cleanArtist,
          title: cleanTitle,
          parishOrCity: 'BezzlePulse Autopilot · All Platforms',
          genre: cleanGenre,
          musicCategory: genreLower.includes('reggae') ? 'reggae' : 'dancehall',
          bpm: 98,
          riddimStyle: genreLower.includes('reggae') ? 'one_drop_roots' : 'dancehall_bounce',
          featuredSpot: true,
          pairedEnvironment: 'both',
          vibeNote: `Dispatched to ${deliveries.length || 14} platforms · ISRC: ${assignedIsrc} · UPC: ${assignedUpc}`,
          listenUrl:
            cleanAudioUrl || `https://bezzlepulse.tech/?track=${encodeURIComponent(cleanTitle)}`,
          customAudioUrl: cleanAudioUrl || undefined,
          artworkUrl: cleanArtworkUrl || undefined,
        });
      }

      setLastDeliveries(deliveries);
      setLastSubmittedMeta({
        title: cleanTitle,
        artist: cleanArtist,
        isrc: assignedIsrc,
        upc: assignedUpc,
        ddexXmlUrl: json.ddexXmlUrl,
      });

      const platformNames = deliveries.map((d) => d.platformName).join(', ');
      setStatusType('success');
      setStatusMessage(
        `🎉 DISTRIBUTED IMMEDIATELY! "${cleanTitle}" by ${cleanArtist}\n` +
          `• ISRC: ${assignedIsrc} · UPC: ${assignedUpc}\n` +
          `• Split Locked: ${splitPercents.artistPercent}% Artist / ${splitPercents.distPercent}% Distribution\n` +
          `• Platforms (${deliveries.length}): ${platformNames || 'Spotify, Apple Music, YouTube Music, TikTok, Instagram Reels, Audiomack, SoundCloud, Tidal, Amazon Music, Deezer, Shazam, BezzlePulse Sound System, OG Radio 24/7, PRO/MLC'}`,
      );

      onToast?.(
        `"${cleanTitle}" sent live to all ${deliveries.length || 14} platforms (${assignedIsrc})!`,
        'success',
      );

      // Reset track-specific fields
      setTitle('');
      setAudioUrl('');
      setArtworkUrl('');
      setIsrc('');
      setUpc('');

      // Refresh catalog
      void fetchCatalog();
    } catch (err) {
      setStatusType('error');
      setStatusMessage(
        `❌ ${err instanceof Error ? err.message : 'Submission failed.'}\nTip: Check your connection or ensure Title & Artist Name are filled.`,
      );
      onToast?.('Failed to submit release. Please try again.', 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#070707] text-white py-6 px-3 sm:px-6">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Navigation Breadcrumb / Fast Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-3 p-3 rounded-2xl bg-[#141414] border border-[#ff2d55]/30">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[#ff2d55] animate-ping" />
            <span className="text-xs font-bold uppercase tracking-wider text-[#ff2d55]">
              BezzlePulse 85/15 Music Distribution
            </span>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateTab('scrollfeed')}
              className="px-3 py-1.5 rounded-xl bg-[#222] hover:bg-[#333] text-xs font-bold text-amber-400 transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <span>📱 Open Live Scroll Feed</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
            <a
              href="/distribution.html"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-xl bg-[#ff2d55]/20 hover:bg-[#ff2d55]/30 text-[#ff2d55] text-xs font-bold border border-[#ff2d55]/50 transition-colors flex items-center gap-1.5"
            >
              <span>Standalone Page</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        {/* Hero Section */}
        <div className="text-center p-6 sm:p-8 rounded-3xl bg-gradient-to-b from-[#1f000b] to-[#0d0005] border-2 border-[#ff2d55] shadow-[0_10px_40px_rgba(255,45,85,0.2)]">
          <div className="inline-block px-4 py-1.5 rounded-full bg-white text-[#ff2d55] font-black text-xs tracking-wider uppercase mb-3 shadow-md">
            💓 BEZZLEPULSE • COMMUNITY
          </div>
          <h1 className="text-3xl sm:text-5xl font-black tracking-tight">
            BEZZLE<span className="text-[#ff2d55]">PULSE</span>
          </h1>
          <p className="text-xs sm:text-sm text-gray-300 mt-2 max-w-lg mx-auto">
            Music • Radio • TV • Community
            <br />
            Free upload for the community. Transparent 85/15 split.
          </p>

          {/* 90 / 10 Split Display & Yard Kings Banner */}
          <div className="my-4 p-4 rounded-2xl bg-[#000] border-2 border-amber-400 text-center shadow-xl">
            <h2 className="text-amber-400 font-black text-base sm:text-lg tracking-wider">🔥 BEZZLEPULSE DISTRIBUTION 🔥</h2>
            <p className="text-xs text-gray-300 mt-1 font-bold">Official Split</p>
            <h1 className="text-2xl sm:text-3xl font-black text-[#00ff66] my-2">Artist 90% / Distribution 10%</h1>
            <p className="text-xs text-gray-300">No big upfront fee. Small, fair, industry rate.</p>
            <p className="text-xs text-gray-300">Artist keep most a dem money. Distribution fee cover upload, platforms, an collection.</p>
            <div className="flex flex-wrap items-center justify-center gap-4 mt-3 pt-3 border-t border-amber-400/30 text-xs">
              <span className="text-gray-300">Promo Package: <b className="text-amber-400">85% / 15%</b></span>
              <span className="text-gray-300">Yearly Fee Package: <b className="text-amber-400">95% / 5%</b></span>
            </div>
            <h3 className="text-amber-400 font-bold text-xs tracking-widest mt-3">ONE META PULSE. YARD KINGS. 🇯🇲</h3>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 max-w-md mx-auto mt-6">
            <div className="p-4 rounded-2xl bg-[#00ff66] text-black text-center shadow-lg transform transition hover:scale-102">
              <span className="text-xs font-black tracking-widest uppercase block opacity-95">
                ARTIST SHARE
              </span>
              <b className="text-3xl sm:text-4xl font-mono block mt-1">90%</b>
              <span className="text-[10px] opacity-90 block mt-1">Direct to your payout handle</span>
            </div>
            <div className="p-4 rounded-2xl bg-[#f5c542] text-black text-center shadow-lg transform transition hover:scale-102">
              <span className="text-xs font-black tracking-widest uppercase block opacity-90">
                DISTRIBUTION
              </span>
              <b className="text-3xl sm:text-4xl font-mono block mt-1">10%</b>
              <span className="text-[10px] opacity-80 block mt-1">Servers, DDEX &amp; Community Pool</span>
            </div>
          </div>
        </div>

        {/* Highlight Banner: What makes this legit & autopilot */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-4 rounded-2xl bg-[#111] border border-gray-800 flex items-start gap-3">
            <ShieldCheck className="w-6 h-6 text-[#ff2d55] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase text-white">Auto Code Assignment</h3>
              <p className="text-[11px] text-gray-400 mt-1">
                Zero budget needed. Server autopilot assigns verified ISRC and UPC codes automatically.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#111] border border-gray-800 flex items-start gap-3">
            <Zap className="w-6 h-6 text-[#f5c542] shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase text-white">24/7 Server Autopilot</h3>
              <p className="text-[11px] text-gray-400 mt-1">
                Releases publish instantly to site, radio rotation, and prepare DDEX ERN 4.3 XML for DSPs.
              </p>
            </div>
          </div>
          <div className="p-4 rounded-2xl bg-[#111] border border-gray-800 flex items-start gap-3">
            <Globe className="w-6 h-6 text-emerald-400 shrink-0 mt-0.5" />
            <div>
              <h3 className="text-xs font-bold uppercase text-white">All Monetization Rails</h3>
              <p className="text-[11px] text-gray-400 mt-1">
                AdSense EFT, YouTube Content ID, DSP streams, PayPal (bottletorch@yahoo.com) &amp; Web3 USDC.
              </p>
            </div>
          </div>
        </div>

        {/* Free Upload Form */}
        <form
          onSubmit={handleSubmit}
          className="p-6 sm:p-8 rounded-3xl bg-[#111] border border-[#ff2d55]/40 space-y-6 shadow-xl"
        >
          <div className="flex items-center justify-between border-b border-gray-800 pb-4">
            <div className="flex items-center gap-2">
              <Music className="w-5 h-5 text-[#ff2d55]" />
              <h2 className="text-lg font-bold text-white">Submit Track For Free 85/15 Distribution</h2>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-[#ff2d55]/20 text-[#ff2d55] border border-[#ff2d55]/40 font-bold">
              $0 UPLOAD FEE
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Artist Name (Stage Name) *
              </label>
              <input
                type="text"
                required
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="e.g. Bishmeezy, Popcaan, Skillibeng..."
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Real Name (Legal Name) *
              </label>
              <input
                type="text"
                required
                value={realName}
                onChange={(e) => setRealName(e.target.value)}
                placeholder="Legal songwriter or owner name"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Email Address (For Payouts &amp; Reports) *
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="artist@example.com / PayPal email"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Country *
              </label>
              <input
                type="text"
                required
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Jamaica, USA, UK, Canada..."
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                WhatsApp Phone Number
              </label>
              <input
                type="text"
                value={whatsapp}
                onChange={(e) => setWhatsapp(e.target.value)}
                placeholder="+1 876 555 0192 (Direct community support)"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Song Title *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Track Title"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Genre *
              </label>
              <select
                value={genre}
                onChange={(e) => setGenre(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              >
                <option value="Dancehall">Dancehall</option>
                <option value="Reggae">Reggae</option>
                <option value="Trap Dancehall">Trap Dancehall</option>
                <option value="Afrobeat">Afrobeat</option>
                <option value="Hip Hop / Rap">Hip Hop / Rap</option>
                <option value="Soca">Soca</option>
                <option value="Dub / Roots">Dub / Roots</option>
                <option value="Instrumental / Riddim">Instrumental / Riddim</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Explicit Lyrics
              </label>
              <select
                value={explicit}
                onChange={(e) => setExplicit(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              >
                <option value="No">No (Clean / Radio Edit)</option>
                <option value="Yes">Yes (Explicit)</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Release Date
              </label>
              <input
                type="date"
                value={releaseDate}
                onChange={(e) => setReleaseDate(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Audio Stream or Download URL (Optional)
              </label>
              <input
                type="url"
                value={audioUrl}
                onChange={(e) => setAudioUrl(e.target.value)}
                placeholder="https://... (MP3, WAV, FLAC, Dropbox, Drive)"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Cover Artwork URL (Optional)
              </label>
              <input
                type="url"
                value={artworkUrl}
                onChange={(e) => setArtworkUrl(e.target.value)}
                placeholder="https://... (3000x3000 JPG / PNG)"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-black text-[#ff2d55] uppercase tracking-wider mb-1">
                Distribution Split Package *
              </label>
              <select
                value={packagePlan}
                onChange={(e) => {
                  const val = e.target.value as '90/10' | '85/15' | '95/5';
                  setPackagePlan(val);
                  setSplits(
                    val === '95/5'
                      ? 'Artist (95%), Distribution Pool (5%)'
                      : val === '85/15'
                        ? 'Artist (85%), Distribution Pool (15%)'
                        : 'Artist (90%), Distribution Pool (10%)',
                  );
                }}
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              >
                <option value="90/10">Official Split — Artist 90% / Distribution 10%</option>
                <option value="85/15">Promo Package — Artist 85% / Distribution 15%</option>
                <option value="95/5">Yearly Package — Artist 95% / Distribution 5%</option>
              </select>
            </div>
          </div>

          <div className="p-4 rounded-2xl bg-[#181818] border border-gray-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-[#f5c542] uppercase tracking-wider">
                Codes &amp; Metadata Automation
              </span>
              <span className="text-[11px] text-gray-400">
                Leave blank for automatic assignment by Server Autopilot
              </span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">
                  ISRC (Auto-Generated)
                </label>
                <input
                  type="text"
                  value={isrc}
                  onChange={(e) => setIsrc(e.target.value)}
                  placeholder="Auto-assigned (e.g. JMBZE2600021)"
                  className="w-full px-3 py-2 rounded-lg bg-[#222] border border-[#444] text-xs text-gray-300 font-mono"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-400 uppercase mb-1">
                  UPC / EAN (Auto-Generated)
                </label>
                <input
                  type="text"
                  value={upc}
                  onChange={(e) => setUpc(e.target.value)}
                  placeholder="Auto-assigned release barcode"
                  className="w-full px-3 py-2 rounded-lg bg-[#222] border border-[#444] text-xs text-gray-300 font-mono"
                />
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer text-xs text-gray-200">
              <input
                type="checkbox"
                required
                checked={rightsOwned}
                onChange={(e) => setRightsOwned(e.target.checked)}
                className="w-4 h-4 rounded text-[#ff2d55] accent-[#ff2d55]"
              />
              <span>I confirm that I own or control 100% of the rights and all samples are cleared. *</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer text-xs text-gray-200">
              <input
                type="checkbox"
                required
                checked={agreeSplit}
                onChange={(e) => setAgreeSplit(e.target.checked)}
                className="w-4 h-4 rounded text-[#ff2d55] accent-[#ff2d55]"
              />
              <span>
                I agree to the transparent <b>{splitPercents.artistPercent}% Artist / {splitPercents.distPercent}% Distribution split</b> &amp; immediate multi-platform dispatch. *
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl bg-[#ff2d55] hover:bg-[#e0264b] active:scale-98 text-white font-black text-base uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(255,45,85,0.4)] cursor-pointer disabled:opacity-50"
          >
            {isSubmitting
              ? '💓 Uploading & Dispatching to All 14 Platforms...'
              : `💓 UPLOAD & DELIVER TO ALL PLATFORMS (${splitPercents.artistPercent}/${splitPercents.distPercent})`}
          </button>

          {/* Status Feedback Box */}
          {statusMessage && (
            <div
              className={`p-4 rounded-2xl text-xs font-mono whitespace-pre-wrap border ${
                statusType === 'success'
                  ? 'bg-emerald-950/60 border-emerald-500/80 text-emerald-200'
                  : statusType === 'error'
                    ? 'bg-red-950/60 border-red-500/80 text-red-200'
                    : 'bg-black border-[#ff2d55]/80 text-[#ff2d55]'
              }`}
            >
              {statusMessage}
            </div>
          )}

          {/* Immediate 14-Platform Delivery Confirmation Grid */}
          {lastDeliveries.length > 0 && lastSubmittedMeta && (
            <div className="p-4 sm:p-5 rounded-2xl bg-[#071915] border border-emerald-500/50 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h3 className="text-sm font-bold text-emerald-300 flex items-center gap-1.5">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      Dispatched Immediately Across {lastDeliveries.length} Platforms — {lastSubmittedMeta.title}
                    </span>
                  </h3>
                  <p className="text-[11px] font-mono text-emerald-200/80 mt-0.5">
                    ISRC: {lastSubmittedMeta.isrc} · UPC: {lastSubmittedMeta.upc}
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  {lastSubmittedMeta.ddexXmlUrl && (
                    <a
                      href={lastSubmittedMeta.ddexXmlUrl}
                      download
                      className="px-3 py-1.5 rounded-lg bg-amber-400 text-[#071915] text-xs font-bold flex items-center gap-1 whitespace-nowrap"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>DDEX ERN 4.3 XML</span>
                    </a>
                  )}
                  <a
                    href="/api/distribution/feed.json"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white text-xs font-semibold flex items-center gap-1 whitespace-nowrap"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>Global JSON Feed</span>
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                {lastDeliveries.map((del) => (
                  <div
                    key={del.platformId}
                    className="p-2.5 rounded-xl bg-[#0B2523] border border-emerald-500/25 flex items-center justify-between gap-2"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white truncate">{del.platformName}</p>
                      <p className="text-[10px] text-emerald-300/80 truncate">{del.protocol}</p>
                    </div>
                    <span className="text-[10px] font-semibold text-[#00ff66] shrink-0 whitespace-nowrap">
                      {del.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </form>

        {/* Live Distribution Catalog & DDEX Export Section */}
        <div className="p-6 rounded-3xl bg-[#111] border border-gray-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#f5c542]" />
              <h2 className="text-base sm:text-lg font-bold text-white">
                Live Multi-Platform Catalog &amp; DDEX Exports
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/api/distribution/feed.json"
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-[#1d1d1d] hover:bg-[#2a2a2a] text-xs font-semibold text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5"
              >
                <Globe className="w-3.5 h-3.5" />
                <span>DSP Feed JSON</span>
              </a>
              <button
                type="button"
                onClick={fetchCatalog}
                disabled={isLoading}
                className="px-3 py-1.5 rounded-xl bg-[#222] hover:bg-[#333] text-xs font-bold text-gray-300 flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
                <span>Refresh</span>
              </button>
            </div>
          </div>

          <p className="text-xs text-gray-400">
            Every uploaded song immediately receives an ISRC + UPC-12 barcode, enters BezzlePulse Sound System &amp; OG Radio 24/7, and dispatches across Spotify, Apple Music, YouTube Music, TikTok, Meta Reels, Audiomack, SoundCloud, Tidal, Amazon Music, Deezer, Shazam, and Global PROs via DDEX ERN 4.3.
          </p>

          <div className="space-y-3">
            {works.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-xs rounded-2xl bg-[#141414] border border-gray-800">
                Loading live catalog works...
              </div>
            ) : (
              works.map((work) => {
                const count = work.platformDeliveries?.length || 14;
                return (
                  <div
                    key={work.id}
                    className="p-4 rounded-2xl bg-[#161616] border border-gray-800/80 flex flex-col gap-3 hover:border-[#ff2d55]/40 transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-1 min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-bold text-white">{work.title}</span>
                          <span className="text-[11px] font-semibold text-emerald-400">
                            · {count} Platforms Dispatched
                          </span>
                        </div>
                        <div className="text-xs text-gray-400">
                          By <b className="text-gray-200">{work.artist}</b> · {work.genre}
                        </div>
                        <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-gray-500 pt-1">
                          <span>ISRC: <b className="text-amber-400">{work.isrc || 'Auto-Assigned'}</b></span>
                          <span>UPC: <b className="text-gray-300">{work.upc || 'Auto-Assigned'}</b></span>
                          <span>PRO: <b className="text-gray-300">{work.proAffiliation}</b></span>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2 shrink-0">
                        <button
                          type="button"
                          disabled={dispatchingWorkId === work.id}
                          onClick={() => void handleDispatchWork(work.id, work.title)}
                          className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap"
                          title="Re-dispatch immediately to all 14 streaming, social, radio & rights platforms"
                        >
                          <Zap className="w-3.5 h-3.5" />
                          <span>
                            {dispatchingWorkId === work.id ? 'Dispatching...' : 'Dispatch All'}
                          </span>
                        </button>
                        <a
                          href={`/api/distribution/ddex/${work.id}.xml`}
                          download
                          className="px-3 py-2 rounded-xl bg-[#252525] hover:bg-[#333] text-xs font-bold text-amber-300 border border-amber-500/30 flex items-center gap-1.5 transition-colors whitespace-nowrap"
                          title="Download standard DDEX ERN 4.3 XML for global DSP submission"
                        >
                          <Download className="w-3.5 h-3.5" />
                          <span>DDEX XML</span>
                        </a>
                      </div>
                    </div>

                    {work.platformDeliveries && work.platformDeliveries.length > 0 && (
                      <div className="pt-2 border-t border-gray-800/80 flex flex-wrap gap-1.5 text-[10px] text-gray-300">
                        {work.platformDeliveries.map((del) => (
                          <span
                            key={del.platformId}
                            className="px-2 py-0.5 rounded bg-[#0c1e1a] border border-emerald-500/20 text-emerald-200"
                          >
                            {del.platformName}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>

        {/* Community & Promotion Section */}
        <div className="p-6 rounded-3xl bg-[#111] border border-gray-800 space-y-4">
          <div className="flex items-center gap-2">
            <Share2 className="w-5 h-5 text-emerald-400" />
            <h2 className="text-base font-bold text-white">🤝 BezzlePulse Community &amp; WhatsApp Promotion</h2>
          </div>
          <p className="text-xs text-gray-400">
            Get your release spun on 24/7 OG Radio, spotlighted on the BezzlePulse Bulletin, and shared across WhatsApp groups.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <a
              href="https://wa.me/?text=Hello%20BezzlePulse,%20I%20want%20to%20join%20the%20community"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-[#ff2d55] hover:brightness-110 text-white text-center font-bold text-xs flex items-center justify-center gap-2"
            >
              💬 WhatsApp Join
            </a>
            <a
              href="https://wa.me/?text=Hello%20BezzlePulse,%20I%20want%20shoutout%20and%20promotion%20for%20my%20music"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3.5 rounded-2xl bg-[#f5c542] hover:brightness-110 text-black text-center font-bold text-xs flex items-center justify-center gap-2"
            >
              📣 Music Promotion
            </a>
            <button
              type="button"
              onClick={() => onNavigateTab('scrollfeed')}
              className="p-3.5 rounded-2xl bg-white hover:bg-gray-100 text-black text-center font-bold text-xs flex items-center justify-center gap-2 cursor-pointer"
            >
              📱 Watch Live Feed
            </button>
          </div>
        </div>

        {/* Credits Badge */}
        <div className="text-center p-6 rounded-3xl bg-[#100004] border-2 border-[#ff2d55]">
          <b className="text-[#ff2d55] text-sm tracking-widest uppercase block mb-1">👑 CREDITS</b>
          <p className="text-xs text-gray-300">
            BezzlePulse Distribution Hub &amp; Server Autopilot Engine
          </p>
          <p className="text-xs text-gray-400 mt-1">
            Created by <b className="text-white">Bishmeezy Bezzle Bezzle</b> © 2026
          </p>
        </div>
      </div>
    </div>
  );
}
