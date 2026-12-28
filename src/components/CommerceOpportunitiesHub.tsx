import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Flame,
  Globe,
  Headphones,
  Layers,
  Lock,
  Plane,
  Radio,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Ticket,
  Trophy,
  X,
} from 'lucide-react';
import heroMarketImg from '../assets/images/hero_orizen_marketplace_1798413671643.jpg';
import merchCapsuleImg from '../assets/images/merch_orizen_capsule_1798413672107.jpg';
import studioDubsImg from '../assets/images/studio_dubplate_stems_1798413672432.jpg';

type OpportunityCategoryId =
  | 'all'
  | 'merch_pod'
  | 'vip_tickets'
  | 'dubplates_shoutouts'
  | 'beat_leases'
  | 'sync_licensing'
  | 'local_ads'
  | 'travel_affiliates'
  | 'sponsored_clashes'
  | 'artist_promo_bundles'
  | 'vip_memberships';

type PaymentRailOption = 'PayPal' | 'Card' | 'USDT BEP-20';

interface CategoryMeta {
  id: Exclude<OpportunityCategoryId, 'all'>;
  label: string;
  shortLabel: string;
  marginNote: string;
}

interface CatalogItem {
  id: string;
  category: Exclude<OpportunityCategoryId, 'all'>;
  categoryLabel: string;
  title: string;
  subtitle: string;
  description: string;
  priceCents: number;
  serviceFeePct: number;
  billingCycle: 'one_time' | 'monthly';
  deliveryType: string;
  variants: string[];
  customFieldLabel?: string;
  customFieldPlaceholder?: string;
  codePrefix: string;
  visualSlot: 'merch' | 'studio' | 'hero' | 'none';
  commissionNote?: string;
}

interface PromotedBusinessListing {
  id: string;
  businessName: string;
  parishOrCity: string;
  category: string;
  tagline: string;
  websiteUrl: string;
  contactHandle: string;
  status: 'Active Partner' | 'Pending Ad Review';
  createdAtIso: string;
}

interface ClashContestant {
  id: string;
  name: string;
  crewOrSound: string;
  parish: string;
  riddimTitle: string;
  votes: number;
  boostPoints: number;
}

interface CommerceOrderReceipt {
  id: string;
  orderNumber: string;
  itemId: string;
  itemTitle: string;
  quantity: number;
  variant: string;
  subtotalCents: number;
  serviceFeeCents: number;
  totalCents: number;
  paymentRail: PaymentRailOption;
  fulfillmentCode: string;
  status: string;
  checkoutUrl?: string;
  settlementInstructions: string;
  createdAtIso: string;
}

interface CommerceOpportunitiesHubProps {
  buyerDefaultName?: string;
  buyerDefaultEmail?: string;
  onToast?: (msg: string) => void;
  onOpenCreatorPortal?: () => void;
}

const RECENT_ORDERS_KEY = 'orizen_recent_commerce_orders_v1';

function getCategoryIcon(cat: Exclude<OpportunityCategoryId, 'all'>) {
  switch (cat) {
    case 'merch_pod':
      return <ShoppingBag className="w-4 h-4" />;
    case 'vip_tickets':
      return <Ticket className="w-4 h-4" />;
    case 'dubplates_shoutouts':
      return <Radio className="w-4 h-4" />;
    case 'beat_leases':
      return <Headphones className="w-4 h-4" />;
    case 'sync_licensing':
      return <Layers className="w-4 h-4" />;
    case 'local_ads':
      return <Building2 className="w-4 h-4" />;
    case 'travel_affiliates':
      return <Plane className="w-4 h-4" />;
    case 'sponsored_clashes':
      return <Trophy className="w-4 h-4" />;
    case 'artist_promo_bundles':
      return <Flame className="w-4 h-4" />;
    case 'vip_memberships':
      return <Sparkles className="w-4 h-4" />;
  }
}

export function CommerceOpportunitiesHub({
  buyerDefaultName = '',
  buyerDefaultEmail = '',
  onToast,
  onOpenCreatorPortal,
}: CommerceOpportunitiesHubProps) {
  const [categories, setCategories] = useState<CategoryMeta[]>([]);
  const [items, setItems] = useState<CatalogItem[]>([]);
  const [businesses, setBusinesses] = useState<PromotedBusinessListing[]>([]);
  const [contestants, setContestants] = useState<ClashContestant[]>([]);
  const [gatewayStatus, setGatewayStatus] = useState({
    stripeReady: false,
    paypalReady: false,
    web3Ready: false,
  });
  const [activeCategory, setActiveCategory] = useState<OpportunityCategoryId>('all');
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Checkout modal state
  const [selectedItem, setSelectedItem] = useState<CatalogItem | null>(null);
  const [selectedVariant, setSelectedVariant] = useState('');
  const [quantity, setQuantity] = useState(1);
  const [buyerName, setBuyerName] = useState(buyerDefaultName);
  const [buyerEmail, setBuyerEmail] = useState(buyerDefaultEmail);
  const [customNotes, setCustomNotes] = useState('');
  const [paymentRail, setPaymentRail] = useState<PaymentRailOption>('PayPal');
  const [isSubmittingOrder, setIsSubmittingOrder] = useState(false);
  const [orderReceipt, setOrderReceipt] = useState<CommerceOrderReceipt | null>(null);
  const [recentOrders, setRecentOrders] = useState<CommerceOrderReceipt[]>(() => {
    try {
      const raw = localStorage.getItem(RECENT_ORDERS_KEY);
      return raw ? (JSON.parse(raw) as CommerceOrderReceipt[]) : [];
    } catch {
      return [];
    }
  });
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Clash & Diaspora Ad submission state
  const [votingId, setVotingId] = useState<string | null>(null);
  const [showBusinessForm, setShowBusinessForm] = useState(false);
  const [bizName, setBizName] = useState('');
  const [bizCity, setBizCity] = useState('');
  const [bizCategory, setBizCategory] = useState('Food & Hospitality');
  const [bizTagline, setBizTagline] = useState('');
  const [bizUrl, setBizUrl] = useState('');
  const [bizHandle, setBizHandle] = useState('');
  const [isSubmittingBiz, setIsSubmittingBiz] = useState(false);

  const loadCatalog = useCallback(async () => {
    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await fetch('/api/commerce/catalog', { cache: 'no-store' });
      const data = (await res.json()) as {
        ok?: boolean;
        categories?: CategoryMeta[];
        items?: CatalogItem[];
        promotedBusinesses?: PromotedBusinessListing[];
        clashContestants?: ClashContestant[];
        gatewayStatus?: { stripeReady: boolean; paypalReady: boolean; web3Ready: boolean };
      };
      if (!res.ok || !data.ok) {
        throw new Error('Unable to load marketplace catalog.');
      }
      setCategories(data.categories || []);
      setItems(data.items || []);
      setBusinesses(data.promotedBusinesses || []);
      setContestants(data.clashContestants || []);
      if (data.gatewayStatus) setGatewayStatus(data.gatewayStatus);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Unable to connect to commerce backend.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCatalog();
  }, [loadCatalog]);

  useEffect(() => {
    if (buyerDefaultName && !buyerName) setBuyerName(buyerDefaultName);
    if (buyerDefaultEmail && !buyerEmail) setBuyerEmail(buyerDefaultEmail);
  }, [buyerDefaultName, buyerDefaultEmail, buyerName, buyerEmail]);

  const filteredItems = useMemo(() => {
    if (activeCategory === 'all') return items;
    return items.filter((item) => item.category === activeCategory);
  }, [items, activeCategory]);

  const openCheckout = (item: CatalogItem, presetVariant?: string) => {
    setSelectedItem(item);
    setSelectedVariant(presetVariant || item.variants[0] || 'Standard');
    setQuantity(1);
    setCustomNotes('');
    setOrderReceipt(null);
    setErrorMsg(null);
  };

  const handleCopy = (val: string) => {
    try {
      void navigator.clipboard?.writeText(val).catch(() => undefined);
    } catch {
      // Clipboard fallback ignored
    }
    setCopiedCode(val);
    window.setTimeout(() => setCopiedCode(null), 2200);
  };

  const handleSubmitOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedItem) return;
    setIsSubmittingOrder(true);
    setErrorMsg(null);

    try {
      const res = await fetch('/api/commerce/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: selectedItem.id,
          quantity,
          variant: selectedVariant,
          customNotes,
          buyerName,
          buyerEmail,
          paymentRail,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        order?: CommerceOrderReceipt;
        error?: string;
        message?: string;
      };
      if (!res.ok || !data.ok || !data.order) {
        throw new Error(data.error || 'Could not create order.');
      }
      setOrderReceipt(data.order);
      const updated = [data.order, ...recentOrders].slice(0, 10);
      setRecentOrders(updated);
      try {
        localStorage.setItem(RECENT_ORDERS_KEY, JSON.stringify(updated));
      } catch {
        // Storage quota optional
      }
      onToast?.(data.message || `Order ${data.order.orderNumber} reserved.`);
    } catch (err) {
      setErrorMsg(err instanceof Error ? err.message : 'Order failed.');
    } finally {
      setIsSubmittingOrder(false);
    }
  };

  const handleClashVote = async (contestantId: string) => {
    setVotingId(contestantId);
    try {
      const res = await fetch('/api/commerce/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'clash_vote', contestantId }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        clashContestants?: ClashContestant[];
        message?: string;
      };
      if (res.ok && data.ok && data.clashContestants) {
        setContestants(data.clashContestants);
        onToast?.(data.message || 'Vote recorded!');
      }
    } finally {
      setVotingId(null);
    }
  };

  const handleSubmitBusiness = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmittingBiz(true);
    try {
      const res = await fetch('/api/commerce/listings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'submit_business',
          businessName: bizName,
          parishOrCity: bizCity,
          category: bizCategory,
          tagline: bizTagline,
          websiteUrl: bizUrl,
          contactHandle: bizHandle,
        }),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        promotedBusinesses?: PromotedBusinessListing[];
        error?: string;
        message?: string;
      };
      if (!res.ok || !data.ok) {
        throw new Error(data.error || 'Could not submit business listing.');
      }
      if (data.promotedBusinesses) {
        setBusinesses(data.promotedBusinesses);
      }
      setBizName('');
      setBizCity('');
      setBizTagline('');
      setBizUrl('');
      setBizHandle('');
      setShowBusinessForm(false);
      onToast?.(data.message || 'Business added to directory queue.');
    } catch (err) {
      onToast?.(err instanceof Error ? err.message : 'Unable to submit business.');
    } finally {
      setIsSubmittingBiz(false);
    }
  };

  const checkoutSubtotalCents = selectedItem ? selectedItem.priceCents * quantity : 0;
  const checkoutFeeCents = selectedItem
    ? Math.round((checkoutSubtotalCents * selectedItem.serviceFeePct) / 100)
    : 0;
  const checkoutTotalCents = checkoutSubtotalCents + checkoutFeeCents;

  return (
    <div className="space-y-10 pb-12 animate-fadeIn">
      {/* Storefront Hero Banner */}
      <section className="relative overflow-hidden rounded-3xl bg-[#071A18] text-[#FAF7F0] border border-[#0F766E]/35 shadow-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-between space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#F59E0B]">
                Orize&apos;n Global &amp; BezzlePulse · BEZZLE BEZZLE ENT. · 10 Monetization Rails
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.12]">
                Creative Commerce, Dubplates, Passes &amp; Licensing
              </h1>
              <p className="text-sm sm:text-base text-[#D3DEDB] max-w-2xl leading-relaxed">
                Every order, QR VIP ticket, WAV beat lease, sync clearance, sponsored sound clash boost, and travel reservation connects directly into the{' '}
                <strong className="text-white">Orize&apos;n Global &amp; BezzlePulse SHA-256 50/50 ledger</strong> credited to Joel Samuel Oakley.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('all');
                  document
                    .getElementById('orizen-catalog-grid')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold transition-colors cursor-pointer"
              >
                Browse All 10 Revenue Streams
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowBusinessForm(true);
                  document
                    .getElementById('diaspora-directory-section')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white/10 hover:bg-white/20 text-white border border-white/20 text-sm font-semibold transition-colors cursor-pointer"
              >
                List Your Diaspora Business
              </button>
              {onOpenCreatorPortal && (
                <button
                  type="button"
                  onClick={onOpenCreatorPortal}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9AC0BA] hover:text-white underline underline-offset-4 cursor-pointer"
                >
                  Founder Order Verification &amp; Ledger
                </button>
              )}
            </div>

            <p className="text-xs text-[#9AC0BA]">
              Rails:{' '}
              {gatewayStatus.stripeReady ? 'Live Stripe Cards Active' : 'PayPal Direct · USDT BEP-20 · Card Reservation'}
              {' · '}
              <span className="tabular-nums">{items.length || 18}</span> verified offers live
            </p>
          </div>

          <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-full bg-[#0B2523]">
            <img
              src={heroMarketImg}
              alt="Orize'n Global & BezzlePulse Marketplace Merch & Studio Session"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#071A18]/80 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#071A18] lg:via-[#071A18]/20 lg:to-transparent" />
          </div>
        </div>
      </section>

      {/* Segmented Category Filter Bar (All 10 Streams) */}
      <section aria-label="Filter by revenue opportunity" className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-serif text-xl sm:text-2xl font-bold text-[#0B2523]">
            10 Real-Money Offerings
          </h2>
          <span className="text-xs text-[#526562] tabular-nums">
            Showing {filteredItems.length} of {items.length} products &amp; services
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => setActiveCategory('all')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
              activeCategory === 'all'
                ? 'bg-[#0B2523] text-white'
                : 'bg-white border border-[#E3DAC9] text-[#425754] hover:border-[#0F766E] hover:text-[#0B2523]'
            }`}
          >
            All 10 Streams
          </button>
          {categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-[#0F766E] text-white'
                  : 'bg-white border border-[#E3DAC9] text-[#425754] hover:border-[#0F766E] hover:text-[#0B2523]'
              }`}
            >
              {getCategoryIcon(cat.id)}
              {cat.shortLabel}
            </button>
          ))}
        </div>
      </section>

      {/* Catalog Grid */}
      <section id="orizen-catalog-grid" className="space-y-6">
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="h-72 rounded-3xl bg-white border border-[#E3DAC9] animate-pulse p-6"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredItems.map((item) => {
              const unitPriceUsd = (item.priceCents / 100).toFixed(2);
              const visualSrc =
                item.visualSlot === 'merch'
                  ? merchCapsuleImg
                  : item.visualSlot === 'studio'
                    ? studioDubsImg
                    : item.visualSlot === 'hero'
                      ? heroMarketImg
                      : null;

              return (
                <article
                  key={item.id}
                  className="bg-white border border-[#E3DAC9] rounded-3xl overflow-hidden shadow-[0_4px_20px_-8px_rgba(11,37,35,0.08)] hover:border-[#0F766E]/60 transition-all flex flex-col justify-between"
                >
                  <div>
                    {visualSrc ? (
                      <div className="aspect-[16/10] w-full overflow-hidden bg-[#0B2523]">
                        <img
                          src={visualSrc}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover transition-transform duration-500 hover:scale-[1.03]"
                        />
                      </div>
                    ) : (
                      <div className="px-6 pt-5 pb-3 border-b border-[#F2ECE0] bg-[#FAF7F0] flex items-center justify-between text-xs font-semibold text-[#0F766E]">
                        <span className="inline-flex items-center gap-1.5">
                          {getCategoryIcon(item.category)}
                          {item.categoryLabel}
                        </span>
                        <span className="text-[#526562] font-normal">{item.codePrefix}</span>
                      </div>
                    )}

                    <div className="p-6 space-y-2.5">
                      <p className="text-xs font-medium text-[#0F766E]">
                        {item.categoryLabel} · {item.deliveryType}
                      </p>
                      <h3 className="text-lg font-bold text-[#0B2523] leading-snug line-clamp-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#526562] leading-relaxed line-clamp-2">
                        {item.description}
                      </p>
                      {item.commissionNote && (
                        <p className="text-xs font-medium text-[#B45309] pt-0.5">
                          {item.commissionNote}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-3 border-t border-[#F2ECE0] flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xl font-bold text-[#0B2523] tabular-nums">
                        ${unitPriceUsd}
                        {item.billingCycle === 'monthly' && (
                          <span className="text-xs font-normal text-[#526562]">/mo</span>
                        )}
                      </p>
                      <p className="text-[11px] text-[#526562]">
                        {item.serviceFeePct > 0
                          ? `+${item.serviceFeePct}% ticketing fee`
                          : 'Zero hidden surcharge'}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => openCheckout(item)}
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs sm:text-sm font-semibold transition-colors cursor-pointer shrink-0"
                    >
                      Select &amp; Order
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      {/* Stream 8 Interactive Sound Clash & Dance Tournament Leaderboard */}
      <section className="bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706]">
              Stream 8 · Live Clash &amp; Dance Leaderboard
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#0B2523]">
              Sponsored Sound Clash &amp; Dance Cup
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              const sponsorItem = items.find((i) => i.id === 'clash-brand-sponsor');
              if (sponsorItem) openCheckout(sponsorItem);
            }}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-xs font-semibold transition-colors cursor-pointer shrink-0"
          >
            <Trophy className="w-4 h-4" />
            Sponsor Tournament Purse ($250)
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contestants.map((crew, index) => {
            const totalScore = crew.votes + crew.boostPoints;
            return (
              <div
                key={crew.id}
                className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="space-y-1 min-w-0">
                  <p className="text-xs font-semibold text-[#0F766E]">
                    #{index + 1} · {crew.parish}
                  </p>
                  <h3 className="text-base font-bold text-[#0B2523] truncate">{crew.name}</h3>
                  <p className="text-xs text-[#526562] truncate">
                    {crew.crewOrSound} · Riddim: {crew.riddimTitle}
                  </p>
                  <p className="text-xs font-semibold text-[#0B2523] tabular-nums pt-1">
                    {totalScore.toLocaleString()} pts{' '}
                    <span className="font-normal text-[#526562]">
                      ({crew.votes} fan votes + {crew.boostPoints} sponsor boost)
                    </span>
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    disabled={votingId === crew.id}
                    onClick={() => void handleClashVote(crew.id)}
                    className="px-3.5 py-2 rounded-xl bg-white border border-[#E3DAC9] hover:border-[#0F766E] text-xs font-semibold text-[#0B2523] cursor-pointer disabled:opacity-60"
                  >
                    {votingId === crew.id ? 'Voting...' : 'Free Vote +1'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const boostItem = items.find((i) => i.id === 'clash-power-boost');
                      if (boostItem) {
                        const matchedVariant =
                          boostItem.variants.find((v) =>
                            v.toLowerCase().includes(crew.name.slice(0, 6).toLowerCase()),
                          ) || boostItem.variants[0];
                        openCheckout(boostItem, matchedVariant);
                      }
                    }}
                    className="px-3.5 py-2 rounded-xl bg-[#0B2523] hover:bg-[#0F766E] text-white text-xs font-semibold cursor-pointer"
                  >
                    Boost +50 ($15)
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Stream 6 Diaspora Business & Promoter Sponsored Directory */}
      <section
        id="diaspora-directory-section"
        className="bg-white border border-[#E3DAC9] rounded-3xl p-6 sm:p-8 shadow-sm space-y-6"
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
          <div className="space-y-1">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#0F766E]">
              Stream 6 · Promoted Diaspora Businesses
            </p>
            <h2 className="font-serif text-2xl font-bold text-[#0B2523]">
              Jamaica &amp; Diaspora Partner Directory
            </h2>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowBusinessForm((prev) => !prev)}
              className="px-4 py-2.5 rounded-xl bg-[#0B2523] hover:bg-[#133B37] text-white text-xs font-semibold cursor-pointer"
            >
              {showBusinessForm ? 'Close Submission Form' : 'Add Your Business'}
            </button>
            <button
              type="button"
              onClick={() => {
                const adItem = items.find((i) => i.id === 'ad-diaspora-7d');
                if (adItem) openCheckout(adItem);
              }}
              className="px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold cursor-pointer"
            >
              Buy 7-Day Featured Pin ($49)
            </button>
          </div>
        </div>

        {showBusinessForm && (
          <form
            onSubmit={handleSubmitBusiness}
            className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#0F766E]/30 grid grid-cols-1 sm:grid-cols-2 gap-4"
          >
            <div>
              <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                Business / Brand Name
              </label>
              <input
                type="text"
                required
                value={bizName}
                onChange={(e) => setBizName(e.target.value)}
                placeholder="e.g. Ocho Rios Vegan Kitchen"
                className="w-full rounded-xl border border-[#E3DAC9] bg-white px-3.5 py-2 text-sm text-[#0B2523]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                Parish or Diaspora City
              </label>
              <input
                type="text"
                required
                value={bizCity}
                onChange={(e) => setBizCity(e.target.value)}
                placeholder="e.g. Montego Bay, JA or Miami, FL"
                className="w-full rounded-xl border border-[#E3DAC9] bg-white px-3.5 py-2 text-sm text-[#0B2523]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                Business Category
              </label>
              <select
                value={bizCategory}
                onChange={(e) => setBizCategory(e.target.value)}
                className="w-full rounded-xl border border-[#E3DAC9] bg-white px-3.5 py-2 text-sm text-[#0B2523]"
              >
                <option value="Food & Hospitality">Food &amp; Hospitality</option>
                <option value="Events & Promoters">Events &amp; Promoters</option>
                <option value="Travel & Excursions">Travel &amp; Excursions</option>
                <option value="Shipping / Diaspora Services">Shipping / Diaspora Services</option>
                <option value="Music & Studio Services">Music &amp; Studio Services</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                Website (HTTPS) &amp; Handle
              </label>
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="url"
                  value={bizUrl}
                  onChange={(e) => setBizUrl(e.target.value)}
                  placeholder="https://..."
                  className="rounded-xl border border-[#E3DAC9] bg-white px-3 py-2 text-sm text-[#0B2523]"
                />
                <input
                  type="text"
                  value={bizHandle}
                  onChange={(e) => setBizHandle(e.target.value)}
                  placeholder="@Instagram"
                  className="rounded-xl border border-[#E3DAC9] bg-white px-3 py-2 text-sm text-[#0B2523]"
                />
              </div>
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                Short Service Description
              </label>
              <input
                type="text"
                required
                value={bizTagline}
                onChange={(e) => setBizTagline(e.target.value)}
                placeholder="One-line summary of your service for diaspora customers"
                className="w-full rounded-xl border border-[#E3DAC9] bg-white px-3.5 py-2 text-sm text-[#0B2523]"
              />
            </div>
            <div className="sm:col-span-2 flex justify-end">
              <button
                type="submit"
                disabled={isSubmittingBiz}
                className="px-5 py-2.5 rounded-xl bg-[#0F766E] hover:bg-[#0D625B] text-white text-xs font-semibold cursor-pointer disabled:opacity-60"
              >
                {isSubmittingBiz ? 'Submitting...' : 'Submit Directory Listing'}
              </button>
            </div>
          </form>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {businesses.map((biz) => (
            <div
              key={biz.id}
              className="p-5 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex flex-col justify-between space-y-3"
            >
              <div className="space-y-1.5">
                <p className="text-xs font-semibold text-[#0F766E]">
                  {biz.category} · {biz.status}
                </p>
                <h3 className="text-base font-bold text-[#0B2523]">{biz.businessName}</h3>
                <p className="text-xs text-[#526562]">{biz.parishOrCity}</p>
                <p className="text-xs text-[#0B2523] leading-relaxed line-clamp-2">{biz.tagline}</p>
              </div>
              <div className="pt-2 border-t border-[#E3DAC9] flex items-center justify-between text-xs">
                <span className="font-mono text-[#526562]">{biz.contactHandle}</span>
                <a
                  href={biz.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 font-semibold text-[#0F766E] hover:underline"
                >
                  Visit <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Buyer's Saved Order & Pass Receipts in This Browser */}
      {recentOrders.length > 0 && (
        <section className="bg-white border border-[#E3DAC9] rounded-3xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#0B2523]">
              Your Recent Order &amp; Pass Codes
            </h3>
            <span className="text-xs text-[#526562] tabular-nums">
              {recentOrders.length} saved receipts
            </span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {recentOrders.slice(0, 4).map((ord) => (
              <div
                key={ord.id}
                className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] flex items-center justify-between gap-3 text-xs"
              >
                <div className="min-w-0 space-y-0.5">
                  <p className="font-bold text-[#0B2523] truncate">{ord.itemTitle}</p>
                  <p className="text-[#526562] font-mono">
                    {ord.orderNumber} · {ord.fulfillmentCode} ·{' '}
                    <span className="tabular-nums">${(ord.totalCents / 100).toFixed(2)}</span>
                  </p>
                  <p className="text-[11px] text-[#B45309]">{ord.status}</p>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(`${ord.orderNumber} | ${ord.fulfillmentCode}`)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-white border border-[#E3DAC9] text-[#0F766E] font-semibold cursor-pointer shrink-0"
                >
                  {copiedCode === `${ord.orderNumber} | ${ord.fulfillmentCode}` ? (
                    <Check className="w-3.5 h-3.5" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  Copy
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Checkout & Fulfillment Drawer Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Checkout ${selectedItem.title}`}
          className="fixed inset-0 z-50 bg-[#041210]/70 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="bg-white border border-[#E3DAC9] rounded-3xl max-w-lg w-full p-6 sm:p-8 shadow-2xl space-y-5 my-8">
            <div className="flex items-start justify-between gap-4 border-b border-[#E3DAC9] pb-4">
              <div>
                <p className="text-xs font-semibold text-[#0F766E]">{selectedItem.categoryLabel}</p>
                <h3 className="text-xl font-bold text-[#0B2523] mt-0.5">{selectedItem.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedItem(null)}
                aria-label="Close checkout"
                className="p-2 rounded-xl bg-[#FAF7F0] hover:bg-[#EFE8DA] text-[#0B2523] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {orderReceipt ? (
              <div className="space-y-4">
                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-2">
                  <div className="flex items-center gap-2 text-emerald-900 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    Order Reserved: {orderReceipt.orderNumber}
                  </div>
                  <p className="text-xs text-emerald-800 leading-relaxed">
                    {orderReceipt.settlementInstructions}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-2 text-xs">
                  <div className="flex justify-between">
                    <span className="text-[#526562]">Pass / License Code</span>
                    <span className="font-mono font-bold text-[#0B2523]">
                      {orderReceipt.fulfillmentCode}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#526562]">Payment Rail</span>
                    <span className="font-semibold text-[#0B2523]">{orderReceipt.paymentRail}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#526562]">Server-Verified Total</span>
                    <span className="font-bold text-[#0B2523] tabular-nums">
                      ${(orderReceipt.totalCents / 100).toFixed(2)} USD
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#526562]">Status</span>
                    <span className="font-semibold text-[#B45309]">{orderReceipt.status}</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2 pt-2">
                  {orderReceipt.checkoutUrl && (
                    <a
                      href={orderReceipt.checkoutUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#0F766E] text-white text-xs font-semibold"
                    >
                      Continue to Stripe Checkout
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => handleCopy(`${orderReceipt.orderNumber} (${orderReceipt.fulfillmentCode})`)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] text-xs font-semibold cursor-pointer"
                  >
                    <Copy className="w-3.5 h-3.5" />
                    {copiedCode ? 'Copied Reference' : 'Copy Order Ref'}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedItem(null)}
                    className="px-5 py-2.5 rounded-xl bg-[#0B2523] text-white text-xs font-semibold cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmitOrder} className="space-y-4">
                {errorMsg && (
                  <p className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs text-red-700 font-medium">
                    {errorMsg}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                      Option / Variant
                    </label>
                    <select
                      value={selectedVariant}
                      onChange={(e) => setSelectedVariant(e.target.value)}
                      className="w-full rounded-xl border border-[#E3DAC9] bg-[#FAF7F0] px-3 py-2 text-sm text-[#0B2523]"
                    >
                      {selectedItem.variants.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                      Quantity
                    </label>
                    <input
                      type="number"
                      min={1}
                      max={50}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.min(50, Math.max(1, Number(e.target.value) || 1)))}
                      className="w-full rounded-xl border border-[#E3DAC9] bg-[#FAF7F0] px-3 py-2 text-sm text-[#0B2523] tabular-nums"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Full name"
                      className="w-full rounded-xl border border-[#E3DAC9] bg-[#FAF7F0] px-3 py-2 text-sm text-[#0B2523]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                      Receipt Email
                    </label>
                    <input
                      type="email"
                      required
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-[#E3DAC9] bg-[#FAF7F0] px-3 py-2 text-sm text-[#0B2523]"
                    />
                  </div>
                </div>

                {selectedItem.customFieldLabel && (
                  <div>
                    <label className="block text-xs font-semibold text-[#0B2523] mb-1">
                      {selectedItem.customFieldLabel}
                    </label>
                    <input
                      type="text"
                      value={customNotes}
                      onChange={(e) => setCustomNotes(e.target.value)}
                      placeholder={selectedItem.customFieldPlaceholder || 'Fulfillment notes'}
                      className="w-full rounded-xl border border-[#E3DAC9] bg-[#FAF7F0] px-3 py-2 text-sm text-[#0B2523]"
                    />
                  </div>
                )}

                <div>
                  <label className="block text-xs font-semibold text-[#0B2523] mb-1.5">
                    Payment Method
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {(['PayPal', 'Card', 'USDT BEP-20'] as PaymentRailOption[]).map((rail) => (
                      <button
                        key={rail}
                        type="button"
                        onClick={() => setPaymentRail(rail)}
                        className={`py-2 px-3 rounded-xl text-xs font-semibold border cursor-pointer transition-colors ${
                          paymentRail === rail
                            ? 'bg-[#0B2523] text-white border-[#0B2523]'
                            : 'bg-[#FAF7F0] text-[#425754] border-[#E3DAC9] hover:border-[#0F766E]'
                        }`}
                      >
                        {rail}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-[#FAF7F0] border border-[#E3DAC9] space-y-1.5 text-xs">
                  <div className="flex justify-between text-[#526562]">
                    <span>Subtotal ({quantity}x)</span>
                    <span className="tabular-nums">${(checkoutSubtotalCents / 100).toFixed(2)}</span>
                  </div>
                  {checkoutFeeCents > 0 && (
                    <div className="flex justify-between text-[#526562]">
                      <span>Ticketing Verification Fee ({selectedItem.serviceFeePct}%)</span>
                      <span className="tabular-nums">${(checkoutFeeCents / 100).toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between font-bold text-sm text-[#0B2523] pt-1 border-t border-[#E3DAC9]">
                    <span>Total Due</span>
                    <span className="tabular-nums">${(checkoutTotalCents / 100).toFixed(2)} USD</span>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 pt-1">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#526562]">
                    <Lock className="w-3.5 h-3.5 text-[#0F766E]" />
                    Server-verified total · Credits Orize&apos;n Global &amp; BezzlePulse ledger
                  </span>
                  <button
                    type="submit"
                    disabled={isSubmittingOrder}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#D97706] hover:bg-[#B45309] text-white text-sm font-semibold cursor-pointer disabled:opacity-60"
                  >
                    <ShieldCheck className="w-4 h-4" />
                    {isSubmittingOrder ? 'Creating Order...' : 'Confirm Order'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
