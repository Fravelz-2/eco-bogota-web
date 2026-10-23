'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { logoutAction } from '@/app/actions/auth';
import { Icon } from '@/components/icons/Icon';
import { ThemeToggle } from '@/components/theme/ThemeToggle';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/cn';

export type AppNavLink = {
  href: string;
  label: string;
  icon?: string;
};

type Props = {
  children: React.ReactNode;
  title: string;
  subtitle?: string;
  links: AppNavLink[];
  userEmail?: string;
  showPublicLink?: boolean;
};

function isActive(pathname: string, href: string) {
  if (href === '/admin' || href === '/panel') return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function AppShell({
  children,
  title,
  subtitle,
  links,
  userEmail,
  showPublicLink = true,
}: Props) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const nav = (
    <nav className="flex flex-col gap-1 p-3" aria-label="Navegación principal">
      {links.map((link) => (
        <Link
          key={link.href}
          href={link.href}
          onClick={() => setSidebarOpen(false)}
          className={cn(
            'flex items-center gap-2.5 rounded-[var(--radius-md)] px-3 py-2 text-sm font-medium transition-colors',
            isActive(pathname, link.href)
              ? 'bg-primary-muted text-primary'
              : 'text-muted hover:bg-surface-muted hover:text-foreground',
          )}
        >
          {link.label}
        </Link>
      ))}
    </nav>
  );

  return (
    <div className="relative flex min-h-screen bg-background text-foreground">
      <a
        href="#admin-main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[1200] focus:rounded-[var(--radius-md)] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 flex-col border-r border-sidebar-border bg-sidebar lg:flex">
        <div className="border-b border-sidebar-border px-4 py-5">
          <Link
            href="/"
            className="flex items-center gap-2 font-semibold text-sidebar-foreground"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-[var(--radius-md)] bg-primary-muted text-primary">
              <Icon name="lucide:sprout" className="h-4 w-4" />
            </span>
            {title}
          </Link>
          {subtitle && <p className="mt-1 text-xs text-muted">{subtitle}</p>}
        </div>
        {nav}
      </aside>

      {/* Mobile drawer */}
      {sidebarOpen && (
        <>
          <button
            type="button"
            className="fixed inset-0 z-40 bg-black/50 lg:hidden"
            aria-label="Cerrar menú"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-sidebar-border bg-sidebar lg:hidden">
            <div className="flex items-center justify-between border-b border-sidebar-border px-4 py-4">
              <span className="font-semibold">{title}</span>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                className="rounded-[var(--radius-md)] p-1.5 text-muted hover:bg-surface-muted"
                aria-label="Cerrar"
              >
                <Icon name="lucide:x" className="h-5 w-5" />
              </button>
            </div>
            {nav}
          </aside>
        </>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-[var(--header-height)] items-center justify-between gap-4 border-b border-border bg-surface/90 px-4 backdrop-blur-xl sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-[var(--radius-md)] p-2 text-muted hover:bg-surface-muted lg:hidden"
              aria-label="Abrir menú"
            >
              <Icon name="lucide:menu" className="h-5 w-5" />
            </button>
            <span className="text-sm font-medium text-muted lg:hidden">{title}</span>
          </div>
          <div className="flex items-center gap-2">
            {userEmail && (
              <span className="hidden text-sm text-muted sm:inline">{userEmail}</span>
            )}
            <ThemeToggle />
            {showPublicLink && (
              <Button
                href="/"
                variant="ghost"
                size="sm"
                className="hidden sm:inline-flex"
              >
                Sitio público
              </Button>
            )}
            <form action={logoutAction}>
              <Button type="submit" variant="ghost" size="sm">
                <Icon name="lucide:log-out" className="h-4 w-4" />
                <span className="hidden sm:inline">Salir</span>
              </Button>
            </form>
          </div>
        </header>
        <main id="admin-main" className="flex-1 px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>
    </div>
  );
}
