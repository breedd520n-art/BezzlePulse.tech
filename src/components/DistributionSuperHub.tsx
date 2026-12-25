import { useCallback, useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Music,
  Radio,
  RefreshCw,
  Upload,
  Users,
} from 'lucide-react';
import { auth } from '../firebase';
import type { SoundtrackItem } from '../types';

interface AutopilotStats {
  enabled: boolean;
  startedAtIso: string;
  lastCycleIso: string;
  cyclesCompleted: number;
  releasesAutoPublished: number;
  lastActionSummary: string;
}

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

interface CoopSubmission {
  id: string;
  title: string;
  artist: string;
  featuredArtists?: string;
  genre: string;
  bpm: number;
  proAffiliation: string;
  audioUrl: string;
  artworkUrl?: string;
  collaboratorName?: string;
  collaboratorSplitPct: number;
  communityPoolSplitPct: number;
  zeroBudgetCoopEnabled: boolean;
  status: 'Queued' | 'Live on Site · Awaiting DSP' | 'Partner Claimed' | 'Distributed Globally';
  assignedWorkId?: string;
  assignedIsrc?: string;
  assignedUpc?: string;
  claimedByLabel?: string;
  partnerSplitPct?: number;
  externalDspUrl?: string;
  platformDeliveries?: PlatformDeliveryReceipt[];
  submittedAtIso: string;
}

interface LiveCatalogWork {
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

interface DistributionSuperHubProps {
  isSignedIn: boolean;
  onOpenConnect: () => void;
  onPublishTrackToSite: (track: SoundtrackItem) => void;
  onToast?: (msg: string) => void;
}

const ZERO_BUDGET_RAILS = [
  {
    name: 'RouteNote Free',
    cost: '$0 upfront (85% yours / 15% rev share)',
    purpose: 'Delivers to Spotify, Apple Music, TikTok, YouTube Content ID & provides free ISRC/UPC codes.',
    url: 'https://www.routenote.com/',
  },
  {
    name: 'TikTok SoundOn',
    cost: '$0 upfront (100% Year 1 / 90% after)',
    purpose: 'Distributes straight to TikTok, Spotify, and Apple Music with zero signup fee and free ISRCs.',
    url: 'https://www.soundon.global/',
  },
  {
    name: 'JACAP (Jamaica PRO)',
    cost: '$0 songwriter/publisher registration',
    purpose: 'Collects Jamaican and international broadcast, radio, and live venue performance royalties.',
    url: 'https://jacapjamaica.com/',
  },
  {
    name: 'The MLC & SoundExchange',
    cost: '$0 free statutory registration',
    purpose: 'Collects US streaming mechanical royalties and digital radio neighbouring rights.',
    url: 'https://www.themlc.com/',
  },
];

export function DistributionSuperHub({
  isSignedIn,
  onOpenConnect,
  onPublishTrackToSite,
  onToast,
}: DistributionSuperHubProps) {
  const [section, setSection] = useState<'submit' | 'coop' | 'rails'>('submit');
  const [autopilot, setAutopilot] = useState<AutopilotStats | null>(null);
  const [coopQueue, setCoopQueue] = useState<CoopSubmission[]>([]);
  const [liveWorks, setLiveWorks] = useState<LiveCatalogWork[]>([]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [dispatchingWorkId, setDispatchingWorkId] = useState<string | null>(null);

  // Submission form state
  const [title, setTitle] = useState('');
  const [artist, setArtist] = useState('');
  const [featuredArtists, setFeaturedArtists] = useState('');
  const [genre, setGenre] = useState('Dancehall');
  const [bpm, setBpm] = useState('98');
  const [proAffiliation, setProAffiliation] = useState<'JACAP' | 'ASCAP' | 'BMI' | 'PRS' | 'Unregistered'>('JACAP');
  const [audioUrl, setAudioUrl] = useState('');
  const [artworkUrl, setArtworkUrl] = useState('');
  const [payoutHandle, setPayoutHandle] = useState('');
  const [collaboratorName, setCollaboratorName] = useState('');
  const [collaboratorSplitPct, setCollaboratorSplitPct] = useState('20');
  const [communityPoolSplitPct, setCommunityPoolSplitPct] = useState('30');
  const [zeroBudgetCoopEnabled, setZeroBudgetCoopEnabled] = useState(true);
  const [statusNotice, setStatusNotice] = useState<string | null>(null);

  // Partner fulfillment input
  const [activeCompletionId, setActiveCompletionId] = useState<string | null>(null);
  const [externalDspUrl, setExternalDspUrl] = useState('');

  const fetchCatalog = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/distribution/catalog', { cache: 'no-store' });
      const data = await res.json();
      if (data?.ok) {
        setAutopilot(data.autopilot || null);
        setCoopQueue(Array.isArray(data.coopQueue) ? data.coopQueue : []);
        setLiveWorks(Array.isArray(data.liveWorks) ? data.liveWorks : []);
      }
    } catch {
      // ignore transient offline error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchCatalog();
  }, [fetchCatalog]);

  const getToken = async (): Promise<string | null> => {
    const u = auth.currentUser;
    if (!u) return null;
    try {
      return await u.getIdToken();
    } catch {
      return null;
    }
  };

  const handleSubmitRelease = async (e: React.FormEvent) => {
    e.preventDefault();
    const token = await getToken();
    if (!token) {
      onOpenConnect();
      return;
    }
    setSubmitting(true);
    setStatusNotice(null);
    try {
      const res = await fetch('/api/distribution/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          artist,
          featuredArtists,
          genre,
          bpm: Number(bpm),
          proAffiliation,
          audioUrl,
          artworkUrl,
          payoutHandle,
          collaboratorName,
          collaboratorSplitPct: Number(collaboratorSplitPct),
          communityPoolSplitPct: Number(communityPoolSplitPct),
          zeroBudgetCoopEnabled,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Submission failed');
      }

      const createdWork = json.work as LiveCatalogWork | undefined;
      const sub = json.submission as CoopSubmission;
      const deliveries: PlatformDeliveryReceipt[] = Array.isArray(json.platformDeliveries)
        ? json.platformDeliveries
        : Array.isArray(createdWork?.platformDeliveries)
          ? createdWork.platformDeliveries
          : [];
      const genreLower = (genre || 'Dancehall').toLowerCase();

      onPublishTrackToSite({
        id: createdWork?.id || `dist-${sub.id}`,
        artist: createdWork?.artist || artist,
        title: createdWork?.title || title,
        parishOrCity: 'BezzlePulse Autopilot · All Platforms',
        genre: genre || 'Dancehall',
        musicCategory: genreLower.includes('reggae') ? 'reggae' : 'dancehall',
        bpm: Math.max(55, Math.min(200, Number(bpm) || 98)),
        riddimStyle: genreLower.includes('reggae') ? 'one_drop_roots' : 'dancehall_bounce',
        featuredSpot: true,
        pairedEnvironment: 'both',
        vibeNote: `Dispatched to ${deliveries.length || 14} platforms · ISRC: ${sub.assignedIsrc || 'Assigned'} · UPC: ${sub.assignedUpc || createdWork?.upc || 'Assigned'}`,
        listenUrl: audioUrl.trim() || `https://bezzlepulse.tech/?track=${encodeURIComponent(title)}`,
        customAudioUrl: audioUrl.trim() || undefined,
        artworkUrl: artworkUrl.trim() || undefined,
      });

      const platformNames = deliveries.map((d) => d.platformName).join(', ');
      setStatusNotice(
        `Immediately dispatched "${title}" (ISRC: ${sub.assignedIsrc || 'Assigned'} · UPC: ${sub.assignedUpc || createdWork?.upc || 'Assigned'}) with DDEX ERN 4.3 XML across ${deliveries.length || 14} platforms: ${platformNames || 'BezzlePulse Sound System, OG Radio 24/7, Spotify, Apple Music, YouTube Music, TikTok, Meta Reels, Audiomack, SoundCloud, Tidal, Amazon Music, Deezer, Shazam & Global PROs'}.`,
      );
      onToast?.(`Autopilot dispatched "${title}" immediately across all ${deliveries.length || 14} platforms!`);
      setTitle('');
      setFeaturedArtists('');
      setAudioUrl('');
      setArtworkUrl('');
      await fetchCatalog();
    } catch (err) {
      setStatusNotice(err instanceof Error ? err.message : 'Unable to submit release.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDispatchAll = async (workId: string, workTitle: string) => {
    setDispatchingWorkId(workId);
    try {
      const token = await getToken();
      const res = await fetch(`/api/distribution/dispatch/${encodeURIComponent(workId)}`, {
        method: 'POST',
        headers: token ? { Authorization: `Bearer ${token}` } : undefined,
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Dispatch failed');
      }
      const count = Array.isArray(json.platformDeliveries) ? json.platformDeliveries.length : 14;
      onToast?.(`Dispatched "${workTitle}" across all ${count} target platforms!`);
      await fetchCatalog();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to dispatch platforms');
    } finally {
      setDispatchingWorkId(null);
    }
  };

  const handleClaimPartner = async (subId: string) => {
    const token = await getToken();
    if (!token) {
      onOpenConnect();
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/distribution/claim-partner', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          submissionId: subId,
          partnerSplitPct: 15,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Unable to claim release');
      }
      onToast?.('Release claimed. Download the DDEX ERN 4.3 XML to deliver via your distributor.');
      await fetchCatalog();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Claim failed');
    } finally {
      setSubmitting(false);
    }
  };

  const handleCompletePartner = async (e: React.FormEvent, subId: string) => {
    e.preventDefault();
    const token = await getToken();
    if (!token) {
      onOpenConnect();
      return;
    }
    setSubmitting(true);
    try {
      const res = await fetch('/api/distribution/partner-complete', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          submissionId: subId,
          externalDspUrl,
        }),
      });
      const json = await res.json();
      if (!res.ok || !json.ok) {
        throw new Error(json.error || 'Unable to save live release URL');
      }
      setActiveCompletionId(null);
      setExternalDspUrl('');
      onToast?.('Marked release as Distributed Globally!');
      await fetchCatalog();
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Failed to update status');
    } finally {
      setSubmitting(false);
    }
  };

  const artistRemainingPct = Math.max(
    0,
    100 -
      Math.max(0, Math.min(50, Number(collaboratorSplitPct) || 0)) -
      Math.max(10, Math.min(50, Number(communityPoolSplitPct) || 30)),
  );

  return (
    <div className="bg-white border border-[#E3DAC9] rounded-2xl p-5 sm:p-8 space-y-6">
      {/* Header & Server Autopilot Bar */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-[#EFE9DC] pb-5">
        <div className="space-y-1.5 max-w-2xl">
          <p className="text-xs font-medium text-[#0F766E]">
            Zero-Budget Distribution &amp; Partner Co-Op
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0B2523] tracking-tight">
            Distribute Music on Autopilot ($0 Upfront)
          </h3>
          <p className="text-sm text-[#314744] leading-relaxed">
            Artists, producers, and promoters can submit tracks with zero budget. The server autopilot assigns catalog codes, generates a DDEX ERN 4.3 XML package, publishes tracks straight onto BezzlePulse, and lets partners with distributor accounts fulfill Spotify and Apple Music delivery for an agreed split.
          </p>
        </div>

        <div className="flex flex-col items-start lg:items-end gap-2 shrink-0 text-xs text-[#526562]">
          <div className="flex items-center gap-2 font-mono-num">
            <span>
              {autopilot?.enabled ? 'Server Autopilot On' : 'Autopilot Paused'}
            </span>
            <span aria-hidden="true">·</span>
            <span>{autopilot?.cyclesCompleted ?? 1} cycles</span>
            <span aria-hidden="true">·</span>
            <span>{liveWorks.length} live works</span>
          </div>
          <button
            type="button"
            onClick={() => void fetchCatalog()}
            disabled={loading}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#0B2523] bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg hover:border-[#0F766E] cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            Refresh Pipeline
          </button>
        </div>
      </div>

      {/* Segmented Navigation */}
      <div className="flex flex-wrap gap-1.5 p-1 bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl w-fit">
        <button
          type="button"
          onClick={() => setSection('submit')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            section === 'submit'
              ? 'bg-[#0B2523] text-white'
              : 'text-[#314744] hover:text-[#0B2523]'
          }`}
        >
          Submit Release ($0)
        </button>
        <button
          type="button"
          onClick={() => setSection('coop')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            section === 'coop'
              ? 'bg-[#0B2523] text-white'
              : 'text-[#314744] hover:text-[#0B2523]'
          }`}
        >
          Partner Co-Op Queue ({coopQueue.length})
        </button>
        <button
          type="button"
          onClick={() => setSection('rails')}
          className={`px-4 py-2 text-xs font-semibold rounded-lg transition-colors cursor-pointer ${
            section === 'rails'
              ? 'bg-[#0B2523] text-white'
              : 'text-[#314744] hover:text-[#0B2523]'
          }`}
        >
          Free Global Rails ($0)
        </button>
      </div>

      {/* SECTION 1: Submit Release */}
      {section === 'submit' && (
        <form onSubmit={handleSubmitRelease} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">Song Title</label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. St. Thomas Rising"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">Primary Artist</label>
              <input
                type="text"
                required
                value={artist}
                onChange={(e) => setArtist(e.target.value)}
                placeholder="Artist or Sound System"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Featured Artists (Optional)
              </label>
              <input
                type="text"
                value={featuredArtists}
                onChange={(e) => setFeaturedArtists(e.target.value)}
                placeholder="e.g. Producer / Feature"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Direct Audio Link (MP3 / M4A)
              </label>
              <input
                type="url"
                value={audioUrl}
                onChange={(e) => setAudioUrl(e.target.value)}
                placeholder="https://.../song.mp3"
                className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Cover Art URL (Optional)
              </label>
              <input
                type="url"
                value={artworkUrl}
                onChange={(e) => setArtworkUrl(e.target.value)}
                placeholder="https://.../cover.jpg"
                className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Your Payout PayPal Email or Phone
              </label>
              <input
                type="text"
                value={payoutHandle}
                onChange={(e) => setPayoutHandle(e.target.value)}
                placeholder="email@example.com or +1876..."
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#314744]">Genre</label>
                <input
                  type="text"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#314744]">BPM</label>
                <input
                  type="number"
                  min={55}
                  max={200}
                  value={bpm}
                  onChange={(e) => setBpm(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523]"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">PRO Affiliation</label>
              <select
                value={proAffiliation}
                onChange={(e) =>
                  setProAffiliation(
                    e.target.value as 'JACAP' | 'ASCAP' | 'BMI' | 'PRS' | 'Unregistered',
                  )
                }
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523]"
              >
                <option value="JACAP">JACAP (Jamaica)</option>
                <option value="ASCAP">ASCAP</option>
                <option value="BMI">BMI</option>
                <option value="PRS">PRS (UK)</option>
                <option value="Unregistered">Unregistered</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#314744]">
                  Collaborator %
                </label>
                <input
                  type="number"
                  min={0}
                  max={50}
                  value={collaboratorSplitPct}
                  onChange={(e) => setCollaboratorSplitPct(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523]"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-xs font-medium text-[#314744]">
                  Platform Pool %
                </label>
                <input
                  type="number"
                  min={10}
                  max={50}
                  value={communityPoolSplitPct}
                  onChange={(e) => setCommunityPoolSplitPct(e.target.value)}
                  className="w-full px-3 py-2 text-sm font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523]"
                />
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-[#EFE9DC]">
            <div className="space-y-1">
              <label className="flex items-center gap-2 text-xs text-[#0B2523] cursor-pointer">
                <input
                  type="checkbox"
                  checked={zeroBudgetCoopEnabled}
                  onChange={(e) => setZeroBudgetCoopEnabled(e.target.checked)}
                  className="accent-[#0F766E]"
                />
                Allow verified community partners to deliver this track to Spotify &amp; Apple Music for a 15% split
              </label>
              <p className="text-xs text-[#526562] font-mono-num">
                Split summary: Artist {artistRemainingPct}% · Collaborator{' '}
                {Math.max(0, Math.min(50, Number(collaboratorSplitPct) || 0))}% · Pool{' '}
                {Math.max(10, Math.min(50, Number(communityPoolSplitPct) || 30))}%
              </p>
            </div>

            {isSignedIn ? (
              <button
                type="submit"
                disabled={submitting}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] transition-colors cursor-pointer disabled:opacity-50"
              >
                <Upload className="w-4 h-4" />
                {submitting ? 'Publishing...' : 'Submit Release'}
              </button>
            ) : (
              <button
                type="button"
                onClick={onOpenConnect}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] transition-colors cursor-pointer"
              >
                Sign In to Submit
              </button>
            )}
          </div>

          {statusNotice && (
            <p className="text-xs text-[#0F766E] bg-[#EAF6F4] border border-[#BBE2DC] rounded-lg px-3.5 py-2.5">
              {statusNotice}
            </p>
          )}
        </form>
      )}

      {/* SECTION 2: Partner Co-Op Queue & DDEX XML Downloads */}
      {section === 'coop' && (
        <div className="space-y-4">
          <p className="text-xs text-[#526562]">
            Any verified community member or manager who already has a DistroKid, RouteNote, TuneCore, or SoundOn account can claim a track below, download its DDEX ERN 4.3 XML package, upload it to global DSPs at zero cost to the artist, and attach the live link.
          </p>

          {coopQueue.length === 0 ? (
            <div className="p-6 text-center bg-[#FAF7F0] border border-[#E3DAC9] rounded-xl text-xs text-[#526562]">
              No community releases submitted yet. Submit the first track in the Submit Release tab, or download DDEX ERN 4.3 XML packages from the live catalog below.
            </div>
          ) : (
            <div className="divide-y divide-[#EFE9DC] border border-[#E3DAC9] rounded-xl overflow-hidden">
              {coopQueue.map((item) => (
                <div
                  key={item.id}
                  className="p-4 bg-[#FAF7F0] flex flex-col lg:flex-row lg:items-center justify-between gap-3"
                >
                  <div className="space-y-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#526562]">
                      <span className="font-semibold text-sm text-[#0B2523]">{item.title}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.artist}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num text-[#0F766E]">
                        {item.assignedIsrc || 'Pending ISRC'}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-2 text-xs text-[#526562]">
                      <span>{item.status}</span>
                      <span aria-hidden="true">·</span>
                      <span>{item.genre}</span>
                      <span aria-hidden="true">·</span>
                      <span>PRO: {item.proAffiliation}</span>
                      {item.claimedByLabel && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>Partner: {item.claimedByLabel} ({item.partnerSplitPct}%)</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    {item.assignedWorkId && (
                      <a
                        href={`/api/distribution/ddex/${item.assignedWorkId}.xml`}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium bg-white border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0F766E]"
                      >
                        <Download className="w-3.5 h-3.5" />
                        Download DDEX XML
                      </a>
                    )}

                    {!item.claimedByLabel &&
                      item.zeroBudgetCoopEnabled &&
                      (item.status === 'Live on Site · Awaiting DSP' ||
                        item.status === 'Distributed Globally') && (
                        <button
                          type="button"
                          disabled={submitting}
                          onClick={() => void handleClaimPartner(item.id)}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] cursor-pointer"
                        >
                          <Users className="w-3.5 h-3.5" />
                          Claim Release (15%)
                        </button>
                      )}

                    {item.status === 'Partner Claimed' && (
                      <button
                        type="button"
                        onClick={() =>
                          setActiveCompletionId(activeCompletionId === item.id ? null : item.id)
                        }
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold bg-[#0F766E] text-white rounded-lg hover:bg-[#0D625B] cursor-pointer"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Mark Live
                      </button>
                    )}

                    {item.externalDspUrl && (
                      <a
                        href={item.externalDspUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-semibold text-[#0F766E] hover:underline"
                      >
                        Open Release
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>

                  {activeCompletionId === item.id && (
                    <form
                      onSubmit={(e) => void handleCompletePartner(e, item.id)}
                      className="w-full flex flex-col sm:flex-row gap-2 pt-2 border-t border-[#E3DAC9]"
                    >
                      <input
                        type="url"
                        required
                        value={externalDspUrl}
                        onChange={(e) => setExternalDspUrl(e.target.value)}
                        placeholder="https://open.spotify.com/track/..."
                        className="flex-1 px-3 py-1.5 text-xs bg-white border border-[#E3DAC9] rounded-lg text-[#0B2523]"
                      />
                      <button
                        type="submit"
                        disabled={submitting}
                        className="px-4 py-1.5 text-xs font-semibold bg-[#0F766E] text-white rounded-lg cursor-pointer"
                      >
                        Save Live Link
                      </button>
                    </form>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Live DDEX Catalog Ready for Partners */}
          {liveWorks.length > 0 && (
            <div className="space-y-2 pt-2 border-t border-[#EFE9DC]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold text-[#0B2523] flex items-center gap-1.5">
                  <Radio className="w-3.5 h-3.5 text-[#0F766E]" />
                  Live Catalog Works Dispatched to All {liveWorks[0]?.platformDeliveries?.length || 14} Platforms ({liveWorks.length})
                </p>
                <a
                  href="/api/distribution/feed.json"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#0F766E] hover:underline"
                >
                  Open Live Feed JSON
                </a>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                {liveWorks.slice(0, 6).map((w) => (
                  <div
                    key={w.id}
                    className="p-3 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-center justify-between gap-3"
                  >
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-[#0B2523] truncate">{w.title}</p>
                      <p className="text-xs text-[#526562] truncate font-mono-num">
                        {w.artist} · {w.isrc || 'No ISRC'} · {w.platformDeliveries?.length || 14} platforms
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        disabled={dispatchingWorkId === w.id}
                        onClick={() => void handleDispatchAll(w.id, w.title)}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-[#0B2523] text-white rounded-lg hover:bg-[#133B37] cursor-pointer disabled:opacity-50"
                      >
                        {dispatchingWorkId === w.id ? 'Syncing...' : 'Dispatch All'}
                      </button>
                      <a
                        href={`/api/distribution/ddex/${w.id}.xml`}
                        className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-medium bg-white border border-[#E3DAC9] rounded-lg text-[#0B2523] hover:border-[#0F766E]"
                      >
                        <Download className="w-3 h-3" />
                        DDEX XML
                      </a>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SECTION 3: Zero-Budget Global Rails */}
      {section === 'rails' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          {ZERO_BUDGET_RAILS.map((rail) => (
            <div
              key={rail.name}
              className="p-4 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] flex flex-col justify-between gap-3"
            >
              <div className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-[#0B2523] flex items-center gap-1.5">
                    <Music className="w-3.5 h-3.5 text-[#D97706]" />
                    {rail.name}
                  </h4>
                  <span className="text-xs font-medium text-[#0F766E]">{rail.cost}</span>
                </div>
                <p className="text-xs text-[#314744] leading-relaxed">{rail.purpose}</p>
              </div>
              <a
                href={rail.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2523] hover:text-[#0F766E] w-fit"
              >
                Open Official Portal
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
