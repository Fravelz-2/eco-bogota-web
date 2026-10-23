'use client';

import { useActionState } from 'react';
import { changePasswordAction, updateProfileAction } from '@/app/actions/auth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card, CardTitle } from '@/components/ui/Card';
import { Input } from '@/components/ui/Input';

type Props = { email: string; name: string | null };

export function ProfileForm({ email, name }: Props) {
  const [profileState, profileAction, profilePending] = useActionState(
    updateProfileAction,
    null,
  );
  const [passwordState, passwordAction, passwordPending] = useActionState(
    changePasswordAction,
    null,
  );

  return (
    <div className="space-y-10">
      <Card>
        <form action={profileAction} className="space-y-4">
          <CardTitle>Datos personales</CardTitle>
          <div>
            <label htmlFor="email" className="block text-sm text-muted">
              Email
            </label>
            <p id="email" className="mt-1 text-foreground">
              {email}
            </p>
          </div>
          <Input
            id="name"
            name="name"
            label="Nombre"
            type="text"
            defaultValue={name ?? ''}
          />
          {profileState?.error && <Alert variant="error">{profileState.error}</Alert>}
          {profileState?.success && (
            <p className="text-sm text-primary">Perfil actualizado.</p>
          )}
          <Button type="submit" disabled={profilePending}>
            {profilePending ? 'Guardando…' : 'Guardar nombre'}
          </Button>
        </form>
      </Card>

      <Card>
        <form action={passwordAction} className="space-y-4">
          <CardTitle>Cambiar contraseña</CardTitle>
          <Input
            id="currentPassword"
            name="currentPassword"
            label="Contraseña actual"
            type="password"
            required
          />
          <Input
            id="newPassword"
            name="newPassword"
            label="Nueva contraseña"
            type="password"
            required
            minLength={8}
          />
          {passwordState?.error && <Alert variant="error">{passwordState.error}</Alert>}
          {passwordState?.success && (
            <p className="text-sm text-primary">Contraseña actualizada.</p>
          )}
          <Button type="submit" disabled={passwordPending}>
            {passwordPending ? 'Guardando…' : 'Cambiar contraseña'}
          </Button>
        </form>
      </Card>
    </div>
  );
}
