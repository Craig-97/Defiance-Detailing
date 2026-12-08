import { Icon, Reveal, SectionHeading } from '~/components/ui';
import { PRINCIPLES } from '~/content';

/* What we promise every customer, as four cards */
export const Principles = () => (
  <section aria-labelledby="principles-title" className="page-container py-20 md:py-28">
    <Reveal>
      <SectionHeading
        id="principles-title"
        eyebrow="How we work"
        title={
          <>
            What you can <span className="text-brand">count on</span>
          </>
        }
      />
    </Reveal>
    <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:gap-6">
      {PRINCIPLES.map((principle, index) => (
        <li key={principle.title}>
          <Reveal delay={(index % 2) * 0.08} className="h-full panel p-6 md:p-8">
            <span className="grid size-12 place-items-center rounded-full bg-brand/15 text-brand-soft">
              <Icon name={principle.icon} className="size-6" />
            </span>
            <h3 className="mt-6 font-display text-xl font-semibold [font-stretch:112%]">
              {principle.title}
            </h3>
            <p className="mt-3 leading-relaxed text-pretty text-muted">{principle.body}</p>
          </Reveal>
        </li>
      ))}
    </ul>
  </section>
);
