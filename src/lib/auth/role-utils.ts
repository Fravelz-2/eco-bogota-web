export type SessionUser = {
  sub: string;
  email: string;
  role: string;
};

export function hasRole(session: SessionUser | null, ...roles: string[]): boolean {
  return !!session && new Set(roles).has(session.role);
}

export function panelHrefForRole(role: string): string {
  switch (role) {
    case 'ADMIN':
      return '/admin';
    case 'RECYCLER':
      return '/panel/reciclador';
    case 'SCHOOL':
      return '/panel/colegio';
    default:
      return '/panel';
  }
}
