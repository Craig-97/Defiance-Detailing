import Image from 'next/image';
import Link from 'next/link';
import { buttonVariants, Icon } from '~/components/ui';
import { BOOK_LABEL, ROUTES } from '~/constants';
import { HERO_IMAGE, SITE } from '~/content';
import { formatPrice, getActiveVisits } from '~/lib/services';
import { HeroDroplets } from '../HeroDroplets';
import { HeroEmblem } from '../HeroEmblem';
import { HeroParallax } from '../HeroParallax';

/*
 * The landing hero. A car mid-wash fills the background, graded dark so the copy reads. The
 * headline says what we do and where; the services are one tap away beneath it. The headline,
 * copy and buttons are server HTML with CSS entrances, so they paint immediately and are what
 * search engines read; the water and the emblem animate on top.
 */
export const Hero = () => {
  // Single visits only: the plan is featured in the services section, and they pair up evenly
  const services = getActiveVisits();

  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-20 lg:pt-24">
      {/* Backdrop: the photo, purple light and the brand's diagonal slashes */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute inset-0 hero-photo-in">
          <Image
            src={HERO_IMAGE}
            alt=""
            fill
            preload
            quality={60}
            sizes="100vw"
            placeholder="blur"
            className="object-cover object-[65%_center] brightness-[0.55] contrast-[1.15] saturate-[0.5] max-lg:object-[22%_center]"
          />
        </div>
        {/* Grade: purple tint, dark behind the copy, fading into the page below */}
        <div className="absolute inset-0 bg-brand-deep/25 mix-blend-color" />
        <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-bg/30 max-lg:bg-gradient-to-b max-lg:from-bg/70 max-lg:via-bg/55 max-lg:to-bg/95" />
        <div className="absolute -top-1/4 right-[-10%] size-[60rem] glow-breathe rounded-full bg-[radial-gradient(circle,rgb(160_0_245/0.22),transparent_62%)]" />
        <div className="absolute -bottom-1/3 -left-1/4 size-[50rem] rounded-full bg-[radial-gradient(circle,rgb(160_0_245/0.12),transparent_65%)]" />
        <div
          className="absolute -top-24 -left-40 h-14 w-[42rem] slash-in bg-gradient-to-r from-brand/0 via-brand to-brand-deep opacity-90 shadow-[0_0_60px_var(--color-brand-glow)]"
          style={{ transform: 'rotate(-38deg)', ['--slash-delay' as string]: '0.1s' }}
        />
        <div
          className="absolute top-8 -left-44 h-3 w-[40rem] slash-in bg-white/10"
          style={{ transform: 'rotate(-38deg)', ['--slash-delay' as string]: '0.25s' }}
        />
        <div
          className="absolute -right-40 -bottom-20 h-14 w-[42rem] slash-in bg-gradient-to-l from-brand/0 via-brand to-brand-deep opacity-80 shadow-[0_0_60px_var(--color-brand-glow)]"
          style={{
            transform: 'rotate(-38deg)',
            ['--slash-delay' as string]: '0.2s',
            ['--slash-from' as string]: '30%'
          }}
        />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-bg" />
      </div>

      <HeroDroplets />

      <HeroParallax
        className="page-container grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-6"
        copy={
          <div className="max-w-2xl entrance max-lg:order-2">
            <p className="entrance-item eyebrow">{SITE.tagline}</p>
            <h1
              id="hero-title"
              className="mt-5 entrance-item font-wide text-[clamp(2.25rem,9.5vw,6rem)] leading-[0.95]">
              <span className="sheen block">Mobile car</span>
              <span className="block bg-gradient-to-r from-brand-soft via-brand to-brand-soft bg-clip-text pr-[0.1em] pb-[0.08em] text-transparent">
                detailing
              </span>
              <span className="mt-4 block font-display text-[clamp(1.15rem,2.6vw,1.75rem)] font-semibold tracking-normal text-silver normal-case not-italic [font-stretch:112%]">
                in {SITE.area.locality} &amp; {SITE.area.region}
              </span>
            </h1>
            <p className="mt-6 max-w-xl entrance-item text-lg leading-relaxed text-pretty text-muted">
              Safe hand washes, mini and full valets and deep interior cleans, brought to your
              driveway and finished to a standard most cars never see.
            </p>
            <ul aria-label="Services" className="mt-7 flex entrance-item flex-wrap gap-2">
              {services.map(service => (
                <li key={service.slug}>
                  <Link
                    href={ROUTES.service(service.slug)}
                    className="flex items-center gap-2 rounded-full border border-line-strong bg-bg/60 px-4 py-2 text-sm focus-ring backdrop-blur-md transition-colors hover:border-brand/60 hover:bg-brand/15">
                    <Icon name={service.icon} className="size-4 text-brand-soft" />
                    {service.name}
                    {service.priceFrom !== undefined && (
                      <span className="text-muted">from {formatPrice(service.priceFrom)}</span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex entrance-item flex-wrap gap-3">
              <Link href={ROUTES.contact} className={buttonVariants({ size: 'lg' })}>
                {BOOK_LABEL}
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-1"
                />
              </Link>
              <Link
                href="#results"
                className={buttonVariants({ variant: 'secondary', size: 'lg' })}>
                See the results
              </Link>
            </div>
            <ul className="mt-8 flex entrance-item flex-wrap gap-x-6 gap-y-3 text-sm text-muted">
              <li className="flex items-center gap-2">
                <Icon name="check" className="size-4 text-brand-soft" />
                We come to you
              </li>
              <li className="flex items-center gap-2">
                <Icon name="check" className="size-4 text-brand-soft" />
                Fixed prices
              </li>
            </ul>
          </div>
        }
        art={
          <div className="mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-none">
            <HeroEmblem />
          </div>
        }
      />

      <a
        href="#services"
        aria-label="Scroll to services"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 rounded-full focus-ring md:block">
        <span className="flex h-11 w-7 justify-center rounded-full border border-white/20 pt-2">
          <span className="block size-1.5 scroll-cue rounded-full bg-brand-soft" />
        </span>
      </a>
    </section>
  );
};
