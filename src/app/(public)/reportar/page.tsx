import type { Metadata } from 'next';
import { ReportForm } from '@/components/report/ReportForm';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { getSession } from '@/lib/auth/session';

export const metadata: Metadata = {
  title: 'Reportar problema ambiental',
  description:
    'Reporta vertederos ilegales, contenedores llenos y otros problemas ambientales en Bogotá.',
};

export default async function ReportPage() {
  const session = await getSession();

  return (
    <Container size="default" className="py-16">
      <PageHeader
        title="Reportar problema"
        description="Ayuda a mantener Bogotá limpia reportando vertederos ilegales, contenedores llenos o residuos peligrosos."
      />
      <ReportForm loggedIn={!!session} />
    </Container>
  );
}
