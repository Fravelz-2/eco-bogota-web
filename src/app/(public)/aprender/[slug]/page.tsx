import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Container } from '@/components/ui/Container';
import { apiFetch, type Article } from '@/lib/api/client';
import { toSafeJsonLd } from '@/lib/json-ld';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) return { title: 'Artículo no encontrado' };
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/aprender/${slug}` },
    openGraph: {
      title: article.title,
      description: article.excerpt,
      type: 'article',
    },
  };
}

async function findArticle(slug: string): Promise<Article | null> {
  try {
    return await apiFetch<Article>(`/articles/${slug}`);
  } catch {
    return null;
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params;
  const article = await findArticle(slug);
  if (!article) notFound();

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.excerpt,
    datePublished: article.createdAt,
    author: { '@type': 'Organization', name: 'EcoBogotá' },
  };

  return (
    <Container size="default" className="py-12">
      <article>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: toSafeJsonLd(jsonLd) }}
        />

        <nav className="text-sm text-primary">
          <Link href="/">Inicio</Link>
          <span className="mx-2 text-muted">/</span>
          <Link href="/aprender">Aprender</Link>
          <span className="mx-2 text-muted">/</span>
          <span className="line-clamp-1 text-muted">{article.title}</span>
        </nav>

        <header className="mt-6">
          <span className="text-sm font-medium text-primary">{article.category}</span>
          <h1 className="mt-2 text-3xl font-bold text-foreground sm:text-4xl">
            {article.title}
          </h1>
          <p className="mt-3 text-lg text-muted">{article.excerpt}</p>
        </header>

        <div className="prose mt-10 max-w-none dark:prose-invert">
          {article.content.split('\n\n').map((paragraph) => (
            <p key={paragraph} className="mb-4 leading-relaxed text-foreground">
              {paragraph}
            </p>
          ))}
        </div>

        <Card className="mt-12 bg-surface-muted">
          <h2 className="font-semibold text-foreground">¿Listo para actuar?</h2>
          <p className="mt-2 text-sm text-muted">
            Encuentra el punto ecológico más cercano o reporta un problema ambiental.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button href="/mapa">Ver puntos cercanos →</Button>
            <Button href="/reportar" variant="outline">
              Reportar problema
            </Button>
          </div>
        </Card>
      </article>
    </Container>
  );
}
