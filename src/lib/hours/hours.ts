import { SITE } from '~/content';

/* One line of the opening hours: "Monday to Friday: 08:00 to 18:00" */
export const formatHours = ({ days, opens, closes }: (typeof SITE.hours)[number]) => {
  const range = days.length > 1 ? `${days[0]} to ${days.at(-1)}` : days[0];
  return `${range}: ${opens} to ${closes}`;
};
