/**
 * ============================================================================
 * BezzlePulse & Orize'n Global — High-Speed Progressive Service Worker
 * ----------------------------------------------------------------------------
 * Lightning-fast caching for Smart TVs, Puffin, Mobile, Car Browsers & Tablets.
 * ============================================================================
 */

const CACHE_NAME = 'bezzlepulse-v20261227-fast';
const PRECACHE_SHELL = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon-48.png',
  '/favicon-96.png',
  '/favicon-192.png',
  '/favicon-512.png',
  '/favicon-maskable-512.png',
  '/apple-touch-icon.png',
  '/assets/tv-tile-wide.png',
  '/assets/tv-tile-310x150.png',
  '/assets/tv-recommendation-card.png',
];

// Install: precache the core application shell and immediately activate
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => cache.addAll(PRECACHE_SHELL).catch(() => {}))
      .then(() => self.skipWaiting()),
  );
});

// Activate: clean up outdated cache buckets and take control of all clients
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== CACHE_NAME)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

// Fetch: optimized caching per resource type
self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Bypass media streaming range requests & audio previews so video/audio plays instantly
  if (
    req.headers.has('range') ||
    url.pathname.includes('/api/music/preview') ||
    /\.(mp4|mp3|webm|ogg|m4a)$/i.test(url.pathname)
  ) {
    return;
  }

  // 1. Public JSON API catalog feeds: Stale-While-Revalidate with fast fallback
  const isPublicCatalogApi =
    url.pathname.startsWith('/api/distribution/catalog') ||
    url.pathname.startsWith('/api/distribution/feed.json') ||
    url.pathname.startsWith('/api/commerce/catalog') ||
    url.pathname.startsWith('/api/growth/status') ||
    url.pathname.startsWith('/api/orizen/credits') ||
    url.pathname.startsWith('/feeds/');

  if (isPublicCatalogApi) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        const networkFetch = fetch(req)
          .then((res) => {
            if (res.status === 200) {
              cache.put(req, res.clone());
            }
            return res;
          })
          .catch(() => cached);

        // Return cached immediately if available (<15ms on TVs & cars), update in background
        return cached || networkFetch;
      }),
    );
    return;
  }

  // 2. Static hashed build assets, images, icons & Google fonts: Cache-First
  const isStaticAsset =
    url.pathname.startsWith('/assets/') ||
    /\.(js|css|woff2?|ttf|png|jpe?g|webp|svg|ico)$/i.test(url.pathname) ||
    url.hostname.includes('fonts.googleapis.com') ||
    url.hostname.includes('fonts.gstatic.com');

  if (isStaticAsset) {
    event.respondWith(
      caches.open(CACHE_NAME).then(async (cache) => {
        const cached = await cache.match(req);
        if (cached) return cached;
        try {
          const res = await fetch(req);
          if (res.status === 200 || res.type === 'opaque') {
            cache.put(req, res.clone());
          }
          return res;
        } catch {
          return cached || new Response('Asset unavailable offline', { status: 503 });
        }
      }),
    );
    return;
  }

  // 3. Navigation requests (HTML shell): Network-First with cached fallback
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(req, copy));
          }
          return res;
        })
        .catch(async () => {
          const cached = await caches.match(req);
          if (cached) return cached;
          const fallbackShell = await caches.match('/index.html');
          return fallbackShell || new Response('Offline mode — refresh when connected', {
            status: 200,
            headers: { 'Content-Type': 'text/html; charset=utf-8' },
          });
        }),
    );
  }
});
