import { apiFetch, type DashboardStats } from '@/lib/api/client';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { API_URL } from '@/lib/config';

export default async function CompanyPanelPage() {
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
        title="Panel empresa"
        description="Métricas de impacto ambiental y datos para reportes de sostenibilidad corporativa."
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          ['Reportes ciudadanos', stats?.reports ?? '—'],
          ['Recicladores verificados', stats?.verifiedRecyclers ?? '—'],
          ['Clasificaciones', stats?.classifications ?? '—'],
          ['CO₂ evitado (kg)', stats?.co2AvoidedKg?.toFixed(1) ?? '—'],
        ].map(([label, value]) => (
          <Card key={String(label)}>
            <p className="text-sm text-muted">{label}</p>
            <p className="text-2xl font-bold text-foreground">{value}</p>
          </Card>
        ))}
      </div>

      <Button href={exportUrl} className="mt-8">
        Descargar datos (JSON)
      </Button>
    </div>
  );
}
