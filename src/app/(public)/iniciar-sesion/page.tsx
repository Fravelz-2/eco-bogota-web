import type { Metadata } from 'next';
import { LoginForm } from '@/components/auth/LoginForm';
import { AuthCard } from '@/components/layout/AuthCard';

export const metadata: Metadata = {
  title: 'Iniciar sesión',
  robots: { index: false },
};

type Props = { searchParams: Promise<{ redirect?: string }> };

export default async function LoginPage({ searchParams }: Props) {
  const { redirect } = await searchParams;

  return (
    <AuthCard
      title="Iniciar sesión"
      description="Accede a tu panel de ciudadano, reciclador, colegio o administración."
    >
      <LoginForm redirect={redirect} />
    </AuthCard>
  );
}
