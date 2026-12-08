import { cn } from '~/lib/cn';
import { ICON_PATHS, IconName } from './icons';

interface IconProps {
  name: IconName;
  className?: string;
  /* Accessible name; leave out for icons beside text that says the same */
  label?: string;
}

export const Icon = ({ name, className, label }: IconProps) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.75}
    strokeLinecap="round"
    strokeLinejoin="round"
    className={cn('size-5 shrink-0', className)}
    role={label ? 'img' : undefined}
    aria-label={label}
    aria-hidden={label ? undefined : true}>
    <path d={ICON_PATHS[name]} />
  </svg>
);
