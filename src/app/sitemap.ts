import { MetadataRoute } from 'next';
import { ROUTES } from '~/constants';
import { getAreaPages } from '~/lib/area';
import { absoluteUrl } from '~/lib/seo';
import { getActiveServices } from '~/lib/services';

/*
 * Every indexable page. Bookable services only: coming-soon pages are noindex and hidden ones
 * don't exist. The privacy notice is noindex too, so it's left out.
 */
const sitemap = (): MetadataRoute.Sitemap => [
  { url: absoluteUrl(ROUTES.home), priority: 1 },
  { url: absoluteUrl(ROUTES.services), priority: 0.9 },
  ...getActiveServices().map(service => ({
    url: absoluteUrl(ROUTES.service(service.slug)),
    priority: 0.8
  })),
  { url: absoluteUrl(ROUTES.areas), priority: 0.7 },
  ...getAreaPages().map(area => ({ url: absoluteUrl(ROUTES.area(area.slug)), priority: 0.7 })),
  { url: absoluteUrl(ROUTES.gallery), priority: 0.6 },
  { url: absoluteUrl(ROUTES.about), priority: 0.5 },
  { url: absoluteUrl(ROUTES.contact), priority: 0.7 }
];

export default sitemap;
