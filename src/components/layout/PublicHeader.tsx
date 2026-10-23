'use client';

import { useCallback, useEffect, useEffectEvent, useId, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { logoutAction } from '@/app/actions/auth';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { Icon } from '@/components/icons/Icon';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';
import type { SessionUser } from '@/lib/auth/role-utils';
import { panelHrefForRole } from '@/lib/auth/role-utils';
import { MATERIAL_LIST } from '@/lib/data/materials';

const NAV_LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/mapa', label: 'Mapa' },
  { href: '/aprender', label: 'Aprender' },
  { href: '/reportar', label: 'Reportes' },
  { href: '/sobre-nosotros', label: 'Nosotros' },
] as const;

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function PublicHeader({ session }: { session: SessionUser | null }) {
  const pathname = usePathname();
  const isMapPage = pathname === '/mapa';
  const [mobileState, setMobileState] = useState({ pathname, open: false });
  const [recycleState, setRecycleState] = useState({ pathname, open: false });
  const mobileOpen = mobileState.pathname === pathname ? mobileState.open : false;
  const recycleOpen = recycleState.pathname === pathname ? recycleState.open : false;
  const setMobileOpen = useCallback(
    (open: boolean) => setMobileState({ pathname, open }),
    [pathname],
  );
  const setRecycleOpen = useCallback(
    (open: boolean) => setRecycleState({ pathname, open }),
    [pathname],
  );
  const recycleRef = useRef<HTMLDivElement>(null);
  const recycleMenuId = useId();

  const closeMobile = useCallback(() => setMobileOpen(false), [setMobileOpen]);
  const closeRecycle = useEffectEvent(() => setRecycleOpen(false));

  useEffect(() => {
    if (!recycleOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeRecycle();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [recycleOpen]);

  useEffect(() => {
    if (!recycleOpen) return;
    const onClick = (e: MouseEvent) => {
      if (recycleRef.current && !recycleRef.current.contains(e.target as Node)) {
        closeRecycle();
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, [recycleOpen]);

  const navLinkClass = (href: string) =>
    cn(
      'rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors',
      isActive(pathname, href)
        ? 'bg-primary-muted text-primary'
        : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground',
    );

  return (
    <header
      className={cn(
        'sticky top-0 z-[1100] border-b border-border/60',
        isMapPage
          ? 'bg-surface/80 backdrop-blur-xl'
          : 'bg-surface/90 backdrop-blur-xl shadow-sm',
      )}
    >
      <div className="mx-auto flex h-[var(--header-height)] max-w-7xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex min-w-0 items-center gap-2">
          <Link
            href="/"
            className="group flex items-center gap-2.5 font-semibold text-foreground transition-opacity hover:opacity-80"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-primary-muted text-primary transition-transform group-hover:scale-105">
              <Icon name="lucide:sprout" className="h-4 w-4" aria-hidden />
            </span>
            <span className="text-base tracking-tight sm:text-lg">EcoBogotá</span>
          </Link>
          <Badge variant="warning" className="shrink-0" title="Fase piloto cerrado 2026">
            Piloto cerrado
          </Badge>
        </div>

        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Principal">
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={navLinkClass(link.href)}>
              {link.label}
            </Link>
          ))}

          <div className="relative ml-1" ref={recycleRef}>
            <button
              type="button"
              aria-expanded={recycleOpen}
              aria-haspopup="true"
              aria-controls={recycleMenuId}
              onClick={() => setRecycleOpen(!recycleOpen)}
              className={cn(
                'flex items-center gap-1 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors',
                recycleOpen
                  ? 'bg-primary-muted text-primary'
                  : 'text-muted-foreground hover:bg-surface-muted hover:text-foreground',
              )}
            >
              Reciclar
              <svg
                className={cn(
                  'h-3.5 w-3.5 transition-transform',
                  recycleOpen && 'rotate-180',
                )}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </button>
            {recycleOpen && (
              <div
                id={recycleMenuId}
                role="menu"
                className="absolute left-0 top-[calc(100%+0.5rem)] z-50 min-w-52 rounded-[var(--radius-lg)] border border-border bg-surface-elevated p-1.5 shadow-lg"
              >
                {MATERIAL_LIST.map((m) => (
                  <Link
                    key={m.slug}
                    href={`/reciclaje/${m.slug}/bogota`}
                    role="menuitem"
                    onClick={() => setRecycleOpen(false)}
                    className="flex items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-sm text-foreground transition-colors hover:bg-surface-muted"
                  >
                    <Icon
                      name={m.icon}
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden
                    />
                    {m.shortTitle}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="flex items-center gap-1.5">
          <ThemeToggle />
          {session ? (
            <>
              <Button
                href={panelHrefForRole(session.role)}
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Mi panel
              </Button>
              <form action={logoutAction} className="hidden sm:block">
                <Button type="submit" variant="ghost" size="sm">
                  Salir
                </Button>
              </form>
            </>
          ) : (
            <>
              <Button
                href="/iniciar-sesion"
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Iniciar sesión
              </Button>
              <Button href="/registrarse" size="sm">
                Registrarse
              </Button>
            </>
          )}
          <button
            type="button"
            className="rounded-[var(--radius-md)] p-2 text-foreground transition-colors hover:bg-surface-muted lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            <svg
              className="h-5 w-5"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              aria-hidden
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <nav
          id="mobile-nav"
          className="border-t border-border bg-surface px-4 py-4 lg:hidden"
          aria-label="Menú móvil"
        >
          <ul className="space-y-0.5">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  onClick={closeMobile}
                  className={cn('block', navLinkClass(link.href))}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li className="pt-3">
              <p className="px-3 pb-1 text-xs font-semibold uppercase tracking-wider text-muted">
                Reciclar por material
              </p>
              <ul className="space-y-0.5">
                {MATERIAL_LIST.map((m) => (
                  <li key={m.slug}>
                    <Link
                      href={`/reciclaje/${m.slug}/bogota`}
                      onClick={closeMobile}
                      className="flex items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-sm text-foreground hover:bg-surface-muted"
                    >
                      <Icon
                        name={m.icon}
                        className="h-4 w-4 shrink-0 text-primary"
                        aria-hidden
                      />
                      {m.shortTitle}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li className="border-t border-border pt-3">
              {session ? (
                <div className="space-y-1">
                  <Link
                    href={panelHrefForRole(session.role)}
                    onClick={closeMobile}
                    className="block rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium text-primary"
                  >
                    Mi panel
                  </Link>
                  <form action={logoutAction}>
                    <button
                      type="submit"
                      onClick={closeMobile}
                      className="block w-full rounded-[var(--radius-md)] px-3 py-2 text-left text-sm font-medium text-muted-foreground"
                    >
                      Cerrar sesión
                    </button>
                  </form>
                </div>
              ) : (
                <div className="flex flex-col gap-2 px-1">
                  <Button
                    href="/iniciar-sesion"
                    variant="secondary"
                    size="md"
                    className="w-full"
                  >
                    Iniciar sesión
                  </Button>
                  <Button href="/registrarse" size="md" className="w-full">
                    Crear cuenta
                  </Button>
                </div>
              )}
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
