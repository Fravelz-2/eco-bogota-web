'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { registerAction } from '@/app/actions/auth';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';

const ROLES = [
  { value: 'CITIZEN', label: 'Ciudadano' },
  { value: 'SCHOOL', label: 'Colegio / institución educativa' },
] as const;

export function RegisterForm() {
  const [state, action, pending] = useActionState(registerAction, null);

  return (
    <form action={action} className="space-y-4">
      <Input id="name" name="name" type="text" label="Nombre" required />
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
        minLength={8}
        autoComplete="new-password"
        hint="Mínimo 8 caracteres"
      />
      <Select id="role" name="role" label="Tipo de cuenta" defaultValue="CITIZEN">
        {ROLES.map((r) => (
          <option key={r.value} value={r.value}>
            {r.label}
          </option>
        ))}
      </Select>
      {state?.error && <Alert variant="error">{state.error}</Alert>}
      <Button type="submit" disabled={pending} className="w-full" size="lg">
        {pending ? 'Creando cuenta…' : 'Registrarse'}
      </Button>
      <p className="text-center text-sm text-muted">
        ¿Ya tienes cuenta?{' '}
        <Link href="/iniciar-sesion" className="font-medium text-primary hover:underline">
          Inicia sesión
        </Link>
      </p>
    </form>
  );
}
