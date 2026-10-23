import { describe, expect, it } from 'vitest';
import { hasRole } from './role-utils';

describe('hasRole', () => {
  it('returns true when session role matches', () => {
    expect(hasRole({ sub: '1', email: 'a@b.co', role: 'ADMIN' }, 'ADMIN')).toBe(true);
  });

  it('returns false when session is null', () => {
    expect(hasRole(null, 'ADMIN')).toBe(false);
  });

  it('returns false when role does not match', () => {
    expect(hasRole({ sub: '1', email: 'a@b.co', role: 'CITIZEN' }, 'ADMIN')).toBe(false);
  });
});
