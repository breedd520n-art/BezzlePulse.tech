import type { LiveScene } from '../types';

const SCENE_COORDINATES: Record<string, { lat: number; lon: number }> = {
  'negril-cliffside-soundclash': { lat: 18.2794, lon: -78.3536 },
  'portland-beach-bonfire': { lat: 18.1746, lon: -76.4508 },
  'st-ann-cliff-villa': { lat: 18.4074, lon: -77.1031 },
  'miami-diaspora-rooftop': { lat: 25.7907, lon: -80.13 },
  'caribbean-yacht-week': { lat: 18.4762, lon: -77.8939 },
  'kingston-harbour-feast': { lat: 17.9369, lon: -76.8411 },
};

const ROLLING_OFFSETS_HOURS: Record<string, number> = {
  'negril-cliffside-soundclash': 0, // Live now / ongoing beach cam
  'miami-diaspora-rooftop': 3.5,
  'kingston-harbour-feast': 6,
  'portland-beach-bonfire': 20,
  'st-ann-cliff-villa': 38,
  'caribbean-yacht-week': 62,
};

const LIVE_STATUS_ROTATION: Record<string, string[]> = {
  party: ['Live DJ Deck Active', 'Sunset Soundcheck', 'Peak Crowd Energy', 'VIP Cabana Session'],
  event: ['Live Shoreline Set', 'Doors Open · Hosting', 'Acoustic & Percussion Live', 'Evening Gathering'],
  vacation: ['Clear Reef Visibility', 'Docking & Boarding', 'Golden Hour Coastline', 'Island Breeze Active'],
};

function weatherCodeToLabel(code: number): string {
  if (code === 0) return 'Crystal Clear';
  if (code <= 2) return 'Warm Sea Breeze';
  if (code === 3) return 'Tropical Cloud Cover';
  if (code <= 67) return 'Passing Island Shower';
  if (code <= 82) return 'Coastal Rain Shower';
  return 'Tropical Breeze';
}

function formatRollingSchedule(targetMs: number, timezone: string, isLiveNow: boolean, isUserUpload?: boolean): string {
  if (isUserUpload) {
    return 'Creator MP4 Feed · Live Streaming';
  }
  try {
    const dateFmt = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      month: 'short',
      day: 'numeric',
    }).format(new Date(targetMs));
    const timeFmt = new Intl.DateTimeFormat('en-US', {
      timeZone: timezone,
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(targetMs));

    if (isLiveNow) {
      return `Today · ${timeFmt} · Live Feed Active`;
    }
    return `${dateFmt} · ${timeFmt} · Upcoming Feed`;
  } catch {
    return isLiveNow ? 'Live Feed Active' : 'Upcoming Tropical Feed';
  }
}

export function alignAndRefreshScenes(
  scenes: LiveScene[],
  nowMs = Date.now(),
  tickIndex = 0,
): LiveScene[] {
  const nowIso = new Date(nowMs).toISOString();

  return scenes.map((scene, idx) => {
    const offsetHours = ROLLING_OFFSETS_HOURS[scene.id];
    const hasRollingOffset = typeof offsetHours === 'number';
    const targetMs = hasRollingOffset
      ? nowMs + offsetHours * 3600_000
      : new Date(scene.eventDateIso).getTime() || nowMs;

    const isLiveNow = scene.isUserUpload || offsetHours === 0 || targetMs <= nowMs;
    const statuses = LIVE_STATUS_ROTATION[scene.category] || LIVE_STATUS_ROTATION.event;
    const liveStatus = statuses[(tickIndex + idx) % statuses.length];

    // Smooth realistic watcher fluctuation around baseline without wild jumps
    const delta = ((tickIndex + idx * 3) % 7) - 3;
    const baseWatchers = Math.max(24, scene.initialWatchers + delta);

    return {
      ...scene,
      eventDateIso: new Date(targetMs).toISOString(),
      scheduleSummary: formatRollingSchedule(
        targetMs,
        scene.timezone,
        isLiveNow,
        scene.isUserUpload,
      ),
      liveStatus,
      lastUpdatedIso: nowIso,
      initialWatchers: baseWatchers,
    };
  });
}

export async function fetchLiveWeatherUpdates(
  scenes: LiveScene[],
): Promise<Partial<Record<string, { temperatureC: number; windKmh: number; weatherLabel: string }>>> {
  const targets = scenes
    .map((s) => ({ id: s.id, coord: SCENE_COORDINATES[s.id] }))
    .filter((item): item is { id: string; coord: { lat: number; lon: number } } => Boolean(item.coord));

  if (targets.length === 0) return {};

  try {
    const lats = targets.map((t) => t.coord.lat).join(',');
    const lons = targets.map((t) => t.coord.lon).join(',');
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 4500);

    const res = await fetch(
      `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&current=temperature_2m,wind_speed_10m,weather_code`,
      { signal: controller.signal },
    );
    window.clearTimeout(timer);
    if (!res.ok) return {};

    const payload = await res.json();
    const list = Array.isArray(payload) ? payload : [payload];
    const updates: Partial<
      Record<string, { temperatureC: number; windKmh: number; weatherLabel: string }>
    > = {};

    targets.forEach((target, idx) => {
      const entry = list[idx];
      const current = entry?.current;
      if (current && typeof current.temperature_2m === 'number') {
        updates[target.id] = {
          temperatureC: Math.round(current.temperature_2m),
          windKmh: Math.max(4, Math.round(Number(current.wind_speed_10m) || 12)),
          weatherLabel: weatherCodeToLabel(Number(current.weather_code) || 0),
        };
      }
    });

    return updates;
  } catch {
    return {};
  }
}

export function formatRelativeSyncAge(lastUpdatedIso?: string, nowMs = Date.now()): string {
  if (!lastUpdatedIso) return 'Live';
  const diffSec = Math.max(0, Math.floor((nowMs - new Date(lastUpdatedIso).getTime()) / 1000));
  if (diffSec < 5) return 'Updated just now';
  if (diffSec < 60) return `Updated ${diffSec}s ago`;
  const mins = Math.floor(diffSec / 60);
  return `Updated ${mins}m ago`;
}
