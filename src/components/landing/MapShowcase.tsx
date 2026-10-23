import Link from 'next/link';
import type { RecyclingPoint } from '@/lib/api/client';
import { Container } from '@/components/ui/Container';
import { FeaturedPointCard } from './FeaturedPointCard';
import { MapPreview } from './MapPreview';

type Props = {
  points: RecyclingPoint[];
};

export function MapShowcase({ points }: Props) {
  const featured = points[0] ?? null;

  return (
    <section className="py-16 sm:py-20">
      <Container>
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
              Explora el mapa interactivo
            </h2>
            <p className="mt-2 text-muted">
              Puntos ecológicos, recicladores y reportes en toda Bogotá.
            </p>
          </div>
          <Link
            href="/mapa"
            className="hidden shrink-0 text-sm font-medium text-primary hover:underline sm:block"
          >
            Ver mapa completo →
          </Link>
        </div>
        <div className="grid gap-6 lg:grid-cols-5 lg:gap-8">
          <div className="overflow-hidden rounded-[var(--radius-xl)] border border-border shadow-md lg:col-span-3">
            <MapPreview points={points.slice(0, 12)} />
          </div>
          <div className="lg:col-span-2">
            <FeaturedPointCard point={featured} />
          </div>
        </div>
        <Link
          href="/mapa"
          className="mt-4 inline-block text-sm font-medium text-primary hover:underline sm:hidden"
        >
          Ver mapa completo →
        </Link>
      </Container>
    </section>
  );
}
