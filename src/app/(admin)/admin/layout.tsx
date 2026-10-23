import { redirect } from 'next/navigation';
import type { Metadata } from 'next';
import { AppShell, type AppNavLink } from '@/components/layout/AppShell';
import { getSession } from '@/lib/auth/session';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  robots: { index: false, follow: false },
};

const ADMIN_LINKS: AppNavLink[] = [
  { href: '/admin', label: 'Dashboard' },
  { href: '/admin/reportes', label: 'Reportes' },
  { href: '/admin/recicladores', label: 'Recicladores' },
  { href: '/admin/puntos', label: 'Puntos' },
  { href: '/admin/articulos', label: 'Artículos' },
  { href: '/admin/alcaldia', label: 'Alcaldía' },
];

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();

  if (!session || session.role !== 'ADMIN') {
    redirect('/iniciar-sesion?redirect=/admin');
  }

  return (
    <AppShell
      title="Admin"
      subtitle="Panel de administración"
      links={ADMIN_LINKS}
      userEmail={session.email}
    >
      {children}
    </AppShell>
  );
}
