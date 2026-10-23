import { ReportsTable } from '@/components/admin/ReportsTable';
import { apiFetchPaginated, type Report } from '@/lib/api/client';
import { getAuthToken } from '@/lib/auth/session';

type Props = {
  searchParams: Promise<{ page?: string; status?: string }>;
};

const PAGE_SIZE = 20;

const REPORT_STATUS_FILTERS = [
  { value: 'PENDING', label: 'Pendientes' },
  { value: 'IN_REVIEW', label: 'En revisión' },
  { value: 'RESOLVED', label: 'Aprobados' },
  { value: 'REJECTED', label: 'Rechazados' },
  { value: 'ALL', label: 'Todos' },
] as const;

export default async function AdminReportsPage({ searchParams }: Props) {
  const { page: pageParam, status: statusParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const status = statusParam ?? 'PENDING';
  const token = await getAuthToken();
  let reports: Report[] = [];
  let meta = { page: 1, limit: PAGE_SIZE, total: 0, totalPages: 1 };

  if (token) {
    try {
      const statusQuery = status === 'ALL' ? '' : `&status=${encodeURIComponent(status)}`;
      const result = await apiFetchPaginated<Report>(
        `/reports?page=${page}&limit=${PAGE_SIZE}${statusQuery}`,
        { token },
      );
      reports = result.data;
      meta = result.meta;
    } catch {
      reports = [];
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Cola de moderación</h1>
      <p className="mt-2 text-slate-400">
        Aprobar o rechazar reportes. Solo los aprobados aparecen en el mapa público.
      </p>
      <div className="mt-4 flex flex-wrap gap-2">
        {REPORT_STATUS_FILTERS.map((f) => (
          <a
            key={f.value}
            href={`/admin/reportes?status=${f.value}`}
            className={`rounded-full border px-3 py-1 text-xs font-medium ${
              status === f.value
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-border text-muted'
            }`}
          >
            {f.label}
          </a>
        ))}
      </div>
      <ReportsTable
        reports={reports}
        pagination={{
          basePath: `/admin/reportes?status=${status}`,
          ...meta,
        }}
      />
    </div>
  );
}
