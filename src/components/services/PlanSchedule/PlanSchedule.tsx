import { Reveal, SectionHeading } from '~/components/ui';
import { Service } from '~/content';
import { formatPrice } from '~/lib/services';

/*
 * How a plan works: its steps, then a price for each schedule. Prices fall as visits get more
 * frequent, so the cheapest is picked out.
 */
export const PlanSchedule = ({ plan }: { plan: Service }) => {
  const schedules = plan.schedules ?? [];
  const cheapest = Math.min(...schedules.map(schedule => schedule.price));

  return (
    <section
      aria-labelledby="plan-title"
      className="border-y border-line bg-surface/50 py-20 md:py-28">
      <div className="page-container">
        <Reveal>
          <SectionHeading
            id="plan-title"
            eyebrow="How it works"
            title={
              <>
                Clean once, <span className="text-brand">keep it that way</span>
              </>
            }
          />
        </Reveal>

        {plan.steps && (
          <ol className="mt-12 grid gap-6 md:grid-cols-3">
            {plan.steps.map((step, index) => (
              <li key={step.title}>
                <Reveal delay={index * 0.08} className="h-full border-t border-line-strong pt-5">
                  <span
                    aria-hidden
                    className="font-display text-sm font-semibold text-brand-soft [font-stretch:112%]">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3 className="mt-2 font-display text-xl font-semibold [font-stretch:112%]">
                    {step.title}
                  </h3>
                  <p className="mt-2 leading-relaxed text-pretty text-muted">{step.body}</p>
                </Reveal>
              </li>
            ))}
          </ol>
        )}

        {schedules.length > 0 && (
          <>
            <h3 className="mt-16 eyebrow">Price per visit</h3>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {schedules.map((schedule, index) => {
                const best = schedule.price === cheapest;
                return (
                  <li key={schedule.weeks}>
                    <Reveal
                      delay={index * 0.08}
                      className={
                        best
                          ? 'h-full rounded-card border border-brand/50 bg-brand/10 p-6 shadow-[0_20px_60px_-30px_var(--color-brand-glow)]'
                          : 'h-full panel p-6'
                      }>
                      <p className="text-sm text-muted">
                        {schedule.weeks === 1 ? 'Every week' : `Every ${schedule.weeks} weeks`}
                      </p>
                      <p className="mt-2 font-display text-4xl font-semibold [font-stretch:112%]">
                        {formatPrice(schedule.price)}
                        <span className="text-base font-normal text-muted"> a visit</span>
                      </p>
                      {best && <p className="mt-3 text-sm text-brand-soft">Best value</p>}
                    </Reveal>
                  </li>
                );
              })}
            </ul>
            {plan.terms && (
              <ul className="mt-5 space-y-1 text-sm text-subtle">
                {plan.terms.map(term => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </section>
  );
};
