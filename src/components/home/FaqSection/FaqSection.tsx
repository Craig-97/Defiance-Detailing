import { FaqLayout, Icon } from '~/components/ui';
import { FAQS, SITE } from '~/content';

/* The general questions, and how to ask another */
export const FaqSection = () => (
  <FaqLayout
    id="faq"
    className="py-24 md:py-32"
    title={
      <>
        Good to <span className="text-brand">know</span>
      </>
    }
    intro="Anything else, just ask. We're happy to talk it through before you book."
    faqs={FAQS}>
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
  </FaqLayout>
);
