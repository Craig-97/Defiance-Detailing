import { MetadataRoute } from 'next';
import { ROUTES } from '~/constants';
import { SITE } from '~/content';
import { getAreaPages } from '~/lib/area';
import { getActiveServices } from '~/lib/services';

/*
 * Every indexable page. Bookable services only: coming-soon pages are noindex and hidden ones
 * don't exist. The privacy notice is noindex too, so it's left out.
 */
const sitemap = (): MetadataRoute.Sitemap => {
  const url = (path: string) => `${SITE.url}${path === '/' ? '' : path}`;
  return [
    { url: url(ROUTES.home), priority: 1 },
    { url: url(ROUTES.services), priority: 0.9 },
    ...getActiveServices().map(service => ({
      url: url(ROUTES.service(service.slug)),
      priority: 0.8
    })),
    { url: url(ROUTES.areas), priority: 0.7 },
    ...getAreaPages().map(area => ({ url: url(ROUTES.area(area.slug)), priority: 0.7 })),
    { url: url(ROUTES.gallery), priority: 0.6 },
    { url: url(ROUTES.about), priority: 0.5 },
    { url: url(ROUTES.contact), priority: 0.7 }
  ];
};

export default sitemap;
