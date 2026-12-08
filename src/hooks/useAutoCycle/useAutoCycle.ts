'use client';

import { useEffect, useState } from 'react';

interface Options {
  /* How many items to step through */
  count: number;
  /* Steps only while true: on screen, not hovered, motion allowed */
  enabled: boolean;
  /* Milliseconds per item */
  interval: number;
}

/* An index that steps through `count` items on a timer, looping, only while `enabled` */
export const useAutoCycle = ({ count, enabled, interval }: Options) => {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!enabled || count < 2) return;
    const timer = window.setInterval(() => setIndex(current => (current + 1) % count), interval);
    return () => window.clearInterval(timer);
  }, [count, enabled, interval]);

  return index;
};
