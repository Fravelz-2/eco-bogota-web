import { cookies } from 'next/headers';
import { ProfileForm } from '@/components/panel/ProfileForm';
import { COOKIE_NAME } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';

export default async function ProfilePage() {
  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  let user: { email: string; name: string | null } = { email: '', name: null };

  if (token) {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (res.ok) {
      const data = await res.json();
      user = data.user;
    }
  }

  return (
    <div>
      <h1 className="text-2xl font-bold">Mi perfil</h1>
      <p className="mt-2 text-slate-400">Administra tu cuenta y contraseña.</p>
      <div className="mt-8 max-w-lg">
        <ProfileForm email={user.email} name={user.name} />
      </div>
    </div>
  );
}
