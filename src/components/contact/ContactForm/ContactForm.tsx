'use client';

import { useActionState, useId, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { buttonVariants, Icon } from '~/components/ui';
import { ROUTES } from '~/constants';
import { FADE } from '~/constants/motion';
import { ENQUIRY_LOCATIONS, ENQUIRY_SOURCES } from '~/content';
import { useBringIntoView } from '~/hooks/useBringIntoView';
import { EnquiryField, INITIAL_ENQUIRY_STATE, NOT_SURE, submitEnquiry } from '~/lib/contact';
import { FormField, INPUT_CLASS, SELECT_CLASS } from '../FormField';

interface ServiceOption {
  slug: string;
  name: string;
}

/* Read once: the query never changes while the page is open, so there's nothing to listen to */
const unsubscribe = () => undefined;
const subscribe = () => unsubscribe;
/* The service a service page's booking link asked for (`?service=slug`), read in the browser so
 * the page itself stays static */
const readRequested = () => new URLSearchParams(window.location.search).get('service') ?? '';

/*
 * The booking enquiry. Posts to a Server Action that validates with Zod; until JavaScript loads
 * it still submits as a plain form. Errors sit under their fields and are tied to them for screen
 * readers; a failed send keeps everything typed. On success the form gives way to a thank-you.
 */
/* `services` are the bookable ones only: coming-soon services can't be booked */
export const ContactForm = ({ services }: { services: ServiceOption[] }) => {
  const id = useId();
  const [state, formAction, pending] = useActionState(submitEnquiry, INITIAL_ENQUIRY_STATE);
  const requested = useSyncExternalStore(subscribe, readRequested, () => '');
  // The thank-you is far shorter than the form: bring it on screen and to the screen reader
  const bringIntoView = useBringIntoView<HTMLDivElement>();
  const requestedName = services.find(service => service.slug === requested)?.name ?? '';

  const fieldId = (field: EnquiryField) => `${id}-${field}`;
  const errorOf = (field: EnquiryField) => state.fieldErrors?.[field];
  const valueOf = (field: EnquiryField) => state.values?.[field] ?? '';
  // Wires an input to its label's error message
  const describe = (field: EnquiryField) =>
    errorOf(field)
      ? { 'aria-invalid': true, 'aria-describedby': `${fieldId(field)}-error` }
      : { 'aria-invalid': false };

  return (
    <AnimatePresence mode="wait" initial={false}>
      {state.status === 'success' ? (
        <motion.div
          key="sent"
          ref={bringIntoView}
          tabIndex={-1}
          role="status"
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ type: 'spring', bounce: 0.2, visualDuration: 0.45 }}
          className="flex scroll-mt-28 flex-col items-start gap-5 py-6 outline-none">
          <span className="grid size-14 place-items-center rounded-full bg-brand text-white shadow-[0_0_40px_var(--color-brand-glow)]">
            <Icon name="check" className="size-7" />
          </span>
          <h2 className="font-display text-2xl font-semibold [font-stretch:112%]">Enquiry sent</h2>
          <p className="max-w-md leading-relaxed text-pretty text-muted">{state.message}</p>
          {state.demo && (
            <p className="max-w-md rounded-xl border border-dashed border-line-strong px-4 py-3 text-sm leading-relaxed text-pretty text-subtle">
              This is a demo site, so your enquiry wasn&apos;t actually sent.
            </p>
          )}
        </motion.div>
      ) : (
        <motion.form
          key="form"
          action={formAction}
          noValidate
          exit={{ opacity: 0, transition: FADE }}
          className="grid gap-5 sm:grid-cols-2">
          <h2 className="sr-only">Enquiry form</h2>

          <FormField id={fieldId('name')} label="Name" error={errorOf('name')}>
            <input
              id={fieldId('name')}
              name="name"
              autoComplete="name"
              required
              defaultValue={valueOf('name')}
              className={INPUT_CLASS}
              {...describe('name')}
            />
          </FormField>
          <FormField id={fieldId('email')} label="Email" error={errorOf('email')}>
            <input
              id={fieldId('email')}
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue={valueOf('email')}
              className={INPUT_CLASS}
              {...describe('email')}
            />
          </FormField>
          <FormField id={fieldId('phone')} label="Phone" optional error={errorOf('phone')}>
            <input
              id={fieldId('phone')}
              name="phone"
              type="tel"
              autoComplete="tel"
              defaultValue={valueOf('phone')}
              className={INPUT_CLASS}
              {...describe('phone')}
            />
          </FormField>
          <FormField id={fieldId('postcode')} label="Postcode" optional error={errorOf('postcode')}>
            <input
              id={fieldId('postcode')}
              name="postcode"
              autoComplete="postal-code"
              defaultValue={valueOf('postcode')}
              className={INPUT_CLASS}
              {...describe('postcode')}
            />
          </FormField>
          <FormField
            id={fieldId('address')}
            label="Address"
            optional
            error={errorOf('address')}
            className="sm:col-span-2">
            <input
              id={fieldId('address')}
              name="address"
              autoComplete="street-address"
              placeholder="Where the car will be"
              defaultValue={valueOf('address')}
              className={INPUT_CLASS}
              {...describe('address')}
            />
          </FormField>
          <FormField id={fieldId('vehicle')} label="Make and model" error={errorOf('vehicle')}>
            <input
              id={fieldId('vehicle')}
              name="vehicle"
              placeholder="e.g. Ford Focus"
              required
              defaultValue={valueOf('vehicle')}
              className={INPUT_CLASS}
              {...describe('vehicle')}
            />
          </FormField>
          <FormField id={fieldId('service')} label="Service" error={errorOf('service')}>
            <select
              // Remounts once the requested service is known, so it's preselected
              key={requestedName}
              id={fieldId('service')}
              name="service"
              required
              defaultValue={valueOf('service') || requestedName || ''}
              className={SELECT_CLASS}
              {...describe('service')}>
              <option value="" disabled>
                Choose a service
              </option>
              {services.map(service => (
                <option key={service.slug} value={service.name}>
                  {service.name}
                </option>
              ))}
              <option value={NOT_SURE}>{NOT_SURE}</option>
            </select>
          </FormField>
          <FormField
            id={fieldId('location')}
            label="Where should we clean it?"
            optional
            error={errorOf('location')}>
            <select
              id={fieldId('location')}
              name="location"
              defaultValue={valueOf('location')}
              className={SELECT_CLASS}
              {...describe('location')}>
              <option value="">Choose a place</option>
              {ENQUIRY_LOCATIONS.map(location => (
                <option key={location}>{location}</option>
              ))}
            </select>
          </FormField>
          <FormField
            id={fieldId('source')}
            label="How did you find us?"
            optional
            error={errorOf('source')}>
            <select
              id={fieldId('source')}
              name="source"
              defaultValue={valueOf('source')}
              className={SELECT_CLASS}
              {...describe('source')}>
              <option value="">Choose an option</option>
              {ENQUIRY_SOURCES.map(source => (
                <option key={source}>{source}</option>
              ))}
            </select>
          </FormField>
          <FormField
            id={fieldId('message')}
            label="Anything we should know?"
            optional
            error={errorOf('message')}
            className="sm:col-span-2">
            <textarea
              id={fieldId('message')}
              name="message"
              rows={5}
              placeholder="Days that suit you, the car's condition, pet hair, where it's parked..."
              defaultValue={valueOf('message')}
              className={`${INPUT_CLASS} resize-y`}
              {...describe('message')}
            />
          </FormField>

          {/* Spam trap: hidden from people, filled in by bots */}
          <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
            <label htmlFor={fieldId('company')}>Company</label>
            <input id={fieldId('company')} name="company" tabIndex={-1} autoComplete="off" />
          </div>

          <div className="flex flex-col gap-4 sm:col-span-2 sm:flex-row sm:items-center">
            <button
              type="submit"
              disabled={pending}
              className={buttonVariants({ size: 'lg', className: 'self-start' })}>
              {pending ? 'Sending…' : 'Send enquiry'}
              {!pending && (
                <Icon
                  name="arrowRight"
                  className="size-4 transition-transform duration-200 group-hover/button:translate-x-1"
                />
              )}
            </button>
            <p aria-live="polite" className="text-sm text-danger">
              {state.status === 'error' ? state.message : ''}
            </p>
          </div>
          <p className="text-sm leading-relaxed text-pretty text-subtle sm:col-span-2">
            This is an enquiry, not a booking: we&apos;ll confirm the price and a time with you
            first. We only use your details to reply. See our{' '}
            <Link
              href={ROUTES.privacy}
              className="rounded-sm text-muted underline underline-offset-4 focus-ring hover:text-text">
              privacy policy
            </Link>
            .
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
};
