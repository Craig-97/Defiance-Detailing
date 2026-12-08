import { ReactNode } from 'react';
import { cn } from '~/lib/cn';

interface SectionHeadingProps {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: 'left' | 'center';
  /* The heading level: h2 for page sections, h1 for page heroes */
  as?: 'h1' | 'h2';
  id?: string;
  className?: string;
}

/* The eyebrow, display heading and intro that open every section */
export const SectionHeading = ({
  eyebrow,
  title,
  intro,
  align = 'left',
  as: Heading = 'h2',
  id,
  className
}: SectionHeadingProps) => (
  <div className={cn('max-w-3xl', align === 'center' && 'mx-auto text-center', className)}>
    <p className="eyebrow">{eyebrow}</p>
    <Heading
      id={id}
      className="mt-4 font-wide text-[clamp(1.75rem,4.5vw,3.25rem)] leading-[1.02] text-balance">
      {title}
    </Heading>
    {intro && (
      <p className="mt-5 text-base leading-relaxed text-pretty text-muted md:text-lg">{intro}</p>
    )}
  </div>
);
