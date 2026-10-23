import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api/v1';

const PROTECTED_PREFIXES = ['/admin', '/panel'];

const ADMIN_ONLY_PREFIXES = ['/admin'];
const ROLE_ROUTES: { prefix: string; roles: ReadonlySet<string> }[] = [
  { prefix: '/panel/reciclador', roles: new Set(['RECYCLER', 'ADMIN']) },
  { prefix: '/panel/colegio', roles: new Set(['SCHOOL', 'ADMIN']) },
  { prefix: '/panel/empresa', roles: new Set(['ADMIN']) },
];

async function verifyToken(
  token: string,
): Promise<{ sub: string; email: string; role: string } | null> {
  try {
    const res = await fetch(`${API_URL}/auth/me`, {
      headers: { Authorization: `Bearer ${token}` },
      cache: 'no-store',
    });
    if (!res.ok) return null;
    const data = (await res.json()) as {
      user: { id: string; email: string; role: string };
    };
    return {
      sub: data.user.id,
      email: data.user.email,
      role: data.user.role,
    };
  } catch {
    return null;
  }
}

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );

  if (!isProtected) return NextResponse.next();

  const token = request.cookies.get('ecobogota_token')?.value;
  if (!token) {
    const loginUrl = new URL('/iniciar-sesion', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  const session = await verifyToken(token);
  if (!session) {
    const loginUrl = new URL('/iniciar-sesion', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    const response = NextResponse.redirect(loginUrl);
    response.cookies.delete('ecobogota_token');
    return response;
  }

  const needsAdmin = ADMIN_ONLY_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(`${p}/`),
  );
  if (needsAdmin && session.role !== 'ADMIN') {
    return NextResponse.redirect(new URL('/panel', request.url));
  }

  for (const route of ROLE_ROUTES) {
    if (pathname === route.prefix || pathname.startsWith(`${route.prefix}/`)) {
      if (!route.roles.has(session.role)) {
        return NextResponse.redirect(new URL('/panel', request.url));
      }
    }
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-pathname', pathname);
  requestHeaders.set('x-user-role', session.role);
  return NextResponse.next({ request: { headers: requestHeaders } });
}

export const config = {
  matcher: ['/admin/:path*', '/panel/:path*'],
};
