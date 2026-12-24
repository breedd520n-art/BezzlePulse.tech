import { useMemo, useState } from 'react';
import {
  Crown,
  ExternalLink,
  Flame,
  Footprints,
  MapPin,
  Play,
  Share2,
  ShoppingBag,
  Sparkles,
  Zap,
} from 'lucide-react';
import { sharePulsingLogoLink } from '../utils/shareWithPulseLogo';
import { TropicalLeafCorners } from './TropicalLeafCorners';

const SHAATYAAD_STORE_URL = 'https://shaatyaad.bigcartel.com/products';
const SHAATYAAD_ABOUT_URL = 'https://shaatyaad.bigcartel.com/about';
const SHAATYAAD_CONTACT_URL = 'https://shaatyaad.bigcartel.com/contact';
const SHAATYAAD_FB_REEL_URL = 'https://www.facebook.com/share/r/18eQJHHN3d/';
const SHAATYAAD_FB_PROFILE_URL = 'https://www.facebook.com/profile.php?id=100002147133869';
const RASTA_CROCHET_CLUB_FLYER = '/assets/aistudio/FB_IMG_1798109433250_74dbacb2.jpg';

export interface ShaatyaadShoe {
  id: string;
  name: string;
  priceLabel: string;
  priceNum: number;
  style: 'Hightops' | 'Lowtops' | 'Burlap & Camo';
  tag: string;
  imageUrl: string;
  productUrl: string;
  description: string;
}

export const SHAATYAAD_SHOES_CATALOG: ShaatyaadShoe[] = [
  {
    id: 'yaad-step-red-on-black',
    name: 'Yaad Step Original Red On Black Hightop Crochet Shoes',
    priceLabel: '$170.00',
    priceNum: 170,
    style: 'Hightops',
    tag: 'SIGNATURE DROP',
    imageUrl:
      'https://assets.bigcartel.com/product_images/395427234/IMG_20240407_191716_024.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/yaad-step-original-red-on-black-hightop-crochet-shoes',
    description:
      'Handcrafted Jamaican crochet high-top in bold crimson-on-black weave built for statement street style.',
  },
  {
    id: 'yaad-step-revolutionary',
    name: 'Yaad Step Revolutionary Hightop Shoe',
    priceLabel: '$200.00',
    priceNum: 200,
    style: 'Burlap & Camo',
    tag: 'HANDMADE · LIMITED',
    imageUrl:
      'https://assets.bigcartel.com/product_images/395426061/20241024_132203.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/yaad-step-revolutionary-hightop-shoe',
    description:
      'Earthy crochet and raw burlap fusion celebrating Jamaican heritage and fearless roots craftsmanship.',
  },
  {
    id: 'fire-roots-hightop',
    name: 'Fire Roots Hightop Crochet Shoes',
    priceLabel: '$170.00',
    priceNum: 170,
    style: 'Hightops',
    tag: 'FIRE ROOTS',
    imageUrl:
      'https://assets.bigcartel.com/product_images/395426322/IMG_20230716_174139_7.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/fire-roots-hightop-crochet-shoes',
    description:
      'Vibrant roots-energy crochet high-top stitched by hand in Clarendon, Jamaica.',
  },
  {
    id: 'yaad-step-original-black',
    name: 'Yaad Step Original Black Hightop Crochet Shoes',
    priceLabel: '$150 – $200',
    priceNum: 150,
    style: 'Hightops',
    tag: 'CLASSIC BLACK',
    imageUrl:
      'https://assets.bigcartel.com/product_images/395427303/IMG-20201010-WA0004.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/yaad-step-original-black-hightop-crochet-shoes',
    description:
      'Clean all-black handcrafted crochet silhouette — the foundational Yaad Step classic.',
  },
  {
    id: 'yaad-step-original-camo',
    name: 'Yaad Step Original Camo Hightop Crochet Shoes',
    priceLabel: '$180.00',
    priceNum: 180,
    style: 'Burlap & Camo',
    tag: 'CAMO EDITION',
    imageUrl:
      'https://assets.bigcartel.com/product_images/395427138/FB_IMG_1656130291444.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/yaad-step-original-camo-hightop-crochet-shoes',
    description:
      'Military camo meets authentic Jamaican hand-crochet texture for stand-out everyday wear.',
  },
  {
    id: 'yaad-step-roots-burlap',
    name: 'Yaad Step Roots Burlap Hightop Shoes',
    priceLabel: '$190.00',
    priceNum: 190,
    style: 'Burlap & Camo',
    tag: 'ROOTS BURLAP',
    imageUrl:
      'https://assets.bigcartel.com/product_images/395424693/20240912_131227.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/yaad-step-crochet-berlap-hightop-shoes',
    description:
      'Organic burlap paired with dense hand-stitched crochet — built tough with natural island soul.',
  },
  {
    id: 'yaad-step-lowtop',
    name: 'Yaad Step Crochet Lowtop Shoe',
    priceLabel: '$190.00',
    priceNum: 190,
    style: 'Lowtops',
    tag: 'LOWTOP',
    imageUrl:
      'https://assets.bigcartel.com/product_images/395425944/IMG_20230718_155630_1.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/yaad-step-croche-lowtop-shoe',
    description:
      'Sleek low-cut crochet sneaker crafted by hand for warm Caribbean and global street fashion.',
  },
  {
    id: 'yaad-step-rasta-hightop',
    name: 'Yaad Step Crochet Hightop Shoe (Red, Gold & Green)',
    priceLabel: '$200.00',
    priceNum: 200,
    style: 'Hightops',
    tag: 'RASTA COLORS',
    imageUrl:
      'https://assets.bigcartel.com/product_images/376273225/2.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/yaad-step-crochet-hightop-shoe',
    description:
      'Signature Rastafari red, gold, and green hand-woven high-top sneaker made in Jamaica.',
  },
  {
    id: 'rebel-camo-hightop',
    name: 'Rebel Camo Hightop Crochet Shoes',
    priceLabel: '$200.00',
    priceNum: 200,
    style: 'Burlap & Camo',
    tag: 'REBEL CAMO',
    imageUrl:
      'https://assets.bigcartel.com/product_images/376274539/4.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/rebel-camo-hightop-crochet-shoes',
    description:
      'Bold camo and burlap crochet high-top engineered to turn heads everywhere you step.',
  },
  {
    id: 'black-roots-hightop',
    name: 'Black Roots Hightop Crochet Shoes',
    priceLabel: '$200.00',
    priceNum: 200,
    style: 'Hightops',
    tag: 'BLACK ROOTS',
    imageUrl:
      'https://assets.bigcartel.com/product_images/376273855/1.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/black-roots-hightop-crochet-shoes',
    description:
      'Deep obsidian roots edition combining structured high-top form with custom Jamaican crochet.',
  },
  {
    id: 'earthy-crochet-hightop',
    name: 'Earthy Crochet Hightop Shoe',
    priceLabel: '$170.00',
    priceNum: 170,
    style: 'Burlap & Camo',
    tag: 'EARTHY TONES',
    imageUrl:
      'https://assets.bigcartel.com/product_images/376274944/IMG-20220129-WA0002.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/earthy-crochet-hightop-shoe',
    description:
      'Natural earth-toned handcrafted high-top rooted in authentic artisan Jamaican craft.',
  },
  {
    id: 'culture-crochet-lowtop',
    name: 'Culture Crochet Lowtop Shoes',
    priceLabel: '$170.00',
    priceNum: 170,
    style: 'Lowtops',
    tag: 'CULTURE LOW',
    imageUrl:
      'https://assets.bigcartel.com/product_images/376274740/3.jpg?auto=format&fit=max&w=1000',
    productUrl:
      'https://shaatyaad.bigcartel.com/product/culture-crochet-lowtop-shoes',
    description:
      'Low-profile cultural crochet sneaker celebrating pure Jamaican craftsmanship.',
  },
];

interface ShaatyaadFootwearBlowupProps {
  onOpenFashionHub: () => void;
  onTriggerGlobalBlast: () => void;
  onClaimShaatyaadBonus: () => void;
  onToast: (msg: string) => void;
}

export function ShaatyaadFootwearBlowup({
  onOpenFashionHub,
  onTriggerGlobalBlast,
  onClaimShaatyaadBonus,
  onToast,
}: ShaatyaadFootwearBlowupProps) {
  const [selectedId, setSelectedId] = useState<string>(SHAATYAAD_SHOES_CATALOG[0].id);
  const [filter, setFilter] = useState<'All' | 'Hightops' | 'Lowtops' | 'Burlap & Camo'>('All');
  const [bonusClaimed, setBonusClaimed] = useState<boolean>(false);

  const featuredShoe =
    SHAATYAAD_SHOES_CATALOG.find((s) => s.id === selectedId) || SHAATYAAD_SHOES_CATALOG[0];

  const filteredShoes = useMemo(() => {
    if (filter === 'All') return SHAATYAAD_SHOES_CATALOG;
    return SHAATYAAD_SHOES_CATALOG.filter((s) => s.style === filter);
  }, [filter]);

  const handleShare = async () => {
    const url = `${window.location.origin}/?spotlight=shaatyaad-footwear`;
    const result = await sharePulsingLogoLink(
      url,
      `SHAATYAAD CUSTOM FOOTWEAR (Clarendon, Jamaica) — Watch the Facebook Reel (${SHAATYAAD_FB_REEL_URL}) & shop all 12 handmade crochet shoes: ${SHAATYAAD_STORE_URL}`,
    );
    onToast(
      result === 'shared'
        ? 'Shared Shaatyaad Handmade Footwear!'
        : 'Shaatyaad footwear spotlight link copied!',
    );
  };

  return (
    <div
      id="shaatyaad-footwear-blowup"
      tabIndex={0}
      className="relative scroll-mt-24 focus:outline-none focus:ring-4 focus:ring-[#f5c542]/75 rounded-3xl"
    >
      <TropicalLeafCorners variant="dark" size="lg" edges />
      <section
        aria-label="Shaatyaad Handmade Jamaican Crochet Shoes and Custom Footwear Blow-Up"
        className="panel-watermark relative overflow-hidden rounded-3xl border-2 border-[#f5c542] bg-gradient-to-br from-[#231206] via-[#0c2116] to-[#1a0a07] text-white shadow-[0_24px_75px_-20px_rgba(245,197,66,0.45)] p-5 sm:p-8 lg:p-10 space-y-7"
      >
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-white/15 pb-5">
          <div className="space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-black uppercase tracking-[0.16em]">
              <span className="inline-flex items-center gap-1.5 text-[#f5c542]">
                <Footprints className="w-4 h-4" />
                Shaatyaad · Handmade In Jamaica
              </span>
              <span aria-hidden="true" className="text-white/40">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-emerald-300">
                <MapPin className="w-3.5 h-3.5" />
                Clarendon, Jamaica
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-black tracking-tight text-white text-balance leading-[1.06]">
              Shaatyaad — <span className="text-[#f5c542]">Custom Crochet Shoes</span>
            </h2>
            <p className="text-xs sm:text-sm text-amber-100/85 leading-relaxed">
              100% handcrafted adult footwear by Clarendon native <strong className="text-white">Shaat Yaad</strong> — custom <strong className="text-[#f5c542]">Yaad Step</strong> high-tops, low-tops, organic burlap &amp; camo sneakers, Fire Roots editions, and Rastafari weaves. Real shop photos &amp; direct checkout from <span className="text-emerald-300 font-semibold">shaatyaad.bigcartel.com</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (!bonusClaimed) {
                  setBonusClaimed(true);
                  onClaimShaatyaadBonus();
                } else {
                  onOpenFashionHub();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#1db954] to-[#059669] hover:brightness-110 text-white text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-white" />
              {bonusClaimed ? 'Craft Bonus Claimed!' : 'Claim +30 BP Shaatyaad Bonus'}
            </button>
            <button
              type="button"
              onClick={onTriggerGlobalBlast}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-[#f5c542] via-[#fde047] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs sm:text-sm font-black shadow-lg cursor-pointer whitespace-nowrap"
            >
              <Flame className="w-4 h-4 fill-[#071c14]" />
              Blast Shaatyaad Worldwide
            </button>
          </div>
        </div>

        {/* Featured Facebook Reel Callout */}
        <div className="rounded-2xl border border-blue-400/45 bg-gradient-to-r from-[#0d1f3a] via-[#13294b] to-[#0a1d24] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="space-y-0.5 min-w-0">
            <p className="text-[11px] font-black uppercase tracking-[0.14em] text-sky-300 flex items-center gap-1.5">
              <Play className="w-3.5 h-3.5 fill-sky-300" />
              Official Facebook Reel &amp; Profile
            </p>
            <p className="text-xs text-slate-200 leading-snug">
              Tap below to watch the featured Shaatyaad Reel and connect directly on Facebook (opens Facebook directly).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <a
              href={SHAATYAAD_FB_REEL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-black shadow-md"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              Watch Facebook Reel
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
            <a
              href={SHAATYAAD_FB_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold"
            >
              Facebook Page
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>

        {/* Rasta Crochet Club · TikTok Live 3PM - 5PM Flyer Showcase */}
        <div className="rounded-2xl border border-[#f5c542]/50 bg-gradient-to-br from-[#0e2618] via-[#1c1607] to-[#260b0b] p-4 sm:p-5 grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
          <div className="md:col-span-5 relative rounded-2xl overflow-hidden bg-black border border-[#f5c542]/45 aspect-[3/4] max-h-[420px] mx-auto w-full">
            <img
              src={RASTA_CROCHET_CLUB_FLYER}
              alt="Rasta Crochet Club — TikTok Live 3PM - 5PM"
              className="w-full h-full object-contain bg-black"
            />
          </div>
          <div className="md:col-span-7 space-y-3.5">
            <div className="flex flex-wrap items-center gap-2 text-[11px] font-black uppercase tracking-[0.14em]">
              <span className="px-2.5 py-1 rounded-lg bg-[#f5c542] text-[#071c14]">
                RASTA CROCHET CLUB
              </span>
              <span className="px-2.5 py-1 rounded-lg bg-rose-600 text-white">
                TIK TOK LIVE · 3PM – 5PM
              </span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-black text-white leading-tight">
              Rasta Crochet Club — <span className="text-[#f5c542]">Handmade In Session</span>
            </h3>
            <p className="text-xs sm:text-sm text-amber-100/90 leading-relaxed">
              Step inside the live yard workshop with <strong className="text-white">Rasta Crochet Club &amp; Shaatyaad</strong> — crocheting authentic red, gold &amp; green tams and custom handmade <strong className="text-emerald-300">Yaad Step</strong> shoes live from <strong className="text-[#f5c542]">3PM – 5PM on TikTok Live</strong>.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <a
                href={SHAATYAAD_FB_REEL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1877F2] hover:bg-[#166fe5] text-white text-xs font-black"
              >
                <Play className="w-3.5 h-3.5 fill-white" />
                Watch Facebook Reel
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <a
                href={SHAATYAAD_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[#f5c542] to-[#f59e0b] text-[#071c14] text-xs font-black"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                Shop Handmade Shoes
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        </div>

        {/* Featured Shoe Stage */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-6 rounded-2xl bg-black/55 border border-[#f5c542]/45 p-4 sm:p-5 flex flex-col justify-between gap-4">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[11px] font-black uppercase tracking-[0.14em] text-[#f5c542]">
                {featuredShoe.tag}
              </span>
              <span className="text-sm font-black font-mono text-emerald-300">
                {featuredShoe.priceLabel}
              </span>
            </div>

            <div className="relative aspect-[4/3] w-full rounded-2xl overflow-hidden bg-black border border-white/15">
              <img
                src={featuredShoe.imageUrl}
                alt={featuredShoe.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

            <div className="space-y-3">
              <div>
                <h3 className="text-lg sm:text-xl font-black text-white leading-snug">
                  {featuredShoe.name}
                </h3>
                <p className="text-xs text-amber-100/80 leading-relaxed pt-1">
                  {featuredShoe.description}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <a
                  href={featuredShoe.productUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-w-[180px] py-2.5 px-4 rounded-xl bg-gradient-to-r from-[#f5c542] to-[#f59e0b] hover:brightness-105 text-[#071c14] text-xs font-black flex items-center justify-center gap-1.5"
                >
                  <ShoppingBag className="w-4 h-4 shrink-0" />
                  <span>Buy This Pair ({featuredShoe.priceLabel})</span>
                  <ExternalLink className="w-3.5 h-3.5 shrink-0" />
                </a>
                <button
                  type="button"
                  onClick={() => void handleShare()}
                  className="py-2.5 px-4 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold cursor-pointer flex items-center gap-1.5"
                >
                  <Share2 className="w-3.5 h-3.5 text-[#f5c542]" />
                  Share
                </button>
              </div>
            </div>
          </div>

          {/* Right: Artisan Bio + Store Navigation */}
          <div className="lg:col-span-6 flex flex-col justify-between gap-4">
            <div className="rounded-2xl border border-[#f5c542]/35 bg-[#121c14] p-5 space-y-3">
              <p className="text-xs font-black uppercase tracking-wider text-[#f5c542] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                From Clarendon, Jamaica — Built From Scratch
              </p>
              <p className="text-xs sm:text-sm text-emerald-50/90 leading-relaxed">
                &ldquo;From graphic designs to hand-painted murals, and even building a silk screen machine by hand, my journey has been a canvas of creativity. Every pair of crochet shoes echoes the spirit of Jamaica.&rdquo;
              </p>
              <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/10 text-center">
                <div>
                  <p className="text-sm font-black text-[#f5c542]">12 Pairs</p>
                  <p className="text-[10px] text-emerald-200/80">Live Catalog</p>
                </div>
                <div>
                  <p className="text-sm font-black text-emerald-300">100%</p>
                  <p className="text-[10px] text-emerald-200/80">Handcrafted</p>
                </div>
                <div>
                  <p className="text-sm font-black text-white">$150–$200</p>
                  <p className="text-[10px] text-emerald-200/80">Direct USD</p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              {SHAATYAAD_SHOES_CATALOG.slice(0, 6).map((shoe) => {
                const active = shoe.id === featuredShoe.id;
                return (
                  <button
                    key={shoe.id}
                    type="button"
                    onClick={() => setSelectedId(shoe.id)}
                    className={`rounded-xl overflow-hidden border text-left cursor-pointer transition-colors ${
                      active
                        ? 'border-[#f5c542] bg-[#2a1c0a]'
                        : 'border-white/12 bg-black/45 hover:border-white/35'
                    }`}
                  >
                    <div className="aspect-[4/3] bg-black overflow-hidden">
                      <img
                        src={shoe.imageUrl}
                        alt={shoe.name}
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="p-2 space-y-0.5">
                      <p className="text-[10px] font-bold text-white line-clamp-1">
                        {shoe.name.replace(' Crochet Shoes', '').replace(' Crochet Shoe', '')}
                      </p>
                      <p className="text-[10px] font-mono font-black text-[#f5c542]">
                        {shoe.priceLabel}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              <a
                href={SHAATYAAD_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-black flex items-center justify-center gap-1.5"
              >
                <Crown className="w-3.5 h-3.5 shrink-0" />
                <span>Full Store</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
              <a
                href={SHAATYAAD_CONTACT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-bold flex items-center justify-center gap-1.5"
              >
                <span>Custom Order</span>
                <ExternalLink className="w-3 h-3 shrink-0" />
              </a>
              <button
                type="button"
                onClick={onOpenFashionHub}
                className="py-2.5 px-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-[#071c14] text-xs font-black cursor-pointer flex items-center justify-center gap-1.5"
              >
                <ShoppingBag className="w-3.5 h-3.5 shrink-0" />
                <span>Fashion Hub</span>
              </button>
            </div>
          </div>
        </div>

        {/* Full 12-Pair Collection Grid with Style Filter */}
        <div className="space-y-4 pt-2 border-t border-white/12">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h3 className="text-base sm:text-lg font-black text-white">
              All {filteredShoes.length} Shaatyaad Handcrafted Pairs
            </h3>
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(['All', 'Hightops', 'Lowtops', 'Burlap & Camo'] as const).map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setFilter(cat)}
                  className={`px-3 py-1.5 rounded-xl text-[11px] font-bold whitespace-nowrap cursor-pointer transition-colors ${
                    filter === cat
                      ? 'bg-[#f5c542] text-[#071c14]'
                      : 'bg-white/10 text-amber-100 hover:bg-white/20'
                  }`}
                >
                  {cat}
                </button>
              ))}
              <a
                href={SHAATYAAD_ABOUT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="px-3 py-1.5 rounded-xl bg-white/10 text-emerald-300 text-[11px] font-bold whitespace-nowrap hover:bg-white/20"
              >
                About Shaat Yaad ↗
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
            {filteredShoes.map((shoe) => (
              <div
                key={shoe.id}
                onClick={() => setSelectedId(shoe.id)}
                className={`group rounded-2xl overflow-hidden border flex flex-col justify-between cursor-pointer transition-colors ${
                  selectedId === shoe.id
                    ? 'border-[#f5c542] bg-[#2a1c0a]'
                    : 'border-white/12 bg-black/45 hover:border-[#f5c542]/60'
                }`}
              >
                <div className="relative aspect-[4/3] bg-black overflow-hidden">
                  <img
                    src={shoe.imageUrl}
                    alt={shoe.name}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-black/80 text-[#f5c542] text-[9px] font-black uppercase">
                    {shoe.tag}
                  </span>
                </div>
                <div className="p-3 space-y-2 flex-1 flex flex-col justify-between">
                  <p className="text-xs font-extrabold text-white line-clamp-2 leading-snug">
                    {shoe.name}
                  </p>
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs font-black font-mono text-emerald-300">
                      {shoe.priceLabel}
                    </span>
                    <a
                      href={shoe.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={(e) => e.stopPropagation()}
                      className="text-[10px] font-black text-[#f5c542] hover:underline flex items-center gap-0.5"
                    >
                      Shop <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
