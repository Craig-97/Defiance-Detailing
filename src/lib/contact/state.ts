/* The booking form's state, shared by the Server Action and the form. No Zod here: it's client code. */

export const ENQUIRY_FIELDS = [
  'name',
  'email',
  'phone',
  'postcode',
  'address',
  'vehicle',
  'service',
  'location',
  'source',
  'message',
  'company'
] as const;

export type EnquiryField = (typeof ENQUIRY_FIELDS)[number];

export interface EnquiryState {
  status: 'idle' | 'success' | 'error';
  message?: string;
  /* Email isn't set up (the site is running as a demo): it looked sent but nothing went out */
  demo?: boolean;
  fieldErrors?: Partial<Record<EnquiryField, string>>;
  /* What was typed, so a failed submit doesn't wipe the form */
  values?: Partial<Record<EnquiryField, string>>;
}

export const INITIAL_ENQUIRY_STATE: EnquiryState = { status: 'idle' };

/* The service choice for anyone who wants advice first */
export const NOT_SURE = 'Not sure yet';
