'use client';

import { useCallback, useEffect, useSyncExternalStore } from 'react';
import {
  STORAGE_KEY,
  THEME_EVENT,
  applyThemePreference,
  readDarkPreference,
} from '@/lib/theme';
import { cn } from '@/lib/cn';

function subscribe(onStoreChange: () => void) {
  window.addEventListener(THEME_EVENT, onStoreChange);
  window.addEventListener('storage', onStoreChange);
  return () => {
    window.removeEventListener(THEME_EVENT, onStoreChange);
    window.removeEventListener('storage', onStoreChange);
  };
}

function SunIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
    </svg>
  );
}

function MoonIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      xmlns="http://www.w3.org/2000/svg"
      width="1em"
      height="1em"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function ThemeToggle() {
  const dark = useSyncExternalStore(subscribe, readDarkPreference, () => false);

  useEffect(() => {
    applyThemePreference(dark);
  }, [dark]);

  const toggle = useCallback(() => {
    const next = !readDarkPreference();
    localStorage.setItem(STORAGE_KEY, next ? 'dark' : 'light');
    window.dispatchEvent(new Event(THEME_EVENT));
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={dark ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
      title={dark ? 'Tema claro' : 'Tema oscuro'}
      className={cn(
        'rounded-[var(--radius-md)] p-2 text-muted-foreground transition-all',
        'hover:bg-surface-muted hover:text-foreground active:scale-95',
      )}
    >
      {dark ? (
        <SunIcon className="h-[1.125rem] w-[1.125rem] text-amber-500" />
      ) : (
        <MoonIcon className="h-[1.125rem] w-[1.125rem]" />
      )}
    </button>
  );
}
