'use client';

import { useRef } from 'react';
import { motion, useInView } from 'motion/react';
import { ProcessStep as Step } from '~/content';
import { DRAW_LINE_MARGIN } from '../ProcessTimeline/drawLine';

const LIGHT_SPRING = { type: 'spring', bounce: 0.35, visualDuration: 0.45 } as const;

/*
 * One step on the timeline: its number on the rail lights up purple, and its text brightens,
 * once the drawing line reaches it (and dims again if the page scrolls back above it).
 */
export const ProcessStep = ({ step, number }: { step: Step; number: number }) => {
  const ref = useRef<HTMLLIElement>(null);
  const reached = useInView(ref, { margin: DRAW_LINE_MARGIN });

  return (
    <li ref={ref} className="relative grid grid-cols-[3rem_1fr] gap-5 md:gap-8">
      <span className="relative grid size-12 place-items-center rounded-full border border-line-strong bg-bg font-display text-sm font-semibold text-muted [font-stretch:112%]">
        <motion.span
          aria-hidden
          className="absolute inset-0 rounded-full bg-brand shadow-[0_0_30px_var(--color-brand-glow)]"
          initial={false}
          animate={reached ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.4 }}
          transition={LIGHT_SPRING}
        />
        <span className="relative">
          <span className="sr-only">Step </span>
          {String(number).padStart(2, '0')}
        </span>
      </span>
      <motion.div
        className="pt-2.5"
        initial={false}
        animate={{ opacity: reached ? 1 : 0.45 }}
        transition={{ duration: 0.3, ease: 'easeOut' }}>
        <h3 className="font-display text-xl font-semibold [font-stretch:112%] md:text-2xl">
          {step.title}
        </h3>
        <p className="mt-3 max-w-xl leading-relaxed text-pretty text-muted">{step.body}</p>
      </motion.div>
    </li>
  );
};
