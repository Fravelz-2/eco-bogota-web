'use client';

import { useMemo, useReducer } from 'react';
import Link from 'next/link';
import { MapContainer, Marker, Popup, TileLayer } from 'react-leaflet';
import type { MapReport, RecyclingPoint, RecyclerProfile } from '@/lib/api/client';
import { Icon } from '@/components/icons/Icon';
import { Badge } from '@/components/ui/Badge';
import { MATERIAL_LIST } from '@/lib/data/materials';
import {
  BOGOTA_CENTER,
  getMapPositions,
  pointIcon,
  recyclerIcon,
  reportIcon,
  TILE_LAYER,
} from '@/lib/map/config';
import { resolveMapPoints } from '@/lib/map/fallback-points';
import { MapBounds } from './MapBounds';
import { EcoMapPanel } from './EcoMapPanel';
import 'leaflet/dist/leaflet.css';

type Props = {
  points: RecyclingPoint[];
  recyclers: RecyclerProfile[];
  reports?: MapReport[];
};

type MapUiState = {
  material: string;
  search: string;
  showRecyclers: boolean;
  showPoints: boolean;
  showReports: boolean;
  panelOpen: boolean;
  mobilePanel: boolean;
};

type MapUiAction =
  | { type: 'setMaterial'; value: string }
  | { type: 'setSearch'; value: string }
  | { type: 'setShowRecyclers'; value: boolean }
  | { type: 'setShowPoints'; value: boolean }
  | { type: 'setShowReports'; value: boolean }
  | { type: 'setPanelOpen'; value: boolean }
  | { type: 'setMobilePanel'; value: boolean }
  | { type: 'closePanels' };

const INITIAL_MAP_UI_STATE: MapUiState = {
  material: '',
  search: '',
  showRecyclers: true,
  showPoints: true,
  showReports: true,
  panelOpen: true,
  mobilePanel: false,
};

const EMPTY_REPORTS: MapReport[] = [];

function mapUiReducer(state: MapUiState, action: MapUiAction): MapUiState {
  switch (action.type) {
    case 'setMaterial':
      return { ...state, material: action.value };
    case 'setSearch':
      return { ...state, search: action.value };
    case 'setShowRecyclers':
      return { ...state, showRecyclers: action.value };
    case 'setShowPoints':
      return { ...state, showPoints: action.value };
    case 'setShowReports':
      return { ...state, showReports: action.value };
    case 'setPanelOpen':
      return { ...state, panelOpen: action.value };
    case 'setMobilePanel':
      return { ...state, mobilePanel: action.value };
    case 'closePanels':
      return { ...state, panelOpen: false, mobilePanel: false };
  }
}

const REPORT_LABELS: Record<string, string> = {
  ILLEGAL_DUMP: 'Vertedero ilegal',
  FULL_CONTAINER: 'Contenedor lleno',
  HAZARDOUS_WASTE: 'Residuos peligrosos',
  OTHER: 'Otro',
};

const LAYER_LEGEND = [
  { color: '#047857', label: 'Puntos ecológicos' },
  { color: '#059669', label: 'Recicladores' },
  { color: '#dc2626', label: 'Reportes' },
] as const;

function PopupContent({
  title,
  lines,
  href,
  linkLabel,
  externalHref,
  externalLabel,
}: {
  title: string;
  lines: (string | undefined)[];
  href?: string;
  linkLabel?: string;
  externalHref?: string;
  externalLabel?: string;
}) {
  return (
    <div className="eco-map-popup">
      <p className="popup-title">{title}</p>
      {lines.flatMap((line) =>
        line ? (
          <p key={line} className="popup-meta">
            {line}
          </p>
        ) : (
          []
        ),
      )}
      {href && linkLabel && (
        <Link href={href} className="popup-link">
          {linkLabel} →
        </Link>
      )}
      {externalHref && externalLabel && (
        <a
          href={externalHref}
          className="popup-link"
          target="_blank"
          rel="noopener noreferrer"
        >
          {externalLabel} →
        </a>
      )}
    </div>
  );
}

export function EcoMap({ points, recyclers, reports = EMPTY_REPORTS }: Props) {
  const [ui, dispatch] = useReducer(mapUiReducer, INITIAL_MAP_UI_STATE);
  const {
    material,
    search,
    showRecyclers,
    showPoints,
    showReports,
    panelOpen,
    mobilePanel,
  } = ui;
  const setMaterial = (value: string) => dispatch({ type: 'setMaterial', value });
  const setSearch = (value: string) => dispatch({ type: 'setSearch', value });
  const setShowRecyclers = (value: boolean) =>
    dispatch({ type: 'setShowRecyclers', value });
  const setShowPoints = (value: boolean) => dispatch({ type: 'setShowPoints', value });
  const setShowReports = (value: boolean) => dispatch({ type: 'setShowReports', value });
  const setPanelOpen = (value: boolean) => dispatch({ type: 'setPanelOpen', value });
  const setMobilePanel = (value: boolean) => dispatch({ type: 'setMobilePanel', value });
  const closePanels = () => dispatch({ type: 'closePanels' });

  const { points: allPoints, isDemo } = useMemo(() => resolveMapPoints(points), [points]);

  const filteredPoints = useMemo(() => {
    let result = allPoints;
    if (material) {
      const m = MATERIAL_LIST.find((x) => x.slug === material);
      if (m) {
        result = result.filter((p) =>
          p.materials.some((mat) =>
            mat.toLowerCase().includes(m.apiMaterial.toLowerCase()),
          ),
        );
      }
    }
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.address.toLowerCase().includes(q) ||
          p.materials.some((mat) => mat.toLowerCase().includes(q)),
      );
    }
    return result;
  }, [allPoints, material, search]);

  const filteredRecyclers = useMemo(() => {
    if (!material) return recyclers;
    const m = MATERIAL_LIST.find((x) => x.slug === material);
    if (!m) return recyclers;
    return recyclers.filter((r) =>
      r.materials.some((mat) => mat.toLowerCase().includes(m.apiMaterial.toLowerCase())),
    );
  }, [recyclers, material]);

  const boundsPositions = useMemo(() => {
    const positions = [
      ...(showPoints ? getMapPositions(filteredPoints) : []),
      ...(showRecyclers
        ? filteredRecyclers.map((r) => [r.latitude, r.longitude] as [number, number])
        : []),
      ...(showReports
        ? reports.map((r) => [r.latitude, r.longitude] as [number, number])
        : []),
    ];
    return positions.length > 0 ? positions : getMapPositions(allPoints);
  }, [
    showPoints,
    showRecyclers,
    showReports,
    filteredPoints,
    filteredRecyclers,
    reports,
    allPoints,
  ]);

  const totalVisible =
    (showPoints ? filteredPoints.length : 0) +
    (showRecyclers ? filteredRecyclers.length : 0) +
    (showReports ? reports.length : 0);

  const panelContent = (
    <EcoMapPanel
      flags={{ isDemo, showPoints, showRecyclers, showReports }}
      totalVisible={totalVisible}
      search={search}
      setSearch={setSearch}
      material={material}
      setMaterial={setMaterial}
      setShowPoints={setShowPoints}
      setShowRecyclers={setShowRecyclers}
      setShowReports={setShowReports}
      filteredPoints={filteredPoints}
      filteredRecyclers={filteredRecyclers}
      reports={reports}
      closePanels={closePanels}
      setMobilePanel={setMobilePanel}
    />
  );

  return (
    <div className="relative h-full min-h-0">
      {/* Desktop floating panel */}
      {panelOpen && (
        <aside
          className="absolute left-4 top-4 z-[1000] hidden h-[calc(100%-2rem)] w-80 flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface/95 shadow-lg backdrop-blur-xl lg:flex"
          aria-label="Filtros del mapa"
        >
          {panelContent}
        </aside>
      )}

      {/* Mobile bottom sheet */}
      {mobilePanel && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-[999] bg-black/40 lg:hidden"
            aria-label="Cerrar panel"
            onClick={() => setMobilePanel(false)}
          />
          <aside
            className="fixed inset-x-0 bottom-0 z-[1000] flex max-h-[75vh] flex-col overflow-hidden rounded-t-[var(--radius-xl)] border border-border bg-surface shadow-lg lg:hidden"
            aria-label="Filtros del mapa"
          >
            {panelContent}
          </aside>
        </>
      )}

      {/* Map controls */}
      <div className="pointer-events-none absolute inset-0 z-[1000]">
        <div className="flex h-full flex-col justify-between p-3 sm:p-4">
          <div className="flex items-start justify-end gap-2 lg:justify-start">
            {!panelOpen && (
              <button
                type="button"
                onClick={() => setPanelOpen(true)}
                className="pointer-events-auto hidden items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface/95 px-3 py-2 text-sm font-medium text-foreground shadow-md backdrop-blur-xl transition-colors hover:bg-surface lg:flex"
                aria-label="Mostrar panel de filtros"
              >
                <Icon name="lucide:panel-left-open" className="h-4 w-4" />
                Filtros
              </button>
            )}
            <button
              type="button"
              onClick={() => setMobilePanel(true)}
              className="pointer-events-auto flex items-center gap-2 rounded-[var(--radius-md)] border border-border bg-surface/95 px-3 py-2 text-sm font-medium text-foreground shadow-md backdrop-blur-xl transition-colors hover:bg-surface lg:hidden"
              aria-label="Abrir filtros"
            >
              <Icon name="lucide:sliders-horizontal" className="h-4 w-4" />
              Filtros
              {totalVisible > 0 && (
                <Badge variant="primary" className="ml-0.5">
                  {totalVisible}
                </Badge>
              )}
            </button>
          </div>

          <div className="flex items-end justify-between gap-3">
            <div
              className="pointer-events-auto rounded-[var(--radius-lg)] border border-border bg-surface/95 px-3 py-2.5 shadow-md backdrop-blur-xl"
              aria-label="Leyenda del mapa"
            >
              <p className="mb-1.5 text-[10px] font-semibold uppercase tracking-wider text-muted">
                Leyenda
              </p>
              <ul className="space-y-1">
                {LAYER_LEGEND.map((item) => (
                  <li
                    key={item.label}
                    className="flex items-center gap-2 text-xs text-foreground"
                  >
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ backgroundColor: item.color }}
                      aria-hidden
                    />
                    {item.label}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Map */}
      <section
        className="absolute inset-0 z-0"
        aria-label="Mapa interactivo de puntos ecológicos y recicladores en Bogotá"
      >
        <MapContainer
          center={BOGOTA_CENTER}
          zoom={12}
          className="eco-map h-full w-full"
          scrollWheelZoom
        >
          <TileLayer attribution={TILE_LAYER.attribution} url={TILE_LAYER.url} />
          <MapBounds positions={boundsPositions} maxZoom={14} padding={[48, 48]} />
          {showPoints &&
            filteredPoints.map((p) => (
              <Marker key={p.id} position={[p.latitude, p.longitude]} icon={pointIcon}>
                <Popup>
                  <PopupContent
                    title={p.name}
                    lines={[p.address, p.hours, p.materials.join(' · ')]}
                    href={`/puntos/${p.slug}`}
                    linkLabel="Ver detalles"
                  />
                </Popup>
              </Marker>
            ))}
          {showRecyclers &&
            filteredRecyclers.map((r) => (
              <Marker key={r.id} position={[r.latitude, r.longitude]} icon={recyclerIcon}>
                <Popup>
                  <PopupContent
                    title={r.name}
                    lines={[
                      r.association ?? undefined,
                      r.address ?? undefined,
                      r.schedule ?? undefined,
                    ]}
                    externalHref={
                      r.whatsapp
                        ? `https://wa.me/${r.whatsapp.replace(/\D/g, '')}`
                        : undefined
                    }
                    externalLabel={r.whatsapp ? 'WhatsApp' : undefined}
                  />
                </Popup>
              </Marker>
            ))}
          {showReports &&
            reports.map((r) => (
              <Marker key={r.id} position={[r.latitude, r.longitude]} icon={reportIcon}>
                <Popup>
                  <PopupContent
                    title={REPORT_LABELS[r.type] ?? r.type}
                    lines={[
                      r.status ?? undefined,
                      r.description ?? undefined,
                      r.address ?? undefined,
                    ]}
                  />
                </Popup>
              </Marker>
            ))}
        </MapContainer>
      </section>
    </div>
  );
}
