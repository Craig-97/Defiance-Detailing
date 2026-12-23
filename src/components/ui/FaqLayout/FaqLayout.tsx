import { ReactNode } from 'react';
import { Faq } from '~/content';
import { cn } from '~/lib/cn';
import { FaqList } from '../FaqList';
import { Reveal } from '../Reveal';
import { SectionHeading } from '../SectionHeading';

interface FaqLayoutProps {
  title: ReactNode;
  intro?: ReactNode;
  faqs: Faq[];
  /* An anchor for links to the section */
  id?: string;
  className?: string;
  /* Shown under the heading */
  children?: ReactNode;
}

/*
 * A section of questions: the heading stays put on wide screens while the list scrolls past. The
 * page adds the matching FAQPage structured data.
 */
export const FaqLayout = ({ title, intro, faqs, id, className, children }: FaqLayoutProps) => (
  <section
    id={id}
    aria-labelledby="faq-title"
    className={cn('page-container py-20 md:py-28', className)}>
    <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
      <Reveal className="lg:sticky lg:top-32 lg:self-start">
        <SectionHeading id="faq-title" eyebrow="Questions" title={title} intro={intro} />
        {children}
      </Reveal>
      <Reveal delay={0.1}>
        <FaqList faqs={faqs} />
      </Reveal>
    </div>
  </section>
);
