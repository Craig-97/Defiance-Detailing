'use client';

import { useId, useState } from 'react';
import { motion } from 'motion/react';
import { FADE, LAYOUT_SPRING } from '~/constants/motion';
import { Faq } from '~/content';
import { cn } from '~/lib/cn';
import { Icon } from '../Icon';

/*
 * Questions that open one at a time. Every answer is in the server HTML (closed ones are
 * `hidden`), so search engines and find-in-page see them. Opening one fades its answer in and
 * the questions below glide to their new places (layout animation, transforms only).
 */
export const FaqList = ({ faqs }: { faqs: Faq[] }) => {
  const id = useId();
  const [open, setOpen] = useState<number>();

  return (
    <ul className="border-t border-line">
      {faqs.map((faq, index) => {
        const isOpen = open === index;
        const buttonId = `${id}-q${index}`;
        const panelId = `${id}-a${index}`;
        return (
          <motion.li
            key={faq.question}
            layout="position"
            transition={LAYOUT_SPRING}
            className="border-b border-line">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? undefined : index)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left focus-ring-inset">
                <span
                  className={cn(
                    'font-display text-lg font-semibold [font-stretch:112%] transition-colors md:text-xl',
                    isOpen ? 'text-text' : 'text-silver group-hover:text-text'
                  )}>
                  {faq.question}
                </span>
                <span
                  className={cn(
                    'grid size-9 shrink-0 place-items-center rounded-full border transition-[transform,background-color,border-color] duration-300 ease-snap',
                    isOpen
                      ? 'rotate-45 border-brand bg-brand text-white'
                      : 'border-line-strong text-muted'
                  )}>
                  <Icon name="plus" className="size-4" />
                </span>
              </button>
            </h3>
            <motion.div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              hidden={!isOpen}
              initial={false}
              animate={isOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: -8 }}
              transition={FADE}>
              <p className="max-w-2xl pb-7 leading-relaxed text-pretty text-muted">{faq.answer}</p>
            </motion.div>
          </motion.li>
        );
      })}
    </ul>
  );
};
