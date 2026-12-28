/**
 * ============================================================================
 * Orize'n Global × BezzlePulse — Global Growth, Google SEO & Ad Feeds Engine
 * ----------------------------------------------------------------------------
 * Organization : Orize'n Global / BEZZLE BEZZLE ENT. (Saint Thomas, Jamaica)
 * Founder      : Joel Samuel Oakley ("Bishmeezy Bezzle Bezzle")
 *
 * Strictly READ-ONLY feed generation directly from live catalog products and
 * published releases. No fake revenue figures, no unmasked PII, and honest
 * status reporting for external ad/payment accounts.
 * ============================================================================
 */

import express from 'express';
import { COMMERCE_CATALOG, OPPORTUNITY_CATEGORIES, type CommerceCatalogItem } from './commerce.ts';
import { getPublicFeedWorksSnapshot } from './clearinghouse.ts';
import { verifyFounderRequest } from './orizenMonetization.ts';

function resolveOrigin(req: express.Request): string {
  const configured = String(process.env.APP_URL || '').trim().replace(/\/+$/, '');
  if (configured && /^https?:\/\//i.test(configured)) {
    return configured;
  }
  const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
    .split(',')[0]
    .trim();
  if (!rawHost) return 'https://bezzlepulse.tech';
  const rawProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
    .split(',')[0]
    .trim();
  const proto =
    rawHost.startsWith('localhost') || rawHost.startsWith('127.0.0.1')
      ? rawProto || 'http'
      : 'https';
  return `${proto}://${rawHost}`;
}

function escapeXml(val: string): string {
  return String(val ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function escapeCsvCell(val: string | number): string {
  let s = String(val ?? '');
  if (/^[=+\-@\t\r]/.test(s)) {
    s = `'${s}`;
  }
  return `"${s.replace(/"/g, '""')}"`;
}

function resolveProductImage(item: CommerceCatalogItem, origin: string): string {
  switch (item.visualSlot) {
    case 'merch':
      return `${origin}/assets/aistudio/bezzlepulse_promo_poster.jpg`;
    case 'studio':
      return `${origin}/assets/aistudio/surprise_dj_decks.jpg`;
    case 'hero':
      return `${origin}/assets/aistudio/dj_energy_live_club.jpg`;
    default:
      return `${origin}/assets/aistudio/logo_whatsapp_card.jpg`;
  }
}

function buildProductUrl(item: CommerceCatalogItem, origin: string, source: string, medium: string): string {
  const params = new URLSearchParams({
    tab: 'marketplace',
    item: item.id,
    utm_source: source,
    utm_medium: medium,
    utm_campaign: 'orizen_global_catalog',
  });
  return `${origin}/?${params.toString()}`;
}

function buildGoogleCategory(item: CommerceCatalogItem): string {
  switch (item.category) {
    case 'merch_pod':
      return 'Apparel & Accessories > Clothing';
    case 'vip_tickets':
      return 'Media > Event Tickets';
    case 'dubplates_shoutouts':
    case 'beat_leases':
    case 'sync_licensing':
      return 'Media > Music & Sound Recordings';
    case 'local_ads':
    case 'artist_promo_bundles':
      return 'Business & Industrial > Advertising & Marketing';
    case 'travel_affiliates':
      return 'Luggage & Bags > Travel Accessories';
    case 'sponsored_clashes':
    case 'vip_memberships':
      return 'Software > Digital Goods & Currency';
  }
}

function buildStructuredData(origin: string) {
  const offerItems = COMMERCE_CATALOG.map((item, idx) => ({
    '@type': 'ListItem',
    position: idx + 1,
    item: {
      '@type': 'Product',
      name: item.title,
      description: item.description,
      image: resolveProductImage(item, origin),
      sku: item.id,
      brand: {
        '@type': 'Brand',
        name: "Orize'n Global & BezzlePulse · BEZZLE BEZZLE ENT.",
      },
      offers: {
        '@type': 'Offer',
        url: buildProductUrl(item, origin, 'google', 'organic'),
        priceCurrency: 'USD',
        price: (item.priceCents / 100).toFixed(2),
        availability: 'https://schema.org/InStock',
        itemCondition: 'https://schema.org/NewCondition',
      },
    },
  }));

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${origin}/#organization`,
        name: "Orize'n Global & BezzlePulse · BEZZLE BEZZLE ENT.",
        alternateName: ['Orize’n Global', 'BezzlePulse'],
        url: origin,
        logo: {
          '@type': 'ImageObject',
          url: `${origin}/favicon-512.png`,
          width: 512,
          height: 512,
        },
        founder: {
          '@type': 'Person',
          name: 'Joel Samuel Oakley',
          alternateName: 'Bishmeezy Bezzle Bezzle',
        },
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Saint Thomas',
          addressCountry: 'Jamaica',
        },
      },
      {
        '@type': 'WebSite',
        '@id': `${origin}/#website`,
        name: "Orize'n Global & BezzlePulse",
        url: origin,
        publisher: { '@id': `${origin}/#organization` },
        potentialAction: {
          '@type': 'SearchAction',
          target: `${origin}/?tab=marketplace&q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
      {
        '@type': 'ItemList',
        '@id': `${origin}/#marketplace`,
        name: "Orize'n Global & BezzlePulse 10-Stream Marketplace",
        itemListElement: offerItems,
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: "What can I buy on Orize'n Global & BezzlePulse?",
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Shop official streetwear merch, VIP QR event passes, custom sound system dubplates, commercial beat leases, sync licenses, Diaspora business ads, artist promo packs, and VIP DJ club memberships.',
            },
          },
          {
            '@type': 'Question',
            name: 'Do you ship worldwide and deliver digital licenses instantly?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Merch ships worldwide via print-on-demand, and digital orders generate verified ORZ fulfillment codes upon payment confirmation.',
            },
          },
        ],
      },
    ],
  };
}

function buildCopyPasteSeoHtml(origin: string): string {
  const jsonLd = JSON.stringify(buildStructuredData(origin), null, 2);
  const gscPlaceholder = String(process.env.GOOGLE_SITE_VERIFICATION || '').trim() || 'YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN';
  return `<!-- Orize'n Global & BezzlePulse — Google SEO & Rich Product Markup -->
<title>Orize'n Global &amp; BezzlePulse — Music, Merch &amp; Diaspora Hub</title>
<meta name="description" content="Shop Orize'n Global &amp; BezzlePulse merch, VIP event passes, custom dubplates, beat leases, sync licensing, and live Jamaican &amp; Diaspora music." />
<meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
<meta name="google-site-verification" content="${escapeXml(gscPlaceholder)}" />
<link rel="canonical" href="${escapeXml(origin)}" />
<link rel="alternate" type="application/rss+xml" title="Orize'n Global &amp; BezzlePulse Google Merchant Feed" href="${escapeXml(origin)}/feeds/google-merchant.xml" />

<!-- OpenGraph / Social Cards -->
<meta property="og:type" content="website" />
<meta property="og:site_name" content="Orize'n Global · BezzlePulse" />
<meta property="og:title" content="Orize'n Global &amp; BezzlePulse — Music, Merch &amp; Diaspora Hub" />
<meta property="og:description" content="Shop official streetwear, VIP passes, dubplates, beat leases, sync rights, and live Jamaican entertainment." />
<meta property="og:url" content="${escapeXml(origin)}" />
<meta property="og:image" content="${escapeXml(origin)}/assets/aistudio/logo_whatsapp_card.jpg" />

<!-- Twitter / X Card -->
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="Orize'n Global &amp; BezzlePulse — Music, Merch &amp; Diaspora Hub" />
<meta name="twitter:description" content="Official merch, VIP event QR passes, custom dubplates, beat leases &amp; live Diaspora entertainment." />
<meta name="twitter:image" content="${escapeXml(origin)}/assets/aistudio/logo_whatsapp_card.jpg" />

<!-- Google Structured Data (Organization, SearchAction, Products & FAQ) -->
<script type="application/ld+json">
${jsonLd}
</script>`;
}

function buildCampaignKit(origin: string) {
  const marketplaceUrl = `${origin}/?tab=marketplace&utm_source=google&utm_medium=cpc&utm_campaign=orizen_search_global`;
  const keywords = [
    'buy dancehall beat lease wav',
    'custom sound system dubplate online',
    'jamaica vip party tickets qr pass',
    'reggae sync licensing music commercial',
    'jamaican streetwear hoodie worldwide shipping',
    'advertise caribbean business diaspora',
    'music promo bundle spotfy apple music',
    'dj exclusive riddim crate membership',
  ];

  const googleAdsHeadlines = [
    "Orize'n Global × BezzlePulse",
    'Custom Dubplates in 48 Hours',
    'Dancehall Beat Leases From $39',
    'Jamaica VIP Event QR Passes',
    'BEZZLE ENT. Merch Worldwide',
    'Sync-Ready Caribbean Music',
    'Promote Your Brand Worldwide',
    'Join the VIP DJ Crate Club',
  ];

  const googleAdsDescriptions = [
    'Shop official BEZZLE BEZZLE ENT. hoodies, VIP QR passes, custom dubplates, and commercial WAV beat leases. Instant order codes.',
    'Connect with Jamaica & global Diaspora fans across Kingston, Miami, NYC, Toronto & London. Book ads, sync rights & promo packs.',
    'Direct from Saint Thomas, Jamaica. High-impact music, events, travel partner perks, and exclusive sound system drops.',
  ];

  const broadcastTemplates = [
    {
      channel: 'WhatsApp / SMS Broadcast',
      url: `${origin}/?tab=marketplace&utm_source=whatsapp&utm_medium=broadcast&utm_campaign=buyer_blast`,
      message: `Official Orize'n Global × BezzlePulse Store is LIVE! Shop hoodies, VIP event QR passes, custom dubplates, WAV beat leases, sync rights & artist promo packs. Order direct here: ${origin}/?tab=marketplace&utm_source=whatsapp&utm_medium=broadcast&utm_campaign=buyer_blast`,
    },
    {
      channel: 'Instagram / TikTok Bio & Reels',
      url: `${origin}/?tab=marketplace&utm_source=instagram&utm_medium=social&utm_campaign=buyer_blast`,
      message: `Link in bio to lock in BEZZLE BEZZLE ENT. merch, custom sound system dubplates, commercial beat leases & Jamaica VIP QR passes — worldwide delivery: ${origin}/?tab=marketplace&utm_source=instagram&utm_medium=social&utm_campaign=buyer_blast`,
    },
    {
      channel: 'YouTube Description & Pinned Comment',
      url: `${origin}/?tab=marketplace&utm_source=youtube&utm_medium=description&utm_campaign=buyer_blast`,
      message: `Support the movement & license the sound: Grab custom dubplates, WAV beat leases, VIP tickets, or book a Diaspora ad spot on Orize'n Global: ${origin}/?tab=marketplace&utm_source=youtube&utm_medium=description&utm_campaign=buyer_blast`,
    },
    {
      channel: 'X / Facebook Business Groups',
      url: `${origin}/?tab=marketplace&utm_source=x&utm_medium=social&utm_campaign=buyer_blast`,
      message: `Reaching Jamaica, NYC, Miami, Toronto & London buyers — Orize'n Global 10-stream marketplace is open for merch, tickets, dubplates, beats, sync & brand sponsorships: ${origin}/?tab=marketplace&utm_source=x&utm_medium=social&utm_campaign=buyer_blast`,
    },
  ];

  return {
    targetMarkets: ['Jamaica', 'United States (NYC, Miami, Atlanta)', 'United Kingdom (London, Birmingham)', 'Canada (Toronto, Montreal)', 'Global Caribbean Diaspora'],
    landingUrl: marketplaceUrl,
    keywords,
    googleAdsHeadlines,
    googleAdsDescriptions,
    broadcastTemplates,
    categoryLinks: OPPORTUNITY_CATEGORIES.map((cat) => ({
      id: cat.id,
      label: cat.label,
      url: `${origin}/?tab=marketplace&category=${encodeURIComponent(cat.id)}&utm_source=google_ads&utm_medium=cpc`,
    })),
  };
}

export function buildDynamicSitemapXml(origin: string): string {
  const today = new Date().toISOString().slice(0, 10);
  const works = getPublicFeedWorksSnapshot().slice(0, 200);
  const urls: Array<{ loc: string; changefreq: string; priority: string }> = [
    { loc: `${origin}/`, changefreq: 'daily', priority: '1.0' },
    { loc: `${origin}/?tab=marketplace`, changefreq: 'daily', priority: '0.95' },
    { loc: `${origin}/about.html`, changefreq: 'monthly', priority: '0.8' },
    { loc: `${origin}/distribution.html`, changefreq: 'weekly', priority: '0.8' },
    { loc: `${origin}/contact.html`, changefreq: 'monthly', priority: '0.7' },
    { loc: `${origin}/privacy.html`, changefreq: 'monthly', priority: '0.6' },
    { loc: `${origin}/terms.html`, changefreq: 'monthly', priority: '0.6' },
    ...COMMERCE_CATALOG.map((item) => ({
      loc: `${origin}/?tab=marketplace&item=${encodeURIComponent(item.id)}`,
      changefreq: 'weekly',
      priority: '0.85',
    })),
    ...works.map((w) => ({
      loc: `${origin}/?tab=music&track=${encodeURIComponent(w.id)}`,
      changefreq: 'weekly',
      priority: '0.75',
    })),
  ];

  const entries = urls
    .map(
      (u) => `  <url>
    <loc>${escapeXml(u.loc)}</loc>
    <lastmod>${today}</lastmod>
    <changefreq>${u.changefreq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`,
    )
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${entries}
</urlset>
`;
}

export function buildGoogleMerchantFeedXml(origin: string): string {
  const itemsXml = COMMERCE_CATALOG.map((item) => {
    const imageUrl = resolveProductImage(item, origin);
    const link = buildProductUrl(item, origin, 'google_shopping', 'merchant_feed');
    const price = `${(item.priceCents / 100).toFixed(2)} USD`;
    return `    <item>
      <g:id>${escapeXml(item.id)}</g:id>
      <g:title>${escapeXml(item.title)}</g:title>
      <g:description>${escapeXml(`${item.subtitle}. ${item.description} (${item.deliveryType}).`)}</g:description>
      <g:link>${escapeXml(link)}</g:link>
      <g:image_link>${escapeXml(imageUrl)}</g:image_link>
      <g:condition>new</g:condition>
      <g:availability>in_stock</g:availability>
      <g:price>${escapeXml(price)}</g:price>
      <g:brand>${escapeXml("Orize'n Global & BezzlePulse")}</g:brand>
      <g:product_type>${escapeXml(item.categoryLabel)}</g:product_type>
      <g:google_product_category>${escapeXml(buildGoogleCategory(item))}</g:google_product_category>
      <g:identifier_exists>false</g:identifier_exists>
      <g:custom_label_0>${escapeXml(item.category)}</g:custom_label_0>
      <g:custom_label_1>${escapeXml(item.billingCycle)}</g:custom_label_1>
    </item>`;
  }).join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:g="http://base.google.com/ns/1.0">
  <channel>
    <title>${escapeXml("Orize'n Global & BezzlePulse Product Feed")}</title>
    <link>${escapeXml(origin)}</link>
    <description>${escapeXml("Official product feed for Orize'n Global, BezzlePulse & BEZZLE BEZZLE ENT. — merch, VIP passes, dubplates, beat leases, sync licensing, ads, and memberships.")}</description>
${itemsXml}
  </channel>
</rss>
`;
}

export function buildMetaCatalogCsv(origin: string): string {
  const header = [
    'id',
    'title',
    'description',
    'availability',
    'condition',
    'price',
    'link',
    'image_link',
    'brand',
    'product_type',
    'custom_label_0',
  ].join(',');

  const rows = COMMERCE_CATALOG.map((item) =>
    [
      escapeCsvCell(item.id),
      escapeCsvCell(item.title),
      escapeCsvCell(`${item.subtitle}. ${item.description}`),
      escapeCsvCell('in stock'),
      escapeCsvCell('new'),
      escapeCsvCell(`${(item.priceCents / 100).toFixed(2)} USD`),
      escapeCsvCell(buildProductUrl(item, origin, 'meta_catalog', 'paid_social')),
      escapeCsvCell(resolveProductImage(item, origin)),
      escapeCsvCell("Orize'n Global & BezzlePulse"),
      escapeCsvCell(item.categoryLabel),
      escapeCsvCell(item.category),
    ].join(','),
  );

  return `${header}\n${rows.join('\n')}\n`;
}

function getSyndicationReadiness(origin: string) {
  const stripeReady = Boolean(String(process.env.STRIPE_SECRET_KEY || '').trim());
  const paypalReady = Boolean(
    String(process.env.PAYPAL_CLIENT_ID || '').trim() &&
      String(process.env.PAYPAL_CLIENT_SECRET || '').trim(),
  );
  const gscVerified = Boolean(String(process.env.GOOGLE_SITE_VERIFICATION || '').trim());
  const ga4Ready = Boolean(String(process.env.GA4_MEASUREMENT_ID || '').trim());
  const googleAdsReady = Boolean(String(process.env.GOOGLE_ADS_CONVERSION_ID || '').trim());
  const indexNowReady = Boolean(String(process.env.INDEXNOW_KEY || '').trim());

  return {
    feeds: [
      {
        id: 'google_merchant_xml',
        label: 'Google Merchant Center / Shopping Feed (XML)',
        url: `${origin}/feeds/google-merchant.xml`,
        status: 'Live',
        note: `Serving ${COMMERCE_CATALOG.length} active offers with USD pricing & product images.`,
      },
      {
        id: 'meta_catalog_csv',
        label: 'Meta, Instagram, Facebook & TikTok Catalog (CSV)',
        url: `${origin}/feeds/meta-catalog.csv`,
        status: 'Live',
        note: `Ready to paste as a scheduled data feed in Meta Commerce Manager.`,
      },
      {
        id: 'dynamic_sitemap',
        label: 'Dynamic Google Sitemap (XML)',
        url: `${origin}/feeds/sitemap-products.xml`,
        status: 'Live',
        note: 'Lists landing pages, every Marketplace offer, and published releases.',
      },
      {
        id: 'ads_txt',
        label: 'Google AdSense Verification (ads.txt)',
        url: `${origin}/ads.txt`,
        status: 'Live',
        note: 'Authorized seller record active for Google AdSense.',
      },
      {
        id: 'robots_txt',
        label: 'Search Crawler Rules (robots.txt)',
        url: `${origin}/robots.txt`,
        status: 'Live',
        note: 'Allows Googlebot and Mediapartners-Google across all public pages.',
      },
    ],
    externalConnections: [
      {
        id: 'stripe_card_checkout',
        label: 'Automated Card Checkout (Stripe)',
        configured: stripeReady,
        action: stripeReady
          ? 'Connected — card buyers check out automatically.'
          : 'Add STRIPE_SECRET_KEY in server secrets to accept instant card payments globally.',
      },
      {
        id: 'paypal_rest_api',
        label: 'PayPal Business Payout & API Rail',
        configured: paypalReady,
        action: paypalReady
          ? 'Connected via PayPal REST credentials.'
          : 'Add PAYPAL_CLIENT_ID & PAYPAL_CLIENT_SECRET in server secrets for automated API payouts.',
      },
      {
        id: 'google_search_console',
        label: 'Google Search Console Verification',
        configured: gscVerified,
        action: gscVerified
          ? 'Verification tag active.'
          : 'Verify your custom domain in Google Search Console and submit /feeds/sitemap-products.xml.',
      },
      {
        id: 'google_ads_shopping',
        label: 'Google Ads & Shopping Paid Feed',
        configured: googleAdsReady,
        action: googleAdsReady
          ? 'Conversion ID configured.'
          : 'Create a free Google Merchant Center account, paste /feeds/google-merchant.xml, then link Google Ads with your chosen budget.',
      },
      {
        id: 'ga4_analytics',
        label: 'Google Analytics 4 Conversion Tracking',
        configured: ga4Ready,
        action: ga4Ready
          ? 'GA4 Measurement ID configured.'
          : 'Optional: add GA4_MEASUREMENT_ID to track which ads convert into orders.',
      },
      {
        id: 'indexnow',
        label: 'IndexNow Instant Search Ping (Bing/Yandex)',
        configured: indexNowReady,
        action: indexNowReady
          ? 'Configured — click Ping Search Engines anytime you update products.'
          : 'Optional: set INDEXNOW_KEY in server secrets to send automated IndexNow pings.',
      },
    ],
    activeCatalogCount: COMMERCE_CATALOG.length,
    publishedWorksCount: getPublicFeedWorksSnapshot().length,
  };
}

export function registerGrowthRoutes(app: express.Express): void {
  // Public Google Merchant Center / Google Shopping RSS 2.0 XML Product Feed
  app.get('/feeds/google-merchant.xml', (req, res) => {
    const origin = resolveOrigin(req);
    const xml = buildGoogleMerchantFeedXml(origin);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.send(xml);
  });

  // Public Meta / Instagram / Facebook / TikTok Shop Product Catalog CSV
  app.get('/feeds/meta-catalog.csv', (req, res) => {
    const origin = resolveOrigin(req);
    const csv = buildMetaCatalogCsv(origin);
    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'inline; filename="orizen-meta-catalog.csv"');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.send(csv);
  });

  // Dynamic XML Sitemap covering pages, products, and catalog releases
  app.get(['/feeds/sitemap-products.xml', '/sitemap.xml'], (req, res) => {
    const origin = resolveOrigin(req);
    const xml = buildDynamicSitemapXml(origin);
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'public, max-age=300');
    res.send(xml);
  });

  // Serve IndexNow verification key file if configured in server environment
  app.get('/indexnow-key.txt', (_req, res) => {
    const key = String(process.env.INDEXNOW_KEY || '').trim();
    if (!key) {
      res.status(404).type('text/plain').send('INDEXNOW_KEY not configured.');
      return;
    }
    res.setHeader('Content-Type', 'text/plain; charset=utf-8');
    res.send(key);
  });

  // Public Growth & Feed Readiness Status (booleans + public URLs only, zero secrets)
  app.get('/api/growth/status', (req, res) => {
    const origin = resolveOrigin(req);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      origin,
      ...getSyndicationReadiness(origin),
    });
  });

  // Copy-pasteable Google SEO HTML + JSON-LD + Google Ads & Social Campaign Kit
  app.get('/api/growth/seo-pack', (req, res) => {
    const origin = resolveOrigin(req);
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      readOnly: true,
      origin,
      seoHtml: buildCopyPasteSeoHtml(origin),
      structuredData: buildStructuredData(origin),
      campaignKit: buildCampaignKit(origin),
    });
  });

  // Founder-authenticated real IndexNow ping endpoint
  app.post('/api/growth/indexnow', async (req, res) => {
    const founder = await verifyFounderRequest(req);
    if (!founder) {
      res.status(401).json({ ok: false, error: 'Founder authentication required.' });
      return;
    }

    const origin = resolveOrigin(req);
    const key = String(process.env.INDEXNOW_KEY || '').trim();
    const urlList = [
      `${origin}/`,
      `${origin}/?tab=marketplace`,
      `${origin}/about.html`,
      `${origin}/distribution.html`,
      ...COMMERCE_CATALOG.map((item) => `${origin}/?tab=marketplace&item=${encodeURIComponent(item.id)}`),
    ];

    if (!key) {
      res.json({
        ok: true,
        pinged: false,
        submittedUrls: urlList.length,
        message:
          'INDEXNOW_KEY is not configured yet. Add INDEXNOW_KEY in server secrets to ping Bing/Yandex automatically, or submit /feeds/sitemap-products.xml directly in Google Search Console.',
      });
      return;
    }

    try {
      const host = new URL(origin).host;
      const response = await fetch('https://api.indexnow.org/indexnow', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json; charset=utf-8' },
        body: JSON.stringify({
          host,
          key,
          keyLocation: `${origin}/indexnow-key.txt`,
          urlList,
        }),
        signal: AbortSignal.timeout(8000),
      });

      res.json({
        ok: true,
        pinged: response.ok,
        statusCode: response.status,
        submittedUrls: urlList.length,
        message: response.ok
          ? `Pinged IndexNow with ${urlList.length} live URLs (HTTP ${response.status}).`
          : `IndexNow responded with HTTP ${response.status}. Verify your custom domain hosts /indexnow-key.txt.`,
      });
    } catch (err) {
      res.status(502).json({
        ok: false,
        pinged: false,
        error: err instanceof Error ? err.message : 'Unable to reach IndexNow.',
      });
    }
  });
}
