// Domain separate, system integrate
import { themes, defaultTheme, type ThemeConfig } from './domain/themes';
import { MetaPulse } from './system/meta-pulse';
import { SmartTrackerV8 } from './system/smart-tracker-v8';

export { themes, defaultTheme };
export { MetaPulse };
export { SmartTrackerV8 };

let currentTheme: ThemeConfig = defaultTheme;

export function applyTheme(theme: ThemeConfig): void {
  currentTheme = theme;
  if (typeof document !== 'undefined' && document.documentElement) {
    document.documentElement.style.setProperty('--main', theme.main);
    document.documentElement.style.setProperty('--dark', theme.dark);
    if (theme.accent) {
      document.documentElement.style.setProperty('--accent', theme.accent);
    }
    // Also save in localStorage for persistence
    try {
      localStorage.setItem('bezzlepulse_theme_id', theme.id);
    } catch {
      // localStorage may be unavailable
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

export function startSauceO() {
  // Start wid di DEFAULT piece always
  applyTheme(defaultTheme);

  // Integrate inna system, no mix
  MetaPulse.connect();
  SmartTrackerV8.connect();

  // User can change to di 24 extra colors
  return { themes, changeTheme: applyTheme };
}
