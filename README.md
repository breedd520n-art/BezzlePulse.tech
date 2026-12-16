# BezzlePulse (`bezzlepulse.tech`)

**Founded by:** Joel Samuel Oakley — **BEZZLE BEZZLE ENT.** (`uglyhead777@gmail.com`)

BezzlePulse is a full-stack tropical live events, Jamaican Sound System streaming royalties (+$0.05 USDC per play), tourist shuttle / inDrive booking, Google AdSense 50/50 split, and multi-gateway payout platform.

---

## Hostinger Deployment (From GitHub)

### Option 1: Node.js Full-Stack Hosting (Recommended)
- **Framework / Runtime:** Node.js 20+
- **Install & Build Command:** `npm install && npm run build`
- **Start Command:** `npm start`
- **Port:** `3000`
- **Environment Variables:**
  - `NODE_ENV=production`
  - `PORT=3000`

### Option 2: Docker / VPS Hosting
Includes `Dockerfile`, `docker-compose.yml`, and `Caddyfile` configured for automatic HTTPS on `bezzlepulse.tech`:
```bash
docker compose up -d --build
```

### Option 3: Static Web Hosting (`public_html`)
1. Run `npm install && npm run build`
2. Upload the contents of `dist/` (includes `index.html`, `.htaccess`, `ads.txt`, `manifest.json`, `assets/`) into `public_html/`

---

## Google AdSense Verification
- **Publisher ID:** `ca-pub-8228982942202142`
- **Slot ID:** `9989744382`
- **ads.txt Path:** `/ads.txt` -> `google.com, pub-8228982942202142, DIRECT, f08c47fec0942fa0`
