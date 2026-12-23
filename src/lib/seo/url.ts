import { SITE } from '~/content';

/* A path's full address on the live site, for the sitemap and structured data */
export const absoluteUrl = (path: string) => `${SITE.url}${path === '/' ? '' : path}`;
