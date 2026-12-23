'use client';

import { useActionState, useEffect, useId, useRef, useSyncExternalStore } from 'react';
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
 *
 * React resets the form after each submit, and a select only goes back to the choice it mounted
 * with, so each select is keyed by its last submitted value to remount with that instead.
 *
 * `services` are the bookable ones only: coming-soon services can't be booked.
 */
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
  // What every control shares: its name, what was typed last time, and a link to its error message
  const control = (field: EnquiryField) => ({
    id: fieldId(field),
    name: field,
    defaultValue: valueOf(field),
    'aria-invalid': !!errorOf(field),
    'aria-describedby': errorOf(field) && `${fieldId(field)}-error`
  });

  // After a failed check, take the visitor to the first field that needs fixing
  const formRef = useRef<HTMLFormElement>(null);
  useEffect(() => {
    if (!state.fieldErrors) return;
    formRef.current?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
  }, [state]);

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
          ref={formRef}
          action={formAction}
          noValidate
          exit={{ opacity: 0, transition: FADE }}
          className="grid gap-5 sm:grid-cols-2">
          <h2 className="sr-only">Enquiry form</h2>

          <FormField id={fieldId('name')} label="Name" error={errorOf('name')}>
            <input {...control('name')} autoComplete="name" required className={INPUT_CLASS} />
          </FormField>
          <FormField id={fieldId('email')} label="Email" error={errorOf('email')}>
            <input
              {...control('email')}
              type="email"
              autoComplete="email"
              required
              className={INPUT_CLASS}
            />
          </FormField>
          <FormField id={fieldId('phone')} label="Phone" optional error={errorOf('phone')}>
            <input {...control('phone')} type="tel" autoComplete="tel" className={INPUT_CLASS} />
          </FormField>
          <FormField id={fieldId('postcode')} label="Postcode" optional error={errorOf('postcode')}>
            <input {...control('postcode')} autoComplete="postal-code" className={INPUT_CLASS} />
          </FormField>
          <FormField
            id={fieldId('address')}
            label="Address"
            optional
            error={errorOf('address')}
            className="sm:col-span-2">
            <input
              {...control('address')}
              autoComplete="street-address"
              placeholder="Where the car will be"
              className={INPUT_CLASS}
            />
          </FormField>
          <FormField id={fieldId('vehicle')} label="Make and model" error={errorOf('vehicle')}>
            <input
              {...control('vehicle')}
              placeholder="e.g. Ford Focus"
              required
              className={INPUT_CLASS}
            />
          </FormField>
          <FormField id={fieldId('service')} label="Service" error={errorOf('service')}>
            <select
              // Also remounts once the requested service is known, so it's preselected
              key={`${requestedName}-${valueOf('service')}`}
              {...control('service')}
              required
              defaultValue={valueOf('service') || requestedName || ''}
              className={SELECT_CLASS}>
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
            <select key={valueOf('location')} {...control('location')} className={SELECT_CLASS}>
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
            <select key={valueOf('source')} {...control('source')} className={SELECT_CLASS}>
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
              {...control('message')}
              rows={5}
              placeholder="Days that suit you, the car's condition, pet hair, where it's parked..."
              className={`${INPUT_CLASS} resize-y`}
            />
          </FormField>

          {/* Spam trap: hidden from people, filled in by bots */}
          <div aria-hidden className="absolute -left-[9999px] size-px overflow-hidden">
            <label htmlFor={fieldId('website')}>Website</label>
            <input id={fieldId('website')} name="website" tabIndex={-1} autoComplete="off" />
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
