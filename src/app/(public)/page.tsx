import type { Metadata } from 'next';
import { LandingSections } from '@/components/landing/LandingSections';
import { fetchArticles, fetchLandingData } from '@/lib/api/client';
import { CONTACT_EMAIL, SITE_URL } from '@/lib/config';
import { toSafeJsonLd } from '@/lib/json-ld';

export const metadata: Metadata = {
  title: 'EcoBogotá — La plataforma ambiental de Bogotá',
  description:
    'Encuentra puntos ecológicos, recicladores verificados, reporta problemas ambientales y aprende sobre reciclaje en Bogotá.',
  openGraph: {
    title: 'EcoBogotá — La plataforma ambiental de Bogotá',
    description:
      'Encuentra puntos ecológicos, recicladores verificados y educación ambiental.',
    type: 'website',
    url: SITE_URL,
  },
};

const orgJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'EcoBogotá',
  url: SITE_URL,
  description:
    'Plataforma ambiental de Bogotá: puntos ecológicos, recicladores y reportes ciudadanos.',
  email: CONTACT_EMAIL,
  areaServed: { '@type': 'City', name: 'Bogotá' },
};

export default async function HomePage() {
  const [landing, articles] = await Promise.all([fetchLandingData(), fetchArticles(4)]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toSafeJsonLd(orgJsonLd) }}
      />
      <LandingSections
        stats={landing.stats}
        points={landing.points}
        articles={articles}
        apiUnavailable={landing.apiUnavailable}
      />
    </>
  );
}
