import { StaticImageData } from 'next/image';
import bmwM4After from '~/assets/images/gallery/bmw-m4-after.jpg';
import bmwM4Before from '~/assets/images/gallery/bmw-m4-before.jpg';
import leatherSeatsAfter from '~/assets/images/gallery/leather-seats-after.jpg';
import leatherSeatsBefore from '~/assets/images/gallery/leather-seats-before.jpg';
import mustangAfter from '~/assets/images/gallery/mustang-after.jpg';
import mustangBefore from '~/assets/images/gallery/mustang-before.jpg';
import poloAfter from '~/assets/images/gallery/polo-after.jpg';
import poloBefore from '~/assets/images/gallery/polo-before.jpg';
import rangeRoverAfter from '~/assets/images/gallery/range-rover-after.jpg';
import rangeRoverBefore from '~/assets/images/gallery/range-rover-before.jpg';
import rearSeatsAfter from '~/assets/images/gallery/rear-seats-after.jpg';
import rearSeatsBefore from '~/assets/images/gallery/rear-seats-before.jpg';
import redSeatsAfter from '~/assets/images/gallery/red-seats-after.jpg';
import redSeatsBefore from '~/assets/images/gallery/red-seats-before.jpg';
import sportsCabinAfter from '~/assets/images/gallery/sports-cabin-after.jpg';
import sportsCabinBefore from '~/assets/images/gallery/sports-cabin-before.jpg';

/*
 * Before and after pairs for the compare sliders.
 *
 * PLACEHOLDERS: these are stock photos (Unsplash licence) with a simulated "before" made by
 * dulling and dirtying the same photo. They show how the sliders work and must be replaced with
 * real photos of your own jobs before launch: presenting them as real results would mislead
 * customers. `scripts/gallery/befores.mts` makes a pair from one photo. Only services we offer
 * today belong here: no paint correction or coating results until those launch. Shoot both photos from the same spot, in the same light, at the same zoom.
 */

export type GalleryCategory = 'exterior' | 'interior';

export interface GalleryItem {
  id: string;
  title: string;
  service: string;
  category: GalleryCategory;
  before: StaticImageData;
  after: StaticImageData;
  alt: string;
}

export const GALLERY_CATEGORY_LABELS: Record<GalleryCategory, string> = {
  exterior: 'Exterior',
  interior: 'Interior'
};

export const GALLERY: GalleryItem[] = [
  {
    id: 'range-rover',
    title: 'Range Rover Sport',
    service: 'Full Valet',
    category: 'exterior',
    before: rangeRoverBefore,
    after: rangeRoverAfter,
    alt: 'Black Range Rover Sport parked in front of a garage'
  },
  {
    id: 'rear-seats',
    title: 'Family hatchback',
    service: 'Interior Detailing',
    category: 'interior',
    before: rearSeatsBefore,
    after: rearSeatsAfter,
    alt: 'Rear seats of a hatchback seen from the front, with dark cloth and leather trim'
  },
  {
    id: 'bmw-m4',
    title: 'BMW M4',
    service: 'Premium Wash',
    category: 'exterior',
    before: bmwM4Before,
    after: bmwM4After,
    alt: 'Grey BMW M4 coupe on a country road at dusk'
  },
  {
    id: 'polo',
    title: 'Volkswagen Polo',
    service: 'Full Valet',
    category: 'exterior',
    before: poloBefore,
    after: poloAfter,
    alt: 'Blue Volkswagen Polo parked on a street'
  },
  {
    id: 'red-seats',
    title: 'Infiniti cabin',
    service: 'Full Valet',
    category: 'interior',
    before: redSeatsBefore,
    after: redSeatsAfter,
    alt: 'Infiniti front cabin with red leather seats and a black dashboard'
  },
  {
    id: 'mustang',
    title: 'Ford Mustang',
    service: 'Premium Wash',
    category: 'exterior',
    before: mustangBefore,
    after: mustangAfter,
    alt: 'Dark grey Ford Mustang facing the camera in a car park'
  },
  {
    id: 'sports-cabin',
    title: 'Sports cabin',
    service: 'Interior Detailing',
    category: 'interior',
    before: sportsCabinBefore,
    after: sportsCabinAfter,
    alt: 'Driver footwell with a sports steering wheel, alloy pedals and orange leather seat'
  },
  {
    id: 'leather-seats',
    title: 'BMW saloon',
    service: 'Full Valet',
    category: 'interior',
    before: leatherSeatsBefore,
    after: leatherSeatsAfter,
    alt: 'Black leather front seats of a BMW saloon, seen through the open driver door'
  }
];

/* True until real job photos replace the placeholders above; shows a small note on the gallery */
export const GALLERY_IS_PLACEHOLDER = true;
export const GALLERY_PLACEHOLDER_NOTE =
  'Example images showing how the comparison works. Photos of our own jobs are on the way.';

/* How to work the compare sliders, above them on every page that has them */
export const COMPARE_INTRO =
  'Drag the handle, or focus it and use the arrow keys, to compare each car before and after.';
