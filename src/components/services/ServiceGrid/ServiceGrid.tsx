import { ReactNode } from 'react';
import { Reveal } from '~/components/ui';
import { getServiceGroups } from '~/lib/services';
import { PlanFeature } from '../PlanFeature';
import { CARD_SIZES, ServiceCard } from '../ServiceCard';

interface ServiceGridProps {
  /* The cards' heading level: h3 under a section heading, h2 straight under the page's h1 */
  headingLevel?: 'h2' | 'h3';
  /* A last full-width cell, such as a nudge to call */
  children?: ReactNode;
}

/*
 * Every visible single-visit service as a card (the bookable ones first, then those coming soon),
 * then any plan shown wide beneath them, as what to book after.
 */
export const ServiceGrid = ({ headingLevel = 'h3', children }: ServiceGridProps) => {
  const { plans, visits } = getServiceGroups();

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
      {visits.map((service, index) => (
        <li key={service.slug}>
          <Reveal delay={(index % 3) * 0.08} className="h-full">
            <ServiceCard service={service} headingLevel={headingLevel} sizes={CARD_SIZES} />
          </Reveal>
        </li>
      ))}
      {plans.map(plan => (
        <li key={plan.slug} className="sm:col-span-2 lg:col-span-3">
          <Reveal className="h-full">
            <PlanFeature plan={plan} headingLevel={headingLevel} />
          </Reveal>
        </li>
      ))}
      {children && <li className="sm:col-span-2 lg:col-span-3">{children}</li>}
    </ul>
  );
};
