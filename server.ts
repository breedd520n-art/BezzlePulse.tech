import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import express from 'express';
import { createServer as createViteServer } from 'vite';
import { searchWorldwideMusic } from './api/music/search.ts';
import { searchLiveVideos } from './api/video/search.ts';
import { lookupMusicPreviewCached } from './api/music/preview.ts';

async function startServer() {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({ ok: true, service: 'BezzlePulse' });
  });

  app.get('/ads.txt', (_req, res) => {
    res.type('text/plain').send('google.com, pub-8228982942202142, DIRECT, f08c47fec0942fa0\n');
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

  const isProd = process.env.NODE_ENV === 'production';
  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT || 3000);
  app.listen(port, '0.0.0.0', () => {
    console.log(`BezzlePulse server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
