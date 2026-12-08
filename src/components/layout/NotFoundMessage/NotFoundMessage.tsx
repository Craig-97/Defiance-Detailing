import Link from 'next/link';
import { buttonVariants, Emblem, Icon } from '~/components/ui';
import { BOOK_LABEL, ROUTES } from '~/constants';

/* The 404 page: what happened, and the two places most people want next */
export const NotFoundMessage = () => (
  <section className="relative isolate page-container flex min-h-[80svh] flex-col items-start justify-center pt-32 pb-24">
    <Emblem
      className="pointer-events-none absolute top-1/2 right-0 -z-10 w-[min(36rem,70vw)] -translate-y-1/2 opacity-10"
      glint={false}
    />
    <p className="eyebrow">Error 404</p>
    <h1 className="mt-4 font-wide text-[clamp(2.25rem,7vw,5rem)] leading-[0.95] text-balance">
      <span className="text-chrome">Wrong</span> <span className="text-brand">turn</span>
    </h1>
    <p className="mt-6 max-w-lg text-lg leading-relaxed text-pretty text-muted">
      That page doesn&apos;t exist, or it has moved. Try one of these instead.
    </p>
    <div className="mt-9 flex flex-wrap gap-3">
      <Link href={ROUTES.services} className={buttonVariants({ size: 'lg' })}>
        See our services
        <Icon name="arrowRight" className="size-4" />
      </Link>
      <Link href={ROUTES.contact} className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
        {BOOK_LABEL}
      </Link>
    </div>
  </section>
);
