import type { HTMLAttributes, ReactNode } from 'react';
import { cn } from '@/lib/cn';

const variants = {
  info: 'border-border bg-surface-muted text-foreground',
  warning:
    'border-amber-200 bg-warning-bg text-amber-900 dark:border-amber-800 dark:text-amber-200',
  error:
    'border-red-200 bg-red-50 text-red-800 dark:border-red-900 dark:bg-red-950/40 dark:text-red-300',
} as const;

type Variant = keyof typeof variants;

type Props = HTMLAttributes<HTMLDivElement> & {
  variant?: Variant;
  children: ReactNode;
};

export function Alert({ variant = 'info', className, children, ...props }: Props) {
  return (
    <div
      role="alert"
      className={cn(
        'rounded-[var(--radius-md)] border px-4 py-3 text-sm',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </div>
  );
}
