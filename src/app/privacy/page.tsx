import { PageHeader, PolicySections } from '~/components/layout';
import { ROUTES } from '~/constants';
import { PRIVACY, PRIVACY_UPDATED, SITE } from '~/content';
import { buildMetadata } from '~/lib/seo';

const CRUMBS = [
  { name: 'Home', path: ROUTES.home },
  { name: 'Privacy', path: ROUTES.privacy }
];

export const metadata = buildMetadata({
  title: 'Privacy Notice',
  description: `How ${SITE.name} collects, uses and protects the information you send through the enquiry form.`,
  path: ROUTES.privacy,
  noindex: true
});

const PrivacyPage = () => (
  <>
    <PageHeader
      crumbs={CRUMBS}
      eyebrow="Privacy"
      title="Privacy notice"
      intro={`Last updated ${PRIVACY_UPDATED}.`}
    />
    <div className="page-container pb-24 md:pb-32">
      <PolicySections sections={PRIVACY} />
    </div>
  </>
);

export default PrivacyPage;
