import { describe, expect, it } from 'vitest';
import { classifyPull } from './pull-refresh';

describe('pull-to-refresh gesture', () => {
  it('requires a downward pull from the top and a deliberate threshold', () => {
    expect(classifyPull(0, 8, 0)).toBe('waiting');
    expect(classifyPull(2, 60, 0)).toBe('pulling');
    expect(classifyPull(5, 88, 0)).toBe('ready');
    expect(classifyPull(0, 120, 10)).toBe('cancel');
  });
  it('does not refresh on horizontal swipes or upward scrolling', () => {
    expect(classifyPull(120, 20, 0)).toBe('cancel');
    expect(classifyPull(80, 90, 0)).toBe('cancel');
    expect(classifyPull(0, -40, 0)).toBe('cancel');
  });
});
