import { RecyclersTable } from '@/components/admin/RecyclersTable';
import { apiFetchPaginated, type RecyclerProfile } from '@/lib/api/client';
import { getAuthToken } from '@/lib/auth/session';

type Props = {
  searchParams: Promise<{ page?: string }>;
};

const PAGE_SIZE = 20;

export default async function AdminRecyclersPage({ searchParams }: Props) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const token = await getAuthToken();
  let recyclers: RecyclerProfile[] = [];
  let meta = { page: 1, limit: PAGE_SIZE, total: 0, totalPages: 1 };

  if (token) {
    try {
      const result = await apiFetchPaginated<RecyclerProfile>(
        `/recyclers/admin/pending?page=${page}&limit=${PAGE_SIZE}`,
        { token },
      );
      recyclers = result.data;
      meta = result.meta;
    } catch {
      recyclers = [];
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Verificación de recicladores</h1>
      <p className="mt-2 text-slate-400">
        Aprobar solicitudes de recicladores de oficio para aparecer en el mapa público.
      </p>
      <RecyclersTable
        recyclers={recyclers}
        pagination={{ basePath: '/admin/recicladores', ...meta }}
      />
    </div>
  );
}
