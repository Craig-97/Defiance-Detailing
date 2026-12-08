import Link from 'next/link';
import { notFound } from 'next/navigation';
import { PageHeader } from '~/components/layout';
import { ServiceGrid } from '~/components/services';
import { JsonLd, Reveal, SectionHeading } from '~/components/ui';
import { ROUTES } from '~/constants';
import { areaFaqs, SITE } from '~/content';
import { getAreaPage, getNearbyAreas, getTownsWithoutPages } from '~/lib/area';
import { areaServiceJsonLd, breadcrumbJsonLd, faqJsonLd } from '~/lib/seo';
import { AreaCard } from '../AreaCard';
import { AreaFacts } from '../AreaFacts';
import { AreaFaqs } from '../AreaFaqs';

/*
 * Everything on a town page that depends on which town it is. It reads the URL's slug itself, so
 * the page can wrap it in Suspense and keep the rest of the route in the shared, instant
 * navigation shell. Unknown slugs are a 404.
 */
export const AreaDetail = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const area = getAreaPage((await params).slug);
  if (!area) notFound();

  const crumbs = [
    { name: 'Home', path: ROUTES.home },
    { name: 'Areas', path: ROUTES.areas },
    { name: area.town, path: ROUTES.area(area.slug) }
  ];
  const faqs = areaFaqs(area);
  const nearby = getNearbyAreas(area);

  return (
    <>
      <JsonLd data={[areaServiceJsonLd(area), breadcrumbJsonLd(crumbs), faqJsonLd(faqs)]} />
      <PageHeader
        crumbs={crumbs}
        eyebrow={`${area.postcode} · ${SITE.area.region}`}
        title={
          <>
            Car valeting and detailing in <span className="text-brand">{area.town}</span>
          </>
        }
        intro={area.intro}
      />

      <section aria-labelledby="local-title" className="page-container pb-20 md:pb-28">
        <div className="grid gap-10 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
          <Reveal>
            <h2
              id="local-title"
              className="font-display text-2xl font-semibold [font-stretch:112%] md:text-3xl">
              Good to know in {area.town}
            </h2>
            <div className="mt-6 max-w-2xl space-y-4 leading-relaxed text-pretty text-muted">
              {area.notes.map(note => (
                <p key={note}>{note}</p>
              ))}
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <AreaFacts area={area} />
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="services-title" className="page-container py-20 md:py-28">
        <Reveal>
          <SectionHeading
            id="services-title"
            eyebrow="Services"
            title={
              <>
                What we do in <span className="text-brand">{area.town}</span>
              </>
            }
            intro={`The same fixed prices as everywhere in ${SITE.area.region}, at your door.`}
          />
        </Reveal>
        <div className="mt-12">
          <ServiceGrid />
        </div>
      </section>

      <AreaFaqs town={area.town} faqs={faqs} />

      <section aria-labelledby="nearby-title" className="page-container py-20 md:py-28">
        <Reveal>
          <SectionHeading
            id="nearby-title"
            eyebrow="Nearby"
            title={
              <>
                Also <span className="text-brand">close by</span>
              </>
            }
          />
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-3 lg:gap-6">
          {nearby.map((other, index) => (
            <li key={other.slug}>
              <Reveal delay={index * 0.08} className="h-full">
                <AreaCard area={other} />
              </Reveal>
            </li>
          ))}
        </ul>
        <Reveal className="mt-10">
          <p className="max-w-3xl text-sm leading-relaxed text-pretty text-muted">
            We also cover {getTownsWithoutPages().join(', ')}.{' '}
            <Link
              href={ROUTES.areas}
              className="rounded-sm text-brand-soft underline-offset-4 focus-ring hover:underline">
              See every area we cover
            </Link>
          </p>
        </Reveal>
      </section>
    </>
  );
};
