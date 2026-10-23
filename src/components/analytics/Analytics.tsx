'use client';

import Script from 'next/script';
import { ANALYTICS_ID } from '@/lib/config';

export function Analytics() {
  if (!ANALYTICS_ID) return null;

  if (ANALYTICS_ID.startsWith('G-')) {
    return (
      <>
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${ANALYTICS_ID}`}
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', '${ANALYTICS_ID}');
          `}
        </Script>
      </>
    );
  }

  return (
    <Script
      defer
      data-domain={ANALYTICS_ID}
      src="https://plausible.io/js/script.js"
      strategy="afterInteractive"
    />
  );
}
