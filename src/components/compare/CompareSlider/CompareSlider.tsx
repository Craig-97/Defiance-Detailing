'use client';

import Image, { StaticImageData } from 'next/image';
import { motion } from 'motion/react';
import { Icon } from '~/components/ui';
import { useCompareSlider } from '~/hooks/useCompareSlider';
import { cn } from '~/lib/cn';

interface CompareSliderProps {
  before: StaticImageData;
  after: StaticImageData;
  /* Describes the car; " before detailing" / " after detailing" is added to each image */
  alt: string;
  /* The `sizes` hint for both images, matching the slider's width in the layout */
  sizes: string;
  /* Sweep the handle once on first view to show it moves */
  hint?: boolean;
  /* Load eagerly: for a slider above the fold */
  eager?: boolean;
  className?: string;
}

const LABEL =
  'pointer-events-none absolute top-4 rounded-full border border-white/15 bg-black/55 px-3 py-1 font-display text-[0.68rem] font-semibold tracking-[0.24em] text-white uppercase backdrop-blur-md [font-stretch:112%]';

/*
 * Before and after photos stacked, with the "before" clipped to the left of a draggable handle.
 * The handle is a proper ARIA slider: focusable, keyboard driven and announced as a percentage.
 */
export const CompareSlider = ({
  before,
  after,
  alt,
  sizes,
  hint,
  eager,
  className
}: CompareSliderProps) => {
  const {
    containerRef,
    handleRef,
    clipPath,
    handleX,
    beforeLabelOpacity,
    afterLabelOpacity,
    initialValue,
    initialValueText,
    containerProps,
    onKeyDown
  } = useCompareSlider({ hint });

  const loading = eager ? 'eager' : 'lazy';

  return (
    <div
      ref={containerRef}
      {...containerProps}
      className={cn(
        'group/compare relative aspect-[3/2] cursor-ew-resize touch-pan-y overflow-hidden rounded-card bg-surface select-none',
        className
      )}>
      <Image
        src={after}
        alt={`${alt} after detailing`}
        fill
        sizes={sizes}
        placeholder="blur"
        loading={loading}
        draggable={false}
        className="object-cover"
      />
      <motion.div className="absolute inset-0" style={{ clipPath }}>
        <Image
          src={before}
          alt={`${alt} before detailing`}
          fill
          sizes={sizes}
          placeholder="blur"
          loading={loading}
          draggable={false}
          className="object-cover"
        />
      </motion.div>

      {/* A soft vignette keeps the labels and handle readable on bright photos */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_55%,rgb(0_0_0/0.35))]" />

      <motion.span className={cn(LABEL, 'left-4')} style={{ opacity: beforeLabelOpacity }}>
        Before
      </motion.span>
      <motion.span className={cn(LABEL, 'right-4')} style={{ opacity: afterLabelOpacity }}>
        After
      </motion.span>

      <motion.div className="pointer-events-none absolute inset-0" style={{ x: handleX }}>
        <div className="absolute inset-y-0 left-0 w-0.5 -translate-x-1/2 bg-white shadow-[0_0_18px_2px_var(--color-brand-glow)]" />
        <div
          ref={handleRef}
          role="slider"
          tabIndex={0}
          aria-label={`Compare ${alt} before and after detailing`}
          aria-orientation="horizontal"
          aria-valuemin={0}
          aria-valuemax={100}
          aria-valuenow={initialValue}
          aria-valuetext={initialValueText}
          onKeyDown={onKeyDown}
          className="pointer-events-auto absolute top-1/2 left-0 grid size-12 -translate-1/2 cursor-grab place-items-center rounded-full border border-white/70 bg-black/60 text-white shadow-[0_0_0_4px_rgb(160_0_245/0.35),0_8px_30px_rgb(0_0_0/0.5)] focus-ring backdrop-blur-md transition-transform duration-200 ease-snap group-active/compare:scale-90 active:cursor-grabbing">
          <Icon name="chevrons" className="size-5" />
        </div>
      </motion.div>
    </div>
  );
};
