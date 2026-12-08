import { buttonVariants, Icon } from '~/components/ui';
import { SITE } from '~/content';

/* A nudge for anyone unsure which service to book: call and we'll recommend one */
export const AdviceCard = () => (
  <div className="flex h-full flex-col justify-between gap-6 rounded-card border border-dashed border-line-strong p-6 md:flex-row md:items-center md:p-8">
    <div>
      <p className="eyebrow">Not sure?</p>
      <p className="mt-4 font-display text-2xl font-semibold text-balance [font-stretch:112%]">
        Tell us about the car and we&apos;ll recommend the right detail.
      </p>
    </div>
    <a
      href={SITE.phoneHref}
      className={buttonVariants({
        variant: 'secondary',
        className: 'shrink-0 self-start md:self-auto'
      })}>
      <Icon name="phone" className="size-4" />
      Call {SITE.phone}
    </a>
  </div>
);
