import { cn } from '~/lib/cn';

/* Marks a service that isn't bookable yet, worded the same on every page */
export const ComingSoonBadge = ({ className }: { className?: string }) => (
  <span
    className={cn(
      'inline-flex items-center gap-1.5 rounded-full border border-brand/40 bg-brand/15 px-3 py-1 font-display text-[0.65rem] font-semibold tracking-[0.2em] text-brand-soft uppercase [font-stretch:112%]',
      className
    )}>
    <span className="size-1.5 rounded-full bg-brand-soft" aria-hidden />
    Coming soon
  </span>
);
