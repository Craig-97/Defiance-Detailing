'use client';

import { useEffect } from 'react';

interface Options {
  open: boolean;
  onClose: () => void;
}

/* The md breakpoint, where the full navigation takes over from the menu */
const WIDE = '(width >= 48rem)';

/* What the open menu covers: the header stays usable, as it holds the close button */
const COVERED = 'main, body > footer, [href="#main"], [data-call-bar]';

/*
 * Makes the open menu the only thing in reach: the page behind doesn't scroll or take focus.
 * Escape closes it, and so does the screen growing wide enough (a phone turned sideways) to hide
 * the menu and its button, which would otherwise leave the page locked.
 */
export const useMenuLock = ({ open, onClose }: Options) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const wide = window.matchMedia(WIDE);
    const onWide = () => {
      if (wide.matches) onClose();
    };
    const covered = document.querySelectorAll<HTMLElement>(COVERED);

    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', onWide);
    document.documentElement.style.overflow = 'hidden';
    covered.forEach(element => element.setAttribute('inert', ''));
    return () => {
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', onWide);
      document.documentElement.style.overflow = '';
      covered.forEach(element => element.removeAttribute('inert'));
    };
  }, [open, onClose]);
};
