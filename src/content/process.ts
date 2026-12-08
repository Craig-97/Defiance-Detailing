/* How a booking works, shown as the process timeline on the home page */

export interface ProcessStep {
  title: string;
  body: string;
}

export const PROCESS: ProcessStep[] = [
  {
    title: 'Tell us about the car',
    body: "Send an enquiry or call. Tell us the make, the condition and what's bothering you, and we'll recommend the right service."
  },
  {
    title: 'We confirm a slot',
    body: 'You get a fixed price and a date that suits you. No upselling on the day.'
  },
  {
    title: 'We come to you',
    body: 'We arrive with everything we need and work methodically, panel by panel, with products chosen for your car.'
  },
  {
    title: 'Walk-round handover',
    body: "We walk round the car with you before we leave, with aftercare tips to keep it that way. If something isn't right, we fix it there and then."
  }
];

/* The promises in the scrolling trust strip */
export const TRUST_POINTS = [
  'Fully mobile across West Lothian',
  'Two-bucket safe wash method',
  'pH-neutral snow foam',
  'Fresh microfibre for every car',
  'Fixed prices, no surprises',
  'Walk-round handover'
];
