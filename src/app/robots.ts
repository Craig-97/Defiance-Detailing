import { MetadataRoute } from 'next';
import { SITE } from '~/content';

const robots = (): MetadataRoute.Robots => ({
  rules: { userAgent: '*', allow: '/' },
  sitemap: `${SITE.url}/sitemap.xml`
});

export default robots;
