import Link from 'next/link';
import { Card } from '@/components/ui/Card';
import { PageHeader } from '@/components/ui/PageHeader';
import { fetchArticles } from '@/lib/api/client';

export default async function AdminArticlesPage() {
  const articles = await fetchArticles(50);

  return (
    <div>
      <PageHeader
        title="Artículos educativos"
        description="Crea y edita artículos vía POST /admin/articles."
      />
      <ul className="space-y-3">
        {articles.length === 0 && (
          <li className="text-muted">Todavía no hay artículos publicados.</li>
        )}
        {articles.map((a) => (
          <li key={a.id}>
            <Card>
              <p className="font-semibold text-foreground">{a.title}</p>
              <p className="text-sm text-muted">{a.category}</p>
              <Link
                href={`/aprender/${a.slug}`}
                className="mt-2 inline-block text-sm text-primary hover:underline"
              >
                Ver público →
              </Link>
            </Card>
          </li>
        ))}
      </ul>
    </div>
  );
}
