import Image from 'next/image';
import Link from 'next/link';
import { Breadcrumbs, buttonVariants, Icon, Reveal } from '~/components/ui';
import { BOOK_LABEL, ROUTES } from '~/constants';
import { Service, SITE } from '~/content';
import { Crumb } from '~/lib/seo';
import { formatPrice, isBookable } from '~/lib/services';
import { ComingSoonBadge } from '../ComingSoonBadge';

interface ServiceHeroProps {
  service: Service;
  crumbs: Crumb[];
}

/*
 * The top of a service page: breadcrumbs, the service's name as the page's h1, its opening
 * paragraphs, the price and time, and the ways to book, beside its photo. A service that's coming
 * soon shows its badge and asks to hear when it launches instead of taking bookings.
 */
export const ServiceHero = ({ service, crumbs }: ServiceHeroProps) => {
  const bookable = isBookable(service);
  // Coming soon can't be booked: the button opens an email asking to hear when it launches
  const bookHref = bookable
    ? `${ROUTES.contact}?service=${service.slug}`
    : `mailto:${SITE.email}?subject=${encodeURIComponent(`Let me know when ${service.name} launches`)}`;
  const BookAction = bookable ? Link : 'a';

  return (
    <header className="relative isolate overflow-hidden pt-32 pb-16 md:pt-40 md:pb-24">
      <div
        aria-hidden
        className="absolute -top-48 left-1/4 -z-10 size-[44rem] rounded-full bg-[radial-gradient(circle,rgb(160_0_245/0.22),transparent_65%)]"
      />
      <div className="page-container">
        <Breadcrumbs crumbs={crumbs} />
        <div className="mt-8 grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-16">
          <Reveal>
            <div className="flex flex-wrap items-center gap-3">
              <span className="grid size-11 place-items-center rounded-full border border-line-strong text-brand-soft">
                <Icon name={service.icon} className="size-5" />
              </span>
              {bookable ? (
                <p className="eyebrow">{service.plan ? 'Plan' : 'Service'}</p>
              ) : (
                <ComingSoonBadge />
              )}
            </div>
            <h1 className="mt-6 font-wide text-[clamp(2.25rem,6vw,4.25rem)] leading-[0.98] text-balance">
              {service.name}
            </h1>
            <div className="mt-6 max-w-2xl space-y-4 text-base leading-relaxed text-pretty text-muted md:text-lg">
              {service.intro.map(paragraph => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4">
              {bookable && service.priceFrom !== undefined && (
                <div>
                  <dt className="text-xs tracking-wider text-subtle uppercase">From</dt>
                  <dd className="mt-1 font-display text-3xl font-semibold [font-stretch:112%]">
                    {formatPrice(service.priceFrom)}
                    {service.plan && <span className="text-base text-muted"> a visit</span>}
                  </dd>
                </div>
              )}
              <div>
                <dt className="text-xs tracking-wider text-subtle uppercase">Takes</dt>
                <dd className="mt-1 flex items-center gap-2 font-display text-xl font-semibold [font-stretch:112%] md:mt-2.5">
                  <Icon name="clock" className="size-5 text-brand-soft" />
                  {service.duration}
                </dd>
              </div>
            </dl>

            <div className="mt-9 flex flex-wrap gap-3">
              <BookAction href={bookHref} className={buttonVariants({ size: 'lg' })}>
                {bookable ? BOOK_LABEL : 'Tell me when it launches'}
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-1"
                />
              </BookAction>
              <a
                href={SITE.phoneHref}
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
                <Icon name="phone" className="size-4" />
                Call {SITE.phone}
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="relative aspect-[4/3] overflow-hidden rounded-card border border-line shadow-[0_30px_80px_-30px_var(--color-brand-glow)]">
              <Image
                src={service.image}
                alt={service.imageAlt}
                fill
                preload
                placeholder="blur"
                quality={75}
                sizes="(min-width: 1280px) 540px, (min-width: 1024px) 42vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg/50 to-transparent" />
            </div>
          </Reveal>
        </div>
      </div>
    </header>
  );
};
