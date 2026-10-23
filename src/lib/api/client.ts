import { API_URL } from '@/lib/config';
const API_FETCH_TIMEOUT_MS = 8_000;

export type Paginated<T> = {
  data: T[];
  meta: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export function unwrapList<T>(res: T[] | Paginated<T>): T[] {
  return Array.isArray(res) ? res : res.data;
}

export async function apiFetch<T>(
  path: string,
  options?: RequestInit & { token?: string },
): Promise<T> {
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
    ...(options?.headers ?? {}),
  };
  if (options?.token) {
    (headers as Record<string, string>)['Authorization'] = `Bearer ${options.token}`;
  }

  const timeoutSignal = AbortSignal.timeout(API_FETCH_TIMEOUT_MS);
  const signal =
    options?.signal && 'any' in AbortSignal
      ? AbortSignal.any([options.signal, timeoutSignal])
      : timeoutSignal;

  const fetchOptions: RequestInit = {
    ...options,
    headers,
    signal,
  };

  if (options?.token) {
    fetchOptions.cache = 'no-store';
  } else if (!options?.cache) {
    (fetchOptions as RequestInit & { next?: { revalidate: number } }).next = {
      revalidate: 60,
    };
  }

  const res = await fetch(`${API_URL}${path}`, fetchOptions);

  if (!res.ok) {
    throw new Error(`API error ${res.status}`);
  }
  return res.json() as Promise<T>;
}

export async function apiFetchList<T>(
  path: string,
  options?: RequestInit & { token?: string },
): Promise<T[]> {
  const res = await apiFetch<T[] | Paginated<T>>(path, options);
  return unwrapList(res);
}

export async function apiFetchPaginated<T>(
  path: string,
  options?: RequestInit & { token?: string },
): Promise<Paginated<T>> {
  const res = await apiFetch<T[] | Paginated<T>>(path, options);
  if (!Array.isArray(res) && res.meta) {
    return res as Paginated<T>;
  }
  const data = Array.isArray(res) ? res : [];
  return {
    data,
    meta: {
      page: 1,
      limit: data.length,
      total: data.length,
      totalPages: 1,
    },
  };
}

export type RecyclingPoint = {
  id: string;
  name: string;
  slug: string;
  address: string;
  latitude: number;
  longitude: number;
  hours: string;
  materials: string[];
  category: string;
  distanceKm?: number;
};

export type RecyclerProfile = {
  id: string;
  name: string;
  association: string | null;
  phone: string | null;
  whatsapp: string | null;
  address: string;
  latitude: number;
  longitude: number;
  materials: string[];
  schedule: string;
  status: string;
};

export type DashboardStats = {
  classifications: number;
  reports: number;
  verifiedRecyclers: number;
  co2AvoidedKg?: number;
  pendingReports?: number;
  schoolRankings?: { id: string; name: string; locality: string; ecoPoints: number }[];
};

export type LandingStats = {
  points: number;
  recyclers: number;
  reports: number;
  classifications: number;
  activeLocalities: number;
};

export type Article = {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  category: string;
  published: boolean;
  createdAt: string;
};

export type Report = {
  id: string;
  type: string;
  status: string;
  description: string | null;
  latitude: number;
  longitude: number;
  address: string | null;
  imageUrl?: string | null;
  moderationNote?: string | null;
  createdAt: string;
};

export type MapReport = Pick<
  Report,
  | 'id'
  | 'type'
  | 'status'
  | 'description'
  | 'latitude'
  | 'longitude'
  | 'address'
  | 'createdAt'
>;

export type LandingData = {
  stats: LandingStats;
  points: RecyclingPoint[];
  apiUnavailable: boolean;
};

const EMPTY_STATS: LandingStats = {
  points: 0,
  recyclers: 0,
  reports: 0,
  classifications: 0,
  activeLocalities: 0,
};

function countActiveLocalities(
  dashboard: DashboardStats,
  points: RecyclingPoint[],
): number {
  const localities = new Set<string>();
  for (const school of dashboard.schoolRankings ?? []) {
    if (school.locality?.trim()) localities.add(school.locality.trim().toLowerCase());
  }
  for (const point of points) {
    if (point.category?.trim()) localities.add(point.category.trim().toLowerCase());
  }
  return localities.size;
}

export async function fetchLandingData(): Promise<LandingData> {
  try {
    const [dashboard, points] = await Promise.all([
      apiFetch<DashboardStats>('/open-data/dashboard'),
      apiFetchList<RecyclingPoint>('/open-data/points'),
    ]);
    return {
      stats: {
        points: points.length,
        recyclers: dashboard.verifiedRecyclers,
        reports: dashboard.reports,
        classifications: dashboard.classifications,
        activeLocalities: countActiveLocalities(dashboard, points),
      },
      points,
      apiUnavailable: false,
    };
  } catch {
    return {
      stats: EMPTY_STATS,
      points: [],
      apiUnavailable: true,
    };
  }
}

export async function fetchArticles(limit = 4): Promise<Article[]> {
  try {
    const articles = await apiFetchList<Article>(`/articles?limit=${limit}`);
    return articles.slice(0, limit);
  } catch {
    return [];
  }
}
