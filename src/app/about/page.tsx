import { Principles } from '~/components/about';
import { BookingCta, ProcessSection } from '~/components/home';
import { PageHeader } from '~/components/layout';
import { JsonLd } from '~/components/ui';
import { ROUTES } from '~/constants';
import { ABOUT_INTRO, SITE } from '~/content';
import { breadcrumbJsonLd, buildMetadata } from '~/lib/seo';

const CRUMBS = [
  { name: 'Home', path: ROUTES.home },
  { name: 'About', path: ROUTES.about }
];

export const metadata = buildMetadata({
  title: `About ${SITE.name}`,
  description: `${SITE.name} is an owner-run mobile car detailing business in ${SITE.area.locality}, ${SITE.area.region}: safe methods, fixed prices, done at your door.`,
  path: ROUTES.about
});

const AboutPage = () => (
  <>
    <JsonLd data={breadcrumbJsonLd(CRUMBS)} />
    <PageHeader
      crumbs={CRUMBS}
      eyebrow="About"
      title={
        <>
          <span className="text-chrome">Defy</span> <span className="text-brand">the ordinary</span>
        </>
      }
      intro={
        <>
          {ABOUT_INTRO.map(paragraph => (
            <span key={paragraph} className="mb-4 block last:mb-0">
              {paragraph}
            </span>
          ))}
        </>
      }
    />
    <Principles />
    <ProcessSection />
    <BookingCta />
  </>
);

export default AboutPage;
