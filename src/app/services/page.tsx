import { BookingCta } from '~/components/home';
import { PageHeader } from '~/components/layout';
import { AdviceCard, ServiceComparison, ServiceGrid } from '~/components/services';
import { Icon, JsonLd, Reveal, SectionHeading } from '~/components/ui';
import { ROUTES } from '~/constants';
import { SITE } from '~/content';
import { breadcrumbJsonLd, buildMetadata } from '~/lib/seo';

const CRUMBS = [
  { name: 'Home', path: ROUTES.home },
  { name: 'Services', path: ROUTES.services }
];

export const metadata = buildMetadata({
  title: `Car Detailing & Valeting Services in ${SITE.area.locality}`,
  description: `Mobile car washes, mini and full valets, interior detailing and a maintenance plan across ${SITE.area.locality} and ${SITE.area.region}. Fixed prices, at your door.`,
  path: ROUTES.services
});

const ServicesPage = () => (
  <>
    <JsonLd data={breadcrumbJsonLd(CRUMBS)} />
    <PageHeader
      crumbs={CRUMBS}
      eyebrow="Services"
      title={
        <>
          Detailing and valeting, <span className="text-brand">at your door</span>
        </>
      }
      intro={`Every service is fully mobile across ${SITE.area.locality} and ${SITE.area.region}. We bring the products and the equipment, and we confirm a fixed price before we start.`}
    />

    <section aria-label="All services" className="page-container pb-20 md:pb-28">
      <ServiceGrid headingLevel="h2">
        <Reveal className="h-full">
          <AdviceCard />
        </Reveal>
      </ServiceGrid>
    </section>

    <section aria-labelledby="compare-title" className="page-container py-20 md:py-28">
      <Reveal>
        <SectionHeading
          id="compare-title"
          eyebrow="Compare"
          title={
            <>
              Which one <span className="text-brand">is right?</span>
            </>
          }
          intro="Every single visit side by side. Once the car is up to standard, the Maintenance Plan keeps it there for less."
        />
      </Reveal>
      <Reveal delay={0.1} className="mt-12">
        <p aria-hidden className="mb-3 flex items-center gap-2 text-xs text-subtle md:hidden">
          <Icon name="chevrons" className="size-4" />
          Swipe to compare
        </p>
        <ServiceComparison />
      </Reveal>
      <Reveal className="mt-8">
        <p className="flex max-w-2xl gap-3 text-sm leading-relaxed text-pretty text-muted">
          <Icon name="car" className="mt-0.5 size-5 shrink-0 text-brand-soft" />
          {SITE.dropOff}
        </p>
      </Reveal>
    </section>

    <BookingCta />
  </>
);

export default ServicesPage;
