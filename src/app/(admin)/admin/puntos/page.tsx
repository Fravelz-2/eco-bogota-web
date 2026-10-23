import Link from 'next/link';
import { cookies } from 'next/headers';
import { Alert } from '@/components/ui/Alert';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { COOKIE_NAME } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';

export default async function AdminPointsPage() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  let points: { id: string; name: string; slug: string; address: string }[] = [];
  let error: string | null = null;

  if (token) {
    try {
      const res = await fetch(`${API_URL}/open-data/points`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (res.ok) {
        const data = await res.json();
        points = Array.isArray(data) ? data : (data.data ?? []);
      } else {
        error = 'No se pudieron cargar los puntos.';
      }
    } catch {
      error = 'No se pudieron cargar los puntos.';
    }
  }

  return (
    <div>
      <PageHeader
        title="Puntos ecológicos"
        description="Gestiona puntos vía API admin o importa CSV con scripts/import-points.ts."
      />
      {error && (
        <Alert variant="error" className="mb-4">
          {error}
        </Alert>
      )}
      <ul className="space-y-3">
        {points.length === 0 && !error && (
          <li className="text-muted">Todavía no hay puntos cargados.</li>
        )}
        {points.map((p) => (
          <li key={p.id}>
            <Card>
              <p className="font-semibold text-foreground">{p.name}</p>
              <p className="text-sm text-muted">{p.address}</p>
              <Link
                href={`/puntos/${p.slug}`}
                className="mt-2 inline-block text-sm text-primary hover:underline"
              >
                Ver público →
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
