'use client';

import { useActionState } from 'react';
import { resetPasswordAction } from '@/app/actions/auth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type Props = { token: string };

export function ResetPasswordForm({ token }: Props) {
  const [state, action, pending] = useActionState(resetPasswordAction, null);

  if (state?.success) {
    return (
      <Alert variant="info">
        <p>Contraseña actualizada. Ya puedes iniciar sesión.</p>
        <Button href="/iniciar-sesion" size="sm" className="mt-4">
          Iniciar sesión
        </Button>
      </Alert>
    );
  }

  return (
    <form action={action} className="space-y-4">
      <input type="hidden" name="token" value={token} />
      <Input
        id="newPassword"
        name="newPassword"
        type="password"
        label="Nueva contraseña"
        required
        minLength={8}
        autoComplete="new-password"
        hint="Mínimo 8 caracteres"
      />
      {state?.error && <Alert variant="error">{state.error}</Alert>}
      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? 'Guardando…' : 'Restablecer contraseña'}
      </Button>
    </form>
  );
}
