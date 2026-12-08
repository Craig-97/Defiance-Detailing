import { notFound } from 'next/navigation';
import { JsonLd } from '~/components/ui';
import { ROUTES } from '~/constants';
import { breadcrumbJsonLd, faqJsonLd, serviceJsonLd } from '~/lib/seo';
import { getVisibleService } from '~/lib/services';
import { PlanSchedule } from '../PlanSchedule';
import { RelatedServices } from '../RelatedServices';
import { ServiceFaqs } from '../ServiceFaqs';
import { ServiceHero } from '../ServiceHero';
import { ServiceIncludes } from '../ServiceIncludes';

/*
 * Everything on a service page that depends on which service it is. It reads the URL's slug
 * itself, so the page can wrap it in Suspense and keep the rest of the route in the shared,
 * instant navigation shell. Hidden and unknown slugs are a 404.
 */
export const ServiceDetail = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const service = getVisibleService((await params).slug);
  if (!service) notFound();

  const crumbs = [
    { name: 'Home', path: ROUTES.home },
    { name: 'Services', path: ROUTES.services },
    { name: service.name, path: ROUTES.service(service.slug) }
  ];
  const structuredData = [
    serviceJsonLd(service),
    breadcrumbJsonLd(crumbs),
    ...(service.faqs.length > 0 ? [faqJsonLd(service.faqs)] : [])
  ];

  return (
    <>
      <JsonLd data={structuredData} />
      <ServiceHero service={service} crumbs={crumbs} />
      <ServiceIncludes service={service} />
      {service.plan && <PlanSchedule plan={service} />}
      {service.faqs.length > 0 && <ServiceFaqs service={service} />}
      <RelatedServices current={service} />
    </>
  );
};
