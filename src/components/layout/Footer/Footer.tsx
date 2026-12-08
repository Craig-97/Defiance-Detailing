import Link from 'next/link';
import { Emblem, Icon, IconName, Logo } from '~/components/ui';
import { NAV_LINKS, ROUTES } from '~/constants';
import { SITE } from '~/content';
import { getVisibleServices } from '~/lib/services';

const SOCIAL_ICONS: Record<keyof typeof SITE.socials, IconName> = {
  instagram: 'instagram',
  facebook: 'facebook',
  tiktok: 'tiktok'
};

const formatHours = (slot: (typeof SITE.hours)[number]) => {
  const days = slot.days.length > 1 ? `${slot.days[0]} to ${slot.days.at(-1)}` : slot.days[0];
  return `${days}: ${slot.opens} to ${slot.closes}`;
};

/* Name, contact details and area (the same facts as the structured data), plus every page */
export const Footer = () => {
  const socials = (Object.keys(SITE.socials) as (keyof typeof SITE.socials)[]).filter(
    key => SITE.socials[key]
  );

  return (
    <footer className="relative mt-24 overflow-hidden border-t border-line bg-surface/60">
      <Emblem
        className="pointer-events-none absolute -right-24 -bottom-32 w-[34rem] opacity-[0.04]"
        glint={false}
      />
      <div className="relative page-container grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
        <div>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
            Mobile car detailing and valeting across {SITE.area.locality} and {SITE.area.region}.{' '}
            {SITE.tagline}.
          </p>
          {socials.length > 0 && (
            <ul className="mt-6 flex gap-2">
              {socials.map(key => (
                <li key={key}>
                  <a
                    href={SITE.socials[key]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="grid size-10 place-items-center rounded-full border border-line text-muted focus-ring transition-colors hover:border-brand hover:text-text">
                    <Icon
                      name={SOCIAL_ICONS[key]}
                      label={`${SITE.name} on ${key}`}
                      className="size-4"
                    />
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>

        <nav aria-label="Services">
          <h2 className="eyebrow">Services</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {getVisibleServices().map(service => (
              <li key={service.slug}>
                <Link
                  href={ROUTES.service(service.slug)}
                  className="rounded-sm text-muted focus-ring transition-colors hover:text-text">
                  {service.name}
                  {service.status === 'coming-soon' && (
                    <span className="ml-2 text-xs text-subtle">Coming soon</span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Footer">
          <h2 className="eyebrow">Explore</h2>
          <ul className="mt-5 space-y-3 text-sm">
            {NAV_LINKS.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="rounded-sm text-muted focus-ring transition-colors hover:text-text">
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href={ROUTES.areas}
                className="rounded-sm text-muted focus-ring transition-colors hover:text-text">
                Areas we cover
              </Link>
            </li>
            <li>
              <Link
                href={ROUTES.privacy}
                className="rounded-sm text-muted focus-ring transition-colors hover:text-text">
                Privacy
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h2 className="eyebrow">Get in touch</h2>
          <ul className="mt-5 space-y-4 text-sm text-muted">
            <li>
              <a
                href={SITE.phoneHref}
                className="flex items-center gap-3 rounded-sm focus-ring hover:text-text">
                <Icon name="phone" className="size-4 text-brand-soft" />
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${SITE.email}`}
                className="flex items-center gap-3 rounded-sm break-all focus-ring hover:text-text">
                <Icon name="mail" className="size-4 text-brand-soft" />
                {SITE.email}
              </a>
            </li>
            <li className="flex items-start gap-3">
              <Icon name="pin" className="mt-0.5 size-4 text-brand-soft" />
              Mobile across {SITE.area.locality} &amp; {SITE.area.region}
            </li>
            <li className="flex items-start gap-3">
              <Icon name="clock" className="mt-0.5 size-4 text-brand-soft" />
              <span>
                {SITE.hours.map(slot => (
                  <span key={slot.days[0]} className="block">
                    {formatHours(slot)}
                  </span>
                ))}
              </span>
            </li>
          </ul>
        </div>
      </div>
      <div className="relative page-container flex flex-col gap-2 border-t border-line py-6 text-xs text-subtle sm:flex-row sm:justify-between">
        <p>
          © {SITE.name}. {SITE.tagline}.
        </p>
        <p>
          Proudly serving {SITE.area.region}, {SITE.area.countryName}.
        </p>
      </div>
    </footer>
  );
};
