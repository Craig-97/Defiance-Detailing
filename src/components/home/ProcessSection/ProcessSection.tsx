import Link from 'next/link';
import { buttonVariants, Icon, Reveal, SectionHeading } from '~/components/ui';
import { BOOK_LABEL, ROUTES } from '~/constants';
import { PROCESS } from '~/content';
import { ProcessTimeline } from '../ProcessTimeline';

/* How a booking works: the heading stays put on wide screens while the timeline scrolls past */
export const ProcessSection = () => (
  <section id="process" aria-labelledby="process-title" className="page-container py-24 md:py-32">
    <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
      <div className="lg:sticky lg:top-32 lg:self-start">
        <Reveal>
          <SectionHeading
            id="process-title"
            eyebrow="How it works"
            title={
              <>
                From enquiry to <span className="text-brand">handover</span>
              </>
            }
            intro="A fixed price and a date that suits you before we start, and a walk-round with you when we finish."
          />
          <Link href={ROUTES.contact} className={buttonVariants({ size: 'lg', className: 'mt-9' })}>
            {BOOK_LABEL}
            <Icon
              name="arrowRight"
              className="size-4 transition-transform duration-200 group-hover/button:translate-x-1"
            />
          </Link>
        </Reveal>
      </div>
      <ProcessTimeline steps={PROCESS} />
    </div>
  </section>
);
