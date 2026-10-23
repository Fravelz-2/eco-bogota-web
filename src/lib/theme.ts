export const STORAGE_KEY = 'ecobogota-theme';
export const THEME_EVENT = 'ecobogota-theme';

export function readDarkPreference(): boolean {
  if (typeof window === 'undefined') return false;
  const stored = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  return stored === 'dark' || (!stored && prefersDark);
}

export function applyThemePreference(dark: boolean) {
  document.documentElement.classList.toggle('dark', dark);
}
