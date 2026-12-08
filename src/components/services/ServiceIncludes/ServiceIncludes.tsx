import { Icon, Reveal, SectionHeading } from '~/components/ui';
import { Service } from '~/content';

/* Everything the service includes, as a checklist, and who it suits */
export const ServiceIncludes = ({ service }: { service: Service }) => (
  <section aria-labelledby="includes-title" className="page-container py-20 md:py-28">
    <div className="grid gap-12 lg:grid-cols-[1.2fr_0.8fr] lg:gap-16">
      <div>
        <Reveal>
          <SectionHeading
            id="includes-title"
            eyebrow="Included"
            title={
              <>
                What you <span className="text-brand">get</span>
              </>
            }
          />
        </Reveal>
        <Reveal delay={0.1}>
          <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {service.includes.map(item => (
              <li key={item} className="flex gap-3 leading-relaxed text-pretty">
                <span className="mt-0.5 grid size-6 shrink-0 place-items-center rounded-full bg-brand/15 text-brand-soft">
                  <Icon name="check" className="size-3.5" />
                </span>
                {item}
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <Reveal delay={0.15} className="lg:pt-24">
        <div className="panel p-6 md:p-8">
          <h3 className="eyebrow">Ideal for</h3>
          <ul className="mt-5 space-y-3">
            {service.idealFor.map(item => (
              <li key={item} className="flex gap-3 text-muted">
                <Icon name="sparkle" className="mt-0.5 size-5 shrink-0 text-brand-soft" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </div>
  </section>
);
