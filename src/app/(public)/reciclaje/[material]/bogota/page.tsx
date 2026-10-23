import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { apiFetchList, type RecyclingPoint } from '@/lib/api/client';
import { getMaterial, MATERIAL_SLUGS } from '@/lib/data/materials';
import { toSafeJsonLd } from '@/lib/json-ld';

type Props = { params: Promise<{ material: string }> };

export function generateStaticParams() {
  return MATERIAL_SLUGS.map((material) => ({ material }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { material: slug } = await params;
  const info = getMaterial(slug);
  if (!info) return { title: 'Material no encontrado' };
  return {
    title: `¿Dónde reciclar ${info.title} en Bogotá?`,
    description: info.description,
    alternates: { canonical: `/reciclaje/${slug}/bogota` },
    openGraph: {
      title: `Reciclar ${info.title} en Bogotá`,
      description: info.description,
    },
  };
}

export default async function MaterialPage({ params }: Props) {
  const { material: slug } = await params;
  const info = getMaterial(slug);
  if (!info) notFound();

  let points: RecyclingPoint[] = [];
  try {
    points = await apiFetchList<RecyclingPoint>(
      `/points?material=${encodeURIComponent(info.apiMaterial)}`,
    );
  } catch {
    points = [];
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: `Puntos para reciclar ${info.title} en Bogotá`,
    numberOfItems: points.length,
    itemListElement: points.map((p, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      item: {
        '@type': 'RecyclingCenter',
        name: p.name,
        address: p.address,
        url: `/puntos/${p.slug}`,
      },
    })),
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
        <span className="text-muted">Reciclaje en Bogotá</span>
      </nav>

      <h1 className="mt-4 text-3xl font-bold text-foreground sm:text-4xl">
        ¿Dónde reciclar {info.title} en Bogotá?
      </h1>
      <p className="mt-2 text-lg text-muted">{info.description}</p>

      <p className="mt-4 text-sm text-muted">
        <Link
          href={`/material/${slug}`}
          className="font-medium text-primary hover:underline"
        >
          Leer guía completa sobre {info.title.toLowerCase()} →
        </Link>
      </p>

      <ul className="mt-8 space-y-4">
        {points.map((p) => (
          <li key={p.id}>
            <Card>
              <Link
                href={`/puntos/${p.slug}`}
                className="font-semibold text-foreground hover:text-primary"
              >
                {p.name}
              </Link>
              <p className="text-sm text-muted">{p.address}</p>
              <p className="text-sm text-muted">
                {p.hours} · {p.materials.join(' · ')}
              </p>
            </Card>
          </li>
        ))}
        {points.length === 0 && (
          <li>
            <Card className="border-dashed text-center text-muted">
              No hay puntos registrados aún.{' '}
              <Link href="/mapa" className="font-medium text-primary hover:underline">
                Explora el mapa
              </Link>{' '}
              para ver todos los puntos ecológicos.
            </Card>
          </li>
        )}
      </ul>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href="/mapa">Ver en el mapa</Button>
        <Button href={`/material/${slug}`} variant="outline">
          Guía del material
        </Button>
      </div>
    </Container>
  );
}
