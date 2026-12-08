import { ReactNode } from 'react';
import { Breadcrumbs, Reveal, SectionHeading } from '~/components/ui';
import { Crumb } from '~/lib/seo';

interface PageHeaderProps {
  /* The trail to this page, ending with it; the page adds the matching structured data */
  crumbs: Crumb[];
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  id?: string;
}

/*
 * The top of every inner page: breadcrumbs, then the page's one h1 with its eyebrow and intro,
 * clear of the fixed header and lit by a soft purple glow.
 */
export const PageHeader = ({ crumbs, eyebrow, title, intro, id }: PageHeaderProps) => (
  <header className="relative isolate overflow-hidden pt-32 pb-12 md:pt-40 md:pb-16">
    <div
      aria-hidden
      className="absolute -top-48 left-1/2 -z-10 size-[44rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgb(160_0_245/0.22),transparent_65%)]"
    />
    <div className="page-container">
      <Breadcrumbs crumbs={crumbs} />
      <Reveal className="mt-8">
        <SectionHeading as="h1" id={id} eyebrow={eyebrow} title={title} intro={intro} />
      </Reveal>
    </div>
  </header>
);
