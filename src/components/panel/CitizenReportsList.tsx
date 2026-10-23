import { cookies } from 'next/headers';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { COOKIE_NAME } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';
import { unwrapList, type Paginated, type Report } from '@/lib/api/client';

const REPORT_TYPE_LABELS: Record<string, string> = {
  ILLEGAL_DUMP: 'Vertedero ilegal',
  FULL_CONTAINER: 'Contenedor lleno',
  HAZARDOUS_WASTE: 'Residuos peligrosos',
  OTHER: 'Otro',
};

const REPORT_STATUS_LABELS: Record<string, string> = {
  PENDING: 'Pendiente',
  IN_REVIEW: 'En revisión',
  RESOLVED: 'Resuelto',
  REJECTED: 'Rechazado',
};

function labelFor(map: Record<string, string>, value: string): string {
  return map[value] ?? value;
}

export async function CitizenReportsList() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return null;

  let reports: Report[] = [];
  try {
    const res = await fetch(`${API_URL}/reports/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (res.ok) {
      const data = (await res.json()) as Report[] | Paginated<Report>;
      reports = unwrapList(data);
    }
  } catch {
    reports = [];
  }

  if (reports.length === 0) {
    return (
      <p className="mt-4 text-sm text-muted">
        Aún no has enviado reportes. Usa la app o{' '}
        <Link href="/reportar" className="text-primary underline">
          /reportar
        </Link>
        .
      </p>
    );
  }

  return (
    <ul className="mt-4 space-y-3">
      {reports.map((r) => (
        <li key={r.id}>
          <Card className="text-sm">
            <p className="font-medium text-primary">
              {labelFor(REPORT_TYPE_LABELS, r.type)}
            </p>
            <p className="text-muted">{labelFor(REPORT_STATUS_LABELS, r.status)}</p>
            {r.description && <p className="mt-1 text-foreground">{r.description}</p>}
            <p className="mt-1 text-xs text-muted">
              {new Date(r.createdAt).toLocaleString('es-CO')}
            </p>
          </Card>
        </li>
      ))}
    </ul>
  );
}
