import { useMemo, useState } from 'react';
import {
  Award,
  Clock,
  MessageCircle,
  Newspaper,
  PhoneCall,
  Send,
  Share2,
  ShieldCheck,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';

interface BezzlePulseCommunityBulletinHubProps {
  onToast: (msg: string) => void;
  onTriggerGlobalBlast: () => void;
  onOpenChatCall: () => void;
}

interface BulletinItem {
  id: string;
  title: string;
  category: string;
  location?: string;
  body: string;
  author: string;
  dateStr: string;
  approved: boolean;
}

const DEFAULT_BULLETINS: BulletinItem[] = [
  {
    id: 'b-1',
    title: 'BezzlePulse Holiday Season Kickoff & Live Radio Rotation',
    category: 'Event',
    body: 'Tune in 24/7 on OG Radio for Dancehall, Reggae & Gospel blocks. Real streaming links inside the app.',
    author: 'Bezzle Bezzle Ent.',
    dateStr: 'Dec 24, 2026',
    approved: true,
  },
  {
    id: 'b-2',
    title: 'Owna Gun Riddim 10-Artist Talent Search Live',
    category: 'Music',
    body: 'DJ Fresh Air and Bezzle Bezzle Ent. are opening 10 artist audition spots. Submit your demo inside the app.',
    author: 'DJ Fresh Air',
    dateStr: 'Dec 23, 2026',
    approved: true,
  },
];

const STORAGE_KEY_BULLETINS = 'bezzlepulse_bulletins_v1';
const STORAGE_KEY_OWNER_WA = 'bezzlepulse_owner_whatsapp';

function sanitizeWaDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

function buildWhatsAppHref(numberDigits: string, text: string): string {
  const encoded = encodeURIComponent(text);
  return numberDigits
    ? `https://wa.me/${numberDigits}?text=${encoded}`
    : `https://wa.me/?text=${encoded}`;
}

export function BezzlePulseCommunityBulletinHub({
  onToast,
  onTriggerGlobalBlast,
  onOpenChatCall,
}: BezzlePulseCommunityBulletinHubProps) {
  const [bulletins, setBulletins] = useState<BulletinItem[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY_BULLETINS);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_BULLETINS;
  });

  const [ownerWaInput, setOwnerWaInput] = useState<string>(() => {
    try {
      return sanitizeWaDigits(localStorage.getItem(STORAGE_KEY_OWNER_WA) || '');
    } catch {
      return '';
    }
  });

  const ownerWaDigits = useMemo(() => sanitizeWaDigits(ownerWaInput), [ownerWaInput]);

  const [bTitle, setBTitle] = useState('');
  const [bCat, setBCat] = useState('Community');
  const [bBody, setBBody] = useState('');
  const [bAuthor, setBAuthor] = useState('');
  const [bLocation, setBLocation] = useState('');
  const [pendingWaMessage, setPendingWaMessage] = useState<string | null>(null);
  const [pendingWaTitle, setPendingWaTitle] = useState<string>('');

  const approvedBulletins = useMemo(
    () => bulletins.filter((item) => item.approved),
    [bulletins],
  );
  const pendingBulletins = useMemo(
    () => bulletins.filter((item) => !item.approved),
    [bulletins],
  );

  const persistBulletins = (nextList: BulletinItem[]) => {
    setBulletins(nextList);
    try {
      localStorage.setItem(STORAGE_KEY_BULLETINS, JSON.stringify(nextList));
    } catch {
      // ignore storage errors
    }
  };

  const handleSaveOwnerWa = () => {
    const clean = sanitizeWaDigits(ownerWaInput);
    setOwnerWaInput(clean);
    try {
      if (clean) {
        localStorage.setItem(STORAGE_KEY_OWNER_WA, clean);
      } else {
        localStorage.removeItem(STORAGE_KEY_OWNER_WA);
      }
    } catch {
      // ignore storage errors
    }
    onToast(
      clean
        ? 'WhatsApp recipient saved on this device.'
        : 'Cleared WhatsApp recipient; links will let you pick a contact.',
    );
  };

  const handleSubmitBulletin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanTitle = bTitle.trim();
    const cleanBody = bBody.trim();
    const cleanAuthor = bAuthor.trim() || 'Community Member';
    const cleanLocation = bLocation.trim();
    if (!cleanTitle || !cleanBody) {
      onToast('Title and bulletin details are required.');
      return;
    }

    const newBulletin: BulletinItem = {
      id: `bulletin-${Date.now()}`,
      title: cleanTitle,
      category: bCat,
      location: cleanLocation || undefined,
      body: cleanBody,
      author: cleanAuthor,
      dateStr: new Date().toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      }),
      approved: false,
    };

    persistBulletins([newBulletin, ...bulletins]);

    const waText = [
      'BEZZLEPULSE BULLETIN FOR APPROVAL',
      `Category: ${bCat}`,
      `Title: ${cleanTitle}`,
      `Location: ${cleanLocation || 'General'}`,
      `Bulletin: ${cleanBody}`,
      `Posted by: ${cleanAuthor}`,
    ].join('\n');

    setPendingWaMessage(waText);
    setPendingWaTitle(cleanTitle);

    setBTitle('');
    setBBody('');
    setBAuthor('');
    setBLocation('');
    onToast('Saved to Pending Approval queue. Use the WhatsApp link below to send it to the owner.');
  };

  const handleRemovePending = (id: string) => {
    persistBulletins(bulletins.filter((item) => item.id !== id));
    onToast('Removed pending submission from this device.');
  };

  const joinHref = buildWhatsAppHref(
    ownerWaDigits,
    'Hello BezzlePulse, I want to join the community',
  );
  const shoutoutHref = buildWhatsAppHref(
    ownerWaDigits,
    'Hello BezzlePulse, I want a shoutout / promotion',
  );
  const pendingApprovalHref = pendingWaMessage
    ? buildWhatsAppHref(ownerWaDigits, pendingWaMessage)
    : '';

  return (
    <div id="bezzlepulse-community-bulletin" className="space-y-8 scroll-mt-24">
      {/* SECTION 1: Community & WhatsApp Action Hub */}
      <section className="panel-watermark modern-shell relative rounded-3xl border border-[#ff2d55]/50 bg-[#070707] text-white p-6 sm:p-8 space-y-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-white/10 pb-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-[#ff2d55] font-bold uppercase tracking-wider">
              <Users className="w-4 h-4 text-[#ff2d55]" />
              <span>BezzlePulse Community &amp; Bulletin</span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-black text-white">
              Join, Chat &amp; Connect Live
            </h2>
            <p className="text-xs sm:text-sm text-white/75 max-w-2xl">
              Live culture, music, radio, TV and community. Real interfaces only — WhatsApp links open directly without fake placeholders, and bulletins never auto-publish.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={joinHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#ff2d55] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-white text-white text-xs sm:text-sm font-black transition-all shadow-md"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Join on WhatsApp</span>
            </a>
            <a
              href={shoutoutHref}
              target="_blank"
              rel="noopener noreferrer"
              tabIndex={0}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-black hover:bg-neutral-200 focus:outline-none focus:ring-2 focus:ring-[#ff2d55] text-xs sm:text-sm font-black transition-all shadow-md"
            >
              <Sparkles className="w-4 h-4 text-[#ff2d55]" />
              <span>Shoutout / Promotion</span>
            </a>
            <button
              type="button"
              onClick={onOpenChatCall}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111] border border-white/25 hover:border-[#ff2d55] focus:outline-none focus:ring-2 focus:ring-[#ff2d55] text-white text-xs sm:text-sm font-black transition-all cursor-pointer"
            >
              <PhoneCall className="w-4 h-4 text-[#f5c542]" />
              <span>In-App Chat &amp; Call</span>
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#f5c542] text-black hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-white text-xs sm:text-sm font-black transition-all cursor-pointer shadow-md"
            >
              <Share2 className="w-4 h-4" />
              <span>Blast</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-[#111] border border-white/10 rounded-2xl p-4 space-y-2">
            <MessageCircle className="w-6 h-6 text-[#ff2d55]" />
            <h3 className="font-display text-sm font-bold text-white">Direct WhatsApp Line</h3>
            <p className="text-xs text-white/70">
              Open WhatsApp with a pre-filled message for community invites, shoutouts, or promotions.
            </p>
          </div>

          <div className="bg-[#111] border border-white/10 rounded-2xl p-4 space-y-2">
            <Award className="w-6 h-6 text-[#f5c542]" />
            <h3 className="font-display text-sm font-bold text-white">Shoutouts &amp; Promos</h3>
            <p className="text-xs text-white/70">
              Request promotion for your event, single, or business on BezzlePulse radio and TV.
            </p>
          </div>

          <div className="bg-[#111] border border-white/10 rounded-2xl p-4 space-y-2">
            <ShieldCheck className="w-6 h-6 text-emerald-400" />
            <h3 className="font-display text-sm font-bold text-white">Approval Required</h3>
            <p className="text-xs text-white/70">
              Submitted bulletins stay in your pending queue and are never auto-published without owner approval.
            </p>
          </div>
        </div>

        {/* Optional Owner WhatsApp Configuration (no hardcoded fake number) */}
        <div className="bg-[#111] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-end gap-3">
          <div className="flex-1 space-y-1">
            <label
              htmlFor="owner-wa-number"
              className="block text-xs font-bold text-white/90"
            >
              Owner WhatsApp Number (optional, country code + digits only)
            </label>
            <input
              id="owner-wa-number"
              type="tel"
              inputMode="numeric"
              value={ownerWaInput}
              onChange={(e) => setOwnerWaInput(e.target.value)}
              placeholder="Leave blank to pick contact inside WhatsApp"
              className="w-full px-3.5 py-2.5 rounded-xl bg-white text-black text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
            />
          </div>
          <button
            type="button"
            onClick={handleSaveOwnerWa}
            className="px-4 py-2.5 rounded-xl bg-[#ff2d55] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-white text-white text-xs font-black transition-all cursor-pointer shrink-0"
          >
            Save Number
          </button>
        </div>
      </section>

      {/* SECTION 2: Community Bulletin Submission & Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Submission Form */}
        <div className="lg:col-span-6 rounded-3xl bg-[#111] border border-white/15 p-6 space-y-5 shadow-xl">
          <div className="space-y-1 border-b border-white/10 pb-3">
            <div className="flex items-center gap-2 text-xs font-bold text-[#ff2d55] uppercase tracking-wider">
              <Newspaper className="w-4 h-4" />
              <span>BezzlePulse Bulletin Board</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-black text-white">
              Send Bulletin for Approval
            </h3>
            <p className="text-xs text-white/70">
              Send a bulletin to the owner for approval. It does not auto-publish.
            </p>
          </div>

          <form onSubmit={handleSubmitBulletin} className="space-y-4">
            <div>
              <label htmlFor="bp-bulletin-title" className="block text-xs font-bold text-white mb-1">
                Bulletin title *
              </label>
              <input
                id="bp-bulletin-title"
                type="text"
                value={bTitle}
                onChange={(e) => setBTitle(e.target.value)}
                placeholder="Bulletin title *"
                className="w-full px-4 py-3 rounded-xl bg-white text-black text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="bp-bulletin-cat" className="block text-xs font-bold text-white mb-1">
                  Category
                </label>
                <select
                  id="bp-bulletin-cat"
                  value={bCat}
                  onChange={(e) => setBCat(e.target.value)}
                  className="w-full px-3 py-3 rounded-xl bg-white text-black text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
                >
                  <option value="Community">Community</option>
                  <option value="Event">Event</option>
                  <option value="Music">Music</option>
                  <option value="Alert">Alert</option>
                  <option value="Diaspora">Diaspora</option>
                </select>
              </div>

              <div>
                <label htmlFor="bp-bulletin-loc" className="block text-xs font-bold text-white mb-1">
                  Location (optional)
                </label>
                <input
                  id="bp-bulletin-loc"
                  type="text"
                  value={bLocation}
                  onChange={(e) => setBLocation(e.target.value)}
                  placeholder="Parish, city, or venue"
                  className="w-full px-4 py-3 rounded-xl bg-white text-black text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
                />
              </div>
            </div>

            <div>
              <label htmlFor="bp-bulletin-body" className="block text-xs font-bold text-white mb-1">
                What is happening, where and when? *
              </label>
              <textarea
                id="bp-bulletin-body"
                rows={4}
                value={bBody}
                onChange={(e) => setBBody(e.target.value)}
                placeholder="What is happening, where and when? *"
                className="w-full px-4 py-3 rounded-xl bg-white text-black text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
              />
            </div>

            <div>
              <label htmlFor="bp-bulletin-author" className="block text-xs font-bold text-white mb-1">
                Posted by
              </label>
              <input
                id="bp-bulletin-author"
                type="text"
                value={bAuthor}
                onChange={(e) => setBAuthor(e.target.value)}
                placeholder="Your name or handle"
                className="w-full px-4 py-3 rounded-xl bg-white text-black text-xs sm:text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#ff2d55]"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 rounded-xl bg-[#ff2d55] hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-white text-white text-xs sm:text-sm font-black transition-all cursor-pointer shadow-md"
            >
              <Send className="w-4 h-4" />
              <span>Prepare Bulletin for Approval</span>
            </button>
          </form>

          {pendingWaMessage && (
            <div className="rounded-2xl border border-[#f5c542]/60 bg-black/70 p-4 space-y-3">
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 text-[#f5c542] shrink-0 mt-0.5" />
                <div className="space-y-1 text-xs">
                  <p className="font-bold text-white">
                    Ready to send: &ldquo;{pendingWaTitle}&rdquo;
                  </p>
                  <p className="text-white/75">
                    Saved locally as pending. Tap below to open WhatsApp and send it to the owner for review.
                  </p>
                </div>
              </div>
              <a
                href={pendingApprovalHref}
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={0}
                className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#f5c542] text-black hover:brightness-105 focus:outline-none focus:ring-2 focus:ring-white text-xs sm:text-sm font-black transition-all"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Send via WhatsApp for Approval</span>
              </a>
            </div>
          )}
        </div>

        {/* Bulletins Feed (Approved vs Pending clearly separated) */}
        <div className="lg:col-span-6 space-y-6">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between">
              <h3 className="font-display text-lg font-black text-white">
                Approved Bulletins ({approvedBulletins.length})
              </h3>
              <span className="text-xs text-emerald-400 font-bold">Owner Approved</span>
            </div>

            {approvedBulletins.map((item) => (
              <article
                key={item.id}
                className="rounded-2xl bg-[#111] border border-white/15 p-4 space-y-2.5 shadow-md"
              >
                <div className="flex items-center justify-between gap-2 text-[11px]">
                  <span className="px-2.5 py-0.5 rounded-full bg-[#ff2d55]/25 text-[#ff2d55] font-black uppercase">
                    {item.category}
                  </span>
                  <span className="text-white/60 font-mono">{item.dateStr}</span>
                </div>

                <h4 className="font-display text-sm sm:text-base font-extrabold text-white leading-snug">
                  {item.title}
                </h4>

                <p className="text-xs text-white/80 leading-relaxed">{item.body}</p>

                <div className="pt-2 border-t border-white/10 flex items-center justify-between text-[11px] text-white/60">
                  <span>
                    By: <strong className="text-white">{item.author}</strong>
                  </span>
                  <span className="text-emerald-400 font-semibold">Approved</span>
                </div>
              </article>
            ))}
          </div>

          {pendingBulletins.length > 0 && (
            <div className="space-y-3.5">
              <div className="flex items-center justify-between">
                <h3 className="font-display text-base font-black text-[#f5c542]">
                  Pending Owner Approval ({pendingBulletins.length})
                </h3>
                <span className="text-[11px] text-white/60">Saved on this device only</span>
              </div>

              {pendingBulletins.map((item) => {
                const resendText = [
                  'BEZZLEPULSE BULLETIN FOR APPROVAL',
                  `Category: ${item.category}`,
                  `Title: ${item.title}`,
                  `Location: ${item.location || 'General'}`,
                  `Bulletin: ${item.body}`,
                  `Posted by: ${item.author}`,
                ].join('\n');
                return (
                  <article
                    key={item.id}
                    className="rounded-2xl bg-[#111] border border-[#f5c542]/45 p-4 space-y-2.5 shadow-md"
                  >
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span className="px-2.5 py-0.5 rounded-full bg-[#f5c542]/20 text-[#f5c542] font-black uppercase">
                        {item.category}
                      </span>
                      <span className="text-white/60 font-mono">{item.dateStr}</span>
                    </div>

                    <h4 className="font-display text-sm sm:text-base font-extrabold text-white leading-snug">
                      {item.title}
                    </h4>

                    {item.location && (
                      <p className="text-[11px] text-white/65">Location: {item.location}</p>
                    )}

                    <p className="text-xs text-white/80 leading-relaxed">{item.body}</p>

                    <div className="pt-2 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                      <span className="text-[#f5c542] font-semibold">
                        Awaiting approval · Not published
                      </span>
                      <div className="flex items-center gap-2">
                        <a
                          href={buildWhatsAppHref(ownerWaDigits, resendText)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-black font-bold hover:brightness-105"
                        >
                          <MessageCircle className="w-3 h-3" />
                          <span>Send</span>
                        </a>
                        <button
                          type="button"
                          onClick={() => handleRemovePending(item.id)}
                          aria-label={`Remove pending bulletin ${item.title}`}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-white/10 text-white/80 hover:bg-red-500/30 hover:text-white cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                          <span>Remove</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Credits */}
      <footer className="rounded-3xl border-2 border-[#ff2d55] bg-[#070707] p-5 text-center space-y-1">
        <p className="text-sm font-black text-[#ff2d55] tracking-wide">CREDITS</p>
        <p className="text-xs text-white/90 font-semibold">BezzlePulse</p>
        <p className="text-xs text-white/80">
          Created by <strong className="text-[#ff2d55]">Bishmeezy Bezzle Bezzle</strong>
        </p>
        <p className="text-[11px] text-white/70">Bezzle Bezzle Ent.</p>
        <p className="text-[11px] text-white/60">
          © 2026 Bishmeezy Bezzle Bezzle - All Rights Reserved
        </p>
      </footer>
    </div>
  );
}
