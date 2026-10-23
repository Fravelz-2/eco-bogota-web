import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Icon } from '@/components/icons/Icon';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { apiFetchList, type RecyclingPoint } from '@/lib/api/client';
import { getMaterial, MATERIAL_SLUGS } from '@/lib/data/materials';
import { toSafeJsonLd } from '@/lib/json-ld';

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return MATERIAL_SLUGS.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) return { title: 'Material no encontrado' };
  return {
    title: `¿Qué es ${material.title}? Guía de reciclaje`,
    description: material.encyclopedia.what,
    alternates: { canonical: `/material/${slug}` },
    openGraph: {
      title: `${material.title} — Enciclopedia ambiental`,
      description: material.encyclopedia.what,
    },
  };
}

const SECTIONS = [
  { key: 'what', label: '¿Qué es?' },
  { key: 'howToRecognize', label: '¿Cómo reconocerlo?' },
  { key: 'recyclable', label: '¿Es reciclable?' },
  { key: 'degradation', label: '¿Cuánto tarda en degradarse?' },
  { key: 'howToRecycle', label: '¿Cómo reciclarlo?' },
  { key: 'whatIsMade', label: '¿Qué se fabrica con él?' },
] as const;

export default async function MaterialEncyclopediaPage({ params }: Props) {
  const { slug } = await params;
  const material = getMaterial(slug);
  if (!material) notFound();

  let points: RecyclingPoint[] = [];
  try {
    points = await apiFetchList<RecyclingPoint>(
      `/points?material=${encodeURIComponent(material.apiMaterial)}`,
    );
  } catch {
    points = [];
  }

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: material.title,
    description: material.encyclopedia.what,
    about: { '@type': 'Thing', name: material.title },
  };

  return (
    <Container size="default" className="py-12">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toSafeJsonLd(jsonLd) }}
        />

        <nav className="text-sm text-primary">
          <Link href="/">Inicio</Link>
          <span className="mx-2 text-muted">/</span>
          <Link href={`/reciclaje/${slug}/bogota`}>Reciclaje</Link>
          <span className="mx-2 text-muted">/</span>
          <span className="text-muted">{material.title}</span>
        </nav>

        <header className="mt-6">
          <Icon name={material.icon} className="h-10 w-10 text-primary" />
          <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            {material.title}
          </h1>
          <p className="mt-2 text-lg text-muted">{material.description}</p>
        </header>

        <div className="mt-10 space-y-8">
          {SECTIONS.map(({ key, label }) => (
            <section key={key}>
              <h2 className="text-xl font-semibold text-foreground">{label}</h2>
              <p className="mt-2 leading-relaxed text-muted">
                {material.encyclopedia[key]}
              </p>
            </section>
          ))}
        </div>

        <Card className="mt-12 bg-surface-muted">
          <h2 className="text-xl font-semibold text-foreground">
            ¿Dónde llevarlo en Bogotá?
          </h2>
          <p className="mt-2 text-muted">
            {points.length > 0
              ? `Hay ${points.length} punto${points.length > 1 ? 's' : ''} ecológico${points.length > 1 ? 's' : ''} que aceptan ${material.title.toLowerCase()}.`
              : 'Consulta el mapa para encontrar puntos cercanos.'}
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href={`/reciclaje/${slug}/bogota`}>Ver puntos cercanos →</Button>
            <Button href="/mapa" variant="outline">
              Abrir mapa
            </Button>
          </div>
        </Card>
      </article>
    </Container>
  );
}
