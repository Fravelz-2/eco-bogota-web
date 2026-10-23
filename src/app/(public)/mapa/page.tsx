import type { Metadata } from 'next';
import Link from 'next/link';
import { MapPageClient } from '@/components/map/MapPageClient';
import {
  apiFetchList,
  type MapReport,
  type RecyclingPoint,
  type RecyclerProfile,
} from '@/lib/api/client';

export const metadata: Metadata = {
  title: 'Mapa ecológico de Bogotá',
  description:
    'Mapa interactivo con puntos ecológicos y recicladores verificados en Bogotá. Filtra por material y horarios.',
  alternates: { canonical: '/mapa' },
  openGraph: {
    title: 'Mapa ecológico de Bogotá',
    description:
      'Mapa interactivo con puntos ecológicos y recicladores verificados en Bogotá.',
    url: '/mapa',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'EcoBogotá' }],
  },
};

export default async function MapPage() {
  const [points, recyclers, reports] = await Promise.all([
    apiFetchList<RecyclingPoint>(
      `/open-data/points?bbox=${encodeURIComponent('4.47,-74.22,4.83,-73.99')}&limit=200`,
    ).catch(() => [] as RecyclingPoint[]),
    apiFetchList<RecyclerProfile>('/open-data/recyclers').catch(
      () => [] as RecyclerProfile[],
    ),
    apiFetchList<MapReport>('/open-data/reports').catch(() => [] as MapReport[]),
  ]);

  return (
    <div className="relative h-full min-h-0">
      <Link
        href="/mapa/lista"
        className="absolute left-3 top-3 z-[1000] rounded-[var(--radius-md)] border border-border bg-surface px-3 py-1.5 text-xs font-medium text-foreground shadow-sm hover:bg-surface-muted"
      >
        Ver lista accesible
      </Link>
      <MapPageClient points={points} recyclers={recyclers} reports={reports} />
    </div>
  );
}
