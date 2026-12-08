import Link from 'next/link';
import { Icon, IconName } from '~/components/ui';
import { ROUTES } from '~/constants';
import { SITE, TRAVEL } from '~/content';

interface Detail {
  icon: IconName;
  label: string;
  value: string;
  href?: string;
  /* Opens another site (WhatsApp) in a new tab */
  external?: boolean;
}

const DETAILS: Detail[] = [
  { icon: 'phone', label: 'Call or text', value: SITE.phone, href: SITE.phoneHref },
  {
    icon: 'chat',
    label: 'WhatsApp',
    value: 'Message us',
    href: SITE.whatsappHref,
    external: true
  },
  { icon: 'mail', label: 'Email', value: SITE.email, href: `mailto:${SITE.email}` },
  {
    icon: 'pin',
    label: 'Where',
    value: `Mobile across ${SITE.area.locality} and ${SITE.area.region}`
  }
];

/* How else to reach us, the hours, and drop-off: beside the booking form */
export const ContactDetails = () => (
  <div className="space-y-8">
    <ul className="space-y-5">
      {DETAILS.map(detail => (
        <li key={detail.label} className="flex gap-4">
          <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-brand-soft">
            <Icon name={detail.icon} className="size-5" />
          </span>
          <div className="min-w-0">
            <p className="text-xs tracking-wider text-subtle uppercase">{detail.label}</p>
            {detail.href ? (
              <a
                href={detail.href}
                {...(detail.external && { target: '_blank', rel: 'noopener noreferrer' })}
                className="mt-1 block rounded-sm break-words focus-ring transition-colors hover:text-brand-soft">
                {detail.value}
              </a>
            ) : (
              <p className="mt-1">{detail.value}</p>
            )}
          </div>
        </li>
      ))}
    </ul>

    <div className="flex gap-4">
      <span className="grid size-11 shrink-0 place-items-center rounded-full border border-line-strong text-brand-soft">
        <Icon name="clock" className="size-5" />
      </span>
      <div>
        <p className="text-xs tracking-wider text-subtle uppercase">Hours</p>
        <ul className="mt-1 space-y-1">
          {SITE.hours.map(slot => (
            <li key={slot.days.join()}>
              {slot.days.length > 1 ? `${slot.days[0]} to ${slot.days.at(-1)}` : slot.days[0]}:{' '}
              {slot.opens} to {slot.closes}
            </li>
          ))}
        </ul>
      </div>
    </div>

    <div className="space-y-4 rounded-card border border-dashed border-line-strong p-5 text-sm leading-relaxed text-pretty text-muted">
      <p className="flex gap-4">
        <Icon name="pin" className="mt-0.5 size-5 shrink-0 text-brand-soft" />
        <span>
          {TRAVEL.policy}{' '}
          <Link
            href={ROUTES.areas}
            className="rounded-sm text-brand-soft underline-offset-4 focus-ring hover:underline">
            Areas we cover
          </Link>
        </span>
      </p>
      <p className="flex gap-4">
        <Icon name="car" className="mt-0.5 size-5 shrink-0 text-brand-soft" />
        {SITE.dropOff}
      </p>
    </div>
  </div>
);
