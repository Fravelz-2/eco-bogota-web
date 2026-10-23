import type { Metadata } from 'next';
import { RegisterForm } from '@/components/auth/RegisterForm';
import { AuthCard } from '@/components/layout/AuthCard';

export const metadata: Metadata = {
  title: 'Registrarse',
  robots: { index: false },
};

export default function RegisterPage() {
  return (
    <AuthCard
      title="Crear cuenta"
      description="Únete a EcoBogotá como ciudadano, reciclador o institución educativa."
    >
      <RegisterForm />
    </AuthCard>
  );
}
