import { apiFetch, type DashboardStats } from '@/lib/api/client';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { API_URL } from '@/lib/config';

export default async function InstitutionalDashboardPage() {
  let stats: DashboardStats | null = null;
  try {
    stats = await apiFetch<DashboardStats>('/open-data/dashboard');
  } catch {
    stats = null;
  }

  const exportUrl = `${API_URL}/open-data/export`;

  return (
    <div>
      <PageHeader
        title="Dashboard alcaldía"
        description="Vista institucional para alcaldía y entidades públicas. Datos agregados de la plataforma EcoBogotá."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Clasificaciones', stats?.classifications ?? 0],
          ['Reportes totales', stats?.reports ?? 0],
          ['Reportes pendientes', stats?.pendingReports ?? 0],
          ['CO₂ evitado (kg)', stats?.co2AvoidedKg ?? 0],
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
                  {i + 1}. {s.name} — {s.locality}
                </span>
                <span className="text-primary">{s.ecoPoints} pts</span>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button href={exportUrl}>Descargar open data (JSON)</Button>
        <Button href="/datos-abiertos" variant="secondary">
          Portal datos abiertos
        </Button>
      </div>
    </div>
  );
}
