import type { Metadata } from 'next';
import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { PageHeader } from '@/components/ui/PageHeader';
import { fetchArticles } from '@/lib/api/client';

export const metadata: Metadata = {
  title: 'Aprende y actúa — Educación ambiental',
  description:
    'Artículos, guías y recursos sobre reciclaje, sostenibilidad y cuidado del medio ambiente en Bogotá.',
  alternates: { canonical: '/aprender' },
};

export default async function LearnPage() {
  const articles = await fetchArticles(50);

  return (
    <Container className="py-12">
      <PageHeader
        title="Aprende y actúa"
        description="Educación ambiental para transformar hábitos. Guías prácticas sobre reciclaje, separación de residuos y sostenibilidad en Bogotá."
      />

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((a) => (
          <Link key={a.id} href={`/aprender/${a.slug}`} className="group">
            <Card padding="none" hover className="h-full overflow-hidden">
              <div className="aspect-video bg-primary-muted" />
              <div className="p-5">
                <span className="text-xs font-medium text-primary">{a.category}</span>
                <h2 className="mt-1 text-lg font-semibold text-foreground group-hover:text-primary">
                  {a.title}
                </h2>
                <p className="mt-2 line-clamp-2 text-sm text-muted">{a.excerpt}</p>
              </div>
            </Card>
          </Link>
        ))}
      </div>

      {articles.length === 0 && (
        <Card className="mt-10 border-dashed text-center text-muted">
          Próximamente publicaremos artículos de educación ambiental.
        </Card>
      )}
    </Container>
  );
}
