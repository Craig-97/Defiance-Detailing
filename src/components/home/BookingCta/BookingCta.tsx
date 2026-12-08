import Link from 'next/link';
import { buttonVariants, Emblem, Icon, Reveal } from '~/components/ui';
import { BOOK_LABEL, ROUTES } from '~/constants';
import { SITE } from '~/content';
import { formatPrice, getLowestPrice } from '~/lib/services';

/* The closing call to action: book online or call, with the emblem glowing behind */
export const BookingCta = () => {
  const lowestPrice = getLowestPrice();

  return (
    <section aria-labelledby="book-title" className="page-container pt-8 pb-8 md:pb-16">
      <Reveal>
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-brand/30 bg-gradient-to-br from-brand-deep/40 via-surface to-surface px-6 py-14 sm:px-10 md:px-16 md:py-20">
          <div
            aria-hidden
            className="absolute -top-40 -right-40 -z-10 size-[36rem] glow-breathe rounded-full bg-[radial-gradient(circle,rgb(160_0_245/0.35),transparent_65%)]"
          />
          <div
            aria-hidden
            className="absolute -bottom-10 -left-20 -z-10 h-10 w-[40rem] -rotate-[38deg] bg-gradient-to-r from-brand/0 via-brand/60 to-brand/0"
          />
          <Emblem
            className="pointer-events-none absolute top-1/2 -right-16 -z-10 w-[26rem] -translate-y-1/2 opacity-15 max-md:hidden"
            glint={false}
          />

          <div className="max-w-2xl">
            <p className="eyebrow">Bookings</p>
            <h2
              id="book-title"
              className="mt-4 font-wide text-[clamp(2rem,6vw,4rem)] leading-[0.95] text-balance">
              <span className="text-chrome">Ready to</span>{' '}
              <span className="text-brand-soft">defy the ordinary?</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted">
              Tell us about the car and when suits you. We&apos;ll confirm a fixed price and a slot
              {lowestPrice !== undefined && <>, with details from {formatPrice(lowestPrice)}</>}.
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link href={ROUTES.contact} className={buttonVariants({ size: 'lg' })}>
                {BOOK_LABEL}
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-1"
                />
              </Link>
              <a
                href={SITE.phoneHref}
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
                <Icon name="phone" className="size-4" />
                Call {SITE.phone}
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
