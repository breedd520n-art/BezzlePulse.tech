import type {
  InDriveDriverOffer,
  InDriveVehicleTier,
  TouristShuttleRoute,
} from '../types';

export const JMD_PER_USD = 156;

export function formatUsdAndJmd(usd: number): string {
  const jmd = Math.round(usd * JMD_PER_USD);
  return `$${usd.toFixed(0)} USD · J$${jmd.toLocaleString()}`;
}

export const TOURIST_SHUTTLES: TouristShuttleRoute[] = [
  {
    id: 'mbj-negril-sunset-express',
    name: 'Montego Bay (MBJ) → Negril West End Express',
    corridor: 'North Coast Hwy A1 · Lucea · Seven Mile',
    category: 'airport',
    origin: 'Sangster Intl Airport (MBJ), Montego Bay',
    destination: 'West End Cliffs & Seven Mile, Negril',
    pairedSceneId: 'negril-cliffside-soundclash',
    vehicleType: 'Mercedes Sprinter Executive Coach',
    operatorName: 'YardLink JUTA Tours',
    licenseBadge: 'JUTA & TPDCo Licensed',
    durationMinutes: 75,
    frequencyLabel: 'Hourly · 7:00 AM – 9:00 PM',
    departureSlots: ['Next Coach · 2:30 PM', 'Sunset Run · 4:30 PM', 'Evening · 7:00 PM'],
    priceUsd: 28,
    seatsAvailable: 9,
    amenities: ['Cold A/C', 'Starlink Wi-Fi', 'USB-C Ports', '2 Bags + Cooler'],
    imageUrl: '/src/assets/images/jamaica_tourist_shuttle_coast_1797168706054.jpg',
    notes:
      'Direct coastal express from MBJ arrivals gate directly to West End cliffside decks and Negril hotels with zero hidden baggage fees.',
  },
  {
    id: 'nmia-port-antonio-cove',
    name: 'Kingston (NMIA) → Port Antonio Cove Coastal Shuttle',
    corridor: 'Harbour View · Morant Bay · Boston Bay',
    category: 'airport',
    origin: 'Norman Manley Intl (NMIA), Kingston',
    destination: 'Port Antonio Coast & Marina',
    pairedSceneId: 'portland-beach-bonfire',
    vehicleType: 'Toyota HiAce High-Roof Tourist Van',
    operatorName: 'Blue Lagoon Transfers JA',
    licenseBadge: 'TPDCo Certified',
    durationMinutes: 120,
    frequencyLabel: 'Twice Daily · Morning & Dusk',
    departureSlots: ['11:00 AM Departure', '3:30 PM Bonfire Run', '6:00 PM Late Transfer'],
    priceUsd: 35,
    seatsAvailable: 6,
    amenities: ['Chilled Jelly Coconut', 'Dual-Zone A/C', 'Surfboard Rack'],
    imageUrl: '/src/assets/images/jamaica_tourist_shuttle_coast_1797168706054.jpg',
    notes:
      'Scenic coastal transfer linking Kingston airport and New Kingston hotels straight to the Portland Beach Bonfire cove.',
  },
  {
    id: 'mbj-ochorios-villa-corridor',
    name: 'Montego Bay (MBJ) → Ocho Rios & St. Ann Ridge',
    corridor: 'Rose Hall · Falmouth · Discovery Bay',
    category: 'airport',
    origin: 'Sangster Intl Airport (MBJ), Montego Bay',
    destination: 'Ocho Rios Ridge, St. Ann',
    pairedSceneId: 'st-ann-cliff-villa',
    vehicleType: 'VIP Resort SUV & Executive Van',
    operatorName: 'Emerald Coast Shuttles',
    licenseBadge: 'JTB Approved Carrier',
    durationMinutes: 90,
    frequencyLabel: 'Every 90 Minutes',
    departureSlots: ['12:00 PM Arrival Coach', '2:00 PM Villa Link', '5:00 PM Sunset Coach'],
    priceUsd: 24,
    seatsAvailable: 11,
    amenities: ['Door-to-Villa Drop', 'Wi-Fi', 'Complimentary Water'],
    imageUrl: '/src/assets/images/jamaica_indrive_pickup_sunset_1797168706209.jpg',
    notes:
      'Drop-off directly at St. Ann ridge villas, Ocho Rios cruise pier, and Dunn’s River coastal resorts.',
  },
  {
    id: 'kingston-port-royal-party-loop',
    name: 'Kingston Harbourfront & Port Royal Party Express',
    corridor: 'New Kingston · Half Way Tree · Port Royal',
    category: 'party_express',
    origin: 'New Kingston Hotel Corridor',
    destination: 'Port Royal Harbourfront Lawn',
    pairedSceneId: 'kingston-harbour-feast',
    vehicleType: '22-Seat Sound-Ready Party Coach',
    operatorName: 'Uptown-Downtown Link JA',
    licenseBadge: 'Verified Event Shuttle',
    durationMinutes: 25,
    frequencyLabel: 'Every 30 Min · 4:30 PM – 2:30 AM',
    departureSlots: ['5:00 PM Sunset Seating', '8:00 PM Acoustic Set', '12:30 AM Return Loop'],
    priceUsd: 15,
    seatsAvailable: 14,
    amenities: ['Verified Late Return', 'A/C Coach', 'Group Seating'],
    imageUrl: '/src/assets/images/jamaica_tourist_shuttle_coast_1797168706054.jpg',
    notes:
      'Guaranteed round-trip pickup after late-night sound sessions so diaspora guests travel smoothly between Port Royal and New Kingston.',
  },
  {
    id: 'negril-cliff-hopper-loop',
    name: 'Negril Seven Mile ↔ West End Cliff Hopper',
    corridor: 'Norman Manley Blvd · Roundabout · West End Rd',
    category: 'island_loop',
    origin: 'Seven Mile Beach Resort Strip',
    destination: 'West End Cliffs Sound Deck',
    pairedSceneId: 'negril-cliffside-soundclash',
    vehicleType: 'Open-Air Tropical Beach Shuttle',
    operatorName: 'West End Sunset Riders',
    licenseBadge: 'Parish Route Licensed',
    durationMinutes: 15,
    frequencyLabel: 'Every 25 Min · Sunset to 2:00 AM',
    departureSlots: ['4:45 PM Golden Hour', '6:30 PM Main Set', '11:30 PM Afterparty'],
    priceUsd: 10,
    seatsAvailable: 16,
    amenities: ['Breezy Open Sides', 'Fast Cliff Access', 'Return Band Included'],
    imageUrl: '/src/assets/images/jamaica_indrive_pickup_sunset_1797168706209.jpg',
    notes:
      'Skip cliff road parking completely—hop straight from Seven Mile resorts to West End sunset sound decks and back.',
  },
  {
    id: 'miami-diaspora-rooftop-sprinter',
    name: 'Miami Intl (MIA) & Wynwood → Miami Beach Rooftop',
    corridor: 'I-195 Julia Tuttle · Collins Ave · South Beach',
    category: 'party_express',
    origin: 'MIA Arrivals / Wynwood Hub',
    destination: 'Miami Beach Rooftop Pool Deck',
    pairedSceneId: 'miami-diaspora-rooftop',
    vehicleType: 'Black Executive Sprinter',
    operatorName: 'Diaspora Transit Miami',
    licenseBadge: 'MDC Passenger Permitted',
    durationMinutes: 30,
    frequencyLabel: 'Every 45 Minutes · Weekend Events',
    departureSlots: ['3:15 PM Day Party Loop', '5:00 PM Live Band Run', '9:30 PM Return'],
    priceUsd: 22,
    seatsAvailable: 8,
    amenities: ['VIP Curb Drop', 'Cold Beverages', 'Luggage Hold'],
    imageUrl: '/src/assets/images/jamaica_indrive_pickup_sunset_1797168706209.jpg',
    notes:
      'Built for weekend flyers landing in South Florida heading straight to the Miami Diaspora Rooftop Pool & Live Set.',
  },
];

export interface PickupHubOption {
  id: string;
  label: string;
  zone: 'montego_bay' | 'kingston' | 'negril' | 'st_ann' | 'portland' | 'miami';
}

export const INDRIVE_PICKUP_HUBS: PickupHubOption[] = [
  { id: 'mbj', label: 'Sangster Intl Airport (MBJ), Montego Bay', zone: 'montego_bay' },
  { id: 'nmia', label: 'Norman Manley Intl (NMIA), Kingston', zone: 'kingston' },
  { id: 'new-kgn', label: 'New Kingston / Knutsford Blvd', zone: 'kingston' },
  { id: 'hwt', label: 'Half Way Tree Transport Hub, Kingston', zone: 'kingston' },
  { id: 'seven-mile', label: 'Negril Seven Mile Craft Market', zone: 'negril' },
  { id: 'ochi-pier', label: 'Ocho Rios Cruise Pier, St. Ann', zone: 'st_ann' },
  { id: 'port-antonio', label: 'Port Antonio Marina, Portland', zone: 'portland' },
  { id: 'mia', label: 'Miami Intl Airport (MIA) Arrivals', zone: 'miami' },
];

export interface DropoffOption {
  id: string;
  label: string;
  sceneId: string;
  zone: PickupHubOption['zone'];
}

export const INDRIVE_DROPOFFS: DropoffOption[] = [
  {
    id: 'drop-negril-deck',
    label: 'West End Cliffs Sunset Deck, Negril',
    sceneId: 'negril-cliffside-soundclash',
    zone: 'negril',
  },
  {
    id: 'drop-portland-cove',
    label: 'Port Antonio Bonfire Cove, Portland',
    sceneId: 'portland-beach-bonfire',
    zone: 'portland',
  },
  {
    id: 'drop-st-ann-villa',
    label: 'Ocho Rios Ridge Infinity Villas, St. Ann',
    sceneId: 'st-ann-cliff-villa',
    zone: 'st_ann',
  },
  {
    id: 'drop-miami-rooftop',
    label: 'Miami Beach Rooftop Pool Deck, FL',
    sceneId: 'miami-diaspora-rooftop',
    zone: 'miami',
  },
  {
    id: 'drop-mobay-yacht',
    label: 'Montego Bay Yacht Pier & Marina',
    sceneId: 'caribbean-yacht-week',
    zone: 'montego_bay',
  },
  {
    id: 'drop-port-royal',
    label: 'Port Royal Harbourfront Lawn, Kingston',
    sceneId: 'kingston-harbour-feast',
    zone: 'kingston',
  },
];

export function estimateInDriveSuggestedUsd(
  pickupZone: PickupHubOption['zone'],
  dropoffZone: PickupHubOption['zone'],
  tier: InDriveVehicleTier,
): number {
  let base = 24;
  if (pickupZone === dropoffZone) {
    base = 14;
  } else if (
    (pickupZone === 'montego_bay' && dropoffZone === 'negril') ||
    (pickupZone === 'negril' && dropoffZone === 'montego_bay')
  ) {
    base = 48;
  } else if (
    (pickupZone === 'montego_bay' && dropoffZone === 'st_ann') ||
    (pickupZone === 'st_ann' && dropoffZone === 'montego_bay')
  ) {
    base = 44;
  } else if (
    (pickupZone === 'kingston' && dropoffZone === 'portland') ||
    (pickupZone === 'portland' && dropoffZone === 'kingston')
  ) {
    base = 58;
  } else if (pickupZone === 'miami' || dropoffZone === 'miami') {
    base = pickupZone === dropoffZone ? 22 : 34;
  } else {
    base = 52;
  }

  const tierMultiplier =
    tier === 'Economy Sedan' ? 1 : tier === 'Comfort SUV' ? 1.25 : 1.5;
  return Math.round(base * tierMultiplier);
}

const VERIFIED_DRIVERS: {
  id: string;
  driverName: string;
  rating: number;
  tripsCount: number;
  vehicleByTier: Record<InDriveVehicleTier, string>;
  platePrefix: string;
  verifiedArea: string;
}[] = [
  {
    id: 'drv-devon',
    driverName: 'Devon Barrett',
    rating: 4.94,
    tripsCount: 642,
    vehicleByTier: {
      'Economy Sedan': '2022 Toyota Axio · Pearl White',
      'Comfort SUV': '2023 Honda CR-V Touring · Silver',
      'Group Minivan (6-Seat)': '2022 Toyota Noah Hybrid · Black',
    },
    platePrefix: 'JA-4821',
    verifiedArea: 'Montego Bay · Negril Corridor',
  },
  {
    id: 'drv-keisha',
    driverName: 'Keisha Morgan',
    rating: 4.98,
    tripsCount: 815,
    vehicleByTier: {
      'Economy Sedan': '2023 Nissan Note e-Power · Charcoal',
      'Comfort SUV': '2024 Toyota RAV4 XLE · Sand',
      'Group Minivan (6-Seat)': '2023 Toyota Voxy · Pearl',
    },
    platePrefix: 'JA-9104',
    verifiedArea: 'Kingston · Port Royal · Portland',
  },
  {
    id: 'drv-andre',
    driverName: 'Andre Reid',
    rating: 4.89,
    tripsCount: 389,
    vehicleByTier: {
      'Economy Sedan': '2021 Honda Grace · Silver',
      'Comfort SUV': '2022 Subaru Forester · Forest Green',
      'Group Minivan (6-Seat)': '2023 Kia Carnival · White',
    },
    platePrefix: 'JA-3376',
    verifiedArea: 'Ocho Rios · St. Ann · North Coast',
  },
  {
    id: 'drv-marcus',
    driverName: 'Marcus Campbell',
    rating: 4.91,
    tripsCount: 510,
    vehicleByTier: {
      'Economy Sedan': '2023 Toyota Corolla Hybrid · White',
      'Comfort SUV': '2024 Mazda CX-50 · Deep Teal',
      'Group Minivan (6-Seat)': '2023 Chrysler Pacifica · Silver',
    },
    platePrefix: 'FL-882R',
    verifiedArea: 'Miami Beach · Kingston Diaspora',
  },
];

export function generateInDriveDriverOffers(params: {
  userOfferUsd: number;
  suggestedUsd: number;
  tier: InDriveVehicleTier;
}): InDriveDriverOffer[] {
  const { userOfferUsd, suggestedUsd, tier } = params;
  const floor1 = Math.max(8, Math.round(suggestedUsd * 0.86));
  const floor2 = Math.max(9, Math.round(suggestedUsd * 0.94));
  const floor3 = Math.max(10, Math.round(suggestedUsd * 1.04));
  const floor4 = Math.max(12, Math.round(suggestedUsd * 1.12));
  const floors = [floor1, floor2, floor3, floor4];

  return VERIFIED_DRIVERS.map((drv, idx) => {
    const minPrice = floors[idx];
    const accepts = userOfferUsd >= minPrice;
    const offeredUsd = accepts ? userOfferUsd : minPrice;
    return {
      id: `${drv.id}-${Date.now()}-${idx}`,
      driverName: drv.driverName,
      rating: drv.rating,
      tripsCount: drv.tripsCount,
      vehicleModel: drv.vehicleByTier[tier],
      plateTag: drv.platePrefix,
      tier,
      etaMinutes: 3 + idx * 2,
      offeredUsd,
      acceptsUserOffer: accepts,
      verifiedArea: drv.verifiedArea,
    };
  });
}
