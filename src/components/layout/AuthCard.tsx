import type { ReactNode } from 'react';
import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';

type Props = {
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
};

export function AuthCard({ title, description, children, footer }: Props) {
  return (
    <Container
      size="default"
      className="flex min-h-[calc(100vh-var(--header-height)-4rem)] items-center justify-center py-12"
    >
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-semibold text-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-primary-muted text-primary">
              <Icon name="lucide:sprout" className="h-4 w-4" />
            </span>
            EcoBogotá
          </Link>
        </div>
        <Card>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground">
            {title}
          </h1>
          {description && <p className="mt-2 text-sm text-muted">{description}</p>}
          <div className="mt-6">{children}</div>
          {footer && <div className="mt-6 border-t border-border pt-6">{footer}</div>}
        </Card>
      </div>
    </Container>
  );
}
