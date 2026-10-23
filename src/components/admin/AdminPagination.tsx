import { Button } from '@/components/ui/Button';

type Props = {
  basePath: string;
  page: number;
  totalPages: number;
  total: number;
};

export function AdminPagination({ basePath, page, totalPages, total }: Props) {
  if (totalPages <= 1) {
    return (
      <p className="mt-6 text-sm text-muted" aria-live="polite">
        {total === 0 ? 'Sin resultados' : `${total} resultado${total === 1 ? '' : 's'}`}
      </p>
    );
  }

  const prevPage = Math.max(1, page - 1);
  const nextPage = Math.min(totalPages, page + 1);
  const sep = basePath.includes('?') ? '&' : '?';
  const prevHref = page > 1 ? `${basePath}${sep}page=${prevPage}` : undefined;
  const nextHref = page < totalPages ? `${basePath}${sep}page=${nextPage}` : undefined;

  return (
    <nav
      className="mt-6 flex flex-wrap items-center justify-between gap-3"
      aria-label="Paginación"
    >
      <p className="text-sm text-muted" aria-live="polite">
        Página {page} de {totalPages} · {total} resultado{total === 1 ? '' : 's'}
      </p>
      <div className="flex gap-2">
        {prevHref ? (
          <Button href={prevHref} variant="secondary" size="sm">
            ← Anterior
          </Button>
        ) : (
          <span className="inline-flex h-8 items-center rounded-[var(--radius-md)] px-3 text-sm text-muted opacity-50">
            ← Anterior
          </span>
        )}
        {nextHref ? (
          <Button href={nextHref} variant="secondary" size="sm">
            Siguiente →
          </Button>
        ) : (
          <span className="inline-flex h-8 items-center rounded-[var(--radius-md)] px-3 text-sm text-muted opacity-50">
            Siguiente →
          </span>
        )}
      </div>
    </nav>
  );
}
