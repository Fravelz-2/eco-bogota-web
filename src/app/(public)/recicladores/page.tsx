import type { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { apiFetchList, type RecyclerProfile } from '@/lib/api/client';

export const metadata: Metadata = {
  title: 'Recicladores de oficio verificados',
  description:
    'Directorio de recicladores de oficio y asociaciones verificadas en Bogotá.',
  alternates: { canonical: '/recicladores' },
  openGraph: {
    title: 'Recicladores de oficio verificados',
    description:
      'Directorio de recicladores de oficio y asociaciones verificadas en Bogotá.',
    url: '/recicladores',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'EcoBogotá' }],
  },
};

export default async function RecyclersPage() {
  let recyclers: RecyclerProfile[] = [];
  try {
    recyclers = await apiFetchList<RecyclerProfile>('/recyclers');
  } catch {
    recyclers = [];
  }

  return (
    <Container className="py-12">
      <nav className="text-sm text-primary">
        <Link href="/">Inicio</Link>
        <span className="mx-2 text-muted">/</span>
        <span className="text-muted">Recicladores</span>
      </nav>
      <PageHeader
        className="mt-4"
        title="Recicladores verificados"
        description="Red de recicladores de oficio integrada a la plataforma. Conectamos tecnología con beneficio social y económico real."
      />
      <ul className="grid gap-4 md:grid-cols-2">
        {recyclers.map((r) => (
          <li key={r.id}>
            <Card>
              <h2 className="font-bold text-foreground">{r.name}</h2>
              {r.association && <p className="text-sm text-primary">{r.association}</p>}
              <p className="mt-2 text-sm text-muted">{r.address}</p>
              <p className="mt-1 text-sm text-muted">
                Materiales: {r.materials.join(', ')}
              </p>
              <p className="mt-1 text-sm text-muted">Horario: {r.schedule}</p>
              {r.whatsapp && (
                <a
                  href={`https://wa.me/${r.whatsapp.replace(/\D/g, '')}`}
                  className="mt-3 inline-block text-sm font-semibold text-primary hover:underline"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Contactar por WhatsApp
                </a>
              )}
            </Card>
          </li>
        ))}
        {recyclers.length === 0 && (
          <li className="col-span-full">
            <Card className="border-dashed text-center text-muted">
              No hay recicladores registrados aún.
            </Card>
          </li>
        )}
      </ul>
    </Container>
  );
}
