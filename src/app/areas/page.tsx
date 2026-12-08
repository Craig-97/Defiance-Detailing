import { AreaCard, AreaExplorer, TravelPolicy } from '~/components/areas';
import { BookingCta } from '~/components/home';
import { PageHeader } from '~/components/layout';
import { JsonLd, Reveal, SectionHeading } from '~/components/ui';
import { ROUTES } from '~/constants';
import { SITE, TOWN_POSITIONS } from '~/content';
import { getAreaPages, getTownPoints } from '~/lib/area';
import { breadcrumbJsonLd, buildMetadata } from '~/lib/seo';

const CRUMBS = [
  { name: 'Home', path: ROUTES.home },
  { name: 'Areas', path: ROUTES.areas }
];

export const metadata = buildMetadata({
  title: `Areas We Cover: Mobile Valeting Across ${SITE.area.region}`,
  description: `Mobile car valeting and detailing across ${SITE.area.region}: ${SITE.area.locality}, Bathgate, Linlithgow, Broxburn, East Calder, Whitburn and more. No travel charge in ${SITE.area.region}.`,
  path: ROUTES.areas
});

const AreasPage = () => {
  const areas = getAreaPages();
  const links = Object.fromEntries(areas.map(area => [area.town, ROUTES.area(area.slug)]));
  const towns = getTownPoints({
    centre: { name: SITE.area.locality, ...SITE.area.geo },
    towns: TOWN_POSITIONS
  });

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(CRUMBS)} />
      <PageHeader
        crumbs={CRUMBS}
        eyebrow="Service area"
        title={
          <>
            Areas <span className="text-brand">we cover</span>
          </>
        }
        intro={`Based in ${SITE.area.locality}, we come to you across ${SITE.area.region}, with no travel charge anywhere in it. Pick your town for what's worth knowing locally.`}
      />

      <section aria-labelledby="towns-title" className="page-container pb-20 md:pb-28">
        <h2 id="towns-title" className="sr-only">
          Towns with their own page
        </h2>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {areas.map((area, index) => (
            <li key={area.slug}>
              <Reveal delay={(index % 3) * 0.08} className="h-full">
                <AreaCard area={area} />
              </Reveal>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="map-title" className="relative overflow-hidden py-20 md:py-28">
        <Reveal className="page-container">
          <AreaExplorer
            centreName={SITE.area.locality}
            towns={towns}
            links={links}
            header={
              <SectionHeading
                id="map-title"
                eyebrow="On the map"
                title={
                  <>
                    Every town <span className="text-brand">we visit</span>
                  </>
                }
                intro={`All within ${SITE.area.radiusMiles} miles of ${SITE.area.locality}. Not listed? If you're in ${SITE.area.region}, we'll still come to you.`}
              />
            }
          />
        </Reveal>
      </section>

      <section aria-labelledby="travel-title" className="page-container py-20 md:py-28">
        <Reveal>
          <TravelPolicy titleId="travel-title" />
        </Reveal>
      </section>

      <BookingCta />
    </>
  );
};

export default AreasPage;
