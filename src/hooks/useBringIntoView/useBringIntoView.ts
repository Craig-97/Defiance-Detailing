'use client';

import { useCallback } from 'react';
import { useMotionAllowed } from '../useMotionAllowed';

/*
 * A callback ref that, when its element appears, scrolls it into view and moves focus to it. For
 * content that replaces something taller, such as a thank-you replacing a long form on a phone,
 * which would otherwise appear above the screen. Give the element tabIndex={-1} so it can take
 * focus, and a scroll margin to clear the fixed header.
 */
export const useBringIntoView = <T extends HTMLElement>() => {
  const motionAllowed = useMotionAllowed();
  return useCallback(
    (element: T | null) => {
      if (!element) return;
      element.focus({ preventScroll: true });
      element.scrollIntoView({ behavior: motionAllowed ? 'smooth' : 'auto', block: 'start' });
    },
    [motionAllowed]
  );
};
