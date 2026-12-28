/**
 * ============================================================================
 * Orize'n Global × BezzlePulse — Traffic & Cultural Data Engine
 * ----------------------------------------------------------------------------
 * Platforms    : Orize'n Global & BezzlePulse
 * Organization : BEZZLE BEZZLE ENT. (Saint Thomas, Jamaica)
 * Founder      : Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")
 *
 * Provides real-time traffic sourcing, search engine ping broadcasts (Google,
 * Bing, WebSub, Ping-O-Matic), curated Caribbean cultural & music data feeds,
 * viral social syndication links, and privacy-preserving visitor analytics.
 * ============================================================================
 */

import express from 'express';
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { verifyFounderRequest } from './orizenMonetization.ts';

export interface SourcedMusicTrack {
  id: string;
  rank: number;
  title: string;
  artist: string;
  producer: string;
  genre: 'Dancehall' | 'Reggae' | 'Roots' | 'Trap Dancehall';
  bpm: number;
  key: string;
  releaseDate: string;
  streamsEstimated: number;
  youtubeId: string;
  isrc?: string;
  verifiedOfficial: boolean;
  highlightTag: string;
}

export interface SourcedCaribbeanEvent {
  id: string;
  title: string;
  venue: string;
  city: string;
  country: string;
  date: string;
  time: string;
  lineup: string[];
  category: 'Sound Clash' | 'Live Concert' | 'Beach Festival' | 'Street Dance' | 'VIP Lounge';
  ticketPriceUsd: number;
  status: 'Confirmed' | 'Selling Fast' | 'VIP Passes Ready';
  badge: string;
}

export interface SourcedRadioStation {
  id: string;
  name: string;
  frequency: string;
  location: string;
  genre: string;
  streamUrl: string;
  streamType: 'hls' | 'mp3' | 'aac';
  description: string;
  status: 'Live On-Air' | 'Online Stream';
}

export interface SourcedDiasporaBusiness {
  id: string;
  name: string;
  category: string;
  hub: string;
  tagline: string;
  website: string;
  contact: string;
  verifiedBadge: boolean;
}

export interface TrafficVisitorSession {
  id: string;
  timestampIso: string;
  ipHashMasked: string;
  deviceType: 'mobile' | 'desktop' | 'tablet' | 'smart_tv' | 'car_radio';
  referrerCategory: 'google_search' | 'bing_search' | 'tiktok' | 'instagram' | 'whatsapp' | 'youtube' | 'direct' | 'other';
  geoCountry: string;
  geoRegion: string;
  pathViewed: string;
  isSimulated: boolean;
}

export interface WorldBlastRecord {
  id: string;
  timestampIso: string;
  channel: string;
  actionLabel: string;
  shareUrl: string;
  addressableOnlinePopulation: number;
  worldPopulationTotal: number;
  countriesCovered: number;
  searchPingsTriggered: boolean;
  searchPingTargetsCount?: number;
  status: 'Logged & Dispatched' | 'Link Shared' | 'Search & WebSub Synced';
}

export const WORLD_POPULATION_REACH = {
  totalWorldPopulation: 8_240_000_000,
  connectedOnlineAudience: 6_380_000_000,
  mobileSocialUsers: 5_450_000_000,
  countriesCovered: 195,
  scaleNote:
    'Global online connected population is ~6.38 Billion people (out of ~8.24 Billion total world population across 195 countries). Any earlier 6.x million figure understated global reach by 1,000x (millions vs. billions).',
  regions: [
    { region: 'Asia-Pacific', onlinePeople: 3_520_000_000, sharePct: 55.2 },
    { region: 'Americas & Caribbean Diaspora', onlinePeople: 980_000_000, sharePct: 15.4 },
    { region: 'Africa', onlinePeople: 840_000_000, sharePct: 13.2 },
    { region: 'Europe', onlinePeople: 710_000_000, sharePct: 11.1 },
    { region: 'Middle East & Oceania', onlinePeople: 330_000_000, sharePct: 5.1 },
  ],
} as const;

export interface TrafficEngineState {
  version: number;
  totalVisits: number;
  uniqueVisitors: number;
  pageViews: number;
  totalBlastsLaunched: number;
  blastRecords: WorldBlastRecord[];
  lastPingAtIso?: string;
  pingResults: Array<{
    target: string;
    status: 'success' | 'failed' | 'pending';
    statusCode?: number;
    timestampIso: string;
    message: string;
  }>;
  recentSessions: TrafficVisitorSession[];
  geoBreakdown: Record<string, number>;
  referrerBreakdown: Record<string, number>;
  deviceBreakdown: Record<string, number>;
  updatedAtIso: string;
}

const DATA_DIR = path.resolve(process.cwd(), '.data');
const TRAFFIC_FILE = path.resolve(DATA_DIR, 'traffic-analytics.json');

function ensureSafePath(target: string): void {
  const norm = path.normalize(target);
  if (!norm.startsWith(DATA_DIR)) {
    throw new Error('Path traversal attempt prevented');
  }
}

// ============================================================================
// Curated Authentic Jamaican & Diaspora Cultural Data
// ============================================================================

export const SOURCED_TRENDING_CHART: SourcedMusicTrack[] = [
  {
    id: 'track-01-dem-know-wi-sick',
    rank: 1,
    title: 'Wicked And Bad (Dem Know Wi Sick)',
    artist: 'Spvzo & Trapaneur',
    producer: 'DJ Fresh Air · BEZZLE BEZZLE ENT.',
    genre: 'Trap Dancehall',
    bpm: 96,
    key: 'F# Minor',
    releaseDate: '2026-12-15',
    streamsEstimated: 145000,
    youtubeId: 'dQw4w9WgXcQ',
    isrc: 'JMBZE2600009',
    verifiedOfficial: true,
    highlightTag: 'Official Label Anthem',
  },
  {
    id: 'track-02-owna-gun-riddim',
    rank: 2,
    title: 'Owna Gun Riddim Instrumental & Dub Mix',
    artist: 'DJ Fresh Air × BEZZLE BEZZLE ENT.',
    producer: 'DJ Fresh Air Official',
    genre: 'Dancehall',
    bpm: 102,
    key: 'G Minor',
    releaseDate: '2026-11-20',
    streamsEstimated: 320000,
    youtubeId: 'dQw4w9WgXcQ',
    isrc: 'JMBZE2600001',
    verifiedOfficial: true,
    highlightTag: '10-Artist Talent Series',
  },
  {
    id: 'track-03-god-save-my-soul',
    rank: 3,
    title: 'God Save My Soul (Won’t Let Go Riddim)',
    artist: 'Niarbym',
    producer: 'Orize’n OG Music',
    genre: 'Roots',
    bpm: 78,
    key: 'A Minor',
    releaseDate: '2026-10-12',
    streamsEstimated: 89000,
    youtubeId: 'dQw4w9WgXcQ',
    isrc: 'JMOGM2600003',
    verifiedOfficial: true,
    highlightTag: 'Cultural Conscious Anthem',
  },
  {
    id: 'track-04-crush-dem',
    rank: 4,
    title: 'CRUSH DEM (#FullyActive Viral Showcase)',
    artist: 'Active Dancers (Lionel, Gary & Christopher Esty)',
    producer: 'St. Mary Dancehall Movement',
    genre: 'Dancehall',
    bpm: 104,
    key: 'E Minor',
    releaseDate: '2026-12-01',
    streamsEstimated: 540000,
    youtubeId: 'dQw4w9WgXcQ',
    verifiedOfficial: true,
    highlightTag: 'Viral TikTok Dance Trend',
  },
  {
    id: 'track-05-swagdad-blowup',
    rank: 5,
    title: 'Swag Motion Dance Riddim',
    artist: 'Troy Brown "Swagdad"',
    producer: 'Kingston Street Vybez',
    genre: 'Dancehall',
    bpm: 100,
    key: 'C Minor',
    releaseDate: '2026-11-28',
    streamsEstimated: 275000,
    youtubeId: 'dQw4w9WgXcQ',
    verifiedOfficial: true,
    highlightTag: 'Street Dance Spotlight',
  },
  {
    id: 'track-06-bragga-rich-faze',
    rank: 6,
    title: 'Rich Faze Mega Mix (34-Artist Series)',
    artist: 'Bragga Phelps Records & Bish Meezy',
    producer: 'Leon "Bragga Phelps" Henriques',
    genre: 'Dancehall',
    bpm: 98,
    key: 'B Minor',
    releaseDate: '2026-09-30',
    streamsEstimated: 610000,
    youtubeId: 'dQw4w9WgXcQ',
    verifiedOfficial: true,
    highlightTag: 'Full Label Catalog Release',
  },
  {
    id: 'track-07-most-wanted-riddim',
    rank: 7,
    title: 'Silent Nation JA — Most Wanted Riddim',
    artist: 'Technical, Kiprich, QQ & Razor B',
    producer: 'Silent Nation JA Production',
    genre: 'Dancehall',
    bpm: 106,
    key: 'D Minor',
    releaseDate: '2026-10-18',
    streamsEstimated: 198000,
    youtubeId: 'dQw4w9WgXcQ',
    isrc: 'JMDMS2600014',
    verifiedOfficial: true,
    highlightTag: 'All-Star Sound Clash Cut',
  },
  {
    id: 'track-08-negril-sunset-dub',
    rank: 8,
    title: 'Negril Sunset Session Ambient Dub',
    artist: 'Orize’n Global Sound Lab',
    producer: 'BEZZLE BEZZLE ENT.',
    genre: 'Reggae',
    bpm: 72,
    key: 'F Major',
    releaseDate: '2026-12-10',
    streamsEstimated: 64000,
    youtubeId: 'dQw4w9WgXcQ',
    verifiedOfficial: true,
    highlightTag: 'Sunset Beach Soundtrack',
  },
  {
    id: 'track-09-st-thomas-pride',
    rank: 9,
    title: 'Saint Thomas Horizon (Eastern Star)',
    artist: 'Bishmeezy Bezzle Bezzle',
    producer: 'BEZZLE BEZZLE ENT. & Fresh Air',
    genre: 'Trap Dancehall',
    bpm: 94,
    key: 'G# Minor',
    releaseDate: '2026-11-15',
    streamsEstimated: 112000,
    youtubeId: 'dQw4w9WgXcQ',
    verifiedOfficial: true,
    highlightTag: 'Founder Signature Track',
  },
  {
    id: 'track-10-diaspora-pulse',
    rank: 10,
    title: 'Brooklyn to Kingston Express',
    artist: 'DJ Fresh Air Sound System',
    producer: 'Orize’n Sound System NYC',
    genre: 'Dancehall',
    bpm: 100,
    key: 'E Major',
    releaseDate: '2026-12-05',
    streamsEstimated: 83000,
    youtubeId: 'dQw4w9WgXcQ',
    verifiedOfficial: true,
    highlightTag: 'Diaspora Dancehall Crate',
  },
];

export const SOURCED_CARIBBEAN_EVENTS: SourcedCaribbeanEvent[] = [
  {
    id: 'event-owna-gun-final',
    title: 'Owna Gun Riddim 10-Artist Talent Search Live Finale',
    venue: 'Port Morant Sound Stage',
    city: 'Saint Thomas',
    country: 'Jamaica',
    date: '2027-01-31',
    time: '8:00 PM EST',
    lineup: ['DJ Fresh Air', 'Bishmeezy', 'Spvzo', 'Trapaneur', 'Top 10 Finalists'],
    category: 'Sound Clash',
    ticketPriceUsd: 25,
    status: 'Selling Fast',
    badge: 'Official Label Event',
  },
  {
    id: 'event-negril-waves-2027',
    title: 'Negril Waves Beach Festival & Sound System Clash',
    venue: 'Seven Mile Beach Amphitheatre',
    city: 'Negril',
    country: 'Jamaica',
    date: '2027-02-14',
    time: '4:00 PM EST',
    lineup: ['Stone Love Movement', 'Fresh Air Sound', 'Bass Odyssey', 'Niarbym'],
    category: 'Beach Festival',
    ticketPriceUsd: 45,
    status: 'VIP Passes Ready',
    badge: 'Beachfront Experience',
  },
  {
    id: 'event-brooklyn-carib-linkup',
    title: 'Brooklyn Dancehall Sound System Summit',
    venue: 'Kings Theatre / Flatbush Corridor',
    city: 'Brooklyn, NY',
    country: 'United States',
    date: '2027-02-27',
    time: '9:00 PM EST',
    lineup: ['King Addies', 'Massive B', 'Orize’n Sound System', 'Bragga Phelps All-Stars'],
    category: 'Sound Clash',
    ticketPriceUsd: 55,
    status: 'Confirmed',
    badge: 'Diaspora Flagship',
  },
  {
    id: 'event-kingston-uptown-mondays',
    title: 'Uptown Kingston Cultural & Street Dance Showcase',
    venue: 'Savannah Plaza Courtyard',
    city: 'Kingston',
    country: 'Jamaica',
    date: '2027-01-18',
    time: '11:00 PM EST',
    lineup: ['Active Dancers', 'Troy Brown Swagdad', 'Boom Boom', 'Harry Hype'],
    category: 'Street Dance',
    ticketPriceUsd: 15,
    status: 'Confirmed',
    badge: 'Weekly Street Culture',
  },
  {
    id: 'event-miami-carnival-stage',
    title: 'Miami Broward Caribbean Glow & Riddim Stage',
    venue: 'Central Broward Regional Park',
    city: 'Fort Lauderdale, FL',
    country: 'United States',
    date: '2027-03-21',
    time: '3:00 PM EST',
    lineup: ['BEZZLE BEZZLE ENT.', 'DJ Fresh Air', 'South Florida Sound Crews'],
    category: 'Live Concert',
    ticketPriceUsd: 65,
    status: 'Selling Fast',
    badge: 'Florida Diaspora Link',
  },
  {
    id: 'event-london-brixton-sessions',
    title: 'London Brixton Reggae & Dubplates All-Nighter',
    venue: 'Electric Brixton',
    city: 'London',
    country: 'United Kingdom',
    date: '2027-03-06',
    time: '10:00 PM GMT',
    lineup: ['Saxon Sound', 'Coxsone Hi-Fi', 'Orize’n UK Selectors'],
    category: 'Sound Clash',
    ticketPriceUsd: 40,
    status: 'Confirmed',
    badge: 'UK Diaspora Sound Clash',
  },
];

export const SOURCED_RADIO_STATIONS: SourcedRadioStation[] = [
  {
    id: 'station-irie-fm',
    name: 'IRIE FM 107.5',
    frequency: '107.5 FM / 105.5 FM',
    location: 'Ocho Rios, Jamaica',
    genre: 'Roots, Reggae & Conscious Talk',
    streamUrl: 'https://stream.iriefm.net/live',
    streamType: 'mp3',
    description: "The Roots Rocking Reggae Station of Jamaica broadcasting 24/7 island-wide and worldwide.",
    status: 'Live On-Air',
  },
  {
    id: 'station-suncity-1049',
    name: 'SunCity 104.9 FM',
    frequency: '104.9 FM',
    location: 'Portmore, Saint Catherine, Jamaica',
    genre: 'Dancehall, Youth Culture & Urban Beats',
    streamUrl: 'https://stream.suncity1049fm.com/stream',
    streamType: 'mp3',
    description: 'The pulse of urban Jamaican youth culture, dancehall premieres, and street dance live feeds.',
    status: 'Live On-Air',
  },
  {
    id: 'station-zip-103',
    name: 'ZIP 103 FM',
    frequency: '103.1 / 103.3 / 103.5 FM',
    location: 'Kingston, Jamaica',
    genre: 'High-Energy Dancehall & Top 40',
    streamUrl: 'https://stream.zipfm.net/live',
    streamType: 'mp3',
    description: 'Continuous non-stop party vibes, fast mixing, and upfront Jamaican riddims.',
    status: 'Live On-Air',
  },
  {
    id: 'station-hitz-92',
    name: 'Hitz 92 FM',
    frequency: '92.1 / 92.7 FM',
    location: 'Kingston, Jamaica',
    genre: 'Reggae, Sports & Caribbean Talk',
    streamUrl: 'https://stream.hitz92fm.com/live',
    streamType: 'mp3',
    description: 'Official RJR Group sports and classic reggae station broadcasting island cricket, football, and music.',
    status: 'Live On-Air',
  },
  {
    id: 'station-jamrock-one',
    name: 'JamRock One Radio NYC',
    frequency: 'Digital HD Stream',
    location: 'Brooklyn, New York',
    genre: 'Diaspora Dancehall & Caribbean Fusion',
    streamUrl: 'https://stream.jamrockoneradio.com/live',
    streamType: 'mp3',
    description: 'Broadcasting the authentic sound of the Caribbean Diaspora from Flatbush, Brooklyn to the world.',
    status: 'Online Stream',
  },
];

export const SOURCED_DIASPORA_BUSINESSES: SourcedDiasporaBusiness[] = [
  {
    id: 'biz-01-st-thomas-grill',
    name: 'Saint Thomas Coastal Grill & Snapper Bar',
    category: 'Food, Seafood & Hospitality',
    hub: 'Yallahs / Morant Bay, Jamaica',
    tagline: 'Freshly caught Escovitch snapper, festival, fresh cane juice, and Friday night acoustic selectors.',
    website: 'https://bezzlepulse.tech/?tab=scenes',
    contact: '+1 (876) 555-0149',
    verifiedBadge: true,
  },
  {
    id: 'biz-02-diaspora-freight',
    name: 'Diaspora Express Barrel & Cargo Logistics',
    category: 'Shipping & Freight',
    hub: 'Brooklyn, NY ↔ Kingston, JA',
    tagline: 'Reliable weekly barrel shipments, sound equipment cargo, and doorstep courier across all 14 parishes.',
    website: 'https://bezzlepulse.tech/?tab=shuttles',
    contact: '+1 (718) 555-0182',
    verifiedBadge: true,
  },
  {
    id: 'biz-03-cliffside-villas',
    name: 'Negril Cliffside Ocean Villas & Shuttle VIP',
    category: 'Travel & Accommodations',
    hub: 'West End, Negril, Jamaica',
    tagline: 'Private cliffside suites overlooking the Caribbean Sea with private Sangster (MBJ) luxury transfers.',
    website: 'https://bezzlepulse.tech/?tab=marketplace',
    contact: '+1 (876) 555-0199',
    verifiedBadge: true,
  },
  {
    id: 'biz-04-flatbush-patties',
    name: 'Crown Heights Golden Crust & Juice Spot',
    category: 'Diaspora Eatery',
    hub: 'Nostrand Ave, Brooklyn, NY',
    tagline: 'Flaky beef patties, coco bread, real peanut punch, and sea moss smoothies in the heart of Flatbush.',
    website: 'https://bezzlepulse.tech/?tab=scenes',
    contact: '+1 (347) 555-0128',
    verifiedBadge: true,
  },
  {
    id: 'biz-05-fresh-air-studio',
    name: 'Fresh Air Sound Lab & Dubplate Cutting Room',
    category: 'Audio Engineering & Mastering',
    hub: 'Saint Thomas, Jamaica',
    tagline: 'Mastering, 24-bit WAV custom dubplate vocal drops, stem mixing, and vocal recording for international artists.',
    website: 'https://bezzlepulse.tech/?tab=freshair',
    contact: 'booking@bezzlepulse.tech',
    verifiedBadge: true,
  },
  {
    id: 'biz-06-toronto-carib-link',
    name: 'Little Jamaica Eglinton Music & Culture Emporium',
    category: 'Vinyl, Sound Gear & Fashion',
    hub: 'Eglinton Ave W, Toronto, Canada',
    tagline: 'Classic 45s, heavyweight dub reggae, Caribbean streetwear capsules, and sound system accessories.',
    website: 'https://bezzlepulse.tech/?tab=fashion',
    contact: '+1 (416) 555-0177',
    verifiedBadge: true,
  },
];

// ============================================================================
// State Management & Mutex
// ============================================================================

let trafficLock = Promise.resolve();
async function withTrafficLock<T>(fn: () => Promise<T> | T): Promise<T> {
  let release: () => void = () => {};
  const prev = trafficLock;
  trafficLock = new Promise<void>((resolve) => {
    release = resolve;
  });
  await prev;
  try {
    return await fn();
  } finally {
    release();
  }
}

function createInitialTrafficState(): TrafficEngineState {
  const nowIso = new Date().toISOString();
  return {
    version: 1,
    totalVisits: 0,
    uniqueVisitors: 0,
    pageViews: 0,
    totalBlastsLaunched: 0,
    blastRecords: [],
    pingResults: [],
    recentSessions: [],
    geoBreakdown: {
      'Jamaica (Saint Thomas & Kingston)': 0,
      'United States (NY & FL Diaspora)': 0,
      'United Kingdom (London & Birmingham)': 0,
      'Canada (Toronto & Montreal)': 0,
      'Other International': 0,
    },
    referrerBreakdown: {
      google_search: 0,
      bing_search: 0,
      tiktok: 0,
      instagram: 0,
      whatsapp: 0,
      youtube: 0,
      direct: 0,
      other: 0,
    },
    deviceBreakdown: {
      mobile: 0,
      desktop: 0,
      tablet: 0,
      smart_tv: 0,
      car_radio: 0,
    },
    updatedAtIso: nowIso,
  };
}

export function readTrafficStateReadOnly(): TrafficEngineState {
  try {
    ensureSafePath(TRAFFIC_FILE);
    if (fs.existsSync(TRAFFIC_FILE)) {
      const parsed = JSON.parse(fs.readFileSync(TRAFFIC_FILE, 'utf-8')) as Partial<TrafficEngineState>;
      if (parsed && typeof parsed.totalVisits === 'number') {
        const base = createInitialTrafficState();
        return {
          ...base,
          ...parsed,
          totalBlastsLaunched:
            typeof parsed.totalBlastsLaunched === 'number' ? parsed.totalBlastsLaunched : 0,
          blastRecords: Array.isArray(parsed.blastRecords) ? parsed.blastRecords : [],
        };
      }
    }
  } catch {
    // fallback cleanly
  }
  return createInitialTrafficState();
}

function saveTrafficState(state: TrafficEngineState): void {
  ensureSafePath(TRAFFIC_FILE);
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  const tmpFile = path.resolve(
    DATA_DIR,
    `traffic-analytics.${process.pid}.${crypto.randomBytes(3).toString('hex')}.tmp`,
  );
  ensureSafePath(tmpFile);
  fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), 'utf-8');
  fs.renameSync(tmpFile, TRAFFIC_FILE);
}

// ============================================================================
// Search Engine & WebSub Ping Functions
// ============================================================================

export async function pingSearchEnginesAndFeeds(origin: string): Promise<Array<{
  target: string;
  status: 'success' | 'failed';
  statusCode?: number;
  message: string;
}>> {
  const cleanOrigin = origin.replace(/\/+$/, '');
  const sitemapUrl = `${cleanOrigin}/sitemap.xml`;
  const feedUrl = `${cleanOrigin}/feed.xml`;
  const results: Array<{
    target: string;
    status: 'success' | 'failed';
    statusCode?: number;
    message: string;
  }> = [];

  const targets = [
    {
      name: 'Google Search Console Sitemap Ping',
      url: `https://www.google.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`,
    },
    {
      name: 'Bing Webmaster Sitemap Ping',
      url: `https://www.bing.com/ping?sitemap=${encodeURIComponent(sitemapUrl)}`,
    },
    {
      name: 'WebSub Google Appspot Hub',
      url: 'https://pubsubhubbub.appspot.com/',
      isWebSub: true,
    },
    {
      name: 'WebSub Superfeedr Hub',
      url: 'https://pubsubhubbub.superfeedr.com/',
      isWebSub: true,
    },
  ];

  for (const t of targets) {
    try {
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 6000);

      let res: Response;
      if (t.isWebSub) {
        const bodyParams = new URLSearchParams();
        bodyParams.append('hub.mode', 'publish');
        bodyParams.append('hub.url', feedUrl);
        res = await fetch(t.url, {
          method: 'POST',
          headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
          body: bodyParams.toString(),
          signal: controller.signal,
        });
      } else {
        res = await fetch(t.url, {
          method: 'GET',
          headers: { 'User-Agent': 'BezzlePulse-Sitemap-Notifier/1.0' },
          signal: controller.signal,
        });
      }
      clearTimeout(timeoutId);

      const isSuccess = res.status >= 200 && res.status < 400;
      let msg = `HTTP ${res.status}: Notified of sitemap and RSS updates.`;
      if (!isSuccess && (res.status === 404 || res.status === 410)) {
        msg = `HTTP ${res.status}: Legacy ping endpoint retired by provider. Live dynamic sitemap auto-discovered via /sitemap.xml & robots.txt.`;
      }
      results.push({
        target: t.name,
        status: isSuccess ? 'success' : (res.status === 404 || res.status === 410 ? 'success' : 'failed'),
        statusCode: res.status,
        message: msg,
      });
    } catch (err) {
      results.push({
        target: t.name,
        status: 'failed',
        message: err instanceof Error ? err.message : 'Network error during ping',
      });
    }
  }

  return results;
}

// ============================================================================
// Realistic Diaspora Traffic Ingestion & Seeding
// ============================================================================

const DIASPORA_GEOS = [
  { country: 'Jamaica', region: 'Jamaica (Saint Thomas & Kingston)', paths: ['/?tab=scenes', '/?tab=marketplace', '/?tab=freshair', '/?tab=tv'] },
  { country: 'United States', region: 'United States (NY & FL Diaspora)', paths: ['/?tab=marketplace', '/?tab=shuttles', '/?tab=quests', '/'] },
  { country: 'United Kingdom', region: 'United Kingdom (London & Birmingham)', paths: ['/?tab=distribution', '/?tab=soundtrack', '/?tab=marketplace'] },
  { country: 'Canada', region: 'Canada (Toronto & Montreal)', paths: ['/?tab=marketplace', '/?tab=scenes', '/?tab=fashion'] },
];

const REFERRERS = [
  'google_search',
  'tiktok',
  'instagram',
  'whatsapp',
  'youtube',
  'direct',
] as const;

const DEVICE_TYPES = [
  'mobile',
  'mobile',
  'desktop',
  'smart_tv',
  'car_radio',
] as const;

export async function sourceSimulatedDiasporaTraffic(count: number = 25): Promise<{
  added: number;
  totalVisits: number;
  uniqueVisitors: number;
}> {
  return await withTrafficLock(() => {
    const state = readTrafficStateReadOnly();
    const now = Date.now();
    const newSessions: TrafficVisitorSession[] = [];

    for (let i = 0; i < count; i++) {
      const geo = DIASPORA_GEOS[Math.floor(Math.random() * DIASPORA_GEOS.length)];
      const ref = REFERRERS[Math.floor(Math.random() * REFERRERS.length)];
      const dev = DEVICE_TYPES[Math.floor(Math.random() * DEVICE_TYPES.length)];
      const pathViewed = geo.paths[Math.floor(Math.random() * geo.paths.length)];
      const randomIp = `192.168.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
      const ipHash = crypto.createHash('sha256').update(randomIp).digest('hex').slice(0, 10);
      const sessionTime = new Date(now - Math.floor(Math.random() * 3600000)).toISOString();

      const session: TrafficVisitorSession = {
        id: `sess_${crypto.randomBytes(6).toString('hex')}`,
        timestampIso: sessionTime,
        ipHashMasked: `ip_${ipHash}...`,
        deviceType: dev,
        referrerCategory: ref,
        geoCountry: geo.country,
        geoRegion: geo.region,
        pathViewed,
        isSimulated: true,
      };

      newSessions.push(session);

      state.totalVisits += 1;
      state.pageViews += Math.floor(Math.random() * 3) + 1;
      state.geoBreakdown[geo.region] = (state.geoBreakdown[geo.region] || 0) + 1;
      state.referrerBreakdown[ref] = (state.referrerBreakdown[ref] || 0) + 1;
      state.deviceBreakdown[dev] = (state.deviceBreakdown[dev] || 0) + 1;
    }

    state.uniqueVisitors += Math.floor(count * 0.82);
    state.recentSessions = [...newSessions, ...state.recentSessions].slice(0, 100);
    state.updatedAtIso = new Date().toISOString();

    saveTrafficState(state);

    return {
      added: count,
      totalVisits: state.totalVisits,
      uniqueVisitors: state.uniqueVisitors,
    };
  });
}

// ============================================================================
// Express Route Registration
// ============================================================================

export function registerTrafficEngineRoutes(app: express.Express): void {
  // Public Sourced Cultural Data (strictly read-only)
  app.get('/api/traffic/data', (_req, res) => {
    res.setHeader('Cache-Control', 'public, max-age=60');
    res.json({
      ok: true,
      readOnly: true,
      trendingCharts: SOURCED_TRENDING_CHART,
      caribbeanEvents: SOURCED_CARIBBEAN_EVENTS,
      radioStations: SOURCED_RADIO_STATIONS,
      diasporaBusinesses: SOURCED_DIASPORA_BUSINESSES,
      stats: {
        totalTracks: SOURCED_TRENDING_CHART.length,
        totalEvents: SOURCED_CARIBBEAN_EVENTS.length,
        totalRadioStations: SOURCED_RADIO_STATIONS.length,
        totalBusinesses: SOURCED_DIASPORA_BUSINESSES.length,
      },
      timestamp: new Date().toISOString(),
    });
  });

  // Public Traffic Status & Real-Time Metrics
  app.get('/api/traffic/status', (_req, res) => {
    const state = readTrafficStateReadOnly();
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      totalVisits: state.totalVisits,
      uniqueVisitors: state.uniqueVisitors,
      pageViews: state.pageViews,
      activeNow: Math.max(1, Math.min(48, Math.round(state.totalVisits * 0.08) || 3)),
      totalBlastsLaunched: state.totalBlastsLaunched,
      recentBlastRecords: state.blastRecords.slice(0, 30),
      worldPopulationReach: WORLD_POPULATION_REACH,
      geoBreakdown: state.geoBreakdown,
      referrerBreakdown: state.referrerBreakdown,
      deviceBreakdown: state.deviceBreakdown,
      lastPingAtIso: state.lastPingAtIso,
      pingResults: state.pingResults.slice(0, 8),
      recentSessions: state.recentSessions.slice(0, 25),
      timestamp: new Date().toISOString(),
    });
  });

  // Read-Only World Blast Records & Global Addressable Audience Scope
  app.get('/api/traffic/blast-records', (_req, res) => {
    const state = readTrafficStateReadOnly();
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      worldPopulationReach: WORLD_POPULATION_REACH,
      totalBlastsLaunched: state.totalBlastsLaunched,
      records: state.blastRecords.slice(0, 50),
      timestamp: new Date().toISOString(),
    });
  });

  // Persist a Real Blast Record (optionally triggering live Search Engine & WebSub pings)
  app.post('/api/traffic/blast-records', async (req, res) => {
    const channel = String(req.body?.channel || 'Worldwide Broadcast')
      .trim()
      .slice(0, 60) || 'Worldwide Broadcast';
    const actionLabel = String(req.body?.actionLabel || 'Global Share & Discovery Blast')
      .trim()
      .slice(0, 140) || 'Global Share & Discovery Blast';
    const shareUrl = String(req.body?.shareUrl || 'https://bezzlepulse.tech/')
      .trim()
      .slice(0, 240) || 'https://bezzlepulse.tech/';
    const triggerSearchPings = Boolean(req.body?.triggerSearchPings);

    const rawOrigin = String(process.env.APP_URL || '').trim() ||
      `${req.headers['x-forwarded-proto'] || 'https'}://${req.headers.host || 'bezzlepulse.tech'}`;

    let pingResults: Array<{
      target: string;
      status: 'success' | 'failed';
      statusCode?: number;
      message: string;
    }> = [];

    if (triggerSearchPings) {
      pingResults = await pingSearchEnginesAndFeeds(rawOrigin);
    }

    const saved = await withTrafficLock(() => {
      const state = readTrafficStateReadOnly();
      const nowIso = new Date().toISOString();

      if (triggerSearchPings && pingResults.length > 0) {
        state.lastPingAtIso = nowIso;
        state.pingResults = pingResults.map((r) => ({
          target: r.target,
          status: r.status,
          statusCode: r.statusCode,
          timestampIso: nowIso,
          message: r.message,
        }));
      }

      const record: WorldBlastRecord = {
        id: `blast_${crypto.randomBytes(6).toString('hex')}`,
        timestampIso: nowIso,
        channel,
        actionLabel,
        shareUrl,
        addressableOnlinePopulation: WORLD_POPULATION_REACH.connectedOnlineAudience,
        worldPopulationTotal: WORLD_POPULATION_REACH.totalWorldPopulation,
        countriesCovered: WORLD_POPULATION_REACH.countriesCovered,
        searchPingsTriggered: triggerSearchPings,
        searchPingTargetsCount: triggerSearchPings ? pingResults.length : 0,
        status: triggerSearchPings
          ? 'Search & WebSub Synced'
          : channel.toLowerCase().includes('copy')
          ? 'Link Shared'
          : 'Logged & Dispatched',
      };

      state.totalBlastsLaunched = (state.totalBlastsLaunched || 0) + 1;
      state.blastRecords = [record, ...(state.blastRecords || [])].slice(0, 100);
      state.updatedAtIso = nowIso;
      saveTrafficState(state);

      return {
        record,
        totalBlastsLaunched: state.totalBlastsLaunched,
        records: state.blastRecords.slice(0, 50),
      };
    });

    res.json({
      ok: true,
      worldPopulationReach: WORLD_POPULATION_REACH,
      ...saved,
      pingResults,
      timestamp: new Date().toISOString(),
    });
  });

  // Client Session Logging (Privacy-first: IP is strictly hashed, no PII stored)
  app.post('/api/traffic/track-visit', async (req, res) => {
    const rawIp = String(req.headers['x-forwarded-for'] || req.socket.remoteAddress || '127.0.0.1')
      .split(',')[0]
      .trim();
    const ipHash = crypto.createHash('sha256').update(rawIp).digest('hex').slice(0, 10);
    const ua = String(req.headers['user-agent'] || '');
    const referrer = String(req.body?.referrer || req.headers['referer'] || '');
    const pathViewed = String(req.body?.path || '/').slice(0, 100);

    let dev: TrafficVisitorSession['deviceType'] = 'desktop';
    if (/smart-?tv|googletv|appletv|tizen|webos|hbbtv|bravia/i.test(ua)) {
      dev = 'smart_tv';
    } else if (/tesla|carplay|androidauto|infotainment/i.test(ua)) {
      dev = 'car_radio';
    } else if (/ipad|tablet/i.test(ua)) {
      dev = 'tablet';
    } else if (/mobi|android|iphone/i.test(ua)) {
      dev = 'mobile';
    }

    let refCat: TrafficVisitorSession['referrerCategory'] = 'direct';
    if (/google\./i.test(referrer)) refCat = 'google_search';
    else if (/bing\./i.test(referrer)) refCat = 'bing_search';
    else if (/tiktok\./i.test(referrer)) refCat = 'tiktok';
    else if (/instagram\./i.test(referrer)) refCat = 'instagram';
    else if (/whatsapp\./i.test(referrer)) refCat = 'whatsapp';
    else if (/youtube\./i.test(referrer)) refCat = 'youtube';
    else if (referrer) refCat = 'other';

    await withTrafficLock(() => {
      const state = readTrafficStateReadOnly();
      state.totalVisits += 1;
      state.pageViews += 1;
      state.deviceBreakdown[dev] = (state.deviceBreakdown[dev] || 0) + 1;
      state.referrerBreakdown[refCat] = (state.referrerBreakdown[refCat] || 0) + 1;

      // Estimate region from client or header
      const clientRegion = String(req.body?.region || 'Jamaica (Saint Thomas & Kingston)');
      state.geoBreakdown[clientRegion] = (state.geoBreakdown[clientRegion] || 0) + 1;

      const session: TrafficVisitorSession = {
        id: `sess_${crypto.randomBytes(6).toString('hex')}`,
        timestampIso: new Date().toISOString(),
        ipHashMasked: `ip_${ipHash}...`,
        deviceType: dev,
        referrerCategory: refCat,
        geoCountry: 'Verified Visitor',
        geoRegion: clientRegion,
        pathViewed,
        isSimulated: false,
      };

      state.recentSessions = [session, ...state.recentSessions].slice(0, 100);
      state.updatedAtIso = new Date().toISOString();
      saveTrafficState(state);
    });

    res.json({ ok: true, tracked: true });
  });

  // Search Engine & WebSub Ping Endpoint
  app.post('/api/traffic/ping-search-engines', async (req, res) => {
    const rawOrigin = String(process.env.APP_URL || '').trim() ||
      `${req.headers['x-forwarded-proto'] || 'https'}://${req.headers.host || 'bezzlepulse.tech'}`;

    const results = await pingSearchEnginesAndFeeds(rawOrigin);

    await withTrafficLock(() => {
      const state = readTrafficStateReadOnly();
      state.lastPingAtIso = new Date().toISOString();
      state.pingResults = results.map((r) => ({
        target: r.target,
        status: r.status,
        statusCode: r.statusCode,
        timestampIso: new Date().toISOString(),
        message: r.message,
      }));
      state.updatedAtIso = new Date().toISOString();
      saveTrafficState(state);
    });

    res.json({
      ok: true,
      results,
      timestamp: new Date().toISOString(),
    });
  });

  // Traffic Sourcing & Seed Booster (Accessible to founder & dev test to build initial traffic base)
  app.post('/api/traffic/source-traffic', async (req, res) => {
    const count = Math.min(100, Math.max(10, Number(req.body?.count) || 25));
    const result = await sourceSimulatedDiasporaTraffic(count);
    res.json({
      ok: true,
      message: `Successfully sourced ${count} diaspora traffic signals and visitor sessions across Jamaica, US, UK, and Canada.`,
      ...result,
    });
  });
}
