const ARTIST_META: Record<string, { title: string; description: string }> = {
  bishmeezy: {
    title: 'Bishmeezy — Official BezzlePulse Artist Page',
    description:
      'Stream Bishmeezy official Dancehall releases, music videos, Sound System tracks & island tour drops on BezzlePulse.',
  },
  'money-pallet': {
    title: 'Money Pallet — Official BezzlePulse Artist Page',
    description:
      'Stream Money Pallet official Dancehall releases, music videos & Sound System tracks on BezzlePulse.',
  },
  'short-ghad': {
    title: 'Short Ghad — Official BezzlePulse Artist Page',
    description:
      'Stream Short Ghad official Dancehall tracks, visuals & live street energy on BezzlePulse.',
  },
  'prap-king': {
    title: 'Prap King — Official BezzlePulse Artist Page',
    description:
      'Stream Prap King official Dancehall music, live performance clips & Sound System exclusives on BezzlePulse.',
  },
  vybrant: {
    title: 'Vybrant — Official BezzlePulse Artist Page',
    description:
      'Stream Vybrant official Dancehall releases, videos & riddim features on BezzlePulse.',
  },
  'howie-d': {
    title: 'Howie D — Official BezzlePulse Artist Page',
    description:
      'Stream Howie D official Dancehall tracks, videos & BezzlePulse Sound System rotation.',
  },
  'bosey-d': {
    title: 'Bosey D — Official BezzlePulse Artist Page',
    description:
      'Stream Bosey D official Dancehall music, visuals & island sessions on BezzlePulse.',
  },
  'dizzle-ja': {
    title: 'Dizzle JA — Official BezzlePulse Artist Page',
    description:
      'Stream Dizzle JA official Dancehall tracks, live reels & Sound System exclusives on BezzlePulse.',
  },
  kemikal: {
    title: 'Kemikal — Official BezzlePulse Artist Page',
    description:
      'Stream Kemikal official Dancehall videos ("Rattatat", "Dallaz", "Not A Program") & playable Sound System tracks on BezzlePulse.',
  },
  chemical: {
    title: 'Kemikal — Official BezzlePulse Artist Page',
    description:
      'Stream Kemikal official Dancehall videos ("Rattatat", "Dallaz", "Not A Program") & playable Sound System tracks on BezzlePulse.',
  },
  'orizon-global': {
    title: "Trapaneur · BezzlePulse — Official BezzlePulse Label Page",
    description:
      "Explore Trapaneur & BezzlePulse featured artists, music videos & Sound System catalog on BezzlePulse.",
  },
  'triple-d-lava-don': {
    title: 'Triple D Lava Don — Official BezzlePulse Label Page',
    description:
      'Explore Triple D Lava Don official riddims, Dancehall releases & featured videos on BezzlePulse.',
  },
  'king-swagah': {
    title: 'King Swagah (Dr. Elvis Paisley) — Official BezzlePulse Artist Page',
    description:
      'Stream @KingSwagahVEVO ("Harder", "Journey", "Not Giving Up!", "Ghetto Stars") across BezzlePulse TV, Viral Hub & AI Magazine.',
  },
  mutabaruka: {
    title: 'Mutabaruka — Dub Poetry Legend & IRIE FM Cutting Edge | BezzlePulse',
    description:
      'Explore Mutabaruka ("Dis Poem", "Every Time A Ear De Sound") & his grandson Young Muta’s generational musical journey on BezzlePulse.',
  },
  'yungg-muta': {
    title: 'Young Muta (Yungg Muta) — Official BezzlePulse Artist Page',
    description:
      'Grandson of Mutabaruka — stream "Omnipresent" on OG Radio, "Thank You Jah" & "Feelings" (Reggaeville) on BezzlePulse.',
  },
};

const AD_META: Record<string, { title: string; description: string }> = {
  'fb-rooftop-anthem': {
    title: 'Feel the Island Pulse Live Worldwide — BezzlePulse Commercial',
    description:
      'Kingston rooftop parties, live DJs, TikTok fraternity & streaming rewards on BezzlePulse.',
  },
  'ig-reels-boardwalk': {
    title: 'Everybody Talking About The Pulse — BezzlePulse Creators Ad',
    description:
      'Watch Jamaican & diaspora dancers, vocalists, selectors and beach feeds shining live on BezzlePulse.',
  },
  'fb-sound-system-drop': {
    title: 'Turn Up the Sound System Everywhere — Owna Gun Riddim & Live Feeds',
    description:
      'Stream DJ Fresh Air riddims, vote in the 10-Artist Talent Search, and lock in live on BezzlePulse.',
  },
  'ig-story-creator-rewards': {
    title: 'Share Free or Boost on The Pulse — BezzlePulse Promo Ad',
    description:
      'Drop flyers, music links or shoutouts free anytime — or glow up on The Pulse spotlight with coins or wallet.',
  },
};

const ITEM_META: Record<
  string,
  { title: string; description: string; imagePath: string; imageType?: string }
> = {
  'pulse-documentary-14-shots': {
    title: '14 SHOTS AND BACK!!! — SPVZO / SPAZZO: BEYOND THE BULLET HOLES',
    description:
      "From Franklyn Town, Kingston to the world. Survived 14 gunshots and chose FAITH & MUSIC. Watch now on BezzlePulse TV.",
    imagePath: '/assets/aistudio/IMG-20261222-WA0012_4b26bd8c.jpg',
    imageType: 'image/jpeg',
  },
  'bezzlepulse-magazine-issue-01': {
    title: 'BezzlePulse AI Magazine — Issue 01 · DEC 2026 | King James · ClarksDon 1 Don',
    description:
      'Best of Pulse Magazine inaugural collector’s issue featuring King James, Forever 1ne Music Festival, and 14 Shots and Back!!!',
    imagePath: '/assets/aistudio/IMG-20261221-WA0010_b4ef2b57.webp',
    imageType: 'image/webp',
  },
  'aruengo-neura-legacy': {
    title: "ARU — THE FACE OF ARUENGO | The Neura Legacy × BezzlePulse",
    description:
      "Neura was the beginning. ARUENGO is the evolution. BezzlePulse — We Create Opportunity. Watch the official reveal now on BezzlePulse.",
    imagePath: '/assets/aistudio/logo_dd1cb3d5.png',
    imageType: 'image/png',
  },
  'mutabaruka-young-muta': {
    title: 'Mutabaruka & Grandson Young Muta — Generational Musical Journey',
    description:
      'From Rae Town dub poetry ("Dis Poem" & IRIE FM Cutting Edge) to grandson Young Muta ("Omnipresent" & "Thank You Jah") on BezzlePulse.',
    imagePath: '/assets/aistudio/logo_share_card.png',
    imageType: 'image/png',
  },
  'mutabaruka-young-muta-billboard': {
    title: 'Mutabaruka & Grandson Young Muta — Generational Musical Journey',
    description:
      'From Rae Town dub poetry ("Dis Poem" & IRIE FM Cutting Edge) to grandson Young Muta ("Omnipresent" & "Thank You Jah") on BezzlePulse.',
    imagePath: '/assets/aistudio/logo_share_card.png',
    imageType: 'image/png',
  },
  'jamaica-africa-leadership': {
    title: "PM Andrew Holness · Hon. Olivia 'Babsy' Grange · Capt. Ibrahim Traoré",
    description:
      'Jamaica governance, Reggae & sporting heritage alongside Burkina Faso’s Pan-African agricultural & youth vision on BezzlePulse.',
    imagePath: '/assets/aistudio/logo_share_card.png',
    imageType: 'image/png',
  },
  'jamaica-pan-african-leadership-billboard': {
    title: "PM Andrew Holness · Hon. Olivia 'Babsy' Grange · Capt. Ibrahim Traoré",
    description:
      'Jamaica governance, Reggae & sporting heritage alongside Burkina Faso’s Pan-African agricultural & youth vision on BezzlePulse.',
    imagePath: '/assets/aistudio/logo_share_card.png',
    imageType: 'image/png',
  },
  'smart-tracker-v8': {
    title: 'Smart Tracker V8 — Official BezzlePulse Sponsor (Ref: ST-PLGRPB-JOX2)',
    description:
      'Live market tracking, trading signals, funding pathways & real-time GPS fleet protection at smarttrackerv8.com via @NerdRus Benable.',
    imagePath: '/assets/aistudio/logo_dd1cb3d5.png',
    imageType: 'image/png',
  },
  'smart-tracker-v8-billboard': {
    title: 'Smart Tracker V8 — Official BezzlePulse Sponsor (Ref: ST-PLGRPB-JOX2)',
    description:
      'Live market tracking, trading signals, funding pathways & real-time GPS fleet protection at smarttrackerv8.com via @NerdRus Benable.',
    imagePath: '/assets/aistudio/logo_dd1cb3d5.png',
    imageType: 'image/png',
  },
  'zidan-xqlusiv-blowup': {
    title: 'Zidan Xqlusiv Dancer — "The Type of Vibes We Need for 2027" (St. Thomas, Jamaica)',
    description:
      'St. Thomas dancehall choreographer Zidan Xqlusiv (Sedon Coke · Xqlusiv Dance Crew) found & blown up worldwide on BezzlePulse with 7 verified performances!',
    imagePath: '/assets/aistudio/Screenshot_20261228-083338_c1047b76.png',
    imageType: 'image/png',
  },
  'zidan-xqlusiv-dancer': {
    title: 'Zidan Xqlusiv Dancer — "The Type of Vibes We Need for 2027" (St. Thomas, Jamaica)',
    description:
      'St. Thomas dancehall choreographer Zidan Xqlusiv (Sedon Coke · Xqlusiv Dance Crew) found & blown up worldwide on BezzlePulse with 7 verified performances!',
    imagePath: '/assets/aistudio/Screenshot_20261228-083338_c1047b76.png',
    imageType: 'image/png',
  },
  'bskleton-mind-highlight': {
    title: 'Bskleton Mind — "My Kindness Is a Choice, Not a Weakness"',
    description:
      'Highlighted on BezzlePulse: "My kindness is a choice, not a weakness — explain myself twice." Executive mindset spotlight.',
    imagePath: '/assets/aistudio/Screenshot_20261228-091758_761ed627.png',
    imageType: 'image/png',
  },
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/"/g, '&quot;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
}

function getHeader(
  headers: Record<string, string | string[] | undefined> | undefined,
  key: string,
): string {
  if (!headers) return '';
  const raw = headers[key] ?? headers[key.toLowerCase()];
  if (Array.isArray(raw)) return String(raw[0] || '');
  return String(raw || '');
}

export function buildFacebookShareHtml(options: {
  origin: string;
  shareUrl: string;
  canonicalUrl: string;
  artistId?: string;
  adId?: string;
  itemId?: string;
}): string {
  const { origin, shareUrl, canonicalUrl, artistId, adId, itemId } = options;
  const artistMeta = artistId ? ARTIST_META[artistId] : undefined;
  const adMeta = adId ? AD_META[adId] : undefined;
  const itemMeta = itemId ? ITEM_META[itemId] : undefined;

  const title =
    itemMeta?.title ||
    adMeta?.title ||
    artistMeta?.title ||
    'BezzlePulse — Tropical Live Events, Parties & Island Vacations';
  const description =
    itemMeta?.description ||
    adMeta?.description ||
    artistMeta?.description ||
    'Live feeds of upcoming tropical events, beachfront parties, and island vacations with Jamaican Sound System tracks, Web3 payouts, and 50/50 AdSense revenue sharing.';

  const fbGifUrl = itemMeta
    ? `${origin}${itemMeta.imagePath}`
    : `${origin}/assets/aistudio/logo_neon_pulse_fb.gif`;
  const primaryImageType = itemMeta?.imageType || 'image/gif';
  const mp4Url = `${origin}/assets/aistudio/logo_neon_pulse.mp4`;
  const cardFallbackUrl = `${origin}/assets/aistudio/logo_whatsapp_card.jpg`;
  const logoPngUrl = `${origin}/favicon-512.png`;

  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>${escapeHtml(title)}</title>
    <meta name="description" content="${escapeHtml(description)}" />
    <link rel="canonical" href="${escapeHtml(canonicalUrl)}" />

    <!-- Facebook / Meta Animated Pulsing Logo OpenGraph Tags -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="BezzlePulse — BEZZLE BEZZLE ENT." />
    <meta property="og:title" content="${escapeHtml(title)}" />
    <meta property="og:description" content="${escapeHtml(description)}" />
    <meta property="og:url" content="${escapeHtml(shareUrl)}" />
    <meta property="og:image" content="${escapeHtml(fbGifUrl)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(fbGifUrl)}" />
    <meta property="og:image:type" content="${escapeHtml(primaryImageType)}" />
    <meta property="og:image:width" content="600" />
    <meta property="og:image:height" content="600" />
    <meta property="og:image:alt" content="BezzlePulse — Pulsing Neon Emblem" />
    <meta property="og:image" content="${escapeHtml(cardFallbackUrl)}" />
    <meta property="og:image:secure_url" content="${escapeHtml(cardFallbackUrl)}" />
    <meta property="og:image:type" content="image/jpeg" />
    <meta property="og:image:width" content="1200" />
    <meta property="og:image:height" content="630" />
    <meta property="og:video" content="${escapeHtml(mp4Url)}" />
    <meta property="og:video:secure_url" content="${escapeHtml(mp4Url)}" />
    <meta property="og:video:type" content="video/mp4" />
    <meta property="og:video:width" content="400" />
    <meta property="og:video:height" content="400" />
    <meta property="og:logo" content="${escapeHtml(logoPngUrl)}" />

    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${escapeHtml(title)}" />
    <meta name="twitter:description" content="${escapeHtml(description)}" />
    <meta name="twitter:image" content="${escapeHtml(fbGifUrl)}" />
    <meta name="twitter:image:alt" content="BezzlePulse — Pulsing Neon Emblem" />
  </head>
  <body>
    <main>
      <h1>${escapeHtml(title)}</h1>
      <p>${escapeHtml(description)}</p>
      <img src="${escapeHtml(fbGifUrl)}" alt="BezzlePulse — Pulsing Neon Emblem" width="600" height="600" />
    </main>
  </body>
</html>
`;
}

export default function handler(
  req: {
    headers?: Record<string, string | string[] | undefined>;
    query?: Record<string, string | string[] | undefined>;
    url?: string;
  },
  res: {
    status: (code: number) => {
      setHeader?: (key: string, value: string) => void;
      send: (body: string) => void;
    };
    setHeader: (key: string, value: string) => void;
  },
) {
  const rawHost = getHeader(req.headers, 'x-forwarded-host') || getHeader(req.headers, 'host');
  const cleanHost = rawHost.split(',')[0].trim();
  const origin = cleanHost
    ? `${cleanHost.startsWith('localhost') || cleanHost.startsWith('127.0.0.1') ? 'http' : 'https'}://${cleanHost}`
    : 'https://bezzlepulse.tech';

  const rawUri =
    getHeader(req.headers, 'x-forwarded-uri') ||
    req.url ||
    '/';
  const normalizedPath = rawUri.startsWith('/api/share-meta') ? '/' : rawUri;
  const parsed = new URL(normalizedPath, origin);
  const artistFromQuery =
    (Array.isArray(req.query?.artist) ? req.query?.artist[0] : req.query?.artist) ||
    parsed.searchParams.get('artist') ||
    '';
  const adFromQuery =
    (Array.isArray(req.query?.ad) ? req.query?.ad[0] : req.query?.ad) ||
    parsed.searchParams.get('ad') ||
    '';
  const itemFromQuery =
    (Array.isArray(req.query?.item) ? req.query?.item[0] : req.query?.item) ||
    parsed.searchParams.get('item') ||
    '';

  const shareUrl = itemFromQuery
    ? `${origin}/?ref=BezzlePulse&item=${encodeURIComponent(itemFromQuery)}`
    : adFromQuery
      ? `${origin}/?ad=${encodeURIComponent(adFromQuery)}`
      : artistFromQuery
        ? `${origin}/?artist=${encodeURIComponent(artistFromQuery)}`
        : parsed.pathname === '/' && !parsed.search
          ? origin
          : `${origin}${parsed.pathname}${parsed.search}`;

  const html = buildFacebookShareHtml({
    origin,
    shareUrl,
    canonicalUrl: shareUrl,
    artistId: artistFromQuery.trim() || undefined,
    adId: adFromQuery.trim() || undefined,
    itemId: itemFromQuery.trim() || undefined,
  });

  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Vary', 'User-Agent');
  res.status(200).send(html);
}
