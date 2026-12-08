import Link from 'next/link';
import { AdviceCard, ServiceGrid } from '~/components/services';
import { buttonVariants, Icon, Reveal, SectionHeading } from '~/components/ui';
import { ROUTES } from '~/constants';
import { SITE } from '~/content';

/* Every service, as on the services page, then a nudge to call for anyone unsure which to book */
export const ServicesOverview = () => (
  <section id="services" aria-labelledby="services-title" className="page-container py-24 md:py-32">
    <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
      <Reveal>
        <SectionHeading
          id="services-title"
          eyebrow="Services"
          title={
            <>
              Every detail, <span className="text-brand">at your door</span>
            </>
          }
          intro={`Fully mobile across ${SITE.area.locality} and ${SITE.area.region}. We bring the products and the equipment; you get your driveway back with a better car on it.`}
        />
      </Reveal>
      <Reveal delay={0.1} className="shrink-0">
        <Link href={ROUTES.services} className={buttonVariants({ variant: 'secondary' })}>
          All services
          <Icon name="arrowRight" className="size-4" />
        </Link>
      </Reveal>
    </div>

    <div className="mt-14">
      <ServiceGrid>
        <Reveal className="h-full">
          <AdviceCard />
        </Reveal>
      </ServiceGrid>
    </div>
  </section>
);
