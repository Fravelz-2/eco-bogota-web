'use client';

import Link from 'next/link';
import { useMemo } from 'react';
import { MapContainer, Marker, TileLayer } from 'react-leaflet';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { RecyclingPoint } from '@/lib/api/client';
import { BOGOTA_CENTER, getMapPositions, pointIcon, TILE_LAYER } from '@/lib/map/config';
import { resolveMapPoints } from '@/lib/map/fallback-points';
import { MapBounds } from './MapBounds';
import 'leaflet/dist/leaflet.css';

type Props = {
  points: RecyclingPoint[];
};

export function MapPreviewMap({ points }: Props) {
  const { points: mapPoints, isDemo } = resolveMapPoints(points);
  const featured = mapPoints[0];
  const positions = useMemo(() => getMapPositions(mapPoints), [mapPoints]);

  return (
    <div className="relative isolate z-0 overflow-hidden rounded-2xl border border-border bg-surface-muted shadow-xl">
      <div className="aspect-[4/3] w-full">
        <MapContainer
          center={BOGOTA_CENTER}
          zoom={11}
          className="map-preview h-full w-full"
          scrollWheelZoom={false}
          dragging
          zoomControl={false}
          attributionControl={false}
        >
          <TileLayer attribution={TILE_LAYER.attribution} url={TILE_LAYER.url} />
          <MapBounds positions={positions} maxZoom={12} padding={[48, 48]} />
          {mapPoints.map((p) => (
            <Marker key={p.id} position={[p.latitude, p.longitude]} icon={pointIcon} />
          ))}
        </MapContainer>
      </div>

      {featured && (
        <div className="pointer-events-none absolute inset-x-4 bottom-4 z-[1000]">
          <Card className="pointer-events-auto border-border bg-surface/95 p-4 shadow-lg backdrop-blur">
            <p className="text-xs font-medium text-primary">Punto ecológico</p>
            <h3 className="font-semibold text-foreground">{featured.name}</h3>
            <p className="mt-1 text-xs text-muted">{featured.address}</p>
            <p className="mt-1 text-xs text-muted">{featured.hours}</p>
            <Link
              href={`/puntos/${featured.slug}`}
              className="mt-2 inline-block text-xs font-semibold text-primary hover:underline"
            >
              Ver detalles →
            </Link>
          </Card>
        </div>
      )}

      {isDemo && (
        <p className="absolute left-4 top-4 z-[1000] rounded-lg bg-warning-bg px-3 py-1.5 text-xs font-medium text-warning">
          Datos de demostración
        </p>
      )}

      <Button
        href="/mapa"
        variant="secondary"
        size="sm"
        className="absolute right-4 top-4 z-[1000] bg-surface/90 backdrop-blur"
      >
        Ver mapa completo
      </Button>
    </div>
  );
}
