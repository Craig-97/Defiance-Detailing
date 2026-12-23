import { z } from 'zod';
import { ENQUIRY_LOCATIONS, ENQUIRY_SOURCES } from '~/content';
import { getActiveServices } from '../services';
import { ENQUIRY_FIELDS, EnquiryField, NOT_SURE } from './state';

/* What the form offers: bookable services only (never coming soon or hidden), or advice */
const bookableChoices = () => [...getActiveServices().map(service => service.name), NOT_SURE];

/* The booking enquiry form. Validated on the server; the browser's own checks are a courtesy. */
export const enquirySchema = z.object({
  name: z.string().trim().min(2, 'Tell us your name').max(80, 'Keep your name under 80 characters'),
  email: z
    .string()
    .trim()
    .max(120, 'That email address looks too long')
    .pipe(z.email('Enter a valid email address')),
  phone: z
    .string()
    .trim()
    .max(20, 'That phone number looks too long')
    .regex(/^[+\d\s()-]*$/, 'Use digits, spaces and + only')
    .optional()
    .or(z.literal('')),
  postcode: z.string().trim().max(10, 'That postcode looks too long').optional().or(z.literal('')),
  address: z
    .string()
    .trim()
    .max(150, 'Keep the address under 150 characters')
    .optional()
    .or(z.literal('')),
  vehicle: z
    .string()
    .trim()
    .min(2, 'Tell us the make and model')
    .max(80, 'Keep the vehicle under 80 characters'),
  service: z
    .string()
    .trim()
    .refine(choice => bookableChoices().includes(choice), 'Choose a service'),
  location: z.enum(ENQUIRY_LOCATIONS, 'Choose where from the list').optional().or(z.literal('')),
  source: z.enum(ENQUIRY_SOURCES, 'Choose an option from the list').optional().or(z.literal('')),
  message: z.string().trim().max(2000, 'Keep your message under 2000 characters').optional(),
  // Honeypot: hidden from people, filled in by bots. Accepted here so the action can drop it quietly
  website: z.string().optional()
});

export type Enquiry = z.infer<typeof enquirySchema>;

/* Reads the form into a plain object, taking only the fields the schema knows */
export const readEnquiryForm = (formData: FormData) =>
  Object.fromEntries(ENQUIRY_FIELDS.map(key => [key, String(formData.get(key) ?? '')])) as Record<
    EnquiryField,
    string
  >;

/* The first message for each field that failed */
export const firstFieldErrors = (error: z.ZodError<Enquiry>) => {
  const errors: Partial<Record<EnquiryField, string>> = {};
  for (const issue of error.issues) {
    const field = issue.path[0] as EnquiryField;
    errors[field] ??= issue.message;
  }
  return errors;
};
