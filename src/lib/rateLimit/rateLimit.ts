interface Options {
  /* How many calls each key gets per window */
  limit: number;
  windowMs: number;
  /* Each key's recent calls; passed in by tests to see what's remembered */
  calls?: Map<string, number[]>;
}

/* Keys remembered at once, so a flood of addresses can't grow the map without end */
const MAX_KEYS = 5000;

/*
 * A sliding-window limiter held in memory: returns whether `key` may go ahead at time `now`.
 * Every call forgets the keys whose window has passed.
 * Each server instance counts for itself, so this slows a script down rather than stopping a
 * distributed one; a firewall rule at the host does that.
 */
export const createRateLimiter = ({ limit, windowMs, calls = new Map() }: Options) => {
  // Keys are kept in order of last use, so the expired ones are always at the front
  const forgetExpired = (now: number) => {
    for (const [key, times] of calls) {
      if (now - (times.at(-1) ?? 0) < windowMs) return;
      calls.delete(key);
    }
  };

  return (key: string, now: number) => {
    forgetExpired(now);
    const recent = (calls.get(key) ?? []).filter(time => now - time < windowMs);
    if (recent.length >= limit) return false;

    calls.delete(key);
    calls.set(key, [...recent, now]);
    if (calls.size > MAX_KEYS) calls.delete(calls.keys().next().value!);
    return true;
  };
};
