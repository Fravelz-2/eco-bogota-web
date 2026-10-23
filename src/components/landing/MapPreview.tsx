'use client';

import dynamic from 'next/dynamic';
import type { RecyclingPoint } from '@/lib/api/client';

const MapPreviewMap = dynamic(
  () => import('@/components/map/MapPreviewMap').then((m) => m.MapPreviewMap),
  {
    ssr: false,
    loading: () => (
      <div className="aspect-[4/3] animate-pulse rounded-2xl border border-border bg-surface-muted" />
    ),
  },
);

type Props = {
  points: RecyclingPoint[];
};

export function MapPreview({ points }: Props) {
  return <MapPreviewMap points={points} />;
}
