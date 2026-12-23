import { FaqLayout } from '~/components/ui';
import { Service } from '~/content';

/* The service's own questions */
export const ServiceFaqs = ({ service }: { service: Service }) => (
  <FaqLayout
    title={
      <>
        About the <span className="text-brand">{service.name}</span>
      </>
    }
    faqs={service.faqs}
  />
);
