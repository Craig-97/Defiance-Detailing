'use client';

import { ReactNode } from 'react';
import * as motion from 'motion/react-client';
import { REVEAL_SPRING } from '~/constants/motion';

interface RevealProps {
  children: ReactNode;
  className?: string;
  /* Seconds to wait after it scrolls into view, for staggering siblings */
  delay?: number;
  /* How far it rises, in pixels */
  distance?: number;
}

/*
 * Rises and fades in the first time it scrolls into view. The content is in the server HTML,
 * so it is indexed and readable without JavaScript; reduced motion makes it a plain fade.
 */
export const Reveal = ({ children, className, delay = 0, distance = 28 }: RevealProps) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: distance }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '0px 0px -12% 0px' }}
    transition={{ ...REVEAL_SPRING, delay }}>
    {children}
  </motion.div>
);
