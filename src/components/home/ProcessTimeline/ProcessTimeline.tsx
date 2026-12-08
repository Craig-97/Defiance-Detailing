'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'motion/react';
import { ProcessStep as Step } from '~/content';
import { ProcessStep } from '../ProcessStep';
import { DRAW_LINE } from './drawLine';

/*
 * How a booking works, as a vertical timeline. A purple line draws down the rail as the page
 * scrolls (scroll-linked, on a motion value), and each step lights up as the line reaches it.
 * Reduced motion shows the line fully drawn.
 */
export const ProcessTimeline = ({ steps }: { steps: Step[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: [`start ${DRAW_LINE}`, `end ${DRAW_LINE}`]
  });
  const scaleY = useSpring(scrollYProgress, { bounce: 0, visualDuration: 0.25 });

  return (
    <div ref={ref} className="relative">
      {/* The rail, and the line drawing down it */}
      <div
        aria-hidden
        className="absolute top-2 bottom-2 left-6 w-px -translate-x-1/2 bg-line-strong">
        <motion.div
          className="absolute inset-0 origin-top bg-gradient-to-b from-brand-soft via-brand to-brand shadow-[0_0_14px_var(--color-brand-glow)] motion-reduce:!transform-none"
          style={{ scaleY }}
        />
      </div>
      <ol className="relative space-y-10 md:space-y-14">
        {steps.map((step, index) => (
          <ProcessStep key={step.title} step={step} number={index + 1} />
        ))}
      </ol>
    </div>
  );
};
