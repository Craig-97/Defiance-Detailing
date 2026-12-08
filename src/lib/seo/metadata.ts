import { Metadata } from 'next';
import { ALLOW_INDEXING, SITE } from '~/content';

interface Options {
  /* The page's own title; the layout's template adds " | Defiance Detailing" */
  title: string;
  description: string;
  path: string;
  /* Use the title as is, without the template (the home page) */
  absoluteTitle?: boolean;
  /* Keep the page out of search results (coming-soon services, the privacy notice). Every page
   * is kept out until launch anyway: see ALLOW_INDEXING. */
  noindex?: boolean;
}

/*
 * Every route's metadata: title, description, canonical, Open Graph and Twitter. The Open Graph
 * image comes from the nearest `opengraph-image` file, so it isn't set here.
 */
export const buildMetadata = ({
  title,
  description,
  path,
  absoluteTitle,
  noindex
}: Options): Metadata => {
  const fullTitle = absoluteTitle ? title : `${title} | ${SITE.name}`;
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      locale: 'en_GB',
      siteName: SITE.name,
      url: path,
      title: fullTitle,
      description
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description
    },
    robots: noindex || !ALLOW_INDEXING ? { index: false, follow: true } : undefined
  };
};
