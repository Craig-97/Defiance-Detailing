import { createRateLimiter } from './rateLimit';

describe('createRateLimiter', () => {
  it('stops a key at its limit and leaves other keys alone', () => {
    const allow = createRateLimiter({ limit: 2, windowMs: 1000 });
    expect([allow('a', 0), allow('a', 1), allow('a', 2)]).toEqual([true, true, false]);
    expect(allow('b', 2)).toBe(true);
  });

  it('lets a key through again once its window has passed', () => {
    const allow = createRateLimiter({ limit: 1, windowMs: 1000 });
    allow('a', 0);
    expect(allow('a', 999)).toBe(false);
    expect(allow('a', 1000)).toBe(true);
  });

  it('forgets keys whose window has passed, and keeps the rest', () => {
    const calls = new Map<string, number[]>();
    const allow = createRateLimiter({ limit: 2, windowMs: 1000, calls });
    allow('old', 0);
    allow('recent', 500);
    allow('new', 1000);
    expect([...calls.keys()]).toEqual(['recent', 'new']);
  });
});
