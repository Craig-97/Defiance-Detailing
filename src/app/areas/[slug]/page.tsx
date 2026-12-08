import { Suspense } from 'react';
import { AreaDetail, AreaDetailSkeleton } from '~/components/areas';
import { BookingCta } from '~/components/home';
import { ROUTES } from '~/constants';
import { getAreaPage, getAreaPages } from '~/lib/area';
import { buildMetadata } from '~/lib/seo';

export const generateStaticParams = () => getAreaPages().map(area => ({ slug: area.slug }));

export const generateMetadata = async ({ params }: PageProps<'/areas/[slug]'>) => {
  const area = getAreaPage((await params).slug);
  if (!area) return {};
  return buildMetadata({
    title: `Car Valeting & Detailing in ${area.town} (${area.postcode})`,
    description: area.metaDescription,
    path: ROUTES.area(area.slug)
  });
};

/* A town page. The town is read inside Suspense so navigation between towns stays instant. */
const AreaPage = ({ params }: PageProps<'/areas/[slug]'>) => (
  <>
    <Suspense fallback={<AreaDetailSkeleton />}>
      <AreaDetail params={params} />
    </Suspense>
    <BookingCta />
  </>
);

export default AreaPage;
