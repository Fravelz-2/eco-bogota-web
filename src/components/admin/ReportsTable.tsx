'use client';

import { useState, useTransition } from 'react';
import { updateReportStatusAction } from '@/app/actions/auth';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import type { Report } from '@/lib/api/client';

const STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pendiente',
  IN_REVIEW: 'En revisión',
  RESOLVED: 'Aprobado',
  REJECTED: 'Rechazado',
};

const TYPE_LABELS: Record<string, string> = {
  ILLEGAL_DUMP: 'Vertedero ilegal',
  FULL_CONTAINER: 'Contenedor lleno',
  HAZARDOUS_WASTE: 'Residuo peligroso',
  OTHER: 'Otro',
};

type PaginationProps = {
  basePath: string;
  page: number;
  totalPages: number;
  total: number;
};

type Props = {
  reports: Report[];
  pagination?: PaginationProps;
  loading?: boolean;
};

function ApproveButton({ reportId }: { reportId: string }) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <div>
      <Button
        type="button"
        variant="primary"
        size="sm"
        disabled={pending}
        aria-label="Aprobar reporte"
        onClick={() => {
          setError(null);
          setSuccess(false);
          startTransition(async () => {
            const result = await updateReportStatusAction(reportId, 'RESOLVED');
            if (result.error) setError(result.error);
            else setSuccess(true);
          });
        }}
      >
        {pending ? '…' : 'Aprobar'}
      </Button>
      {error && (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="mt-1 text-xs text-primary" aria-live="polite">
          Reporte aprobado, visible en mapa
        </p>
      )}
    </div>
  );
}

function RejectButton({ reportId }: { reportId: string }) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [reason, setReason] = useState('');
  const [pending, startTransition] = useTransition();
  const reasonId = `reject-reason-${reportId}`;

  return (
    <div className="min-w-[12rem] flex-1">
      <label htmlFor={reasonId} className="sr-only">
        Motivo de rechazo
      </label>
      <input
        id={reasonId}
        type="text"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
        placeholder="Motivo de rechazo"
        className="mb-2 h-8 w-full rounded-[var(--radius-md)] border border-border bg-surface px-2 text-xs text-foreground"
        aria-required="true"
      />
      <Button
        type="button"
        variant="danger"
        size="sm"
        disabled={pending || !reason.trim()}
        aria-label="Rechazar reporte"
        onClick={() => {
          setError(null);
          setSuccess(false);
          startTransition(async () => {
            const result = await updateReportStatusAction(
              reportId,
              'REJECTED',
              reason.trim(),
            );
            if (result.error) setError(result.error);
            else setSuccess(true);
          });
        }}
      >
        {pending ? '…' : 'Rechazar'}
      </Button>
      {error && (
        <p className="mt-1 text-xs text-destructive" role="alert">
          {error}
        </p>
      )}
      {success && (
        <p className="mt-1 text-xs text-muted" aria-live="polite">
          Rechazado
        </p>
      )}
    </div>
  );
}

export function ReportsTable({ reports, pagination, loading }: Props) {
  if (loading) {
    return (
      <p className="mt-6 text-muted" aria-live="polite">
        Cargando reportes…
      </p>
    );
  }

  if (reports.length === 0) {
    return (
      <p className="mt-6 text-muted">Cola vacía — no hay reportes en este filtro.</p>
    );
  }

  return (
    <>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
          <caption className="sr-only">Cola de moderación de reportes ciudadanos</caption>
          <thead>
            <tr className="border-b border-border text-muted">
              <th scope="col" className="px-3 py-2 font-medium">
                Tipo
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Descripción
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Ubicación
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Estado
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Acciones
              </th>
            </tr>
          </thead>
          <tbody>
            {reports.map((r) => {
              const statusLabel = STATUS_LABELS[r.status] ?? r.status;
              const canModerate = r.status === 'PENDING' || r.status === 'IN_REVIEW';
              return (
                <tr key={r.id} className="border-b border-border align-top">
                  <th scope="row" className="px-3 py-3 font-semibold text-foreground">
                    {TYPE_LABELS[r.type] ?? r.type}
                  </th>
                  <td className="px-3 py-3 text-muted">
                    <p>{r.description ?? 'Sin descripción'}</p>
                    {r.imageUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={r.imageUrl}
                        alt="Evidencia del reporte"
                        className="mt-2 max-h-28 rounded border border-border object-cover"
                      />
                    ) : null}
                    {r.moderationNote ? (
                      <p className="mt-2 text-xs">Nota moderación: {r.moderationNote}</p>
                    ) : null}
                    <p className="mt-1 text-xs">
                      {new Date(r.createdAt).toLocaleDateString('es-CO')}
                    </p>
                  </td>
                  <td className="px-3 py-3 text-xs text-muted">
                    {r.address ?? `${r.latitude.toFixed(4)}, ${r.longitude.toFixed(4)}`}
                  </td>
                  <td className="px-3 py-3">
                    <Badge variant="outline" aria-label={`Estado: ${statusLabel}`}>
                      <span aria-hidden="true">● </span>
                      {statusLabel}
                    </Badge>
                  </td>
                  <td className="px-3 py-3">
                    {canModerate ? (
                      <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-start">
                        <ApproveButton reportId={r.id} />
                        <Button
                          type="button"
                          variant="secondary"
                          size="sm"
                          aria-label="Marcar reporte en revisión"
                          onClick={() => {
                            void updateReportStatusAction(r.id, 'IN_REVIEW');
                          }}
                        >
                          En revisión
                        </Button>
                        <RejectButton reportId={r.id} />
                      </div>
                    ) : (
                      <span className="text-xs text-muted">Sin acciones</span>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {pagination ? (
        <AdminPagination
          basePath={pagination.basePath}
          page={pagination.page}
          totalPages={pagination.totalPages}
          total={pagination.total}
        />
      ) : null}
    </>
  );
}
