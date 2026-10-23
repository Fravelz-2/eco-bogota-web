import { cookies } from 'next/headers';
import { API_URL } from '@/lib/config';
import { hasRole, type SessionUser } from '@/lib/auth/role-utils';

const COOKIE_NAME = 'ecobogota_token';

export async function getAuthToken(): Promise<string | undefined> {
  const store = await cookies();
  return store.get(COOKIE_NAME)?.value;
}

export type { SessionUser };

async function verifyToken(token: string): Promise<SessionUser | null> {
  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      user: { id: string; email: string; role: string };
    };
    return {
      sub: data.user.id,
      email: data.user.email,
      role: data.user.role,
    };
  } catch {
    return null;
  }
}

export async function getSession(): Promise<SessionUser | null> {
  const token = await getAuthToken();
  if (!token) return null;
  return verifyToken(token);
}

export { hasRole, COOKIE_NAME };
