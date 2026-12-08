/* Every internal path, so links and the sitemap agree */
export const ROUTES = {
  home: '/',
  services: '/services',
  service: (slug: string) => `/services/${slug}`,
  areas: '/areas',
  area: (slug: string) => `/areas/${slug}`,
  gallery: '/gallery',
  about: '/about',
  contact: '/contact',
  privacy: '/privacy'
} as const;

/* The main navigation, in order. The same labels appear in the header, menu and footer. */
export const NAV_LINKS = [
  { href: ROUTES.services, label: 'Services' },
  { href: ROUTES.gallery, label: 'Results' },
  { href: ROUTES.about, label: 'About' },
  { href: ROUTES.contact, label: 'Contact' }
] as const;

/* The primary call to action, worded the same everywhere */
export const BOOK_LABEL = 'Book a detail';
