# BezzlePulse — Hostinger Deployment Package

Welcome to the official deployment guide for **BezzlePulse** (founded by Joel Samuel Oakley / BEZZLE BEZZLE ENT.).

## What is Included in this Package (`dist/`)
- `index.html` — Fully optimized entry point with OpenGraph social cards, Twitter cards, Schema.org JSON-LD structured data, and Google AdSense integration (`ca-pub-8228982942202142`).
- `ads.txt` — Google AdSense crawler verification (`google.com, pub-8228982942202142, DIRECT, f08c47fec0942fa0`).
- `manifest.json` — Progressive Web App (PWA) manifest for 1-click mobile & desktop app installation.
- `assets/` — Bundled React components, Tailwind styles, and media assets.

---

## Step-by-Step Instructions to Upload to Hostinger

1. **Log in to Hostinger:**
   - Go to [Hostinger HPanel](https://hpanel.hostinger.com) and select your domain.

2. **Open File Manager:**
   - Navigate to **Files** -> **File Manager**.
   - Open the **`public_html`** folder for your domain.

3. **Upload Files:**
   - Delete any default `index.php` or placeholder HTML file in `public_html`.
   - Upload all files and folders located inside the **`dist/`** directory directly into **`public_html`**.
   - Ensure `ads.txt` is in the root of `public_html` (i.e. `https://yourdomain.com/ads.txt`).

4. **Verify Live AdSense & Withdrawals:**
   - Visit `https://yourdomain.com`.
   - Google AdSense will automatically detect your `ads.txt` and begin serving ads.
   - Users can explore live feeds, listen to Jamaican Sound System tracks, and request optional withdrawals via BEP-20 (BNB Chain), Base, Polygon, Arbitrum, Solana, Bitcoin Lightning, Stripe, PayPal, Cash App, Venmo, Wise, Zelle, or Jamaican Banks!
