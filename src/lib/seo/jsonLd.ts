import { ROUTES } from '~/constants/routes';
import { AreaPage, Faq, Service, SITE } from '~/content';
import { getActiveServices } from '../services';

/*
 * Structured data (schema.org JSON-LD). Each helper describes only what its page shows: Google
 * ignores, or penalises, markup for content that isn't visible.
 */

export type JsonLdObject = Record<string, unknown>;

const BUSINESS_ID = `${SITE.url}/#business`;

const absolute = (path: string) => `${SITE.url}${path === '/' ? '' : path}`;

const DAY_URL = (day: string) => `https://schema.org/${day}`;

const areaServed = () => [
  ...SITE.towns.map(town => ({ '@type': 'City', name: town })),
  {
    '@type': 'GeoCircle',
    geoMidpoint: { '@type': 'GeoCoordinates', ...SITE.area.geo },
    // schema.org wants metres
    geoRadius: Math.round(SITE.area.radiusMiles * 1609.34)
  }
];

const offer = (service: Service) =>
  service.priceFrom === undefined
    ? undefined
    : {
        '@type': 'Offer',
        priceCurrency: 'GBP',
        priceSpecification: {
          '@type': 'PriceSpecification',
          price: service.priceFrom,
          priceCurrency: 'GBP',
          minPrice: service.priceFrom
        },
        url: absolute(ROUTES.service(service.slug))
      };

/* The business itself: on every page, through the root layout */
export const localBusinessJsonLd = (): JsonLdObject => {
  const sameAs = Object.values(SITE.socials).filter(Boolean);
  return {
    '@context': 'https://schema.org',
    '@type': 'AutoWash',
    '@id': BUSINESS_ID,
    name: SITE.name,
    slogan: SITE.tagline,
    description: SITE.description,
    url: SITE.url,
    telephone: SITE.phone,
    email: SITE.email,
    image: absolute('/opengraph-image'),
    logo: absolute('/logo.png'),
    priceRange: SITE.priceRange,
    address: {
      '@type': 'PostalAddress',
      addressLocality: SITE.area.locality,
      addressRegion: SITE.area.region,
      addressCountry: SITE.area.country
    },
    geo: { '@type': 'GeoCoordinates', ...SITE.area.geo },
    areaServed: areaServed(),
    openingHoursSpecification: SITE.hours.map(slot => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: slot.days.map(DAY_URL),
      opens: slot.opens,
      closes: slot.closes
    })),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Car detailing services',
      itemListElement: getActiveServices().map(service => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: service.name, description: service.summary },
        ...(service.priceFrom === undefined
          ? {}
          : { price: service.priceFrom, priceCurrency: 'GBP' })
      }))
    },
    ...(sameAs.length > 0 ? { sameAs } : {})
  };
};

export const websiteJsonLd = (): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  '@id': `${SITE.url}/#website`,
  name: SITE.name,
  url: SITE.url,
  inLanguage: 'en-GB',
  publisher: { '@id': BUSINESS_ID }
});

/* One service, on its own page */
export const serviceJsonLd = (service: Service): JsonLdObject => {
  const serviceOffer = service.status === 'active' ? offer(service) : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.name,
    serviceType: service.name,
    description: service.metaDescription,
    url: absolute(ROUTES.service(service.slug)),
    provider: { '@id': BUSINESS_ID },
    areaServed: areaServed(),
    ...(serviceOffer ? { offers: serviceOffer } : {})
  };
};

/* What we do in one town, on its area page */
export const areaServiceJsonLd = (page: AreaPage): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'Service',
  name: `Mobile car valeting and detailing in ${page.town}`,
  serviceType: 'Car valeting and detailing',
  description: page.metaDescription,
  url: absolute(ROUTES.area(page.slug)),
  provider: { '@id': BUSINESS_ID },
  areaServed: {
    '@type': 'City',
    name: page.town,
    containedInPlace: { '@type': 'AdministrativeArea', name: SITE.area.region }
  }
});

export const faqJsonLd = (faqs: Faq[]): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map(faq => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: { '@type': 'Answer', text: faq.answer }
  }))
});

export interface Crumb {
  name: string;
  path: string;
}

export const breadcrumbJsonLd = (crumbs: Crumb[]): JsonLdObject => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: crumbs.map((crumb, index) => ({
    '@type': 'ListItem',
    position: index + 1,
    name: crumb.name,
    item: absolute(crumb.path)
  }))
});

/* JSON for a <script> tag, with `<` escaped so content can never close the tag early */
export const serializeJsonLd = (data: JsonLdObject | JsonLdObject[]) =>
  JSON.stringify(data).replace(/</g, '\\u003c');
