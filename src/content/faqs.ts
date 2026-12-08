import { SITE } from './site';

/* General questions, shown on the home page and marked up as an FAQPage for search */

export interface Faq {
  question: string;
  answer: string;
}

/* Asked on the home page and on every service with interior work */
export const SOILED_CAR_FAQ: Faq = {
  question: 'What if the car has a lot of pet hair or is heavily soiled?',
  answer:
    "Lots of pet hair, sand or heavy soiling takes extra time to do properly. Tell us when you book (a photo helps) and we'll confirm the price before we start, so there are no surprises."
};

export const FAQS: Faq[] = [
  {
    question: 'Do you come to me?',
    answer:
      "Yes. Defiance Detailing is fully mobile across Livingston and West Lothian. We bring the products and equipment and work on your driveway or at your workplace, wherever there's room to work around the car."
  },
  {
    question: 'Which areas do you cover?',
    answer:
      'Livingston and the towns around it, including Bathgate, Linlithgow, Broxburn, Uphall, East Calder, Mid Calder, West Calder, Whitburn and Armadale. If you are a little further out, ask: we can often still help.'
  },
  {
    question: 'Do you charge for travel?',
    answer: `Not within ${SITE.area.region}. Outside it, we add a travel charge based on distance, confirmed with your price before you book. Dropping the car off in ${SITE.area.locality} avoids it.`
  },
  {
    question: 'What happens if it rains?',
    answer:
      "Light rain doesn't stop interior work, and we can often carry on outside under cover. If the weather would affect the finish, we'll get in touch and move your booking to the next free slot at no cost."
  },
  {
    question: 'How do I book?',
    answer:
      "Send an enquiry through the booking form or give us a call. Tell us about the car and the service you're after, and we'll confirm a date, time and price."
  },
  SOILED_CAR_FAQ,
  {
    question: 'Do I need to be home?',
    answer:
      "Not for the whole time. We need access to the car and, ideally, an outside tap and socket. For interior work we'll need the keys."
  },
  {
    question: 'Do you offer paint correction and ceramic coatings?',
    answer:
      "Not yet. We're completing our training so they're done properly. Ask to be told when they launch and we'll let you know first."
  }
];
