/**
 * ============================================================================
 * Orize'n Global × BezzlePulse — 10-Stream Commerce & Revenue Engine
 * ----------------------------------------------------------------------------
 * Platforms    : Orize'n Global & BezzlePulse
 * Organization : BEZZLE BEZZLE ENT. (Saint Thomas, Jamaica)
 * Founder      : Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")
 * ============================================================================
 */

import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import {
  getPublicOrizenCredits,
  maskPrivateDestination,
  recordOrizenConfirmedInflow,
  verifyFounderRequest,
  type OrizenRevenueStream,
} from './orizenMonetization.ts';

export type OpportunityCategoryId =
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

export type PaymentRailOption = 'PayPal' | 'Card' | 'USDT BEP-20';

export interface CommerceCatalogItem {
  id: string;
  category: OpportunityCategoryId;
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
  ledgerStream: OrizenRevenueStream;
  codePrefix: string;
  visualSlot: 'merch' | 'studio' | 'hero' | 'none';
  commissionNote?: string;
}

export interface PromotedBusinessListing {
  id: string;
  businessName: string;
  parishOrCity: string;
  category: string;
  tagline: string;
  websiteUrl: string;
  contactHandle: string;
  status: 'Active Partner' | 'Pending Ad Review';
  createdAtIso: string;
  linkedOrderId?: string;
}

export interface ClashContestant {
  id: string;
  name: string;
  crewOrSound: string;
  parish: string;
  riddimTitle: string;
  votes: number;
  boostPoints: number;
}

export interface CommerceOrder {
  id: string;
  orderNumber: string;
  itemId: string;
  category: OpportunityCategoryId;
  itemTitle: string;
  quantity: number;
  variant: string;
  customNotes: string;
  buyerName: string;
  buyerEmail: string;
  paymentRail: PaymentRailOption;
  subtotalCents: number;
  serviceFeeCents: number;
  totalCents: number;
  fulfillmentCode: string;
  status: 'Pending Payment Verification' | 'Paid & Fulfilled' | 'Cancelled';
  checkoutUrl?: string;
  settlementInstructions: string;
  ledgerEntryId?: string;
  ledgerHash?: string;
  confirmedAtIso?: string;
  createdAtIso: string;
}

interface CommerceStoreState {
  version: number;
  orders: CommerceOrder[];
  promotedBusinesses: PromotedBusinessListing[];
  clashContestants: ClashContestant[];
  updatedAtIso: string;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const COMMERCE_FILE = path.resolve(DATA_DIR, 'orizen-commerce.json');

export const OPPORTUNITY_CATEGORIES: Array<{
  id: OpportunityCategoryId;
  label: string;
  shortLabel: string;
  marginNote: string;
}> = [
  { id: 'merch_pod', label: '1. Brand Merch Capsule (POD)', shortLabel: 'Merch POD', marginNote: 'Zero upfront inventory' },
  { id: 'vip_tickets', label: '2. VIP Event Tickets & QR Passes', shortLabel: 'VIP Tickets', marginNote: 'Price + 8% service fee' },
  { id: 'dubplates_shoutouts', label: '3. Custom Dubplates & Shoutouts', shortLabel: 'Dubplates', marginNote: 'High-margin direct creator service' },
  { id: 'beat_leases', label: '4. Beat Leasing & Stem Store', shortLabel: 'Beat Leases', marginNote: 'Instant ORZ-LIC issuance' },
  { id: 'sync_licensing', label: '5. Sync Licensing Marketplace', shortLabel: 'Sync Licensing', marginNote: 'Commercial, film & creator sync' },
  { id: 'local_ads', label: '6. Diaspora Business Ad Slots', shortLabel: 'Diaspora Ads', marginNote: 'Recurring sponsor placements' },
  { id: 'travel_affiliates', label: '7. Travel, Villas & Excursions', shortLabel: 'Travel & Villas', marginNote: '12%-15% partner commission' },
  { id: 'sponsored_clashes', label: '8. Dance & Sound Clash Tournaments', shortLabel: 'Sound Clashes', marginNote: 'Fan boosts + brand purses' },
  { id: 'artist_promo_bundles', label: '9. Artist Fast-Track & Promo Packs', shortLabel: 'Artist Promo', marginNote: 'Mastering, art & homepage boost' },
  { id: 'vip_memberships', label: '10. VIP Fan & DJ Club', shortLabel: 'VIP Club', marginNote: 'Recurring monthly crate access' },
];

export const COMMERCE_CATALOG: CommerceCatalogItem[] = [
  {
    id: 'merch-bezzle-hoodie',
    category: 'merch_pod',
    categoryLabel: '1. Brand Merch Capsule',
    title: 'BEZZLE BEZZLE ENT. Heavyweight Stage Hoodie',
    subtitle: '420gsm Brushed Fleece · Print-on-Demand Worldwide',
    description:
      'Signature black and burnished gold crest hoodie printed on demand for Kingston, London, Toronto, and NYC supporters.',
    priceCents: 6400,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Ships Worldwide (7–10 days)',
    variants: ['Black / Gold · M', 'Black / Gold · L', 'Black / Gold · XL', 'Black / Gold · 2XL'],
    customFieldLabel: 'Shipping City & Country',
    customFieldPlaceholder: 'e.g. Kingston, Jamaica or Brooklyn, NY',
    ledgerStream: 'stripe_commerce',
    codePrefix: 'ORZ-MERCH',
    visualSlot: 'merch',
  },
  {
    id: 'merch-orizen-tee',
    category: 'merch_pod',
    categoryLabel: '1. Brand Merch Capsule',
    title: "Orize'n Global × BezzlePulse Tropical Studio Tee & Cap Set",
    subtitle: 'Combed Ring-Spun Cotton · Limited Batch Drop',
    description:
      'Breathable Saint Thomas island tee paired with the embroidered emerald crest cap celebrating Orize’n Global & BezzlePulse.',
    priceCents: 4200,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Ships Worldwide (5–9 days)',
    variants: ['Forest Green · M', 'Forest Green · L', 'Cream Canvas · L', 'Cream Canvas · XL'],
    customFieldLabel: 'Shipping City & Country',
    customFieldPlaceholder: 'e.g. Toronto, Canada or London, UK',
    ledgerStream: 'stripe_commerce',
    codePrefix: 'ORZ-MERCH',
    visualSlot: 'none',
  },
  {
    id: 'ticket-negril-vip',
    category: 'vip_tickets',
    categoryLabel: '2. VIP Event Tickets',
    title: 'Negril Sunset Session — Backstage & VIP QR Door Pass',
    subtitle: 'Instant ORZ-PASS Verification · Priority Sound Booth Entry',
    description:
      'Skip general admission lines with a verified QR door code valid for beachfront VIP deck access and complimentary welcome punch.',
    priceCents: 4500,
    serviceFeePct: 8,
    billingCycle: 'one_time',
    deliveryType: 'Digital QR Door Code',
    variants: ['Single VIP Pass ($45 + 8% fee)', 'VIP Table for 2 ($85 base via qty 2)'],
    customFieldLabel: 'Guest Full Name for Door List',
    customFieldPlaceholder: 'Full ID name for VIP check-in',
    ledgerStream: 'stripe_commerce',
    codePrefix: 'ORZ-PASS',
    visualSlot: 'hero',
  },
  {
    id: 'ticket-kingston-clash',
    category: 'vip_tickets',
    categoryLabel: '2. VIP Event Tickets',
    title: 'Kingston Sound Clash Arena — Frontline Ring Pass',
    subtitle: 'Verified Venue QR Entry · Sound System Ringside',
    description:
      'Official frontline entry for weekend selector battles, live dance showcases, and media pit access.',
    priceCents: 3000,
    serviceFeePct: 8,
    billingCycle: 'one_time',
    deliveryType: 'Digital QR Door Code',
    variants: ['Frontline General VIP', 'Sound Crew Ringside'],
    customFieldLabel: 'Guest Full Name for Door List',
    customFieldPlaceholder: 'Name printed on QR pass',
    ledgerStream: 'stripe_commerce',
    codePrefix: 'ORZ-PASS',
    visualSlot: 'none',
  },
  {
    id: 'dubplate-custom-sound',
    category: 'dubplates_shoutouts',
    categoryLabel: '3. Custom Dubplates & Shoutouts',
    title: 'Custom Sound System Dubplate (Vocals + Dry & Wet Stems)',
    subtitle: '48-Hour Studio Turnaround · Personalized Name Drop',
    description:
      'Exclusive custom-voiced dubplate naming your Sound System, DJ handle, or city—delivered as 24-bit WAV + MP3.',
    priceCents: 9500,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: '24-Bit WAV + Acapella Delivery',
    variants: ['DJ Fresh Air Roster Artist', 'Spvzo x Trapaneur Style', 'Classic Roots Chant'],
    customFieldLabel: 'Sound System / DJ Name & Script Notes',
    customFieldPlaceholder: 'e.g. Big up DJ Marcus from Brixton — drop over Owna Gun Riddim',
    ledgerStream: 'paypal_direct',
    codePrefix: 'ORZ-DUB',
    visualSlot: 'studio',
  },
  {
    id: 'dubplate-shoutout',
    category: 'dubplates_shoutouts',
    categoryLabel: '3. Custom Dubplates & Shoutouts',
    title: 'Birthday, Club Event & Viral Dance Crew Shoutout Clip',
    subtitle: 'HD Vertical Video + Audio Drop · 24h Delivery',
    description:
      'Commission a custom video shoutout or dance intro from the BezzlePulse creator roster ready for TikTok, IG Reels, or party screens.',
    priceCents: 3500,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: '1080p MP4 + Audio Drop',
    variants: ['Birthday Celebration Drop', 'Dance Crew Hype Intro', 'Business Grand Opening'],
    customFieldLabel: 'Who Are We Bigging Up?',
    customFieldPlaceholder: 'Recipient name, city, and celebration message',
    ledgerStream: 'paypal_direct',
    codePrefix: 'ORZ-SHOUT',
    visualSlot: 'none',
  },
  {
    id: 'beat-wav-lease',
    category: 'beat_leases',
    categoryLabel: '4. Beat Leasing & Stems',
    title: 'WAV Lease — Owna Gun / Trap-Dancehall Instrumental',
    subtitle: 'Non-Exclusive Commercial Rights · Up to 100k Streams',
    description:
      'Untagged 24-bit WAV instrumental plus instant ORZ-LIC commercial lease certificate for Spotify, Apple Music, and YouTube.',
    priceCents: 3900,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: '24-Bit WAV + Lease Certificate',
    variants: ['Owna Gun Riddim (98 BPM)', 'Rich Faze Riddim (104 BPM)', 'Compass Riddim (95 BPM)'],
    customFieldLabel: 'Recording Artist Stage Name',
    customFieldPlaceholder: 'Artist / Label name for ORZ-LIC certificate',
    ledgerStream: 'stripe_commerce',
    codePrefix: 'ORZ-LIC',
    visualSlot: 'studio',
  },
  {
    id: 'beat-trackout-stems',
    category: 'beat_leases',
    categoryLabel: '4. Beat Leasing & Stems',
    title: 'Unlimited Multi-Track Stems + Exclusive Master Option',
    subtitle: 'Separated Drums, Bassline, Melody & FX Stems',
    description:
      'Full separated studio stems prepared for mixing engineers, unlimited monetized streams, and priority PRO split registration.',
    priceCents: 11900,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Multi-Track ZIP Stems + Unlimited License',
    variants: ['Unlimited Stems ($119)', 'Stems + Mixing Notes ($119)'],
    customFieldLabel: 'Track / Studio Project Title',
    customFieldPlaceholder: 'Project or song title for stems package',
    ledgerStream: 'stripe_commerce',
    codePrefix: 'ORZ-STEMS',
    visualSlot: 'none',
  },
  {
    id: 'sync-creator-license',
    category: 'sync_licensing',
    categoryLabel: '5. Sync Licensing Marketplace',
    title: 'YouTube, Podcast & Documentary One-Stop Sync License',
    subtitle: '100% Master + Publishing Cleared · Content ID Whitelist',
    description:
      'Clear any BEZZLE BEZZLE ENT. catalog master for worldwide YouTube, Twitch, podcast, or docuseries use without Content ID blocks.',
    priceCents: 7500,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Signed One-Stop Sync Clearance',
    variants: ['YouTube / Podcast Channel', 'Independent Documentary'],
    customFieldLabel: 'Channel URL or Production Title',
    customFieldPlaceholder: 'Channel handle for Content ID allowlisting',
    ledgerStream: 'youtube_content_id',
    codePrefix: 'ORZ-SYNC',
    visualSlot: 'none',
  },
  {
    id: 'sync-commercial-brand',
    category: 'sync_licensing',
    categoryLabel: '5. Sync Licensing Marketplace',
    title: 'Commercial Brand Campaign & Film Trailer Sync Clear',
    subtitle: 'Broadcast, Paid Social & OTT Territory Rights',
    description:
      'Expedited master & sync clearance for ad agencies, tourism boards, film trailers, and apparel campaigns.',
    priceCents: 29500,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Master + Sync Cue Sheet & Clearance',
    variants: ['Digital Commercial (12 Mo)', 'Regional Broadcast & OTT'],
    customFieldLabel: 'Brand / Agency & Campaign Name',
    customFieldPlaceholder: 'Company name and target broadcast region',
    ledgerStream: 'brand_sponsorship',
    codePrefix: 'ORZ-SYNC',
    visualSlot: 'none',
  },
  {
    id: 'ad-diaspora-7d',
    category: 'local_ads',
    categoryLabel: '6. Diaspora Business Ads',
    title: 'Promoted Diaspora Business Card — 7-Day Directory Spotlight',
    subtitle: 'Pinned in Diaspora Directory + Official Feed Rotation',
    description:
      'Feature your restaurant, tour van, boutique, freight forwarder, or weekend fete directly to Caribbean diaspora readers.',
    priceCents: 4900,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Live Sponsored Directory Card',
    variants: ['Food & Hospitality', 'Events & Promoters', 'Shipping / Diaspora Services'],
    customFieldLabel: 'Business Name & Tagline',
    customFieldPlaceholder: 'Submit full directory details below or note business name',
    ledgerStream: 'brand_sponsorship',
    codePrefix: 'ORZ-AD7',
    visualSlot: 'none',
  },
  {
    id: 'ad-homepage-30d',
    category: 'local_ads',
    categoryLabel: '6. Diaspora Business Ads',
    title: '30-Day Homepage & Official Feed Banner Campaign',
    subtitle: 'Full-Month Sponsor Banner · UTM Click Tracking',
    description:
      'Prime 30-day brand placement across BezzlePulse Official Feed, Marketplace, and Radio spotlight cards.',
    priceCents: 14900,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: '30-Day Featured Sponsor Slot',
    variants: ['BezzlePulse Homepage', 'Radio + Marketplace Bundle'],
    customFieldLabel: 'Sponsor Website & Promo Headline',
    customFieldPlaceholder: 'Headline + https:// destination link',
    ledgerStream: 'brand_sponsorship',
    codePrefix: 'ORZ-AD30',
    visualSlot: 'none',
  },
  {
    id: 'travel-negril-vip',
    category: 'travel_affiliates',
    categoryLabel: '7. Travel & Villa Commissions',
    title: 'Negril Cliffside Villa & Private MBJ Airport Transfer',
    subtitle: '12% Verified Affiliate Commission Logged to Treasury',
    description:
      'Reserve private airport pickup from Sangster International (MBJ) paired with vetted Negril beachfront/cliffside boutique stays.',
    priceCents: 18500,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Concierge Voucher & Driver Dispatch',
    variants: ['MBJ Round-Trip + Villa Hold', 'Kingston VIP Executive Transfer'],
    customFieldLabel: 'Travel Dates & Party Size',
    customFieldPlaceholder: 'e.g. Jan 18–22 · 4 guests',
    ledgerStream: 'paypal_direct',
    codePrefix: 'ORZ-TRV',
    visualSlot: 'hero',
    commissionNote: '12% partner referral commission routed via Orize’n ledger',
  },
  {
    id: 'travel-ocho-excursion',
    category: 'travel_affiliates',
    categoryLabel: '7. Travel & Villa Commissions',
    title: 'Blue Mountains Coffee Estate & Sound Studio Tour',
    subtitle: '15% Partner Commission · Guided Local Experience',
    description:
      'Full-day Saint Thomas / Blue Mountains cultural excursion finishing with a live studio listening session.',
    priceCents: 9500,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Verified Excursion Pass',
    variants: ['Solo Explorer Pass', 'Duo Tour Package'],
    customFieldLabel: 'Preferred Tour Date',
    customFieldPlaceholder: 'Preferred morning pickup date',
    ledgerStream: 'paypal_direct',
    codePrefix: 'ORZ-TRV',
    visualSlot: 'none',
    commissionNote: '15% partner referral commission routed via Orize’n ledger',
  },
  {
    id: 'clash-power-boost',
    category: 'sponsored_clashes',
    categoryLabel: '8. Dance & Sound Clashes',
    title: 'Sound Clash Fan Power Boost (+50 Official Leaderboard Points)',
    subtitle: 'Supports Prize Purse · Instantly Boosts Chosen Crew on Confirmation',
    description:
      'Put weight behind your favorite Jamaican dance crew or sound system on the live BezzlePulse Clash Leaderboard.',
    priceCents: 1500,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: '+50 Leaderboard Boost Points',
    variants: [
      'Active Dancers (Esty Trio)',
      'Troy Brown "Swagdad"',
      'DJ Fresh Air Sound',
      'Spvzo x Trapaneur Crew',
    ],
    customFieldLabel: 'Shoutout Line for Clash Ticker',
    customFieldPlaceholder: 'Short shoutout displayed for your crew',
    ledgerStream: 'brand_sponsorship',
    codePrefix: 'ORZ-CLASH',
    visualSlot: 'hero',
  },
  {
    id: 'clash-brand-sponsor',
    category: 'sponsored_clashes',
    categoryLabel: '8. Dance & Sound Clashes',
    title: 'Headline Dance / Sound Clash Tournament Co-Sponsor',
    subtitle: 'Prize Purse Billing · Brand Logo on Bracket & Live Broadcast',
    description:
      'Sponsor the monthly BezzlePulse Dance & Sound Clash knockout purse with featured announcer reads and social blast integration.',
    priceCents: 25000,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Tournament Title Co-Sponsor Slot',
    variants: ['Dance Crew Bracket Purse', 'Sound System Clash Purse'],
    customFieldLabel: 'Sponsoring Brand / Crew Name',
    customFieldPlaceholder: 'Brand or label name for clash graphics',
    ledgerStream: 'brand_sponsorship',
    codePrefix: 'ORZ-PURSE',
    visualSlot: 'none',
  },
  {
    id: 'artist-fast-track',
    category: 'artist_promo_bundles',
    categoryLabel: '9. Artist Fast-Track & Promo',
    title: 'Artist Fast-Track Bundle (ISRC Release + Cover Art + Radio Spin)',
    subtitle: '24-Hour Expedited Review · Direct OG Radio Rotation',
    description:
      'Priority distribution prep, custom 3000x3000 square cover polish, ISRC/PRO checklist audit, and guaranteed OG Radio spin placement.',
    priceCents: 5900,
    serviceFeePct: 0,
    billingCycle: 'one_time',
    deliveryType: 'Priority Release & Radio Spin Slot',
    variants: ['Single Fast-Track', 'EP Priority Pack'],
    customFieldLabel: 'Artist Name & Song Title',
    customFieldPlaceholder: 'Track title & streaming/drive link',
    ledgerStream: 'dsp_streaming',
    codePrefix: 'ORZ-PRO',
    visualSlot: 'studio',
  },
  {
    id: 'vip-club-monthly',
    category: 'vip_memberships',
    categoryLabel: '10. VIP Fan & DJ Club',
    title: "Orize'n Global × BezzlePulse VIP Fan & DJ Crate Membership",
    subtitle: '$9.99/mo · Lossless Dub Crates, Unreleased Edits & Ad-Free Perks',
    description:
      'Monthly working-DJ & superfan pass unlocking exclusive 320kbps/WAV sound system drops across Orize’n Global & BezzlePulse, backstage event priority, and 15% merch discount.',
    priceCents: 999,
    serviceFeePct: 0,
    billingCycle: 'monthly',
    deliveryType: 'Instant VIP Club Pass (ORZ-VIP)',
    variants: ['VIP Superfan Monthly ($9.99/mo)', 'Working Selector Crate Tier (qty 2 = $19.98)'],
    customFieldLabel: 'DJ / Member Handle',
    customFieldPlaceholder: 'Your DJ or supporter handle',
    ledgerStream: 'stripe_commerce',
    codePrefix: 'ORZ-VIP',
    visualSlot: 'none',
  },
];

export const STANDALONE_ORIZEN_CODE = `/**
 * Orize'n Global × BezzlePulse — Standalone Monetization, Reconciliation & Ledger Backend
 * Entity: Orize'n Global & BezzlePulse / BEZZLE BEZZLE ENT. (Saint Thomas, Jamaica)
 * Founder Credit: Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")
 */
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';

const CREDITS = {
  platform: "Orize'n Global & BezzlePulse",
  ecosystem: "Orize'n Global × BezzlePulse × BEZZLE BEZZLE ENT.",
  label: 'BEZZLE BEZZLE ENT.',
  founder: 'Joel Samuel Oakley',
  alias: 'Bishmeezy Bezzle Bezzle',
  email: process.env.ORIZEN_FOUNDER_EMAIL || '<REDACTED_FOUNDER_EMAIL>',
  location: 'Saint Thomas, Jamaica',
  adsensePublisherId: 'ca-pub-8228982942202142',
};

const DATA_DIR = path.resolve(process.cwd(), '.data');
const LEDGER_FILE = path.resolve(DATA_DIR, 'orizen-ledger.json');

interface LedgerEntry {
  seq: number;
  id: string;
  idempotencyKey: string;
  timestampIso: string;
  stream: string;
  externalRef: string;
  grossCents: number;
  feeCents: number;
  netCents: number;
  founderCents: number;
  communityCents: number;
  prevHash: string;
  entryHash: string;
}

interface PayoutRequestRecord {
  id: string;
  rail: string;
  destinationMasked: string;
  destinationHash: string;
  amountCents: number;
  status: 'Queued' | 'Settled';
  createdAtIso: string;
}

interface LedgerState {
  totalGrossCents: number;
  founderTreasuryCents: number;
  communityPoolCents: number;
  payoutRequests: PayoutRequestRecord[];
  reconciledExternalIds: string[];
  entries: LedgerEntry[];
}

let writeQueue: Promise<void> = Promise.resolve();
async function withLock<T>(fn: () => Promise<T> | T): Promise<T> {
  const prev = writeQueue;
  let release!: () => void;
  writeQueue = new Promise<void>((resolve) => { release = resolve; });
  await prev;
  try { return await fn(); } finally { release(); }
}

function ensureSafePath(target: string): void {
  if (!path.resolve(target).startsWith(DATA_DIR + path.sep)) throw new Error('Unsafe storage path blocked');
}

function maskPrivate(val: string): string {
  const s = String(val || '').trim();
  if (s.includes('@')) { const [u, d] = s.split('@'); return \`\${u.slice(0, 2)}***@\${(d || '').slice(0, 2)}***\`; }
  if (s.length <= 4) return '****';
  return \`\${'*'.repeat(Math.max(4, s.length - 4))}\${s.slice(-4)}\`;
}

function hashEntry(base: Omit<LedgerEntry, 'entryHash'>): string {
  return crypto.createHash('sha256').update(JSON.stringify(base)).digest('hex');
}

function verifyLedgerChain(state: LedgerState) {
  let expectedPrev = '0'.repeat(64);
  const seen = new Set<string>();
  let grossSum = 0; let founderSum = 0; let communitySum = 0;
  for (let i = 0; i < state.entries.length; i += 1) {
    const e = state.entries[i];
    const { entryHash, ...rest } = e;
    if (e.seq !== i + 1 || e.prevHash !== expectedPrev || entryHash !== hashEntry(rest)) {
      return { valid: false, checkedEntries: state.entries.length, brokenAtSeq: e.seq };
    }
    if (seen.has(e.idempotencyKey) || e.grossCents - e.feeCents !== e.netCents || e.founderCents + e.communityCents !== e.netCents) {
      return { valid: false, checkedEntries: state.entries.length, brokenAtSeq: e.seq };
    }
    seen.add(e.idempotencyKey);
    grossSum += e.grossCents; founderSum += e.founderCents; communitySum += e.communityCents;
    expectedPrev = entryHash;
  }
  const totalsOk = state.totalGrossCents === grossSum && state.founderTreasuryCents === founderSum && state.communityPoolCents === communitySum;
  return { valid: totalsOk, checkedEntries: state.entries.length, headHash: expectedPrev, totalsOk };
}

function createGenesisState(): LedgerState {
  const base: Omit<LedgerEntry, 'entryHash'> = {
    seq: 1, id: 'orizen_genesis_1', idempotencyKey: 'genesis-v1', timestampIso: new Date().toISOString(),
    stream: 'genesis', externalRef: '', grossCents: 0, feeCents: 0, netCents: 0, founderCents: 0, communityCents: 0,
    prevHash: '0'.repeat(64),
  };
  return {
    totalGrossCents: 0, founderTreasuryCents: 0, communityPoolCents: 0,
    payoutRequests: [], reconciledExternalIds: [], entries: [{ ...base, entryHash: hashEntry(base) }],
  };
}

function readStateReadOnly(): { state: LedgerState; persistedOnDisk: boolean } {
  ensureSafePath(LEDGER_FILE);
  if (fs.existsSync(LEDGER_FILE)) {
    return { state: JSON.parse(fs.readFileSync(LEDGER_FILE, 'utf-8')) as LedgerState, persistedOnDisk: true };
  }
  return { state: createGenesisState(), persistedOnDisk: false };
}

function saveState(state: LedgerState): void {
  ensureSafePath(LEDGER_FILE);
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  const tmp = path.resolve(DATA_DIR, \`orizen.\${process.pid}.\${crypto.randomBytes(3).toString('hex')}.tmp\`);
  ensureSafePath(tmp);
  fs.writeFileSync(tmp, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmp, LEDGER_FILE);
}

function requireFounder(req: express.Request, res: express.Response, next: express.NextFunction) {
  const expected = String(process.env.ORIZEN_FOUNDER_API_KEY || '').trim();
  const provided = String(req.headers['x-orizen-founder-key'] || '').trim();
  if (!expected || !provided) return res.status(401).json({ ok: false, error: 'Unauthorized' });
  const a = crypto.createHash('sha256').update(provided).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  if (!crypto.timingSafeEqual(a, b)) return res.status(401).json({ ok: false, error: 'Unauthorized' });
  return next();
}

export function createOrizenApp() {
  const app = express();
  app.use(express.json({ limit: '256kb' }));
  app.get('/api/orizen/credits', (_req, res) => res.json({ ok: true, credits: CREDITS }));

  app.get('/api/orizen/ledger', requireFounder, (_req, res) => {
    const { state, persistedOnDisk } = readStateReadOnly();
    res.json({ ok: true, readOnly: true, persistedOnDisk, credits: CREDITS, integrity: verifyLedgerChain(state), state });
  });

  app.post('/api/orizen/ingest', requireFounder, async (req, res) => {
    const { stream = 'commerce', amountUsd, feeUsd = 0, idempotencyKey, externalRef = '' } = req.body || {};
    const amt = Number(amountUsd);
    if (!Number.isFinite(amt) || amt <= 0) return res.status(400).json({ ok: false, error: 'Invalid USD amount' });
    const out = await withLock(() => {
      const { state } = readStateReadOnly();
      const key = String(idempotencyKey || \`orz_\${Date.now()}_\${crypto.randomBytes(3).toString('hex')}\`);
      const existing = state.entries.find((e) => e.idempotencyKey === key);
      if (existing) return { duplicate: true, entry: existing };
      const grossCents = Math.round(amt * 100);
      const feeCents = Math.min(grossCents, Math.max(0, Math.round(Number(feeUsd || 0) * 100)));
      const netCents = grossCents - feeCents;
      const communityCents = Math.round(netCents * 0.5);
      const founderCents = netCents - communityCents;
      const prev = state.entries[state.entries.length - 1];
      const base: Omit<LedgerEntry, 'entryHash'> = {
        seq: prev.seq + 1, id: \`orz_\${crypto.randomUUID()}\`, idempotencyKey: key, timestampIso: new Date().toISOString(),
        stream: String(stream), externalRef: String(externalRef).slice(0, 100),
        grossCents, feeCents, netCents, founderCents, communityCents, prevHash: prev.entryHash,
      };
      const entry = { ...base, entryHash: hashEntry(base) };
      state.entries.push(entry);
      state.totalGrossCents += grossCents; state.founderTreasuryCents += founderCents; state.communityPoolCents += communityCents;
      saveState(state);
      return { duplicate: false, entry, integrity: verifyLedgerChain(state) };
    });
    return res.status(out.duplicate ? 200 : 201).json({ ok: true, credits: CREDITS, ...out });
  });

  app.post('/api/orizen/reconciliation/statements', requireFounder, async (req, res) => {
    const lines = Array.isArray(req.body?.lines) ? req.body.lines : [];
    const provider = String(req.body?.provider || 'external').slice(0, 40);
    if (!lines.length) return res.status(400).json({ ok: false, error: 'Statement lines required' });
    const results = await withLock(() => {
      const { state } = readStateReadOnly();
      const out = lines.map((l: { externalId: string; stream?: string; grossCents: number; feeCents: number; netCents: number; status?: string }) => {
        const extId = String(l.externalId || '');
        if (l.status !== 'settled') return { externalId: extId, disposition: 'UNSETTLED_EXTERNAL' };
        if (l.grossCents - l.feeCents !== l.netCents) return { externalId: extId, disposition: 'ARITHMETIC_MISMATCH' };
        const hit = state.entries.find((e) => e.externalRef === extId || e.idempotencyKey === extId);
        if (hit) return { externalId: extId, disposition: hit.netCents === l.netCents ? 'MATCHED' : 'AMOUNT_MISMATCH', deltaCents: l.netCents - hit.netCents };
        return { externalId: extId, provider, disposition: 'UNRECORDED_SETTLED_REVENUE', deltaCents: l.netCents };
      });
      return out;
    });
    return res.json({ ok: true, credits: CREDITS, results });
  });

  app.post('/api/orizen/payouts/request', async (req, res) => {
    const { amountUsd, rail = 'PayPal', destination } = req.body || {};
    const amt = Number(amountUsd);
    if (!Number.isFinite(amt) || amt < 0.25 || !destination) return res.status(400).json({ ok: false, error: 'Valid amountUsd and destination required' });
    const record = await withLock(() => {
      const { state } = readStateReadOnly();
      const destStr = String(destination).trim().slice(0, 120);
      const item: PayoutRequestRecord = {
        id: \`req_\${crypto.randomUUID()}\`, rail: String(rail),
        destinationMasked: maskPrivate(destStr),
        destinationHash: crypto.createHash('sha256').update(destStr).digest('hex').slice(0, 16),
        amountCents: Math.round(amt * 100), status: 'Queued', createdAtIso: new Date().toISOString(),
      };
      state.payoutRequests.unshift(item);
      saveState(state);
      return item;
    });
    return res.status(201).json({ ok: true, credits: CREDITS, request: record });
  });

  return app;
}

if (process.env.NODE_ENV !== 'test') {
  const port = Number(process.env.PORT || 3000);
  createOrizenApp().listen(port, () => console.log(\`Orize'n Global listening on :\${port}\`));
}
`;

function ensureSafeCommercePath(targetPath: string): void {
  const resolved = path.resolve(targetPath);
  if (!resolved.startsWith(DATA_DIR + path.sep)) {
    throw new Error('Unsafe storage path blocked');
  }
}

function createInitialCommerceState(): CommerceStoreState {
  const nowIso = new Date().toISOString();
  return {
    version: 1,
    orders: [],
    promotedBusinesses: [
      {
        id: 'biz-yallahs-kitchen',
        businessName: 'Saint Thomas Coastal Grill & Juice Bar',
        parishOrCity: 'Yallahs, Saint Thomas · Jamaica',
        category: 'Food & Hospitality',
        tagline: 'Fresh jerk snapper, cane juice & Friday night acoustic vibes for locals and visitors.',
        websiteUrl: 'https://bezzlepulse.tech/?tab=scenes',
        contactHandle: '@StThomasCoastalGrill',
        status: 'Active Partner',
        createdAtIso: nowIso,
      },
      {
        id: 'biz-kingston-freight',
        businessName: 'Diaspora Express Barrel & Studio Cargo',
        parishOrCity: 'Brooklyn, NY ↔ Kingston, JA',
        category: 'Shipping / Diaspora Services',
        tagline: 'Door-to-wharf barrel shipping, sound equipment freight & express diaspora delivery.',
        websiteUrl: 'https://bezzlepulse.tech/?tab=shuttles',
        contactHandle: '@DiasporaExpressJA',
        status: 'Active Partner',
        createdAtIso: nowIso,
      },
      {
        id: 'biz-negril-sunset-tours',
        businessName: 'Cliffside Horizon Villas & Shuttle',
        parishOrCity: 'Negril, Westmoreland · Jamaica',
        category: 'Travel & Excursions',
        tagline: 'Direct MBJ Sangster transfers and vetted boutique sea-view suites with 24h driver support.',
        websiteUrl: 'https://bezzlepulse.tech/?tab=shuttles',
        contactHandle: '@CliffsideHorizonJA',
        status: 'Active Partner',
        createdAtIso: nowIso,
      },
    ],
    clashContestants: [
      {
        id: 'clash-active-dancers',
        name: 'Active Dancers (Esty Trio)',
        crewOrSound: 'Gibbs Hill, St. Mary',
        parish: 'Saint Mary, Jamaica',
        riddimTitle: 'CRUSH DEM #FullyActive',
        votes: 148,
        boostPoints: 200,
      },
      {
        id: 'clash-troy-swagdad',
        name: 'Troy Brown "Swagdad"',
        crewOrSound: 'Viral TikTok Dance Showcase',
        parish: 'Kingston & Diaspora',
        riddimTitle: 'Swagdad Footwork Anthem',
        votes: 142,
        boostPoints: 150,
      },
      {
        id: 'clash-dj-fresh-air',
        name: 'DJ Fresh Air Sound',
        crewOrSound: 'BEZZLE BEZZLE ENT.',
        parish: 'Saint Thomas, Jamaica',
        riddimTitle: 'Owna Gun Riddim Clash Mix',
        votes: 136,
        boostPoints: 150,
      },
      {
        id: 'clash-spvzo-trapaneur',
        name: 'Spvzo & Trapaneur',
        crewOrSound: 'Orize’n Global Flagship',
        parish: 'Kingston & UK',
        riddimTitle: 'Wicked And Bad (Dubplate Mix)',
        votes: 129,
        boostPoints: 100,
      },
    ],
    updatedAtIso: nowIso,
  };
}

let commerceMutexTail: Promise<void> = Promise.resolve();

async function withCommerceLock<T>(fn: () => Promise<T> | T): Promise<T> {
  const prev = commerceMutexTail;
  let release!: () => void;
  commerceMutexTail = new Promise<void>((resolve) => {
    release = resolve;
  });
  await prev;
  try {
    return await fn();
  } finally {
    release();
  }
}

function readCommerceStateReadOnly(): CommerceStoreState {
  try {
    ensureSafeCommercePath(COMMERCE_FILE);
    if (fs.existsSync(COMMERCE_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(COMMERCE_FILE, 'utf-8')) as CommerceStoreState;
      if (parsed && Array.isArray(parsed.orders) && Array.isArray(parsed.clashContestants)) {
        return parsed;
      }
    }
  } catch {
    // Fall back safely to unpersisted in-memory default
  }
  return createInitialCommerceState();
}

function loadCommerceStateForWrite(): CommerceStoreState {
  const state = readCommerceStateReadOnly();
  if (!fs.existsSync(COMMERCE_FILE)) {
    saveCommerceState(state);
  }
  return state;
}

function saveCommerceState(state: CommerceStoreState): void {
  ensureSafeCommercePath(COMMERCE_FILE);
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = path.resolve(
    DATA_DIR,
    `orizen-commerce.${process.pid}.${crypto.randomBytes(3).toString('hex')}.tmp`,
  );
  ensureSafeCommercePath(tmpFile);
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmpFile, COMMERCE_FILE);
}

function sanitizeHttpsUrl(rawUrl: string): string {
  const clean = String(rawUrl || '').trim();
  if (!clean) return 'https://bezzlepulse.tech';
  try {
    const parsed = new URL(clean.startsWith('http') ? clean : `https://${clean}`);
    if (parsed.protocol !== 'https:') return 'https://bezzlepulse.tech';
    return parsed.toString();
  } catch {
    return 'https://bezzlepulse.tech';
  }
}

function getGatewayStatus() {
  return {
    stripeReady: Boolean(process.env.STRIPE_SECRET_KEY),
    paypalReady: Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET),
    web3Ready: Boolean(
      process.env.WEB3_TREASURY_RPC_URL &&
        process.env.WEB3_TREASURY_SIGNER_KEY &&
        process.env.WEB3_USDC_CONTRACT_ADDRESS,
    ),
  };
}

export function registerCommerceRoutes(app: express.Express): void {
  // Public catalog, promoted diaspora directory, and clash leaderboard (strictly read-only & masked payout details)
  app.get('/api/commerce/catalog', (_req, res) => {
    const state = readCommerceStateReadOnly();
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      credits: getPublicOrizenCredits(),
      categories: OPPORTUNITY_CATEGORIES,
      items: COMMERCE_CATALOG,
      promotedBusinesses: state.promotedBusinesses.slice(0, 30),
      clashContestants: [...state.clashContestants].sort(
        (a, b) => b.votes + b.boostPoints - (a.votes + a.boostPoints),
      ),
      gatewayStatus: getGatewayStatus(),
      paymentDestinationsMasked: {
        paypalMasked: maskPrivateDestination(
          String(process.env.ORIZEN_PAYPAL_EMAIL || 'bottletorch@yahoo.com').trim(),
        ),
        usdtBep20Masked: maskPrivateDestination(
          String(
            process.env.ORIZEN_USDT_BEP20_ADDRESS || '0x1be1F6Cb57a9d6DA8a616A6680F6386f45E15746',
          ).trim(),
        ),
      },
    });
  });

  // Public order creation — server-authoritative pricing in integer cents
  app.post('/api/commerce/orders', async (req, res) => {
    const body = (req.body || {}) as {
      itemId?: string;
      quantity?: number;
      variant?: string;
      customNotes?: string;
      buyerName?: string;
      buyerEmail?: string;
      paymentRail?: PaymentRailOption;
    };

    const item = COMMERCE_CATALOG.find((c) => c.id === String(body.itemId || '').trim());
    if (!item) {
      res.status(400).json({ ok: false, error: 'Selected marketplace item was not found.' });
      return;
    }

    const quantityRaw = Number(body.quantity ?? 1);
    const quantity = Number.isFinite(quantityRaw) ? Math.min(50, Math.max(1, Math.round(quantityRaw))) : 1;

    const buyerName = String(body.buyerName || '').trim().slice(0, 80);
    const buyerEmail = String(body.buyerEmail || '').trim().slice(0, 120);
    if (buyerName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(buyerEmail)) {
      res.status(400).json({
        ok: false,
        error: 'Please provide your name and a valid email address for receipt delivery.',
      });
      return;
    }

    const validRails: PaymentRailOption[] = ['PayPal', 'Card', 'USDT BEP-20'];
    const paymentRail: PaymentRailOption =
      body.paymentRail && validRails.includes(body.paymentRail) ? body.paymentRail : 'PayPal';

    const variant =
      String(body.variant || item.variants[0] || 'Standard')
        .trim()
        .slice(0, 100) || item.variants[0];
    const customNotes = String(body.customNotes || '').trim().slice(0, 260);

    // Authoritative server-side integer cents pricing
    const subtotalCents = item.priceCents * quantity;
    const serviceFeeCents = Math.round((subtotalCents * item.serviceFeePct) / 100);
    const totalCents = subtotalCents + serviceFeeCents;

    const orderNumber = `ORZ-${Date.now().toString(36).toUpperCase().slice(-5)}-${crypto
      .randomBytes(2)
      .toString('hex')
      .toUpperCase()}`;
    const fulfillmentCode = `${item.codePrefix}-${crypto
      .randomBytes(3)
      .toString('hex')
      .toUpperCase()}`;
    const createdAtIso = new Date().toISOString();

    const paypalEmail = String(process.env.ORIZEN_PAYPAL_EMAIL || 'bottletorch@yahoo.com').trim();
    const usdtAddress = String(
      process.env.ORIZEN_USDT_BEP20_ADDRESS || '0x1be1F6Cb57a9d6DA8a616A6680F6386f45E15746',
    ).trim();

    let checkoutUrl: string | undefined;
    const stripeKey = String(process.env.STRIPE_SECRET_KEY || '').trim();
    if (paymentRail === 'Card' && stripeKey) {
      try {
        const origin = process.env.APP_URL || 'https://bezzlepulse.tech';
        const form = new URLSearchParams({
          mode: 'payment',
          success_url: `${origin}/?tab=marketplace&order=${encodeURIComponent(orderNumber)}`,
          cancel_url: `${origin}/?tab=marketplace`,
          customer_email: buyerEmail,
          'line_items[0][price_data][currency]': 'usd',
          'line_items[0][price_data][product_data][name]': `${item.title} (${variant})`,
          'line_items[0][price_data][unit_amount]': String(Math.round(totalCents / quantity)),
          'line_items[0][quantity]': String(quantity),
          'metadata[orderNumber]': orderNumber,
          'metadata[fulfillmentCode]': fulfillmentCode,
        });
        const stripeRes = await fetch('https://api.stripe.com/v1/checkout/sessions', {
          method: 'POST',
          headers: {
            Authorization: `Bearer ${stripeKey}`,
            'Content-Type': 'application/x-www-form-urlencoded',
          },
          body: form.toString(),
          signal: AbortSignal.timeout(8000),
        });
        if (stripeRes.ok) {
          const sJson = (await stripeRes.json()) as { url?: string };
          if (sJson.url) checkoutUrl = sJson.url;
        }
      } catch {
        // Safely fall back to verified order reservation
      }
    }

    const totalUsdLabel = `$${(totalCents / 100).toFixed(2)} USD`;
    const settlementInstructions = checkoutUrl
      ? `Complete Stripe Card Checkout (${totalUsdLabel}) via the link below. Order ${orderNumber} will unlock automatically.`
      : paymentRail === 'USDT BEP-20'
        ? `Send ${totalUsdLabel} (USDT BEP-20 / BNB Chain) to ${usdtAddress} with memo ${orderNumber}. Founder verification unlocks ${fulfillmentCode} and credits the 50/50 ledger.`
        : `Send ${totalUsdLabel} via PayPal to ${paypalEmail} with note "${orderNumber} (${fulfillmentCode})". Once confirmed by Founder, ${fulfillmentCode} activates and credits the 50/50 ledger.`;

    const order: CommerceOrder = {
      id: `ord_${crypto.randomUUID()}`,
      orderNumber,
      itemId: item.id,
      category: item.category,
      itemTitle: item.title,
      quantity,
      variant,
      customNotes,
      buyerName,
      buyerEmail,
      paymentRail,
      subtotalCents,
      serviceFeeCents,
      totalCents,
      fulfillmentCode,
      status: 'Pending Payment Verification',
      checkoutUrl,
      settlementInstructions,
      createdAtIso,
    };

    await withCommerceLock(() => {
      const state = loadCommerceStateForWrite();
      state.orders.unshift(order);
      if (state.orders.length > 500) {
        state.orders = state.orders.slice(0, 500);
      }
      state.updatedAtIso = createdAtIso;
      saveCommerceState(state);
    });

    res.status(201).json({
      ok: true,
      order,
      message: `Order ${orderNumber} created for ${totalUsdLabel} (${order.status}).`,
    });
  });

  // Public community interactions: submit a Diaspora Business ad inquiry or Sound Clash fan vote
  app.post('/api/commerce/listings', async (req, res) => {
    const body = (req.body || {}) as {
      action?: 'submit_business' | 'clash_vote';
      businessName?: string;
      parishOrCity?: string;
      category?: string;
      tagline?: string;
      websiteUrl?: string;
      contactHandle?: string;
      contestantId?: string;
    };

    if (body.action === 'clash_vote') {
      const voteResult = await withCommerceLock(() => {
        const state = loadCommerceStateForWrite();
        const target = state.clashContestants.find((c) => c.id === String(body.contestantId || '').trim());
        if (!target) return null;
        target.votes += 1;
        state.updatedAtIso = new Date().toISOString();
        saveCommerceState(state);
        return {
          name: target.name,
          clashContestants: [...state.clashContestants].sort(
            (a, b) => b.votes + b.boostPoints - (a.votes + a.boostPoints),
          ),
        };
      });
      if (!voteResult) {
        res.status(400).json({ ok: false, error: 'Contestant not found.' });
        return;
      }
      res.json({
        ok: true,
        clashContestants: voteResult.clashContestants,
        message: `Verified fan vote counted for ${voteResult.name}!`,
      });
      return;
    }

    const businessName = String(body.businessName || '').trim().slice(0, 80);
    const parishOrCity = String(body.parishOrCity || '').trim().slice(0, 80);
    const tagline = String(body.tagline || '').trim().slice(0, 180);
    if (businessName.length < 2 || parishOrCity.length < 2 || tagline.length < 6) {
      res.status(400).json({
        ok: false,
        error: 'Business name, parish/city, and a short description are required.',
      });
      return;
    }

    const listing: PromotedBusinessListing = {
      id: `biz_${crypto.randomUUID().slice(0, 8)}`,
      businessName,
      parishOrCity,
      category: String(body.category || 'Diaspora Business').trim().slice(0, 60),
      tagline,
      websiteUrl: sanitizeHttpsUrl(String(body.websiteUrl || '')),
      contactHandle: String(body.contactHandle || '@BezzlePulse').trim().slice(0, 60),
      status: 'Pending Ad Review',
      createdAtIso: new Date().toISOString(),
    };

    const updatedBusinesses = await withCommerceLock(() => {
      const state = loadCommerceStateForWrite();
      state.promotedBusinesses.unshift(listing);
      if (state.promotedBusinesses.length > 60) {
        state.promotedBusinesses = state.promotedBusinesses.slice(0, 60);
      }
      state.updatedAtIso = listing.createdAtIso;
      saveCommerceState(state);
      return state.promotedBusinesses;
    });

    res.status(201).json({
      ok: true,
      listing,
      promotedBusinesses: updatedBusinesses,
      message: `${businessName} added to the Diaspora Directory queue. Pair with a 7-Day or 30-Day Ad Slot to pin live.`,
    });
  });

  // Founder-only: inspect all commerce orders (strictly read-only)
  app.get('/api/commerce/orders', async (req, res) => {
    const founder = await verifyFounderRequest(req);
    if (!founder) {
      res.status(401).json({ ok: false, error: 'Founder authorization required.' });
      return;
    }
    const state = readCommerceStateReadOnly();
    const pendingCents = state.orders
      .filter((o) => o.status === 'Pending Payment Verification')
      .reduce((sum, o) => sum + o.totalCents, 0);
    const confirmedCents = state.orders
      .filter((o) => o.status === 'Paid & Fulfilled')
      .reduce((sum, o) => sum + o.totalCents, 0);

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      orders: state.orders.slice(0, 120),
      summaryUsd: {
        pending: Number((pendingCents / 100).toFixed(2)),
        confirmed: Number((confirmedCents / 100).toFixed(2)),
        totalOrders: state.orders.length,
      },
    });
  });

  // Founder-only: confirm payment on an order & atomically credit Orize'n Global 50/50 SHA-256 ledger
  app.post('/api/commerce/orders/:orderId/confirm', async (req, res) => {
    const founder = await verifyFounderRequest(req);
    if (!founder) {
      res.status(401).json({ ok: false, error: 'Founder authorization required.' });
      return;
    }

    const orderId = String(req.params.orderId || '').trim();
    const outcome = await withCommerceLock(async () => {
      const state = loadCommerceStateForWrite();
      const order = state.orders.find((o) => o.id === orderId || o.orderNumber === orderId);
      if (!order) return { status: 'not_found' as const };

      if (order.status === 'Paid & Fulfilled') {
        return { status: 'duplicate' as const, order };
      }

      const catalogItem = COMMERCE_CATALOG.find((c) => c.id === order.itemId);
      const stream: OrizenRevenueStream =
        catalogItem?.ledgerStream ||
        (order.paymentRail === 'PayPal'
          ? 'paypal_direct'
          : order.paymentRail === 'USDT BEP-20'
            ? 'web3_usdc_bep20'
            : 'stripe_commerce');

      const ledgerRes = await recordOrizenConfirmedInflow({
        stream,
        grossCents: order.totalCents,
        gatewayFeeCents: 0,
        communitySplitPct: 50,
        idempotencyKey: `commerce_order_${order.orderNumber}`,
        externalRef: order.orderNumber,
        description: `${order.itemTitle} x${order.quantity} (${order.orderNumber} · ${order.fulfillmentCode})`,
      });

      if (order.itemId === 'clash-power-boost') {
        const target = state.clashContestants.find((c) =>
          order.variant.toLowerCase().includes(c.name.slice(0, 6).toLowerCase()),
        );
        if (target) {
          target.boostPoints += 50 * order.quantity;
        }
      }

      order.status = 'Paid & Fulfilled';
      order.ledgerEntryId = ledgerRes.entry.id;
      order.ledgerHash = ledgerRes.entry.entryHash;
      order.confirmedAtIso = new Date().toISOString();
      state.updatedAtIso = order.confirmedAtIso;
      saveCommerceState(state);

      return { status: 'confirmed' as const, order, ledgerRes };
    });

    if (outcome.status === 'not_found') {
      res.status(404).json({ ok: false, error: 'Order not found.' });
      return;
    }
    if (outcome.status === 'duplicate') {
      res.json({
        ok: true,
        duplicate: true,
        order: outcome.order,
        message: `Order ${outcome.order.orderNumber} was already confirmed & credited to the Orize'n ledger.`,
      });
      return;
    }

    res.json({
      ok: true,
      order: outcome.order,
      ledgerEntry: outcome.ledgerRes.entry,
      integrity: outcome.ledgerRes.integrity,
      message: `Confirmed ${outcome.order.orderNumber} ($${(outcome.order.totalCents / 100).toFixed(2)}) & credited 50/50 split to Orize'n Global ledger.`,
    });
  });

  // In-app clean Orize'n Global source & all live backend modules (complete, never truncated)
  app.get('/api/orizen/source-code', (_req, res) => {
    const projectRoot = path.resolve(process.cwd());
    const allowedRelativeModules = [
      'api/orizenMonetization.ts',
      'api/commerce.ts',
      'api/clearinghouse.ts',
      'server.ts',
    ];
    const modules = allowedRelativeModules.map((relPath) => {
      const fullPath = path.resolve(projectRoot, relPath);
      if (
        fullPath.startsWith(projectRoot + path.sep) &&
        fs.existsSync(fullPath)
      ) {
        return {
          path: relPath,
          code: fs.readFileSync(fullPath, 'utf-8'),
        };
      }
      return { path: relPath, code: '' };
    });

    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      filename: 'orizen-global-backend.ts',
      credits: getPublicOrizenCredits(),
      code: STANDALONE_ORIZEN_CODE,
      modules: modules.filter((m) => Boolean(m.code)),
    });
  });
}
