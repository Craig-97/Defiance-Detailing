import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '~/components/ui';
import { ROUTES } from '~/constants';
import { Service } from '~/content';
import { CardPrice } from '../CardPrice';

interface PlanFeatureProps {
  plan: Service;
  /* The title's heading level: h3 under a section heading, h2 on the services page */
  headingLevel?: 'h2' | 'h3';
}

const PHOTO_SIZES = '(min-width: 1280px) 500px, (min-width: 1024px) 40vw, 100vw';

/*
 * A recurring plan, shown wide beside the single-visit cards: photo, name, summary and its
 * "How it works" steps. Like a service card, the whole thing is one link (the title's,
 * stretched over it), and it lights up the same way on hover.
 */
export const PlanFeature = ({ plan, headingLevel: Heading = 'h3' }: PlanFeatureProps) => (
  <article className="group relative grid h-full overflow-hidden panel border-brand/30 transition-[border-color,box-shadow] duration-300 ease-snap hover:border-brand/60 hover:shadow-[0_20px_60px_-25px_var(--color-brand-glow)] has-[a:focus-visible]:border-brand-soft lg:grid-cols-[2fr_3fr]">
    <div className="relative aspect-[16/10] overflow-hidden lg:aspect-auto">
      <Image
        src={plan.image}
        alt={plan.imageAlt}
        fill
        sizes={PHOTO_SIZES}
        placeholder="blur"
        quality={75}
        className="object-cover transition-transform duration-700 ease-snap group-hover:scale-105"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-bg/10 lg:to-bg/70" />
      <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-full border border-white/15 bg-black/50 text-brand-soft backdrop-blur-md">
        <Icon name={plan.icon} className="size-5" />
      </span>
    </div>

    <div className="flex flex-col p-6 md:p-8 lg:p-10">
      <p className="eyebrow">Keep it that way</p>
      <Heading className="mt-4 font-display text-2xl font-semibold [font-stretch:112%] md:text-3xl">
        <Link
          href={ROUTES.service(plan.slug)}
          className="rounded-sm outline-none after:absolute after:inset-0 after:content-['']">
          {plan.name}
        </Link>
      </Heading>
      <p className="mt-3 max-w-xl leading-relaxed text-pretty text-muted">{plan.summary}</p>

      {plan.steps && (
        <ol className="mt-8 grid gap-5 sm:grid-cols-3">
          {plan.steps.map((step, index) => (
            <li key={step.title} className="border-t border-line-strong pt-4">
              <span
                aria-hidden
                className="font-display text-sm font-semibold text-brand-soft [font-stretch:112%]">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="mt-2 font-semibold">{step.title}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-pretty text-muted">{step.body}</p>
            </li>
          ))}
        </ol>
      )}

      <div className="mt-auto flex items-end justify-between gap-4 pt-8">
        <CardPrice service={plan} />
        <span
          aria-hidden
          className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-text transition-[background-color,border-color,transform] duration-300 ease-snap group-hover:translate-x-1 group-hover:border-brand group-hover:bg-brand">
          <Icon name="arrowRight" className="size-4" />
        </span>
      </div>
    </div>
  </article>
);
