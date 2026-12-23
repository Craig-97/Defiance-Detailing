import { SITE } from './site';

/*
 * The privacy notice, for the enquiry form: what's collected, why, who handles it and for how
 * long. Plain English, UK GDPR.
 *
 * TODO before launch: confirm the retention periods, and register with the ICO if required
 * (most small businesses pay the data protection fee: ico.org.uk/fee).
 */

export const PRIVACY_UPDATED = 'December 2026';

export interface PolicySection {
  heading: string;
  paragraphs: string[];
}

export const PRIVACY: PolicySection[] = [
  {
    heading: 'Who we are',
    paragraphs: [
      `${SITE.name} is a mobile car detailing business in ${SITE.area.locality}, ${SITE.area.region}. We are responsible for the personal information you give us. Contact us about it at ${SITE.email} or on ${SITE.phone}.`
    ]
  },
  {
    heading: 'What we collect',
    paragraphs: [
      'When you send an enquiry we collect what you enter: your name, email address, and optionally your phone number, postcode, address and message, plus your car, the service you are interested in, where you would like it done and how you found us.',
      'When you send the form we also check your IP address to stop spam. We hold it in memory for a short time and never save it.',
      "We don't use analytics, advertising trackers or cookies that identify you."
    ]
  },
  {
    heading: 'Why we use it',
    paragraphs: [
      'Only to reply to your enquiry, quote and arrange your booking, and do the work. Our lawful basis is taking steps at your request before entering a contract with you, and our legitimate interest in running the business. We never sell your information or use it for marketing without asking.'
    ]
  },
  {
    heading: 'Who handles it',
    paragraphs: [
      'The website is hosted by Vercel. Enquiries are delivered to us by email through Resend. Both process data on our behalf under data processing agreements, and may store it outside the UK with safeguards the UK GDPR requires.'
    ]
  },
  {
    heading: 'How long we keep it',
    paragraphs: [
      "Enquiries that don't lead to a booking are deleted within 12 months. If you become a customer, we keep your details for as long as you use us and for up to 6 years after for our accounts, as the law requires."
    ]
  },
  {
    heading: 'Your rights',
    paragraphs: [
      'You can ask to see the information we hold about you, have it corrected or deleted, or object to how we use it. Email us and we will respond within one month.',
      "If you're unhappy with how we've handled your information, you can complain to the Information Commissioner's Office at ico.org.uk."
    ]
  }
];
