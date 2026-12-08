import Link from 'next/link';
import { Icon } from '~/components/ui';
import { ROUTES } from '~/constants';
import { SITE } from '~/content';
import { AreaPageWithDistance } from '~/lib/area';

interface AreaCardProps {
  area: AreaPageWithDistance;
  headingLevel?: 'h2' | 'h3';
}

/* How far a town is from our base, in words */
const distanceLabel = (area: AreaPageWithDistance) =>
  area.direction ? `${area.miles} miles ${area.direction} of ${SITE.area.locality}` : 'Our base';

/* A town with its own page: name, postcode, distance from base, and its opening line */
export const AreaCard = ({ area, headingLevel: Heading = 'h3' }: AreaCardProps) => (
  <article className="group relative flex h-full flex-col panel p-6 transition-[border-color,box-shadow] duration-300 ease-snap hover:border-brand/50 hover:shadow-[0_20px_60px_-25px_var(--color-brand-glow)] has-[a:focus-visible]:border-brand-soft">
    <p className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs tracking-wider text-subtle uppercase">
      <span className="text-brand-soft">{area.postcode}</span>
      <span>{distanceLabel(area)}</span>
    </p>
    <Heading className="mt-3 font-display text-2xl font-semibold [font-stretch:112%]">
      <Link
        href={ROUTES.area(area.slug)}
        className="rounded-sm outline-none after:absolute after:inset-0 after:content-['']">
        {area.town}
      </Link>
    </Heading>
    <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{area.intro}</p>
    <span className="mt-auto inline-flex items-center gap-2 pt-6 text-sm font-medium text-brand-soft">
      Detailing in {area.town}
      <Icon
        name="arrowRight"
        className="size-4 transition-transform duration-200 group-hover:translate-x-1"
      />
    </span>
  </article>
);
