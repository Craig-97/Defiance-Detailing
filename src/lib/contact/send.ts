import 'server-only';
import { SITE } from '~/content';
import { Enquiry } from './schema';

/*
 * Emails an enquiry through Resend's HTTP API. Needs RESEND_API_KEY and CONTACT_TO_EMAIL in the
 * environment (and CONTACT_FROM_EMAIL on a domain verified in Resend). Returns ok: false when
 * they're missing or the send fails, so the form can say so honestly.
 */

const escapeHtml = (value: string) =>
  value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export const formatEnquiry = (enquiry: Enquiry) =>
  [
    ['Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['Postcode', enquiry.postcode],
    ['Address', enquiry.address],
    ['Vehicle', enquiry.vehicle],
    ['Service', enquiry.service],
    ['Where', enquiry.location],
    ['Found us through', enquiry.source],
    ['Message', enquiry.message]
  ]
    .filter(([, value]) => value)
    .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(String(value))}</p>`)
    .join('');

/* A stuck request gives up after this long, so the visitor gets an answer */
const TIMEOUT_MS = 10_000;

/* Line breaks have no place in an email subject */
const singleLine = (value: string) => value.replace(/\s+/g, ' ');

export const sendEnquiry = async (enquiry: Enquiry) => {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  if (!apiKey || !to) return { ok: false as const, reason: 'not-configured' as const };

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      signal: AbortSignal.timeout(TIMEOUT_MS),
      headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM_EMAIL ?? `${SITE.name} <onboarding@resend.dev>`,
        to: [to],
        reply_to: enquiry.email,
        subject: singleLine(`New enquiry: ${enquiry.service} for a ${enquiry.vehicle}`),
        html: formatEnquiry(enquiry)
      })
    });
    if (response.ok) return { ok: true as const };
    // Logged without the enquiry itself: it's personal information
    console.error(`Enquiry email refused by Resend: ${response.status}`);
  } catch (error) {
    console.error('Enquiry email failed to send', error);
  }
  return { ok: false as const, reason: 'send-failed' as const };
};
