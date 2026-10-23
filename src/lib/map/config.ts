import L from 'leaflet';
import type { RecyclingPoint } from '@/lib/api/client';

export const BOGOTA_CENTER: [number, number] = [4.711, -74.0721];

export const TILE_LAYER = {
  attribution:
    '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
  url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
} as const;

export const pointIcon = new L.DivIcon({
  className: '',
  html: '<div style="width:12px;height:12px;background:#047857;border:2px solid #fff;border-radius:50%;box-shadow:0 1px 4px rgba(0,0,0,.35)"></div>',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

export const recyclerIcon = new L.DivIcon({
  className: '',
  html: '<div style="background:#059669;width:14px;height:14px;border-radius:50%;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>',
  iconSize: [14, 14],
  iconAnchor: [7, 7],
});

export const reportIcon = new L.DivIcon({
  className: '',
  html: '<div style="background:#dc2626;width:12px;height:12px;border-radius:50%;border:2px solid white;box-shadow:0 1px 4px rgba(0,0,0,.4)"></div>',
  iconSize: [12, 12],
  iconAnchor: [6, 6],
});

export function getMapPositions(
  points: Pick<RecyclingPoint, 'latitude' | 'longitude'>[],
) {
  return points.map((p) => [p.latitude, p.longitude] as [number, number]);
}
