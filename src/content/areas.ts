import { Faq } from './faqs';
import { SITE } from './site';

/*
 * The towns with their own page under /areas. Each page must say something true and specific
 * about its town (postcode, what's nearby, anything about parking or access worth knowing), not
 * the same text with the name swapped: thin copies are what Google calls doorway pages. Distances,
 * directions and the nearby towns are worked out from TOWN_POSITIONS, so they aren't written here.
 *
 * Only add a town we genuinely travel to, and never claim local jobs or reviews we don't have.
 */

export type Town = (typeof SITE.towns)[number];

export interface AreaPage {
  slug: string;
  town: Town;
  /* The postcode district(s) people search with */
  postcode: string;
  /* For the page title and description: what people around here search for */
  metaDescription: string;
  intro: string;
  /* Local notes: places covered, access and parking, how it fits our routes */
  notes: string[];
  /* Questions only this town gets; the shared ones are added by the page */
  faqs: Faq[];
}

/* Just over the boundary: covered, with the distance-based charge */
export const NEARBY_OUTSIDE = ['South Queensferry', 'Kirkliston', 'Ratho'] as const;

export const TRAVEL = {
  /* Short, for badges and lists */
  freeLabel: `No travel charge in ${SITE.area.region}`,
  policy: `Free across ${SITE.area.region}. Outside it, we add a travel charge based on distance, confirmed with your price before you book.`,
  plan: `Maintenance Plan visits outside ${SITE.area.region} include the travel charge in the agreed price per visit.`
} as const;

export const AREA_PAGES: AreaPage[] = [
  {
    slug: 'livingston',
    town: 'Livingston',
    postcode: 'EH54',
    metaDescription:
      'Mobile car valeting and detailing in Livingston (EH54). Hand washes, interior detailing and full valets at your home or work, with fixed prices and no travel charge.',
    intro:
      "Livingston is our home town, so it's where we're quickest to fit you in. We come to your driveway or your workplace anywhere in the town, or you can drop the car off with us.",
    notes: [
      'We cover every part of Livingston, from Dedridge, Ladywell and Craigshill to Eliburn, Murieston, Adambrae and Livingston Village.',
      "Working in town? We can clean the car in your work car park while you're at your desk, as long as there's room around it and the site is happy for us to work there.",
      'Our drop-off spot is in Livingston too. Book a time, leave the car with us, and collect it finished. We send the address when we confirm the booking.'
    ],
    faqs: [
      {
        question: 'Can I drop my car off instead of you coming to me?',
        answer:
          "Yes. We have a drop-off spot in Livingston, by appointment. We'll send the address when we confirm your booking."
      }
    ]
  },
  {
    slug: 'bathgate',
    town: 'Bathgate',
    postcode: 'EH48',
    metaDescription:
      'Mobile car valeting and detailing in Bathgate (EH48). Hand washes, interior detailing, full valets and a maintenance plan, at your door. No travel charge.',
    intro:
      'Bathgate is a few miles west of our base along the A89, so it sits on our regular routes. We work on your driveway, in your street or at your workplace.',
    notes: [
      'We cover the whole town, including Boghall and Wester Inch, and the villages around it such as Torphichen.',
      'Armadale, Blackburn and Whitburn are all close by, so we can often fit a Bathgate booking into a day already planned nearby.',
      'No driveway? Tell us where the car is parked. If there is room to work around it safely, we can clean it there.'
    ],
    faqs: [
      {
        question: 'Do you cover Wester Inch and Boghall?',
        answer:
          'Yes, both, and the rest of Bathgate. Send us your postcode when you enquire and we will confirm a time.'
      }
    ]
  },
  {
    slug: 'linlithgow',
    town: 'Linlithgow',
    postcode: 'EH49',
    metaDescription:
      'Mobile car valeting and detailing in Linlithgow (EH49). Hand washes, interior detailing and full valets at your home, including town-centre streets. No travel charge.',
    intro:
      'We travel up to Linlithgow from Livingston for washes, interior work and full valets. Whether you are in a newer estate or an older street near the town centre, we come to you.',
    notes: [
      'Around the High Street and the older parts of town, many cars park on the street. That is usually fine: tell us where the car will be and we will check there is room to work around it.',
      'We also cover Linlithgow Bridge and the villages nearby, such as Philpstoun.',
      'If parking near home is tricky, our drop-off spot in Livingston is an easy alternative, and there is no travel charge either way.'
    ],
    faqs: [
      {
        question: "My car's parked on the street in the town centre. Can you still clean it?",
        answer:
          "Usually, yes. We need safe room to work around the car and, for exterior work, ideally a tap and socket nearby. Tell us where it's parked when you enquire and we'll say what's possible, or you can drop it off with us in Livingston."
      }
    ]
  },
  {
    slug: 'broxburn',
    town: 'Broxburn',
    postcode: 'EH52',
    metaDescription:
      'Mobile car valeting and detailing in Broxburn and Uphall (EH52). Hand washes, interior detailing, full valets and a maintenance plan. No travel charge.',
    intro:
      'Broxburn is just north-east of Livingston, minutes from our base. We cover it together with Uphall, which runs straight into it, and Winchburgh just to the north.',
    notes: [
      'Broxburn, Uphall and Winchburgh share the EH52 postcode and sit close together, so they fit easily into the same day.',
      'Commuting towards Edinburgh? We can clean the car at home before you leave or after you get back, within our hours.',
      'Our Maintenance Plan works well here: we are close by, so regular visits are easy to keep on schedule.'
    ],
    faqs: [
      {
        question: 'Do you cover Uphall and Winchburgh too?',
        answer:
          'Yes. Both are part of our regular area, with no travel charge, the same as Broxburn.'
      }
    ]
  },
  {
    slug: 'east-calder',
    town: 'East Calder',
    postcode: 'EH53',
    metaDescription:
      'Mobile car valeting and detailing in East Calder, Mid Calder and Pumpherston (EH53). Hand washes, interior detailing and full valets at your door. No travel charge.',
    intro:
      'East Calder sits just east of Livingston, so we are there in minutes. We cover it along with Mid Calder and Pumpherston, which share the EH53 postcode.',
    notes: [
      'That includes the newer homes at Calderwood as well as the older parts of the village.',
      'Kirknewton is just to the east, and we cover it too.',
      'Close to our base means short notice is often possible here. Ask if you need the car done before a particular day.'
    ],
    faqs: [
      {
        question: 'Do you cover Mid Calder, Pumpherston and Kirknewton?',
        answer: 'Yes, all three, with no travel charge.'
      }
    ]
  },
  {
    slug: 'whitburn',
    town: 'Whitburn',
    postcode: 'EH47',
    metaDescription:
      'Mobile car valeting and detailing in Whitburn and Blackburn (EH47). Hand washes, interior detailing, full valets and a maintenance plan. No travel charge.',
    intro:
      'Whitburn is west of Livingston, near junction 4 of the M8. We come out for every service, and cover Blackburn on the way.',
    notes: [
      'Blackburn sits between Livingston and Whitburn and shares the EH47 postcode, so we cover both together.',
      'Working in Livingston or Bathgate? We can clean the car at your workplace instead, if the site is happy for us to work there.',
      'Heading west towards the Lanarkshire border, ask: we can usually still help, with any travel charge agreed first.'
    ],
    faqs: [
      {
        question: 'Do you cover Blackburn?',
        answer: 'Yes. Blackburn is between us and Whitburn, and there is no travel charge.'
      }
    ]
  }
];

/* The travel rules in detail, for the areas page */
export const TRAVEL_POINTS = [
  {
    icon: 'pin',
    title: 'Just outside West Lothian',
    text: `${NEARBY_OUTSIDE.slice(0, -1).join(', ')} and ${NEARBY_OUTSIDE.at(-1)}: a charge based on distance, agreed before you book.`
  },
  {
    icon: 'car',
    title: 'Dropping the car off',
    text: 'Bring it to our drop-off spot in Livingston and there is no travel charge at all.'
  },
  {
    icon: 'calendar',
    title: 'On the Maintenance Plan',
    text: 'Outside West Lothian, the travel charge is built into your agreed price per visit.'
  },
  {
    icon: 'sparkle',
    title: 'Further afield',
    text: 'Dunfermline, Falkirk or central Edinburgh: longer jobs, like a Full Valet, by arrangement.'
  }
] as const;

/* The questions every town page answers, then the town's own */
export const areaFaqs = (page: AreaPage): Faq[] => [
  {
    question: `Do you come to ${page.town}?`,
    answer: `Yes. We cover all of ${page.town} (${page.postcode}) and come to your home or workplace, wherever there's room to work around the car.`
  },
  {
    question: `Is there a travel charge to ${page.town}?`,
    answer: `No. ${page.town} is in ${SITE.area.region}, and there is no travel charge anywhere in ${SITE.area.region}. The price we confirm is the price you pay.`
  },
  ...page.faqs
];
