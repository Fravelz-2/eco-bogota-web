import Link from 'next/link';
import { Icon, type IconName } from '@/components/icons/Icon';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';

const ACTIONS: {
  href: string;
  title: string;
  description: string;
  icon: IconName;
}[] = [
  {
    href: '/mapa',
    title: 'Buscar puntos',
    description: 'Encuentra el punto ecológico más cercano a tu ubicación.',
    icon: 'lucide:search',
  },
  {
    href: '/reportar',
    title: 'Reportar problema',
    description: 'Informa vertederos ilegales o contenedores llenos en tu barrio.',
    icon: 'lucide:alert-triangle',
  },
  {
    href: '/aprender',
    title: 'Aprender',
    description: 'Guías y artículos para mejorar tus hábitos ambientales.',
    icon: 'lucide:book-open',
  },
  {
    href: '/recicladores',
    title: 'Recicladores',
    description: 'Conecta con recicladores verificados en tu localidad.',
    icon: 'lucide:users',
  },
];

export function ActionGrid() {
  return (
    <section className="border-t border-border bg-surface-muted py-16 sm:py-20">
      <Container>
        <SectionHeader title="¿Qué quieres hacer hoy?" />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ACTIONS.map((action) => (
            <Link key={action.href} href={action.href} className="group">
              <Card hover className="h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-[var(--radius-md)] bg-primary-muted text-primary transition-transform group-hover:scale-105">
                  <Icon name={action.icon} className="h-5 w-5" />
                </span>
                <h3 className="mt-4 font-semibold text-foreground group-hover:text-primary">
                  {action.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {action.description}
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
