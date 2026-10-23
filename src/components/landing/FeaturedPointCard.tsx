import Link from 'next/link';
import { Icon } from '@/components/icons/Icon';
import { Card } from '@/components/ui/Card';
import type { RecyclingPoint } from '@/lib/api/client';

const DEMO_POINT = {
  name: 'Punto Verde Chapinero',
  address: 'Calle 58 # 13-45, Chapinero',
  hours: 'Lun–Sáb 8:00–18:00',
  slug: 'punto-verde-chapinero',
} as const;

type Props = {
  point?: RecyclingPoint | null;
};

export function FeaturedPointCard({ point }: Props) {
  const data = point ?? DEMO_POINT;
  const href = point ? `/puntos/${point.slug}` : '/mapa';

  return (
    <Card padding="none" className="overflow-hidden">
      <div className="relative flex h-36 items-center justify-center bg-primary-muted">
        <Icon name="lucide:map-pin" className="h-12 w-12 text-primary opacity-60" />
        {!point && (
          <span className="absolute bottom-2 right-2 rounded-full bg-warning-bg px-2 py-0.5 text-[10px] font-medium text-warning">
            Demo
          </span>
        )}
      </div>
      <div className="p-5">
        <h3 className="font-semibold text-foreground">{data.name}</h3>
        <p className="mt-1.5 flex items-start gap-2 text-sm text-muted">
          <Icon name="lucide:map-pin" className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          {data.address}
        </p>
        <p className="mt-1 text-sm text-muted">{data.hours}</p>
        <Link
          href={href}
          className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-primary hover:underline"
        >
          Ver detalles →
        </Link>
      </div>
    </Card>
  );
}
