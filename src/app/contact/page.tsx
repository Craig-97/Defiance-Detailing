import { ContactDetails, ContactForm, QuickContact } from '~/components/contact';
import { PageHeader } from '~/components/layout';
import { JsonLd, Reveal } from '~/components/ui';
import { BOOK_LABEL, ROUTES } from '~/constants';
import { SITE } from '~/content';
import { breadcrumbJsonLd, buildMetadata } from '~/lib/seo';
import { getActiveServices } from '~/lib/services';

const CRUMBS = [
  { name: 'Home', path: ROUTES.home },
  { name: 'Contact', path: ROUTES.contact }
];

export const metadata = buildMetadata({
  title: `Book a Car Detail in ${SITE.area.locality}`,
  description: `Book a mobile car wash, valet or interior detail in ${SITE.area.locality} and ${SITE.area.region}. Send an enquiry or call ${SITE.phone} for a fixed price.`,
  path: ROUTES.contact
});

const ContactPage = () => {
  // Bookable services only: anything coming soon can't be chosen
  const services = getActiveServices().map(service => ({
    slug: service.slug,
    name: service.name
  }));

  return (
    <>
      <JsonLd data={breadcrumbJsonLd(CRUMBS)} />
      <PageHeader
        crumbs={CRUMBS}
        eyebrow="Contact"
        title={<span className="text-chrome">{BOOK_LABEL}</span>}
        intro="Tell us about the car and when suits you. We'll reply within one working day with a fixed price and a slot, or call if you'd rather talk it through."
      />
      <section aria-label="Enquiry" className="page-container pb-24 md:pb-32">
        <QuickContact />
        <div className="mt-6 grid gap-12 lg:mt-0 lg:grid-cols-[1.4fr_0.6fr] lg:gap-16">
          <Reveal className="panel p-6 sm:p-8 md:p-10">
            <ContactForm services={services} />
          </Reveal>
          <Reveal delay={0.1}>
            <ContactDetails />
          </Reveal>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
