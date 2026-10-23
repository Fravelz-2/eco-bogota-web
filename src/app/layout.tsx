import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { Analytics } from '@/components/analytics/Analytics';
import { ThemeScript } from '@/components/theme/ThemeScript';
import './globals.css';

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
});

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: 'EcoBogotá',
    template: '%s | EcoBogotá',
  },
  description:
    'Plataforma ambiental de Bogotá: puntos ecológicos, reciclaje y datos abiertos.',
  openGraph: {
    type: 'website',
    locale: 'es_CO',
    siteName: 'EcoBogotá',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'EcoBogotá' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'EcoBogotá',
    description:
      'Plataforma ambiental de Bogotá: puntos ecológicos, reciclaje y datos abiertos.',
    images: ['/og-image.png'],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-full flex flex-col">
        <Analytics />
        {children}
      </body>
    </html>
  );
}
