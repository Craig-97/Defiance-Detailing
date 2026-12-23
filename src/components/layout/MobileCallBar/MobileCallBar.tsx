'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'motion/react';
import { buttonVariants, Icon } from '~/components/ui';
import { BOOK_LABEL, MENU_SPRING, ROUTES } from '~/constants';
import { SITE } from '~/content';

/* Shows once the page has scrolled this far through the first screen */
const SHOW_AFTER = 0.6;

/*
 * Phones only: once the first screen has scrolled away, a bar slides up with the two calls to
 * action, so calling or booking is always one tap away. The header's own button is hidden on
 * the narrowest phones. Not on the contact page: booking would link to itself, and the bar would
 * sit over the form while it's being filled in (the page offers its own call link instead).
 */
export const MobileCallBar = () => {
  const { scrollY } = useScroll();
  const [visible, setVisible] = useState(false);
  const onContactPage = usePathname() === ROUTES.contact;

  useMotionValueEvent(scrollY, 'change', current => {
    setVisible(current > window.innerHeight * SHOW_AFTER);
  });

  return (
    <AnimatePresence>
      {visible && !onContactPage && (
        <motion.div
          key="call-bar"
          data-call-bar
          initial={{ y: '110%' }}
          animate={{ y: '0%' }}
          exit={{ y: '110%' }}
          transition={MENU_SPRING}
          className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/85 pb-[env(safe-area-inset-bottom)] backdrop-blur-xl md:hidden">
          <div className="page-container grid grid-cols-2 gap-3 py-3">
            <a
              href={SITE.phoneHref}
              className={buttonVariants({ variant: 'secondary', className: 'w-full' })}>
              <Icon name="phone" className="size-4" />
              Call
            </a>
            <Link href={ROUTES.contact} className={buttonVariants({ className: 'w-full' })}>
              {BOOK_LABEL}
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
