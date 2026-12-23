'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { useSelectedLayoutSegment } from 'next/navigation';
import { motion, useMotionValueEvent, useScroll } from 'motion/react';
import { buttonVariants, Icon, Logo } from '~/components/ui';
import { BOOK_LABEL, HEADER_SPRING, INDICATOR_SPRING, NAV_LINKS, ROUTES } from '~/constants';
import { SITE } from '~/content';
import { cn } from '~/lib/cn';
import { MobileMenu } from '../MobileMenu';

/* Past this many pixels the header gets its frosted background */
const SOLID_AFTER = 24;
/* Scrolling down past this hides it */
const HIDE_AFTER = 320;
/* A deliberate scroll up of this many pixels brings it back (a wobble doesn't) */
const SHOW_AFTER_UP = 10;

/*
 * The site header: transparent over the hero, frosted once the page scrolls, tucked away while
 * scrolling down and back after a deliberate scroll up. State only changes at those thresholds,
 * so scrolling doesn't re-render it every frame.
 */
export const Header = () => {
  // The section being viewed. Read from the route, not the URL: a 404 has no section, and its
  // server HTML can't know which URL it's for, so a URL-based highlight wouldn't match on load.
  const section = `/${useSelectedLayoutSegment() ?? ''}`;
  const { scrollY } = useScroll();
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  // The furthest point down since the last scroll down, to measure how far back up we've come
  const lowest = useRef(0);

  useMotionValueEvent(scrollY, 'change', current => {
    const previous = scrollY.getPrevious() ?? 0;
    setSolid(current > SOLID_AFTER);
    if (current > previous) {
      lowest.current = current;
      setHidden(current > HIDE_AFTER && !menuOpen);
    } else if (lowest.current - current > SHOW_AFTER_UP || current <= HIDE_AFTER) {
      setHidden(false);
    }
  });

  return (
    <>
      {/* layoutScroll: Motion then sees the header is fixed and leaves the page's scroll out of
          the nav underline's measurements. Otherwise the jump to the top on a page change reads
          as the underline moving, and it springs up from where the page used to be. */}
      <motion.header
        layoutScroll
        // Tabbing back into a tucked-away header brings it back, so focus is never off screen
        onFocus={() => setHidden(false)}
        initial={false}
        animate={{ y: hidden ? '-110%' : '0%' }}
        transition={HEADER_SPRING}
        className={cn(
          'fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300',
          solid || menuOpen
            ? 'border-line bg-bg/75 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent'
        )}>
        <div className="page-container flex h-18 items-center justify-between gap-4">
          <Link
            href={ROUTES.home}
            aria-label={`${SITE.name} home`}
            className="rounded-lg focus-ring"
            onClick={() => setMenuOpen(false)}>
            <Logo />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-1">
              {NAV_LINKS.map(link => {
                const current = link.href === section;
                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'relative block rounded-full px-4 py-2 text-sm font-medium focus-ring transition-colors',
                        current ? 'text-text' : 'text-muted hover:text-text'
                      )}>
                      {current && (
                        <motion.span
                          layoutId="nav-current"
                          transition={INDICATOR_SPRING}
                          className="absolute inset-x-3 -bottom-px h-px bg-gradient-to-r from-transparent via-brand-soft to-transparent"
                        />
                      )}
                      {link.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={SITE.phoneHref}
              className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm text-muted focus-ring transition-colors hover:text-text lg:flex">
              <Icon name="phone" className="size-4 text-brand-soft" />
              {SITE.phone}
            </a>
            <Link
              href={ROUTES.contact}
              className={buttonVariants({ size: 'md', className: 'max-xs:hidden' })}>
              {BOOK_LABEL}
            </Link>
            <button
              type="button"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              onClick={() => setMenuOpen(open => !open)}
              className="grid size-11 place-items-center rounded-full border border-line-strong text-text focus-ring transition-colors hover:bg-white/5 md:hidden">
              <Icon name={menuOpen ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </motion.header>
      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} section={section} />
    </>
  );
};
