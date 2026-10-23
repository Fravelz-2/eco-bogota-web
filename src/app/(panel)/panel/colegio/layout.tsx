import { redirect } from 'next/navigation';
import { getSession } from '@/lib/auth/session';
import { hasRole } from '@/lib/auth/role-utils';

export default async function SchoolPanelLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getSession();
  if (!hasRole(session, 'SCHOOL', 'ADMIN')) {
    redirect('/panel');
  }
  return children;
}
