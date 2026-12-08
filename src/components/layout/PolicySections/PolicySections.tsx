import { PolicySection } from '~/content';

/* A policy's sections as readable prose: a narrow column of h2s and paragraphs */
export const PolicySections = ({ sections }: { sections: PolicySection[] }) => (
  <div className="max-w-2xl space-y-12">
    {sections.map(section => (
      <section key={section.heading}>
        <h2 className="font-display text-2xl font-semibold [font-stretch:112%]">
          {section.heading}
        </h2>
        <div className="mt-4 space-y-4 leading-relaxed text-pretty text-muted">
          {section.paragraphs.map(paragraph => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </section>
    ))}
  </div>
);
