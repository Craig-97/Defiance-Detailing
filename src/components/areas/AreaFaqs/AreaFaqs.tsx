import { FaqList, Reveal, SectionHeading } from '~/components/ui';
import { Faq } from '~/content';

interface AreaFaqsProps {
  town: string;
  faqs: Faq[];
}

/* A town's questions. The page adds the matching FAQPage structured data. */
export const AreaFaqs = ({ town, faqs }: AreaFaqsProps) => (
  <section aria-labelledby="faq-title" className="page-container py-20 md:py-28">
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading
          id="faq-title"
          eyebrow="Questions"
          title={
            <>
              Detailing in <span className="text-brand">{town}</span>
            </>
          }
        />
      </Reveal>
      <Reveal delay={0.1}>
        <FaqList faqs={faqs} />
      </Reveal>
    </div>
  </section>
);
