import { StaticImageData } from 'next/image';
import { TRAVEL } from './areas';
import { Faq, SOILED_CAR_FAQ } from './faqs';
import { ProcessStep } from './process';
import ceramicImage from '~/assets/images/services/ceramic.jpg';
import interiorImage from '~/assets/images/services/interior.jpg';
import fullValetImage from '~/assets/images/services/maintenance.jpg';
import miniValetImage from '~/assets/images/services/mini-valet.jpg';
import paintCorrectionImage from '~/assets/images/services/paint-correction.jpg';
import washImage from '~/assets/images/services/premium-wash.jpg';

/*
 * The services, in the order they're shown.
 *
 * `status` controls where a service appears, so nothing else needs editing:
 * - 'active': listed everywhere, bookable, priced, in the sitemap and structured data.
 * - 'coming-soon': shown with a "Coming soon" badge, no price or booking; its page is noindex.
 * - 'hidden': gone from every page, the nav, the sitemap and the structured data.
 *
 * Read services through `~/lib/services`, never by filtering this array directly.
 *
 * TODO before launch: confirm every price and duration.
 */

export type ServiceStatus = 'active' | 'coming-soon' | 'hidden';

export type ServiceIcon = 'drop' | 'car' | 'seat' | 'sparkle' | 'calendar' | 'polisher' | 'shield';

export interface Service {
  slug: string;
  name: string;
  status: ServiceStatus;
  icon: ServiceIcon;
  /* One line for cards */
  summary: string;
  /* The page's meta description: about 150 characters, with the place name */
  metaDescription: string;
  /* The search phrase the page targets */
  keyword: string;
  /* Opening paragraphs on the service page */
  intro: string[];
  image: StaticImageData;
  imageAlt: string;
  /* Starting price in pounds; left out when the service isn't bookable yet */
  priceFrom?: number;
  duration: string;
  includes: string[];
  idealFor: string[];
  /* A recurring plan rather than a single visit: featured on its own, beside the visit cards */
  plan?: boolean;
  /* A plan's price per visit for each schedule, in pounds; priceFrom is the lowest of them */
  schedules?: { weeks: number; price: number }[];
  /* A plan's terms, shown under its prices */
  terms?: string[];
  /* "How it works", for a service with more to it than a single visit */
  steps?: ProcessStep[];
  faqs: Faq[];
}

/* The Full Valet's price, and its price when it starts a Maintenance Plan */
const FULL_VALET_PRICE = 130;
const PLAN_START_PRICE = 120;

/* The Maintenance Plan's price per visit for each schedule: the more often, the less per visit */
const PLAN_SCHEDULES = [
  { weeks: 1, price: 40 },
  { weeks: 2, price: 45 },
  { weeks: 3, price: 50 },
  { weeks: 4, price: 55 }
];
const every = (weeks: number) => (weeks === 1 ? 'every week' : `every ${weeks} weeks`);

/* On both the Full Valet and the Maintenance Plan */
const PLAN_START_FAQ: Faq = {
  question: 'Is the Full Valet cheaper if I join the Maintenance Plan?',
  answer: `Yes. A Full Valet that starts your Maintenance Plan is £${PLAN_START_PRICE} instead of £${FULL_VALET_PRICE}. Just tell us you'd like to join when you book.`
};

export const SERVICES: Service[] = [
  {
    slug: 'premium-wash',
    name: 'Premium Wash',
    status: 'active',
    icon: 'drop',
    summary: 'A safe, swirl-free hand wash that lifts road grime without touching the paint twice.',
    metaDescription:
      'Premium mobile hand car wash in Livingston and West Lothian. Snow foam, two-bucket safe wash, wheels, glass and tyre dressing, at your door.',
    keyword: 'mobile car wash Livingston',
    intro: [
      "Most swirl marks come from the wash, not the road. Our Premium Wash is built around touching the paint as little as possible: a thick snow foam pre-wash loosens the dirt first, then a two-bucket hand wash with grit guards and a fresh mitt for every panel lifts what's left.",
      'Wheels, tyres and arches get their own brushes and buckets, so brake dust never meets your paint. We finish with a plush microfibre dry, streak-free glass and a satin tyre dressing.'
    ],
    image: washImage,
    imageAlt: 'A detailer hand washing a black car covered in snow foam',
    priceFrom: 40,
    duration: '1.5 to 2 hours',
    includes: [
      'Snow foam and citrus pre-wash',
      'Two-bucket hand wash with grit guards',
      'Wheels, tyres and arches deep cleaned',
      'Door shuts wiped down',
      'Plush microfibre drying towel and air blower',
      'Exterior glass cleaned streak-free',
      'Satin tyre dressing',
      'Spray sealant topper for gloss and beading'
    ],
    idealFor: ['A one-off wash between deeper cleans', 'Keeping a coated or new car looking new'],
    faqs: [
      {
        question: 'Do you need my water or electricity?',
        answer:
          "Ideally, yes: an outside tap and a socket within reach make the wash quickest. If you haven't got either, let us know when you book and we'll plan around it."
      },
      {
        question: 'How often should I book a Premium Wash?',
        answer:
          'Every two to four weeks keeps dirt from bonding to the paint, which makes every wash quicker and safer. Through a Scottish winter, more often is better because of road salt. For a regular schedule, our Maintenance Plan costs less per visit and includes a quick tidy inside.'
      }
    ]
  },
  {
    slug: 'mini-valet',
    name: 'Mini Valet',
    status: 'active',
    icon: 'car',
    summary: 'A safe hand wash outside and a proper tidy inside: the quick inside-and-out refresh.',
    metaDescription:
      'Mini valet in Livingston and West Lothian. A safe hand wash plus an interior vacuum, wipe-down and glass, at your door. The quick inside-and-out refresh.',
    keyword: 'mini valet Livingston',
    intro: [
      'The Mini Valet is for a car that needs freshening up inside and out, but not a full reset. Outside it gets the same safe snow foam and two-bucket hand wash as our Premium Wash. Inside, we vacuum through, wipe down every surface you touch and leave the glass streak-free.',
      'It skips the deep work of the Full Valet (shampooing, leather conditioning, decontamination and sealant), which keeps it quicker and cheaper. It suits a car that is looked after regularly.'
    ],
    image: miniValetImage,
    imageAlt: 'The steering wheel and tan leather dashboard of a BMW',
    // TODO: confirm price and duration
    priceFrom: 60,
    duration: '2 to 2.5 hours',
    includes: [
      'Snow foam and two-bucket hand wash',
      'Wheels and tyres cleaned',
      'Exterior glass cleaned and tyres dressed',
      'Full vacuum including seats, carpets and boot',
      'Mats vacuumed and cleaned',
      'Dash, console and door cards wiped down',
      'Interior glass cleaned streak-free'
    ],
    idealFor: ['A one-off inside-and-out refresh', 'Busy family cars between deeper cleans'],
    faqs: [
      {
        question: "What's the difference between a Mini Valet and a Full Valet?",
        answer:
          'The Mini Valet is a wash outside and a tidy inside: vacuum, wipe-down and glass. The Full Valet goes deeper: upholstery shampooed, leather conditioned, iron fallout and tar removed and a sealant applied. Start with a Full Valet if the car has been neglected, then keep it there with our Maintenance Plan.'
      },
      SOILED_CAR_FAQ
    ]
  },
  {
    slug: 'interior-detailing',
    name: 'Interior Detailing',
    status: 'active',
    icon: 'seat',
    summary: 'Deep clean of every surface inside, from vents and seat rails to carpets and glass.',
    metaDescription:
      'Interior car detailing in Livingston and West Lothian. Deep vacuum, upholstery and carpet shampoo, leather care, plastics and glass, done at your home.',
    keyword: 'interior car detailing Livingston',
    intro: [
      "You spend all your time in the car on the inside, so that's where a proper clean makes the biggest difference. We work top to bottom: headlining, vents and dash first, then seats, carpets and mats, so nothing we've already cleaned gets dirty again.",
      'Fabric gets shampooed and extracted, leather gets a pH-balanced clean and conditioner, and plastics are left with a natural, non-greasy finish that resists dust.'
    ],
    image: interiorImage,
    imageAlt: 'A clean black leather and suede car seat',
    priceFrom: 75,
    duration: '2.5 to 4 hours',
    includes: [
      'Full vacuum including boot, seat rails and pockets',
      'Dash, vents, console and door cards detailed',
      'Upholstery and carpets shampooed and extracted',
      'Leather cleaned and conditioned',
      'Mats cleaned and dressed',
      'Interior glass and mirrors streak-free',
      'Door shuts cleaned',
      'Light odour treatment'
    ],
    idealFor: [
      'Family cars and pet hair',
      'Getting a car ready to sell',
      'A fresh start after winter'
    ],
    faqs: [
      SOILED_CAR_FAQ,
      {
        question: 'How long do the seats take to dry?',
        answer:
          "We extract as much water as possible, so seats are usually dry in a few hours. Leaving the windows cracked open helps if it's a damp day."
      }
    ]
  },
  {
    slug: 'full-valet',
    name: 'Full Valet',
    status: 'active',
    icon: 'sparkle',
    summary:
      'Premium Wash and Interior Detailing together, plus decontamination and a sealant: the complete reset.',
    metaDescription:
      'Full car valet in Livingston and West Lothian. A safe hand wash, decontamination and sealant outside plus a deep interior clean, all at your door.',
    keyword: 'full car valet West Lothian',
    intro: [
      'The Full Valet is the complete reset. Everything in the Premium Wash and Interior Detailing, plus a chemical decontamination that dissolves iron fallout and tar, so the sealant bonds to genuinely clean paint.',
      "It's the service we recommend for a first visit: it gets the car to a standard that our Maintenance Plan can then keep."
    ],
    image: fullValetImage,
    imageAlt: 'A pressure washer rinsing foam from the rear of a dark sports car',
    priceFrom: FULL_VALET_PRICE,
    duration: '4 to 6 hours',
    includes: [
      'Everything in the Premium Wash',
      'Everything in Interior Detailing',
      'Iron fallout and tar removal',
      'Paint sealant for up to 3 months of protection',
      'Exhaust tips polished',
      'Trims dressed'
    ],
    idealFor: [
      'A first visit, and the start of a Maintenance Plan',
      'Before selling or after buying',
      'Seasonal resets in spring and autumn'
    ],
    faqs: [
      {
        question: "What's the difference between a valet and a detail?",
        answer:
          'A valet cleans; a detail also restores and protects. Our Full Valet sits in between: a thorough clean inside and out with decontamination and a sealant, without machine polishing.'
      },
      PLAN_START_FAQ,
      SOILED_CAR_FAQ
    ]
  },
  {
    slug: 'maintenance-plan',
    name: 'Maintenance Plan',
    status: 'active',
    plan: true,
    icon: 'calendar',
    summary:
      'A safe wash outside and a quick tidy inside, weekly or every 2, 3 or 4 weeks, at one price for any size of car.',
    metaDescription:
      'Car maintenance wash plan in Livingston and West Lothian. A safe hand wash plus interior vacuum and wipe-down, weekly or every 2 to 4 weeks, at your door.',
    keyword: 'car maintenance wash West Lothian',
    intro: [
      "Once your car has been brought up to standard, the Maintenance Plan keeps it there. We come back every week, or every two, three or four weeks, whichever suits you, for a safe hand wash outside and a quick vacuum and wipe-down inside. It costs less per visit than booking the same clean one-off, and it's the same price whether you drive a hatchback or a 7-seater.",
      'Every plan starts with a Full Valet, because maintenance only works on a car that starts clean. Regular light washes stop dirt bonding to the paint, so each visit is quicker and gentler than a one-off clean of a car left for months. If your car is already well kept, we can inspect it instead and start you straight on the plan.'
    ],
    // TODO: its own photo
    image: washImage,
    imageAlt: 'A detailer hand washing a black car covered in snow foam',
    // Flat for any size of car; very large vehicles (minibuses, big vans) are priced on request
    priceFrom: Math.min(...PLAN_SCHEDULES.map(schedule => schedule.price)),
    schedules: PLAN_SCHEDULES,
    terms: [
      'No contract: cancel any time.',
      'One price for any size of car. Very large vehicles, such as minibuses and big vans, are priced on request.',
      TRAVEL.plan
    ],
    // TODO: confirm duration
    duration: '1.5 to 2.5 hours',
    includes: [
      'Snow foam and two-bucket hand wash',
      'Wheels, tyres and arches cleaned',
      'Exterior glass cleaned and tyres dressed',
      'Spray sealant topper to keep the protection up',
      'Quick vacuum of seats, carpets and mats',
      'Dash, console and door cards wiped down',
      'Interior glass cleaned streak-free',
      'A regular slot every week, or every 2, 3 or 4 weeks',
      'One price for any size of car',
      'No contract: cancel any time'
    ],
    idealFor: [
      'Keeping a car at its best after a Full Valet',
      'Busy owners who want it handled on a schedule',
      'Keeping road salt off through a Scottish winter'
    ],
    steps: [
      {
        title: 'Start with a Full Valet',
        body: `We bring the car up to standard first, for £${PLAN_START_PRICE} when it starts your plan. If it's already well kept, we can inspect it instead.`
      },
      {
        title: 'Choose your schedule',
        body: 'Every week, or every 2, 3 or 4 weeks, on a day that suits you.'
      },
      {
        title: 'We keep it there',
        body: 'We come back on schedule for a safe wash outside and a quick tidy inside, at the plan price.'
      }
    ],
    faqs: [
      {
        question: 'Why do I need a Full Valet first?',
        answer:
          'A maintenance visit is designed to keep a clean car clean. Starting from a fully valeted car means every visit is quick and gentle on the paint, which is what lets us charge less per visit.'
      },
      PLAN_START_FAQ,
      {
        question: 'What happens if I miss a visit?',
        answer:
          "Let us know and we'll move the slot. If it has been more than six weeks since your last visit, the car will need a Mini Valet or Full Valet, depending on its condition, to get back on the plan."
      },
      {
        question: 'Does a bigger car cost more?',
        answer:
          "Not on the plan: a small hatchback and a 7-seater are the same price. Very large vehicles, such as minibuses and big vans, are priced on request, so get in touch and we'll quote."
      },
      {
        question: 'Why do more frequent visits cost less?',
        answer: `The more often we come, the less dirt builds up between visits, so each one is quicker. We pass that on: ${PLAN_SCHEDULES.map(({ weeks, price }) => `${every(weeks)} is £${price} a visit`).join(', ')}.`
      },
      {
        question: 'Is there a contract?',
        answer:
          "No. There's no contract and no minimum term. Cancel any time: just let us know before your next visit."
      },
      {
        question: 'Can I change how often you come?',
        answer:
          'Yes. Switch between weekly and every 2, 3 or 4 weeks whenever you like; just tell us before your next visit.'
      }
    ]
  },
  {
    slug: 'paint-correction',
    name: 'Paint Correction',
    status: 'coming-soon',
    icon: 'polisher',
    summary: 'Machine polishing that removes swirls and light scratches to bring back deep gloss.',
    metaDescription:
      'Machine paint correction in Livingston and West Lothian, coming soon. Swirl and scratch removal to restore depth and gloss to your paintwork.',
    keyword: 'paint correction West Lothian',
    intro: [
      'Under strong light, most cars show a web of fine swirls from years of washing. Paint correction removes them by levelling the clear coat with a machine polisher, a few microns at a time, until the reflections are sharp again.',
      "We're completing our training before we offer it. Get in touch if you'd like to hear as soon as bookings open."
    ],
    image: paintCorrectionImage,
    imageAlt: 'A silver sports car with deep, glossy paintwork',
    duration: '1 to 3 days',
    includes: [
      'Paint depth readings on every panel',
      'Full decontamination wash and clay',
      'Single or multi-stage machine polish',
      'Panel wipe to reveal the true finish',
      'Protection applied after correction'
    ],
    idealFor: ['Swirled or dull dark paint', 'Preparing for a ceramic coating'],
    faqs: []
  },
  {
    slug: 'ceramic-coating',
    name: 'Ceramic Coating',
    status: 'coming-soon',
    icon: 'shield',
    summary: 'A hard, hydrophobic layer that keeps paint glossy and easy to clean for years.',
    metaDescription:
      'Ceramic coatings in Livingston and West Lothian, coming soon. Long-lasting gloss and water beading that makes every wash easier.',
    keyword: 'ceramic coating West Lothian',
    intro: [
      'A ceramic coating bonds to the clear coat and forms a hard, slick layer. Water beads and sheets off, dirt struggles to stick, and the paint keeps its gloss for years rather than weeks.',
      "Coatings will follow paint correction once our training is complete. Get in touch if you'd like to hear when we start."
    ],
    image: ceramicImage,
    imageAlt: 'Water beading on the bonnet beside a glowing headlight',
    duration: '2 to 3 days',
    includes: [
      'Decontamination wash and clay',
      'Paint correction to suit the car',
      'Ceramic coating on paint, wheels and glass',
      'Curing time before handover',
      'Aftercare guide'
    ],
    idealFor: ['New cars', 'Anyone who wants easier washes'],
    faqs: []
  }
];
