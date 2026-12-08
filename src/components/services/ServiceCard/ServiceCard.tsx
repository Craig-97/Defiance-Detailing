import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '~/components/ui';
import { ROUTES } from '~/constants';
import { Service } from '~/content';
import { cn } from '~/lib/cn';
import { isBookable } from '~/lib/services';
import { CardPrice } from '../CardPrice';
import { ComingSoonBadge } from '../ComingSoonBadge';

interface ServiceCardProps {
  service: Service;
  /* The card title's heading level: h3 under a section heading, h2 on the services page */
  headingLevel?: 'h2' | 'h3';
  /* The `sizes` hint for the photo, matching the card's width in its grid */
  sizes: string;
}

/*
 * One service: photo, name, summary and its starting price, or a "Coming soon" badge when it
 * can't be booked yet. The whole card is one link (the title's, stretched over it). On hover
 * the photo pushes in and the border lights up.
 */
export const ServiceCard = ({ service, headingLevel: Heading = 'h3', sizes }: ServiceCardProps) => {
  const bookable = isBookable(service);

  return (
    <article className="group relative flex h-full flex-col overflow-hidden panel transition-[border-color,box-shadow] duration-300 ease-snap hover:border-brand/50 hover:shadow-[0_20px_60px_-25px_var(--color-brand-glow)] has-[a:focus-visible]:border-brand-soft">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={service.image}
          alt={service.imageAlt}
          fill
          sizes={sizes}
          placeholder="blur"
          quality={75}
          className={cn(
            'object-cover transition-[transform,filter] duration-700 ease-snap group-hover:scale-105',
            !bookable && 'grayscale-[0.7] group-hover:grayscale-0'
          )}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-bg/90 via-bg/10 to-transparent" />
        <span className="absolute bottom-4 left-4 grid size-11 place-items-center rounded-full border border-white/15 bg-black/50 text-brand-soft backdrop-blur-md">
          <Icon name={service.icon} className="size-5" />
        </span>
        {!bookable && <ComingSoonBadge className="absolute top-4 right-4 backdrop-blur-md" />}
      </div>

      <div className="flex flex-1 flex-col p-6">
        <Heading className="font-display text-xl font-semibold [font-stretch:112%]">
          <Link
            href={ROUTES.service(service.slug)}
            className="rounded-sm outline-none after:absolute after:inset-0 after:content-['']">
            {service.name}
          </Link>
        </Heading>
        <p className="mt-3 text-sm leading-relaxed text-pretty text-muted">{service.summary}</p>

        <div className="mt-auto flex items-end justify-between gap-4 pt-6">
          <CardPrice service={service} />
          <span
            aria-hidden
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-text transition-[background-color,border-color,transform] duration-300 ease-snap group-hover:translate-x-1 group-hover:border-brand group-hover:bg-brand">
            <Icon name="arrowRight" className="size-4" />
          </span>
        </div>
      </div>
    </article>
  );
};
