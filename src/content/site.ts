/*
 * Business facts in one place. Everything here feeds the pages, the footer, metadata and the
 * structured data Google reads, so keep it accurate.
 *
 * Before launch: replace every value marked TODO with the real one.
 */

/*
 * Where the site lives, for canonical links, the sitemap, share images and structured data.
 * NEXT_PUBLIC_SITE_URL wins: set it to the real domain at launch. Until then, on Vercel it falls
 * back to the project's production URL, so the deployment links to itself.
 */
const VERCEL_URL = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ??
  (VERCEL_URL ? `https://${VERCEL_URL}` : 'https://defiancedetailing.co.uk')
).replace(/\/$/, '');

/*
 * Search engines are kept out (every page is noindex) until launch, so the demo's placeholder
 * phone number and stock photos never end up in Google. Set NEXT_PUBLIC_ALLOW_INDEXING=true on
 * the real site.
 */
export const ALLOW_INDEXING = process.env.NEXT_PUBLIC_ALLOW_INDEXING === 'true';

// TODO: the real mobile number, in international form without the +. Until then, Ofcom's number
// reserved for drama and examples (07700 900000 to 900999), so nobody real gets called.
const PHONE_INTERNATIONAL = '447700900000';
const WHATSAPP_GREETING = "Hi, I found you on the Defiance Detailing website and I'd like a quote.";

export const SITE = {
  name: 'Defiance Detailing',
  shortName: 'Defiance',
  tagline: 'Defy the ordinary',
  description:
    'Mobile car detailing and valeting across Livingston and West Lothian. Safe hand washes, deep interior cleans and full valets, finished to a standard that defies the ordinary.',
  url: SITE_URL,
  // TODO: real phone number and email before launch
  phone: '07700 900000',
  phoneHref: `tel:+${PHONE_INTERNATIONAL}`,
  // The same number on WhatsApp, with a greeting typed in for them
  whatsappHref: `https://wa.me/${PHONE_INTERNATIONAL}?text=${encodeURIComponent(WHATSAPP_GREETING)}`,
  email: 'info@defiancedetailing.co.uk',
  area: {
    locality: 'Livingston',
    region: 'West Lothian',
    country: 'GB',
    countryName: 'Scotland',
    // Centre of Livingston: where the service area is measured from
    geo: { latitude: 55.8864, longitude: -3.5231 },
    radiusMiles: 15
  },
  // Drop-off is offered too, but the address (a home) is never published: it's sent with the
  // booking confirmation. Keep any street address out of this file and the structured data.
  dropOff:
    "Prefer to drop the car off? We have a drop-off spot in Livingston, by appointment. We'll send the address when we confirm your booking.",
  // Towns we travel to. Each appears on the service area section and in the structured data.
  towns: [
    'Livingston',
    'Bathgate',
    'Linlithgow',
    'Broxburn',
    'Uphall',
    'East Calder',
    'Mid Calder',
    'West Calder',
    'Whitburn',
    'Armadale',
    'Blackburn',
    'Winchburgh',
    'Pumpherston',
    'Kirknewton'
  ],
  // TODO: confirm opening hours
  hours: [
    {
      days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00'
    },
    { days: ['Saturday'], opens: '08:00', closes: '16:00' }
  ],
  // TODO: add real profile URLs (empty ones are left out everywhere)
  socials: {
    instagram: '',
    facebook: '',
    tiktok: ''
  },
  priceRange: '££'
} as const;

export type Site = typeof SITE;
