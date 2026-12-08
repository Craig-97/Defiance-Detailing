/* The booking form's optional choices. The form and its server validation both read these. */

/* Where the work happens: we're mobile, or there's the drop-off spot */
export const ENQUIRY_LOCATIONS = [
  'At my home',
  'At my work',
  "I'll drop it off in Livingston",
  'Not sure yet'
] as const;

/* How they found us, so we know what's working while the business is new */
export const ENQUIRY_SOURCES = [
  'Google search',
  'Google Maps',
  'Facebook or Instagram',
  'A friend or family member',
  'Saw you working nearby',
  "I've used you before",
  'Other'
] as const;
