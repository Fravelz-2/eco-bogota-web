import type { ReactNode } from 'react';
import Link from 'next/link';
import { cn } from '@/lib/cn';

type Props = {
  title: string;
  description?: string;
  action?: { href: string; label: string };
  className?: string;
  children?: ReactNode;
};

export function SectionHeader({ title, description, action, className }: Props) {
  return (
    <div className={cn('flex items-end justify-between gap-4', className)}>
      <div>
        <h2 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
          {title}
        </h2>
        {description && <p className="mt-2 max-w-2xl text-muted">{description}</p>}
      </div>
      {action && (
        <Link
          href={action.href}
          className="hidden shrink-0 text-sm font-medium text-primary hover:underline sm:block"
        >
          {action.label} →
        </Link>
      )}
    </div>
  );
}
