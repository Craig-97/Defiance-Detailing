'use client';

import { useSyncExternalStore } from 'react';

const QUERY = '(prefers-reduced-motion: no-preference)';

const subscribe = (onChange: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener('change', onChange);
  return () => media.removeEventListener('change', onChange);
};

const getSnapshot = () => window.matchMedia(QUERY).matches;

/* The server can't know the setting, so it renders as if motion were off */
const getServerSnapshot = () => false;

/*
 * Whether the visitor allows motion: false on the server and during hydration, then the real
 * setting, kept up to date. For decorative layers that only exist to move, so they can mount
 * after hydration without a mismatch.
 */
export const useMotionAllowed = () =>
  useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
