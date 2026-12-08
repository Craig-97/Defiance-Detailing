'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'motion/react';
import { FADE, INDICATOR_SPRING } from '~/constants/motion';
import { GalleryItem } from '~/content';
import { cn } from '~/lib/cn';
import { CompareSlider } from '../CompareSlider';

/*
 * The home page's results: one large compare slider and a row of thumbnails to switch car. The
 * slider cross-fades between cars and the active thumbnail's ring slides across (layoutId).
 */
export const ResultsShowcase = ({ items }: { items: GalleryItem[] }) => {
  const [activeId, setActiveId] = useState(items[0]?.id);
  const active = items.find(item => item.id === activeId) ?? items[0];
  if (!active) return null;

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_17rem] lg:gap-6">
      <div className="relative">
        <AnimatePresence mode="popLayout" initial={false}>
          <motion.div
            key={active.id}
            initial={{ opacity: 0, scale: 1.015 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ ...FADE, duration: 0.35 }}>
            <CompareSlider
              before={active.before}
              after={active.after}
              alt={active.title}
              sizes="(min-width: 1280px) 940px, (min-width: 1024px) calc(100vw - 22rem), 100vw"
              hint
            />
          </motion.div>
        </AnimatePresence>
        <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
          <span className="font-display text-lg font-semibold [font-stretch:112%]">
            {active.title}
          </span>
          <span className="text-sm text-brand-soft">{active.service}</span>
        </p>
      </div>

      <ul
        className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-2 lg:mx-0 lg:flex-col lg:overflow-visible lg:px-0 lg:pb-0"
        aria-label="Choose a car">
        {items.map(item => {
          const isActive = item.id === active.id;
          return (
            <li key={item.id} className="w-40 shrink-0 snap-start lg:w-auto">
              <button
                type="button"
                onClick={() => setActiveId(item.id)}
                aria-pressed={isActive}
                className="group relative flex w-full items-center gap-3 rounded-2xl p-2 text-left focus-ring transition-colors hover:bg-white/[0.04]">
                {isActive && (
                  <motion.span
                    layoutId="showcase-active"
                    transition={INDICATOR_SPRING}
                    className="absolute inset-0 rounded-2xl border border-brand/70 bg-brand/[0.08] shadow-[0_0_30px_-8px_var(--color-brand-glow)]"
                  />
                )}
                <span className="relative aspect-[4/3] w-16 shrink-0 overflow-hidden rounded-xl">
                  <Image
                    src={item.after}
                    alt=""
                    fill
                    sizes="64px"
                    placeholder="blur"
                    className="object-cover"
                  />
                </span>
                <span className="relative min-w-0">
                  <span
                    className={cn(
                      'block text-sm font-medium transition-colors',
                      isActive ? 'text-text' : 'text-muted group-hover:text-text'
                    )}>
                    {item.title}
                  </span>
                  <span className="block text-xs text-subtle">{item.service}</span>
                </span>
              </button>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
