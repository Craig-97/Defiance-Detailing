import Link from 'next/link';
import { ResultsShowcase } from '~/components/compare';
import { buttonVariants, Icon, Reveal, SectionHeading } from '~/components/ui';
import { ROUTES } from '~/constants';
import { GALLERY, GALLERY_IS_PLACEHOLDER } from '~/content';

/* The before-and-after showcase: drag the handle to wipe the dirt away */
export const ResultsSection = () => (
  <section
    id="results"
    aria-labelledby="results-title"
    className="relative border-y border-line bg-surface/50 py-24 md:py-32">
    <div className="page-container">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <SectionHeading
            id="results-title"
            eyebrow="Results"
            title={
              <>
                See the <span className="text-brand">difference</span>
              </>
            }
            intro="Drag the handle, or focus it and use the arrow keys, to compare each car before and after."
          />
        </Reveal>
        <Reveal delay={0.1} className="shrink-0">
          <Link href={ROUTES.gallery} className={buttonVariants({ variant: 'secondary' })}>
            Full gallery
            <Icon name="arrowRight" className="size-4" />
          </Link>
        </Reveal>
      </div>

      <Reveal delay={0.1} className="mt-12">
        <ResultsShowcase items={GALLERY} />
      </Reveal>

      {GALLERY_IS_PLACEHOLDER && (
        <p className="mt-6 text-xs text-subtle">
          Example images showing how the comparison works. Photos of our own jobs are on the way.
        </p>
      )}
    </div>
  </section>
);
