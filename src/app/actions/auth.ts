'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { COOKIE_NAME, getSession, hasRole } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';

const ROLE_REDIRECTS = Object.freeze<Record<string, string>>({
  ADMIN: '/admin',
  RECYCLER: '/panel/reciclador',
  SCHOOL: '/panel/colegio',
  CITIZEN: '/panel',
});

async function setAuthCookie(token: string) {
  const store = await cookies();
  store.set(COOKIE_NAME, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: 60 * 60 * 24 * 7,
  });
}

export async function loginAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string } | null> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const redirectTo = formData.get('redirect') as string | null;

  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });

  if (!res.ok) {
    return { error: 'Credenciales inválidas. Verifica tu email y contraseña.' };
  }

  const data = (await res.json()) as {
    accessToken: string;
    user: { role: string };
  };

  await setAuthCookie(data.accessToken);

  if (redirectTo?.startsWith('/')) {
    redirect(redirectTo);
  }

  redirect(ROLE_REDIRECTS[data.user.role] ?? '/panel');
}

export async function registerAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string } | null> {
  const email = formData.get('email') as string;
  const password = formData.get('password') as string;
  const name = formData.get('name') as string;
  const role = formData.get('role') as string | null;

  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      email,
      password,
      name,
      ...(role ? { role } : {}),
    }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message =
      (body as { message?: string }).message ?? 'No se pudo crear la cuenta.';
    return { error: message };
  }

  const data = (await res.json()) as {
    accessToken: string;
    user: { role: string };
  };

  await setAuthCookie(data.accessToken);
  redirect(ROLE_REDIRECTS[data.user.role] ?? '/panel');
}

export async function logoutAction() {
  const session = await getSession();
  if (!session) redirect('/');

  const store = await cookies();
  store.delete(COOKIE_NAME);
  redirect('/');
}

export async function updateReportStatusAction(
  id: string,
  status: string,
  reason?: string,
): Promise<{ error?: string }> {
  const session = await getSession();
  if (!hasRole(session, 'ADMIN')) {
    return { error: 'No autorizado' };
  }

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return { error: 'Sesión expirada' };

  const res = await fetch(`${API_URL}/reports/${id}/status`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      status,
      ...(reason ? { reason } : {}),
    }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message =
      (body as { message?: string | string[] }).message ??
      'No se pudo actualizar el reporte';
    return {
      error: Array.isArray(message) ? message.join(', ') : String(message),
    };
  }
  revalidatePath('/admin/reportes');
  revalidatePath('/mapa');
  revalidatePath('/mapa/lista');
  return {};
}

export async function verifyRecyclerAction(id: string): Promise<{ error?: string }> {
  const session = await getSession();
  if (!hasRole(session, 'ADMIN')) {
    return { error: 'No autorizado' };
  }

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return { error: 'Sesión expirada' };

  const res = await fetch(`${API_URL}/recyclers/admin/${id}/verify`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) return { error: 'No se pudo verificar el reciclador' };
  revalidatePath('/admin/recicladores');
  return {};
}

export async function rejectRecyclerAction(id: string): Promise<{ error?: string }> {
  const session = await getSession();
  if (!hasRole(session, 'ADMIN')) {
    return { error: 'No autorizado' };
  }

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return { error: 'Sesión expirada' };

  const res = await fetch(`${API_URL}/recyclers/admin/${id}/reject`, {
    method: 'PATCH',
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) return { error: 'No se pudo rechazar el reciclador' };
  revalidatePath('/admin/recicladores');
  return {};
}

export async function forgotPasswordAction(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const email = formData.get('email') as string;
  const res = await fetch(`${API_URL}/auth/forgot-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email }),
  });
  if (!res.ok) {
    return { error: 'No se pudo procesar la solicitud. Intenta de nuevo.' };
  }
  return { success: true };
}

export async function resetPasswordAction(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const token = formData.get('token') as string;
  const newPassword = formData.get('newPassword') as string;
  const res = await fetch(`${API_URL}/auth/reset-password`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ token, newPassword }),
  });
  if (!res.ok) {
    return { error: 'El enlace no es válido o expiró. Solicita uno nuevo.' };
  }
  return { success: true };
}

export async function updateProfileAction(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const session = await getSession();
  if (!session) return { error: 'Sesión expirada' };

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return { error: 'Sesión expirada' };

  const name = formData.get('name') as string;
  const res = await fetch(`${API_URL}/auth/me`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ name }),
  });
  if (!res.ok) return { error: 'No se pudo actualizar el perfil' };
  revalidatePath('/panel/perfil');
  return { success: true };
}

export async function changePasswordAction(
  _prev: { error?: string; success?: boolean } | null,
  formData: FormData,
): Promise<{ error?: string; success?: boolean }> {
  const session = await getSession();
  if (!session) return { error: 'Sesión expirada' };

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return { error: 'Sesión expirada' };

  const currentPassword = formData.get('currentPassword') as string;
  const newPassword = formData.get('newPassword') as string;
  const res = await fetch(`${API_URL}/auth/password`, {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ currentPassword, newPassword }),
  });
  if (!res.ok) {
    return { error: 'Contraseña actual incorrecta o datos inválidos.' };
  }
  return { success: true };
}
