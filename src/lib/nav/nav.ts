/* Whether a navigation link leads to the page being viewed, or to the section it's in */
export const isCurrentSection = (href: string, { pathname }: { pathname: string }) =>
  pathname === href || pathname.startsWith(`${href}/`);
