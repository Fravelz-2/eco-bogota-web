import Link from 'next/link';
import type { MapReport, RecyclerProfile, RecyclingPoint } from '@/lib/api/client';
import { Icon } from '@/components/icons/Icon';
import { Alert } from '@/components/ui/Alert';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Checkbox } from '@/components/ui/Checkbox';
import { Input } from '@/components/ui/Input';
import { cn } from '@/lib/cn';
import { MATERIAL_LIST } from '@/lib/data/materials';

type Props = {
  flags: {
    isDemo: boolean;
    showPoints: boolean;
    showRecyclers: boolean;
    showReports: boolean;
  };
  totalVisible: number;
  search: string;
  setSearch: (value: string) => void;
  material: string;
  setMaterial: (value: string) => void;
  setShowPoints: (value: boolean) => void;
  setShowRecyclers: (value: boolean) => void;
  setShowReports: (value: boolean) => void;
  filteredPoints: RecyclingPoint[];
  filteredRecyclers: RecyclerProfile[];
  reports: MapReport[];
  closePanels: () => void;
  setMobilePanel: (value: boolean) => void;
};

export function EcoMapPanel({
  flags,
  totalVisible,
  search,
  setSearch,
  material,
  setMaterial,
  setShowPoints,
  setShowRecyclers,
  setShowReports,
  filteredPoints,
  filteredRecyclers,
  reports,
  closePanels,
  setMobilePanel,
}: Props) {
  const { isDemo, showPoints, showRecyclers, showReports } = flags;

  return (
    <>
      <div className="flex items-start justify-between gap-3 border-b border-border px-4 py-4">
        <div>
          <h1 className="text-lg font-semibold tracking-tight text-foreground">
            Mapa ecológico
          </h1>
          <p className="mt-0.5 text-sm text-muted">
            {totalVisible} ubicaciones en Bogotá
          </p>
        </div>
        <button
          type="button"
          onClick={closePanels}
          className="hidden rounded-[var(--radius-md)] p-1.5 text-muted hover:bg-surface-muted lg:block"
          aria-label="Ocultar panel"
        >
          <Icon name="lucide:panel-left-close" className="h-4 w-4" />
        </button>
        <button
          type="button"
          onClick={() => setMobilePanel(false)}
          className="rounded-[var(--radius-md)] p-1.5 text-muted hover:bg-surface-muted lg:hidden"
          aria-label="Cerrar panel"
        >
          <Icon name="lucide:x" className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 overflow-y-auto px-4 py-4">
        {isDemo && (
          <Alert variant="warning" className="mb-4 text-xs">
            Datos de demostración. Conecta la API para ver puntos reales.
          </Alert>
        )}

        <Input
          label="Buscar"
          placeholder="Nombre, dirección o material…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          aria-label="Buscar en el mapa"
        />

        <div className="mt-5">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-muted">
            Material
          </p>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setMaterial('')}
              className={cn(
                'rounded-full border px-3 py-1 text-xs font-medium transition-colors',
                !material
                  ? 'border-primary bg-primary-muted text-primary'
                  : 'border-border text-muted hover:border-primary/30 hover:text-foreground',
              )}
            >
              Todos
            </button>
            {MATERIAL_LIST.map((m) => (
              <button
                key={m.slug}
                type="button"
                onClick={() => setMaterial(material === m.slug ? '' : m.slug)}
                className={cn(
                  'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors',
                  material === m.slug
                    ? 'border-primary bg-primary-muted text-primary'
                    : 'border-border text-muted hover:border-primary/30 hover:text-foreground',
                )}
              >
                <Icon name={m.icon} className="h-3 w-3" aria-hidden />
                {m.shortTitle}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5">
          <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-muted">
            Capas
          </p>
          <div className="space-y-0.5">
            <Checkbox
              label="Puntos ecológicos"
              checked={showPoints}
              onChange={(e) => setShowPoints(e.target.checked)}
              count={filteredPoints.length}
            />
            <Checkbox
              label="Recicladores"
              checked={showRecyclers}
              onChange={(e) => setShowRecyclers(e.target.checked)}
              count={filteredRecyclers.length}
            />
            <Checkbox
              label="Reportes ciudadanos"
              checked={showReports}
              onChange={(e) => setShowReports(e.target.checked)}
              count={reports.length}
            />
          </div>
        </div>

        {showPoints && (
          <div className="mt-5">
            <div className="mb-2 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                Puntos
              </p>
              <Badge variant="outline">{filteredPoints.length}</Badge>
            </div>
            {filteredPoints.length === 0 ? (
              <p className="rounded-[var(--radius-md)] border border-dashed border-border px-3 py-6 text-center text-sm text-muted">
                No hay puntos con estos filtros.
              </p>
            ) : (
              <ul className="space-y-1">
                {filteredPoints.map((p) => (
                  <li key={p.id}>
                    <Link
                      href={`/puntos/${p.slug}`}
                      className="block rounded-[var(--radius-md)] border border-transparent px-3 py-2.5 transition-colors hover:border-border hover:bg-surface-muted"
                    >
                      <span className="block text-sm font-medium text-foreground">
                        {p.name}
                      </span>
                      <span className="mt-0.5 block truncate text-xs text-muted">
                        {p.address}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}

        <div className="mt-6 border-t border-border pt-4 space-y-2">
          <Button href="/mapa/lista" variant="secondary" size="sm" className="w-full">
            Ver lista accesible
          </Button>
          <Button href="/reportar" variant="outline" size="sm" className="w-full">
            Reportar problema
          </Button>
        </div>
      </div>
    </>
  );
}
