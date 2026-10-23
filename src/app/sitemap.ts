import type { MetadataRoute } from 'next';
import { MATERIAL_SLUGS } from '@/lib/data/materials';
import { apiFetchList, fetchArticles, type RecyclingPoint } from '@/lib/api/client';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';
  const now = new Date();

  let points: RecyclingPoint[] = [];
  try {
    points = await apiFetchList<RecyclingPoint>('/open-data/points');
  } catch {
    points = [];
  }

  const staticPages: MetadataRoute.Sitemap = [
    { url: base, lastModified: now, changeFrequency: 'daily', priority: 1 },
    { url: `${base}/mapa`, lastModified: now, changeFrequency: 'daily', priority: 0.9 },
    {
      url: `${base}/recicladores`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${base}/aprender`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${base}/datos-abiertos`,
      lastModified: now,
      changeFrequency: 'weekly',
      priority: 0.7,
    },
    {
      url: `${base}/reportar`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${base}/sobre-nosotros`,
      lastModified: now,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
  ];

  const materialPages = MATERIAL_SLUGS.flatMap((slug) => [
    {
      url: `${base}/reciclaje/${slug}/bogota`,
      lastModified: now,
      changeFrequency: 'weekly' as const,
      priority: 0.9,
    },
    {
      url: `${base}/material/${slug}`,
      lastModified: now,
      changeFrequency: 'monthly' as const,
      priority: 0.8,
    },
  ]);

  const pointPages = points.map((p) => ({
    url: `${base}/puntos/${p.slug}`,
    lastModified: now,
    changeFrequency: 'weekly' as const,
    priority: 0.7,
  }));

  const articles = await fetchArticles(50);

  const articlePages = articles.map((a) => ({
    url: `${base}/aprender/${a.slug}`,
    lastModified: new Date(a.createdAt),
    changeFrequency: 'monthly' as const,
    priority: 0.7,
  }));

  return [...staticPages, ...materialPages, ...pointPages, ...articlePages];
}
