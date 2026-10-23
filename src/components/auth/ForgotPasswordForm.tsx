'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { forgotPasswordAction } from '@/app/actions/auth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

export function ForgotPasswordForm() {
  const [state, action, pending] = useActionState(forgotPasswordAction, null);

  if (state?.success) {
    return (
      <Alert variant="info">
        <p>
          Si existe una cuenta con ese email, recibirás instrucciones para restablecer tu
          contraseña.
        </p>
        <Link
          href="/iniciar-sesion"
          className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
        >
          Volver a iniciar sesión
        </Link>
      </Alert>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
        required
        autoComplete="email"
      />
      {state?.error && <Alert variant="error">{state.error}</Alert>}
      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? 'Enviando…' : 'Enviar enlace'}
      </Button>
    </form>
  );
}
