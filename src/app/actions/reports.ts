'use server';

import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { COOKIE_NAME, getSession } from '@/lib/auth/session';
import { API_URL } from '@/lib/config';

export async function submitReportAction(
  _prev: { error?: string } | null,
  formData: FormData,
): Promise<{ error?: string } | null> {
  const session = await getSession();
  if (!session) {
    redirect('/iniciar-sesion?redirect=/reportar');
  }

  const store = await cookies();
  const token = store.get(COOKIE_NAME)?.value;
  if (!token) {
    redirect('/iniciar-sesion?redirect=/reportar');
  }

  const type = formData.get('type') as string;
  const description = (formData.get('description') as string) || undefined;
  const latitude = Number(formData.get('latitude'));
  const longitude = Number(formData.get('longitude'));
  const address = (formData.get('address') as string) || undefined;
  const imageBase64 = (formData.get('imageBase64') as string) || undefined;

  const res = await fetch(`${API_URL}/reports`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({
      type,
      description,
      latitude,
      longitude,
      address,
      ...(imageBase64 ? { imageBase64 } : {}),
    }),
  });

  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    const message =
      (body as { message?: string | string[] }).message ??
      'No se pudo enviar el reporte.';
    return {
      error: Array.isArray(message) ? message.join(', ') : message,
    };
  }

  revalidatePath('/panel');
  redirect('/panel?reported=1');
}
