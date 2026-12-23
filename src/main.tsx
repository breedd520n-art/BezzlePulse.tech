import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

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

createRoot(document.getElementById('root')!).render(<App />);
