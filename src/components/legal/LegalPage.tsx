import type { ReactNode } from 'react';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
};

export function LegalPage({ title, description, children }: Props) {
  return (
    <Container size="default" className="py-16">
      <PageHeader title={title} description={description} />
      <div className="legal-prose">{children}</div>
    </Container>
  );
}
