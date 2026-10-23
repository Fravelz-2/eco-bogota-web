import { Icon, type IconName } from '@/components/icons/Icon';
import { Card } from '@/components/ui/Card';
import type { LandingStats } from '@/lib/api/client';

type Props = {
  stats: LandingStats;
  apiUnavailable?: boolean;
};

function formatCount(n: number): string {
  return n.toLocaleString('es-CO');
}

const METRICS: {
  key: keyof LandingStats;
  label: string;
  icon: IconName;
}[] = [
  { key: 'points', label: 'Puntos ecológicos', icon: 'lucide:map-pin' },
  { key: 'recyclers', label: 'Recicladores verificados', icon: 'lucide:users' },
  { key: 'reports', label: 'Reportes ciudadanos', icon: 'lucide:shield-check' },
  { key: 'activeLocalities', label: 'Localidades activas', icon: 'lucide:globe' },
];

export function StatsBar({ stats, apiUnavailable }: Props) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {METRICS.map((m) => (
        <Card key={m.key} padding="sm" className="flex items-center gap-3 sm:gap-4">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-primary-muted text-primary">
            <Icon name={m.icon} className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xl font-semibold tabular-nums tracking-tight text-foreground sm:text-2xl">
              {apiUnavailable ? '—' : formatCount(stats[m.key])}
            </p>
            <p className="truncate text-xs text-muted sm:text-sm">{m.label}</p>
          </div>
        </Card>
      ))}
    </div>
  );
}
