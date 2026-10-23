'use server';

import { cookies } from 'next/headers';
import { revalidatePath } from 'next/cache';
import { COOKIE_NAME, getSession } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';

export async function applyRecyclerAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string } | null> {
  const session = await getSession();
  if (!session) return { error: 'Debes iniciar sesión' };

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) return { error: 'Sesión expirada' };

  const res = await fetch(`${API_URL}/recyclers/apply`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      name: formData.get('name'),
      association: formData.get('association') || undefined,
      phone: formData.get('phone') || undefined,
      whatsapp: formData.get('whatsapp') || undefined,
      address: formData.get('address'),
      latitude: Number(formData.get('latitude')),
      longitude: Number(formData.get('longitude')),
      materials: String(formData.get('materials') || '')
        .split(',')
        .flatMap((m) => {
          const material = m.trim();
          return material ? [material] : [];
        }),
      schedule: formData.get('schedule'),
    }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message =
      (body as { message?: string }).message ?? 'No se pudo enviar la solicitud';
    return { error: message };
  }

  revalidatePath('/panel/reciclador');
  return null;
}
