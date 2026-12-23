interface Options {
  /* How many calls each key gets per window */
  limit: number;
  windowMs: number;
}

/* Keys remembered at once, so a flood of addresses can't grow the map without end */
const MAX_KEYS = 5000;

/*
 * A sliding-window limiter held in memory: returns whether `key` may go ahead at time `now`.
 * Each server instance counts for itself, so this slows a script down rather than stopping a
 * distributed one; a firewall rule at the host does that.
 */
export const createRateLimiter = ({ limit, windowMs }: Options) => {
  const calls = new Map<string, number[]>();

  return (key: string, now: number) => {
    const recent = (calls.get(key) ?? []).filter(time => now - time < windowMs);
    const allowed = recent.length < limit;
    if (allowed) recent.push(now);

    // Re-inserted at the end, so the first key is always the one used longest ago
    calls.delete(key);
    calls.set(key, recent);
    if (calls.size > MAX_KEYS) calls.delete(calls.keys().next().value!);
    return allowed;
  };
};
