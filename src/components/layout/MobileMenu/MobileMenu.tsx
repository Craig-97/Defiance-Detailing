'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { buttonVariants, Icon } from '~/components/ui';
import { BOOK_LABEL, MENU_SPRING, NAV_LINKS, ROUTES } from '~/constants';
import { SITE } from '~/content';
import { cn } from '~/lib/cn';

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  pathname: string;
}

/*
 * The full-screen menu on phones. Slides down under the header, links rise in one after
 * another, Escape closes it, and the page behind doesn't scroll while it's open.
 */
export const MobileMenu = ({ open, onClose, pathname }: MobileMenuProps) => {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    document.documentElement.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          id="mobile-menu"
          key="menu"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -16 }}
          transition={MENU_SPRING}
          className="fixed inset-x-0 top-18 bottom-0 z-40 overflow-y-auto bg-bg/95 backdrop-blur-xl md:hidden">
          <nav aria-label="Mobile" className="page-container flex min-h-full flex-col pt-6 pb-10">
            <ul className="flex flex-col">
              {NAV_LINKS.map((link, index) => {
                const current = pathname === link.href || pathname.startsWith(`${link.href}/`);
                return (
                  <motion.li
                    key={link.href}
                    initial={{ opacity: 0, x: -24 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ ...MENU_SPRING, delay: 0.05 + index * 0.05 }}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={current ? 'page' : undefined}
                      className={cn(
                        'flex items-center justify-between border-b border-line py-5 font-wide text-2xl focus-ring-inset',
                        current ? 'text-brand-soft' : 'text-text'
                      )}>
                      {link.label}
                      <Icon name="arrowRight" className="size-5 text-subtle" />
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <motion.div
              className="mt-auto flex flex-col gap-3 pt-10"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ ...MENU_SPRING, delay: 0.3 }}>
              <Link
                href={ROUTES.contact}
                onClick={onClose}
                className={buttonVariants({ size: 'lg', className: 'w-full' })}>
                {BOOK_LABEL}
              </Link>
              <a
                href={SITE.phoneHref}
                className={buttonVariants({
                  variant: 'secondary',
                  size: 'lg',
                  className: 'w-full'
                })}>
                <Icon name="phone" className="size-4" />
                Call {SITE.phone}
              </a>
            </motion.div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
