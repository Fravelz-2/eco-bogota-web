import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { AppShell, type AppNavLink } from '@/components/layout/AppShell';
import { getSession } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const PANEL_LINKS: Record<string, AppNavLink[]> = {
  CITIZEN: [
    { href: '/panel', label: 'Mi panel' },
    { href: '/panel/perfil', label: 'Perfil' },
    { href: '/mapa', label: 'Mapa' },
  ],
  RECYCLER: [
    { href: '/panel/reciclador', label: 'Mi perfil' },
    { href: '/mapa', label: 'Mapa' },
  ],
  SCHOOL: [
    { href: '/panel/colegio', label: 'Ranking' },
    { href: '/datos-abiertos', label: 'Datos abiertos' },
  ],
  ADMIN: [
    { href: '/admin', label: 'Admin' },
    { href: '/admin/reportes', label: 'Reportes' },
    { href: '/admin/recicladores', label: 'Recicladores' },
    { href: '/admin/alcaldia', label: 'Alcaldía' },
    { href: '/panel/empresa', label: 'Empresa' },
  ],
};

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  if (!session) {
    redirect('/iniciar-sesion?redirect=/panel');
  }

  const links = PANEL_LINKS[session.role] ?? PANEL_LINKS.CITIZEN;

  return (
    <AppShell
      title="EcoBogotá"
      subtitle="Mi panel"
      links={links}
      userEmail={session.email}
    >
      {children}
    </AppShell>
  );
}
