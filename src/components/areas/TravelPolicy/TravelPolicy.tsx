import { Icon, IconName } from '~/components/ui';
import { TRAVEL, TRAVEL_POINTS } from '~/content';

/* One icon per point in TRAVEL_POINTS, in the same order */
const ICONS: IconName[] = ['pin', 'car', 'calendar', 'sparkle'];

/*
 * What travel costs: free in West Lothian, agreed by distance beyond it. The headline sits on the
 * left and the details stack in one column on the right, so lines of any length stay aligned.
 */
export const TravelPolicy = ({ titleId }: { titleId: string }) => (
  <div className="grid gap-10 panel p-6 sm:p-8 md:p-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
    <div>
      <p className="eyebrow">Travel</p>
      <h2
        id={titleId}
        className="mt-4 font-display text-2xl font-semibold text-balance [font-stretch:112%] md:text-3xl">
        {TRAVEL.freeLabel}
      </h2>
      <p className="mt-4 max-w-md leading-relaxed text-pretty text-muted">{TRAVEL.policy}</p>
    </div>
    <ul className="-my-5 divide-y divide-line">
      {TRAVEL_POINTS.map((point, index) => (
        <li key={point.title} className="flex items-start gap-4 py-5">
          <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-brand-soft">
            <Icon name={ICONS[index]} className="size-5" />
          </span>
          <div className="min-w-0">
            <h3 className="font-medium">{point.title}</h3>
            <p className="mt-1 text-sm leading-relaxed text-pretty text-muted">{point.text}</p>
          </div>
        </li>
      ))}
    </ul>
  </div>
);
