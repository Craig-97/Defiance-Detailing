import { Suspense } from 'react';
import { BookingCta } from '~/components/home';
import { ServiceDetail, ServiceDetailSkeleton } from '~/components/services';
import { ROUTES } from '~/constants';
import { SITE } from '~/content';
import { buildMetadata } from '~/lib/seo';
import { getVisibleService, getVisibleServices, isBookable } from '~/lib/services';

/* Every visible service is prerendered; hidden and unknown slugs are a 404 */
export const generateStaticParams = () =>
  getVisibleServices().map(service => ({ slug: service.slug }));

export const generateMetadata = async ({ params }: PageProps<'/services/[slug]'>) => {
  const service = getVisibleService((await params).slug);
  if (!service) return {};
  return buildMetadata({
    title: `${service.name} in ${SITE.area.locality}`,
    description: service.metaDescription,
    path: ROUTES.service(service.slug),
    // Coming soon: nothing to book yet, so kept out of search until it launches
    noindex: !isBookable(service)
  });
};

const ServicePage = ({ params }: PageProps<'/services/[slug]'>) => (
  <>
    <Suspense fallback={<ServiceDetailSkeleton />}>
      <ServiceDetail params={params} />
    </Suspense>
    <BookingCta />
  </>
);

export default ServicePage;
