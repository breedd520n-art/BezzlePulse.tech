import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import {ErrorBoundary} from './components/ErrorBoundary';
import './index.css';

// Clear the HTML boot watchdog timer once the entry module executes
try {
  (window as unknown as { __bpClearBootTimer?: () => void }).__bpClearBootTimer?.();
} catch {
  // ignore
}

// Detect Smart TVs, Puffin cloud browser, in-vehicle car radios, and low-RAM devices
// before first paint to disable GPU-heavy layers that cause lag or freeze WebViews.
try {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isTvOrCarOrPuffin =
    /smart-?tv|googletv|appletv|hbbtv|pov_tv|netcast|web0s|webos|tizen|tcl|bravia|viera|hisense|vizio|philips|roku|aft[a-z]|silk|android tv|crkey|playstation|xbox|nintendo|opera tv|mibrowser|tv safari|puffin|tesla|automotive|carplay|androidauto|car_browser|mbux|qnx|infotainment|polestar|uconnect|sync/i.test(
      ua,
    );
  const isLowMemoryOrCpu =
    ((navigator as unknown as { deviceMemory?: number }).deviceMemory &&
      (navigator as unknown as { deviceMemory?: number }).deviceMemory! <= 2) ||
    (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 2);
  const isSaveData = Boolean(
    (navigator as unknown as { connection?: { saveData?: boolean } }).connection?.saveData,
  );
  const search = typeof window !== 'undefined' ? window.location.search : '';
  const forceLite = /[?&](tv|lite|fast|puffin|car)=1/i.test(search);
  const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('bezzlepulse_tv_mode') : null;

  if (forceLite || saved === '1' || (saved !== '0' && (isTvOrCarOrPuffin || isLowMemoryOrCpu || isSaveData))) {
    document.documentElement.classList.add('tv-mode');
    document.documentElement.classList.add('lite-mode');
  }
} catch {
  // ignore storage/UA errors on restricted WebViews
}

// Register high-performance Service Worker on window load for lightning-speed cached launches
try {
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker
        .register('/sw.js', { scope: '/' })
        .catch(() => {});
    });
  }
} catch {
  // ignore
}

// Automatically recover once if a device loads a stale HTML shell referencing
// an old JS chunk hash after a deployment.
const CHUNK_RELOAD_KEY = 'bp_chunk_reload_once';
const triggerSafeChunkReload = () => {
  try {
    if (sessionStorage.getItem(CHUNK_RELOAD_KEY) === '1') return;
    sessionStorage.setItem(CHUNK_RELOAD_KEY, '1');
    window.location.reload();
  } catch {
    // ignore
  }
};

window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  triggerSafeChunkReload();
});

window.addEventListener('unhandledrejection', (event) => {
  const msg = String((event.reason && event.reason.message) || event.reason || '');
  if (
    /failed to fetch dynamically imported module|loading chunk|importing a module script failed/i.test(
      msg,
    )
  ) {
    triggerSafeChunkReload();
  }
});

createRoot(document.getElementById('root')!).render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>,
);
