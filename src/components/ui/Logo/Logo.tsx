import { cn } from '~/lib/cn';
import { Emblem } from '../Emblem';

interface LogoProps {
  className?: string;
  /* Hide the wordmark below the sm breakpoint (the header on small phones) */
  compact?: boolean;
}

/* Emblem plus the DEFIANCE / DETAILING wordmark, set in real text so it stays crisp and readable */
export const Logo = ({ className, compact }: LogoProps) => (
  <span className={cn('inline-flex items-center gap-2.5', className)}>
    <Emblem className="w-11 shrink-0" glint={false} />
    <span className={cn('flex flex-col leading-none', compact && 'max-xs:sr-only')}>
      <span className="text-chrome font-wide text-[1.05rem] tracking-tight">Defiance</span>
      {/* Spaced to end flush with DEFIANCE; the negative margin cancels the space CSS adds after
          the last letter. Re-measure both words if either font size changes. */}
      <span className="mt-1 -mr-[0.38em] font-display text-[0.62rem] font-semibold tracking-[0.38em] text-brand-soft uppercase [font-stretch:125%]">
        Detailing
      </span>
    </span>
  </span>
);
