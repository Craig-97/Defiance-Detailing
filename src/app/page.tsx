import {
  BookingCta,
  FaqSection,
  Hero,
  ProcessSection,
  ResultsSection,
  ServiceArea,
  ServicesOverview,
  TrustStrip
} from '~/components/home';
import { JsonLd } from '~/components/ui';
import { FAQS, SITE } from '~/content';
import { buildMetadata, faqJsonLd } from '~/lib/seo';

export const metadata = buildMetadata({
  title: `Mobile Car Detailing in ${SITE.area.locality} & ${SITE.area.region} | ${SITE.name}`,
  description: SITE.description,
  path: '/',
  absoluteTitle: true
});

const HomePage = () => (
  <>
    <JsonLd data={faqJsonLd(FAQS)} />
    <Hero />
    <TrustStrip />
    <ServicesOverview />
    <ResultsSection />
    <ProcessSection />
    <ServiceArea />
    <FaqSection />
    <BookingCta />
  </>
);

export default HomePage;
