'use client';

import dynamic from 'next/dynamic';
import type { MapReport, RecyclingPoint, RecyclerProfile } from '@/lib/api/client';

const EcoMap = dynamic(() => import('@/components/map/EcoMap').then((m) => m.EcoMap), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-surface-muted">
      <div className="flex flex-col items-center gap-3 text-center">
        <div className="h-8 w-8 animate-pulse rounded-full bg-primary-muted" />
        <p className="text-sm text-muted">Cargando mapa…</p>
      </div>
    </div>
  ),
});

type Props = {
  points: RecyclingPoint[];
  recyclers: RecyclerProfile[];
  reports: MapReport[];
};

export function MapPageClient({ points, recyclers, reports }: Props) {
  return (
    <div className="h-full min-h-0">
      <EcoMap points={points} recyclers={recyclers} reports={reports} />
    </div>
  );
}
