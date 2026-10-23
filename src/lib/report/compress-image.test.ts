import { describe, expect, it } from 'vitest';
import { MAX_REPORT_IMAGE_BYTES } from './compress-image';

describe('compress-image constants', () => {
  it('enforces 2MB server-aligned limit', () => {
    expect(MAX_REPORT_IMAGE_BYTES).toBe(2_000_000);
  });
});
