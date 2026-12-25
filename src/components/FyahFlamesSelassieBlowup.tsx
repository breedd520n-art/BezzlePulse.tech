import { useState } from 'react';
import {
  Crown,
  ExternalLink,
  Flame,
  Gift,
  Heart,
  Share2,
  Sparkles,
  Sun,
  Tv,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const FYAH_FLAMES_WHITE_ROBE = '/assets/aistudio/IMG-20261223-WA0039_67787c8f.jpg';
const FYAH_FLAMES_LIV_RED = '/assets/aistudio/IMG-20261223-WA0038_4ea5ffd2.jpg';
const FYAH_FLAMES_POOL = '/assets/aistudio/IMG-20261223-WA0037_a838b983.jpg';
const FYAH_FLAMES_QR_PASS = '/assets/aistudio/IMG-20261224-WA0108_b343a47c.jpg';
const LIV_ROLE_OUT_QR_PASS = '/assets/aistudio/IMG-20261225-WA0085_305e28bc.jpg';
const KING_SELASSIE_SCREENSHOT = '/assets/aistudio/Screenshot_20261003-103129_cae9af6c.png';
const LIV_YOUTUBE_SEARCH_URL =
  'https://bezzlepulse.tech/?artist=orizon-global';

interface TributePhoto {
  id: string;
  src: string;
  title: string;
  subtitle: string;
  tag: string;
  caption: string;
  isCroppedSelassie?: boolean;
}

const TRIBUTE_PHOTOS: TributePhoto[] = [
  {
    id: 'fyah-flames-qr-pass',
    src: FYAH_FLAMES_QR_PASS,
    title: 'FYAHFLAMEZ — Official BezzlePulse QR Pass',
    subtitle: 'Bezzle Bezzle ENT. · Jamaica & Diaspora Hub',
    tag: 'QR PASS · FYAHFLAMEZ',
    caption:
      'Official Fyahflamez QR Pass for Bezzle Bezzle ENT. — scan with any phone camera or visit bezzlepulse.tech/?artist=orizon-global.',
  },
  {
    id: 'liv-role-out-qr-pass',
    src: LIV_ROLE_OUT_QR_PASS,
    title: '"L.I.V" Role Out...!!!! L.I.V — Sound On',
    subtitle: 'BezzlePulse QR Pass · Orize’n Global',
    tag: 'QR FLYER · "L.I.V" ROLE OUT',
    caption:
      'Yuh a Pulse? If na Pulse Yuh — official "L.I.V" Role Out flyer connecting Bezzle Bezzle ENT. & Orize’n Global across Jamaica and the diaspora.',
  },
  {
    id: 'fyah-flames-prayer',
    src: FYAH_FLAMES_WHITE_ROBE,
    title: 'Richardo Reynolds aka Fyahflamez (Bugle)',
    subtitle: 'Holy Emmanuel I · Bobo Shanti Order & Light',
    tag: 'PORTRAIT #3 · THE CALLING',
    caption:
      'Clothed in white before the Most High — humble, gentle, and steadfast in love, reminding the world we are all star children of this universe.',
  },
  {
    id: 'king-selassie-royal',
    src: KING_SELASSIE_SCREENSHOT,
    title: 'His Imperial Majesty King Selassie I',
    subtitle: 'King of Kings · Conquering Lion of the Tribe of Judah',
    tag: 'ROYAL TRIBUTE · SELASSIE I',
    caption:
      'Honoring King Selassie I, Holy Emmanuel I, Queen Omega I, and JAH Rastafari — guiding every good work through humility, patience, and unity.',
    isCroppedSelassie: true,
  },
  {
    id: 'fyah-flames-liv',
    src: FYAH_FLAMES_LIV_RED,
    title: '"L.I.V" — Red Robes, Africa & Strength',
    subtitle: 'Fyahflamez × Brotherhood · Sound On',
    tag: 'VISUAL #5 · "L.I.V" EDITION',
    caption:
      'Crowned in royal crimson with the map of Mother Africa over the heart — standing strong in purpose, loyalty, and Rastafari righteousness.',
  },
  {
    id: 'fyah-flames-pool',
    src: FYAH_FLAMES_POOL,
    title: 'Royal Gold, Green & Red — Island Peace',
    subtitle: 'Richardo Reynolds aka Fyahflamez',
    tag: 'VISUAL #6 · STAR CHILDREN',
    caption:
      'Living a life worthy of the calling under tropical skies — patience, elevation, and universal love across Jamaica, Ghana, and the diaspora.',
  },
];

interface FyahFlamesSelassieBlowupProps {
  onOpenAdPopup: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimBlessingBonus: () => void;
  onOpenViralHub: () => void;
  onToast: (msg: string) => void;
}

export function FyahFlamesSelassieBlowup({
  onOpenAdPopup,
  onTriggerGlobalBlast,
  onClaimBlessingBonus,
  onOpenViralHub,
  onToast,
}: FyahFlamesSelassieBlowupProps) {
  const [activeId, setActiveId] = useState<string>(TRIBUTE_PHOTOS[0].id);
  const [bonusClaimed, setBonusClaimed] = useState<boolean>(false);

  const activePhoto =
    TRIBUTE_PHOTOS.find((p) => p.id === activeId) || TRIBUTE_PHOTOS[0];

  const handleShare = async () => {
    const url = `${window.location.origin}/?tribute=fyah-flames-king-selassie`;
    const result = await sharePulsingLogoLink(
      url,
      'Holy Emmanuel I · King Selassie I · Queen Omega I · JAH Rastafari! Worldwide Superstar Tribute to Richardo Reynolds aka Fyahflamez (Bugle) & King Selassie I — "We are all star children of this universe."',
    );
    onToast(
      result === 'shared'
        ? 'Shared Fyahflamez & King Selassie I Royal Tribute!'
        : 'Royal Tribute share link copied!',
    );
  };

  return (
    <div
      id="fyah-flames-selassie-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/75 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Richardo Reynolds aka Fyahflamez (Bugle) and King Selassie I Worldwide Tribute"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#072616] via-[#1c1306] to-[#3b0a0a] text-white shadow-[0_24px_75px_-20px_rgba(245,197,66,0.45)] p-5 sm:p-8 lg:p-10 space-y-7"
      >
        {/* Ethiopian Royal Accent Stripe */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#dc2626] via-[#facc15] to-[#16a34a]"
        />

        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Crown className="w-4 h-4 fill-[#f5c542]" />
                Worldwide Royal Blow-Up · JAH Rastafari
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="text-emerald-300">
                Holy Emmanuel I · King Selassie I · Queen Omega I
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Richardo Reynolds aka{' '}
              <span className="text-[#f5c542]">Fyahflamez (Bugle)</span> &amp;{' '}
              <span className="text-emerald-300">King Selassie I</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              Celebrating humble strength, unity, and divine light across Jamaica, Ghana, Ethiopia, and the whole universe — featuring the royal portrait of His Imperial Majesty King Selassie I and the &ldquo;L.I.V&rdquo; showcase.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimBlessingBonus();
                } else {
                  onOpenAdPopup();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Royal Blessing Claimed!' : 'Claim +30 BP Royal Bonus'}
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Worldwide
            </button>
          </div>
        </div>

        {/* Sacred Message Quote Banner */}
        <blockquote className="rounded-2xl border border-[#f5c542]/45 bg-black/45 p-4 sm:p-6 space-y-2.5">
          <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-[0.16em] text-[#f5c542]">
            <Sun className="w-4 h-4" />
            <span>The Calling · Star Children of This Universe</span>
          </div>
          <p className="font-display text-base sm:text-lg lg:text-xl font-bold text-amber-50 leading-relaxed">
            &ldquo;I urge you to live a life worthy of the calling you have received. Be completely humble and gentle; be patient, bearing with one another in love. All good works come from the Most High Holy Emmanuel through us, no matter who you are. Remember we are all star children of this universe.&rdquo;
          </p>
          <footer className="text-xs font-extrabold text-emerald-300 tracking-wide">
            — Holy Emmanuel I · King Selassie I · Queen Omega I · JAH Rastafari
          </footer>
        </blockquote>

        {/* Main Gallery Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Featured Portrait */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4 rounded-2xl bg-black/60 border border-[#f5c542]/45 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                {activePhoto.tag}
              </span>
              <button
                type="button"
                onClick={() => void handleShare()}
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14] text-[11px] font-black cursor-pointer hover:brightness-105"
              >
                <Share2 className="w-3.5 h-3.5" />
                Share Tribute
              </button>
            </div>

            <div className="relative rounded-2xl overflow-hidden bg-black border border-[#f5c542]/30 aspect-[4/5] max-h-[540px] w-full mx-auto">
              {activePhoto.isCroppedSelassie ? (
                <div className="absolute inset-x-0 -top-[9%] h-[163%] w-full">
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.title}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              ) : (
                <img
                  src={activePhoto.src}
                  alt={activePhoto.title}
                  className="w-full h-full object-cover object-top"
                />
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
              <div className="pointer-events-none absolute bottom-3 left-3 right-3">
                <p className="text-xs font-black text-[#f5c542]">{activePhoto.subtitle}</p>
                <h3 className="text-base sm:text-lg font-black text-white leading-snug">
                  {activePhoto.title}
                </h3>
              </div>
            </div>

            <p className="text-xs text-amber-100/85 leading-relaxed">
              {activePhoto.caption}
            </p>
          </div>

          {/* Right Column: 4-Photo Selector + Tribute Actions */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="grid grid-cols-2 gap-3">
              {TRIBUTE_PHOTOS.map((item) => {
                const selected = item.id === activePhoto.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`group text-left rounded-2xl overflow-hidden border transition-colors cursor-pointer flex flex-col ${
                      selected
                        ? 'border-[#f5c542] bg-[#2a1d06]'
                        : 'border-white/15 bg-black/45 hover:border-white/35'
                    }`}
                  >
                    <div className="relative aspect-[4/5] w-full bg-black overflow-hidden">
                      {item.isCroppedSelassie ? (
                        <div className="absolute inset-x-0 -top-[9%] h-[163%] w-full">
                          <img
                            src={item.src}
                            alt={item.title}
                            className="w-full h-full object-cover object-top"
                          />
                        </div>
                      ) : (
                        <img
                          src={item.src}
                          alt={item.title}
                          className="w-full h-full object-cover object-top"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-transparent" />
                      <span
                        className={`absolute bottom-2 left-2 px-2 py-0.5 rounded text-[10px] font-black ${
                          selected
                            ? 'bg-[#f5c542] text-[#071c14]'
                            : 'bg-black/75 text-amber-200 border border-[#f5c542]/40'
                        }`}
                      >
                        {selected ? 'Featured' : 'View'}
                      </span>
                    </div>
                    <div className="p-2.5 space-y-0.5">
                      <p className="text-xs font-extrabold text-white line-clamp-1">
                        {item.title}
                      </p>
                      <p className="text-[10px] text-amber-200/80 truncate">
                        {item.subtitle}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Tribute Hub Info Card */}
            <div className="rounded-2xl bg-[#0e1c14] border border-[#f5c542]/45 p-4 sm:p-5 space-y-3.5">
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-black uppercase tracking-wider text-[#f5c542] flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Featured Across BezzlePulse
                  </p>
                  <p className="text-xs text-emerald-100/85 leading-relaxed">
                    Honored on the front page, Holiday Pop-Up spotlight, and live news ticker — spreading humility, patience, love, and unity worldwide.
                  </p>
                </div>
                <Heart className="w-5 h-5 text-rose-400 fill-rose-400 shrink-0" />
              </div>

              <a
                href={LIV_YOUTUBE_SEARCH_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#dc2626] via-[#f59e0b] to-[#16a34a] hover:brightness-110 text-white text-xs sm:text-sm font-black flex items-center justify-center gap-2 shadow-md transition-all"
              >
                <Crown className="w-4 h-4 shrink-0" />
                <span>Explore Fyahflamez &ldquo;L.I.V&rdquo; &amp; Music on YouTube</span>
                <ExternalLink className="w-4 h-4 shrink-0" />
              </a>

              <div className="grid grid-cols-3 gap-2">
                <button
                  type="button"
                  onClick={onOpenAdPopup}
                  className="py-2 px-2.5 rounded-xl bg-red-600 hover:bg-red-500 text-white text-[11px] font-black cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <Gift className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  Pop-Up +25
                </button>
                <button
                  type="button"
                  onClick={onOpenViralHub}
                  className="py-2 px-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-[11px] font-black cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <Tv className="w-3.5 h-3.5 shrink-0" />
                  Viral Hub
                </button>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="py-2 px-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-[11px] font-bold cursor-pointer flex items-center justify-center gap-1 whitespace-nowrap"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#f5c542] shrink-0" />
                  Share
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Ethiopian Royal Accent Stripe */}
        <div
          aria-hidden="true"
          className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#16a34a] via-[#facc15] to-[#dc2626]"
        />
      </section>
    </div>
  );
}
