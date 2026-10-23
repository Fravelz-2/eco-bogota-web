import type { InputHTMLAttributes } from 'react';
import { cn } from '@/lib/cn';

type Props = Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & {
  label: string;
  description?: string;
  count?: number;
};

export function Checkbox({ label, description, count, id, className, ...props }: Props) {
  const checkboxId = id ?? label.toLowerCase().replace(/\s+/g, '-');

  return (
    <label
      htmlFor={checkboxId}
      className={cn(
        'flex cursor-pointer items-start gap-3 rounded-[var(--radius-md)] border border-transparent p-2 -mx-2',
        'transition-colors hover:bg-surface-muted',
        className,
      )}
    >
      <input
        id={checkboxId}
        type="checkbox"
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary accent-[var(--primary)] focus:ring-ring/30"
        {...props}
      />
      <span className="flex-1 min-w-0">
        <span className="flex items-center justify-between gap-2 text-sm font-medium text-foreground">
          {label}
          {count != null && (
            <span className="tabular-nums text-xs font-normal text-muted">{count}</span>
          )}
        </span>
        {description && (
          <span className="mt-0.5 block text-xs text-muted">{description}</span>
        )}
      </span>
    </label>
  );
}
