'use client';

import { ReactNode, useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';

interface HeroParallaxProps {
  copy: ReactNode;
  art: ReactNode;
  className?: string;
}

/*
 * Scroll depth for the hero: as it scrolls away the copy drifts up and fades, and the emblem
 * drifts more slowly and shrinks a touch. The children are server-rendered; this only moves them.
 */
export const HeroParallax = ({ copy, art, className }: HeroParallaxProps) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const artY = useTransform(scrollYProgress, [0, 1], ['0%', '12%']);
  const artScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);

  return (
    <div ref={ref} className={className}>
      <motion.div style={{ y: copyY, opacity: copyOpacity }} className="relative z-10">
        {copy}
      </motion.div>
      <motion.div style={{ y: artY, scale: artScale }} className="relative">
        {art}
      </motion.div>
    </div>
  );
};
