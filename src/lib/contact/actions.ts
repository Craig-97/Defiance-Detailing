'use server';

import { SITE } from '~/content';
import { enquirySchema, firstFieldErrors, readEnquiryForm } from './schema';
import { sendEnquiry } from './send';
import { EnquiryState } from './state';

/*
 * The booking form's Server Action. Validates with Zod, drops bot submissions silently, and
 * emails the enquiry. Without email configured the site is a demo: it shows the thank-you, marked
 * as a demo so nobody thinks it went anywhere. A real send that fails says so and points to the
 * phone number, rather than pretending the enquiry was sent.
 */
const SUCCESS_MESSAGE = "Thanks, your enquiry is in. We'll be in touch within one working day.";

export const submitEnquiry = async (
  _previous: EnquiryState,
  formData: FormData
): Promise<EnquiryState> => {
  const values = readEnquiryForm(formData);
  const parsed = enquirySchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: 'error',
      message: 'Please check the highlighted fields.',
      fieldErrors: firstFieldErrors(parsed.error),
      values
    };
  }

  // A bot filled the hidden field: report success so it moves on, and send nothing
  if (parsed.data.company) return { status: 'success' };

  const result = await sendEnquiry(parsed.data);
  if (!result.ok && result.reason === 'not-configured') {
    return { status: 'success', demo: true, message: SUCCESS_MESSAGE };
  }
  if (!result.ok) {
    return {
      status: 'error',
      message: `We couldn't send your enquiry just now. Please call us on ${SITE.phone} or email ${SITE.email}.`,
      values
    };
  }

  return { status: 'success', message: SUCCESS_MESSAGE };
};
