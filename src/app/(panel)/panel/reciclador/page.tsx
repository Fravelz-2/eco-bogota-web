import Link from 'next/link';
import { cookies } from 'next/headers';
import { RecyclerApplyForm } from '@/components/panel/RecyclerApplyForm';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { COOKIE_NAME } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';

export default async function RecyclerPanelPage() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  let profile: { status: string; name: string } | null = null;

  if (token) {
    try {
      const res = await fetch(`${API_URL}/recyclers/me`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: 'no-store',
      });
      if (res.ok) profile = await res.json();
    } catch {
      profile = null;
    }
  }

  return (
    <div>
      <PageHeader
        title="Panel reciclador"
        description="Gestiona tu perfil como reciclador de oficio verificado en EcoBogotá."
      />

      {profile ? (
        <Card>
          <h2 className="font-semibold text-foreground">Estado: {profile.status}</h2>
          <p className="mt-2 text-sm text-muted">{profile.name}</p>
          {profile.status === 'VERIFIED' && (
            <p className="mt-4 text-sm text-foreground">
              Apareces en el{' '}
              <Link href="/mapa" className="text-primary underline">
                mapa público
              </Link>
              .
            </p>
          )}
        </Card>
      ) : (
        <RecyclerApplyForm />
      )}
    </div>
  );
}
