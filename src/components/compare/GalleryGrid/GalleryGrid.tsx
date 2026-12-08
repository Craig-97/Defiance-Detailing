'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FADE, INDICATOR_SPRING, LAYOUT_SPRING } from '~/constants/motion';
import { GALLERY_CATEGORY_LABELS, GalleryCategory, GalleryItem } from '~/content';
import { cn } from '~/lib/cn';
import { CompareSlider } from '../CompareSlider';

type Filter = GalleryCategory | 'all';

/*
 * Every before/after pair, filterable by category. Only categories with photos get a filter.
 * Cards that stay reflow into place (layout), cards that leave fade and shrink out.
 */
export const GalleryGrid = ({ items }: { items: GalleryItem[] }) => {
  const [filter, setFilter] = useState<Filter>('all');
  const categories = [...new Set(items.map(item => item.category))];
  const filters: { value: Filter; label: string }[] = [
    { value: 'all', label: 'All' },
    ...categories.map(category => ({ value: category, label: GALLERY_CATEGORY_LABELS[category] }))
  ];
  const visible = filter === 'all' ? items : items.filter(item => item.category === filter);

  return (
    <div>
      {filters.length > 2 && (
        <div role="group" aria-label="Filter results" className="mb-8 flex flex-wrap gap-2">
          {filters.map(option => {
            const isActive = option.value === filter;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setFilter(option.value)}
                className={cn(
                  'relative h-10 rounded-full px-5 font-display text-xs font-semibold tracking-wider uppercase [font-stretch:112%] focus-ring transition-colors',
                  isActive ? 'text-white' : 'text-muted hover:text-text'
                )}>
                {isActive && (
                  <motion.span
                    layoutId="gallery-filter"
                    transition={INDICATOR_SPRING}
                    className="absolute inset-0 rounded-full bg-brand"
                  />
                )}
                <span className="relative">{option.label}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.ul layout className="grid gap-x-6 gap-y-10 md:grid-cols-2">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map(item => (
            <motion.li
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96, transition: FADE }}
              transition={LAYOUT_SPRING}>
              <CompareSlider
                before={item.before}
                after={item.after}
                alt={item.title}
                sizes="(min-width: 1280px) 600px, (min-width: 768px) 50vw, 100vw"
              />
              <p className="mt-4 flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <span className="font-display text-lg font-semibold [font-stretch:112%]">
                  {item.title}
                </span>
                <span className="text-sm text-brand-soft">{item.service}</span>
              </p>
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>
    </div>
  );
};
