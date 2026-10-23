'use client';

import { useEffect } from 'react';
import L from 'leaflet';
import { useMap } from 'react-leaflet';
import { BOGOTA_CENTER } from '@/lib/map/config';

type Props = {
  positions: [number, number][];
  maxZoom?: number;
  padding?: [number, number];
};

export function MapBounds({ positions, maxZoom = 13, padding = [32, 32] }: Props) {
  const map = useMap();

  useEffect(() => {
    if (positions.length === 0) {
      map.setView(BOGOTA_CENTER, 11);
      return;
    }

    if (positions.length === 1) {
      map.setView(positions[0], 13);
      return;
    }

    map.fitBounds(L.latLngBounds(positions), { padding, maxZoom });
  }, [map, positions, maxZoom, padding]);

  return null;
}
