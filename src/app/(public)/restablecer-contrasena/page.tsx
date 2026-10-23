import type { Metadata } from 'next';
import { ResetPasswordForm } from '@/components/auth/ResetPasswordForm';
import { AuthCard } from '@/components/layout/AuthCard';
import { Button } from '@/components/ui/Button';

export const metadata: Metadata = {
  title: 'Restablecer contraseña',
  robots: { index: false },
};

type Props = { searchParams: Promise<{ token?: string }> };

export default async function ResetPasswordPage({ searchParams }: Props) {
  const { token } = await searchParams;

  if (!token) {
    return (
      <AuthCard
        title="Enlace inválido"
        description="Solicita un nuevo enlace de recuperación."
      >
        <Button href="/recuperar-contrasena">Recuperar contraseña</Button>
      </AuthCard>
    );
  }

  return (
    <AuthCard title="Nueva contraseña">
      <ResetPasswordForm token={token} />
    </AuthCard>
  );
}
