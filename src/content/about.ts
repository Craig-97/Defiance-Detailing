/*
 * The about page. Kept to what's true of the business today: no invented history, reviews or
 * numbers.
 *
 * TODO before launch: add a paragraph in the owner's own words (why they started, what they
 * drive) and a photo of them at work; it's what makes an about page convincing.
 */

export const ABOUT_INTRO = [
  'Defiance Detailing is a new, owner-run mobile detailing business based in Livingston, West Lothian. Every car gets the same careful method, whether it is a family runabout or a weekend car.',
  "We would rather do fewer cars properly than rush through more. That means the safe wash method every time, products matched to your car, and a walk round with you at the end so you see exactly what's been done."
];

export type PrincipleIcon = 'drop' | 'check' | 'pin' | 'shield';

export interface Principle {
  icon: PrincipleIcon;
  title: string;
  body: string;
}

export const PRINCIPLES: Principle[] = [
  {
    icon: 'drop',
    title: 'Safe methods first',
    body: 'Snow foam before the mitt touches the paint, two buckets with grit guards, and fresh microfibre for every car. Most swirl marks come from the wash: ours is built to avoid them.'
  },
  {
    icon: 'check',
    title: 'Fixed prices',
    body: 'You get a price before we start, and that is the price you pay. No upselling on the day. If the car needs more time than expected, we agree it with you first.'
  },
  {
    icon: 'pin',
    title: 'We come to you',
    body: 'Fully mobile across West Lothian, with drop-off in Livingston by appointment if that suits you better.'
  },
  {
    icon: 'shield',
    title: 'Done properly, or not yet',
    body: "Paint correction and ceramic coatings are coming, but only once our training is complete. We won't practise on your car."
  }
];
