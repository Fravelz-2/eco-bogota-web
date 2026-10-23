import type { Metadata } from 'next';
import Link from 'next/link';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import {
  apiFetch,
  apiFetchList,
  type DashboardStats,
  type RecyclingPoint,
} from '@/lib/api/client';

export const metadata: Metadata = {
  title: 'Datos abiertos',
  description:
    'Estadísticas, mapas y datasets de EcoBogotá en formatos abiertos: JSON, CSV y API pública para investigadores y desarrolladores.',
  alternates: { canonical: '/datos-abiertos' },
};

import { API_URL } from '@/lib/config';

export default async function OpenDataPage() {
  let stats: DashboardStats | null = null;
  let points: RecyclingPoint[] = [];

  try {
    [stats, points] = await Promise.all([
      apiFetch<DashboardStats>('/open-data/dashboard'),
      apiFetchList<RecyclingPoint>('/open-data/points'),
    ]);
  } catch {
    stats = null;
    points = [];
  }

  const datasets = [
    {
      title: 'Puntos ecológicos',
      description: 'Ubicación, horarios y materiales aceptados en cada punto.',
      count: points.length,
      format: 'JSON',
      href: `${API_URL}/open-data/points`,
    },
    {
      title: 'Recicladores verificados',
      description: 'Directorio de recicladores de oficio con materiales y contacto.',
      count: stats?.verifiedRecyclers ?? 0,
      format: 'JSON',
      href: `${API_URL}/open-data/recyclers`,
    },
    {
      title: 'Estadísticas de la plataforma',
      description: 'Reportes, clasificaciones, CO₂ evitado y rankings escolares.',
      count: stats?.reports ?? 0,
      format: 'JSON',
      href: `${API_URL}/open-data/dashboard`,
    },
    {
      title: 'Exportación completa',
      description: 'Dataset unificado con todos los datos públicos de EcoBogotá.',
      count: null,
      format: 'JSON',
      href: `${API_URL}/open-data/export`,
    },
    {
      title: 'Puntos ecológicos (CSV)',
      description: 'Exportación tabular de puntos para aliados y hojas de cálculo.',
      count: points.length,
      format: 'CSV',
      href: `${API_URL}/open-data/export/points.csv`,
    },
    {
      title: 'Puntos ecológicos (GeoJSON)',
      description:
        'FeatureCollection RFC 7946 para QGIS, uMap, Leaflet y SIG de aliados locales.',
      count: points.length,
      format: 'GeoJSON',
      href: `${API_URL}/open-data/export/points.geojson`,
    },
  ];

  return (
    <Container className="py-12">
      <PageHeader
        title="Datos abiertos"
        description="Transparencia y acceso libre a la información ambiental de Bogotá. Universidades, periodistas y desarrolladores pueden usar estos datos para investigación, visualización y nuevas herramientas."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Reportes ciudadanos', value: stats?.reports ?? '—' },
          { label: 'Clasificaciones', value: stats?.classifications ?? '—' },
          { label: 'Puntos ecológicos', value: points.length || '—' },
          { label: 'CO₂ evitado (kg)', value: stats?.co2AvoidedKg?.toFixed(1) ?? '—' },
        ].map((s) => (
          <Card key={s.label}>
            <p className="text-sm text-muted">{s.label}</p>
            <p className="mt-1 text-3xl font-bold text-primary">{s.value}</p>
          </Card>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-xl font-semibold text-foreground">Datasets disponibles</h2>
        <div className="mt-6 space-y-4">
          {datasets.map((d) => (
            <Card
              key={d.title}
              className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
            >
              <div>
                <h3 className="font-semibold text-foreground">{d.title}</h3>
                <p className="mt-1 text-sm text-muted">{d.description}</p>
                <div className="mt-2 flex gap-2">
                  <Badge variant="primary">{d.format}</Badge>
                  {d.count != null && (
                    <Badge variant="outline">{d.count} registros</Badge>
                  )}
                </div>
              </div>
              <Button
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0"
              >
                Descargar
              </Button>
            </Card>
          ))}
        </div>
      </section>

      <Card className="mt-12 bg-surface-muted">
        <h2 className="text-xl font-semibold text-foreground">API pública</h2>
        <p className="mt-2 text-sm text-muted">
          Todos los endpoints de datos abiertos son públicos y no requieren autenticación.
        </p>
        <pre className="mt-4 overflow-x-auto rounded-xl bg-foreground p-4 text-sm text-background">
          {`GET ${API_URL}/open-data/dashboard
GET ${API_URL}/open-data/points
GET ${API_URL}/open-data/recyclers
GET ${API_URL}/open-data/export
GET ${API_URL}/open-data/export/points.csv
GET ${API_URL}/open-data/export/points.geojson`}
        </pre>
        <p className="mt-4 text-sm text-muted">
          Los datos se actualizan cada 60 segundos. Para uso en producción, contacta al
          equipo de EcoBogotá.
        </p>
      </Card>

      <div className="mt-8">
        <Link href="/mapa" className="text-sm font-semibold text-primary hover:underline">
          Explorar datos en el mapa →
        </Link>
      </div>
    </Container>
  );
}
