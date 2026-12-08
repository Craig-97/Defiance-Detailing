import { FaqList, Icon, Reveal, SectionHeading } from '~/components/ui';
import { FAQS, SITE } from '~/content';

/* The general questions. The page adds the matching FAQPage structured data. */
export const FaqSection = () => (
  <section id="faq" aria-labelledby="faq-title" className="page-container py-24 md:py-32">
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading
          id="faq-title"
          eyebrow="Questions"
          title={
            <>
              Good to <span className="text-brand">know</span>
            </>
          }
          intro="Anything else, just ask. We're happy to talk it through before you book."
        />
        <ul className="mt-8 space-y-3 text-sm">
          <li>
            <a
              href={SITE.phoneHref}
              className="inline-flex items-center gap-3 rounded-sm text-muted focus-ring transition-colors hover:text-text">
              <Icon name="phone" className="size-4 text-brand-soft" />
              {SITE.phone}
            </a>
          </li>
          <li>
            <a
              href={`mailto:${SITE.email}`}
              className="inline-flex items-center gap-3 rounded-sm break-all text-muted focus-ring transition-colors hover:text-text">
              <Icon name="mail" className="size-4 text-brand-soft" />
              {SITE.email}
            </a>
          </li>
        </ul>
      </Reveal>
      <Reveal delay={0.1}>
        <FaqList faqs={FAQS} />
      </Reveal>
    </div>
  </section>
);
