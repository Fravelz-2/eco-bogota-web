'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { loginAction } from '@/app/actions/auth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';

type Props = { redirect?: string };

export function LoginForm({ redirect }: Props) {
  const [state, action, pending] = useActionState(loginAction, null);

  return (
    <form action={action} className="space-y-4">
      {redirect && <input type="hidden" name="redirect" value={redirect} />}
      <Input
        id="email"
        name="email"
        type="email"
        label="Email"
        required
        autoComplete="email"
      />
      <Input
        id="password"
        name="password"
        type="password"
        label="Contraseña"
        required
        autoComplete="current-password"
      />
      {state?.error && <Alert variant="error">{state.error}</Alert>}
      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? 'Ingresando…' : 'Iniciar sesión'}
      </Button>
      <p className="text-center text-sm text-muted">
        ¿No tienes cuenta?{' '}
        <Link href="/registrarse" className="font-medium text-primary hover:underline">
          Regístrate
        </Link>
      </p>
      <p className="text-center text-sm">
        <Link href="/recuperar-contrasena" className="text-primary hover:underline">
          ¿Olvidaste tu contraseña?
        </Link>
      </p>
    </form>
  );
}
