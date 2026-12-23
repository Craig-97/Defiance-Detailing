import { GalleryGrid } from '~/components/compare';
import { BookingCta } from '~/components/home';
import { PageHeader } from '~/components/layout';
import { JsonLd, Reveal } from '~/components/ui';
import { ROUTES } from '~/constants';
import {
  COMPARE_INTRO,
  GALLERY,
  GALLERY_IS_PLACEHOLDER,
  GALLERY_PLACEHOLDER_NOTE,
  SITE
} from '~/content';
import { breadcrumbJsonLd, buildMetadata } from '~/lib/seo';

const CRUMBS = [
  { name: 'Home', path: ROUTES.home },
  { name: 'Results', path: ROUTES.gallery }
];

export const metadata = buildMetadata({
  title: 'Before and After Car Detailing Results',
  description: `Before and after photos of car valeting and detailing in ${SITE.area.locality} and ${SITE.area.region}. Drag each slider to see the difference.`,
  path: ROUTES.gallery
});

const GalleryPage = () => (
  <>
    <JsonLd data={breadcrumbJsonLd(CRUMBS)} />
    <PageHeader
      crumbs={CRUMBS}
      eyebrow="Results"
      title={
        <>
          Before <span className="text-brand">and after</span>
        </>
      }
      intro={COMPARE_INTRO}
    />
    <section aria-label="Gallery" className="page-container pb-20 md:pb-28">
      <Reveal>
        <GalleryGrid items={GALLERY} />
      </Reveal>
      {GALLERY_IS_PLACEHOLDER && (
        <p className="mt-10 text-sm text-subtle">{GALLERY_PLACEHOLDER_NOTE}</p>
      )}
    </section>
    <BookingCta />
  </>
);

export default GalleryPage;
