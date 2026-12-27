import { useState, type FormEvent } from 'react';
import {
  Download,
  ExternalLink,
  Flame,
  Link2,
  Maximize2,
  Music2,
  Plus,
  Search,
  Sparkles,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { UniversalShareBar } from './UniversalShareBar';

interface TroyBrownSwagdadBlowupProps {
  onToast: (msg: string, type?: 'success' | 'info' | 'error') => void;
  onTriggerGlobalBlast?: () => void;
  onTrackAnalytics?: (targetId: string, label: string, val?: number) => void;
}

interface SpotlightPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  badge: string;
  filename: string;
}

interface PinnedLink {
  id: string;
  label: string;
  url: string;
  addedAt: string;
}

const STORAGE_KEY = 'bezzlepulse_troy_brown_swagdad_links_v1';

const TROY_BROWN_PHOTOS: SpotlightPhoto[] = [
  {
    id: 'troy-photo-portrait',
    src: '/assets/aistudio/IMG-20261227-WA0001_5e285e94.jpg',
    title: 'Troy Brown "Swagdad" — Official Portrait',
    caption: 'Close-up spotlight portrait uploaded for the global Swagdad TikTok dance blow-up.',
    badge: 'FEATURED PORTRAIT',
    filename: 'Troy-Brown-Swagdad-Portrait.jpg',
  },
  {
    id: 'troy-photo-outdoor',
    src: '/assets/aistudio/IMG-20261227-WA0002_dbb09b71.jpg',
    title: 'Troy Brown "Swagdad" — Island River Vibes',
    caption: 'On location in the lush tropical forest — real yard energy, ready for the dance floor.',
    badge: 'ISLAND LIFESTYLE',
    filename: 'Troy-Brown-Swagdad-Island-Vibes.jpg',
  },
];

const DIRECT_SEARCH_LINKS = [
  {
    id: 'tiktok-troy-swagdad',
    label: 'Search TikTok: Troy Brown Swagdad',
    platform: 'TikTok',
    url: 'https://www.tiktok.com/search?q=Troy%20Brown%20Swagdad',
    accent: 'from-pink-500 to-cyan-400',
  },
  {
    id: 'tiktok-swagdad-dancing',
    label: 'TikTok Videos: Swagdad Dancing',
    platform: 'TikTok Videos',
    url: 'https://www.tiktok.com/search/video?q=Swagdad%20dancing',
    accent: 'from-cyan-400 to-emerald-400',
  },
  {
    id: 'tiktok-troy-brown-dance',
    label: 'TikTok Videos: Troy Brown Dance',
    platform: 'TikTok',
    url: 'https://www.tiktok.com/search/video?q=Troy%20Brown%20dancing',
    accent: 'from-amber-400 to-pink-500',
  },
  {
    id: 'youtube-swagdad',
    label: 'Search YouTube: Troy Brown Swagdad',
    platform: 'YouTube',
    url: 'https://www.youtube.com/results?search_query=Troy+Brown+Swagdad+dancing',
    accent: 'from-red-500 to-amber-400',
  },
  {
    id: 'instagram-swagdad',
    label: 'Instagram Hashtag: #swagdad',
    platform: 'Instagram',
    url: 'https://www.instagram.com/explore/tags/swagdad/',
    accent: 'from-fuchsia-500 to-orange-400',
  },
  {
    id: 'facebook-troy-swagdad',
    label: 'Search Facebook: Troy Brown Swagdad',
    platform: 'Facebook',
    url: 'https://www.facebook.com/search/videos/?q=Troy%20Brown%20Swagdad',
    accent: 'from-blue-500 to-cyan-400',
  },
];

function loadPinnedLinks(): PinnedLink[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as PinnedLink[]) : [];
  } catch {
    return [];
  }
}

function normalizeSafeHttpsUrl(input: string): string | null {
  const trimmed = input.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') return null;
    return parsed.toString();
  } catch {
    return null;
  }
}

export function TroyBrownSwagdadBlowup({
  onToast,
  onTriggerGlobalBlast,
  onTrackAnalytics,
}: TroyBrownSwagdadBlowupProps) {
  const [lightboxPhoto, setLightboxPhoto] = useState<SpotlightPhoto | null>(null);
  const [pinnedLinks, setPinnedLinks] = useState<PinnedLink[]>(() => loadPinnedLinks());
  const [newLabel, setNewLabel] = useState('');
  const [newUrl, setNewUrl] = useState('');

  const handleDownload = (photo: SpotlightPhoto) => {
    const link = document.createElement('a');
    link.href = photo.src;
    link.download = photo.filename;
    link.rel = 'noopener';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    onToast(`Downloading ${photo.title}`, 'success');
    onTrackAnalytics?.('troy_brown_swagdad_download', photo.title, 1);
  };

  const handlePinLink = (e: FormEvent) => {
    e.preventDefault();
    const safeUrl = normalizeSafeHttpsUrl(newUrl);
    if (!safeUrl) {
      onToast('Paste a valid TikTok, YouTube, Instagram, or Facebook link.', 'error');
      return;
    }
    const label = newLabel.trim() || 'Swagdad Official Dance Video';
    const next: PinnedLink[] = [
      {
        id: `link-${Date.now()}`,
        label,
        url: safeUrl,
        addedAt: new Date().toLocaleDateString(),
      },
      ...pinnedLinks,
    ];
    setPinnedLinks(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    setNewLabel('');
    setNewUrl('');
    onToast(`Pinned "${label}" to Troy Brown "Swagdad" spotlight!`, 'success');
    onTrackAnalytics?.('troy_brown_swagdad_pin_link', label, 1);
  };

  const handleRemoveLink = (id: string) => {
    const next = pinnedLinks.filter((item) => item.id !== id);
    setPinnedLinks(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore storage errors
    }
    onToast('Removed pinned link.', 'info');
  };

  return (
    <section
      id="troy-brown-swagdad-blowup"
      aria-label="Troy Brown Swagdad TikTok Dance Blow-Up"
      className="relative overflow-hidden rounded-3xl border-2 border-amber-400/50 bg-gradient-to-br from-[#071f1b] via-[#0c2d27] to-[#1a0f21] text-white shadow-[0_18px_60px_rgba(0,0,0,0.45)] p-4 sm:p-6 lg:p-8"
    >
      <div className="relative z-10 space-y-6">
        {/* Header Banner */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-gradient-to-r from-pink-500 to-amber-400 text-[#04140e] text-[11px] font-black uppercase tracking-wider">
                <Flame className="w-3.5 h-3.5 shrink-0" />
                <span>Worldwide Blow-Up Spotlight</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-cyan-400/20 text-cyan-200 border border-cyan-400/40 text-[11px] font-black uppercase tracking-wider">
                <Music2 className="w-3.5 h-3.5 shrink-0" />
                <span>TikTok Dancer · &ldquo;Swagdad&rdquo;</span>
              </span>
            </div>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-black tracking-tight text-white">
              Troy Brown{' '}
              <span className="bg-gradient-to-r from-amber-300 via-pink-400 to-cyan-300 bg-clip-text text-transparent">
                &ldquo;Swagdad&rdquo;
              </span>
            </h2>
            <p className="text-sm sm:text-base text-emerald-100/85 leading-relaxed">
              Spotted and blowing up worldwide on BezzlePulse — tap below to pull up{' '}
              <strong>Troy Brown &ldquo;Swagdad&rdquo;</strong> dancing clips across TikTok,
              YouTube, Instagram, and Facebook, view his HD photos, or pin his exact TikTok video
              link straight onto this card.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            {onTriggerGlobalBlast && (
              <button
                type="button"
                onClick={onTriggerGlobalBlast}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-pink-500 to-cyan-400 hover:brightness-110 text-[#04140e] text-xs font-black uppercase tracking-wider shadow-lg cursor-pointer"
              >
                <Zap className="w-4 h-4 shrink-0" />
                <span>Blast Worldwide</span>
              </button>
            )}
            <a
              href="https://www.tiktok.com/search?q=Troy%20Brown%20Swagdad"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                onTrackAnalytics?.('troy_brown_swagdad_tiktok', 'Header TikTok Search', 1)
              }
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-xs font-bold cursor-pointer"
            >
              <Search className="w-4 h-4 shrink-0 text-cyan-300" />
              <span>Find on TikTok</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0 opacity-80" />
            </a>
          </div>
        </div>

        {/* Verified Dual HD Photo Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {TROY_BROWN_PHOTOS.map((photo) => (
            <article
              key={photo.id}
              className="rounded-2xl overflow-hidden bg-black/50 border border-white/15 hover:border-amber-300/60 transition-colors flex flex-col"
            >
              <div className="flex items-center justify-between gap-2 px-3.5 py-2 bg-black/60 border-b border-white/10">
                <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 truncate">
                  {photo.badge}
                </span>
                <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-300 shrink-0">
                  <Sparkles className="w-3 h-3" />
                  <span>HD</span>
                </span>
              </div>

              <div className="relative bg-black aspect-[4/5] max-h-[460px] w-full overflow-hidden group">
                <img
                  src={photo.src}
                  alt={photo.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                />
                <button
                  type="button"
                  onClick={() => setLightboxPhoto(photo)}
                  aria-label={`View ${photo.title} full size`}
                  className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-black/75 hover:bg-black text-white text-xs font-bold border border-white/25 cursor-pointer"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span>Zoom</span>
                </button>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1">
                  <h3 className="text-sm sm:text-base font-black text-white">{photo.title}</h3>
                  <p className="text-xs text-emerald-100/75 leading-relaxed">{photo.caption}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-white/10">
                  <button
                    type="button"
                    onClick={() => setLightboxPhoto(photo)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold cursor-pointer"
                  >
                    <Maximize2 className="w-3.5 h-3.5" />
                    <span>View Full HD</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDownload(photo)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-400 hover:brightness-110 text-[#04140e] text-xs font-black cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>Download Photo</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Direct TikTok & Social Search Hub (Honest Notice — no fabricated handles) */}
        <div className="rounded-2xl bg-black/40 border border-cyan-400/30 p-4 sm:p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="text-base sm:text-lg font-black text-white flex items-center gap-2">
              <Search className="w-4 h-4 text-cyan-300 shrink-0" />
              <span>Find &ldquo;Swagdad&rdquo; Dancing Videos Across Platforms</span>
            </h3>
            <p className="text-xs text-emerald-100/80 leading-relaxed">
              Public web search doesn&apos;t list an exact verified TikTok profile URL for{' '}
              <strong>Troy Brown &ldquo;Swagdad&rdquo;</strong> yet (many TikTok accounts aren&apos;t
              indexed externally). Use the one-tap searches below to open his exact videos directly,
              then paste the link underneath to pin it permanently on this device.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
            {DIRECT_SEARCH_LINKS.map((item) => (
              <a
                key={item.id}
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => onTrackAnalytics?.('troy_brown_swagdad_search', item.label, 1)}
                className="flex items-center justify-between gap-2 px-3.5 py-2.5 rounded-xl bg-white/5 hover:bg-white/12 border border-white/15 hover:border-cyan-300/50 transition-colors"
              >
                <div className="min-w-0">
                  <span
                    className={`block text-[10px] font-black uppercase tracking-wider bg-gradient-to-r ${item.accent} bg-clip-text text-transparent`}
                  >
                    {item.platform}
                  </span>
                  <span className="block text-xs font-bold text-white truncate">{item.label}</span>
                </div>
                <ExternalLink className="w-3.5 h-3.5 text-white/70 shrink-0" />
              </a>
            ))}
          </div>
        </div>

        {/* Pin Official TikTok / Dance Video Link Box */}
        <div className="rounded-2xl bg-[#04140e]/80 border border-amber-400/35 p-4 sm:p-5 space-y-4">
          <div className="space-y-1">
            <h3 className="text-sm sm:text-base font-black text-amber-300 flex items-center gap-2">
              <Link2 className="w-4 h-4 shrink-0" />
              <span>Pin Official TikTok Profile or Dancing Video Link</span>
            </h3>
            <p className="text-xs text-emerald-100/75">
              Drop Troy Brown &ldquo;Swagdad&rdquo;&apos;s exact TikTok handle URL or dancing video
              link below to keep it pinned right inside his spotlight.
            </p>
          </div>

          <form onSubmit={handlePinLink} className="grid grid-cols-1 md:grid-cols-12 gap-2.5">
            <input
              type="text"
              value={newLabel}
              onChange={(e) => setNewLabel(e.target.value)}
              placeholder="Title (e.g. Swagdad TikTok Dance #1)"
              className="md:col-span-4 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400"
            />
            <input
              type="text"
              value={newUrl}
              onChange={(e) => setNewUrl(e.target.value)}
              placeholder="Paste TikTok / YouTube / IG link..."
              className="md:col-span-6 px-3.5 py-2.5 rounded-xl bg-black/50 border border-white/20 text-xs sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-amber-400"
            />
            <button
              type="submit"
              className="md:col-span-2 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-amber-400 hover:brightness-110 text-[#04140e] text-xs font-black cursor-pointer"
            >
              <Plus className="w-4 h-4 shrink-0" />
              <span>Pin Link</span>
            </button>
          </form>

          {pinnedLinks.length > 0 && (
            <ul className="space-y-2 pt-1">
              {pinnedLinks.map((item) => (
                <li
                  key={item.id}
                  className="flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl bg-white/5 border border-emerald-400/30"
                >
                  <div className="min-w-0">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs sm:text-sm font-bold text-emerald-300 hover:text-amber-300 flex items-center gap-1.5 truncate"
                    >
                      <span className="truncate">{item.label}</span>
                      <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                    </a>
                    <span className="block text-[10px] text-white/50 truncate">
                      {item.url} · Saved {item.addedAt}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleRemoveLink(item.id)}
                    aria-label={`Remove ${item.label}`}
                    className="p-2 rounded-lg text-white/60 hover:text-red-300 hover:bg-red-500/15 cursor-pointer shrink-0"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Share Bar */}
        <UniversalShareBar
          variant="dark"
          targetId="troy-brown-swagdad-blowup"
          showPulseLogoBtn
          title='Troy Brown "Swagdad" — Worldwide TikTok Dance Blow-Up on BezzlePulse'
          text='Big up Troy Brown "Swagdad"! Check out his HD photos, search his TikTok dance clips across every platform, and blast his spotlight worldwide on BezzlePulse.'
          onToast={(msg) => onToast(msg, 'success')}
        />
      </div>

      {/* Full HD Lightbox */}
      {lightboxPhoto && (
        <div
          className="fixed inset-0 z-50 bg-black/95 flex flex-col items-center justify-center p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          onClick={() => setLightboxPhoto(null)}
        >
          <button
            type="button"
            onClick={() => setLightboxPhoto(null)}
            aria-label="Close fullscreen preview"
            className="absolute top-4 right-4 p-2.5 rounded-full bg-white/15 hover:bg-white/25 text-white cursor-pointer"
          >
            <X className="w-6 h-6" />
          </button>

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl flex flex-col items-center gap-4"
          >
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="max-h-[78vh] w-auto max-w-full object-contain rounded-2xl border border-amber-400/40 shadow-2xl"
            />
            <div className="flex flex-wrap items-center justify-center gap-3 bg-[#0a231f] px-4 py-2.5 rounded-2xl border border-white/15">
              <span className="text-xs sm:text-sm font-black text-white">
                {lightboxPhoto.title}
              </span>
              <button
                type="button"
                onClick={() => handleDownload(lightboxPhoto)}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-amber-400 hover:brightness-110 text-[#04140e] text-xs font-black cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download HD Photo</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
