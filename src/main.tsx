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

// Detect Smart TV browsers (or user-enabled Ultra-Stable TV Mode) before first paint
// to disable GPU-heavy blur/animation layers that freeze or crash TV WebViews.
try {
  const ua = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const isTvUa =
    /smart-?tv|googletv|appletv|hbbtv|pov_tv|netcast|web0s|webos|tizen|tcl|bravia|viera|hisense|vizio|philips|roku|aft[a-z]|silk|android tv|crkey|playstation|xbox|nintendo|opera tv|mibrowser|tv safari/i.test(
      ua,
    );
  const saved = localStorage.getItem('bezzlepulse_tv_mode');
  if (saved === '1' || (saved !== '0' && isTvUa)) {
    document.documentElement.classList.add('tv-mode');
  }
} catch {
  // ignore storage/UA errors on restricted TV WebViews
}

// Clean up any stale service workers from earlier static builds (which referenced
// a missing service-worker.js and caused offline/stuck loads on some devices).
try {
  if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => {
        for (const registration of registrations) {
          registration.unregister().catch(() => {});
        }
      })
      .catch(() => {});
  }
  if (typeof window !== 'undefined' && 'caches' in window) {
    window.caches
      .keys()
      .then((keys) => {
        for (const key of keys) {
          window.caches.delete(key).catch(() => {});
        }
      })
      .catch(() => {});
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
