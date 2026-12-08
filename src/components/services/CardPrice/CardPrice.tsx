import { Service } from '~/content';
import { formatPrice, isBookable } from '~/lib/services';

/*
 * A service card's price line: "From £x" with the duration under it, or for a plan "From £x a
 * visit" with its one-price-any-size promise. A bookable service with no price set yet asks for
 * a quote; one that's coming soon says so.
 */
export const CardPrice = ({ service }: { service: Service }) => {
  if (!isBookable(service)) {
    return <p className="text-sm text-muted">Ask to hear when it launches</p>;
  }
  if (service.priceFrom === undefined) {
    return (
      <p className="text-sm text-muted">
        Price on request
        <span className="mt-0.5 block text-xs text-subtle">{service.duration}</span>
      </p>
    );
  }
  return (
    <p className="text-sm text-muted">
      From{' '}
      <span className="font-display text-2xl font-semibold text-text [font-stretch:112%]">
        {formatPrice(service.priceFrom)}
      </span>
      {service.plan && ' a visit'}
      <span className="mt-0.5 block text-xs text-subtle">
        {service.plan ? 'Any size of car, no contract' : service.duration}
      </span>
    </p>
  );
};
