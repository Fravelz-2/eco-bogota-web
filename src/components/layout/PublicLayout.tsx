import { getSession } from '@/lib/auth/session';
import { PublicShell } from './PublicShell';

export async function PublicLayout({ children }: { children: React.ReactNode }) {
  const session = await getSession();
  return <PublicShell session={session}>{children}</PublicShell>;
}
