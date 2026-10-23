import type { Metadata } from 'next';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { StaticImage } from '@/components/ui/StaticImage';

export const metadata: Metadata = {
  title: 'Sobre nosotros',
  description:
    'EcoBogotá es la plataforma ambiental de Bogotá: puntos ecológicos, recicladores verificados, educación y datos abiertos.',
  alternates: { canonical: '/sobre-nosotros' },
};

export default function AboutPage() {
  return (
    <Container size="default" className="py-12">
      <PageHeader title="Sobre EcoBogotá" />
      <div className="relative aspect-[1200/630] max-w-2xl overflow-hidden rounded-2xl">
        <StaticImage
          src="/og-image.png"
          alt="EcoBogotá — plataforma ambiental de Bogotá"
          fill
          className="object-cover"
          priority
        />
      </div>
      <p className="mt-6 text-lg leading-relaxed text-muted">
        EcoBogotá es la plataforma ambiental de referencia para Bogotá. Conectamos
        ciudadanos con puntos ecológicos, recicladores verificados de oficio, educación
        ambiental y datos abiertos para construir una ciudad más limpia y sostenible.
      </p>

      <section className="mt-10">
        <h2 className="text-xl font-semibold text-foreground">Nuestra misión</h2>
        <p className="mt-2 leading-relaxed text-muted">
          Facilitar el reciclaje y la participación ciudadana mediante tecnología
          accesible. La web es nuestra puerta de entrada: información, mapas y educación.
          La app es la herramienta de uso frecuente para acciones del día a día.
        </p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-semibold text-foreground">¿Cómo participar?</h2>
        <ul className="mt-4 space-y-3">
          {[
            { href: '/mapa', label: 'Encuentra puntos ecológicos cerca de ti' },
            { href: '/recicladores', label: 'Contacta recicladores verificados' },
            { href: '/aprender', label: 'Aprende sobre reciclaje y medio ambiente' },
            { href: '/datos-abiertos', label: 'Explora datos abiertos de la plataforma' },
          ].map((item) => (
            <li key={item.href}>
              <Link href={item.href} className="font-medium text-primary hover:underline">
                {item.label} →
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </Container>
  );
}
