import type { Metadata } from 'next';
import Link from 'next/link';
import {
  apiFetchList,
  type MapReport,
  type RecyclingPoint,
  type RecyclerProfile,
} from '@/lib/api/client';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { resolveMapPoints } from '@/lib/map/fallback-points';

export const metadata: Metadata = {
  title: 'Lista de puntos ecológicos',
  description:
    'Lista accesible de puntos de reciclaje y reportes aprobados en Bogotá (alternativa al mapa).',
  alternates: { canonical: '/mapa/lista' },
};

/** Bogotá city bbox (guide 05): south,west,north,east */
const BOGOTA_BBOX = '4.47,-74.22,4.83,-73.99';

const REPORT_TYPE_LABELS: Record<string, string> = {
  ILLEGAL_DUMP: 'Vertedero ilegal',
  FULL_CONTAINER: 'Contenedor lleno',
  HAZARDOUS_WASTE: 'Residuo peligroso',
  OTHER: 'Otro',
};

export default async function MapListPage() {
  const [rawPoints, recyclers, reports] = await Promise.all([
    apiFetchList<RecyclingPoint>(
      `/open-data/points?bbox=${encodeURIComponent(BOGOTA_BBOX)}&limit=200`,
    ).catch(() => [] as RecyclingPoint[]),
    apiFetchList<RecyclerProfile>('/open-data/recyclers').catch(
      () => [] as RecyclerProfile[],
    ),
    apiFetchList<MapReport>('/open-data/reports').catch(() => [] as MapReport[]),
  ]);

  const { points, isDemo } = resolveMapPoints(rawPoints);

  return (
    <Container size="default" className="py-12">
      <PageHeader
        title="Lista de ubicaciones"
        description="Misma información que el mapa, en formato lista para teclado y lectores de pantalla."
      />
      <p className="mt-2 text-sm text-muted">
        <Link href="/mapa" className="text-primary underline-offset-2 hover:underline">
          Ver en mapa
        </Link>
        {' · '}
        Filtro bbox Bogotá ({BOGOTA_BBOX})
      </p>

      <nav className="mt-4" aria-label="Secciones de la lista">
        <ul className="flex flex-wrap gap-3 text-sm">
          <li>
            <a
              href="#list-points-heading"
              className="text-primary underline-offset-2 hover:underline"
            >
              Puntos
            </a>
          </li>
          <li>
            <a
              href="#list-recyclers-heading"
              className="text-primary underline-offset-2 hover:underline"
            >
              Recicladores
            </a>
          </li>
          <li>
            <a
              href="#list-reports-heading"
              className="text-primary underline-offset-2 hover:underline"
            >
              Reportes
            </a>
          </li>
        </ul>
      </nav>

      {isDemo && (
        <p className="mt-4 text-sm text-amber-800 dark:text-amber-200" role="status">
          Datos de demostración (API no disponible).
        </p>
      )}

      <section className="mt-8" aria-labelledby="list-points-heading">
        <h2
          id="list-points-heading"
          className="text-lg font-semibold text-foreground"
          tabIndex={-1}
        >
          Puntos ecológicos ({points.length})
        </h2>
        {points.length === 0 ? (
          <p className="mt-3 text-muted">
            No hay puntos en esta zona. Prueba ampliar el mapa.
          </p>
        ) : (
          <ul className="mt-4 divide-y divide-border border border-border">
            {points.map((p) => (
              <li key={p.id}>
                <Link
                  href={`/puntos/${p.slug}`}
                  className="block px-4 py-3 hover:bg-surface-muted focus:bg-surface-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  <span className="font-medium text-foreground">{p.name}</span>
                  <span className="mt-0.5 block text-sm text-muted">{p.address}</span>
                  <span className="mt-0.5 block text-xs text-muted">
                    {p.latitude.toFixed(4)}, {p.longitude.toFixed(4)}
                    {p.materials?.length
                      ? ` · ${p.materials.slice(0, 3).join(', ')}`
                      : ''}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10" aria-labelledby="list-recyclers-heading">
        <h2
          id="list-recyclers-heading"
          className="text-lg font-semibold text-foreground"
          tabIndex={-1}
        >
          Recicladores verificados ({recyclers.length})
        </h2>
        {recyclers.length === 0 ? (
          <p className="mt-3 text-muted">Sin recicladores verificados.</p>
        ) : (
          <ul className="mt-4 divide-y divide-border border border-border">
            {recyclers.map((r) => (
              <li key={r.id} className="px-4 py-3">
                <span className="font-medium text-foreground">{r.name}</span>
                <span className="mt-0.5 block text-sm text-muted">{r.address}</span>
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="mt-10" aria-labelledby="list-reports-heading">
        <h2
          id="list-reports-heading"
          className="text-lg font-semibold text-foreground"
          tabIndex={-1}
        >
          Reportes aprobados ({reports.length})
        </h2>
        <p className="mt-1 text-xs text-muted" id="list-reports-hint">
          Solo reportes aprobados (pendientes no aparecen aquí ni en el mapa).
        </p>
        {reports.length === 0 ? (
          <p className="mt-3 text-muted">Sin reportes aprobados en el mapa público.</p>
        ) : (
          <ul
            className="mt-4 divide-y divide-border border border-border"
            aria-describedby="list-reports-hint"
          >
            {reports.map((r) => (
              <li key={r.id} className="px-4 py-3">
                <span className="font-medium text-foreground">
                  {REPORT_TYPE_LABELS[r.type] ?? r.type}
                </span>
                <span className="mt-0.5 block text-sm text-muted">
                  {r.address ?? `${r.latitude.toFixed(4)}, ${r.longitude.toFixed(4)}`}
                </span>
              </li>
            ))}
          </ul>
        )}
      </section>
    </Container>
  );
}
