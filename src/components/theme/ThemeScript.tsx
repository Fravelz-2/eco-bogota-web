import Script from 'next/script';
import { STORAGE_KEY } from '@/lib/theme';

export function ThemeScript() {
  const script = `(function(){try{var s=localStorage.getItem(${JSON.stringify(STORAGE_KEY)});var d=window.matchMedia('(prefers-color-scheme: dark)').matches;var dark=s==='dark'||(!s&&d);document.documentElement.classList.toggle('dark',dark)}catch(e){}})();`;

  return (
    <Script id="theme-script" strategy="afterInteractive">
      {script}
    </Script>
  );
}
