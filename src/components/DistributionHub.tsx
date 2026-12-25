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
import type { NavTab } from '../types';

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
}

interface CoopItem {
  id: string;
  title: string;
  artist: string;
  genre: string;
  status: string;
  assignedIsrc?: string;
  submittedAtIso: string;
  payoutHandle?: string;
  communityPoolSplitPct: number;
}

interface DistributionHubProps {
  userEmail?: string;
  onNavigateTab: (tab: NavTab) => void;
  onToast?: (msg: string, type?: 'success' | 'info' | 'error') => void;
}

export function DistributionHub({
  userEmail = '',
  onNavigateTab,
  onToast,
}: DistributionHubProps) {
  const [works, setWorks] = useState<CatalogWork[]>([]);
  const [coopQueue, setCoopQueue] = useState<CoopItem[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<string>('');
  const [statusType, setStatusType] = useState<'idle' | 'success' | 'error'>('idle');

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

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !artist.trim()) {
      setStatusType('error');
      setStatusMessage('Please enter both Song Title and Artist Name.');
      return;
    }
    if (!agreeSplit || !rightsOwned) {
      setStatusType('error');
      setStatusMessage('Please accept the 85/15 split and rights clearance agreements.');
      return;
    }

    setIsSubmitting(true);
    setStatusType('idle');
    setStatusMessage('Connecting to BezzlePulse Autopilot & generating global DDEX metadata...');

    try {
      const payload = {
        title: title.trim(),
        artist: artist.trim(),
        realName: realName.trim(),
        email: email.trim() || 'artist@bezzlepulse.tech',
        country: country.trim(),
        whatsapp: whatsapp.trim(),
        genre: genre.trim() || 'Dancehall',
        bpm: 98,
        proAffiliation: 'JACAP',
        audioUrl: audioUrl.trim(),
        artworkUrl: artworkUrl.trim(),
        payoutHandle: email.trim() || 'bottletorch@yahoo.com',
        artistPercent: 85,
        distPercent: 15,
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

      const assignedIsrc = json.submission?.assignedIsrc || 'Assigned';
      setStatusType('success');
      setStatusMessage(
        `🎉 SUCCESS! "${title}" by ${artist} submitted to BezzlePulse Autopilot!\n` +
          `• Assigned ISRC: ${assignedIsrc}\n` +
          `• Split Locked: 85% Artist / 15% Distribution\n` +
          `• Status: Live on Site & DDEX Catalog Queue`,
      );

      onToast?.(`Track registered on BezzlePulse Autopilot (${assignedIsrc})`, 'success');

      // Reset fields
      setTitle('');
      setAudioUrl('');
      setArtworkUrl('');

      // Refresh catalog
      void fetchCatalog();
    } catch (err) {
      setStatusType('error');
      setStatusMessage(
        `❌ ${err instanceof Error ? err.message : 'Submission failed.'}\nTip: Ensure you have an internet connection or enter your email address.`,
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
                placeholder="https://... (MP3, WAV, Dropbox, Drive)"
                className="w-full px-4 py-3 rounded-xl bg-[#1a1a1a] border border-[#333] text-white text-sm focus:outline-none focus:border-[#ff2d55]"
              />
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
                I agree to the transparent <b>85% Artist / 15% Distribution split</b> with zero upfront fees. *
              </span>
            </label>
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full py-4 rounded-2xl bg-[#ff2d55] hover:bg-[#e0264b] active:scale-98 text-white font-black text-base uppercase tracking-wider transition-all shadow-[0_4px_20px_rgba(255,45,85,0.4)] cursor-pointer disabled:opacity-50"
          >
            {isSubmitting ? '💓 Submitting to BezzlePulse Autopilot...' : '💓 SUBMIT FREE - BEZZLEPULSE (85/15)'}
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
        </form>

        {/* Live Distribution Catalog & DDEX Export Section */}
        <div className="p-6 rounded-3xl bg-[#111] border border-gray-800 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#f5c542]" />
              <h2 className="text-base sm:text-lg font-bold text-white">
                Live Distribution Catalog &amp; DDEX Exports
              </h2>
            </div>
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

          <p className="text-xs text-gray-400">
            Every song uploaded through BezzlePulse receives an official ISRC code and DDEX ERN 4.3 XML package for Spotify, Apple Music, and global PRO royalties.
          </p>

          <div className="space-y-3">
            {works.length === 0 ? (
              <div className="p-8 text-center text-gray-500 text-xs rounded-2xl bg-[#141414] border border-gray-800">
                Loading live catalog works...
              </div>
            ) : (
              works.map((work) => (
                <div
                  key={work.id}
                  className="p-4 rounded-2xl bg-[#161616] border border-gray-800/80 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:border-[#ff2d55]/40 transition-all"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-bold text-white">{work.title}</span>
                      <span className="text-[10px] px-2 py-0.5 rounded-full bg-[#ff2d55]/20 text-[#ff2d55] font-black">
                        85/15 Active
                      </span>
                    </div>
                    <div className="text-xs text-gray-400">
                      By <b className="text-gray-200">{work.artist}</b> · {work.genre}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-[11px] font-mono text-gray-500 pt-1">
                      <span>ISRC: <b className="text-amber-400">{work.isrc || 'Auto-Assigned'}</b></span>
                      {work.upc && <span>UPC: <b className="text-gray-300">{work.upc}</b></span>}
                      <span>PRO: <b className="text-gray-300">{work.proAffiliation}</b></span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <a
                      href={`/api/distribution/ddex/${work.id}.xml`}
                      download
                      className="px-3 py-2 rounded-xl bg-[#252525] hover:bg-[#333] text-xs font-bold text-amber-300 border border-amber-500/30 flex items-center gap-1.5 transition-colors"
                      title="Download standard DDEX ERN 4.3 XML for global DSP submission"
                    >
                      <Download className="w-3.5 h-3.5" />
                      <span>DDEX XML</span>
                    </a>
                  </div>
                </div>
              ))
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
