import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { cn } from '@/lib/cn';
import type { MaterialInfo } from '@/lib/data/materials';

const COLOR_MAP: Record<string, string> = {
  violet: 'bg-violet-100 text-violet-700 dark:bg-violet-950/50 dark:text-violet-300',
  blue: 'bg-blue-100 text-blue-700 dark:bg-blue-950/50 dark:text-blue-300',
  amber: 'bg-amber-100 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300',
  orange: 'bg-orange-100 text-orange-700 dark:bg-orange-950/50 dark:text-orange-300',
  emerald: 'bg-primary-muted text-primary',
  red: 'bg-red-100 text-red-700 dark:bg-red-950/50 dark:text-red-300',
  yellow: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-950/50 dark:text-yellow-300',
};

type Props = {
  material: MaterialInfo;
  pointCount?: number;
};

export function MaterialCard({ material, pointCount }: Props) {
  const colorClass = COLOR_MAP[material.color] ?? COLOR_MAP.emerald;

  return (
    <Link
      href={`/reciclaje/${material.slug}/bogota`}
      className={cn(
        'group flex flex-col items-center rounded-[var(--radius-lg)] border border-border bg-surface p-4 text-center',
        'transition-all duration-200 hover:border-primary/25 hover:shadow-md',
      )}
    >
      <span
        className={cn(
          'flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] transition-transform group-hover:scale-105',
          colorClass,
        )}
        aria-hidden
      >
        <Icon name={material.icon} className="h-5 w-5" />
      </span>
      <h3 className="mt-3 text-sm font-medium text-foreground transition-colors group-hover:text-primary">
        {material.shortTitle}
      </h3>
      {pointCount != null && (
        <p className="mt-0.5 text-xs text-muted">
          {pointCount > 0 ? `${pointCount} puntos` : 'Ver puntos'}
        </p>
      )}
    </Link>
  );
}
