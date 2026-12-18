import { useRef, useState } from 'react';
import { Film, Link2, Plus, Upload, X } from 'lucide-react';
import type { FeedCategory, LiveScene } from '../types';
import {
  extractVideoMetadataAndPoster,
  saveMp4Feed,
  type StoredMp4Feed,
} from '../utils/mediaStorage';

interface Mp4FeedUploaderProps {
  onPublishVideoFeed: (scene: LiveScene) => void;
  onClose?: () => void;
}

export function Mp4FeedUploader({
  onPublishVideoFeed,
  onClose,
}: Mp4FeedUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [remoteUrl, setRemoteUrl] = useState('');
  const [title, setTitle] = useState('');
  const [location, setLocation] = useState('Negril, Jamaica');
  const [country, setCountry] = useState('Jamaica');
  const [category, setCategory] = useState<FeedCategory>('party');
  const [hostLineup, setHostLineup] = useState('BezzlePulse Creator Cam');
  const [summary, setSummary] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFilePicked = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setError(null);

    const isVideo =
      file.type.startsWith('video/') ||
      /\.(mp4|m4v|mov|webm)$/i.test(file.name);
    if (!isVideo) {
      setError('Please choose an MP4, MOV, or WebM video file.');
      return;
    }

    if (previewUrl && previewUrl.startsWith('blob:')) {
      URL.revokeObjectURL(previewUrl);
    }
    const objUrl = URL.createObjectURL(file);
    setSelectedFile(file);
    setPreviewUrl(objUrl);
    setRemoteUrl('');

    if (!title.trim()) {
      const cleanName = file.name
        .replace(/\.[^/.]+$/, '')
        .replace(/[_-]+/g, ' ')
        .trim();
      setTitle(cleanName || 'Jamaica Live MP4 Feed');
    }
    e.target.value = '';
  };

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const cleanRemote = remoteUrl.trim();
    if (!selectedFile && !cleanRemote) {
      setError('Choose an MP4 file from your device or paste a direct MP4 URL.');
      return;
    }
    if (!title.trim()) {
      setError('Enter a title for this MP4 feed.');
      return;
    }

    setBusy(true);
    try {
      const feedId = `mp4-feed-${Date.now()}`;
      const meta = await extractVideoMetadataAndPoster(
        selectedFile || cleanRemote,
      );
      const playbackUrl = selectedFile
        ? URL.createObjectURL(selectedFile)
        : cleanRemote;

      const stored: StoredMp4Feed = {
        id: feedId,
        title: title.trim(),
        location: location.trim() || 'Jamaica',
        country: country.trim() || 'Jamaica',
        category,
        hostLineup: hostLineup.trim() || 'BezzlePulse Creator Feed',
        summary:
          summary.trim() ||
          `Uploaded MP4 live video feed from ${location.trim() || 'Jamaica'}.`,
        fileName: selectedFile?.name || 'stream.mp4',
        mimeType: selectedFile?.type || 'video/mp4',
        sizeBytes: selectedFile?.size || 0,
        durationSec: meta.durationSec,
        posterDataUrl: meta.posterDataUrl,
        remoteVideoUrl: cleanRemote || undefined,
        videoBlob: selectedFile || undefined,
        createdAtIso: new Date().toISOString(),
      };

      await saveMp4Feed(stored);

      const newScene: LiveScene = {
        id: feedId,
        title: stored.title,
        location: stored.location,
        country: stored.country,
        category: stored.category,
        environment: stored.category === 'vacation' ? 'rural' : 'urban',
        eventDateIso: new Date().toISOString(),
        scheduleSummary: 'Creator MP4 Feed · Live Streaming',
        hostLineup: stored.hostLineup,
        capacityLabel:
          meta.durationSec > 0
            ? `MP4 HD · ${meta.durationSec}s Loop`
            : 'MP4 HD · Live Feed',
        timezone: 'America/Jamaica',
        coordinates: '18.1096° N, 77.2975° W',
        weatherLabel: 'Crystal Clear',
        temperatureC: 29,
        windKmh: 12,
        cameraSpec: 'MP4 Upload · HD',
        imageUrl:
          meta.posterDataUrl ||
          '/src/assets/images/jamaica_overhead_beach_attraction_1797516418996.jpg',
        videoUrl: playbackUrl,
        isUserUpload: true,
        liveStatus: 'Uploaded MP4 Active',
        lastUpdatedIso: new Date().toISOString(),
        summary: stored.summary,
        soundProfile: 'negril_surf',
        atmosphereEffect: 'sun_motes',
        initialWatchers: 128,
        hotspots: [
          {
            id: `${feedId}-spot-1`,
            label: 'Main MP4 Stage View',
            personOrSubject: stored.hostLineup,
            story: stored.summary,
            ambientCue: 'Live uploaded MP4 audio & tropical ambience',
            xPercent: 50,
            yPercent: 54,
            rewardXp: 50,
            rewardUsd: 0.25,
          },
        ],
      };

      onPublishVideoFeed(newScene);
      setSelectedFile(null);
      if (previewUrl && previewUrl.startsWith('blob:')) {
        URL.revokeObjectURL(previewUrl);
      }
      setPreviewUrl('');
      setRemoteUrl('');
      setTitle('');
      setSummary('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to save MP4 feed. Try a smaller MP4 or direct MP4 URL.',
      );
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="panel-watermark bg-white border border-[#0F766E]/35 rounded-2xl p-5 sm:p-6 shadow-[0_8px_28px_-10px_rgba(11,37,35,0.12)] space-y-5">
      <div className="flex items-start justify-between gap-4 border-b border-[#EFE9DC] pb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#0F766E] text-white flex items-center justify-center shrink-0">
            <Film className="w-5 h-5" />
          </div>
          <div>
            <h3 className="font-display text-xl font-semibold text-[#0B2523]">
              MP4 Video Feed Uploader
            </h3>
            <p className="text-xs text-[#526562]">
              Upload an MP4 from your phone or computer (or paste an MP4 URL) to publish straight into Live Feeds and earn +100 XP & +$0.50 USDC.
            </p>
          </div>
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close MP4 uploader"
            className="p-1.5 rounded-lg text-[#526562] hover:text-[#0B2523] hover:bg-[#FAF7F0] cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        )}
      </div>

      <form onSubmit={handlePublish} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: MP4 Picker & Preview */}
        <div className="lg:col-span-5 space-y-3">
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,.mp4,video/quicktime,video/webm"
            onChange={handleFilePicked}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="w-full py-5 px-4 rounded-xl border-2 border-dashed border-[#0F766E]/45 bg-[#FAF7F0] hover:bg-[#EAF6F4]/60 text-center space-y-1.5 transition-colors cursor-pointer"
          >
            <Upload className="w-6 h-6 text-[#0F766E] mx-auto" />
            <p className="text-sm font-semibold text-[#0B2523]">
              {selectedFile ? selectedFile.name : 'Choose MP4 Video File'}
            </p>
            <p className="text-xs text-[#526562] font-mono-num">
              {selectedFile
                ? `${(selectedFile.size / (1024 * 1024)).toFixed(2)} MB ready`
                : 'Supports .mp4, .mov, .webm · Saved locally for playback'}
            </p>
          </button>

          {(previewUrl || remoteUrl.trim()) && (
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-[#071A18] border border-[#E3DAC9]">
              <video
                src={previewUrl || remoteUrl.trim()}
                controls
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="flex items-center gap-1.5 text-xs font-medium text-[#314744]">
              <Link2 className="w-3.5 h-3.5 text-[#0F766E]" />
              Or Direct MP4 Stream URL
            </label>
            <input
              type="url"
              value={remoteUrl}
              onChange={(e) => {
                setRemoteUrl(e.target.value);
                if (e.target.value.trim()) setSelectedFile(null);
              }}
              placeholder="https://.../clip.mp4"
              className="w-full px-3 py-2 text-xs font-mono-num bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
            />
          </div>
        </div>

        {/* Right: Feed Details */}
        <div className="lg:col-span-7 space-y-3.5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-medium text-[#314744]">
                Feed Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Negril Sunset Sound System MP4 Live"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Location / Parish
              </label>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="Negril, Kingston, Montego Bay..."
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Feed Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as FeedCategory)}
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              >
                <option value="party">Party Feed</option>
                <option value="event">Event Feed</option>
                <option value="vacation">Island Vacation</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Country / Hub
              </label>
              <input
                type="text"
                value={country}
                onChange={(e) => setCountry(e.target.value)}
                placeholder="Jamaica"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1">
              <label className="block text-xs font-medium text-[#314744]">
                Host / Artist Lineup
              </label>
              <input
                type="text"
                value={hostLineup}
                onChange={(e) => setHostLineup(e.target.value)}
                placeholder="Bishmeezy · Money Pallet · Local Host"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="block text-xs font-medium text-[#314744]">
                Description
              </label>
              <textarea
                rows={2}
                value={summary}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="What is happening in this MP4 video feed?"
                className="w-full px-3 py-2 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
              />
            </div>
          </div>

          {error && (
            <p className="text-xs text-[#B91C1C] bg-[#FEF2F2] border border-[#FECACA] rounded-lg px-3 py-2">
              {error}
            </p>
          )}

          <div className="flex items-center justify-end gap-3 pt-1">
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold bg-[#0B2523] text-white rounded-xl hover:bg-[#0F766E] disabled:opacity-60 transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              {busy ? 'Publishing MP4...' : 'Publish MP4 to Live Feeds'}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
