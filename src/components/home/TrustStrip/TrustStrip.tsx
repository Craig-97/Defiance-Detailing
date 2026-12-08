import { Icon } from '~/components/ui';
import { TRUST_POINTS } from '~/content';
import { cn } from '~/lib/cn';

const Points = ({ copy }: { copy?: boolean }) => (
  <ul
    aria-hidden={copy || undefined}
    className={cn(
      'flex shrink-0 items-center gap-10 pr-10 motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-4 motion-reduce:pr-0',
      copy && 'motion-reduce:hidden'
    )}>
    {TRUST_POINTS.map(point => (
      <li
        key={point}
        className="flex items-center gap-3 font-display text-sm font-semibold tracking-[0.14em] whitespace-nowrap text-silver uppercase [font-stretch:112%]">
        <Icon name="sparkle" className="size-4 text-brand-soft" />
        {point}
      </li>
    ))}
  </ul>
);

/*
 * The promises, scrolling sideways in a loop under the hero (two copies of the list, so the
 * seam never shows). The band is tilted and the text runs along it. It pauses under the pointer;
 * with reduced motion it's a still, wrapped list.
 */
export const TrustStrip = () => (
  <section aria-label="Our promises" className="overflow-x-clip py-3">
    <div className="-rotate-1 border-y border-line bg-surface/80 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)] py-5 motion-reduce:[mask-image:none]">
      <div className="overflow-hidden">
        <div className="flex w-max marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:px-5">
          <Points />
          <Points copy />
        </div>
      </div>
    </div>
  </section>
);
