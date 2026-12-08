import { JsonLdObject, serializeJsonLd } from '~/lib/seo';

/* Structured data for search engines, as a JSON-LD script tag */
export const JsonLd = ({ data }: { data: JsonLdObject | JsonLdObject[] }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />
);
