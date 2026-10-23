'use client';

import { useActionState, useEffect, useState } from 'react';
import { submitReportAction } from '@/app/actions/reports';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { compressReportImage, MAX_REPORT_IMAGE_BYTES } from '@/lib/report/compress-image';

const REPORT_TYPES = [
  { value: 'ILLEGAL_DUMP', label: 'Vertedero ilegal' },
  { value: 'FULL_CONTAINER', label: 'Contenedor lleno' },
  { value: 'HAZARDOUS_WASTE', label: 'Residuos peligrosos' },
  { value: 'OTHER', label: 'Otro' },
] as const;

/** Approx Bogotá bbox (guide 05). */
const BOGOTA_BBOX = {
  latMin: 4.47,
  latMax: 4.83,
  lngMin: -74.22,
  lngMax: -73.99,
} as const;

const DEFAULT_COORDS = { lat: 4.6097, lng: -74.0817 };

function inBogotaBbox(lat: number, lng: number): boolean {
  return (
    lat >= BOGOTA_BBOX.latMin &&
    lat <= BOGOTA_BBOX.latMax &&
    lng >= BOGOTA_BBOX.lngMin &&
    lng <= BOGOTA_BBOX.lngMax
  );
}

function formatAddress(lat: number, lng: number, source: string): string {
  return `Bogotá (${lat.toFixed(4)}, ${lng.toFixed(4)}) · ${source}`;
}

type GeoSource = 'gps' | 'manual' | 'default';

export function ReportForm({ loggedIn }: { loggedIn: boolean }) {
  const [state, action, pending] = useActionState(submitReportAction, null);
  const [coords, setCoords] = useState<{ lat: number; lng: number } | null>(null);
  const [geoSource, setGeoSource] = useState<GeoSource>('default');
  const [geoMessage, setGeoMessage] = useState('Obteniendo ubicación…');
  const [manualLat, setManualLat] = useState(String(DEFAULT_COORDS.lat));
  const [manualLng, setManualLng] = useState(String(DEFAULT_COORDS.lng));
  const [imageBase64, setImageBase64] = useState<string | undefined>();
  const [photoName, setPhotoName] = useState<string | undefined>();
  const [photoError, setPhotoError] = useState<string | null>(null);
  const [photoInfo, setPhotoInfo] = useState<string | null>(null);
  const [photoBusy, setPhotoBusy] = useState(false);
  const [bboxWarn, setBboxWarn] = useState(false);

  useEffect(() => {
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      const id = setTimeout(() => {
        setCoords(DEFAULT_COORDS);
        setGeoSource('default');
        setGeoMessage(
          'Geolocalización no disponible — usa coordenadas manuales o el centro de Bogotá.',
        );
      }, 0);
      return () => clearTimeout(id);
    }
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setCoords(next);
        setManualLat(next.lat.toFixed(6));
        setManualLng(next.lng.toFixed(6));
        setGeoSource('gps');
        setGeoMessage(formatAddress(next.lat, next.lng, 'GPS'));
        setBboxWarn(!inBogotaBbox(next.lat, next.lng));
      },
      () => {
        setCoords(DEFAULT_COORDS);
        setGeoSource('default');
        setGeoMessage(
          'No se pudo obtener GPS — ajusta latitud/longitud o usa el centro de Bogotá.',
        );
      },
    );
  }, []);

  function applyManualCoords() {
    const lat = Number(manualLat);
    const lng = Number(manualLng);
    if (!Number.isFinite(lat) || !Number.isFinite(lng)) {
      setGeoMessage('Coordenadas inválidas.');
      return;
    }
    setCoords({ lat, lng });
    setGeoSource('manual');
    setGeoMessage(formatAddress(lat, lng, 'manual'));
    setBboxWarn(!inBogotaBbox(lat, lng));
  }

  function requestGps() {
    if (typeof navigator === 'undefined' || !navigator.geolocation) return;
    setGeoMessage('Obteniendo ubicación…');
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const next = {
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        };
        setCoords(next);
        setManualLat(next.lat.toFixed(6));
        setManualLng(next.lng.toFixed(6));
        setGeoSource('gps');
        setGeoMessage(formatAddress(next.lat, next.lng, 'GPS'));
        setBboxWarn(!inBogotaBbox(next.lat, next.lng));
      },
      () => {
        setGeoMessage('GPS denegado — ingresa coordenadas manualmente.');
      },
    );
  }

  if (!loggedIn) {
    return (
      <Card className="mt-8">
        <p className="text-muted">Inicia sesión para enviar un reporte desde la web.</p>
        <Button href="/iniciar-sesion?redirect=/reportar" className="mt-4">
          Iniciar sesión
        </Button>
      </Card>
    );
  }

  const address =
    coords != null
      ? formatAddress(
          coords.lat,
          coords.lng,
          geoSource === 'gps' ? 'GPS' : geoSource === 'manual' ? 'manual' : 'por defecto',
        )
      : geoMessage;

  return (
    <form action={action} className="mt-8 space-y-4">
      <Alert variant="info">
        El reporte queda en estado <strong>pendiente</strong>. No aparece en el mapa
        público hasta que un moderador lo apruebe.
      </Alert>

      <input type="hidden" name="latitude" value={coords?.lat ?? DEFAULT_COORDS.lat} />
      <input type="hidden" name="longitude" value={coords?.lng ?? DEFAULT_COORDS.lng} />
      <input type="hidden" name="address" value={address} />
      {imageBase64 && <input type="hidden" name="imageBase64" value={imageBase64} />}

      <Card>
        <Select
          id="type"
          name="type"
          label="Tipo de problema"
          required
          defaultValue="ILLEGAL_DUMP"
        >
          {REPORT_TYPES.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </Select>
      </Card>

      <Card>
        <fieldset>
          <legend className="text-sm font-medium text-foreground">Ubicación</legend>
          <p id="geo-status" className="mt-1 text-sm text-muted" aria-live="polite">
            {geoMessage}
          </p>
          {bboxWarn && (
            <Alert variant="warning" className="mt-3 text-sm" id="bbox-warn">
              Las coordenadas están fuera del bbox de Bogotá. El moderador podrá
              revisarlas antes de aprobar.
            </Alert>
          )}
          <div className="mt-4 grid gap-3 sm:grid-cols-2">
            <Input
              id="manual-lat"
              label="Latitud"
              type="number"
              step="any"
              value={manualLat}
              onChange={(e) => setManualLat(e.target.value)}
              aria-describedby="geo-status"
            />
            <Input
              id="manual-lng"
              label="Longitud"
              type="number"
              step="any"
              value={manualLng}
              onChange={(e) => setManualLng(e.target.value)}
              aria-describedby="geo-status"
            />
          </div>
          <div className="mt-3 flex flex-wrap gap-2">
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={applyManualCoords}
            >
              Usar coordenadas
            </Button>
            <Button type="button" variant="outline" size="sm" onClick={requestGps}>
              Usar mi GPS
            </Button>
          </div>
        </fieldset>
      </Card>

      <Card>
        <label
          htmlFor="description"
          className="block text-sm font-medium text-foreground"
        >
          Descripción / notas
        </label>
        <p id="description-hint" className="mt-1 text-xs text-muted">
          Incluye tipo de residuo y referencias del lugar.
        </p>
        <textarea
          id="description"
          name="description"
          rows={4}
          aria-describedby="description-hint"
          className="mt-2 w-full rounded-[var(--radius-md)] border border-border bg-surface px-3 py-2 text-sm text-foreground placeholder:text-muted focus:border-primary/50 focus:outline-none focus:ring-2 focus:ring-ring/20"
          placeholder="Describe el problema, tipo de residuo y referencias del lugar…"
        />
      </Card>

      <Card>
        <label
          htmlFor="report-photo"
          className="block text-sm font-medium text-foreground"
        >
          Foto (evidencia)
        </label>
        <p className="mt-1 text-xs text-muted">
          Opcional pero recomendada. Se comprime en el navegador (máx.{' '}
          {Math.round(MAX_REPORT_IMAGE_BYTES / 1_000_000)}MB).
        </p>
        <input
          id="report-photo"
          type="file"
          accept="image/*"
          capture="environment"
          className="mt-2 block w-full text-sm text-muted"
          disabled={photoBusy}
          aria-describedby={photoError ? 'report-photo-error' : undefined}
          onChange={async (e) => {
            const file = e.target.files?.[0];
            setPhotoError(null);
            setPhotoInfo(null);
            if (!file) {
              setImageBase64(undefined);
              setPhotoName(undefined);
              return;
            }
            setPhotoBusy(true);
            setPhotoName(file.name);
            try {
              const { dataUrl, bytes } = await compressReportImage(file);
              setImageBase64(dataUrl);
              setPhotoInfo(
                `Comprimida a ${(bytes / 1024).toFixed(0)} KB (límite ${Math.round(MAX_REPORT_IMAGE_BYTES / 1_000_000)}MB)`,
              );
            } catch (err) {
              setImageBase64(undefined);
              setPhotoName(undefined);
              setPhotoError(err instanceof Error ? err.message : 'Archivo muy grande');
              e.target.value = '';
            } finally {
              setPhotoBusy(false);
            }
          }}
        />
        {photoBusy && (
          <p className="mt-2 text-sm text-muted" aria-live="polite">
            Comprimiendo foto…
          </p>
        )}
        {photoError && (
          <p
            id="report-photo-error"
            className="mt-2 text-sm text-destructive"
            role="alert"
          >
            {photoError}
          </p>
        )}
        {photoInfo && !photoError && (
          <p className="mt-2 text-xs text-muted" aria-live="polite">
            {photoInfo}
          </p>
        )}
        {imageBase64 && (
          <div className="mt-3">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={imageBase64}
              alt={photoName ? `Vista previa: ${photoName}` : 'Vista previa de la foto'}
              className="max-h-48 rounded-[var(--radius-md)] border border-border object-cover"
            />
          </div>
        )}
      </Card>

      {state?.error && (
        <Alert variant="error" role="alert">
          {state.error}
        </Alert>
      )}

      <Button
        type="submit"
        disabled={pending || !coords || photoBusy}
        aria-busy={pending || photoBusy}
      >
        {pending ? 'Enviando…' : 'Enviar reporte'}
      </Button>
    </form>
  );
}
