import { ENQUIRY_LOCATIONS, ENQUIRY_SOURCES } from '~/content';
import { getActiveServices } from '../services';
import { enquirySchema } from './schema';
import { NOT_SURE } from './state';

const enquiry = (service: string) => ({
  name: 'Sam',
  email: 'sam@example.com',
  vehicle: 'Ford Focus',
  service
});

describe('enquirySchema service', () => {
  it('accepts every bookable service, and advice', () => {
    for (const service of getActiveServices()) {
      expect(enquirySchema.safeParse(enquiry(service.name)).success).toBe(true);
    }
    expect(enquirySchema.safeParse(enquiry(NOT_SURE)).success).toBe(true);
  });

  it('rejects coming-soon services and anything made up', () => {
    expect(enquirySchema.safeParse(enquiry('Paint Correction')).success).toBe(false);
    expect(enquirySchema.safeParse(enquiry('Ceramic Coating')).success).toBe(false);
    expect(enquirySchema.safeParse(enquiry('Free wash')).success).toBe(false);
    expect(enquirySchema.safeParse(enquiry('')).success).toBe(false);
  });
});

describe('enquirySchema optional choices', () => {
  const base = enquiry('Full Valet');

  it('accepts a blank or listed place and source', () => {
    expect(enquirySchema.safeParse({ ...base, location: '', source: '' }).success).toBe(true);
    for (const location of ENQUIRY_LOCATIONS) {
      expect(enquirySchema.safeParse({ ...base, location }).success).toBe(true);
    }
    for (const source of ENQUIRY_SOURCES) {
      expect(enquirySchema.safeParse({ ...base, source }).success).toBe(true);
    }
  });

  it('rejects anything not on the lists', () => {
    expect(enquirySchema.safeParse({ ...base, location: 'On the moon' }).success).toBe(false);
    expect(enquirySchema.safeParse({ ...base, source: 'Billboard' }).success).toBe(false);
  });
});

describe('enquirySchema address', () => {
  const base = enquiry('Full Valet');

  it('is optional, and accepts a normal address', () => {
    expect(enquirySchema.safeParse({ ...base, address: '' }).success).toBe(true);
    expect(enquirySchema.safeParse({ ...base, address: '1 Main Street, Bathgate' }).success).toBe(
      true
    );
  });

  it('rejects an address that is far too long', () => {
    expect(enquirySchema.safeParse({ ...base, address: 'x'.repeat(151) }).success).toBe(false);
  });
});
