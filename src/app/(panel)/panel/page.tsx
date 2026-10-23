import Link from 'next/link';
import { cookies } from 'next/headers';
import { CitizenReportsList } from '@/components/panel/CitizenReportsList';
import { Alert } from '@/components/ui/Alert';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { COOKIE_NAME, getSession } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';

type Props = { searchParams: Promise<{ reported?: string }> };

export default async function CitizenPanelPage({ searchParams }: Props) {
  const [{ reported }, session, store] = await Promise.all([
    searchParams,
    getSession(),
    cookies(),
  ]);
  const token = store.get(COOKIE_NAME)?.value;

  let stats = null;
  if (token) {
    try {
      const res = await fetch(`${API_URL}/classifications/me/stats`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (res.ok) stats = await res.json();
    } catch {
      stats = null;
    }
  }

  return (
    <div>
      <PageHeader
        title="Panel ciudadano"
        description="Tu espacio para seguir tu impacto ambiental y participar en la comunidad."
      />

      {reported === '1' && (
        <Alert role="status" className="mb-6">
          Reporte enviado (pendiente). Está en tu historial; no aparece en el mapa público
          hasta que un moderador lo apruebe.
        </Alert>
      )}

      {stats && (
        <div className="grid gap-4 sm:grid-cols-3">
          {[
            { label: 'Clasificaciones', value: stats.classificationsCount },
            { label: 'Días activos', value: stats.participationDays },
            { label: 'CO₂ evitado (kg)', value: stats.co2AvoidedKg },
          ].map((s) => (
            <Card key={s.label}>
              <p className="text-2xl font-bold text-primary">{s.value}</p>
              <p className="text-sm text-muted">{s.label}</p>
            </Card>
          ))}
        </div>
      )}

      <h2 className="mt-10 text-lg font-semibold text-foreground">Mis reportes</h2>
      <CitizenReportsList />

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          { href: '/mapa', title: 'Mapa', desc: 'Puntos y reportes en Bogotá.' },
          {
            href: '/reportar',
            title: 'Reportar',
            desc: 'Envía un reporte desde la web.',
          },
          { href: '/aprender', title: 'Aprender', desc: 'Artículos educativos.' },
        ].map((item) => (
          <Link key={item.href} href={item.href}>
            <Card hover className="h-full">
              <h2 className="font-semibold text-primary">{item.title}</h2>
              <p className="mt-2 text-sm text-muted">{item.desc}</p>
            </Card>
          </Link>
        ))}
      </div>

      {session?.email && (
        <p className="mt-8 text-sm text-muted">Sesión: {session.email}</p>
      )}
    </div>
  );
}
