import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { apiFetch, type RecyclingPoint } from '@/lib/api/client';
import { toSafeJsonLd } from '@/lib/json-ld';

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  let point: RecyclingPoint | null = null;
  try {
    point = await apiFetch<RecyclingPoint>(`/points/${slug}`);
  } catch {
    point = null;
  }
  if (!point) return { title: 'Punto no encontrado' };
  return {
    title: point.name,
    description: `${point.name} — ${point.address}. Materiales: ${point.materials.join(', ')}.`,
    alternates: { canonical: `/puntos/${slug}` },
    openGraph: {
      title: point.name,
      description: point.address,
      url: `${SITE_URL}/puntos/${slug}`,
      images: [{ url: '/og-image.png', width: 1200, height: 630, alt: point.name }],
    },
  };
}

export default async function PointPage({ params }: Props) {
  const { slug } = await params;
  let point: RecyclingPoint | null = null;
  try {
    point = await apiFetch<RecyclingPoint>(`/points/${slug}`);
  } catch {
    point = null;
  }

  if (!point) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'RecyclingCenter',
    name: point.name,
    address: point.address,
    geo: {
      '@type': 'GeoCoordinates',
      latitude: point.latitude,
      longitude: point.longitude,
    },
  };

  return (
    <Container size="default" className="py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: toSafeJsonLd(jsonLd) }}
      />
      <nav className="text-sm text-primary">
        <Link href="/">Inicio</Link>
        <span className="mx-2 text-muted">/</span>
        <Link href="/mapa">Mapa</Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-muted">{point.name}</span>
      </nav>
      <h1 className="mt-4 text-3xl font-bold text-foreground">{point.name}</h1>
      <p className="mt-2 text-muted">{point.address}</p>
      <dl className="mt-6 space-y-3">
        <div>
          <dt className="text-sm font-medium text-muted">Horario</dt>
          <dd className="text-foreground">{point.hours}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-muted">Materiales</dt>
          <dd className="text-foreground">{point.materials.join(', ')}</dd>
        </div>
        <div>
          <dt className="text-sm font-medium text-muted">Categoría</dt>
          <dd className="text-foreground">{point.category}</dd>
        </div>
      </dl>
      <Button href="/mapa" className="mt-8">
        Ver en el mapa
      </Button>
    </Container>
  );
}
