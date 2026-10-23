import { apiFetch, type DashboardStats } from '@/lib/api/client';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';

export default async function SchoolPanelPage() {
  let stats: DashboardStats | null = null;
  try {
    stats = await apiFetch<DashboardStats>('/open-data/dashboard');
  } catch {
    stats = null;
  }

  return (
    <div>
      <PageHeader
        title="Panel institucional"
        description="Ranking escolar y participación de tu colegio en EcoBogotá."
      />

      <section>
        <h2 className="text-xl font-semibold text-foreground">Ranking escolar</h2>
        <ul className="mt-4 space-y-2">
          {(stats?.schoolRankings ?? []).map((s, i) => (
            <li key={s.id}>
              <Card className="flex justify-between py-3">
                <span className="text-foreground">
                  {i + 1}. {s.name} — {s.locality}
                </span>
                <span className="font-semibold text-primary">{s.ecoPoints} pts</span>
              </Card>
            </li>
          ))}
          {!stats?.schoolRankings?.length && (
            <li className="text-sm text-muted">Sin datos de ranking aún.</li>
          )}
        </ul>
      </section>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {[
          ['Clasificaciones', stats?.classifications ?? '—'],
          ['Reportes', stats?.reports ?? '—'],
          ['CO₂ evitado (kg)', stats?.co2AvoidedKg?.toFixed(1) ?? '—'],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <p className="text-sm text-muted">{label}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
          </Card>
        ))}
      </div>
    </div>
  );
}
