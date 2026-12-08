import { Transition } from 'motion/react';

/* Content rising into view as it scrolls in */
export const REVEAL_SPRING = {
  type: 'spring',
  bounce: 0,
  visualDuration: 0.6
} satisfies Transition;

/* The compare slider's handle settling where it was clicked, and the intro hint */
export const COMPARE_SPRING = {
  type: 'spring',
  bounce: 0.15,
  visualDuration: 0.45
} satisfies Transition;

/* Sliding "you are here" indicators: gallery filters, showcase thumbnails */
export const INDICATOR_SPRING = {
  type: 'spring',
  bounce: 0.2,
  visualDuration: 0.35
} satisfies Transition;

/* Cards reflowing when the gallery filter changes */
export const LAYOUT_SPRING = {
  type: 'spring',
  bounce: 0.1,
  visualDuration: 0.4
} satisfies Transition;

/* The mobile menu sliding open and closed */
export const MENU_SPRING = {
  type: 'spring',
  bounce: 0,
  visualDuration: 0.4
} satisfies Transition;

/* The header hiding on scroll down and returning on scroll up */
export const HEADER_SPRING = {
  type: 'spring',
  bounce: 0,
  visualDuration: 0.3
} satisfies Transition;

/* The emblem's swoosh sweeping in, and the D's sheen */
export const EMBLEM_DRAW_EASE = [0.22, 1, 0.36, 1] as const;

/* Short fades */
export const FADE = { duration: 0.2, ease: 'easeOut' } as const;

/* Switching with no animation, for reduced motion */
export const INSTANT = { duration: 0 } as const;
