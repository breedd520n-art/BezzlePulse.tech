import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  Bus,
  Car,
  Check,
  Clock,
  ExternalLink,
  MapPin,
  Minus,
  Navigation,
  Plus,
  ShieldCheck,
  Star,
  Users,
} from 'lucide-react';
import {
  estimateInDriveSuggestedUsd,
  formatUsdAndJmd,
  generateInDriveDriverOffers,
  INDRIVE_DROPOFFS,
  INDRIVE_PICKUP_HUBS,
  JMD_PER_USD,
  TOURIST_SHUTTLES,
} from '../data/transport';
import type {
  InDriveDriverOffer,
  InDriveVehicleTier,
  LiveScene,
  RidePaymentMethod,
  ShuttleCategory,
  TouristShuttleRoute,
  TransportBooking,
} from '../types';

export type TransportSubMode = 'shuttles' | 'indrive';

interface TransportHubViewProps {
  activeScene: LiveScene;
  scenes: LiveScene[];
  bookings: TransportBooking[];
  initialMode?: TransportSubMode;
  liveJmdPerUsd?: number;
  onCreateBooking: (
    booking: Omit<TransportBooking, 'id' | 'userId' | 'createdAt' | 'updatedAt'>,
  ) => Promise<void>;
  onUpdateBookingStatus: (
    bookingId: string,
    status: 'Completed' | 'Cancelled',
  ) => Promise<void>;
}

const VEHICLE_TIERS: InDriveVehicleTier[] = [
  'Economy Sedan',
  'Comfort SUV',
  'Group Minivan (6-Seat)',
];

const PAYMENT_METHODS: RidePaymentMethod[] = [
  'Cash (JMD / USD)',
  'Card',
  'USDC Wallet',
];

export function TransportHubView({
  activeScene,
  scenes,
  bookings,
  initialMode = 'shuttles',
  liveJmdPerUsd,
  onCreateBooking,
  onUpdateBookingStatus,
}: TransportHubViewProps) {
  const activeJmdRate =
    liveJmdPerUsd && liveJmdPerUsd > 0 ? liveJmdPerUsd : JMD_PER_USD;
  const [mode, setMode] = useState<TransportSubMode>(initialMode);
  const [shuttleFilter, setShuttleFilter] = useState<'all' | ShuttleCategory>('all');
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>({});
  const [shuttleSeats, setShuttleSeats] = useState<Record<string, number>>({});
  const [shuttlePayment, setShuttlePayment] = useState<RidePaymentMethod>('Card');
  const [bookingRouteId, setBookingRouteId] = useState<string | null>(null);
  const [heroImgError, setHeroImgError] = useState(false);
  const [cardImgErrors, setCardImgErrors] = useState<Record<string, boolean>>({});

  // inDrive state
  const matchedDropoff =
    INDRIVE_DROPOFFS.find((d) => d.sceneId === activeScene.id) || INDRIVE_DROPOFFS[0];

  const [pickupHubId, setPickupHubId] = useState<string>(INDRIVE_PICKUP_HUBS[0].id);
  const [customPickup, setCustomPickup] = useState('');
  const [dropoffId, setDropoffId] = useState<string>(matchedDropoff.id);
  const [customDropoff, setCustomDropoff] = useState('');
  const [vehicleTier, setVehicleTier] = useState<InDriveVehicleTier>('Comfort SUV');
  const [ridePassengers, setRidePassengers] = useState<number>(2);
  const [ridePayment, setRidePayment] = useState<RidePaymentMethod>('Cash (JMD / USD)');
  const [driverOffers, setDriverOffers] = useState<InDriveDriverOffer[]>([]);
  const [hasRequestedOffers, setHasRequestedOffers] = useState(false);
  const [bookingOfferId, setBookingOfferId] = useState<string | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode]);

  useEffect(() => {
    setHeroImgError(false);
  }, [mode]);

  useEffect(() => {
    const match = INDRIVE_DROPOFFS.find((d) => d.sceneId === activeScene.id);
    if (match) {
      setDropoffId(match.id);
    }
  }, [activeScene.id]);

  const activePickup =
    INDRIVE_PICKUP_HUBS.find((p) => p.id === pickupHubId) || INDRIVE_PICKUP_HUBS[0];
  const activeDropoff =
    INDRIVE_DROPOFFS.find((d) => d.id === dropoffId) || INDRIVE_DROPOFFS[0];

  const suggestedUsd = useMemo(
    () =>
      estimateInDriveSuggestedUsd(
        activePickup.zone,
        activeDropoff.zone,
        vehicleTier,
      ),
    [activePickup.zone, activeDropoff.zone, vehicleTier],
  );

  const [offerUsd, setOfferUsd] = useState<number>(suggestedUsd);

  useEffect(() => {
    setOfferUsd(Math.max(8, Math.round(suggestedUsd * 0.92)));
    setHasRequestedOffers(false);
    setDriverOffers([]);
  }, [suggestedUsd]);

  const filteredShuttles = useMemo(() => {
    if (shuttleFilter === 'all') return TOURIST_SHUTTLES;
    return TOURIST_SHUTTLES.filter((r) => r.category === shuttleFilter);
  }, [shuttleFilter]);

  const activeBookingsCount = bookings.filter(
    (b) => b.status === 'Confirmed' || b.status === 'Driver En Route',
  ).length;

  const totalSpentUsd = bookings
    .filter((b) => b.status !== 'Cancelled')
    .reduce((sum, b) => sum + b.fareUsd, 0);

  const handleBookShuttle = async (route: TouristShuttleRoute) => {
    if (bookingRouteId) return;
    setBookingRouteId(route.id);
    const chosenSlot = selectedSlots[route.id] || route.departureSlots[0];
    const seats = shuttleSeats[route.id] || 1;
    const totalUsd = Number((route.priceUsd * seats).toFixed(2));
    const code = `TP-SH-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      await onCreateBooking({
        mode: 'shuttle',
        title: route.name,
        pickup: route.origin,
        dropoff: route.destination,
        scheduleLabel: chosenSlot,
        passengers: seats,
        fareUsd: totalUsd,
        paymentMethod: shuttlePayment,
        driverOrOperator: route.operatorName,
        vehicleLabel: route.vehicleType,
        confirmationCode: code,
        status: 'Confirmed',
        sceneId: route.pairedSceneId,
      });
    } finally {
      setBookingRouteId(null);
    }
  };

  const handleRequestInDriveOffers = (overrideOffer?: number) => {
    const bid = Math.max(6, Math.round(overrideOffer ?? offerUsd));
    setOfferUsd(bid);
    const offers = generateInDriveDriverOffers({
      userOfferUsd: bid,
      suggestedUsd,
      tier: vehicleTier,
    });
    setDriverOffers(offers);
    setHasRequestedOffers(true);
  };

  const handleAcceptDriverOffer = async (offer: InDriveDriverOffer) => {
    if (bookingOfferId) return;
    setBookingOfferId(offer.id);
    const pickupLabel = customPickup.trim() || activePickup.label;
    const dropoffLabel = customDropoff.trim() || activeDropoff.label;
    const code = `IND-${Math.floor(1000 + Math.random() * 9000)}`;

    try {
      await onCreateBooking({
        mode: 'indrive',
        title: `inDrive ${offer.tier} · ${dropoffLabel.split(',')[0]}`,
        pickup: pickupLabel,
        dropoff: dropoffLabel,
        scheduleLabel: `Pickup in ${offer.etaMinutes} min · PIN ${Math.floor(1000 + Math.random() * 9000)}`,
        passengers: ridePassengers,
        fareUsd: offer.offeredUsd,
        paymentMethod: ridePayment,
        driverOrOperator: `${offer.driverName} (${offer.rating}★)`,
        vehicleLabel: `${offer.vehicleModel} · ${offer.plateTag}`,
        confirmationCode: code,
        status: 'Driver En Route',
        sceneId: activeDropoff.sceneId,
      });
      setHasRequestedOffers(false);
      setDriverOffers([]);
    } finally {
      setBookingOfferId(null);
    }
  };

  const heroImageUrl =
    mode === 'shuttles'
      ? '/src/assets/images/jamaica_tourist_shuttle_coast_1797168706054.jpg'
      : '/src/assets/images/jamaica_indrive_pickup_sunset_1797168706209.jpg';

  return (
    <section className="space-y-8">
      {/* Split Hero Header */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl overflow-hidden shadow-[0_8px_28px_-14px_rgba(11,37,35,0.12)] grid grid-cols-1 lg:grid-cols-12 items-stretch">
        <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-3">
            <p className="text-xs font-medium text-[#0F766E]">
              Jamaica & Diaspora Island Mobility
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#0B2523] tracking-tight text-balance">
              Tourist Shuttles & inDrive Ride Bidding
            </h1>
            <p className="text-sm text-[#526562] leading-relaxed">
              Reserve JUTA & TPDCo licensed airport coaches from Montego Bay (MBJ) and Kingston (NMIA), hop late-night party shuttles, or set your own fare with verified inDrive drivers straight to {activeScene.location}.
            </p>
          </div>

          <div className="space-y-4">
            <div
              role="tablist"
              aria-label="Choose transport service"
              className="inline-flex items-center gap-1 p-1 bg-[#EAE3D4] rounded-xl"
            >
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'shuttles'}
                onClick={() => setMode('shuttles')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'shuttles'
                    ? 'bg-white text-[#0B2523] shadow-xs'
                    : 'text-[#526562] hover:text-[#0B2523]'
                }`}
              >
                <Bus className="w-4 h-4 text-[#0F766E]" />
                Tourist Shuttles
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={mode === 'indrive'}
                onClick={() => setMode('indrive')}
                className={`inline-flex items-center gap-2 px-4 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  mode === 'indrive'
                    ? 'bg-white text-[#0B2523] shadow-xs'
                    : 'text-[#526562] hover:text-[#0B2523]'
                }`}
              >
                <Car className="w-4 h-4 text-[#D97706]" />
                inDrive (Name Your Fare)
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-3 text-xs text-[#526562]">
              <span>Active Event Link: {activeScene.title}</span>
              <span aria-hidden="true">·</span>
              <span className="font-mono-num text-[#0F766E] font-medium">
                +25 XP per confirmed trip
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6 relative min-h-[260px] lg:min-h-full bg-[#071A18]">
          {!heroImgError ? (
            <img
              src={heroImageUrl}
              alt={
                mode === 'shuttles'
                  ? 'Coastal executive tourist shuttle driving along Jamaica highway at sunset'
                  : 'inDrive SUV picking up travelers at a Montego Bay tropical resort at sunset'
              }
              referrerPolicy="no-referrer"
              onError={() => setHeroImgError(true)}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F3530] to-[#071A18] text-[#FAF7F0] p-6">
              <Bus className="w-9 h-9 text-[#F59E0B] mb-2" />
              <p className="font-display text-lg">Jamaica & Diaspora Transfers</p>
            </div>
          )}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#041210]/90 via-[#061816]/45 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-5 flex items-end justify-between gap-4 text-xs text-[#E2F2EF]">
            <div>
              <p className="font-semibold text-white text-sm">
                {mode === 'shuttles'
                  ? 'Licensed Coastal & Event Coaches'
                  : 'Peer-to-Peer Fair Pricing · Zero Surge'}
              </p>
              <p className="text-[#C4DDD9] mt-0.5">
                {mode === 'shuttles'
                  ? 'MBJ · NMIA · Negril · Ocho Rios · Port Antonio · Miami'
                  : 'Propose your USD or JMD fare and pick your driver directly'}
              </p>
            </div>
            <span className="font-mono-num text-[#FBBF24] font-medium shrink-0">
              1 USD ≈ J${activeJmdRate.toFixed(2)}
            </span>
          </div>
        </div>
      </div>

      {/* Full-Width 4-Column Summary Metrics Row */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl px-6 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
        <div>
          <p className="text-xs text-[#526562]">Verified Shuttle Corridors</p>
          <p className="font-mono-num text-xl font-semibold text-[#0B2523] mt-1">
            {TOURIST_SHUTTLES.length} Routes
          </p>
        </div>
        <div>
          <p className="text-xs text-[#526562]">inDrive Pickup Hubs</p>
          <p className="font-mono-num text-xl font-semibold text-[#0B2523] mt-1">
            {INDRIVE_PICKUP_HUBS.length} Hubs
          </p>
        </div>
        <div>
          <p className="text-xs text-[#526562]">Active Passes & Rides</p>
          <p className="font-mono-num text-xl font-semibold text-[#0F766E] mt-1">
            {activeBookingsCount} Active
          </p>
        </div>
        <div>
          <p className="text-xs text-[#526562]">Booked Transit Value</p>
          <p className="font-mono-num text-xl font-semibold text-[#0B2523] mt-1">
            ${totalSpentUsd.toFixed(2)} USD
          </p>
        </div>
      </div>

      {/* MODE 1: TOURIST SHUTTLES */}
      {mode === 'shuttles' && (
        <div className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E3DAC9] pb-4">
            <div className="flex flex-wrap items-center gap-1 p-1 bg-[#EAE3D4] rounded-lg self-start">
              {(
                [
                  { id: 'all', label: 'All Routes' },
                  { id: 'airport', label: 'Airport Transfers' },
                  { id: 'party_express', label: 'Party Express' },
                  { id: 'island_loop', label: 'Island Loop' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setShuttleFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    shuttleFilter === tab.id
                      ? 'bg-white text-[#0B2523] shadow-xs'
                      : 'text-[#526562] hover:text-[#0B2523]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-2 text-xs text-[#526562]">
              <span>Payment:</span>
              <div className="inline-flex items-center gap-1 p-1 bg-[#EAE3D4] rounded-lg">
                {PAYMENT_METHODS.map((pm) => (
                  <button
                    key={pm}
                    type="button"
                    onClick={() => setShuttlePayment(pm)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      shuttlePayment === pm
                        ? 'bg-white text-[#0B2523] shadow-xs'
                        : 'text-[#526562] hover:text-[#0B2523]'
                    }`}
                  >
                    {pm === 'Cash (JMD / USD)' ? 'Cash' : pm}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredShuttles.map((route) => {
              const seats = shuttleSeats[route.id] || 1;
              const chosenSlot =
                selectedSlots[route.id] || route.departureSlots[0];
              const totalUsd = route.priceUsd * seats;
              const isPairedWithActive = route.pairedSceneId === activeScene.id;
              const pairedScene = scenes.find((s) => s.id === route.pairedSceneId);
              const isSubmitting = bookingRouteId === route.id;

              return (
                <article
                  key={route.id}
                  className={`panel-watermark bg-white rounded-2xl overflow-hidden border flex flex-col justify-between transition-all ${
                    isPairedWithActive
                      ? 'border-[#0F766E] ring-2 ring-[#0F766E]/15 shadow-[0_12px_30px_-14px_rgba(15,118,110,0.24)]'
                      : 'border-[#E3DAC9] shadow-[0_2px_10px_-4px_rgba(11,37,35,0.06)]'
                  }`}
                >
                  <div>
                    <div className="relative aspect-[16/9] bg-[#071A18] overflow-hidden">
                      {!cardImgErrors[route.id] ? (
                        <img
                          src={route.imageUrl}
                          alt={route.name}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setCardImgErrors((prev) => ({ ...prev, [route.id]: true }))
                          }
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#0F3530] to-[#071A18] text-[#FAF7F0] p-4">
                          <Bus className="w-7 h-7 text-[#F59E0B] mb-1.5" />
                          <span className="text-xs">{route.corridor}</span>
                        </div>
                      )}
                      <div className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/75 to-transparent" />
                      <div className="absolute inset-x-0 bottom-0 px-4 py-2.5 flex items-center justify-between text-xs text-white font-mono-num">
                        <span>{route.durationMinutes} min trip</span>
                        <span className="text-[#FBBF24] font-semibold">
                          ${route.priceUsd}/seat
                        </span>
                      </div>
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#526562]">
                        <span className="font-semibold text-[#0F766E]">
                          {route.licenseBadge}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{route.seatsAvailable} seats left</span>
                      </div>

                      <h2 className="font-display text-lg font-semibold text-[#0B2523] leading-snug">
                        {route.name}
                      </h2>

                      <p className="text-xs text-[#526562]">
                        {route.operatorName} · {route.vehicleType}
                      </p>

                      <p className="text-sm text-[#314744] leading-relaxed">
                        {route.notes}
                      </p>

                      <p className="text-xs text-[#526562]">
                        Includes: {route.amenities.join(' · ')}
                      </p>

                      {pairedScene && (
                        <p className="text-xs font-medium text-[#0F766E]">
                          Links to: {pairedScene.title}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="px-5 pb-5 pt-3 border-t border-[#EFE9DC] space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      <div>
                        <label className="block text-xs text-[#526562] mb-1">
                          Departure
                        </label>
                        <select
                          value={chosenSlot}
                          onChange={(e) =>
                            setSelectedSlots((prev) => ({
                              ...prev,
                              [route.id]: e.target.value,
                            }))
                          }
                          className="w-full px-2.5 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                        >
                          {route.departureSlots.map((slot) => (
                            <option key={slot} value={slot}>
                              {slot}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs text-[#526562] mb-1">
                          Passengers
                        </label>
                        <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg">
                          <button
                            type="button"
                            aria-label="Decrease seats"
                            onClick={() =>
                              setShuttleSeats((prev) => ({
                                ...prev,
                                [route.id]: Math.max(1, (prev[route.id] || 1) - 1),
                              }))
                            }
                            className="p-1 text-[#0B2523] hover:text-[#0F766E] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="font-mono-num text-xs font-semibold text-[#0B2523]">
                            {seats} {seats === 1 ? 'seat' : 'seats'}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase seats"
                            onClick={() =>
                              setShuttleSeats((prev) => ({
                                ...prev,
                                [route.id]: Math.min(6, (prev[route.id] || 1) + 1),
                              }))
                            }
                            className="p-1 text-[#0B2523] hover:text-[#0F766E] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-3 pt-1">
                      <div>
                        <p className="text-xs text-[#526562]">Total Fare</p>
                        <p className="font-mono-num text-sm font-semibold text-[#0B2523]">
                          {formatUsdAndJmd(totalUsd)}
                        </p>
                      </div>

                      <button
                        type="button"
                        disabled={Boolean(bookingRouteId)}
                        onClick={() => void handleBookShuttle(route)}
                        className="inline-flex items-center gap-1.5 px-4 py-2.5 text-xs font-semibold bg-[#0B2523] text-white rounded-lg hover:bg-[#0F766E] disabled:opacity-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {isSubmitting ? 'Booking...' : 'Book Shuttle Seat'}
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* MODE 2: inDrive PEER-TO-PEER FARE BIDDING */}
      {mode === 'indrive' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left: inDrive Offer Form */}
          <div className="panel-watermark lg:col-span-5 bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                  inDrive Ride Offer
                </h2>
                <p className="text-xs text-[#526562] mt-0.5">
                  Propose your price and pick directly from verified nearby drivers.
                </p>
              </div>
              <a
                href="https://indrive.com/en-jm/city/kingston"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-[#0F766E] hover:underline whitespace-nowrap shrink-0"
              >
                Open inDrive
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="space-y-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  Pickup Hub (Jamaica & Diaspora)
                </label>
                <select
                  value={pickupHubId}
                  onChange={(e) => setPickupHubId(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                >
                  {INDRIVE_PICKUP_HUBS.map((hub) => (
                    <option key={hub.id} value={hub.id}>
                      {hub.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  maxLength={120}
                  value={customPickup}
                  onChange={(e) => setCustomPickup(e.target.value)}
                  placeholder="Optional exact hotel, Airbnb, or street pickup..."
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E]"
                />
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  Drop-Off Event or Venue
                </label>
                <select
                  value={dropoffId}
                  onChange={(e) => setDropoffId(e.target.value)}
                  className="w-full px-3 py-2.5 text-sm bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                >
                  {INDRIVE_DROPOFFS.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.label}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  maxLength={120}
                  value={customDropoff}
                  onChange={(e) => setCustomDropoff(e.target.value)}
                  placeholder="Optional exact drop-off villa or gate..."
                  className="w-full px-3 py-2 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] placeholder:text-[#7E908D] focus:outline-none focus:border-[#0F766E]"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-medium text-[#314744]">
                Vehicle Tier
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                {VEHICLE_TIERS.map((tier) => (
                  <button
                    key={tier}
                    type="button"
                    onClick={() => setVehicleTier(tier)}
                    className={`px-3 py-2 rounded-lg text-xs font-medium border text-left transition-colors cursor-pointer ${
                      vehicleTier === tier
                        ? 'bg-[#0B2523] text-white border-[#0B2523]'
                        : 'bg-[#FAF7F0] text-[#314744] border-[#E3DAC9] hover:border-[#0B2523]'
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  Passengers
                </label>
                <div className="flex items-center justify-between px-3 py-2 bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg">
                  <button
                    type="button"
                    onClick={() => setRidePassengers((p) => Math.max(1, p - 1))}
                    className="p-0.5 text-[#0B2523] cursor-pointer"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="font-mono-num text-sm font-semibold text-[#0B2523]">
                    {ridePassengers}
                  </span>
                  <button
                    type="button"
                    onClick={() => setRidePassengers((p) => Math.min(6, p + 1))}
                    className="p-0.5 text-[#0B2523] cursor-pointer"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-xs font-medium text-[#314744]">
                  Payment
                </label>
                <select
                  value={ridePayment}
                  onChange={(e) =>
                    setRidePayment(e.target.value as RidePaymentMethod)
                  }
                  className="w-full px-3 py-2.5 text-xs bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <option key={pm} value={pm}>
                      {pm}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Fare Bidding Stepper */}
            <div className="pt-4 border-t border-[#EFE9DC] space-y-3">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-[#314744]">
                  Offer Your Fare (USD)
                </span>
                <span className="font-mono-num text-[#526562]">
                  Suggested: ${suggestedUsd} · J${Math.round(suggestedUsd * activeJmdRate).toLocaleString()}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setOfferUsd((prev) => Math.max(6, prev - 2))}
                  className="px-3 py-2.5 text-xs font-mono-num font-semibold bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] hover:border-[#0B2523] cursor-pointer"
                >
                  -$2
                </button>
                <div className="flex-1 relative">
                  <input
                    type="number"
                    min="6"
                    max="1500"
                    value={offerUsd}
                    onChange={(e) =>
                      setOfferUsd(Math.max(6, Number(e.target.value) || 6))
                    }
                    className="w-full px-3 py-2.5 text-base font-mono-num font-semibold text-center bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] focus:outline-none focus:border-[#0F766E]"
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setOfferUsd((prev) => prev + 2)}
                  className="px-3 py-2.5 text-xs font-mono-num font-semibold bg-[#FAF7F0] border border-[#E3DAC9] rounded-lg text-[#0B2523] hover:border-[#0B2523] cursor-pointer"
                >
                  +$2
                </button>
              </div>

              <p className="text-xs font-mono-num text-[#0F766E] text-center">
                Your offer: {formatUsdAndJmd(offerUsd)}
              </p>

              <button
                type="button"
                onClick={() => handleRequestInDriveOffers()}
                className="w-full py-3 px-4 text-sm font-semibold bg-[#D97706] text-white rounded-lg hover:bg-[#B45309] transition-colors cursor-pointer"
              >
                Request inDrive Driver Offers
              </button>
            </div>
          </div>

          {/* Right: Driver Responses & Counter-Offers */}
          <div className="panel-watermark lg:col-span-7 bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#EFE9DC] pb-4">
              <div>
                <h2 className="font-display text-xl font-semibold text-[#0B2523]">
                  Nearby Driver Bids & Counter-Offers
                </h2>
                <p className="text-xs text-[#526562] mt-0.5">
                  {customPickup.trim() || activePickup.label} →{' '}
                  {customDropoff.trim() || activeDropoff.label}
                </p>
              </div>
              {hasRequestedOffers && (
                <button
                  type="button"
                  onClick={() => handleRequestInDriveOffers(offerUsd + 2)}
                  className="px-3 py-1.5 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#0B2523] rounded-lg hover:border-[#0B2523] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Raise Offer +$2 (${offerUsd + 2})
                </button>
              )}
            </div>

            {!hasRequestedOffers ? (
              <div className="py-10 px-4 text-center space-y-3 border border-dashed border-[#E3DAC9] rounded-xl">
                <Navigation className="w-8 h-8 text-[#0F766E] mx-auto" />
                <div className="max-w-md mx-auto space-y-1">
                  <p className="text-sm font-semibold text-[#0B2523]">
                    Ready to broadcast your ${offerUsd} USD fare offer
                  </p>
                  <p className="text-xs text-[#526562] leading-relaxed">
                    Tap Request inDrive Driver Offers to see nearby verified drivers in Jamaica and South Florida accept your price or submit a counter-offer with ETA, rating, and vehicle plate.
                  </p>
                </div>
              </div>
            ) : (
              <div className="divide-y divide-[#EFE9DC]">
                {driverOffers.map((offer) => {
                  const isAccepting = bookingOfferId === offer.id;
                  return (
                    <div
                      key={offer.id}
                      className="py-4 first:pt-1 last:pb-1 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <p className="text-sm font-semibold text-[#0B2523]">
                            {offer.driverName}
                          </p>
                          <span className="inline-flex items-center gap-1 text-xs font-mono-num text-[#B45309] font-medium">
                            <Star className="w-3.5 h-3.5 fill-[#F59E0B] text-[#F59E0B]" />
                            {offer.rating.toFixed(2)} ({offer.tripsCount} trips)
                          </span>
                          <span aria-hidden="true" className="text-[#8DA29E]">·</span>
                          <span className="text-xs text-[#0F766E] font-medium">
                            {offer.acceptsUserOffer
                              ? 'Accepts your offer'
                              : 'Counter-offer'}
                          </span>
                        </div>

                        <p className="text-xs text-[#314744]">
                          {offer.vehicleModel} · Plate {offer.plateTag}
                        </p>

                        <div className="flex flex-wrap items-center gap-3 text-xs text-[#526562]">
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3.5 h-3.5" />
                            {offer.etaMinutes} min away
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1">
                            <ShieldCheck className="w-3.5 h-3.5 text-[#0F766E]" />
                            {offer.verifiedArea}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <div className="text-right">
                          <p className="font-mono-num text-base font-semibold text-[#0B2523]">
                            ${offer.offeredUsd} USD
                          </p>
                          <p className="font-mono-num text-xs text-[#526562]">
                            J${Math.round(offer.offeredUsd * activeJmdRate).toLocaleString()}
                          </p>
                        </div>

                        <button
                          type="button"
                          disabled={Boolean(bookingOfferId)}
                          onClick={() => void handleAcceptDriverOffer(offer)}
                          className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                            offer.acceptsUserOffer
                              ? 'bg-[#0F766E] text-white hover:bg-[#0D625B]'
                              : 'bg-[#0B2523] text-white hover:bg-[#133B37]'
                          }`}
                        >
                          {isAccepting
                            ? 'Confirming...'
                            : `Accept $${offer.offeredUsd}`}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}

      {/* Booked Shuttles & Active inDrive Rides Ledger */}
      <div className="panel-watermark bg-white border border-[#E3DAC9] rounded-2xl p-6 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h2 className="font-display text-xl font-semibold text-[#0B2523]">
              Your Shuttle Passes & inDrive Rides
            </h2>
            <p className="text-xs text-[#526562] mt-0.5">
              Confirmation codes, driver pickup details, and ride status across Jamaica & Diaspora trips
            </p>
          </div>
          <span className="font-mono-num text-xs text-[#526562]">
            {bookings.length} total bookings
          </span>
        </div>

        {bookings.length === 0 ? (
          <div className="py-10 text-center border border-dashed border-[#E3DAC9] rounded-xl space-y-1.5">
            <p className="text-sm font-medium text-[#0B2523]">
              No shuttle seats or inDrive rides booked yet
            </p>
            <p className="text-xs text-[#526562]">
              Reserve a Tourist Shuttle seat above or accept an inDrive driver offer to receive your boarding pass.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-[#E3DAC9] text-xs text-[#526562]">
                  <th className="py-2.5 pr-4 font-medium">Code & Service</th>
                  <th className="py-2.5 pr-4 font-medium">Route & Schedule</th>
                  <th className="py-2.5 pr-4 font-medium">Driver / Operator</th>
                  <th className="py-2.5 pr-4 font-medium text-right">Fare</th>
                  <th className="py-2.5 pr-4 font-medium">Status</th>
                  <th className="py-2.5 font-medium text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#EFE9DC]">
                {bookings.map((b) => {
                  const isActive =
                    b.status === 'Confirmed' || b.status === 'Driver En Route';
                  return (
                    <tr key={b.id} className="hover:bg-[#FCFBF8]">
                      <td className="py-3.5 pr-4">
                        <p className="font-mono-num text-xs font-semibold text-[#0B2523]">
                          {b.confirmationCode}
                        </p>
                        <p className="text-xs text-[#526562] mt-0.5">
                          {b.mode === 'shuttle' ? 'Tourist Shuttle' : 'inDrive'} ·{' '}
                          <span className="inline-flex items-center gap-0.5">
                            <Users className="w-3 h-3" /> {b.passengers}
                          </span>
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 max-w-xs">
                        <p className="text-xs font-medium text-[#0B2523] truncate">
                          {b.pickup} → {b.dropoff}
                        </p>
                        <p className="text-xs text-[#526562] mt-0.5 truncate">
                          <MapPin className="w-3 h-3 inline mr-1 text-[#0F766E]" />
                          {b.scheduleLabel}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4">
                        <p className="text-xs font-medium text-[#0B2523]">
                          {b.driverOrOperator}
                        </p>
                        <p className="text-xs text-[#526562] mt-0.5">
                          {b.vehicleLabel}
                        </p>
                      </td>
                      <td className="py-3.5 pr-4 text-right font-mono-num text-xs">
                        <p className="font-semibold text-[#0B2523]">
                          ${b.fareUsd.toFixed(2)}
                        </p>
                        <p className="text-[#526562]">{b.paymentMethod}</p>
                      </td>
                      <td className="py-3.5 pr-4 text-xs font-medium">
                        <span
                          className={
                            b.status === 'Completed'
                              ? 'text-[#0F766E]'
                              : b.status === 'Cancelled'
                                ? 'text-[#8DA29E]'
                                : 'text-[#D97706]'
                          }
                        >
                          {b.status}
                        </span>
                      </td>
                      <td className="py-3.5 text-right">
                        {isActive ? (
                          <div className="inline-flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() =>
                                void onUpdateBookingStatus(b.id, 'Completed')
                              }
                              className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium bg-[#0F766E] text-white rounded-md hover:bg-[#0D625B] cursor-pointer"
                            >
                              <Check className="w-3 h-3" />
                              Complete
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                void onUpdateBookingStatus(b.id, 'Cancelled')
                              }
                              className="px-2.5 py-1 text-xs font-medium bg-[#FAF7F0] border border-[#E3DAC9] text-[#526562] rounded-md hover:text-[#0B2523] cursor-pointer"
                            >
                              Cancel
                            </button>
                          </div>
                        ) : (
                          <span className="text-xs text-[#8DA29E]">Archived</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
