import { FaqLayout } from '~/components/ui';
import { Faq } from '~/content';

interface AreaFaqsProps {
  town: string;
  faqs: Faq[];
}

/* A town's questions */
export const AreaFaqs = ({ town, faqs }: AreaFaqsProps) => (
  <FaqLayout
    title={
      <>
        Detailing in <span className="text-brand">{town}</span>
      </>
    }
    faqs={faqs}
  />
);
