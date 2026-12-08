import { Reveal, SectionHeading } from '~/components/ui';
import { Service } from '~/content';
import { getVisibleServices } from '~/lib/services';
import { ServiceCard } from '../ServiceCard';

const CARD_SIZES =
  '(min-width: 1280px) 400px, (min-width: 1024px) 31vw, (min-width: 640px) 48vw, 100vw';

/* Up to three other services, the bookable ones first, to carry on browsing */
export const RelatedServices = ({ current }: { current: Service }) => {
  const others = getVisibleServices()
    .filter(service => service.slug !== current.slug && !service.plan)
    .slice(0, 3);
  if (others.length === 0) return null;

  return (
    <section aria-labelledby="related-title" className="page-container py-20 md:py-28">
      <Reveal>
        <SectionHeading
          id="related-title"
          eyebrow="More services"
          title={
            <>
              You might <span className="text-brand">also like</span>
            </>
          }
        />
      </Reveal>
      <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {others.map((service, index) => (
          <li key={service.slug}>
            <Reveal delay={index * 0.08} className="h-full">
              <ServiceCard service={service} sizes={CARD_SIZES} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
};
