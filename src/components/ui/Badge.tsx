import type { HTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

const variants = {
  default: 'bg-surface-muted text-muted-foreground border-border',
  primary: 'bg-primary-muted text-primary border-primary/20',
  success:
    'bg-emerald-50 text-emerald-800 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-300 dark:border-emerald-800',
  warning: 'bg-warning-bg text-warning border-amber-200 dark:border-amber-800',
  outline: 'bg-transparent text-muted border-border',
} as const;

type Variant = keyof typeof variants;

type Props = HTMLAttributes<HTMLSpanElement> & {
  variant?: Variant;
};

export function Badge({ variant = 'default', className, children, ...props }: Props) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium',
        variants[variant],
        className,
      )}
      {...props}
    >
      {children}
    </span>
  );
}
