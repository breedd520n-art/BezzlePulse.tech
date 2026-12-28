import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { searchWorldwideMusic } from './api/music/search.ts';
import { searchLiveVideos } from './api/video/search.ts';
import { lookupMusicPreviewCached } from './api/music/preview.ts';
import shareMetaHandler from './api/share-meta.ts';
import { registerRealtimeRoutes } from './api/realtime.ts';
import { registerClearinghouseRoutes, getPublicFeedWorksSnapshot } from './api/clearinghouse.ts';
import { registerOrizenMonetizationRoutes, maskPrivateDestination } from './api/orizenMonetization.ts';
import { registerCommerceRoutes } from './api/commerce.ts';
import { registerGrowthRoutes } from './api/growth.ts';
import { registerAdReinvestmentRoutes } from './api/adReinvestment.ts';
import { registerTrafficEngineRoutes } from './api/trafficEngine.ts';
import { registerGemiPulseBrainRoutes } from './api/gemipulseBrain.ts';

function escapeXml(val: string): string {
  return val
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function startServer() {
  const app = express();
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    next();
  });

  // Lightweight gzip compression for HTML/JS/CSS/JSON/XML/SVG responses
  // so mobile & low-bandwidth devices worldwide download ~70-75% fewer bytes.
  app.use((req, res, next) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') return next();
    if (req.headers.range) return next();
    const acceptEncoding = String(req.headers['accept-encoding'] || '');
    if (!/\bgzip\b/i.test(acceptEncoding)) return next();

    const originalEnd = res.end.bind(res);
    const originalWrite = res.write.bind(res);
    const chunks: Buffer[] = [];
    let buffering: boolean | null = null;

    const shouldCompress = () => {
      if (res.headersSent || res.statusCode < 200 || res.statusCode === 204 || res.statusCode === 304) {
        return false;
      }
      if (res.getHeader('Content-Encoding')) return false;
      const contentType = String(res.getHeader('Content-Type') || '').toLowerCase();
      return (
        contentType.includes('text/html') ||
        contentType.includes('text/css') ||
        contentType.includes('text/plain') ||
        contentType.includes('javascript') ||
        contentType.includes('application/json') ||
        contentType.includes('application/xml') ||
        contentType.includes('text/xml') ||
        contentType.includes('image/svg+xml')
      );
    };

    res.write = ((chunk: unknown, encodingOrCb?: unknown, cb?: unknown) => {
      if (buffering === null) {
        buffering = shouldCompress();
      }
      if (buffering) {
        if (chunk) {
          const enc = typeof encodingOrCb === 'string' ? (encodingOrCb as BufferEncoding) : undefined;
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), enc));
        }
        const callback = typeof encodingOrCb === 'function' ? encodingOrCb : cb;
        if (typeof callback === 'function') callback();
        return true;
      }
      return (originalWrite as (...args: unknown[]) => boolean)(chunk, encodingOrCb, cb);
    }) as typeof res.write;

    res.end = ((chunk?: unknown, encodingOrCb?: unknown, cb?: unknown) => {
      if (buffering === null) {
        buffering = shouldCompress();
      }
      if (buffering) {
        if (chunk && typeof chunk !== 'function') {
          const enc = typeof encodingOrCb === 'string' ? (encodingOrCb as BufferEncoding) : undefined;
          chunks.push(Buffer.isBuffer(chunk) ? chunk : Buffer.from(String(chunk), enc));
        }
        const raw = Buffer.concat(chunks);
        if (raw.length >= 1024 && !res.headersSent) {
          try {
            const compressed = zlib.gzipSync(raw, { level: 6 });
            res.setHeader('Content-Encoding', 'gzip');
            res.setHeader('Content-Length', String(compressed.length));
            res.append('Vary', 'Accept-Encoding');
            const callback = typeof encodingOrCb === 'function' ? encodingOrCb : cb;
            return (originalEnd as (...args: unknown[]) => typeof res)(compressed, callback);
          } catch {
            // Fall back to uncompressed response if compression fails
          }
        }
        if (!res.headersSent) {
          res.setHeader('Content-Length', String(raw.length));
        }
        const callback = typeof encodingOrCb === 'function' ? encodingOrCb : cb;
        return (originalEnd as (...args: unknown[]) => typeof res)(raw, callback);
      }
      return (originalEnd as (...args: unknown[]) => typeof res)(chunk, encodingOrCb, cb);
    }) as typeof res.end;

    next();
  });

  app.use(express.json({ limit: '1mb' }));
  registerRealtimeRoutes(app);
  registerClearinghouseRoutes(app);
  registerOrizenMonetizationRoutes(app);
  registerCommerceRoutes(app);
  registerGrowthRoutes(app);
  registerAdReinvestmentRoutes(app);
  registerTrafficEngineRoutes(app);
  registerGemiPulseBrainRoutes(app);

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'BezzlePulse' });
  });

  app.get('/api/share-meta', (req, res) => {
    shareMetaHandler(
      {
        headers: req.headers,
        query: req.query as Record<string, string | string[] | undefined>,
        url: req.originalUrl || req.url,
      },
      res,
    );
  });

  app.get('/ads.txt', (_req, res) => {
    res.type('text/plain').send('google.com, pub-8228982942202142, DIRECT, f08c47fec0942fa0\n');
  });

  const buildOfficialFeedItems = () => {
    const nowIso = new Date().toISOString();
    const coreOfficial = [
      {
        id: 'official-troy-brown-swagdad',
        title: 'Troy Brown "Swagdad" — Worldwide TikTok Dancer Blow-Up Spotlight',
        author: 'Troy Brown · Swagdad',
        category: 'Viral Dancer Blow-Up',
        url: 'https://bezzlepulse.tech/?tab=scenes#troy-brown-swagdad-blowup',
        description:
          'HD photo showcase, one-tap TikTok / YouTube / Instagram / Facebook dance search hub, and global share blast for Troy Brown "Swagdad".',
        timestamp: nowIso,
      },
      {
        id: 'official-bragga-phelps-records',
        title:
          'Bragga Phelps Records Full 34+ Artist Blow-Up — Bish Meezy, Prap King, Money Pallet, Ashwell, Chronic Law, Jahvillani & More',
        author: 'Bragga Phelps Records (@BraggaPhelpsTv)',
        category: 'Full Label Roster & Riddims',
        url: 'https://bezzlepulse.tech/?tab=scenes#bragga-phelps-records-blowup',
        description:
          'Full verified roster from Leon "Bragga Phelps" Henriques — Rich Faze, Rich Badness, Compass & Soul Reepa riddims auto-synced live.',
        timestamp: nowIso,
      },
      {
        id: 'official-active-dancers-esty',
        title: 'Active Dancers (Lionel, Gary & Christopher Esty) — "CRUSH DEM" #FullyActive',
        author: 'The Viral Dancing Rastas · Gibbs Hill, St. Mary',
        category: 'Viral Dance Crew Blow-Up',
        url: 'https://bezzlepulse.tech/?tab=scenes#active-dancers-blowup',
        description:
          'Jamaica’s synchronized trio Lionel, Gary & Christopher Esty performing CRUSH DEM (#FullyActive) across BezzlePulse TV, Viral & Reels.',
        timestamp: nowIso,
      },
      {
        id: 'official-smart-tracker-v8-pinned',
        title: 'Smart Tracker V8 × BezzlePulse — Pinned Global Tracker (Ref: ST-PLGRPB-JOX2)',
        author: 'Smart Tracker V8 Partner Network',
        category: 'Pinned Partner & Tools',
        url: 'https://smarttrackerv8.com/?tab=tracker&ref=ST-PLGRPB-JOX2',
        description:
          'Pinned globally on BezzlePulse: Smart Tracker V8 real-time market signals, funding pathways & smart tracking tools.',
        timestamp: nowIso,
      },
      {
        id: 'official-live2lead-jamaica',
        title: 'Live2Lead Jamaica — Verified John Maxwell Leadership Video & Resort Feature',
        author: 'Live2Lead Jamaica',
        category: 'Leadership & Culture',
        url: 'https://bezzlepulse.tech/?tab=scenes#live2lead-flyers-blowup',
        description:
          'Verified Live2Lead Jamaica leadership highlights matched directly to the BezzlePulse TV and Viral Showcase.',
        timestamp: nowIso,
      },
      {
        id: 'official-spvzo-trapaneur-wicked-and-bad',
        title: 'Spvzo & Trapaneur — "Wicked And Bad" (Dem Know Wi Sick) · Prod. DJ Fresh Air',
        author: 'BEZZLE BEZZLE ENT.',
        category: 'Official Single & Visual',
        url: 'https://bezzlepulse.tech/?tab=spvzotrapaneur',
        description:
          'Official audio visual by Spvzo & Trapaneur alongside L.I.V Role Out and Fyahflamez BezzlePulse QR passes.',
        timestamp: nowIso,
      },
      {
        id: 'official-owna-gun-talent-hunt',
        title: 'DJ Fresh Air Owna Gun Riddim 10-Artist Talent Search',
        author: 'BEZZLE BEZZLE ENT. Official',
        category: 'Talent Search & Auditions',
        url: 'https://bezzlepulse.tech/?tab=freshair',
        description:
          'BEZZLE BEZZLE ENT. and DJ Fresh Air open 10 artist spots worldwide on the Owna Gun Riddim.',
        timestamp: nowIso,
      },
      {
        id: 'official-god-save-my-soul',
        title: 'Niarbym — God Save My Soul (Won’t Let Go Riddim)',
        author: 'BezzlePulse Official',
        category: 'Official Single & Video',
        url: 'https://bezzlepulse.tech/?tab=soundtrack',
        description:
          'Official Orize’n OG Music single featured on Smile Jamaica and spinning globally on OG Radio.',
        timestamp: nowIso,
      },
      {
        id: 'official-kingswagah-harder',
        title: 'KingSwagah — Harder (KingSwagahVEVO)',
        author: 'KingSwagah Official',
        category: 'Viral Billboard Anthem',
        url: 'https://bezzlepulse.tech/?tab=viral',
        description:
          'Uplifting resilience and tailored Jamaican swagger blowing up on the BezzlePulse Viral Billboard.',
        timestamp: nowIso,
      },
    ];

    const catalogWorks = getPublicFeedWorksSnapshot().map((w) => ({
      id: `distro-${w.id}`,
      title: `${w.artist} — ${w.title}`,
      author: w.artist,
      category: `Auto-Distributed · ${w.genre}`,
      url: `https://bezzlepulse.tech/?tab=distribution&track=${encodeURIComponent(w.title)}`,
      description: `Automatically distributed worldwide across DSPs & BezzlePulse (${w.genre} · ISRC: ${w.isrc}).`,
      timestamp: w.updatedAtIso,
    }));

    return [...coreOfficial, ...catalogWorks];
  };

  app.get(['/feed.xml', '/rss.xml', '/api/feed/official.xml'], (_req, res) => {
    const items = buildOfficialFeedItems();
    const itemsXml = items
      .map(
        (item) => `    <item>
      <title>${escapeXml(item.title)}</title>
      <link>${escapeXml(item.url)}</link>
      <guid isPermaLink="false">${escapeXml(item.id)}</guid>
      <pubDate>${new Date(item.timestamp).toUTCString()}</pubDate>
      <description>${escapeXml(item.description)}</description>
    </item>`,
      )
      .join('\n');

    const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>BezzlePulse · Official Feed</title>
    <link>https://bezzlepulse.tech</link>
    <description>Official releases, Bragga Phelps Records roster, Active Dancers, Smart Tracker V8, Live2Lead Jamaica, and auto-distributed music worldwide.</description>
    <language>en-US</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="https://bezzlepulse.tech/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`;
    res.setHeader('Content-Type', 'application/xml; charset=utf-8');
    res.setHeader('Cache-Control', 'no-store');
    res.send(rssXml);
  });

  app.get('/api/feed/official', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      feedTitle: 'BezzlePulse Official Feed',
      brand: 'BEZZLE BEZZLE ENT. & BezzlePulse',
      items: buildOfficialFeedItems(),
    });
  });

  app.get('/api/music/preview', async (req, res) => {
    const artist = String(req.query.artist || '').trim();
    const title = String(req.query.title || '').trim();
    if (!artist || !title) {
      res.status(400).json({ ok: false, error: 'artist and title are required' });
      return;
    }

    try {
      const payload = await lookupMusicPreviewCached(artist, title);
      res.json(payload);
    } catch {
      res.status(502).json({ ok: false, error: 'Music preview lookup failed' });
    }
  });

  app.get('/api/video/search', async (req, res) => {
    const q = String(req.query.q || '');
    const mode = String(req.query.mode || 'all');
    try {
      const payload = await searchLiveVideos(q, mode);
      res.setHeader('Cache-Control', 'public, max-age=180');
      res.json(payload);
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Live video search is temporarily busy. Please try again.',
        items: [],
      });
    }
  });

  app.get('/api/music/search', async (req, res) => {
    const q = String(req.query.q || '');
    try {
      const payload = await searchWorldwideMusic(q);
      res.setHeader('Cache-Control', 'public, max-age=180');
      res.json(payload);
    } catch {
      res.status(502).json({
        ok: false,
        error: 'Worldwide music search is temporarily busy. Please try again.',
        items: [],
      });
    }
  });

  // Honest status check for configured real-money payout rails
  app.get('/api/payouts/status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      organization: "BezzlePulse · BEZZLE BEZZLE ENT.",
      creatorCredit: 'Joel Samuel Oakley (Bishmeezy Bezzle Bezzle)',
      stripe: Boolean(process.env.STRIPE_SECRET_KEY),
      paypal: Boolean(process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET),
      web3Treasury: Boolean(
        process.env.WEB3_TREASURY_RPC_URL &&
          process.env.WEB3_TREASURY_SIGNER_KEY &&
          process.env.WEB3_USDC_CONTRACT_ADDRESS,
      ),
      liveDisbursementActive: Boolean(
        process.env.STRIPE_SECRET_KEY ||
          (process.env.PAYPAL_CLIENT_ID && process.env.PAYPAL_CLIENT_SECRET) ||
          (process.env.WEB3_TREASURY_RPC_URL &&
            process.env.WEB3_TREASURY_SIGNER_KEY &&
            process.env.WEB3_USDC_CONTRACT_ADDRESS),
      ),
      installedDestinations: {
        usdtBep20Masked: maskPrivateDestination('0x1be1F6Cb57a9d6DA8a616A6680F6386f45E15746'),
        paypalMasked: maskPrivateDestination('bottletorch@yahoo.com'),
        cibcAccountMasked: maskPrivateDestination('1002409159'),
      },
    });
  });

  // Permanently installed payout configuration (masked for public safety)
  app.get('/api/payouts/installed-config', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      installed: true,
      organization: "BezzlePulse · BEZZLE BEZZLE ENT.",
      creatorCredit: 'Joel Samuel Oakley (Bishmeezy Bezzle Bezzle)',
      usdtBep20Masked: maskPrivateDestination('0x1be1F6Cb57a9d6DA8a616A6680F6386f45E15746'),
      paypalMasked: maskPrivateDestination('bottletorch@yahoo.com'),
      cibcAccountMasked: maskPrivateDestination('1002409159'),
      network: 'BEP-20 (BNB Chain) & PayPal & Direct Bank',
      status: 'Configured & Protected in Server Secrets',
    });
  });

  // Autonomous 24/7 Autopilot status & AdSense disbursement policy
  app.get('/api/autopilot/status', (_req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.json({
      ok: true,
      organization: "BezzlePulse · BEZZLE BEZZLE ENT.",
      creatorCredit: 'Joel Samuel Oakley (Bishmeezy Bezzle Bezzle)',
      autopilotEngine: "BezzlePulse 24/7 Autonomous Split & Disbursement Engine",
      status: 'Active',
      adsensePayoutTarget: 'Direct Bank Wire / EFT (Google does NOT accept crypto wallet addresses)',
      splitPolicy: '50% Founder Treasury / 50% Community Pool',
      autoDisburseEligible: true,
      timestamp: new Date().toISOString(),
    });
  });

  // Payout request intake (queued for manual review until live payment keys are configured)
  app.post('/api/payouts/process', async (req, res) => {
    const { amountUsd, network, walletAddress, source } = req.body || {};
    const amt = Number(amountUsd);
    if (!Number.isFinite(amt) || amt < 0.25 || amt > 10000) {
      res.status(400).json({ ok: false, error: 'Invalid payout amount ($0.25 - $10,000.00)' });
      return;
    }
    if (!network || !walletAddress) {
      res.status(400).json({ ok: false, error: 'Network and destination address/handle are required' });
      return;
    }

    try {
      const requestRef = `req_${Date.now()}_${Math.random().toString(36).substring(2, 8)}`;

      res.json({
        ok: true,
        status: 'Queued',
        txHash: '',
        requestRef,
        network,
        amountUsd: amt,
        destination: walletAddress,
        source: source || 'Explorer Rewards',
        timestamp: new Date().toISOString(),
        message: `Payout request for $${amt.toFixed(2)} USD via ${network} (${requestRef}) has been queued for manual review.`,
      });
    } catch (err) {
      res.status(500).json({ ok: false, error: err instanceof Error ? err.message : 'Unable to submit payout request' });
    }
  });

  // Serve Hostinger deployment archives with proper Content-Type and attachment headers for Android/desktop downloads
  const sendHostingerArchive = (
    filename: string,
    mimeType: string,
    res: express.Response,
  ) => {
    const rootPath = path.resolve(process.cwd(), filename);
    const distPath = path.resolve(process.cwd(), 'dist', filename);
    const targetPath = fs.existsSync(rootPath) ? rootPath : distPath;
    if (!fs.existsSync(targetPath)) {
      res.status(404).json({ ok: false, error: `${filename} is being built. Please try again in a moment.` });
      return;
    }
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(targetPath);
  };

  app.get('/bezzlepulse_hostinger_upload.zip', (_req, res) => {
    sendHostingerArchive('bezzlepulse_hostinger_upload.zip', 'application/zip', res);
  });

  app.get('/api/hostinger-package.zip', (_req, res) => {
    sendHostingerArchive('bezzlepulse_hostinger_upload.zip', 'application/zip', res);
  });

  app.get(['/bezzlepulse_full_project.zip', '/api/full-project.zip'], (_req, res) => {
    sendHostingerArchive('bezzlepulse_full_project.zip', 'application/zip', res);
  });

  app.get('/bezzlepulse_hostinger_upload.tar.gz', (_req, res) => {
    sendHostingerArchive('bezzlepulse_hostinger_upload.tar.gz', 'application/gzip', res);
  });

  app.get(['/docker-compose.yml', '/compose.yaml'], (_req, res) => {
    const composePath = path.resolve(process.cwd(), 'docker-compose.yml');
    if (!fs.existsSync(composePath)) {
      res.status(404).type('text/plain').send('docker-compose.yml not found');
      return;
    }
    res.type('text/yaml').sendFile(composePath);
  });

  app.get('/bezzlepulse_hostinger_batch.sh', (_req, res) => {
    sendHostingerArchive('bezzlepulse_hostinger_batch.sh', 'application/x-sh', res);
  });

  app.get(['/sw.js', '/service-worker.js'], (_req, res) => {
    const swPath = path.resolve(process.cwd(), 'public/sw.js');
    if (!fs.existsSync(swPath)) {
      res.status(404).type('text/plain').send('Service worker not found');
      return;
    }
    res.setHeader('Content-Type', 'application/javascript; charset=utf-8');
    res.setHeader('Service-Worker-Allowed', '/');
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(swPath);
  });

  const sendPublicReconciliationFile = (
    filename: string,
    mimeType: string,
    res: express.Response,
  ) => {
    const safeName = path.basename(filename);
    const publicDir = path.resolve(process.cwd(), 'public');
    const distDir = path.resolve(process.cwd(), 'dist');
    const publicCandidate = path.resolve(publicDir, safeName);
    const distCandidate = path.resolve(distDir, safeName);
    const targetPath =
      publicCandidate.startsWith(publicDir + path.sep) && fs.existsSync(publicCandidate)
        ? publicCandidate
        : distCandidate.startsWith(distDir + path.sep) && fs.existsSync(distCandidate)
          ? distCandidate
          : '';
    if (!targetPath) {
      res.status(404).json({ ok: false, error: `${safeName} not found.` });
      return;
    }
    res.setHeader('Content-Type', mimeType);
    res.setHeader('Content-Disposition', `attachment; filename="${safeName}"`);
    res.setHeader('Cache-Control', 'no-store');
    res.sendFile(targetPath);
  };

  app.get(
    ['/orizen_reconciliation_pilot_OG-BP-20261227-01.zip', '/api/orizen/reconciliation-pilot.zip'],
    (_req, res) => {
      sendPublicReconciliationFile(
        'orizen_reconciliation_pilot_OG-BP-20261227-01.zip',
        'application/zip',
        res,
      );
    },
  );

  app.get(
    ['/orizen_reconciliation_briefing_OG-BP-20261227-01.md', '/api/orizen/reconciliation-briefing.md'],
    (_req, res) => {
      sendPublicReconciliationFile(
        'orizen_reconciliation_briefing_OG-BP-20261227-01.md',
        'text/markdown; charset=utf-8',
        res,
      );
    },
  );

  const resolveRequestOrigin = (req: express.Request): string => {
    const rawHost = String(req.headers['x-forwarded-host'] || req.headers.host || '')
      .split(',')[0]
      .trim();
    if (!rawHost) {
      return process.env.APP_URL || 'https://bezzlepulse.tech';
    }
    const rawProto = String(req.headers['x-forwarded-proto'] || req.protocol || 'https')
      .split(',')[0]
      .trim();
    const proto =
      rawHost.startsWith('localhost') || rawHost.startsWith('127.0.0.1')
        ? rawProto || 'http'
        : 'https';
    return `${proto}://${rawHost}`;
  };

  const injectShareMeta = (html: string, req: express.Request): string => {
    const origin = resolveRequestOrigin(req);
    const shareUrl = `${origin}${req.originalUrl || '/'}`;
    const canonicalUrl = `${origin}${req.path === '/' ? '' : req.path}`;
    const ua = String(req.headers['user-agent'] || '');
    const isFacebookCrawler = /facebookexternalhit|facebot/i.test(ua);

    let result = html
      .replace(
        /https:\/\/bezzlepulse\.tech\/(assets\/(?:tv-recommendation-card\.png|tv-tile-wide\.png)|assets\/aistudio\/(?:logo_whatsapp_card\.jpg|logo_neon_pulse\.mp4|logo_neon_pulse\.gif|logo_neon_pulse_fb\.gif|logo_share_card\.png|logo_dd1cb3d5\.png)|favicon-512\.png)/g,
        `${origin}/$1`,
      )
      .replace(/(<meta\s+property="og:url"\s+content=")[^"]*(")/i, `$1${shareUrl.replace(/"/g, '&quot;')}$2`)
      .replace(/(<link\s+rel="canonical"\s+href=")[^"]*(")/i, `$1${canonicalUrl.replace(/"/g, '&quot;')}$2`);

    if (isFacebookCrawler) {
      const fbGifUrl = `${origin}/assets/aistudio/logo_neon_pulse_fb.gif`;
      result = result
        .replace(
          /(<meta\s+property="og:image"\s+content=")[^"]*logo_whatsapp_card\.jpg(")/i,
          `$1${fbGifUrl}$2`,
        )
        .replace(
          /(<meta\s+property="og:image:secure_url"\s+content=")[^"]*logo_whatsapp_card\.jpg(")/i,
          `$1${fbGifUrl}$2`,
        )
        .replace(
          /(<meta\s+property="og:image:type"\s+content=")image\/jpeg(")/i,
          '$1image/gif$2',
        )
        .replace(
          /(<meta\s+property="og:image:width"\s+content=")1200(")/i,
          '$1600$2',
        )
        .replace(
          /(<meta\s+property="og:image:height"\s+content=")630(")/i,
          '$1600$2',
        );
    }

    return result;
  };

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });

    app.use(async (req, res, next) => {
      if (req.method !== 'GET') return next();
      const reqPath = req.path || '/';
      const accept = String(req.headers.accept || '');
      const acceptsPage = accept === '' || accept.includes('text/html') || accept.includes('*/*');
      const isPageRoute =
        reqPath === '/' ||
        (!path.extname(reqPath) &&
          !reqPath.startsWith('/api/') &&
          !reqPath.startsWith('/@') &&
          !reqPath.startsWith('/__') &&
          !reqPath.startsWith('/src/') &&
          !reqPath.startsWith('/node_modules/') &&
          !reqPath.startsWith('/assets/'));

      if (!acceptsPage || !isPageRoute) {
        return next();
      }

      try {
        const indexPath = path.resolve(process.cwd(), 'index.html');
        let template = fs.readFileSync(indexPath, 'utf-8');
        template = await vite.transformIndexHtml(req.originalUrl, template);
        const finalHtml = injectShareMeta(template, req);
        res
          .status(200)
          .set({
            'Content-Type': 'text/html',
            'Cache-Control': 'no-store, no-cache, must-revalidate',
          })
          .end(finalHtml);
      } catch (err) {
        vite.ssrFixStacktrace(err as Error);
        next(err);
      }
    });

    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(
      express.static(distDir, {
        index: false,
        setHeaders: (res, filePath) => {
          const base = path.basename(filePath);
          if (base === 'index.html') {
            res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate');
          } else if (/-[A-Za-z0-9_-]{8}\.(js|css|woff2?)$/i.test(base)) {
            res.setHeader('Cache-Control', 'public, max-age=31536000, immutable');
          } else {
            res.setHeader('Cache-Control', 'public, max-age=86400');
          }
        },
      }),
    );
    app.get('*', (req, res) => {
      const htmlPath = path.join(distDir, 'index.html');
      if (!fs.existsSync(htmlPath)) {
        res.status(503).type('text/plain').send('Application is starting up. Please refresh in a moment.');
        return;
      }
      const rawHtml = fs.readFileSync(htmlPath, 'utf-8');
      res
        .status(200)
        .set({
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate',
        })
        .end(injectShareMeta(rawHtml, req));
    });
  }

  const port = 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`BezzlePulse server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
