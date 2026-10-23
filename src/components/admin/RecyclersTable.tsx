'use client';

import { useState, useTransition } from 'react';
import { rejectRecyclerAction, verifyRecyclerAction } from '@/app/actions/auth';
import { AdminPagination } from '@/components/admin/AdminPagination';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import type { RecyclerProfile } from '@/lib/api/client';

type PaginationProps = {
  basePath: string;
  page: number;
  totalPages: number;
  total: number;
};

type Props = {
  recyclers: RecyclerProfile[];
  pagination?: PaginationProps;
  loading?: boolean;
};

function ActionButton({
  label,
  action,
  variant,
}: {
  label: string;
  action: () => Promise<{ error?: string }>;
  variant: 'verify' | 'reject';
}) {
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [pending, startTransition] = useTransition();

  return (
    <div>
      <Button
        type="button"
        variant={variant === 'verify' ? 'primary' : 'danger'}
        size="sm"
        disabled={pending}
        onClick={() => {
          setError(null);
          setSuccess(false);
          startTransition(async () => {
            const result = await action();
            if (result.error) setError(result.error);
            else setSuccess(true);
          });
        }}
      >
        {pending ? '…' : label}
      </Button>
      {error && <p className="mt-1 text-xs text-destructive">{error}</p>}
      {success && <p className="mt-1 text-xs text-primary">Listo</p>}
    </div>
  );
}

export function RecyclersTable({ recyclers, pagination, loading }: Props) {
  if (loading) {
    return (
      <p className="mt-6 text-muted" aria-live="polite">
        Cargando solicitudes…
      </p>
    );
  }

  if (recyclers.length === 0) {
    return <p className="mt-6 text-muted">No hay solicitudes pendientes.</p>;
  }

  return (
    <>
      <ul className="mt-6 space-y-3">
        {recyclers.map((r) => (
          <li key={r.id}>
            <Card padding="sm">
              <div>
                <p className="font-semibold text-foreground">{r.name}</p>
                {r.association && <p className="text-sm text-muted">{r.association}</p>}
                <p className="mt-1 text-sm text-muted">{r.address}</p>
                <p className="text-sm text-muted">Materiales: {r.materials.join(', ')}</p>
                <p className="text-sm text-muted">Horario: {r.schedule}</p>
              </div>
              <div className="mt-3 flex gap-2">
                <ActionButton
                  label="Verificar"
                  variant="verify"
                  action={() => verifyRecyclerAction(r.id)}
                />
                <ActionButton
                  label="Rechazar"
                  variant="reject"
                  action={() => rejectRecyclerAction(r.id)}
                />
              </div>
            </Card>
          </li>
        ))}
      </ul>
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
