import Link from 'next/link';
import { Icon } from '~/components/ui';
import { ROUTES } from '~/constants';
import { formatPrice, getComparison } from '~/lib/services';

/*
 * The bookable single visits side by side: what each includes, with its price and time. On a
 * phone the table scrolls sideways under a pinned feature column, rather than squashing the text.
 */
export const ServiceComparison = () => {
  const { columns, rows } = getComparison();

  return (
    <div className="relative overflow-x-auto rounded-card border border-line bg-surface">
      <table className="w-full min-w-[40rem] border-collapse text-left text-sm">
        <caption className="sr-only">What each service includes</caption>
        <thead>
          <tr className="border-b border-line">
            <th
              scope="col"
              className="sticky left-0 z-10 w-[34%] bg-surface p-4 font-normal text-subtle md:p-5">
              Included
            </th>
            {columns.map(service => (
              <th key={service.slug} scope="col" className="p-4 align-bottom md:p-5">
                <Link
                  href={ROUTES.service(service.slug)}
                  className="rounded-sm font-display text-base font-semibold [font-stretch:112%] focus-ring transition-colors hover:text-brand-soft">
                  {service.name}
                </Link>
                {service.priceFrom !== undefined && (
                  <span className="mt-1 block font-normal text-muted">
                    from {formatPrice(service.priceFrom)}
                  </span>
                )}
                <span className="block text-xs font-normal text-subtle">{service.duration}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map(row => (
            <tr key={row.feature} className="border-b border-line last:border-b-0">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-surface p-4 font-normal text-muted md:p-5">
                {row.feature}
              </th>
              {row.included.map((included, index) => (
                <td key={columns[index].slug} className="p-4 md:p-5">
                  {included ? (
                    <>
                      <Icon name="check" className="size-5 text-brand-soft" />
                      <span className="sr-only">Included</span>
                    </>
                  ) : (
                    <>
                      <span aria-hidden className="text-subtle">
                        –
                      </span>
                      <span className="sr-only">Not included</span>
                    </>
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};
