import { FaqList, Reveal, SectionHeading } from '~/components/ui';
import { Service } from '~/content';

/* The service's own questions. The page adds the matching FAQPage structured data. */
export const ServiceFaqs = ({ service }: { service: Service }) => (
  <section aria-labelledby="faq-title" className="page-container py-20 md:py-28">
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading
          id="faq-title"
          eyebrow="Questions"
          title={
            <>
              About the <span className="text-brand">{service.name}</span>
            </>
          }
        />
      </Reveal>
      <Reveal delay={0.1}>
        <FaqList faqs={service.faqs} />
      </Reveal>
    </div>
  </section>
);
