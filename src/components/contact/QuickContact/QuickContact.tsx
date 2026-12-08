import { Icon } from '~/components/ui';
import { SITE } from '~/content';

const LINK_CLASS =
  'inline-flex items-center gap-2 rounded-sm font-medium text-brand-soft focus-ring underline-offset-4 hover:underline';

/*
 * Above the form where the contact details stack below it (phones and tablets), so calling is
 * still one tap away on the page where the mobile call bar stands aside. The intro above it
 * already offers a call, so the links need no label of their own.
 */
export const QuickContact = () => (
  <p className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm lg:hidden">
    <a href={SITE.phoneHref} className={LINK_CLASS}>
      <Icon name="phone" className="size-4" />
      Call {SITE.phone}
    </a>
    <a href={SITE.whatsappHref} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
      <Icon name="chat" className="size-4" />
      WhatsApp
    </a>
  </p>
);
