import type { Article, LandingStats } from '@/lib/api/client';
import type { RecyclingPoint } from '@/lib/api/client';
import Link from 'next/link';
import { HeroIllustration } from '@/components/illustrations/HeroIllustration';
import { Icon } from '@/components/icons/Icon';
import { Alert } from '@/components/ui/Alert';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { SectionHeader } from '@/components/ui/SectionHeader';
import { StaticImage } from '@/components/ui/StaticImage';
import { MATERIAL_LIST } from '@/lib/data/materials';
import { ActionGrid } from './ActionGrid';
import { MapShowcase } from './MapShowcase';
import { MaterialCard } from './MaterialCard';
import { StatsBar } from './StatsBar';

type Props = {
  stats: LandingStats;
  points: RecyclingPoint[];
  articles: Article[];
  apiUnavailable?: boolean;
};

export function LandingSections({ stats, points, articles, apiUnavailable }: Props) {
  return (
    <>
      {apiUnavailable && (
        <Alert variant="warning" className="rounded-none border-x-0 text-center">
          No pudimos conectar con la API. Las estadísticas pueden estar incompletas.
        </Alert>
      )}

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,var(--primary-muted),transparent)]"
          aria-hidden
        />
        <Container className="relative py-16 sm:py-20 lg:py-24">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div className="animate-fade-in-up">
              <h1 className="text-4xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-[3.25rem]">
                Explora, recicla y transforma <span className="text-primary">Bogotá</span>
              </h1>
              <p className="mt-5 max-w-lg text-lg leading-relaxed text-muted">
                Conecta con puntos ecológicos, recicladores verificados y reporta
                problemas ambientales en tu ciudad.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <Button href="/mapa" size="lg">
                  <Icon name="lucide:map-pin" className="h-4 w-4" />
                  Explorar mapa
                </Button>
                <Button href="/reportar" variant="outline" size="lg">
                  <Icon name="lucide:alert-triangle" className="h-4 w-4" />
                  Reportar problema
                </Button>
              </div>
            </div>
            <div className="animate-fade-in-up [animation-delay:100ms]">
              <HeroIllustration />
            </div>
          </div>

          <div className="mt-14">
            <StatsBar stats={stats} apiUnavailable={apiUnavailable} />
          </div>
        </Container>
      </section>

      <MapShowcase points={points} />
      <ActionGrid />

      {/* Materials — below fold */}
      <section className="border-t border-border py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="¿Qué quieres reciclar?"
            description="Encuentra el punto ecológico más cercano para cada material."
            action={{ href: '/mapa', label: 'Ver mapa completo' }}
          />
          <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
            {MATERIAL_LIST.map((m) => (
              <MaterialCard key={m.slug} material={m} />
            ))}
          </div>
        </Container>
      </section>

      {/* Education */}
      <section className="border-t border-border bg-surface-muted py-16 sm:py-20">
        <Container>
          <SectionHeader
            title="Aprende y actúa"
            description="Educación ambiental para transformar hábitos en el día a día."
            action={{ href: '/aprender', label: 'Ver todos los artículos' }}
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {articles.length > 0 ? (
              articles.map((a) => (
                <Link key={a.slug} href={`/aprender/${a.slug}`} className="group">
                  <Card hover padding="none" className="overflow-hidden">
                    <div className="relative aspect-[16/10] bg-surface-muted">
                      <StaticImage
                        src="/og-image.png"
                        alt=""
                        fill
                        className="object-cover opacity-30 transition-opacity group-hover:opacity-40"
                        sizes="(max-width: 640px) 100vw, 25vw"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-xs font-medium text-primary">
                        {a.category}
                      </span>
                      <h3 className="mt-1.5 font-semibold leading-snug text-foreground transition-colors group-hover:text-primary">
                        {a.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-2 text-sm text-muted">
                        {a.excerpt}
                      </p>
                    </div>
                  </Card>
                </Link>
              ))
            ) : (
              <Card className="col-span-full py-12 text-center">
                <p className="text-muted">
                  Próximamente publicaremos artículos educativos.
                </p>
                <Button href="/aprender" variant="outline" className="mt-4">
                  Ir a Aprender
                </Button>
              </Card>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
