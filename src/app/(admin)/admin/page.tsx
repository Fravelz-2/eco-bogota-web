import { apiFetch, type DashboardStats } from '@/lib/api/client';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { getAuthToken } from '@/lib/auth/session';

export default async function AdminDashboard() {
  const token = await getAuthToken();
  let stats: DashboardStats | null = null;

  if (token) {
    try {
      stats = await apiFetch<DashboardStats>('/admin/dashboard', { token });
    } catch {
      stats = null;
    }
  }

  return (
    <div>
      <PageHeader
        title="Dashboard administrador"
        description="Métricas y gestión de la plataforma EcoBogotá."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Clasificaciones', stats?.classifications ?? '—'],
          ['Reportes', stats?.reports ?? '—'],
          ['Pendientes', stats?.pendingReports ?? '—'],
          ['Recicladores', stats?.verifiedRecyclers ?? '—'],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <p className="text-sm text-muted">{label}</p>
            <p className="text-3xl font-bold text-foreground">{value}</p>
          </Card>
        ))}
      </div>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground">Ranking escolar</h2>
        <ul className="mt-4 space-y-2">
          {(stats?.schoolRankings ?? []).map((s, i) => (
            <li key={s.id}>
              <Card className="flex justify-between py-3">
                <span className="text-foreground">
                  {i + 1}. {s.name} ({s.locality})
                </span>
                <span className="font-semibold text-primary">{s.ecoPoints} pts</span>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <nav className="mt-10 flex flex-wrap gap-3">
        <Button href="/admin/reportes">Gestionar reportes</Button>
        <Button href="/admin/recicladores" variant="secondary">
          Verificar recicladores
        </Button>
        <Button href="/admin/alcaldia" variant="secondary">
          Dashboard alcaldía
        </Button>
        <Button href="/panel/empresa" variant="secondary">
          Vista empresa
        </Button>
      </nav>
    </div>
  );
}
