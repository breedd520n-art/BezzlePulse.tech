// Domain separate, system integrate
import { themes, defaultTheme, type ThemeConfig } from './domain/themes';
import { showChoices, type GameChoice, type GameChoiceType } from './domain/choices';
import { MetaPulse } from './system/meta-pulse';
import { SmartTrackerV8 } from './system/smart-tracker-v8';
import { SauceOShield } from './system/sauce-o-shield';

export { themes, defaultTheme, showChoices };
export type { ThemeConfig, GameChoice, GameChoiceType };
export { MetaPulse };
export { SmartTrackerV8 };
export { SauceOShield };

let currentTheme: ThemeConfig = defaultTheme;
let isSauceOStarted = false;

/**
 * Computes a high-contrast foreground color (#04140e or #ffffff)
 * so text on var(--main) buttons stays legible across all 24 themes.
 */
export function getReadableTextOnColor(hex: string): string {
  const clean = (hex || '').replace('#', '').trim();
  if (clean.length !== 3 && clean.length !== 6) {
    return '#04140e';
  }
  const full =
    clean.length === 3
      ? clean
          .split('')
          .map((c) => c + c)
          .join('')
      : clean;
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  if (Number.isNaN(r) || Number.isNaN(g) || Number.isNaN(b)) {
    return '#04140e';
  }
  const luminance = (0.299 * r + 0.587 * g + 0.114 * b) / 255;
  return luminance > 0.58 ? '#04140e' : '#ffffff';
}

export function applyTheme(theme: ThemeConfig, persist = true): void {
  currentTheme = theme;
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.style.setProperty('--main', theme.main);
    document.documentElement.style.setProperty('--dark', theme.dark);
    if (theme.accent) {
      document.documentElement.style.setProperty('--accent', theme.accent);
    }
    document.documentElement.style.setProperty(
      '--main-contrast',
      getReadableTextOnColor(theme.main),
    );
    if (persist) {
      try {
        localStorage.setItem('bezzlepulse_theme_id', theme.id);
      } catch {
        // localStorage may be unavailable
      }
    }
    window.dispatchEvent(
      new CustomEvent('bezzlepulse:theme-changed', {
        detail: theme,
      }),
    );
  }
}

export function getCurrentTheme(): ThemeConfig {
  return currentTheme;
}

export function getSavedTheme(): ThemeConfig | null {
  try {
    const savedId = localStorage.getItem('bezzlepulse_theme_id');
    if (!savedId) return null;
    if (savedId === defaultTheme.id) return defaultTheme;
    return themes.find((t) => t.id === savedId) ?? null;
  } catch {
    return null;
  }
}

export function startSauceO() {
  // Start wid di DEFAULT piece always (without wiping saved preference)
  if (!isSauceOStarted) {
    isSauceOStarted = true;
    applyTheme(defaultTheme, false);
  }

  // Integrate inna system, no mix
  MetaPulse.connect();
  SmartTrackerV8.connect();
  SauceOShield.activate();

  // User can change to di 24 extra colors
  return {
    themes,
    defaultTheme,
    changeTheme: (theme: ThemeConfig) => applyTheme(theme, true),
    showChoices,
  };
}
