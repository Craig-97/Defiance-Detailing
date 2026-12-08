import Link from 'next/link';
import { AreaExplorer } from '~/components/areas';
import { buttonVariants, Icon, Reveal, SectionHeading } from '~/components/ui';
import { ROUTES } from '~/constants';
import { SITE, TOWN_POSITIONS } from '~/content';
import { getAreaPages, getTownPoints } from '~/lib/area';

/* Where we travel: the towns, to scale on a map around Livingston, and the radius, plus drop-off */
export const ServiceArea = () => {
  const towns = getTownPoints({
    centre: { name: SITE.area.locality, ...SITE.area.geo },
    towns: TOWN_POSITIONS
  });

  return (
    <section
      id="area"
      aria-labelledby="area-title"
      className="relative overflow-hidden py-24 md:py-32">
      <Reveal className="page-container">
        <AreaExplorer
          centreName={SITE.area.locality}
          towns={towns}
          links={Object.fromEntries(
            getAreaPages().map(area => [area.town, ROUTES.area(area.slug)])
          )}
          header={
            <SectionHeading
              id="area-title"
              eyebrow="Service area"
              title={
                <>
                  Across <span className="text-brand">{SITE.area.region}</span>
                </>
              }
              intro={`Based in ${SITE.area.locality}, we travel up to ${SITE.area.radiusMiles} miles to you. A little further out? Ask: we can often still help.`}
            />
          }
          footer={
            <>
              <p className="mt-8 flex max-w-md gap-3 text-sm leading-relaxed text-pretty text-muted">
                <Icon name="car" className="mt-0.5 size-5 shrink-0 text-brand-soft" />
                {SITE.dropOff}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <Link href={ROUTES.areas} className={buttonVariants({ variant: 'secondary' })}>
                  <Icon name="pin" className="size-4" />
                  Areas we cover
                </Link>
                <Link href={ROUTES.contact} className={buttonVariants({ variant: 'ghost' })}>
                  Ask about your area
                </Link>
              </div>
            </>
          }
        />
      </Reveal>
    </section>
  );
};
