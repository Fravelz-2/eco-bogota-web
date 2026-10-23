'use client';

import { usePathname } from 'next/navigation';
import type { SessionUser } from '@/lib/auth/role-utils';
import { cn } from '@/lib/cn';
import { PublicFooter } from './PublicFooter';
import { PublicHeader } from './PublicHeader';

export function PublicShell({
  children,
  session,
}: {
  children: React.ReactNode;
  session: SessionUser | null;
}) {
  const pathname = usePathname();
  const isMap = pathname === '/mapa';

  return (
    <div
      className={cn(
        'flex min-h-screen flex-col bg-background text-foreground',
        isMap && 'h-screen overflow-hidden',
      )}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[1200] focus:rounded-[var(--radius-md)] focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
      >
        Saltar al contenido
      </a>
      <PublicHeader session={session} />
      <main
        id="main-content"
        className={cn('flex-1', isMap && 'relative min-h-0 overflow-hidden')}
      >
        {children}
      </main>
      {!isMap && <PublicFooter />}
    </div>
  );
}
