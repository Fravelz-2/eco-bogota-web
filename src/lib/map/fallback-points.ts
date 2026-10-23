import type { RecyclingPoint } from '@/lib/api/client';

/** Puntos de demostración cuando la API no está disponible (desarrollo local). */
const FALLBACK_POINTS: RecyclingPoint[] = [
  {
    id: 'demo-1',
    name: 'Punto Verde Chapinero',
    slug: 'punto-verde-chapinero',
    address: 'Calle 63 # 13-45, Chapinero',
    latitude: 4.6486,
    longitude: -74.0628,
    hours: 'Lun–Sáb 8:00–18:00',
    materials: ['Plástico', 'Papel', 'Vidrio', 'Metal'],
    category: 'general',
  },
  {
    id: 'demo-2',
    name: 'Centro de Acopio Usaquén',
    slug: 'centro-acopio-usaquen',
    address: 'Carrera 7 # 127-48, Usaquén',
    latitude: 4.711,
    longitude: -74.0321,
    hours: 'Mar–Dom 9:00–17:00',
    materials: ['Electrónicos', 'Pilas', 'Bombillos'],
    category: 'electronics',
  },
  {
    id: 'demo-3',
    name: 'Punto Ropa Reutilizable Teusaquillo',
    slug: 'punto-ropa-teusaquillo',
    address: 'Av. Caracas # 45-12, Teusaquillo',
    latitude: 4.5981,
    longitude: -74.0758,
    hours: 'Lun–Vie 10:00–16:00',
    materials: ['Ropa', 'Textiles', 'Calzado'],
    category: 'clothing',
  },
  {
    id: 'demo-4',
    name: 'Recolección Aceite Usado Engativá',
    slug: 'aceite-usado-engativa',
    address: 'Calle 26 # 69-76, Engativá',
    latitude: 4.628,
    longitude: -74.0945,
    hours: 'Mié–Sáb 8:00–14:00',
    materials: ['Aceite de cocina usado'],
    category: 'oil',
  },
  {
    id: 'demo-5',
    name: 'Punto Verde Kennedy',
    slug: 'punto-verde-kennedy',
    address: 'Av. Primero de Mayo # 45-20, Kennedy',
    latitude: 4.6289,
    longitude: -74.1534,
    hours: 'Lun–Sáb 7:30–17:30',
    materials: ['Plástico', 'Papel', 'Vidrio'],
    category: 'general',
  },
  {
    id: 'demo-6',
    name: 'Centro Ambiental Suba',
    slug: 'centro-ambiental-suba',
    address: 'Calle 127 # 57-30, Suba',
    latitude: 4.7183,
    longitude: -74.0721,
    hours: 'Lun–Vie 8:00–17:00',
    materials: ['Plástico', 'Metal', 'Pilas'],
    category: 'general',
  },
];

export function resolveMapPoints(points: RecyclingPoint[]): {
  points: RecyclingPoint[];
  isDemo: boolean;
} {
  if (points.length > 0) {
    return { points, isDemo: false };
  }
  if (process.env.NODE_ENV === 'development') {
    return { points: FALLBACK_POINTS, isDemo: true };
  }
  return { points: [], isDemo: false };
}
